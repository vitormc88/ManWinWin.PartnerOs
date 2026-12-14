import { beforeEach, afterEach } from "vitest";
import { describe, expect, it, vi } from "vitest";
import { Packer } from "docx";
import { inflateRawSync } from "node:zlib";
import { generateBusinessProposalDocx } from "@/lib/proposal-business-docx";
import type { PricingRule, Proposal } from "@/types/proposal";
import {
  computeBusinessOptions,
  type BusinessConfig,
} from "@/lib/proposal-business-engine";
import { buildInvestmentSummaryRows } from "@/lib/proposal-business-summary";
import { buildBusinessProposalPrintHtml } from "@/lib/proposal-business-print";
import { businessServiceDuration, rciConsultancyHours } from "@/lib/proposal-implementation-hours";
import { buildBusinessProposalItemRows } from "@/lib/business-proposal-items";

const rule = (
  code: string,
  unitPrice: number,
  extra: Partial<PricingRule> = {},
): PricingRule => ({
  id: code,
  code,
  label: code,
  category: "business",
  unit_price: unitPrice,
  unit_type: "one-time",
  currency: "EUR",
  active: true,
  notes: null,
  ...extra,
});

const rules: PricingRule[] = [
  rule("BUS_KEEPIT_MAINTENANCE_MODULE", 15_450),
  rule("BUS_WEB_MOBILE_USER", 20, { unit_type: "per-user-month" }),
  rule("BUS_KEEPIT_SAT", 0, { support_percentage: 17, unit_type: "yearly" }),
  rule("BUS_USEIT_SAT", 0, { unit_type: "yearly" }),
];

const config: BusinessConfig = {
  includeRequests: false,
  includeStock: false,
  includePurchase: false,
  pluginImport: false,
  pluginWorkflow: false,
  pluginAdvancedReports: false,
  pluginSLA: false,
  api: false,
  additionalBackoffice: 0,
  additionalWebUsers: 15,
  deployment: "on_premise",
  implementation: {
    type: "Onsite",
    liveSessions: 0,
    onsiteRegion: "International",
    onsiteClientDays: 10,
    onsiteBackofficeDays: 2,
    customServices: [{ label: "Per Diem", price: 330 }],
  },
  discounts: {
    softwarePct: 5,
    webUsersPct: 5,
    webUsersRenews: false,
    apiPct: 0,
    servicesPct: 0,
  },
};

const proposal = {
  id: "business-document-fixture",
  lead_id: "lead",
  parent_proposal_id: null,
  version: 1,
  language: "EN",
  plan: null,
  status: "Draft",
  hosting: "On-Premise",
  product_family: "Business",
  proposal_mode: "compare_keepit_useit",
  deployment: "on_premise",
  client_name: "Quest Plus",
  project_name: "Maintenance Software Implementation",
  country: "Philippines",
  proposal_date: "2026-09-14",
  validity_days: 60,
  payment_terms: null,
  notes: null,
  implementation_type: null,
  service_days: null,
  service_hours: null,
  backoffice_work_hours: null,
  per_diem: 330,
  discount_pct: 0,
  discount_scope: "none",
  include_requests_module: false,
  web_users: 15,
  software_subtotal: 0,
  services_subtotal: 0,
  discount_amount: 0,
  total_year_1: 0,
  total_recurring: 0,
  docx_url: null,
  pdf_url: null,
  generated_at: null,
  created_by: null,
  created_at: "2026-09-14",
  updated_at: "2026-09-14",
} as Proposal;

function docxBodyXml(zip: Buffer | undefined) {
  for (let offset = 0; zip && offset < zip.length - 46; offset++) {
    if (zip.readUInt32LE(offset) !== 0x02014b50) continue;
    const nameLength = zip.readUInt16LE(offset + 28);
    if (zip.toString("utf8", offset + 46, offset + 46 + nameLength) !== "word/document.xml") continue;
    const local = zip.readUInt32LE(offset + 42);
    const start = local + 30 + zip.readUInt16LE(local + 26) + zip.readUInt16LE(local + 28);
    const bytes = zip.subarray(start, start + zip.readUInt32LE(offset + 20));
    return (zip.readUInt16LE(offset + 10) === 8 ? inflateRawSync(bytes) : bytes).toString("utf8");
  }
  throw new Error("Missing Word document body");
}

