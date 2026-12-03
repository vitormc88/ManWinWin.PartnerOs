import type { BusinessImplementationConfig } from "./proposal-business-engine";
import type { ProposalLanguage } from "@/types/proposal";

export const TRAVEL_EXPENSES = ["travel", "accommodation", "local_transport", "meals"] as const;
export type TravelExpense = (typeof TRAVEL_EXPENSES)[number];

const labels = {
  EN: ["travel", "accommodation", "local transport", "meals and per diem"],
  PT: ["viagem", "alojamento", "transporte local", "alimentação e ajudas de custo"],
  ES: ["viaje", "alojamiento", "transporte local", "comidas y dietas"],
};

function travelLanguage(language: ProposalLanguage) {
  return language === "PT" || language === "ES" ? language : "EN";
}

export function travelExpenseLabel(expense: TravelExpense, language: ProposalLanguage) {
  return labels[travelLanguage(language)][TRAVEL_EXPENSES.indexOf(expense)];
}

export function travelExpenseNote(implementation: BusinessImplementationConfig, language: ProposalLanguage) {
  if (implementation.type === "RCI Business") return "";
  const excluded = implementation.excludedTravelExpenses ?? [];
  const details = TRAVEL_EXPENSES.filter(expense => excluded.includes(expense))
    .map(expense => travelExpenseLabel(expense, language)).join(", ");
  if (!details) return "";
  return {
    EN: `Expenses billed separately and excluded from this total: ${details}.`,
    PT: `Despesas faturadas à parte e excluídas deste total: ${details}.`,
    ES: `Gastos facturados por separado y excluidos de este total: ${details}.`,
  }[travelLanguage(language)];
}

export function detectTravelExpense(label: string): TravelExpense | undefined {
  const normalized = label.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "");
  if (/\b(per[ -]diem|meals?|alimentacao|refeicoes?|comidas?|dietas?)\b/.test(normalized)) return "meals";
  if (/\b(hotels?|accommodation|alojamento|alojamiento|estadia)\b/.test(normalized)) return "accommodation";
  if (/\b(local transport(?:ation)?|transporte local|taxi|transfer)\b/.test(normalized)) return "local_transport";
  if (/\b(flights?|airfare|travel|voos?|vuelos?|viagem|viaje|deslocacao)\b/.test(normalized)) return "travel";
}

export function conflictingTravelLines(implementation: BusinessImplementationConfig): string[] {
  if (implementation.type === "RCI Business") return [];
  const excluded = implementation.excludedTravelExpenses ?? [];
  return (implementation.customServices ?? []).filter(line => {
    const expense = line.travelExpense ?? detectTravelExpense(line.label);
    return line.price > 0 && expense !== undefined && excluded.includes(expense);
  }).map(line => line.label);
}
