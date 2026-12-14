import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { CommercialWorkspace } from "./CommercialWorkspace";

vi.mock("@/hooks/useModuleAccess", () => ({ useModuleAccess: () => ({ canEdit: () => false }) }));
vi.mock("@/hooks/useClients", () => ({ useCreateNote: () => ({}) }));
vi.mock("@/hooks/useTasks", () => ({ useCreateManualTask: () => ({}) }));
vi.mock("@/hooks/useLifecycleEvents", () => ({ useLifecycleEvents: () => ({ data: [] }) }));
vi.mock("@/components/proposals/CreateProposalDialog", () => ({ CreateProposalDialog: () => null }));

vi.mock("@/integrations/supabase/client", () => {
  const rows = [
    { id: "abcdef12", source_type: "client", project_name: "Additional BackOffice", addition_action: "add_users", version: 4, commercial_reference: "MWW-2026-0151", commercial_revision: 1 },
    { id: "abcdef34", source_type: "renewal", project_name: "Annual renewal", addition_action: null, version: 7, commercial_reference: "MWW-2026-0200", commercial_revision: 2 },
  ];
  return {
    supabase: {
      rpc: async () => ({ data: false, error: null }),
      from: (table: string) => ({
        select: (columns: string) => ({
          or: () => ({
            order: () => ({
              limit: async () => ({
                data: table === "proposals"
                  ? rows.map(row => Object.fromEntries(Object.entries(row)
                    .filter(([key]) => columns.split(",").some(column => column.trim().split(":")[0] === key))))
                  : [],
                error: null,
              }),
            }),
          }),
          eq: () => ({ order: async () => ({ data: [], error: null }) }),
        }),
      }),
    },
  };
});

it("shows the official reference and revision for additions and renewals in a client's proposal list", async () => {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  render(
    <QueryClientProvider client={queryClient}>
      <CommercialWorkspace client={{ id: "customer", commercial_name: "Test customer" }}
        primaryLicense={null} primaryContract={null} modules={[]} notes={[]} />
    </QueryClientProvider>,
  );
  expect(await screen.findByRole("button", { name: /MWW-2026-0151 · Rev\. 01 · Additional BackOffice/ })).toBeVisible();
  expect(screen.getByRole("button", { name: /MWW-2026-0200 · Rev\. 02 · Annual renewal/ })).toBeVisible();
});
