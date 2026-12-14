/** Editable Word uses the same commercial composition as the Business PDF. */
import { saveAs } from "file-saver";
import { buildBusinessProposalPrintHtml, type BusinessPrintOptions } from "./proposal-business-print";
import { generateBrandedDocx } from "./proposal-branded-docx";
import { proposalFileName } from "./proposal-document-control";
export type BusinessDocxOptions = BusinessPrintOptions;
export async function generateBusinessProposalDocx(opts: BusinessDocxOptions): Promise<Blob> {
  return generateBrandedDocx(buildBusinessProposalPrintHtml(opts));
}
export interface BusinessDocxResult { blob: Blob; fileName: string }
export async function downloadBusinessProposalDocx(opts: BusinessDocxOptions): Promise<BusinessDocxResult> {
  const blob = await generateBusinessProposalDocx(opts);
  const fileName = proposalFileName(opts.proposal, "Business_Proposal");
  saveAs(blob, fileName);
  return { blob, fileName };
}
