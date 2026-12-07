import type { Proposal, ProposalItem } from "@/types/proposal";
import { formatEuro, frequencyLabel as i18nFrequencyLabel, t } from "./proposal-i18n";
import { computeTotals, enrichProposalItem, getItemEffectiveDiscount, getItemRenewalValue } from "./proposal-engine";
import { getCommercialIncludes, getCommercialItemLabel } from "./proposal-commercial";
import logoUrl from "@/assets/manwinwin-logo.png";
import { proposalDocumentTitle, proposalTermLines, PROPOSAL_SUPPORT_EMAIL, PROPOSAL_WEBSITE } from "./proposal-document-control";
import { brandOpportunityHtml } from "./proposal-document-design";
import { openProposalPdf } from "./proposal-pdf-window";
import { consultancyQuantity, explicitServiceHours, implementationScope, serviceQuantity } from "./proposal-service-scope";
import { sumQuotedConsultancyHours } from "./proposal-implementation-hours";

/**
 * Open a print-friendly window with the proposal rendered as HTML.
 * Users use the browser's "Save as PDF" to export.
 */
export async function printProposal(proposal: Proposal, items: ProposalItem[], printWindow?:Window) {
  const html = buildProposalPrintHtml(proposal, items);
  const win = printWindow || window.open("", "_blank", "width=900,height=1200");
  if (!win) throw new Error("Allow pop-ups for PartnerOS, then generate the PDF again.");
  await openProposalPdf(html,win);
}

