import { proposalIdentity } from "@/lib/commercial-proposal-journey";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FileText, Download, Trash2, Plus, FileX, Printer, Copy, Pencil, FileSpreadsheet } from "lucide-react";
import { useDealProposals, useDeleteProposal, useDuplicateProposal, usePricingRules } from "@/hooks/useProposals";
import { downloadProposalDocx } from "@/lib/proposal-docx";
import { storeProposalDocument } from "@/lib/proposal-document-storage";

import { downloadBusinessXlsx } from "@/lib/proposal-business-xlsx";
import { downloadBusinessProposalDocx } from "@/lib/proposal-business-docx";
import { printBusinessProposal } from "@/lib/proposal-business-print";
import { printProposal } from "@/lib/proposal-print";
import { supabase } from "@/integrations/supabase/client";
import { formatEuro } from "@/lib/proposal-i18n";
import { toast } from "sonner";
import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { CreateProposalDialog } from "./CreateProposalDialog";
import { ConvertProposalDialog } from "./ConvertProposalDialog";
import { ProposalWorkflowActions } from "./ProposalWorkflowActions";
import { Sparkles } from "lucide-react";
import {
  computeBusinessOptions,
  DEFAULT_BUSINESS_CONFIG,
  type BusinessConfig,
} from "@/lib/proposal-business-engine";
import type { Proposal, ProposalItem } from "@/types/proposal";
import { dealProposalSource, proposalStoragePrefix, readProposalSource } from "@/lib/proposal-source";

interface Props {
  dealId: string;
  defaultClientName: string;
  defaultCountry?: string | null;
}

const statusVariant = (s: string): any => {
  if (s === "Won") return "success";
  if (s === "Lost") return "destructive";
  if (s === "Sent") return "default";
  if (s === "Ready") return "secondary";
  return "outline";
};

