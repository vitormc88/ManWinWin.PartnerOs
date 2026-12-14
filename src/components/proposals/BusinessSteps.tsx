/**
 * Business proposal wizard step content.
 *
 * Renders Software/Services/Preview steps for Business proposals.
 * Independent from the Professional flow — does NOT touch Professional logic.
 */
import { useMemo } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Trash2 } from "lucide-react";
import {
  computeBusinessOptions,
  ONSITE_RATES,
  type BusinessConfig,
  type BusinessOptionTotals,
  type BusinessLineItem,
  type OnsiteRegion,
  DEFAULT_BUSINESS_DISCOUNTS,
} from "@/lib/proposal-business-engine";
import type {
  PricingRule,
  ProposalLanguage,
  ProposalMode,
  ProposalLicenseModel,
} from "@/types/proposal";
import { formatEuro } from "@/lib/proposal-i18n";
import { serviceHourValue } from "@/lib/proposal-implementation-hours";
import { conflictingTravelLines, detectTravelExpense, TRAVEL_EXPENSES, travelExpenseLabel, travelExpenseNote, type TravelExpense } from "@/lib/proposal-travel-expenses";
import {
  clampDiscountPct,
  PARTNER_MAX_SOFTWARE_DISCOUNT_PCT,
  PARTNER_MAX_SERVICES_DISCOUNT_PCT,
} from "@/lib/proposal-discount-policy";

export interface BusinessStepsProps {
  rules: PricingRule[];
  language: ProposalLanguage;
  config: BusinessConfig;
  onChange: (next: BusinessConfig) => void;
  proposalMode: ProposalMode;
  /** Max % discount allowed on software channels for the current user. */
  softwareDiscountMax?: number;
  /** Max % discount allowed on service channels for the current user. */
  servicesDiscountMax?: number;
}

export function BusinessSoftwareStep({ config, onChange, softwareDiscountMax = PARTNER_MAX_SOFTWARE_DISCOUNT_PCT }: BusinessStepsProps) {
  const update = <K extends keyof BusinessConfig>(k: K, v: BusinessConfig[K]) =>
    onChange({ ...config, [k]: v });
  const discounts = config.discounts || DEFAULT_BUSINESS_DISCOUNTS;
  const updDisc = <K extends keyof typeof discounts>(k: K, v: (typeof discounts)[K]) =>
    onChange({ ...config, discounts: { ...discounts, [k]: v } });
  const softwareMax = Math.max(0, Math.min(100, Number(softwareDiscountMax) || 0));
  const clampPct = (n: number) => clampDiscountPct(n, softwareMax);

  return (
    <div className="space-y-4">
      <div className="bg-secondary/40 border rounded-lg p-4">
        <h4 className="text-sm font-semibold text-foreground mb-1">
          Maintenance Module — always included
        </h4>
        <p className="text-[11px] text-muted-foreground">
          Includes <strong>3 BackOffice/simultaneous accesses</strong> and{" "}
          <strong>1 Web/Mobile user</strong> by default.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <ToggleCard
          label="Maintenance Requests Module"
          checked={config.includeRequests}
          onChange={(v) => update("includeRequests", v)}
        />
        <ToggleCard
          label="Stock Management Module"
          checked={config.includeStock}
          onChange={(v) => update("includeStock", v)}
        />
        <ToggleCard
          label="Purchase Management Module"
          checked={config.includePurchase}
          onChange={(v) => update("includePurchase", v)}
        />
        <ToggleCard
          label="API ManWinWin"
          checked={config.api}
          onChange={(v) => update("api", v)}
          hint="600 € / year"
        />
      </div>

      <div className="border rounded-lg p-3 space-y-2">
        <p className="text-xs font-semibold text-foreground">Plugins</p>
        <div className="grid grid-cols-2 gap-3">
          <ToggleCard
            label="Data Import Tool"
            checked={config.pluginImport}
            onChange={(v) => update("pluginImport", v)}
          />
          <ToggleCard
            label="Workflow Email Notifications"
            checked={config.pluginWorkflow}
            onChange={(v) => update("pluginWorkflow", v)}
          />
          <ToggleCard
            label="Advanced Reports"
            checked={config.pluginAdvancedReports}
            onChange={(v) => update("pluginAdvancedReports", v)}
          />
          <ToggleCard
            label="SLA"
            checked={config.pluginSLA}
            onChange={(v) => update("pluginSLA", v)}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="bg-card border rounded-lg p-3">
          <Label className="text-xs">Additional BackOffice users</Label>
          <Input
            type="number"
            min={0}
            value={config.additionalBackoffice}
            onChange={(e) =>
              update("additionalBackoffice", Math.max(0, Number(e.target.value) || 0))
            }
          />
          <p className="text-[11px] text-muted-foreground mt-1">
            Beyond the 3 included. Triggers extra SaaS hosting if hosting = SaaS.
          </p>
        </div>
        <div className="bg-card border rounded-lg p-3">
          <Label className="text-xs">Additional Web/Mobile users</Label>
          <Input
            type="number"
            min={0}
            value={config.additionalWebUsers}
            onChange={(e) =>
              update("additionalWebUsers", Math.max(0, Number(e.target.value) || 0))
            }
          />
          <p className="text-[11px] text-muted-foreground mt-1">
            Business includes 1 Web/Mobile user by default. Add only the additional
            Web/Mobile users (240 € / user / year).
          </p>
        </div>
      </div>

      {/* Discounts */}
      <div className="bg-card border rounded-lg p-3 space-y-3">
        <p className="text-xs font-semibold text-foreground">Discounts</p>
        <div className="grid grid-cols-3 gap-3">
          <div>
            <Label className="text-xs">Software discount %</Label>
            <Input
              type="number"
              min={0}
              max={softwareMax}
              value={discounts.softwarePct}
              onChange={(e) => updDisc("softwarePct", clampPct(Number(e.target.value)))}
            />
            <p className="text-[10px] text-muted-foreground mt-1">
              Applies to modules, plugins and additional BackOffice users. Max {softwareMax}%.
            </p>
          </div>
          <div>
            <Label className="text-xs">Web/Mobile users discount % (max {softwareMax}%)</Label>
            <Input
              type="number"
              min={0}
              max={softwareMax}
              value={discounts.webUsersPct}
              onChange={(e) => updDisc("webUsersPct", clampPct(Number(e.target.value)))}
              disabled={config.additionalWebUsers <= 0}
            />
            <div className="flex items-center justify-between mt-2">
              <Label className="text-[11px] text-muted-foreground">Apply to renewals</Label>
              <Switch
                checked={discounts.webUsersRenews}
                onCheckedChange={(v) => updDisc("webUsersRenews", v)}
                disabled={discounts.webUsersPct <= 0 || config.additionalWebUsers <= 0}
              />
            </div>
          </div>
          <div>
            <Label className="text-xs">API discount %</Label>
            <Input
              type="number"
              min={0}
              max={softwareMax}
              value={discounts.apiPct}
              onChange={(e) => updDisc("apiPct", clampPct(Number(e.target.value)))}
              disabled={!config.api}
            />
            <p className="text-[10px] text-muted-foreground mt-1">Optional. API recurs each year. Max {softwareMax}%.</p>
          </div>
        </div>
        <p className="text-[11px] text-muted-foreground">
          S&AT and SaaS hosting are <strong>never</strong> discounted. KeepIT S&AT is computed from
          the original (gross) license amount.
        </p>
      </div>
    </div>
  );
}