describe("Business proposal document transparency", () => {
  it.each([
    ["PT", "10 dias", "Âmbito dos serviços", "Inclui 1 dia por ano"],
    ["EN", "10 days", "Scope of services", "Includes 1 day per year"],
    ["ES", "10 días", "Alcance de los servicios", "Incluye 1 día al año"],
  ] as const)("localizes the onsite scope and annual benefit in %s", (language, days, scope, benefit) => {
    const html = buildBusinessProposalPrintHtml({ proposal: { ...proposal, language }, cfg: config, rules });
    const main = new DOMParser().parseFromString(html, "text/html").querySelector("main")!;
    expect(main.querySelector(".services-section")?.textContent).toContain(days);
    expect(main.querySelector(".services-section")?.textContent).toContain(scope);
    expect(main.querySelector(".services-section")?.textContent).not.toContain(benefit);
    expect(main.textContent?.split(benefit)).toHaveLength(3);
    expect([...main.querySelectorAll("strong")].filter(element => element.textContent?.startsWith(benefit))).toHaveLength(2);
  });
  it("shows explicit remote hours and additional sessions independently", () => {
    const cfg: BusinessConfig = { ...config, implementation: { type: "RCI Business", liveSessions: 2, customServices: [] } };
    const rciRules = [...rules, rule("BUS_RCI_BASE", 2500, { notes: "21 hours" }), rule("BUS_RCI_LIVE_SESSION", 405)];
    const html = buildBusinessProposalPrintHtml({ proposal: { ...proposal, language: "ES" }, cfg, rules: rciRules });
    const scope = new DOMParser().parseFromString(html, "text/html").querySelector(".services-section")?.textContent;
    expect(scope).toContain("En línea · 21 horas");
    expect(scope).toContain("2 sesiones adicionales");
    expect(scope).not.toContain("€");
  });
  const resinplastRules = [
    ...rules,
    rule("BUS_RCI_BASE", 2975, { consultancy_hours: 20, backoffice_hours: 20 }),
    rule("BUS_RCI_REQUESTS", 390, { consultancy_hours: 2, backoffice_hours: 4 }),
    rule("BUS_RCI_WEB", 495, { consultancy_hours: 2, backoffice_hours: 4 }),
    rule("BUS_RCI_PLUGIN_IMPORT", 240, { consultancy_hours: 1, backoffice_hours: 3 }),
    rule("BUS_RCI_LIVE_SESSION", 405, { consultancy_hours: 2 }),
  ];
  const resinplastConfig: BusinessConfig = {
    ...config, includeRequests: true, pluginImport: true, additionalWebUsers: 5,
    implementation: { type: "RCI Business", liveSessions: 0, customServices: [] },
  };
  it.each([
    ["EN", "25 hours of consultancy and training"],
    ["PT", "25 horas de consultoria e formação"],
    ["ES", "25 horas de consultoría y formación"],
  ] as const)("uses the stored catalogue scope in %s in both export formats", async (language, copy) => {
    const option = computeBusinessOptions(resinplastRules, resinplastConfig, ["keepit"]).keepit!;
    const serviceItems = option.services.map(line => ({ item_code: line.code, ...businessServiceDuration(line) }));
    expect(rciConsultancyHours(serviceItems)).toBe(25);
    expect(serviceItems.reduce((sum, line) => sum + (line.backoffice_hours ?? 0), 0)).toBe(31);
    const changedCatalogue = resinplastRules.map(rule => rule.code === "BUS_RCI_BASE" ? { ...rule, consultancy_hours: 99 } : rule);
    const opts = {
      proposal: { ...proposal, language, proposal_mode: "keepit_only" as const },
      cfg: resinplastConfig, rules: changedCatalogue, serviceItems,
    };
    const html = buildBusinessProposalPrintHtml(opts);
    const scope = new DOMParser().parseFromString(html, "text/html").querySelector(".services-section")?.textContent;
    expect(scope).toContain(copy);
    expect(scope).not.toMatch(/31\s+(hours|horas)/);
    let zip: Buffer | undefined;
    const spy = vi.spyOn(Packer, "toBlob").mockImplementation(async document => {
      zip = await Packer.toBuffer(document);
      return new Blob();
    });
    try {
      await generateBusinessProposalDocx(opts);
      const xml = docxBodyXml(zip);
      expect(xml).toContain(copy);
      expect(xml).not.toMatch(/31\s+(hours|horas)/);
    } finally { spy.mockRestore(); }
  });
  it("uses two hours per additional session and keeps its unconfirmed backoffice duration empty", () => {
    const cfg: BusinessConfig = { ...resinplastConfig, implementation: { ...resinplastConfig.implementation, liveSessions: 2 } };
    const option = computeBusinessOptions(resinplastRules, cfg, ["keepit"]).keepit!;
    const serviceItems = buildBusinessProposalItemRows(option).filter(line => line.category === "service");
    expect(rciConsultancyHours(serviceItems)).toBe(29);
    const sessions = serviceItems.find(x => x.item_code === "BUS_RCI_LIVE_SESSION");
    expect(sessions?.consultancy_hours).toBe(4);
    expect(sessions?.backoffice_hours).toBeNull();
    expect(rciConsultancyHours(serviceItems.map(x => x.item_code === "BUS_RCI_WEB" ? { ...x, consultancy_hours: null } : x))).toBeNull();
  });
  it.each(["compare_keepit_useit","keepit_only","useit_only"] as const)("presents configuration and services before investment for %s",mode=>{
    const html=buildBusinessProposalPrintHtml({proposal:{...proposal,proposal_mode:mode},cfg:config,rules});
    const main=new DOMParser().parseFromString(html,"text/html").querySelector("main")!;
    const headings=[...main.querySelectorAll("h2")].map(h=>h.textContent);
    expect(headings.indexOf("Software — ManWinWin Business configuration")).toBeLessThan(headings.indexOf("Services"));
    expect(headings.indexOf("Services")).toBeLessThan(headings.indexOf("Investment Summary"));
    const summary=main.querySelector(".summary-section")!.textContent!;
    expect(summary.includes('Option A')).toBe(mode!=="useit_only");
    expect(summary.includes('Option B')).toBe(mode!=="keepit_only");
  });
  it("includes saved commercial text in the actual Word document XML", async () => {
    let zip: Buffer | undefined;
    const spy = vi.spyOn(Packer, "toBlob").mockImplementation(async document => {
      zip = await Packer.toBuffer(document);
      return new Blob();
    });
    try {
      await generateBusinessProposalDocx({ proposal: { ...proposal, payment_terms: "25% after order\n75% after acceptance", notes: "Special support condition\nSecond condition" }, cfg: config, rules });
      const xml = docxBodyXml(zip);
      expect(xml).toContain("25% after order");
      expect(xml).toContain("75% after acceptance");
      expect(xml).toContain("Special support condition");
      expect(xml).toContain("Second condition");
      expect(xml).not.toContain("50% invoice");
    } finally { spy.mockRestore(); }
  });
  it("renders entered payment terms and multiline special conditions without conflicting defaults", () => {
    const html = buildBusinessProposalPrintHtml({ proposal: { ...proposal, payment_terms: "25% after order\n75% after acceptance", notes: "Special <condition> & support\nSecond condition" }, cfg: config, rules });
    expect(html).toContain("25% after order");
    expect(html).toContain("75% after acceptance");
    expect(html).toContain("Special &lt;condition&gt; &amp; support\nSecond condition");
    expect(html).toContain("Notes / Special Conditions");
    expect(html).toContain("white-space:pre-wrap");
    expect(html).not.toContain("50% invoice");
  });
  it("omits blank notes and retains default conditions when none are entered", () => {
    const html = buildBusinessProposalPrintHtml({ proposal: { ...proposal, notes: "  " }, cfg: config, rules });
    expect(html).not.toContain("Notes / Special Conditions");
    expect(html).toContain("50% invoice");
  });
  it("shows gross values before separate discount rows while retaining net engine totals", () => {
    const output = computeBusinessOptions(rules, config, ["keepit", "useit"]);
    expect(output.keepit?.totalYear1).toBe(31_244);

    const { rows } = buildInvestmentSummaryRows({
      keepit: output.keepit,
      useit: output.useit,
      cfg: config,
      lang: "EN",
    });

    const software = rows.find((row) => row.label === "Software license");
    const softwareDiscount = rows.find((row) => row.label === "Software discount (5%)");
    const web = rows.find((row) => row.label === "ManWinWin WEB/Mobile additional accesses");
    const total = rows.find((row) => row.label === "TOTAL OF THE YEAR (Year 1)");

    expect(software?.keepitY1).toBe(15_450);
    expect(softwareDiscount?.keepitY1).toBe(-772.5);
    expect(web?.keepitY1).toBe(3_600);
    expect(total?.keepitY1).toBe(31_244);
  });

  it("keeps the onsite scope free of prices and includes services in the investment summary", () => {
    const html = buildBusinessProposalPrintHtml({ proposal, cfg: config, rules });
    const main = new DOMParser().parseFromString(html, "text/html").querySelector("main")!;
    const services = main.querySelector(".services-section")?.textContent;
    expect(services).toContain("Per Diem");
    expect(services).not.toMatch(/billed separately|not included/i);
    expect(services).toContain("10 days");
    expect(services).not.toMatch(/€|Client days|BackOffice days|Total onsite/i);
    const investment = main.querySelector(".summary-section")?.textContent;
    expect(investment).toContain("Implementation services");
    expect(investment).toContain("9,790.00 €");
    expect(html).toContain("TOTAL OF THE YEAR (Year 1)");
    expect(html).toContain('class="keep-together services-section"');
    expect(html).toContain('class="brand-header"');
    expect(html).toContain('class="summary-section"');
  });

  it("only lists the travel expenses excluded from the quoted total and blocks conflicting priced lines", () => {
    const cfg: BusinessConfig = {
      ...config,
      implementation: { ...config.implementation, excludedTravelExpenses: ["travel", "accommodation"] },
    };
    const html = buildBusinessProposalPrintHtml({ proposal, cfg, rules });
    expect(html).toContain("Expenses billed separately and excluded from this total: travel, accommodation.");
    expect(html).toContain("Per Diem");
    expect(() => buildBusinessProposalPrintHtml({
      proposal, rules,
      cfg: { ...cfg, implementation: { ...cfg.implementation, excludedTravelExpenses: ["meals"] } },
    })).toThrow(/already in the proposal total: Per Diem/);
  });

  it("renders a SaaS hosting total without failing", () => {
    const saasConfig: BusinessConfig = {
      ...config,
      additionalWebUsers: 0,
      deployment: "saas",
      implementation: {
        type: "Custom",
        liveSessions: 0,
        onsiteRegion: "Portugal",
        onsiteClientDays: 0,
        onsiteBackofficeDays: 0,
        customServices: [],
      },
      discounts: { ...config.discounts, softwarePct: 0, webUsersPct: 0 },
    };
    const saasRules = [
      ...rules,
      rule("BUS_SAAS_HOSTING_BASE", 2_400, { unit_type: "yearly" }),
    ];
    const html = buildBusinessProposalPrintHtml({ proposal, cfg: saasConfig, rules: saasRules });
    expect(html).toContain("SaaS Hosting Services");
    expect(html).toContain("2,400.00 €");
  });
});

// Document branding is a required asset, isolated from network in regression fixtures.
beforeEach(()=>vi.stubGlobal("fetch",vi.fn().mockResolvedValue({ok:true,arrayBuffer:async()=>new ArrayBuffer(8)})));
afterEach(()=>vi.unstubAllGlobals());
