import type { ProposalItem } from "@/types/proposal";
import type { ContractLineType } from "./contract-lines";
import type { BusinessOptionTotals } from "./proposal-business-engine";
import { businessServiceDuration } from "./proposal-implementation-hours";

/** Business commercial codes remain stable when document labels are translated. */
export function businessContractLineType(code: string | null | undefined): ContractLineType | undefined {
  if (code === "BUS_WEB_MOBILE_USER") return "mww_web";
  if (code === "BUS_KEEPIT_SAT" || code === "BUS_USEIT_SAT") return "sat";
  if (code?.startsWith("BUS_SAAS_HOSTING_")) return "hosting";
  if (code === "BUS_API" || code?.startsWith("BUS_KEEPIT_PLUGIN_")) return "plugin";
  if (code === "BUS_USEIT_ANNUAL_LICENSE" || code === "BUS_KEEPIT_ADDITIONAL_BACKOFFICE") return "license";
  if (code?.startsWith("BUS_KEEPIT_") && code.endsWith("_MODULE")) return "module";
  return undefined;
}

/** Persist the same commercial amounts and recurrence used by Business documents. */
export function buildBusinessProposalItemRows(
  option: BusinessOptionTotals,
  proposalId?: string | null,
  previousItems: readonly ProposalItem[] = [],
) {
  const lines = [
    ...option.software,
    ...(option.api ? [option.api] : []),
    ...option.hosting,
    ...(option.sat ? [option.sat] : []),
    ...option.services,
  ];
  return lines.map((line, sortOrder) => ({
    ...(proposalId ? { proposal_id: proposalId } : {}),
    category: line.category === "service" ? "service"
      : line.category === "module" || line.category === "plugin" ? "software" : "addon",
    item_code: line.code,
    item_name: line.label,
    description: null,
    ...businessServiceDuration(line, previousItems),
    qty: line.qty,
    unit_price: line.unitPrice,
    frequency: line.frequency,
    total: line.amount,
    discount_type: line.discountPct > 0 ? "percent" : "none",
    discount_value: line.discountPct,
    gross_total: line.amount,
    discount_amount: line.discountAmount,
    net_total: line.netAmount,
    is_override: false,
    is_recurring: line.recurring,
    apply_discount_to_renewal: line.recurring && line.discountAppliesToRenewal,
    line_type: businessContractLineType(line.code) ?? (line.category === "service" ? "implementation" : null),
    sort_order: sortOrder,
  }));
}