export function ProposalsTab({ dealId, defaultClientName, defaultCountry }: Props) {
  const { data: proposals = [], isLoading } = useDealProposals(dealId);
  const { data: rules = [] } = usePricingRules();
  const del = useDeleteProposal();
  const dup = useDuplicateProposal();
  const qc = useQueryClient();
  const [showCreate, setShowCreate] = useState(false);
  const [editingProposal, setEditingProposal] = useState<(Proposal & { items?: ProposalItem[] }) | null>(null);
  const [convertingProposalId, setConvertingProposalId] = useState<string | null>(null);

  const loadProposalAndItems = async (id: string) => {
    const { data: prop } = await supabase.from("proposals").select("*").eq("id", id).single();
    const { data: items } = await supabase
      .from("proposal_items")
      .select("*")
      .eq("proposal_id", id)
      .order("sort_order");
    if (!prop || !items) {
      toast.error("Could not load proposal");
      return null;
    }
    return { prop, items };
  };

  /** Kept as a no-op: document generation no longer promotes status. */
  const promoteToReadyIfDraft = async (prop: any) => {
    // Phase 2: downloads never change status. Use "Mark Ready" (validate_proposal).
    void prop;
  };

  const reDownload = async (id: string) => {
    const res = await loadProposalAndItems(id);
    if (!res) return;
    await downloadProposalDocx(res.prop as any, res.items as any);
    await promoteToReadyIfDraft(res.prop);
  };

  const printPdf = async (id: string) => {
    const target=window.open("", "_blank", "width=900,height=1200");
    if(!target){toast.error("Allow pop-ups for PartnerOS, then generate the PDF again.");return;}
    try {
      const res = await loadProposalAndItems(id);
      if (!res) {target.close();return;}
      await printProposal(res.prop as Proposal, res.items as ProposalItem[],target);
    } catch(e:unknown){target.close();toast.error("PDF generation failed: "+(e instanceof Error?e.message:"Please try again."));}
  };

  const duplicate = async (id: string) => {
    try {
      const created = await dup.mutateAsync(id);
      const res = await loadProposalAndItems(created.id);
      if (res) setEditingProposal({ ...(res.prop as Proposal), items: res.items as ProposalItem[] });
      toast.success(`Duplicated as ${proposalIdentity(created)} (Draft)`);
    } catch (e: any) {
      toast.error(e?.message || "Failed to duplicate");
    }
  };

  const editProposal = async (id: string) => {
    const res = await loadProposalAndItems(id);
    if (!res) return;
    setEditingProposal({ ...(res.prop as Proposal), items: res.items as ProposalItem[] });
  };

  const buildBusinessCfg = (cfgRaw: any): BusinessConfig => ({
    ...DEFAULT_BUSINESS_CONFIG,
    ...cfgRaw,
    implementation: { ...DEFAULT_BUSINESS_CONFIG.implementation, ...(cfgRaw?.implementation || {}) },
    discounts: { ...DEFAULT_BUSINESS_CONFIG.discounts, ...(cfgRaw?.discounts || {}) },
  });

  const exportBusinessExcel = async (id: string) => {
    const res = await loadProposalAndItems(id);
    if (!res) return;
    const cfgRaw = (res.prop as any).business_config;
    if (!cfgRaw) {
      toast.error("This proposal has no Business configuration");
      return;
    }
    const cfg = buildBusinessCfg(cfgRaw);
    try {
      downloadBusinessXlsx({ proposal: res.prop as Proposal, cfg, rules });
      toast.success("Excel exported");
    } catch (e: any) {
      toast.error("Excel export failed: " + (e?.message || ""));
    }
  };

  const downloadBusinessDocxFor = async (id: string) => {
    const res = await loadProposalAndItems(id);
    if (!res) return;
    const cfgRaw = (res.prop as any).business_config;
    if (!cfgRaw) {
      toast.error("This proposal has no Business configuration");
      return;
    }
    const cfg = buildBusinessCfg(cfgRaw);
    try {
      const { blob, fileName } = await downloadBusinessProposalDocx({ proposal: res.prop as Proposal, cfg, rules, serviceItems: res.items as ProposalItem[] });
      // Generation is non-mutating: store the document reference only.
      const anchorId = proposalStoragePrefix(readProposalSource(res.prop) ?? dealProposalSource(dealId));
      const stored = await storeProposalDocument({
        proposalId: res.prop.id,
        anchorId,
        fileName,
        blob,
      });
      if (!stored.ok) {
        toast.error(stored.error || "Document upload failed");
        return;
      }
      qc.invalidateQueries({ queryKey: ["proposals"] });

      toast.success("Business DOCX downloaded");
    } catch (e: any) {
      toast.error("DOCX generation failed: " + (e?.message || ""));
    }
  };

  const printBusinessPdfFor = async (id: string) => {
    const target=window.open("", "_blank", "width=900,height=1200");
    if(!target){toast.error("Allow pop-ups for PartnerOS, then generate the PDF again.");return;}
    try {
      const res = await loadProposalAndItems(id);
      if (!res) {target.close();return;}
      const cfgRaw = (res.prop as any).business_config;
      if (!cfgRaw) {
        toast.error("This proposal has no Business configuration");
        target.close();
        return;
      }
      const cfg = buildBusinessCfg(cfgRaw);
      await printBusinessProposal({ proposal: res.prop as Proposal, cfg, rules, serviceItems: res.items as ProposalItem[] },target);

    } catch (e: any) {
      target.close();
      toast.error("PDF generation failed: " + (e?.message || ""));
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-foreground">Proposals ({proposals.length})</h3>
          <p className="text-xs text-muted-foreground">Commercial proposals</p>
        </div>
        <Button size="sm" onClick={() => setShowCreate(true)}>
          <Plus className="h-3.5 w-3.5 mr-1.5" />Generate Proposal
        </Button>
      </div>

      <div className="bg-card rounded-xl border shadow-sm overflow-hidden">
        {isLoading ? (
          <div className="p-8 text-center text-sm text-muted-foreground">Loading...</div>
        ) : proposals.length === 0 ? (
          <div className="p-12 text-center">
            <FileX className="h-10 w-10 mx-auto text-muted-foreground/50 mb-3" />
            <p className="text-sm text-muted-foreground">No proposals yet</p>
            <p className="text-xs text-muted-foreground/70 mt-1">Click "Generate Proposal" to create the first one</p>
          </div>
        ) : (
          <div className="divide-y">
            {proposals.map((p) => {
              const isBusiness = (p as any).product_family === "Business";
              const proposalMode: string | null = (p as any).proposal_mode || null;
              const licenseModel: string | null = (p as any).license_model || null;
              const deployment: string | null = (p as any).deployment || null;
              const modeLabel = isBusiness
                ? proposalMode === "compare_keepit_useit"
                  ? "Compare KeepIT vs UseIT"
                  : proposalMode === "keepit_only" || licenseModel === "keepit"
                  ? "KeepIT"
                  : proposalMode === "useit_only" || licenseModel === "useit"
                  ? "UseIT"
                  : null
                : null;

              // Recompute Business totals from saved business_config so we can
              // show both KeepIT and UseIT side by side in Compare mode.
              let bizTotals: { keepitY1?: number; keepitY2?: number; useitY1?: number; useitY2?: number } | null = null;
              if (isBusiness && rules.length > 0) {
                const cfgRaw = (p as any).business_config;
                if (cfgRaw && typeof cfgRaw === "object") {
                  const cfg: BusinessConfig = {
                    ...DEFAULT_BUSINESS_CONFIG,
                    ...cfgRaw,
                    implementation: { ...DEFAULT_BUSINESS_CONFIG.implementation, ...(cfgRaw.implementation || {}) },
                    discounts: { ...DEFAULT_BUSINESS_CONFIG.discounts, ...(cfgRaw.discounts || {}) },
                  };
                  const out = computeBusinessOptions(rules, cfg, ["keepit", "useit"]);
                  bizTotals = {
                    keepitY1: out.keepit?.totalYear1,
                    keepitY2: out.keepit?.totalYear2Plus,
                    useitY1: out.useit?.totalYear1,
                    useitY2: out.useit?.totalYear2Plus,
                  };
                }
              }
              return (
              <div key={p.id} className="px-4 py-3 hover:bg-secondary/30 transition-colors group">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    <div className="h-9 w-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <FileText className="h-4 w-4 text-primary" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="text-sm font-medium text-foreground truncate">
                          {p.client_name}
                          {isBusiness
                            ? ` — Business (${deployment === "on_premise" ? "On-Premise" : "SaaS"})`
                            : ` — Plan ${p.plan} (${p.hosting})`}
                        </p>
                        <Badge variant={statusVariant(p.status)} className="text-[10px]">{p.status}</Badge>
                        <Badge variant="outline" className="text-[10px]">{proposalIdentity(p)}</Badge>
                        <Badge variant="outline" className="text-[10px]">{p.language}</Badge>
                        {isBusiness && (
                          <Badge variant="secondary" className="text-[10px]">Business</Badge>
                        )}
                        {modeLabel && (
                          <Badge variant="outline" className="text-[10px]">{modeLabel}</Badge>
                        )}
                      </div>
                      {isBusiness && bizTotals ? (
                        <p className="text-[11px] text-muted-foreground mt-0.5">
                          {new Date(p.created_at).toLocaleDateString("en-GB")}
                          {proposalMode === "compare_keepit_useit" ? (
                            <>
                              {" · "}KeepIT — Year 1:{" "}
                              <strong>{formatEuro(bizTotals.keepitY1 || 0, p.language as any)}</strong>
                              {" · "}Year 2+: {formatEuro(bizTotals.keepitY2 || 0, p.language as any)}/year
                              {" · "}UseIT — Year 1:{" "}
                              <strong>{formatEuro(bizTotals.useitY1 || 0, p.language as any)}</strong>
                              {" · "}Year 2+: {formatEuro(bizTotals.useitY2 || 0, p.language as any)}/year
                            </>
                          ) : (
                            <>
                              {" · "}Year 1:{" "}
                              <strong>{formatEuro(Number(p.total_year_1) || 0, p.language as any)}</strong>
                              {" · "}Year 2+: {formatEuro(Number(p.total_recurring) || 0, p.language as any)}/year
                            </>
                          )}
                        </p>
                      ) : (
                        <p className="text-[11px] text-muted-foreground mt-0.5">
                          {new Date(p.created_at).toLocaleDateString("en-GB")} · Year 1:{" "}
                          <strong>{formatEuro(Number(p.total_year_1) || 0, p.language as any)}</strong> · Year 2+:{" "}
                          {formatEuro(Number(p.total_recurring) || 0, p.language as any)}/year
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <ProposalWorkflowActions proposal={p} />
                    {["Ready", "Sent", "Accepted", "Won"].includes(p.status) && (
                      <Button
                        size="sm"
                        variant="default"
                        onClick={() => setConvertingProposalId(p.id)}
                        title="Convert this proposal into a customer (client + license + contract + renewal)"
                        className="bg-success text-success-foreground hover:bg-success/90"
                      >
                        <Sparkles className="h-3.5 w-3.5 mr-1" />{p.status === "Won" ? "Convert" : "Award & Convert"}
                      </Button>
                    )}
                    {!isBusiness && (
                      <>
                        <Button size="sm" variant="ghost" onClick={() => printPdf(p.id)} title="Print / Save as PDF">
                          <Printer className="h-3.5 w-3.5 mr-1" />PDF
                        </Button>
                        <Button size="sm" variant="ghost" onClick={() => reDownload(p.id)} title="Download DOCX">
                          <Download className="h-3.5 w-3.5 mr-1" />DOCX
                        </Button>
                      </>
                    )}
                    {isBusiness && (
                      <>
                        <Button size="sm" variant="ghost" onClick={() => printBusinessPdfFor(p.id)} title="Print / Save as PDF">
                          <Printer className="h-3.5 w-3.5 mr-1" />PDF
                        </Button>
                        <Button size="sm" variant="ghost" onClick={() => downloadBusinessDocxFor(p.id)} title="Download DOCX">
                          <Download className="h-3.5 w-3.5 mr-1" />DOCX
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => exportBusinessExcel(p.id)}
                          title="Export Excel"
                        >
                          <FileSpreadsheet className="h-3.5 w-3.5 mr-1" />Excel
                        </Button>
                      </>
                    )}
                    <Button size="sm" variant="ghost" onClick={() => editProposal(p.id)} title="Edit proposal">
                      <Pencil className="h-3.5 w-3.5 mr-1" />Edit
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => duplicate(p.id)}
                      disabled={dup.isPending}
                      title="Duplicate as new version"
                    >
                      <Copy className="h-3.5 w-3.5 mr-1" />Duplicate
                    </Button>
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={() => {
                        if (confirm("Delete this proposal?")) del.mutate({ id: p.id, dealId });
                      }}
                      className="h-8 w-8 text-muted-foreground hover:text-destructive"
                      title="Delete"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </div>
              </div>
              );
            })}
          </div>
        )}
      </div>

      <CreateProposalDialog
        open={showCreate}
        onOpenChange={setShowCreate}
        dealId={dealId}
        defaultClientName={defaultClientName}
        defaultCountry={defaultCountry}
      />

      <CreateProposalDialog
        open={!!editingProposal}
        onOpenChange={(open) => {
          if (!open) setEditingProposal(null);
        }}
        dealId={dealId}
        defaultClientName={defaultClientName}
        defaultCountry={defaultCountry}
        editingProposal={editingProposal}
      />

      <ConvertProposalDialog
        open={!!convertingProposalId}
        onOpenChange={(open) => {
          if (!open) setConvertingProposalId(null);
        }}
        proposalId={convertingProposalId}
      />
    </div>
  );
}