export function buildProposalPrintHtml(proposal: Proposal, items: ProposalItem[]): string {
  const lang = proposal.language as any;
  const s = t(lang);
  const softwarePct = Number(proposal.software_discount_pct || 0);
  const servicesPct = Number(proposal.services_discount_pct || 0);
  const totals = computeTotals(items, softwarePct, servicesPct);
  const includes = getCommercialIncludes(proposal.plan, proposal.language, proposal.include_requests_module, proposal.web_users);
  const termLines = proposalTermLines(proposal.payment_terms);
  const normalizeTermHeading = (value: string) => value.trim().replace(/:$/, "").toLocaleLowerCase();
  const hasExplicitTermsHeading = termLines.length > 0
    && normalizeTermHeading(termLines[0]) === normalizeTermHeading(s.standardTerms);
  const enteredPaymentTermLines = hasExplicitTermsHeading ? termLines.slice(1) : termLines;
  const paymentTermLines = enteredPaymentTermLines.length > 0
    ? enteredPaymentTermLines
    : [s.paymentLine1, s.paymentLine2];

  const software = items.filter((i) => i.category === "software" || i.category === "addon");
  const services = items.filter((i) => i.category === "service" || (i.category === "custom" && !i.is_recurring));
  const implementation = services.find(item => /^(impl_(online|light)_p[123]|rci_professional)$/.test(item.item_code ?? ""));
  const serviceHours = services.map(item => ({
    consultancy_hours: item.consultancy_hours
      ?? (item === implementation || item.item_code === "impl_requests" ? explicitServiceHours(item.description) : null)
      ?? (item === implementation ? proposal.service_hours : null),
  }));
  const implementationHours = sumQuotedConsultancyHours(serviceHours);
  const hasQuotedHours = services.some(item => item.consultancy_hours != null);
  const onsiteDays = proposal.service_days;
  const serviceScope = implementation && proposal.implementation_type === "Onsite"
    ? implementationScope(lang, "onsite", onsiteDays && onsiteDays > 0 ? serviceQuantity(lang, onsiteDays, "day") : undefined)
    : implementation && ["Online", "Light Implementation", "RCI Professional"].includes(proposal.implementation_type ?? "")
      ? implementationScope(lang, "online", implementationHours && implementationHours > 0
        ? hasQuotedHours ? consultancyQuantity(lang, implementationHours) : serviceQuantity(lang, implementationHours, "hour")
        : undefined)
      : hasQuotedHours && implementationHours && implementationHours > 0
        ? `<p><strong>${esc(consultancyQuantity(lang, implementationHours))}</strong></p>`
        : "";
  const recurring = items.filter((i) => i.is_recurring);

  // Per-section discount presence — drives whether columns appear
  const softwareHasDiscount = totals.softwareDiscountAmount > 0;
  const servicesHasDiscount = totals.servicesDiscountAmount > 0;

  const itemLabel = (rawItem: ProposalItem) => {
    const it = enrichProposalItem(rawItem, softwarePct, servicesPct);
    const baseLabel = getCommercialItemLabel(it, proposal);
    const labelHasQty = /\(×\d+\)/.test(baseLabel);
    const qtySuffix = it.qty > 1 && !labelHasQty ? ` <span class="muted">×${it.qty}</span>` : "";
    const recordedDuration = rawItem.category === "service" && rawItem.consultancy_hours != null
      && explicitServiceHours(rawItem.description) != null;
    const description = recordedDuration
      ? serviceQuantity(lang, Number(rawItem.consultancy_hours), "hour")
      : rawItem.category === "service" || rawItem.category === "custom"
      ? (rawItem.description || "").replace(/\b(\d+(?:\.\d+)?) (?:(standard|light) )?hours?\b/gi,(_,n,variant)=>`${n} ${lang==="PT"||lang==="ES"?(Number(n)===1?"hora":"horas"):Number(n)===1?"hour":"hours"}${variant?(lang==="PT"?" de implementação":lang==="ES"?" de implementación":" of implementation"):""}`)
      : "";
    return `${esc(baseLabel)}${qtySuffix}${description ? `<br><small class="item-note">${esc(description)}</small>` : ""}`;
  };

  const frequencyLabel = (rawItem: ProposalItem) => {
    if (!rawItem.is_recurring) return i18nFrequencyLabel(rawItem.frequency || "one-time", lang);
    return i18nFrequencyLabel("yearly", lang);
  };

  const discountCellLabel = (rawItem: ProposalItem) => {
    const eff = getItemEffectiveDiscount(rawItem, softwarePct, servicesPct);
    if (!eff.amount) return "—";
    const prefix =
      eff.source === "section" || eff.type === "percent"
        ? `${Number(eff.value || 0)}% `
        : "";
    return `${prefix}<span class="discount-amount">-${formatEuro(Number(eff.amount) || 0, lang)}</span>`;
  };

  // Detailed (with discount columns) line row
  const detailedLineRow = (rawItem: ProposalItem) => {
    const it = enrichProposalItem(rawItem, softwarePct, servicesPct);
    return `
    <tr>
      <td>${itemLabel(rawItem)}</td>
      <td class="num">${formatEuro(Number(it.gross_total) || 0, lang)}</td>
      <td class="num discount">${discountCellLabel(rawItem)}</td>
      <td class="num strong">${formatEuro(Number(it.net_total) || 0, lang)}</td>
    </tr>`;
  };

  // Simple (no-discount) line row: Item | Total | Frequency
  const simpleLineRow = (rawItem: ProposalItem) => {
    const it = enrichProposalItem(rawItem, softwarePct, servicesPct);
    return `
    <tr>
      <td>${itemLabel(rawItem)}</td>
      <td class="num strong">${formatEuro(Number(it.gross_total) || 0, lang)}</td>
      <td class="freq">${esc(frequencyLabel(rawItem))}</td>
    </tr>`;
  };

  const renewalRow = (rawItem: ProposalItem) => {
    const it = enrichProposalItem(rawItem, softwarePct, servicesPct);
    const renewal = getItemRenewalValue(rawItem, softwarePct, servicesPct);
    const discounted = Boolean(rawItem.apply_discount_to_renewal) && renewal < (Number(it.gross_total) || 0);
    return `
    <tr>
      <td>${esc(getCommercialItemLabel(it, proposal))}${discounted ? ` <em class="renewal-tag">(${esc(s.renewalDiscountApplied)})</em>` : ""}</td>
      <td class="num strong">${formatEuro(renewal, lang)} <span class="muted">${esc(s.perYear)}</span></td>
    </tr>`;
  };

  /**
   * Render a section as a single table.
   * - With discounts: Item | Gross | Discount | Net + a single net subtotal.
   * - Without discounts: Item | Total | Frequency  + single subtotal row.
   *
   * Subtotal rows live in <tbody> (not <tfoot>) so the browser does NOT
   * repeat them on every page when the table spans a page break.
   */
  const sectionBlock = (
    title: string,
    list: ProposalItem[],
    grossAmount: number,
    netAmount: number,
    showDiscountColumns: boolean,
    scope = "",
  ) => {
    if (list.length === 0) return "";

    if (showDiscountColumns) {
      return `
      <h2>${esc(title)}</h2>
      ${scope}
      <table class="lines">
        <thead>
          <tr><th>${esc(s.colItem)}</th><th class="num">${esc(s.colGross)}</th><th class="num">${esc(s.discount)}</th><th class="num">${esc(s.colNet)}</th></tr>
        </thead>
        <tbody>
          ${list.map(detailedLineRow).join("")}
          <tr class="subtotal-row strong"><td colspan="3">${esc(s.netSubtotal(title))}</td><td class="num">${formatEuro(netAmount, lang)}</td></tr>
        </tbody>
      </table>`;
    }

    // Simple — no discounts in this section
    return `
      <h2>${esc(title)}</h2>
      ${scope}
      <table class="lines">
        <thead>
          <tr><th>${esc(s.colItem)}</th><th class="num">${esc(s.colTotal)}</th><th>${esc(s.colFrequency)}</th></tr>
        </thead>
        <tbody>
          ${list.map(simpleLineRow).join("")}
          <tr class="subtotal-row strong"><td colspan="2">${esc(s.sectionSubtotal(title))}</td><td class="num">${formatEuro(grossAmount, lang)}</td></tr>
        </tbody>
      </table>`;
  };

  const html = `<!doctype html>
<html lang="${lang.toLowerCase()}">
<head>
<meta charset="utf-8" />
  <title>${esc(proposalDocumentTitle(proposal, s.investmentProposal))}</title>
<style>
  @page { size: A4; margin: 17mm 16mm 18mm; }
  * { box-sizing: border-box; }
  body { font-family: Calibri, Arial, sans-serif; color: #1a1a1a; margin: 0; padding: 0; -webkit-print-color-adjust: exact; print-color-adjust: exact; font-size: 10pt; line-height: 1.35; }
  .cover { min-height: 225mm; max-height: 250mm; overflow: hidden; display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; gap:8px; page-break-after:always; break-after:page; }
  .cover-logo { width:300px; max-width:72%; height:auto; margin-bottom:18px; }
  .cover h1 { font-size:36pt; margin:8px 0 4px; color:#c00; font-weight:700; letter-spacing:.5px; }
  .cover .product { font-size:18pt; font-weight:700; margin-bottom:24px; color:#2C3E50; }
  .cover .product .red { color:#c00; }
  .cover .client { font-size:18pt; font-weight:700; margin-top:20px; color:#2C3E50; text-transform:uppercase; }
  .cover .cover-meta { color:#555; font-size:11pt; margin-top:6px; }
  .cover .cover-restricted { color:#c00; font-weight:700; font-size:9.5pt; letter-spacing:1.5px; text-transform:uppercase; margin-top:28px; }
  .header { display:grid; grid-template-columns: 150px minmax(0,1fr) auto; align-items:start; gap:14px; padding: 0 0 10px; border-bottom: 2px solid #c00; margin-bottom: 16px; }
  .header-copy { min-width:0; text-align:right; font-size:9pt; line-height:1.3; overflow-wrap:anywhere; }
  .header-copy strong, .header-copy span { display:block; }
  .logo { width: 128px; height: auto; display:block; }
  .restricted { color: #c00; font-weight: 600; font-size: 9pt; letter-spacing: 0.5px; text-transform: uppercase; margin-bottom: 8px; }
  h2 { font-size: 13pt; color: #c00; border-bottom: 1px solid #ddd; padding-bottom: 4px; margin: 14px 0 7px; break-after:avoid-page; page-break-after:avoid; }
  h2 + *, .subsection + * { break-before:avoid-page; page-break-before:avoid; }
  table.lines { width: 100%; border-collapse: collapse; margin-bottom: 8px; font-size: 10pt; }
  table.lines th, table.lines td { padding: 6px 8px; border-bottom: 1px solid #eee; text-align: left; vertical-align: top; }
  table.lines th { background: #f6f6f6; font-weight: 600; font-size: 9.5pt; color: #333; }
  table.lines thead { display: table-header-group; }
  table.lines tr, table.lines td, table.lines th { break-inside: avoid; page-break-inside: avoid; }
  td.num, th.num { text-align: right; white-space: nowrap; }
  td.freq { color: #555; font-size: 9.5pt; white-space: nowrap; }
  td.discount { color: #c00; font-size: 9.5pt; }
  td.discount .discount-amount { font-weight: 600; }
  td.strong { font-weight: 600; }
  /* Keep subtotal rows visually attached to the table they summarize. */
  table.lines tbody tr.subtotal-row { page-break-inside: avoid; break-inside: avoid; page-break-before: avoid; break-before: avoid; }
  table.lines tbody tr.subtotal-row + tr.subtotal-row { break-before:avoid-page; page-break-before:avoid; }
  table.lines tbody tr.subtotal-row td { background: #fafafa; font-size: 10pt; padding: 6px 8px; border-top: 1px solid #e5e5e5; border-bottom: none; color: #333; }
  table.lines tbody tr.subtotal-row td:first-child { text-align: right; }
  table.lines tbody tr.subtotal-row.discount-row td { color: #c00; }
  table.lines tbody tr.subtotal-row.strong td { font-weight: 700; border-top: 1px solid #ccc; }
  .muted { color: #888; font-size: 9pt; font-weight: 400; }
  .year-total { display:flex; justify-content:space-between; align-items:baseline; padding: 10px 14px; background: #c00; color: #fff; border-radius: 4px; font-size: 13pt; font-weight: 700; margin: 6px 0 12px; break-inside:avoid; page-break-inside:avoid; break-before:avoid-page; page-break-before:avoid; }
  .renewal-block { border: 1px solid #e2e2e2; border-radius: 4px; padding: 10px 14px; background: #fafafa; margin-bottom: 6px; }
  .renewal-block table { width: 100%; border-collapse: collapse; }
  .renewal-block thead { display:table-header-group; }
  .renewal-block th { padding:5px 0; text-align:left; border-bottom:1px solid #ddd; color:#333; }
  .renewal-block th.num { text-align:right; }
  .renewal-block tr { break-inside:avoid; page-break-inside:avoid; }
  .renewal-block td { padding: 4px 0; font-size: 10.5pt; }
  .renewal-block td.num { text-align: right; }
  .renewal-tag { color: #c00; font-style: italic; font-size: 9pt; font-weight: 600; }
  .year-bar { display: flex; align-items: center; gap: 10px; margin: 14px 0 8px; }
  .year-bar .bar { flex: 1; height: 1px; background: #ddd; }
  .year-bar .label { font-weight: 700; font-size: 12pt; color: #c00; letter-spacing: 0.5px; text-transform: uppercase; }
  .renewal-section { break-inside: avoid; page-break-inside: avoid; }
  .includes { margin: 12px 0 18px; break-inside:auto; }
  .includes ul { margin: 8px 0 0 18px; padding: 0; }
  .includes li { margin: 3px 0; }
  .subsection { font-size: 11pt; font-weight: 700; margin: 16px 0 6px; color: #333; break-after:avoid-page; page-break-after:avoid; }
  .terms { margin-top: 12px; font-size: 10pt; }
  .terms p { margin: 6px 0; }
  .terms-label { font-weight:700; color:#2C3E50; margin:6px 0; }
  .terms ul { margin:6px 0 10px 18px; }
  .footnote { color:#666; font-size:9.5pt; }
  .footer { margin-top: 22px; padding-top: 6px; border-top: 1px solid #ddd; display:flex; justify-content:space-between; gap:12px; color:#555; font-size:8.5pt; break-inside:avoid; page-break-inside:avoid; }
  .y1-note { color: #888; font-size: 9pt; font-style: italic; margin: 6px 0 0; }
  @media print { .noprint { display: none !important; } }
  .noprint { position: fixed; top: 12px; right: 12px; background: #c00; color: #fff; padding: 8px 14px; border-radius: 6px; font-size: 12px; cursor: pointer; border: 0; }
</style>
</head>
<body>
  <button class="noprint" onclick="window.print()">🖨️ Print / Save as PDF</button>

  <div class="cover">
    <img class="cover-logo" src="${logoUrl}" alt="ManWinWin logo" />
    <h1>${esc(s.investmentProposal)}</h1>
    <div class="product">ManWinWin <span class="red">Professional (SaaS)</span></div>
    <div class="client">${esc(proposal.client_name)}</div>
    <div class="cover-meta">${formatDate(proposal.proposal_date, lang)}</div>
    <div class="cover-meta">${esc(proposal.project_name || "Maintenance Software Implementation")} · ${esc(proposal.country || "—")}</div>
    <div class="cover-meta">${esc(s.validity)}: ${proposal.validity_days} ${esc(s.daysWord)} · ${esc(s.versionLabel)}: v${proposal.version}</div>
    <div class="cover-restricted">${esc(s.restricted)}</div>
  </div>

  <div class="header">
    <img class="logo" src="${logoUrl}" alt="ManWinWin logo" />
    <div class="header-copy"><strong>${esc(proposal.client_name)}</strong><span>${esc(proposal.project_name || "Maintenance Software Implementation")}</span></div>
    <div class="restricted">${esc(s.restricted)}</div>
  </div>

  <div class="includes">
    <h2>${esc(s.includes)}</h2>
    <ul>${includes.included.map(item => `<li>${esc(item)}</li>`).join("")}</ul>
    ${includes.optional.length ? `<h3>${esc(s.optionalNotIncluded)}</h3><ul>${includes.optional.map(item => `<li>${esc(item)}</li>`).join("")}</ul>` : ""}
  </div>

  <div class="year-bar"><span class="label">${esc(s.year1)}</span><span class="bar"></span></div>

  ${sectionBlock(
    s.software,
    software,
    totals.softwareGrossSubtotal,
    totals.softwareSubtotal,
    softwareHasDiscount,
  )}
  ${sectionBlock(
    s.services,
    services,
    totals.servicesGrossSubtotal,
    totals.servicesSubtotal,
    servicesHasDiscount,
    serviceScope,
  )}

  <div class="year-total"><span>${esc(s.totalOfYear)}</span><span>${formatEuro(totals.totalYear1, lang)}</span></div>

  ${recurring.length > 0 ? `<section class="renewal-section">
    <div class="year-bar"><span class="label">${esc(s.year2Onwards)}</span><span class="bar"></span></div>
    <div class="renewal-block">
      <table>
        <thead><tr><th>${esc(s.colItem)}</th><th class="num">${esc(s.colTotal)}</th></tr></thead>
        <tbody>${recurring.map(renewalRow).join("")}</tbody>
      </table>
    </div>
    <div class="year-total"><span>${esc(s.totalPerYear)}</span><span>${formatEuro(totals.totalRecurring, lang)} ${esc(s.perYear)}</span></div>
    ${totals.recurringDiscountAmount === 0 && totals.discountAmount > 0 ? `<p class="y1-note">${esc(s.discountsYear1OnlyNote)}</p>` : ""}
  </section>` : ""}

  <div class="terms">
    <h2>${esc(s.billingHeader)}</h2>
    <p class="terms-label">${esc(hasExplicitTermsHeading ? termLines[0] : s.standardTerms)}</p>
    ${paymentTermLines.length ? `<ul>${paymentTermLines.map((line) => `<li>${esc(line)}</li>`).join("")}</ul>` : ""}
    ${!termLines.length ? `<p class="footnote">${esc(s.footnote1)}</p><p class="footnote">${esc(s.footnote2)}</p>` : ""}
    ${proposal.notes ? `<h2>${esc(s.notes)}</h2><p>${esc(proposal.notes)}</p>` : ""}
    <h2>${esc(s.otherInfo)}</h2>
    <p>${esc(s.vatNote)}</p>
    <p>${esc(s.validityNote(proposal.validity_days))}</p>
  </div>

  <section class="solution-details">
  ${proposal.hosting === "SaaS" ? `<section class="scope-group"><h2>${esc(s.saasFeatures)}</h2><ul>${s.saasFeaturesList.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></section>` : ""}
  <section class="scope-group"><h2>${esc(s.satTitle)}</h2><ul>${s.satList.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></section>
  </section>

  <div class="footer"><span>ManWinWin Software · ${PROPOSAL_SUPPORT_EMAIL} · ${PROPOSAL_WEBSITE}</span><span>${esc(proposal.client_name)} · v${proposal.version}</span></div>
  <script>setTimeout(() => window.print(), 600);</script>
</body>
</html>`;

  return brandOpportunityHtml(html, proposal, `ManWinWin Professional · ${proposal.plan} · ${proposal.hosting}`);
}

function esc(v: any): string {
  return String(v ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatDate(iso: string, lang: string): string {
  try {
    const d = new Date(iso);
    const locale = lang === "PT" ? "pt-PT" : lang === "ES" ? "es-ES" : "en-GB";
    return d.toLocaleDateString(locale, { day: "2-digit", month: "long", year: "numeric" });
  } catch {
    return iso;
  }
}
