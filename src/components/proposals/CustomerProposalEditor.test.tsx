import { useState } from "react";
import { describe,it,expect,vi,afterEach } from "vitest";
import { render,screen,fireEvent,cleanup } from "@testing-library/react";
import { CustomerProposalEditor } from "./CustomerProposalEditor";
import { newCustomerProposal } from "@/lib/customer-proposal-editor";
import { calculateAddition,type AdditionBaseline } from "@/lib/commercial-additions";
import { additionPreparationBlockers } from "@/lib/addition-preparation-ux";
import { additionPaymentText } from "@/lib/commercial-addition-terms";
import type {PricingRule} from "@/types/proposal";
const b:AdditionBaseline={clientId:"c",clientName:"SONACA — synthetic",licenseId:"l",contractId:"k",partnerId:null,family:"Professional",model:null,plan:1,deployment:"saas",backoffice:1,web:3,owned:[],renewalDate:"2027-11-21",priceTable:null,recordedAnnual:1416,satActive:true};
const rules=[
 {code:"impl_session",unit_price:360,unit_type:"one-time",active:true,currency:"EUR"},
 {code:"web_user",unit_price:20,unit_type:"per-user-month",active:true,currency:"EUR"},
] as PricingRule[];
const save=vi.fn(),download=vi.fn();
function Demo({ baseline = b }: { baseline?: AdditionBaseline }) {
 const [selection,change]=useState(newCustomerProposal(baseline,"2026-11-01"));
 const [step,setStep]=useState(0),[notes,setNotes]=useState("");
 const quote=calculateAddition(baseline,selection,rules);
 const commercial=selection.commercial!;
 return <CustomerProposalEditor open close={()=>{}} baseline={baseline} selection={selection} change={change}
  quote={quote} draft={{schema:"commercial_addition_v1",action:"add_modules",baseline,selection,rules,quote}} rules={rules}
  blockers={[...quote.blockers,...additionPreparationBlockers(baseline,selection)]}
  isHQ maxDiscount={100} maxServicesDiscount={100} busy={false} canSave step={step} setStep={setStep}
  notes={notes} setNotes={setNotes} terms={additionPaymentText(commercial.payment,commercial.language)} save={save} download={download}/>;
}
afterEach(()=>{cleanup();vi.clearAllMocks();});
describe("Customer proposal experience",()=>{
 it("clears catalogue approval when delivery changes and removes renewal review for services only",()=>{
  render(<Demo/>);fireEvent.click(screen.getByRole("button",{name:"2. Services"}));fireEvent.click(screen.getByRole("button",{name:"+ Remote session"}));
  fireEvent.change(screen.getByLabelText("Delivery"),{target:{value:"onsite"}});
  expect(screen.getByLabelText("€ / unit")).toHaveValue(null);expect(screen.getByLabelText(/Approved price reference/)).toBeVisible();
  fireEvent.click(screen.getByRole("button",{name:"4. Review & generate"}));expect(screen.queryByText("Existing annual renewal")).not.toBeInTheDocument();
 });
 it("makes Professional modules and plugins available and explains the missing tariff at selection",()=>{
  render(<Demo/>);const stock=screen.getByRole("checkbox",{name:"Stock Management"});expect(stock).toBeEnabled();fireEvent.click(stock);
  expect(screen.getByLabelText("Stock Management · €/year")).toBeVisible();fireEvent.change(screen.getByLabelText("Stock Management · €/year"),{target:{value:"400"}});fireEvent.change(screen.getByLabelText("Price reference"),{target:{value:"Approved HQ tariff"}});
  expect(screen.getByRole("checkbox",{name:"Workflow"})).toBeEnabled();expect(screen.queryByText(/reviews outstanding/)).not.toBeInTheDocument();
 });
 it("combines remote training and its 25% discount in the same proposal without any linked request",()=>{
  render(<Demo/>);fireEvent.click(screen.getByRole("button",{name:"2. Services"}));fireEvent.click(screen.getByRole("button",{name:"+ Remote session"}));fireEvent.change(screen.getByLabelText("Quantity"),{target:{value:"2"}});fireEvent.change(screen.getByLabelText("Services discount (%)"),{target:{value:"25"}});
  expect(screen.getByRole("complementary")).toHaveTextContent("€540.00");fireEvent.click(screen.getByRole("button",{name:"4. Review & generate"}));expect(screen.getByRole("table")).toHaveTextContent("Remote training session");expect(screen.queryByText(/linked services budget/i)).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole("button",{name:"Save Draft"}));expect(save).toHaveBeenCalledOnce();
 });
 it("does not generate a document with a missing approved component price",()=>{
  render(<Demo/>);
  fireEvent.click(screen.getByRole("checkbox",{name:"Stock Management"}));
  fireEvent.click(screen.getByRole("button",{name:"4. Review & generate"}));
  const review = screen.getByRole("button",{name:"Review proposal requirements"});
  expect(review).toHaveAccessibleDescription(/approved annual price/);
  expect(screen.queryByRole("button",{name:"Save & download PDF"})).not.toBeInTheDocument();
  fireEvent.click(review);
  expect(download).not.toHaveBeenCalled();
  expect(screen.getByRole("status")).toHaveFocus();
 });
 it("selects Spanish and explains the pending annual confirmation before allowing download",()=>{
  render(<Demo/>);
  fireEvent.change(screen.getByLabelText("Additional WEB / Mobility"),{target:{value:"1"}});
  fireEvent.click(screen.getByRole("button",{name:"3. Conditions"}));
  fireEvent.change(screen.getByLabelText("Language"),{target:{value:"ES"}});
  expect(screen.getByText(/Facturación del 100% en la adjudicación/)).toBeVisible();
  fireEvent.click(screen.getByRole("button",{name:"4. Review & generate"}));
  const review=screen.getByRole("button",{name:"Review annual renewal"});
  expect(review).toHaveAccessibleDescription(/existing annual renewal of €1,416.00/);
  fireEvent.click(review);
  const confirmation=screen.getByRole("checkbox",{name:/recorded renewal is correct/});
  expect(confirmation).toHaveFocus();
  expect(confirmation).not.toBeChecked();
  expect(download).not.toHaveBeenCalled();
  fireEvent.click(confirmation);
  fireEvent.click(screen.getByRole("button",{name:"Save & download PDF"}));
  expect(download).toHaveBeenCalledOnce();
 });
 it("explains an unavailable baseline even if the confirmation is checked",()=>{
  render(<Demo baseline={{...b,recordedAnnual:null}}/>);
  fireEvent.change(screen.getByLabelText("Additional WEB / Mobility"),{target:{value:"1"}});
  fireEvent.click(screen.getByRole("button",{name:"4. Review & generate"}));
  fireEvent.click(screen.getByRole("checkbox",{name:/recorded renewal is correct/}));
  expect(screen.getByRole("button",{name:"Review proposal requirements"})).toHaveAccessibleDescription(/reconcile the existing annual renewal/i);
  expect(screen.queryByRole("button",{name:"Save & download PDF"})).not.toBeInTheDocument();
 });
});
