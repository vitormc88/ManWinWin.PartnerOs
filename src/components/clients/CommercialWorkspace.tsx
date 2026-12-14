import { PreparationDraftList } from "@/components/proposals/PreparationDraftList";
import { proposalIdentity } from "@/lib/commercial-proposal-journey";
import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import {
  FilePlus2, RefreshCw, CalendarPlus, StickyNote, FileText, Clock,
  TrendingUp, Sparkles, ArrowUpRight, MessageSquare,
} from "lucide-react";
import { toast } from "sonner";
import { formatMoney } from "@/lib/money";
import { formatDateOnly } from "@/lib/date-format";
import { readLicenseVocabulary } from "@/lib/licensing";
import { useCreateNote } from "@/hooks/useClients";
import { useCreateManualTask } from "@/hooks/useTasks";
import { useLifecycleEvents } from "@/hooks/useLifecycleEvents";
import { CreateProposalDialog, type CommercialContext, type CommercialProposalMode } from "@/components/proposals/CreateProposalDialog";
import {
  DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { ChevronDown, ArrowUpCircle, Puzzle, Plug, Users2, RefreshCcw, MoreHorizontal, Server } from "lucide-react";
import {
  availableCommercialActions,
  resolveLicenseId,
  type CommercialActionId,
} from "@/lib/license-evolution";
import { useModuleAccess } from "@/hooks/useModuleAccess";
import { resolveRenewal, isOpenRenewal, type ResolvedRenewal } from "@/lib/renewal-resolution";
import { selectActiveRenewalRecord } from "@/lib/renewal-active-cycle";

import { renewalProposalSource, clientProposalSource, type ProposalSource } from "@/lib/proposal-source";
import { proposalSourceFromRecord, isProposalReadOnly, proposalActionLabel } from "@/lib/proposal-reopen";
import { PREPARATION_LIST_COLUMNS, preparationProposal, type PreparationDraft, type PreparationListRow } from "@/lib/proposal-preparation";
import {
  buildCommercialSummary,
  buildHistory,
  type UrgencyTone,
} from "@/lib/client-overview";

const PROPOSAL_MODES: Record<CommercialActionId, {
  mode: CommercialProposalMode;
  label: string;
  hint: string;
  icon: any;
}> = {
  upgrade_license:  { mode: "upgrade_license",  label: "Review License Upgrade",  hint: "Preserve configuration and prepare a transition review", icon: ArrowUpCircle },
  add_modules:      { mode: "add_modules",      label: "Add Modules",               hint: "Extend current license with modules",     icon: Puzzle },
  add_plugins:      { mode: "add_plugins",      label: "Add Plugins",               hint: "Enable additional plugins",               icon: Plug },
  add_users:        { mode: "add_users",        label: "Extend License",            hint: "Accesses, modules, plugins & API in one proposal", icon: Users2 },
  change_hosting:   { mode: "change_hosting",   label: "Review Hosting Change",     hint: "Prepare the change without replacing the license", icon: Server },
  renew_agreement:  { mode: "renew_agreement",  label: "Renew Commercial Agreement", hint: "Prepare a renewal proposal",             icon: RefreshCcw },
  other:            { mode: "other",            label: "Commercial / Services Review", hint: "Record service scope and conditions for review", icon: MoreHorizontal },
};


interface Props {
  client: any;
  primaryLicense: any | null;
  primaryContract: any | null;
  modules: any[];
  notes: any[];
  plugins?: any[];
  readOnly?: boolean;
  /** Canonical commercial intelligence payload (never recomputed here). */
  intelligenceState?: "loading" | "error" | "ready";
  intelligence?: { recurring_arr?: number | null; year1_value?: number | null; active_contract_count?: number | null } | null;
  /** Canonical renewal resolution shared with the Overview tab. */
  resolvedRenewal?: ResolvedRenewal | null;
}

export function CommercialWorkspace({ client, primaryLicense, primaryContract, modules, notes, plugins = [], readOnly = false, intelligence = null, intelligenceState = "ready", resolvedRenewal = null }: Props) {
  const { canEdit: canEditModule } = useModuleAccess();
  const canCreateTask = canEditModule("tasks");
  const createNote = useCreateNote();
  const createTask = useCreateManualTask();

  const [showProposal, setShowProposal] = useState(false);
  const [commercialCtx, setCommercialCtx] = useState<CommercialContext | null>(null);
  const [proposalSource, setProposalSource] = useState<ProposalSource | null>(null);
  const [editingRenewalProposal, setEditingRenewalProposal] = useState<any | null>(null);
  /** Persisted proposal reopened from Opportunities / History. */
  const [reopenedProposal, setReopenedProposal] = useState<any | null>(null);
  const [reopenReadOnly, setReopenReadOnly] = useState(false);
  const [reopeningId, setReopeningId] = useState<string | null>(null);
  const [showMeeting, setShowMeeting] = useState(false);
  const [showNote, setShowNote] = useState(false);

  // Meeting form
  const [meetingTitle, setMeetingTitle] = useState("");
  const [meetingDate, setMeetingDate] = useState("");
  const [meetingNotes, setMeetingNotes] = useState("");

  // Commercial note form
  const [noteBody, setNoteBody] = useState("");

  // Existing proposals for this client. Client-anchored proposals are matched
  // by the real client id; legacy ones only carry the client name.
  const clientName: string = client?.commercial_name ?? client?.company_name ?? client?.name ?? "";
  const { data: proposals = [] } = useQuery({
    queryKey: ["proposals", "by-client", client?.id, clientName],
    queryFn: async () => {
      const cols: string =
        "id, client_id, source_type, client_name, project_name, status, total_year_1, total_recurring, implementation_net, renewal_change_mode, commercial_reference, commercial_revision, proposal_date, created_at, addition_action:business_config->commercial_addition->>action, commercial_addition_fulfillments(activated_at,requires_license_activation)";
      const filters: string[] = [];
      if (client?.id) filters.push(`client_id.eq.${client.id}`);
      if (clientName) filters.push(`client_name.eq.${clientName.replace(/[(),]/g, " ")}`);
      if (filters.length === 0) return [];
      const { data, error } = await supabase
        .from("proposals")
        .select(cols)
        .or(filters.join(","))
        .order("created_at", { ascending: false })
        .limit(20);
      if (error) throw error;
      return data || [];
    },
    enabled: !!client?.id || !!clientName,
  });
  const { data: canManageAdditions = false } = useQuery({
    queryKey: ["client-addition-permission", client?.id],
    queryFn: async () => {
      const { data, error } = await supabase.rpc("can_manage_client_additions" as never, { _client_id: client.id } as never);
      if (error) throw error;
      return data === true;
    },
    enabled: !!client?.id,
  });
  const preparations = useQuery({
    queryKey:["proposal-preparations",client?.id],
    enabled:!!client?.id&&canManageAdditions,
    queryFn:async()=>{
      const {data,error}=await supabase.from("proposal_preparations" as never).select(PREPARATION_LIST_COLUMNS).eq("client_id",client.id).order("updated_at",{ascending:false}).limit(30);
      if(error)throw error;
      return (data||[]) as unknown as PreparationListRow[];
    },
  });
  const reopenPreparation=async(row:PreparationListRow)=>{
    if(reopeningId)return;
    setReopeningId(row.id);
    try{
      const {data,error}=await supabase.from("proposal_preparations" as never).select("*").eq("id",row.id).single();
      if(error)throw error;
      const proposal=preparationProposal(data as unknown as PreparationDraft,clientName);
      setProposalSource(proposalSourceFromRecord(proposal));setReopenedProposal(proposal);
      setCommercialCtx(null);setEditingRenewalProposal(null);setReopenReadOnly(false);setShowProposal(true);
    }catch{toast.error("Could not reopen the preparation. Refresh and try again.");}
    finally{setReopeningId(null);}
  };

  // Real operational renewal row for this client (never a derived placeholder).
  const { data: renewalRow = null } = useQuery({
    queryKey: ["renewals", "client-open", client?.id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("renewals")
        .select("id, client_id, partner_uuid, contract_id, license_id, renewal_date, status, outcome, closed_at, source_proposal_id")
        .eq("client_id", client.id)
        .order("renewal_date", { ascending: true });
      if (error) throw error;
      const rows = (data || []) as any[];
      // Only the active cycle can be worked on — a closed cycle is history.
      return selectActiveRenewalRecord(rows);

    },
    enabled: !!client?.id,
  });

  // Proposal already attached to that renewal (if any).
  const { data: renewalProposal = null } = useQuery({
    queryKey: ["proposal", "renewal", renewalRow?.id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("proposals")
        .select("*")
        .eq("renewal_id", renewalRow.id)
        .order("version", { ascending: false })
        .limit(1)
        .maybeSingle();
      if (error) throw error;
      return data;
    },
    enabled: !!renewalRow?.id,
  });

  // Commercial notes (subset of client notes)
  const commercialNotes = useMemo(
    () => (notes || []).filter((n: any) => n.note_type === "commercial").slice(0, 10),
    [notes],
  );

  // Lifecycle events → commercial timeline
  const { data: events = [] } = useLifecycleEvents(client?.id);
  // ─── Existing Customer Context (Sprint I.6) ───────────────────────────────
  // Normalize the real client commercial configuration into a single source of
  // truth for the Proposal Builder wizards. Mirrors field usage of the
  // Licensing / Contract tabs (product/edition, web_accesses, backoffice_users,
  // sat_active, api_access, license_end_date).
  const activeModuleRows = useMemo(
    () => (modules || []).filter((m: any) => m?.enabled !== false && !m?.plugin_id && (m?.item_type ?? "module") !== "plugin"),
    [modules],
  );
  const activePluginRows = useMemo(() => {
    const fromPlugins = (plugins || []).filter((p: any) => p?.enabled !== false);
    const fromModules = (modules || []).filter(
      (m: any) => m?.enabled !== false && (m?.plugin_id || m?.item_type === "plugin"),
    );
    // Prefer the explicit plugins list; fall back to plugin rows co-located in licensed_modules.
    return fromPlugins.length ? fromPlugins : fromModules;
  }, [modules, plugins]);

  const derivedLicense = useMemo(() => {
    const vocabulary = readLicenseVocabulary(primaryLicense, client?.cloud_onpremise);
    const family = vocabulary.product.family || null;
    const level = Number(vocabulary.product.value.match(/professional\s*([123])/i)?.[1]);
    const plan = family === "Professional" && [1, 2, 3].includes(level) ? level as 1 | 2 | 3 : undefined;
    const variant = family === "Business" ? vocabulary.licenseModel === "KEEP-IT" ? "KeepIT" : vocabulary.licenseModel === "USE-IT" ? "UseIT" : null : plan ? ["I", "II", "III"][plan - 1] : null;
    const label = vocabulary.product.fullLabel || null;
    return { family, variant, plan, label };
  }, [primaryLicense, client?.cloud_onpremise]);

  const currentLicenseId = useMemo(
    () => resolveLicenseId(derivedLicense.family, derivedLicense.variant),
    [derivedLicense.family, derivedLicense.variant],
  );
  const allowedActions = useMemo(
    () => availableCommercialActions(currentLicenseId),
    [currentLicenseId],
  );


  const backofficeUsers = Number(
    (primaryLicense as any)?.backoffice_users ??
    (primaryLicense as any)?.backoffice_employee_users ?? 0,
  ) || 0;
  const webUsers = Number((primaryLicense as any)?.web_accesses ?? 0) || 0;
  const mobileUsers = Number((primaryLicense as any)?.mobile_users ?? 0) || 0;
  const renewalDate =
    (primaryContract as any)?.contract_end_date ||
    (primaryLicense as any)?.license_end_date ||
    null;

  const projectBase = client?.commercial_name ?? clientName;

  const buildContext = (mode: CommercialProposalMode): CommercialContext => {
    const lic: any = primaryLicense || {};

    const snapshot = {
      clientId: client?.id ?? null,
      clientName: clientName || null,
      partnerId: client?.partner_id ?? null,
      partnerName: client?.partner_name ?? client?.partner?.company_name ?? null,
      license: primaryLicense ?? null,
      contract: primaryContract ?? null,
      modules: activeModuleRows,
      plugins: activePluginRows,
      backofficeUsers,
      webUsers,
      mobileUsers,
      renewalDate,
      licenseFamily: derivedLicense.family,
      licenseVariant: derivedLicense.variant,
      licenseLabel: derivedLicense.label,
      deployment: readLicenseVocabulary(primaryLicense, client?.cloud_onpremise).deployment.value || null,
      billingFrequency: (primaryContract as any)?.billing_frequency || lic.billing_frequency || lic.periodicity || null,
      currency: lic.currency || (primaryContract as any)?.currency || null,
      satActive: Boolean(lic.sat_active) || null,
      apiAccess: Boolean(lic.api_access) || null,
      // Current ARR comes from the canonical intelligence (structured contract
      // lines); the licence's stored value is only a fallback.
      arr:
        (intelligenceState === "ready" && intelligence?.recurring_arr != null
          ? Number(intelligence.recurring_arr) || null
          : null) ?? (Number(lic.recurring_contract_value ?? 0) || null),
      year1: Number(lic.initial_contract_value ?? 0) || null,
    };

    if (import.meta.env?.DEV) {
      // eslint-disable-next-line no-console
      console.log("[CommercialWorkspace/buildContext]", {
        mode,
        clientId: snapshot.clientId,
        licenseLabel: snapshot.licenseLabel,
        backofficeUsers,
        webUsers,
        modules: activeModuleRows.length,
        plugins: activePluginRows.length,
        renewalDate,
        satActive: snapshot.satActive,
      });
    }

    const base: CommercialContext = {
      source: "commercial_workspace",
      mode,
      label: PROPOSAL_MODES[mode as CommercialActionId]?.label || "Commercial Proposal",
      presetPlan: derivedLicense.plan,
      presetWebUsers: webUsers,
      presetProductFamily: derivedLicense.family ?? "Professional",
      existingCustomer: snapshot,
    };
    switch (mode) {
      case "upgrade_license":
        return { ...base, initialStep: 0, projectNameHint: `License upgrade — ${projectBase}` };
      case "add_modules":
        return { ...base, initialStep: 1, projectNameHint: `Additional modules — ${projectBase}` };
      case "add_plugins":
        return { ...base, initialStep: 1, projectNameHint: `Plugins expansion — ${projectBase}` };
      case "add_users":
        return { ...base, initialStep: 1, projectNameHint: `Additional users — ${projectBase}` };
      case "change_hosting":
        return { ...base, initialStep: 0, projectNameHint: `Change hosting — ${projectBase}` };
      case "renew_agreement":
        return { ...base, initialStep: 4, projectNameHint: `Renewal — ${projectBase}` };
      default:
        return { ...base, initialStep: 0, projectNameHint: `Commercial proposal — ${projectBase}` };
    }
  };


  /**
   * Reopen a PERSISTED proposal in the canonical Proposal Builder.
   * The record and its items are loaded first, so nothing is ever rendered
   * (or re-saved) from wizard defaults.
   */
  const reopenProposal = async (proposalId: string) => {
    if (!proposalId || reopeningId) return;
    setReopeningId(proposalId);
    try {
      const { data: prop, error } = await supabase
        .from("proposals")
        .select("*")
        .eq("id", proposalId)
        .maybeSingle();
      if (error) throw error;
      if (!prop) {
        toast.error("This proposal is no longer available.");
        return;
      }
      const { data: propItems, error: itemsError } = await supabase
        .from("proposal_items")
        .select("*")
        .eq("proposal_id", proposalId)
        .order("sort_order", { ascending: true });
      if (itemsError) throw itemsError;

      const src = proposalSourceFromRecord(prop as any);
      if (!src) {
        toast.error("This proposal has no valid source record.");
        return;
      }
      setProposalSource(src);
      setEditingRenewalProposal(null);
      setCommercialCtx(null);
      setReopenReadOnly(isProposalReadOnly((prop as any).status, !readOnly));
      setReopenedProposal({ ...(prop as any), items: propItems || [] });
      setShowProposal(true);
    } catch (e: any) {
      toast.error(e?.message || "Could not open this proposal");
    } finally {
      setReopeningId(null);
    }
  };

  const openProposal = (mode: CommercialProposalMode) => {
    setReopenedProposal(null);
    setReopenReadOnly(false);
    if (mode === "renew_agreement") {
      if (!renewalRow?.id) {
        toast.error("No operational renewal record exists for this client yet.");
        return;
      }
      setProposalSource(
        renewalProposalSource({
          renewalId: renewalRow.id,
          clientId: client.id,
          partnerUuid: renewalRow.partner_uuid ?? client?.partner_uuid ?? null,
          contractId: renewalRow.contract_id ?? primaryContract?.id ?? null,
          licenseId: renewalRow.license_id ?? primaryLicense?.id ?? null,
        }),
      );
      setEditingRenewalProposal(renewalProposal ?? null);
    } else {
      // Existing customer, outside a renewal cycle. The proposal is anchored on
      // the CLIENT — a client uuid must never be written into a deal column.
      setProposalSource(
        clientProposalSource({
          clientId: client.id,
          partnerUuid: client?.partner_uuid ?? null,
          contractId: primaryContract?.id ?? null,
          licenseId: primaryLicense?.id ?? null,
        }),
      );
      setEditingRenewalProposal(null);
    }

    setCommercialCtx(buildContext(mode));
    setShowProposal(true);
  };

  // ── Canonical derived state (no divergent recalculation) ──────────────
  const effectiveRenewal = useMemo(
    () => resolvedRenewal ?? resolveRenewal({ contract: primaryContract, license: primaryLicense }),
    [resolvedRenewal, primaryContract, primaryLicense],
  );
  const summary = useMemo(
    () =>
      buildCommercialSummary({
        intelligence,
        resolvedRenewal: effectiveRenewal,
        contractStatus: (primaryContract as any)?.status || null,
        activeContractCount: primaryContract ? 1 : 0,
        intelligenceState,
      }, formatMoney),
    [intelligence, intelligenceState, effectiveRenewal, primaryContract],
  );

  // Retain adjudicated and rejected proposals so follow-up and activation remain reachable.
  const recentProposals = proposals as any[];

  const history = useMemo(
    () =>
      buildHistory([
        ...(proposals || []).map((p: any) => ({
          key: `proposal-${p.id}`,
          kind: "proposal" as const,
          title: `Proposal — ${p.project_name || p.client_name}`,
          meta: [
            proposalActionLabel(p),
            p.status ? `Status: ${p.status}` : null,
            p.total_recurring ? `Recurring ${formatMoney(p.total_recurring)}` : null,
            p.implementation_net ? `One-time ${formatMoney(p.implementation_net)}` : null,
            p.total_year_1 ? `Year 1 ${formatMoney(p.total_year_1)}` : null,
          ].filter(Boolean).join(" · ") || null,
          eventDate: p.proposal_date || p.created_at,
          recordedAt: p.created_at,
        })),
        ...(commercialNotes || []).map((n: any) => ({
          key: `note-${n.id}`,
          kind: "note" as const,
          title: "Commercial note",
          meta: (n.content || "").slice(0, 120),
          eventDate: n.created_at,
        })),
        ...(events || []).map((e: any) => ({
          key: `event-${e.id}`,
          kind: "event" as const,
          rawType: e.event_type,
          title: e.event_title || null,
          meta: e.event_description || null,
          eventDate: e.effective_date || e.occurred_at || e.created_at,
          recordedAt: e.imported_at || e.created_at,
        })),
      ]).slice(0, 20),
    [proposals, commercialNotes, events],
  );

  const handleCreateMeeting = async () => {
    if (!meetingTitle.trim()) { toast.error("Add a meeting title"); return; }
    try {
      await createTask.mutateAsync({
        title: meetingTitle.trim(),
        description: meetingNotes || undefined,
        due_date: meetingDate || undefined,
        task_type: "meeting",
        task_status: "Open",
        priority: "Medium",
        related_type: "client",
        related_entity_id: client.id,
        related_company: clientName,
      } as any);
      toast.success("Meeting scheduled");
      setShowMeeting(false);
      setMeetingTitle(""); setMeetingDate(""); setMeetingNotes("");
    } catch (e: any) {
      toast.error(e?.message || "Failed to create meeting");
    }
  };

  const handleCreateNote = async () => {
    if (!noteBody.trim()) { toast.error("Write a note"); return; }
    try {
      await createNote.mutateAsync({ client_id: client.id, content: noteBody.trim(), note_type: "commercial" } as any);
      toast.success("Commercial note added");
      setShowNote(false);
      setNoteBody("");
    } catch (e: any) {
      toast.error(e?.message || "Failed to add note");
    }
  };

  const toneClass = (tone: UrgencyTone) =>
    tone === "critical" ? "text-destructive" : tone === "warning" ? "text-amber-700" : tone === "calm" ? "text-emerald-700" : "text-muted-foreground";

  return (
    <div className="space-y-5">
      {/* ─── A. Renewal & revenue ─── */}
      <Card className="border-border/60 shadow-sm">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-semibold flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-primary" /> Renewal and revenue
          </CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Metric label="Contract status" value={summary.contractLabel} />
          <Metric
            label="Recurring revenue (ARR)"
            value={summary.arrLabel}
          />
          <Metric label="Year 1 value" value={summary.year1Label} />
          <Metric
            label="Next renewal"
            value={summary.renewalLabel}
            hint={<span className={toneClass(summary.urgency.tone)}>{summary.urgency.label}</span>}
          />
        </CardContent>
      </Card>

      {/* ─── B. Opportunities ─── */}
      <Card className="border-border/60 shadow-sm">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-semibold flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-primary" /> Proposals & follow-up
          </CardTitle>
        </CardHeader>
        <CardContent>
          {preparations.isError?<p role="alert" className="text-sm text-destructive mb-3">Preparation drafts could not be loaded. Refresh before creating another draft.</p>:null}
          {preparations.data?.length?<PreparationDraftList rows={preparations.data} onOpen={row=>{void reopenPreparation(row);}}/>:null}
          {recentProposals.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              {preparations.data?.length ? "Your saved preparation is above. It becomes a commercial Draft after its required checks are complete." : "No proposals yet. Create a proposal to get started; you can save it before completing every detail."}
            </p>
          ) : (
            <div className="space-y-2">
              {recentProposals.map((p: any) => (
                <button
                  key={p.id}
                  onClick={() => {const working=preparations.data?.find(row=>row.proposal_id===p.id);if(working)reopenPreparation(working);else reopenProposal(p.id);}}
                  disabled={reopeningId === p.id}
                  className="w-full flex items-center justify-between gap-3 rounded-lg border border-border/50 p-3 hover:bg-secondary/40 transition-colors text-left"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">
                      {p.commercial_reference && p.commercial_revision ? `${proposalIdentity(p)} · ` : ""}
                      {p.project_name || p.client_name}
                    </p>
                    <p className="text-xs text-muted-foreground break-words">
                      {proposalActionLabel(p)}
                      {" · "}
                      {p.proposal_date ? formatDateOnly(p.proposal_date) : "—"}
                      {p.total_recurring ? ` · ${p.addition_action ? "Annual increase" : "Recurring"} ${formatMoney(p.total_recurring)}` : ""}
                      {p.implementation_net ? ` · One-time ${formatMoney(p.implementation_net)}` : ""}
                      {p.total_year_1 ? ` · ${p.addition_action ? "Payable now" : "Year 1"} ${formatMoney(p.total_year_1)}` : ""}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <Badge variant="outline" className="text-[10px]">{p.addition_action && p.status === "Accepted" ? (p.commercial_addition_fulfillments?.requires_license_activation===false?"Services awarded":p.commercial_addition_fulfillments?.activated_at ? "License updated" : "Adjudicated · Activation pending") : p.addition_action && p.status === "Lost" ? "Rejected" : p.status || "Draft"}</Badge>
                    <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground" />
                  </div>
                </button>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* ─── C. Actions ─── */}
      <Card className="border-border/60 shadow-sm">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-semibold flex items-center gap-2">
            <FilePlus2 className="h-4 w-4 text-primary" /> Actions
          </CardTitle>
        </CardHeader>
        <CardContent>
          {readOnly && !canManageAdditions ? (
            <p className="text-sm text-muted-foreground">
              You have read-only access to this client. Commercial actions are handled by your account owner.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3">
              {canManageAdditions?<ActionButton icon={FilePlus2} label="Create proposal" hint="Software additions, services & discounts" onClick={()=>openProposal("add_users")}/>:null}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="group flex flex-col items-start gap-2 rounded-xl border border-primary/40 bg-primary/5 p-4 text-left hover:border-primary hover:bg-primary/10 transition-colors">
                    <div className="h-9 w-9 rounded-lg bg-primary text-primary-foreground flex items-center justify-center">
                      <FilePlus2 className="h-4 w-4" />
                    </div>
                    <div className="w-full flex items-center justify-between gap-2">
                      <div>
                        <p className="text-sm font-semibold text-foreground">Other commercial actions</p>
                        <p className="text-[11px] text-muted-foreground">License upgrade, hosting or renewal</p>
                      </div>
                      <ChevronDown className="h-4 w-4 text-muted-foreground" />
                    </div>
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-64">
                  <DropdownMenuLabel className="text-[11px] uppercase tracking-wide text-muted-foreground">
                    Commercial proposal type
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                    {allowedActions.filter(id => !["add_users","add_modules","add_plugins"].includes(id)).filter(id => !readOnly).map((id) => {
                    const m = PROPOSAL_MODES[id];
                    const Icon = m.icon;
                    return (
                      <DropdownMenuItem key={m.mode} onClick={() => openProposal(m.mode)} className="gap-2">
                        <Icon className="h-4 w-4 text-primary" />
                        <div className="flex-1">
                          <div className="text-sm font-medium">{m.label}</div>
                          <div className="text-[11px] text-muted-foreground">{m.hint}</div>
                        </div>
                      </DropdownMenuItem>
                    );
                  })}
                </DropdownMenuContent>
              </DropdownMenu>
              {canCreateTask && (
                <ActionButton icon={CalendarPlus} label="Create task" hint="Meeting or follow-up linked to this client" onClick={() => setShowMeeting(true)} />
              )}
              {!readOnly && <ActionButton icon={StickyNote} label="Log touchpoint" hint="Commercial note on this client" onClick={() => setShowNote(true)} />}
            </div>
          )}
        </CardContent>
      </Card>

      {/* ─── D. History ─── */}
      <Card className="border-border/60 shadow-sm">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-semibold flex items-center gap-2">
            <Clock className="h-4 w-4 text-primary" /> History
          </CardTitle>
        </CardHeader>
        <CardContent>
          {history.length === 0 ? (
            <p className="text-sm text-muted-foreground">No commercial history recorded yet.</p>
          ) : (
            <div className="space-y-3">
              {history.map((e) => {
                const Icon = e.kind === "proposal" ? FileText : e.kind === "note" ? MessageSquare : Sparkles;
                const proposalId = e.kind === "proposal" ? e.key.replace(/^proposal-/, "") : null;
                return (
                  <div
                    key={e.key}
                    className={`flex gap-3 ${proposalId ? "cursor-pointer rounded-md hover:bg-secondary/40 transition-colors" : ""}`}
                    role={proposalId ? "button" : undefined}
                    tabIndex={proposalId ? 0 : undefined}
                    onClick={proposalId ? () => reopenProposal(proposalId) : undefined}
                    onKeyDown={
                      proposalId
                        ? (ev) => {
                            if (ev.key === "Enter" || ev.key === " ") {
                              ev.preventDefault();
                              reopenProposal(proposalId);
                            }
                          }
                        : undefined
                    }
                  >
                    <div className="mt-0.5 h-7 w-7 shrink-0 rounded-full bg-secondary flex items-center justify-center">
                      <Icon className="h-3.5 w-3.5 text-muted-foreground" />
                    </div>
                    <div className="min-w-0 flex-1 border-b border-border/40 pb-3">
                      <div className="flex items-start justify-between gap-2 flex-wrap">
                        <p className="text-sm font-medium text-foreground break-words">{e.title}</p>
                        <span className="text-[11px] text-muted-foreground shrink-0">{e.eventDateLabel}</span>
                      </div>
                      {e.meta && <p className="text-xs text-muted-foreground mt-0.5 break-words">{e.meta}</p>}
                      <div className="flex items-center gap-2 mt-1 flex-wrap">
                        <Badge variant="secondary" className="text-[10px]">
                          {e.isSystem ? "System activity" : "Customer interaction"}
                        </Badge>
                        {e.recordedLabel && (
                          <span className="text-[10px] text-muted-foreground">{e.recordedLabel}</span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {/* ─── Proposal Builder (reuse) ─── */}
      {showProposal && (
        <CreateProposalDialog
          open={showProposal}
          onOpenChange={(o) => {
            setShowProposal(o);
            if (!o) {
              setReopenedProposal(null);
              setReopenReadOnly(false);
            }
          }}
          proposalSource={proposalSource}
          editingProposal={
            reopenedProposal ?? (proposalSource?.source_type === "renewal" ? editingRenewalProposal : null)
          }
          readOnly={reopenReadOnly}
          canManageClient={!readOnly || canManageAdditions}

          defaultClientName={clientName}
          defaultCountry={client.country || null}
          commercialContext={commercialCtx}
        />
      )}

      {/* ─── Schedule Meeting ─── */}
      <Dialog open={showMeeting} onOpenChange={setShowMeeting}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Schedule Meeting — {clientName}</DialogTitle>
          </DialogHeader>
          <div className="space-y-3">
            <div>
              <Label className="text-xs">Meeting title</Label>
              <Input
                value={meetingTitle}
                onChange={(e) => setMeetingTitle(e.target.value)}
                placeholder="e.g. QBR with account owner"
                className="h-9 text-sm"
                autoFocus
              />
            </div>
            <div>
              <Label className="text-xs">Date</Label>
              <Input
                type="date"
                value={meetingDate}
                onChange={(e) => setMeetingDate(e.target.value)}
                className="h-9 text-sm"
              />
            </div>
            <div>
              <Label className="text-xs">Notes</Label>
              <Textarea
                value={meetingNotes}
                onChange={(e) => setMeetingNotes(e.target.value)}
                rows={3}
                className="text-sm"
                placeholder="Agenda, participants…"
              />
            </div>
            <p className="text-[11px] text-muted-foreground">
              Linked to {clientName}. Owner defaults to you.
            </p>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowMeeting(false)}>Cancel</Button>
            <Button onClick={handleCreateMeeting} disabled={createTask.isPending}>Schedule</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* ─── Commercial Note ─── */}
      <Dialog open={showNote} onOpenChange={setShowNote}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>New Commercial Note</DialogTitle>
          </DialogHeader>
          <div className="space-y-2">
            <Textarea
              value={noteBody}
              onChange={(e) => setNoteBody(e.target.value)}
              rows={5}
              className="text-sm"
              placeholder="Deal context, budget signals, decision-maker, next step…"
              autoFocus
            />
            <p className="text-[11px] text-muted-foreground">
              Saved as a Commercial note on {clientName}.
            </p>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowNote(false)}>Cancel</Button>
            <Button onClick={handleCreateNote} disabled={createNote.isPending}>Save Note</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function ActionButton({
  icon: Icon, label, hint, onClick,
}: { icon: any; label: string; hint: string; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="group flex flex-col items-start gap-2 rounded-xl border border-border/60 bg-background p-4 text-left hover:border-primary/50 hover:bg-primary/5 transition-colors"
    >
      <div className="h-9 w-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
        <Icon className="h-4 w-4" />
      </div>
      <div>
        <p className="text-sm font-semibold text-foreground">{label}</p>
        <p className="text-[11px] text-muted-foreground">{hint}</p>
      </div>
    </button>
  );
}

function Metric({ label, value, hint }: { label: string; value: React.ReactNode; hint?: React.ReactNode }) {
  return (
    <div className="min-w-0">
      <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">{label}</p>
      <p className="text-sm font-semibold text-foreground mt-1 break-words">{value}</p>
      {hint && <p className="text-[11px] mt-0.5 break-words">{hint}</p>}
    </div>
  );
}
