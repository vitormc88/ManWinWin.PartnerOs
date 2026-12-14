import { describe, expect, it, vi } from "vitest";
import { buildBusinessProposalItemRows } from "@/lib/business-proposal-items";
import { buildContractLinesFromProposal } from "@/lib/lifecycle-engine";
import { computeBusinessOption, DEFAULT_BUSINESS_CONFIG, type BusinessConfig } from "@/lib/proposal-business-engine";
import { buildBaselineProposalItems, buildRenewalBaseline } from "@/lib/renewal-baseline";
import type { PricingRule } from "@/types/proposal";

vi.mock("@/integrations/supabase/client", () => ({ supabase: {} }));

const rule = (code: string, unit_price: number, extra: Partial<PricingRule> = {}): PricingRule => ({
  id: code, code, label: code, category: "business", unit_price, unit_type: "one-time",
  currency: "EUR", active: true, notes: null, ...extra,
});
const rules = [
  rule("BUS_KEEPIT_MAINTENANCE_MODULE", 6800),
  ...["REQUESTS", "STOCK", "PURCHASE"].map((item) => rule(`BUS_KEEPIT_${item}_MODULE`, 1750)),
  ...["IMPORT", "WORKFLOW", "ADVANCED_REPORTS", "SLA"].map((item) => rule(`BUS_KEEPIT_PLUGIN_${item}`, 1150)),
  rule("BUS_KEEPIT_ADDITIONAL_BACKOFFICE", 950),
  rule("BUS_WEB_MOBILE_USER", 20, { unit_type: "per-user-month" }),
  rule("BUS_API", 600, { unit_type: "yearly" }),
  rule("BUS_KEEPIT_SAT", 0, { unit_type: "yearly", support_percentage: 17 }),
];
const config: BusinessConfig = {
  ...DEFAULT_BUSINESS_CONFIG,
  includeRequests: true,
  includeStock: true,
  includePurchase: true,
  pluginImport: true,
  pluginWorkflow: true,
  pluginAdvancedReports: true,
  pluginSLA: true,
  api: true,
  additionalBackoffice: 10,
  additionalWebUsers: 300,
  deployment: "on_premise",
  discounts: { softwarePct: 24.57172, webUsersPct: 75, webUsersRenews: true, apiPct: 0, servicesPct: 0 },
  implementation: {
    ...DEFAULT_BUSINESS_CONFIG.implementation,
    type: "Custom",
    customServices: [{ label: "Implementation", price: 6500 }],
  },
};
const total = (amounts: number[]) => Number(amounts.reduce((sum, amount) => sum + amount, 0).toFixed(2));
const award = { product_family: "Business", client_name: "Synthetic Business KeepIT", total_year_1: 50000 };

describe("Business item persistence and award", () => {
  it("preserves the agreed KeepIT amounts on saved lines, the contract and the first renewal", () => {
    const option = computeBusinessOption(rules, config, "keepit")!;
    const rows = buildBusinessProposalItemRows(option);
    expect(option.totalYear1).toBe(50000);
    expect(option.totalYear2Plus).toBe(23775.5);
    expect(total(rows.map((row) => row.gross_total))).toBe(110425.5);
    expect(total(rows.map((row) => row.discount_amount))).toBe(60425.5);
    expect(total(rows.map((row) => row.net_total))).toBe(50000);
    expect(rows.find((row) => row.item_code === "BUS_WEB_MOBILE_USER")).toMatchObject({
      qty: 300, unit_price: 20, total: 72000, gross_total: 72000, net_total: 18000,
      discount_type: "percent", discount_value: 75, apply_discount_to_renewal: true,
      is_recurring: true, line_type: "mww_web",
    });

    const contractLines = buildContractLinesFromProposal(award, rows);
    expect(total(contractLines.map((line) => line.amount))).toBe(50000);
    const baseline = buildRenewalBaseline({
      contractLines,
      license: { product: "Business KeepIT", license_model: "Perpetual" },
    });
    const renewal = buildBaselineProposalItems(baseline);
    expect(renewal.map((line) => [line.line_type, line.total])).toEqual([
      ["mww_web", 18000], ["plugin", 600], ["sat", 5175.5],
    ]);
    expect(baseline.currentRecurring).toBe(23775.5);
  });

  it("keeps a zero first-year recurring charge when the next period is billable", () => {
    const option = computeBusinessOption(rules, {
      ...config, discounts: { ...config.discounts, webUsersPct: 100, webUsersRenews: false },
    }, "keepit")!;
    const web = buildBusinessProposalItemRows(option).find((row) => row.item_code === "BUS_WEB_MOBILE_USER")!;
    const [line] = buildContractLinesFromProposal(award, [web]);
    expect(line).toMatchObject({ amount: 0, billing_frequency: "Annual", line_type: "mww_web" });
    const next = buildRenewalBaseline({ contractLines: [{ ...line, renewal_amount: 72000 }] });
    expect(buildBaselineProposalItems(next)[0].unit_price).toBe(72000);
    const free = buildRenewalBaseline({ contractLines: [{ ...line, amount: 18000, renewal_amount: 0 }] });
    expect(buildBaselineProposalItems(free)[0].unit_price).toBe(0);
  });
});
