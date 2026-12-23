import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { TablesInsert } from "@/integrations/supabase/types";
import IncomingLeads from "../IncomingLeads";
import LeadDetail from "../LeadDetail";

const state = vi.hoisted(() => ({
  insert: vi.fn(),
  read: vi.fn(),
  toastError: vi.fn(),
  assigneeAvailable: true,
  isHQ: true,
}));

const partners = [
  { id: "partner-a", company_name: "Synthetic Partner A", is_active: true },
  { id: "partner-b", company_name: "Synthetic Partner B", is_active: true },
];
const assignee = { id: "9daf9f10-eb31-47c6-893b-16cb6869e203", full_name: "Synthetic Assignee" };

vi.mock("@/integrations/supabase/client", () => ({
  supabase: {
    from: (table: string) => {
      expect(table).toBe("incoming_leads");
      return {
        insert: state.insert,
        select: () => ({
          order: async () => ({ data: state.read(), error: null }),
          eq: (_column: string, id: string) => ({
            single: async () => ({ data: state.read(id), error: null }),
          }),
        }),
      };
    },
  },
}));
vi.mock("@/contexts/AuthContext", () => ({ useAuth: () => ({ isHQ: state.isHQ, profile: {} }) }));
vi.mock("@/hooks/usePartners", () => ({ usePartners: () => ({ data: partners }) }));
vi.mock("@/hooks/usePartnerUsers", () => ({
  usePartnerUsers: (id: string) => ({ data: id === partners[0].id && state.assigneeAvailable ? [assignee] : [] }),
}));
vi.mock("@/hooks/useHQUsers", () => ({ useHQUsers: () => ({ data: [] }) }));
vi.mock("@/hooks/useModuleAccess", () => ({ useModuleAccess: () => ({ canEdit: () => state.isHQ }) }));
vi.mock("@/hooks/useLeadContactAttempts", async (importOriginal) => ({
  ...await importOriginal<typeof import("@/hooks/useLeadContactAttempts")>(),
  useLeadContactAttempts: () => ({ data: [] }),
}));
vi.mock("@/hooks/useLeadTasks", () => ({ useLeadTasks: () => ({ data: [] }) }));
vi.mock("@/components/leads/AddLeadTaskDialog", () => ({ AddLeadTaskDialog: () => null }));
vi.mock("sonner", () => ({ toast: { success: vi.fn(), error: state.toastError } }));

beforeEach(() => {
  vi.resetAllMocks();
  state.assigneeAvailable = true;
  state.isHQ = true;
  const rows = new Map<string, TablesInsert<"incoming_leads">>();
  state.insert.mockImplementation(async (values: TablesInsert<"incoming_leads">) => {
    rows.set("synthetic-lead", {
      id: "synthetic-lead",
      created_at: "2026-10-09T12:00:00Z",
      assigned_user_id: null,
      ...values,
    });
    return { error: null };
  });
  state.read.mockImplementation((id?: string) => id ? rows.get(id) : [...rows.values()]);
});

function mount(path = "/incoming-leads") {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={client}>
      <MemoryRouter initialEntries={[path]}>
        <Routes>
          <Route path="/incoming-leads" element={<IncomingLeads />} />
          <Route path="/incoming-leads/:id" element={<LeadDetail />} />
        </Routes>
      </MemoryRouter>
    </QueryClientProvider>,
  );
}

async function openForm() {
  fireEvent.click((await screen.findAllByRole("button", { name: "New Lead" }))[0]);
  return within(screen.getByRole("dialog", { name: "New Lead" }));
}

function choose(combobox: HTMLElement, name: string) {
  fireEvent.keyDown(combobox, { key: "ArrowDown" });
  fireEvent.click(screen.getByRole("option", { name }));
}

function createLead(dialog: ReturnType<typeof within>) {
  fireEvent.change(dialog.getByPlaceholderText("Company name"), { target: { value: "Synthetic Lead" } });
  fireEvent.click(dialog.getByRole("button", { name: "Create Lead" }));
}

describe("Incoming Lead creation assignment", () => {
  it("displays the selected assignee after saving and reopening through a fresh query", async () => {
    const list = mount();
    const dialog = await openForm();
    const [partner, assignedTo] = dialog.getAllByRole("combobox");
    choose(partner, partners[0].company_name);
    choose(assignedTo, assignee.full_name);
    expect(assignedTo).toHaveTextContent(assignee.full_name);

    createLead(dialog);
    expect(await screen.findByText("Synthetic Lead")).toBeInTheDocument();
    list.unmount();

    mount("/incoming-leads/synthetic-lead");
    expect(await screen.findByRole("heading", { name: "Synthetic Lead" })).toBeInTheDocument();
    expect(state.read).toHaveBeenCalledWith("synthetic-lead");
    expect(screen.getAllByText(assignee.full_name)[0]).toBeVisible();
    expect(state.insert).toHaveBeenCalledWith(expect.objectContaining({ assigned_user_id: assignee.id }));
  });

  it("keeps a lead unassigned when no partner or assignee is selected", async () => {
    mount();
    const dialog = await openForm();
    expect(dialog.getAllByRole("combobox")[1]).toBeDisabled();

    createLead(dialog);
    expect(await screen.findByText("Synthetic Lead")).toBeInTheDocument();
    expect(state.read("synthetic-lead")).toMatchObject({ assigned_user_id: null, linked_partner_id: null });
  });

  it("clears the previous partner's assignee when the partner changes", async () => {
    mount();
    const dialog = await openForm();
    const [partner, assignedTo] = dialog.getAllByRole("combobox");
    choose(partner, partners[0].company_name);
    choose(assignedTo, assignee.full_name);
    choose(partner, partners[1].company_name);

    createLead(dialog);
    expect(await screen.findByText("Synthetic Lead")).toBeInTheDocument();
    expect(state.read("synthetic-lead")).toMatchObject({ assigned_user_id: null, linked_partner_id: partners[1].id });
  });

  it("requires a new selection if the selected assignee is no longer available", async () => {
    mount();
    const dialog = await openForm();
    const [partner, assignedTo] = dialog.getAllByRole("combobox");
    choose(partner, partners[0].company_name);
    choose(assignedTo, assignee.full_name);

    state.assigneeAvailable = false;
    createLead(dialog);
    expect(state.insert).not.toHaveBeenCalled();
    expect(state.toastError).toHaveBeenCalledWith("Choose an available assignee or select None.");
  });

  it("surfaces an API permission denial without reporting a saved lead", async () => {
    state.insert.mockResolvedValue({ error: { message: "new row violates row-level security policy" } });
    mount();
    const dialog = await openForm();

    createLead(dialog);
    expect(await screen.findByRole("button", { name: "Create Lead" })).toBeEnabled();
    expect(state.toastError).toHaveBeenCalledWith("You do not have permission to create leads.");
    expect(screen.queryByText("Synthetic Lead")).not.toBeInTheDocument();
  });

  it("keeps manual creation unavailable to partner users", async () => {
    state.isHQ = false;
    mount();
    expect(await screen.findByRole("heading", { name: "Incoming Leads" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "New Lead" })).not.toBeInTheDocument();
  });
});
