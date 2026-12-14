import type { PricingRule, ProposalItem } from "@/types/proposal";
import type { BusinessLineItem } from "./proposal-business-engine";

type ServiceHours = Pick<ProposalItem, "consultancy_hours" | "backoffice_hours">;

export function serviceHourValue(value: unknown): number | null {
  if (value == null || value === "" || (typeof value !== "number" && typeof value !== "string")) return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : null;
}

export function explicitServiceHours(text: string | null | undefined): number | null {
  const match = text?.trim().match(/^(\d+(?:[.,]\d+)?)\s+(?:(?:standard|light)\s+)?(?:hours?|horas?)\.?$/i);
  return match ? serviceHourValue(match[1].replace(",", ".")) : null;
}

/** Catalogue durations are per unit; proposal item durations are line totals. */
export function serviceHoursFromRule(rule: PricingRule, quantity: number): ServiceHours {
  const hours = serviceHourValue(rule.consultancy_hours);
  const backoffice = serviceHourValue(rule.backoffice_hours);
  return {
    consultancy_hours: hours == null ? null : Number((hours * quantity).toFixed(2)),
    backoffice_hours: backoffice == null ? null : Number((backoffice * quantity).toFixed(2)),
  };
}

/** Only re-use an existing scope for the same selected catalogue item and quantity. */
export function retainQuotedServiceHours<T extends ServiceHours & {
  item_code: string | null; qty: number; pricing_rule_id?: string | null;
}>(line: T, previous: readonly ProposalItem[]): T {
  if (!line.pricing_rule_id) return line;
  const saved = previous.find((item) => item.item_code === line.item_code
    && item.pricing_rule_id === line.pricing_rule_id && Number(item.qty) === line.qty);
  if (!saved || (saved.consultancy_hours == null && saved.backoffice_hours == null)) return line;
  return { ...line, consultancy_hours: saved.consultancy_hours ?? null, backoffice_hours: saved.backoffice_hours ?? null };
}

/** The total is absent when a selected catalogue component has unknown hours. */
export function rciConsultancyHours(lines: readonly (ServiceHours & { item_code: string | null })[]): number | null {
  const components = lines.filter((line) => line.item_code?.startsWith("BUS_RCI_"));
  const durations = components.map((line) => serviceHourValue(line.consultancy_hours));
  if (!durations.length || durations.some((hours) => hours == null)) return null;
  return Number(durations.reduce<number>((total, hours) => total + (hours ?? 0), 0).toFixed(2));
}

export function sumQuotedConsultancyHours(lines: readonly ServiceHours[]): number | null {
  const durations = lines.flatMap((line) => {
    const hours = serviceHourValue(line.consultancy_hours);
    return hours == null ? [] : [hours];
  });
  return durations.length ? Number(durations.reduce((total, hours) => total + hours, 0).toFixed(2)) : null;
}

export function businessServiceDuration(line: BusinessLineItem, previous: readonly ProposalItem[] = []) {
  if (line.category !== "service") return {};
  const data = retainQuotedServiceHours({
    item_code: line.code,
    qty: line.qty,
    pricing_rule_id: line.pricing_rule_id,
    consultancy_hours: serviceHourValue(line.consultancy_hours),
    backoffice_hours: serviceHourValue(line.backoffice_hours),
  }, previous);
  return {
    ...(data.pricing_rule_id ? { pricing_rule_id: data.pricing_rule_id, pricing_rule_code: line.code } : {}),
    ...(data.consultancy_hours != null || data.backoffice_hours != null ? {
      consultancy_hours: data.consultancy_hours, backoffice_hours: data.backoffice_hours,
    } : {}),
  };
}
