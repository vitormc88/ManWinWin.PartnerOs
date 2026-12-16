import { describe,it,expect,vi } from "vitest";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { PDFDocument } from "pdf-lib";
import { Packer } from "docx";
import JSZip from "jszip";
import { createAdditionPdf } from "../commercial-addition-pdf";
import { generateAdditionDocx } from "../commercial-addition-docx";
import { additionPaymentText } from "../commercial-addition-terms";
import { buildAdditionPrintHtml } from "../commercial-addition-documents";
import type { AdditionDraft } from "../commercial-additions";

const draft={schema:"commercial_addition_v1",action:"add_users",baseline:{clientId:"qa",clientName:"Qualidade — demonstração",family:"Business",model:"useit",deployment:"saas",backoffice:1,web:1},selection:{effectiveDate:"2026-07-01",renewalDate:"2027-06-01",monthPolicy:"complete",offerBasis:"customer",implementationReview:"not_needed",commercial:{version:2,language:"PT",proposalDate:"2026-07-01",validityDays:30}},quote:{blockers:[],months:11,dueNow:594,annualIncrease:720,renewalAnnual:1720,afterBackoffice:1,afterWeb:4,lines:[{label:"Additional WEB / Mobility",quantity:3,oneTime:0,annual:720,dueNow:594,referenceUnitPrice:20,unitPrice:20,unitPeriod:"month",initialDiscountPct:10,renewalDiscountPct:0}]}} as unknown as AdditionDraft;
const assets=async (asset:string)=>new Uint8Array(await readFile(path.join(process.cwd(),"public",asset)));
describe("Official addition PDF",()=>{
 it("creates a direct Portuguese PDF with actual bundled branding and fonts",async()=>{
  const bytes=await createAdditionPdf({version:1,payment_terms:"Fatura de 100% na adjudicação, pagamento a 30 dias."},draft,assets);
  const pdf=await PDFDocument.load(bytes);expect(pdf.getPageCount()).toBe(1);expect(pdf.getAuthor()).toBe("ManWinWin Software");expect(pdf.getTitle()).toContain("Ampliação");expect(bytes.length).toBeGreaterThan(10000);
 });
 it("exports the Spanish addition and unchanged amounts to PDF and editable Word",async()=>{
  const payment={invoice:"split",awardPercent:77.77,awardDueDays:0,installationDueDays:30,activation:"award_payment",reference:"PO 123"} as const;
  const spanish:AdditionDraft={...draft,selection:{...draft.selection,commercial:{...draft.selection.commercial!,language:"ES",payment}}};
  const proposal={payment_terms:additionPaymentText(payment,"ES")};
  const html=buildAdditionPrintHtml(proposal,spanish);
  expect(html).toContain('<html lang="es">');
  for(const copy of ["Resumen de la inversión","Acceso WEB / Movilidad adicional","594,00","Facturación del 22,23% restante","1 de junio de 2027","Restringido"]) expect(html).toContain(copy);
  const pdf=await PDFDocument.load(await createAdditionPdf(proposal,spanish,assets));
  expect(pdf.getTitle()).toContain("Ampliación de accesos");
  expect(pdf.getPageCount()).toBe(1);
  vi.stubGlobal("fetch",vi.fn(async (url:string)=>new Response(new Uint8Array(await assets(url)))));
  let bytes:Buffer|undefined;
  const pack=vi.spyOn(Packer,"toBlob").mockImplementation(async doc=>{bytes=await Packer.toBuffer(doc);return new Blob();});
  try {
   await generateAdditionDocx(proposal,spanish);
   const zip=await JSZip.loadAsync(bytes!);
   const xml=await zip.file("word/document.xml")!.async("string");
   for(const copy of ["Resumen de la inversión","Acceso WEB / Movilidad adicional","594,00","Referencia comercial: PO 123"]) expect(xml).toContain(copy);
  } finally {
   pack.mockRestore();
   vi.unstubAllGlobals();
  }
 },15000);
 it("paginates large conditions without dropping the last page",async()=>{
  const bytes=await createAdditionPdf({notes:Array(150).fill("Condição de demonstração para verificar a paginação das propostas oficiais.").join("\n")},draft,assets);
  const pdf=await PDFDocument.load(bytes);expect(pdf.getPageCount()).toBeGreaterThan(2);
 },15000);
 it("fails visibly if required branding cannot be loaded",async()=>{
  await expect(createAdditionPdf({},draft,async()=>{throw new Error("Asset unavailable");})).rejects.toThrow("Asset unavailable");
 });
});
