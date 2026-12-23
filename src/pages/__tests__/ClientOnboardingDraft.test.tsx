import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { clearOnboardingDraft, getOnboardingDraftGeneration } from "@/lib/client-onboarding-draft";
import ClientOnboardingWizard from "@/pages/ClientOnboardingWizard";

const auth = vi.hoisted(() => ({ id: "seller-a", partner: "partner-a", ready: true, active: true }));
vi.mock("@/contexts/AuthContext", () => ({
  useAuth: () => ({
    user: auth.id ? { id: auth.id } : null,
    isAuthReady: auth.ready,
    isHQ: false,
    profile: auth.id ? { id: auth.id, partner_id: auth.partner, is_active: auth.active } : null,
  }),
}));
vi.mock("@/hooks/useModuleAccess", () => ({ useModuleAccess: () => ({ canEdit: () => true, isLoading: false }) }));
vi.mock("@/hooks/usePartners", () => ({ usePartners: () => ({ data: [] }) }));
vi.mock("@/hooks/useAssignableUsers", () => ({ useAssignableUsers: () => ({ data: [] }) }));
vi.mock("@/integrations/supabase/client", () => ({
  supabase: { from: () => ({ select: () => ({ eq: () => ({ order: async () => ({ data: [] }) }) }) }) },
}));

function wizard() {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  const result = render(<ClientOnboardingWizard />, {
    wrapper: ({ children }) => (
      <QueryClientProvider client={client}><MemoryRouter>{children}</MemoryRouter></QueryClientProvider>
    ),
  });
  return { ...result, refresh: () => result.rerender(<ClientOnboardingWizard />) };
}

const input = () => screen.getByPlaceholderText("e.g. CL-001");
const autosave = async () => act(async () => { await vi.advanceTimersByTimeAsync(650); });

beforeEach(() => {
  Object.assign(auth, { id: "seller-a", partner: "partner-a", ready: true, active: true });
  localStorage.clear();
  sessionStorage.clear();
  vi.useFakeTimers();
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe("onboarding draft identity", () => {
  it("discards the legacy unscoped draft", () => {
    localStorage.setItem("clients:onboardingDraft:v1", JSON.stringify({ client: { client_code: "PRIVATE" } }));
    wizard();
    expect(input()).toHaveValue("");
    expect(localStorage.getItem("clients:onboardingDraft:v1")).toBeNull();
  });

  it("resumes a saved draft in the same scope but clears it on a partner change", async () => {
    const first = wizard();
    fireEvent.change(input(), { target: { value: "PARTNER-A" } });
    await autosave();
    first.unmount();
    const next = wizard();
    expect(input()).toHaveValue("PARTNER-A");
    auth.partner = "partner-b";
    next.refresh();
    expect(input()).toHaveValue("");
    auth.partner = "partner-a";
    next.refresh();
    expect(input()).toHaveValue("");
  });

  it("cancels pending autosave on identity change and never displays the old input", async () => {
    const page = wizard();
    fireEvent.change(input(), { target: { value: "PENDING" } });
    auth.id = "seller-b";
    page.refresh();
    expect(input()).toHaveValue("");
    await autosave();
    auth.id = "seller-a";
    page.refresh();
    expect(input()).toHaveValue("");
  });

  it("removes form and draft when the signed-in identity is lost", async () => {
    const page = wizard();
    fireEvent.change(input(), { target: { value: "SIGNED-OUT" } });
    await autosave();
    auth.id = "";
    page.refresh();
    expect(screen.queryByPlaceholderText("e.g. CL-001")).toBeNull();
    auth.id = "seller-a";
    page.refresh();
    expect(input()).toHaveValue("");
  });

  it("invalidates the pending save on sign-out before the wizard unmounts", async () => {
    wizard();
    fireEvent.change(input(), { target: { value: "PENDING" } });
    const previous = getOnboardingDraftGeneration();
    clearOnboardingDraft();
    expect(getOnboardingDraftGeneration()).not.toBe(previous);
    await autosave();
    expect(sessionStorage.getItem("clients:onboardingDraft:v2")).toBeNull();
  });

  it("waits for a resolved, active identity", () => {
    auth.ready = false;
    const page = wizard();
    expect(screen.queryByPlaceholderText("e.g. CL-001")).toBeNull();
    Object.assign(auth, { ready: true, active: false });
    page.refresh();
    expect(screen.queryByPlaceholderText("e.g. CL-001")).toBeNull();
  });
});
