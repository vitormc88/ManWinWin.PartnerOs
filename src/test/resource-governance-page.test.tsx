import { afterEach,describe,it,expect,vi } from 'vitest';
import { cleanup,fireEvent,render,screen } from '@testing-library/react';
import KnowledgeBase from '@/pages/KnowledgeBase';
const state=vi.hoisted(()=>({admin:false,hq:false,edit:false,create:vi.fn()}));
vi.mock('@/contexts/AuthContext',()=>({useAuth:()=>({isAdmin:state.admin,isHQ:state.hq,user:null,profile:null,roles:[]})}));
vi.mock('@/hooks/useModuleAccess',()=>({useModuleAccess:()=>({canEdit:(key:string)=>key==='knowledge_base'&&state.edit})}));
vi.mock('@/integrations/supabase/client',()=>({supabase:{}}));
vi.mock('@/hooks/useKnowledgeBase',()=>({useSaveResourceReview:()=>({}),useCategories:()=>({data:[],isLoading:false}),useDocuments:()=>({data:[{id:'1',title:'Raw name',file_name:'brochure.pdf',file_type:'pdf',content_review:{status:'recommended',display_title:'Reviewed brochure',language:'en',purpose:'Brochure',product:'MWW',version_label:'v1'}},{id:'2',title:'Archived resource',file_name:'brochure.pdf',file_type:'pdf',content_review:{status:'archived'}},{id:'3',title:'Unreviewed resource',file_type:'link'}],isLoading:false}),useCreateCategory:()=>({}),useUpdateCategory:()=>({}),useDeleteCategory:()=>({}),useCreateDocument:()=>({mutate:state.create}),useUpdateDocument:()=>({}),useDeleteDocument:()=>({})}));
afterEach(()=>{cleanup();state.admin=false;state.hq=false;state.edit=false;state.create.mockClear()});
describe('Editorial library integration',()=>{
 it('shows recommended titles and unreviewed resources but not editorial archive by default',()=>{render(<KnowledgeBase/>);expect(screen.getByRole('button',{name:'Open resource Reviewed brochure'})).toBeInTheDocument();expect(screen.getByRole('button',{name:'Open resource Unreviewed resource'})).toBeInTheDocument();expect(screen.queryByRole('button',{name:'Open resource Archived resource'})).not.toBeInTheDocument();expect(screen.queryByRole('button',{name:/^Review$/})).not.toBeInTheDocument()});
 it('offers a recoverable editorial archive and purpose filter',()=>{render(<KnowledgeBase/>);fireEvent.change(screen.getByRole('combobox',{name:'Editorial status'}),{target:{value:'archived'}});expect(screen.getByRole('button',{name:'Open resource Archived resource'})).toBeInTheDocument();fireEvent.click(screen.getByRole('button',{name:'Clear resource filters'}));fireEvent.change(screen.getByRole('combobox',{name:'Resource purpose'}),{target:{value:'Brochure'}});expect(screen.getByRole('button',{name:'Open resource Reviewed brochure'})).toBeInTheDocument();expect(screen.queryByRole('button',{name:'Open resource Unreviewed resource'})).not.toBeInTheDocument()});
 it('gives HQ a review queue and flags filenames without deleting records',()=>{state.admin=true;render(<KnowledgeBase/>);expect(screen.getByRole('region',{name:'HQ editorial queue'})).toHaveTextContent('1 repeated filename groups');fireEvent.click(screen.getByRole('button',{name:'Review all pending resources'}));expect(screen.getByRole('button',{name:'Open resource Unreviewed resource'})).toBeInTheDocument();expect(screen.queryByRole('button',{name:'Open resource Reviewed brochure'})).not.toBeInTheDocument()});
 it('lets an HQ editor add and manage resources without the administrative controls',()=>{
   state.hq=true;
   state.edit=true;
   render(<KnowledgeBase/>);
   expect(screen.getByRole('button',{name:'Manage resource Raw name'})).toBeInTheDocument();
   expect(screen.queryByRole('button',{name:'Category'})).not.toBeInTheDocument();
   expect(screen.queryByRole('button',{name:'Bulk Upload'})).not.toBeInTheDocument();
   expect(screen.queryByRole('region',{name:'HQ editorial queue'})).not.toBeInTheDocument();
   fireEvent.click(screen.getByRole('button',{name:'Resource'}));
   expect(screen.getByRole('dialog',{name:'Add Resource'})).toBeInTheDocument();
   fireEvent.change(screen.getByPlaceholderText('Resource title'),{target:{value:'Support article'}});
   fireEvent.change(screen.getByPlaceholderText('https://…'),{target:{value:'https://example.com/article'}});
   fireEvent.click(screen.getByRole('button',{name:'Create'}));
   expect(state.create).toHaveBeenCalledWith(expect.objectContaining({title:'Support article',file_url:'https://example.com/article'}),expect.any(Object));
 });
 it.each([{hq:true,edit:false},{hq:false,edit:true}])('hides write actions without HQ module Edit (%o)',({hq,edit})=>{
   state.hq=hq;
   state.edit=edit;
   render(<KnowledgeBase/>);
   expect(screen.queryByRole('button',{name:'Resource'})).not.toBeInTheDocument();
   expect(screen.queryByRole('button',{name:'Manage resource Raw name'})).not.toBeInTheDocument();
 });
});