export function BusinessServicesStep({ config, onChange, servicesDiscountMax = PARTNER_MAX_SERVICES_DISCOUNT_PCT }: BusinessStepsProps) {
  const discounts = config.discounts || DEFAULT_BUSINESS_DISCOUNTS;
  const servicesMax = Math.max(0, Math.min(100, Number(servicesDiscountMax) || 0));
  const clampPct = (n: number) => clampDiscountPct(n, servicesMax);

  const updImpl = <K extends keyof BusinessConfig["implementation"]>(
    k: K,
    v: BusinessConfig["implementation"][K],
  ) => onChange({ ...config, implementation: { ...config.implementation, [k]: v } });

  const addCustom = () =>
    updImpl("customServices", [
      ...config.implementation.customServices,
      { label: "Custom service", price: 0 },
    ]);
  const removeCustom = (i: number) =>
    updImpl(
      "customServices",
      config.implementation.customServices.filter((_, idx) => idx !== i),
    );
  const excludedExpenses = config.implementation.excludedTravelExpenses ?? [];
  const travelTreatment = excludedExpenses.length === 0 ? "included"
    : excludedExpenses.length === TRAVEL_EXPENSES.length ? "separate" : "partial";
  const travelConflicts = conflictingTravelLines(config.implementation);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-4">
        <div>
          <Label>Implementation Type</Label>
          <Select
            value={config.implementation.type}
            onValueChange={(v) => updImpl("type", v as any)}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="RCI Business">RCI Business (default)</SelectItem>
              <SelectItem value="Onsite">Onsite</SelectItem>
              <SelectItem value="Custom">Custom</SelectItem>
            </SelectContent>
          </Select>
          <p className="text-[11px] text-muted-foreground mt-1">
            RCI Business automatically adds add-ons matching your selected modules/plugins.
          </p>
        </div>
        <div>
          <Label>Live Sessions (2h each)</Label>
          <Input
            type="number"
            min={0}
            value={config.implementation.liveSessions}
            onChange={(e) =>
              updImpl("liveSessions", Math.max(0, Number(e.target.value) || 0))
            }
          />
          <p className="text-[11px] text-muted-foreground mt-1">405 € each</p>
        </div>
        <div>
          <Label>Services discount % (max {servicesMax}%)</Label>
          <Input
            type="number"
            min={0}
            max={servicesMax}
            value={discounts.servicesPct}
            onChange={(e) =>
              onChange({
                ...config,
                discounts: { ...discounts, servicesPct: clampPct(Number(e.target.value)) },
              })
            }
          />
          <p className="text-[10px] text-muted-foreground mt-1">
            Applies to RCI, Onsite, and custom service lines. Max {servicesMax}%.
          </p>
        </div>
      </div>

      {config.implementation.type === "Onsite" && (
        <div className="grid grid-cols-3 gap-3 border rounded-lg p-3 bg-secondary/30">
          <div>
            <Label className="text-xs">Client days</Label>
            <Input
              type="number"
              min={0}
              value={config.implementation.onsiteClientDays || 0}
              onChange={(e) => updImpl("onsiteClientDays", Number(e.target.value) || 0)}
            />
          </div>
          <div>
            <Label className="text-xs">BackOffice days</Label>
            <Input
              type="number"
              min={0}
              value={config.implementation.onsiteBackofficeDays || 0}
              onChange={(e) => updImpl("onsiteBackofficeDays", Number(e.target.value) || 0)}
            />
          </div>
          <div>
            <Label className="text-xs">Region</Label>
            <Select
              value={(config.implementation.onsiteRegion as OnsiteRegion) || "Portugal"}
              onValueChange={(v) => updImpl("onsiteRegion", v as OnsiteRegion)}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Portugal">Portugal (695€ / 530€)</SelectItem>
                <SelectItem value="International">International (840€ / 530€)</SelectItem>
                <SelectItem value="Western Europe">Western Europe (1080€ / 790€)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <p className="col-span-3 text-[11px] text-muted-foreground italic">
            Rates: Client day / BackOffice day. Add custom service lines below for any extras.
          </p>
        </div>
      )}

      {config.implementation.type !== "RCI Business" && (
        <div className="space-y-2 rounded-lg border p-3">
          <Label htmlFor="business-travel-treatment">How are travel expenses billed?</Label>
          <Select value={travelTreatment} onValueChange={(value) => {
            if (value === "included") updImpl("excludedTravelExpenses", []);
            if (value === "separate") updImpl("excludedTravelExpenses", [...TRAVEL_EXPENSES]);
            if (value === "partial") updImpl("excludedTravelExpenses", ["travel"]);
          }}>
            <SelectTrigger id="business-travel-treatment"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="included">Included in the quoted price</SelectItem>
              <SelectItem value="separate">All billed separately</SelectItem>
              <SelectItem value="partial">Partially included</SelectItem>
            </SelectContent>
          </Select>
          <p className="text-xs text-muted-foreground">Add an itemised expense below only if its price is part of this proposal. For partial inclusion, select the expenses billed separately.</p>
          {travelTreatment === "partial" && (
            <fieldset className="grid gap-2 sm:grid-cols-2">
              <legend className="mb-1 text-xs font-medium">Expenses billed separately</legend>
              {TRAVEL_EXPENSES.map(expense => (
                <label key={expense} className="flex items-center gap-2 text-sm capitalize">
                  <input type="checkbox" checked={excludedExpenses.includes(expense)} onChange={(event) =>
                    updImpl("excludedTravelExpenses", event.target.checked
                      ? [...excludedExpenses, expense] : excludedExpenses.filter(item => item !== expense))}
                  />
                  {travelExpenseLabel(expense, "EN")}
                </label>
              ))}
            </fieldset>
          )}
          {travelConflicts.length > 0 && (
            <p role="alert" className="text-sm text-destructive">These expenses are marked as billed separately but are priced in the proposal: {travelConflicts.join(", ")}.</p>
          )}
        </div>
      )}
      <div className="border rounded-lg overflow-hidden">
        <div className="px-3 py-2 bg-secondary/50 flex items-center justify-between">
          <h4 className="text-xs font-semibold text-foreground">
            Custom service lines ({config.implementation.customServices.length})
          </h4>
          <Button size="sm" variant="outline" onClick={addCustom}>
            <Plus className="h-3.5 w-3.5 mr-1" />
            Add custom
          </Button>
        </div>
        <div className="divide-y">
          {config.implementation.customServices.map((cs, idx) => (
            <div key={idx} className="p-2 grid grid-cols-12 gap-2 items-center">
              <Input
                className="col-span-7 h-8"
                value={cs.label}
                onChange={(e) => {
                  const next = [...config.implementation.customServices];
                  next[idx] = { ...cs, label: e.target.value };
                  updImpl("customServices", next);
                }}
              />
              <Input
                type="number"
                className="col-span-4 h-8 text-right"
                value={cs.price}
                onChange={(e) => {
                  const next = [...config.implementation.customServices];
                  next[idx] = { ...cs, price: Number(e.target.value) || 0 };
                  updImpl("customServices", next);
                }}
              />
              <Button
                size="icon"
                variant="ghost"
                onClick={() => removeCustom(idx)}
                className="col-span-1 h-8 w-8 text-muted-foreground hover:text-destructive"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </Button>
              {!cs.travelExpense && !detectTravelExpense(cs.label) && (
                <div className="col-span-12 grid grid-cols-2 gap-2">
                  {([
                    ["consultancy_hours", "Consultancy & training (h)"],
                    ["backoffice_hours", "Backoffice (h)"],
                  ] as const).map(([field, label]) => (
                    <Label key={field} className="text-xs">{label}
                      <Input type="number" min={0} step="any" className="h-8"
                        value={cs[field] ?? ""} onChange={(e) => {
                          const next = [...config.implementation.customServices];
                          next[idx] = { ...cs, [field]: serviceHourValue(e.target.value) };
                          updImpl("customServices", next);
                        }} />
                    </Label>
                  ))}
                </div>
              )}
              {config.implementation.type !== "RCI Business" && (
                <label className="col-span-12 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                  Expense category
                  <select className="rounded border bg-background p-1" value={cs.travelExpense ?? ""} onChange={(event) => {
                    const next = [...config.implementation.customServices];
                    next[idx] = { ...cs, travelExpense: (event.target.value || undefined) as TravelExpense | undefined };
                    updImpl("customServices", next);
                  }}>
                    <option value="">{detectTravelExpense(cs.label) ? `Automatic (${travelExpenseLabel(detectTravelExpense(cs.label)!, "EN")})` : "Uncategorised service"}</option>
                    {TRAVEL_EXPENSES.map(expense => <option key={expense} value={expense}>{travelExpenseLabel(expense, "EN")}</option>)}
                  </select>
                </label>
              )}
            </div>
          ))}
          {config.implementation.customServices.length === 0 && (
            <div className="p-3 text-center text-xs text-muted-foreground">
              No custom services yet
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ToggleCard({
  label,
  checked,
  onChange,
  hint,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  hint?: string;
}) {
  return (
    <div className="flex items-center justify-between bg-card border rounded-lg p-3">
      <div className="min-w-0">
        <p className="text-sm font-medium text-foreground">{label}</p>
        {hint && <p className="text-[11px] text-muted-foreground">{hint}</p>}
      </div>
      <Switch checked={checked} onCheckedChange={onChange} />
    </div>
  );
}

export function BusinessPreviewStep({
  rules,
  config,
  language,
  proposalMode,
}: BusinessStepsProps) {
  const models = useMemo<ProposalLicenseModel[]>(() => {
    if (proposalMode === "keepit_only") return ["keepit"];
    if (proposalMode === "useit_only") return ["useit"];
    return ["keepit", "useit"];
  }, [proposalMode]);

  const result = useMemo(
    () => computeBusinessOptions(rules, config, models),
    [rules, config, models],
  );

  const fmt = (n: number) => formatEuro(n, language);

  const allOptions: Array<{ key: ProposalLicenseModel; data: BusinessOptionTotals | null; title: string }> = [
    { key: "keepit", data: result.keepit, title: "KeepIT (lifetime license)" },
    { key: "useit", data: result.useit, title: "UseIT (annual license)" },
  ];
  const options = allOptions.filter((o) => models.includes(o.key));

  const isCompare = options.length > 1;
  const expenseNote = travelExpenseNote(config.implementation, language);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 flex-wrap">
        <Badge variant="secondary">Business</Badge>
        <Badge variant="outline">
          Hosting: {config.deployment === "saas" ? "SaaS" : "On-Premise"}
        </Badge>
        <Badge variant="outline">
          Mode: {proposalMode === "compare_keepit_useit" ? "Compare KeepIT vs UseIT" : proposalMode === "keepit_only" ? "KeepIT only" : "UseIT only"}
        </Badge>
        {config.implementation.type === "Onsite" && (
          <Badge variant="outline">
            Onsite region: {config.implementation.onsiteRegion || "Portugal"}
          </Badge>
        )}
      </div>

      {config.implementation.type !== "RCI Business" && (
        <p className="rounded-lg border p-3 text-sm">{expenseNote || "Travel expenses are included in the quoted price. The proposal will omit the exclusion note."}</p>
      )}
      <div className={`grid ${isCompare ? "grid-cols-2" : "grid-cols-1"} gap-4`}>
        {options.map((opt) =>
          opt.data ? (
            <OptionCard key={opt.key} title={opt.title} data={opt.data} fmt={fmt} />
          ) : (
            <div key={opt.key} className="border border-dashed rounded-lg p-6 text-center text-sm text-muted-foreground">
              Pricing rules missing for {opt.title}
            </div>
          ),
        )}
      </div>

      {isCompare && result.keepit && result.useit && (
        <FiveYearDelta keepit={result.keepit} useit={result.useit} fmt={fmt} />
      )}
    </div>
  );
}

function FiveYearDelta({
  keepit,
  useit,
  fmt,
}: {
  keepit: BusinessOptionTotals;
  useit: BusinessOptionTotals;
  fmt: (n: number) => string;
}) {
  const diff = +(keepit.totalFiveYears - useit.totalFiveYears).toFixed(2);
  const absDiff = Math.abs(diff);
  const ok = absDiff <= 1;
  const hasDiscounts = keepit.hasDiscounts || useit.hasDiscounts;

  // Per-channel discount totals (sum of line discountAmount).
  const sumDisc = (
    o: BusinessOptionTotals,
    pred: (l: BusinessLineItem) => boolean,
  ) => +o.software.filter(pred).reduce((s, l) => s + l.discountAmount, 0).toFixed(2);

  const kSoft = sumDisc(keepit, (l) => l.category !== "web_user");
  const uSoft = sumDisc(useit, (l) => l.category !== "web_user");
  const kWeb = sumDisc(keepit, (l) => l.category === "web_user");
  const uWeb = sumDisc(useit, (l) => l.category === "web_user");
  const kApi = +(keepit.api?.discountAmount || 0).toFixed(2);
  const uApi = +(useit.api?.discountAmount || 0).toFixed(2);
  const kSvc = +keepit.services.reduce((s, l) => s + l.discountAmount, 0).toFixed(2);
  const uSvc = +useit.services.reduce((s, l) => s + l.discountAmount, 0).toFixed(2);

  // Delta = KeepIT discount − UseIT discount (signed; how much more KeepIT was discounted).
  // Expressed as impact on (KeepIT − UseIT) totals: KeepIT discount reduces KeepIT more,
  // so a larger KeepIT discount makes (KeepIT − UseIT) smaller, i.e. delta sign = −(kDisc − uDisc).
  const dSoft = +(uSoft - kSoft).toFixed(2);
  const dWeb = +(uWeb - kWeb).toFixed(2);
  const dApi = +(uApi - kApi).toFixed(2);
  const dSvc = +(uSvc - kSvc).toFixed(2);
  const dTotal = +(dSoft + dWeb + dApi + dSvc).toFixed(2);

  const explained = hasDiscounts && Math.abs(diff - dTotal) <= 1;

  let label: string;
  let tone: "ok" | "warn";
  if (ok) {
    label = "OK (within 1 €)";
    tone = "ok";
  } else if (explained) {
    label = "OK — difference explained by discounts";
    tone = "ok";
  } else if (hasDiscounts) {
    label = "Check pricing — unexplained difference";
    tone = "warn";
  } else {
    label = "Check pricing";
    tone = "warn";
  }

  const Row = ({ k, v, bold }: { k: string; v: string; bold?: boolean }) => (
    <div className={`flex justify-between ${bold ? "font-semibold" : ""}`}>
      <span className={bold ? "" : "text-muted-foreground"}>{k}</span>
      <span className="tabular-nums">{v}</span>
    </div>
  );

  return (
    <div className="border rounded-lg p-3 bg-secondary/30 text-xs space-y-1">
      <p className="font-semibold text-foreground">5-year verification (KeepIT vs UseIT)</p>
      <Row k="KeepIT 5-year total" v={fmt(keepit.totalFiveYears)} />
      <Row k="UseIT 5-year total" v={fmt(useit.totalFiveYears)} />
      <div className="flex justify-between font-semibold">
        <span>Difference (KeepIT − UseIT)</span>
        <span className={`tabular-nums ${tone === "ok" ? "text-emerald-700" : "text-amber-700"}`}>
          {fmt(diff)} — {label}
        </span>
      </div>

      {hasDiscounts && (
        <>
          <p className="pt-2 text-[11px] italic text-muted-foreground">
            Difference caused by discounts. Percentage discounts apply to different KeepIT and UseIT bases.
          </p>
          <div className="mt-1 pt-2 border-t space-y-0.5">
            <p className="font-semibold text-foreground">Discount delta breakdown</p>
            <Row k="KeepIT software discount" v={`-${fmt(kSoft)}`} />
            <Row k="UseIT software discount" v={`-${fmt(uSoft)}`} />
            <Row k="Software discount delta" v={fmt(dSoft)} bold />

            <Row k="KeepIT web discount" v={`-${fmt(kWeb)}`} />
            <Row k="UseIT web discount" v={`-${fmt(uWeb)}`} />
            <Row k="Web discount delta" v={fmt(dWeb)} bold />

            <Row k="KeepIT API discount" v={`-${fmt(kApi)}`} />
            <Row k="UseIT API discount" v={`-${fmt(uApi)}`} />
            <Row k="API discount delta" v={fmt(dApi)} bold />

            <Row k="KeepIT services discount" v={`-${fmt(kSvc)}`} />
            <Row k="UseIT services discount" v={`-${fmt(uSvc)}`} />
            <Row k="Services discount delta" v={fmt(dSvc)} bold />

            <div className="pt-1 mt-1 border-t">
              <Row k="Total discount delta" v={fmt(dTotal)} bold />
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function OptionCard({
  title,
  data,
  fmt,
}: {
  title: string;
  data: BusinessOptionTotals;
  fmt: (n: number) => string;
}) {
  const hasDiscounts = data.hasDiscounts;

  const renderLine = (l: BusinessLineItem) => {
    if (!hasDiscounts || l.discountAmount === 0) {
      return (
        <div key={`${l.code}-${l.label}`} className="flex justify-between text-xs">
          <span className="text-muted-foreground truncate pr-2">
            {l.label}
            {l.qty > 1 ? ` ×${l.qty}` : ""}
          </span>
          <span className="font-medium tabular-nums shrink-0">{fmt(l.netAmount)}</span>
        </div>
      );
    }
    return (
      <div key={`${l.code}-${l.label}`} className="grid grid-cols-12 gap-1 text-xs items-center">
        <span className="text-muted-foreground truncate col-span-5">
          {l.label}
          {l.qty > 1 ? ` ×${l.qty}` : ""}
        </span>
        <span className="text-right tabular-nums col-span-3 text-muted-foreground line-through">
          {fmt(l.amount)}
        </span>
        <span className="text-right tabular-nums col-span-2 text-amber-700">
          -{l.discountPct}%
        </span>
        <span className="text-right tabular-nums col-span-2 font-medium">{fmt(l.netAmount)}</span>
      </div>
    );
  };

  return (
    <div className="border rounded-lg overflow-hidden bg-card">
      <div className="px-3 py-2 bg-secondary/60 border-b">
        <h4 className="text-sm font-semibold text-foreground">{title}</h4>
      </div>
      <div className="p-3 space-y-3">
        <Section title="Software">
          {data.software.length === 0 ? <Empty /> : data.software.map(renderLine)}
        </Section>
        {data.api && (
          <Section title="API">{renderLine(data.api)}</Section>
        )}
        {data.hosting.length > 0 && (
          <Section title="SaaS Hosting">{data.hosting.map(renderLine)}</Section>
        )}
        {data.sat && (
          <Section title="S&AT">
            {data.model === "useit" ? (
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">{data.sat.label}</span>
                <span className="font-medium">included</span>
              </div>
            ) : (
              renderLine(data.sat)
            )}
          </Section>
        )}
        {data.services.length > 0 && (
          <Section title="Services (one-time)">{data.services.map(renderLine)}</Section>
        )}

        <div className="border-t pt-2 space-y-1">
          <div className="flex justify-between text-sm">
            <span>Year 1 total</span>
            <span className="font-bold text-primary tabular-nums">{fmt(data.totalYear1)}</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-muted-foreground">Year 2+ per year</span>
            <span className="font-semibold tabular-nums">{fmt(data.totalYear2Plus)}</span>
          </div>
        </div>

        <CalculationBreakdown data={data} fmt={fmt} />
      </div>
    </div>
  );
}

function CalculationBreakdown({
  data,
  fmt,
}: {
  data: BusinessOptionTotals;
  fmt: (n: number) => string;
}) {
  const isKeepIt = data.model === "keepit";

  // Split software lines: base license (modules/plugins/BackOffice or UseIT derived) vs additional Web/Mobile users.
  const baseLicenseLines = data.software.filter((l) => l.category !== "web_user");
  const webUserLines = data.software.filter((l) => l.category === "web_user");

  const baseGross = baseLicenseLines.reduce((s, l) => s + l.amount, 0);
  const baseDisc = baseLicenseLines.reduce((s, l) => s + l.discountAmount, 0);
  const baseNet = baseLicenseLines.reduce((s, l) => s + l.netAmount, 0);
  const baseDiscPct = baseLicenseLines.find((l) => l.discountPct > 0)?.discountPct || 0;

  const webGross = webUserLines.reduce((s, l) => s + l.amount, 0);
  const webDisc = webUserLines.reduce((s, l) => s + l.discountAmount, 0);
  const webNet = webUserLines.reduce((s, l) => s + l.netAmount, 0);
  const webDiscPct = webUserLines.find((l) => l.discountPct > 0)?.discountPct || 0;
  const webDiscRenewal = webUserLines.some((l) => l.discountAppliesToRenewal);

  const apiGross = data.api?.amount || 0;
  const apiDisc = data.api?.discountAmount || 0;
  const apiNet = data.api?.netAmount || 0;
  const hostingBase = data.hosting.find((l) => l.code === "BUS_SAAS_HOSTING_BASE");
  const hostingExtra = data.hosting.find((l) => l.code === "BUS_SAAS_HOSTING_ADDITIONAL_BACKOFFICE");
  const hostingTotal = data.hosting.reduce((s, l) => s + l.netAmount, 0);
  const servicesGross = data.services.reduce((s, l) => s + l.amount, 0);
  const servicesDisc = data.services.reduce((s, l) => s + l.discountAmount, 0);
  const servicesNet = data.services.reduce((s, l) => s + l.netAmount, 0);
  const satAmount = data.sat?.netAmount || 0;

  const recurringSoftware = data.software
    .filter((l) => l.recurring)
    .reduce((s, l) => s + (l.discountAppliesToRenewal ? l.netAmount : l.amount), 0);
  const apiRecurring = data.api ? (data.api.discountAppliesToRenewal ? apiNet : apiGross) : 0;

  const Row = ({ label, value, bold }: { label: string; value: string; bold?: boolean }) => (
    <div className={`flex justify-between text-[11px] ${bold ? "font-semibold text-foreground" : "text-muted-foreground"}`}>
      <span>{label}</span>
      <span className="tabular-nums">{value}</span>
    </div>
  );

  return (
    <details className="border-t pt-2 mt-2 group">
      <summary className="cursor-pointer text-[11px] font-semibold text-primary select-none hover:underline">
        Calculation breakdown (audit)
      </summary>
      <div className="mt-2 space-y-3 bg-secondary/30 rounded p-2">
        {/* === KeepIT: license + S&AT === */}
        {isKeepIt && (
          <>
            <div className="space-y-0.5">
              <p className="text-[10px] uppercase font-bold text-muted-foreground">License</p>
              {baseLicenseLines.map((l) => (
                <Row
                  key={`brk-${l.code}-${l.label}`}
                  label={`  ${l.label}${l.qty > 1 ? ` ×${l.qty}` : ""}`}
                  value={fmt(l.amount)}
                />
              ))}
              <Row label="License gross subtotal (modules + plugins + add. BackOffice)" value={fmt(baseGross)} bold />
              <Row label={`– Software discount${baseDiscPct > 0 ? ` (${baseDiscPct}%)` : ""}`} value={`-${fmt(baseDisc)}`} />
              <Row label="License net subtotal" value={fmt(baseNet)} bold />
            </div>

            <div className="space-y-0.5">
              <p className="text-[10px] uppercase font-bold text-muted-foreground">S&AT</p>
              <Row
                label="License base for S&AT (gross modules + plugins + add. BackOffice)"
                value={fmt(data.satBreakdown.satBase)}
              />
              <Row
                label={`${data.satBreakdown.satPct}% × License base`}
                value={fmt(data.satBreakdown.satPercentageAmount)}
              />
              <Row label="+ Pre-contracted S&AT day" value={fmt(data.satBreakdown.baseSatDay)} />
              <Row label="+ Default included Web/Mobile user" value={fmt(data.satBreakdown.baseDefaultWeb)} />
              <Row label="Total S&AT (not discounted)" value={fmt(satAmount)} bold />
              <p className="text-[10px] italic text-muted-foreground pt-1">
                Note: additional Web/Mobile users, API, hosting and services are NOT part of the
                S&AT base. S&AT is computed from the gross license base (no software discount).
              </p>
            </div>
          </>
        )}

        {/* === UseIT: derived annual software/license base === */}
        {!isKeepIt && data.useItDerivation && (
          <div className="space-y-0.5">
            <p className="text-[10px] uppercase font-bold text-muted-foreground">
              UseIT annual software/license base
            </p>
            <Row
              label="KeepIT license base (modules + plugins + add. BackOffice)"
              value={fmt(data.useItDerivation.keepitLicenseBase)}
            />
            <Row label={`${data.useItDerivation.factorPct}% factor`} value={`${data.useItDerivation.factorPct}%`} />
            <Row
              label={`${data.useItDerivation.factorPct}% amount`}
              value={fmt(data.useItDerivation.factorAmount)}
            />
            <Row
              label="+ Included pre-contracted S&AT day"
              value={fmt(data.useItDerivation.baseSatDay)}
            />
            <Row
              label="+ Included default Web/Mobile user"
              value={fmt(data.useItDerivation.baseDefaultWeb)}
            />
            <Row
              label="Gross UseIT annual software/license base"
              value={fmt(data.useItDerivation.annualBase)}
              bold
            />
            <Row label={`– Software discount${baseDiscPct > 0 ? ` (${baseDiscPct}%)` : ""}`} value={`-${fmt(baseDisc)}`} />
            <Row label="Net UseIT annual software/license base" value={fmt(baseNet)} bold />
            <Row label="S&AT line" value="included in UseIT subscription (not discounted)" />
            <p className="text-[10px] italic text-muted-foreground pt-1">
              The 490 € S&AT day and 240 € default Web/Mobile user are already inside the
              derived annual base — they are NOT shown as separate customer-facing lines.
            </p>
          </div>
        )}

        {/* === Additional Web/Mobile users (separate from software discount) === */}
        {webUserLines.length > 0 && (
          <div className="space-y-0.5">
            <p className="text-[10px] uppercase font-bold text-muted-foreground">
              Additional Web/Mobile users
            </p>
            <Row label="Quantity" value={`×${webUserLines.reduce((s, l) => s + l.qty, 0)}`} />
            <Row label="Gross (qty × 240 €/year)" value={fmt(webGross)} />
            <Row
              label={`– Web/Mobile discount${webDiscPct > 0 ? ` (${webDiscPct}%)` : ""}`}
              value={`-${fmt(webDisc)}`}
            />
            <Row label="Net (Year 1)" value={fmt(webNet)} bold />
            <Row
              label="Renewal behavior"
              value={
                webDiscPct === 0
                  ? "no discount"
                  : webDiscRenewal
                  ? "discount applies to renewals"
                  : "discount Year 1 only — gross from Year 2+"
              }
            />
          </div>
        )}

        {data.api && (
          <div className="space-y-0.5">
            <p className="text-[10px] uppercase font-bold text-muted-foreground">API</p>
            <Row label="API gross" value={fmt(apiGross)} />
            <Row label="API discount" value={apiDisc > 0 ? `-${fmt(apiDisc)} (${data.api.discountPct}%)` : "—"} />
            <Row label="API net" value={fmt(apiNet)} bold />
          </div>
        )}

        {data.hosting.length > 0 && (
          <div className="space-y-0.5">
            <p className="text-[10px] uppercase font-bold text-muted-foreground">SaaS Hosting</p>
            <Row label="Hosting base" value={fmt(hostingBase?.netAmount || 0)} />
            <Row
              label={`Hosting additional BackOffice${hostingExtra ? ` ×${hostingExtra.qty}` : ""}`}
              value={fmt(hostingExtra?.netAmount || 0)}
            />
            <Row label="Hosting total" value={fmt(hostingTotal)} bold />
          </div>
        )}

        {data.services.length > 0 && (
          <div className="space-y-0.5">
            <p className="text-[10px] uppercase font-bold text-muted-foreground">Services</p>
            <Row label="Services gross subtotal" value={fmt(servicesGross)} />
            <Row label="– Services discounts" value={`-${fmt(servicesDisc)}`} />
            <Row label="Services net subtotal" value={fmt(servicesNet)} bold />
          </div>
        )}

        <div className="space-y-0.5 border-t pt-2">
          <p className="text-[10px] uppercase font-bold text-muted-foreground">Totals</p>
          <Row
            label="Year 1 = Software net + API net + Hosting + S&AT + Services net"
            value={fmt(data.totalYear1)}
            bold
          />
          <Row
            label="Year 2+ = Recurring software + API recurring + Hosting + S&AT"
            value={fmt(data.totalYear2Plus)}
            bold
          />
          <Row label="  Recurring software portion" value={fmt(recurringSoftware)} />
          <Row label="  API recurring portion" value={fmt(apiRecurring)} />
        </div>

        <div className="space-y-0.5 border-t pt-2">
          <p className="text-[10px] uppercase font-bold text-muted-foreground">
            5-year verification (internal check)
          </p>
          <Row label="Year 1" value={fmt(data.totalYear1)} />
          <Row label="Year 2" value={fmt(data.totalYear2Plus)} />
          <Row label="Year 3" value={fmt(data.totalYear2Plus)} />
          <Row label="Year 4" value={fmt(data.totalYear2Plus)} />
          <Row label="Year 5" value={fmt(data.totalYear2Plus)} />
          <Row label="5-year total = Y1 + 4 × Y2+" value={fmt(data.totalFiveYears)} bold />
        </div>
      </div>
    </details>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-[10px] uppercase tracking-wide text-muted-foreground font-semibold mb-1">
        {title}
      </p>
      <div className="space-y-0.5">{children}</div>
    </div>
  );
}

function Empty() {
  return <p className="text-xs italic text-muted-foreground">—</p>;
}
