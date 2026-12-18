import { createClient } from "@supabase/supabase-js";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, renderHook } from "@testing-library/react";
import type { PropsWithChildren } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  type UnifiedTask, useAssignTask, useCompleteTask, useDeleteManualTask, useRescheduleTask,
  useUncompleteTask, useUpdateTaskStatus,
} from "@/hooks/useTasks";

const db = vi.hoisted(() => ({
  write: vi.fn(),
  update: vi.fn(),
  remove: vi.fn(),
  read: vi.fn(),
}));
vi.mock("@/integrations/supabase/client", () => ({
  supabase: {
    from: () => ({
      update: db.update,
      delete: db.remove,
      select: () => ({ eq: () => ({ single: db.read }) }),
    }),
  },
}));
vi.mock("@/contexts/AuthContext", () => ({ useAuth: () => ({ user: null }) }));

const task = { id: "manual:a", source: "manual", status: "open", due_date: null } as UnifiedTask;
const other = { ...task, id: "manual:b" };
const key = ["unified_tasks", "test"];
function hooks() {
  const client = new QueryClient({ defaultOptions: { mutations: { retry: false } } });
  client.setQueryData(key, [task, other]);
  const { result } = renderHook(() => ({
    complete: useCompleteTask(), undo: useUncompleteTask(), reschedule: useRescheduleTask(),
    assign: useAssignTask(), status: useUpdateTaskStatus(), remove: useDeleteManualTask(),
  }), { wrapper: ({ children }: PropsWithChildren) => <QueryClientProvider client={client}>{children}</QueryClientProvider> });
  return { client, result };
}

beforeEach(() => {
  vi.resetAllMocks();
  const filter = { then: (fulfilled: (value: unknown) => void, rejected: (reason: unknown) => void) =>
    Promise.resolve(db.write()).then(fulfilled, rejected), eq: () => filter, contains: () => filter };
  db.update.mockReturnValue(filter);
  db.remove.mockReturnValue(filter);
  db.write.mockReturnValue({ error: null, count: 1 });
});

describe("task mutation write outcomes", () => {
  it("rejects a returned write error and restores the optimistic row", async () => {
    const { client, result } = hooks();
    let settle: (value: unknown) => void;
    db.write.mockReturnValueOnce(new Promise(resolve => { settle = resolve; }));
    let outcome: Promise<unknown>;
    await act(async () => {
      outcome = result.current.complete.mutateAsync(task).catch(error => error);
    });
    expect(client.getQueryData(key)).toEqual([other]);
    await act(async () => {
      settle({ error: { message: "Write denied" }, count: null });
      expect(await outcome).toMatchObject({ message: "Write denied" });
    });
    expect(client.getQueryData(key)).toEqual([task, other]);
  });

  it("rejects zero affected rows across all task write actions", async () => {
    const { client, result } = hooks();
    db.write.mockReturnValue({ error: null, count: 0 });
    const m = result.current;
    const actions = [
      () => m.complete.mutateAsync(task),
      () => m.undo.mutateAsync(task),
      () => m.reschedule.mutateAsync({ task, due_date: "2026-12-19" }),
      () => m.assign.mutateAsync({ task, owner_user_id: "owner" }),
      () => m.status.mutateAsync({ task, status: "Completed" }),
      () => m.remove.mutateAsync("a"),
    ];
    await act(async () => {
      for (const action of actions) {
        await expect(action()).rejects.toThrow("No task change was confirmed");
        expect(client.getQueryData(key)).toEqual([task, other]);
      }
    });
  });

  it("uses the transport affected-row count without requesting returned rows", async () => {
    const fetch = vi.fn<typeof globalThis.fetch>().mockResolvedValue(
      new Response(null, { status: 204, headers: { "content-range": "*/1" } }),
    );
    const supabase = createClient("http://127.0.0.1:54321", "synthetic-key", {
      global: { fetch },
      auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
    });
    db.update.mockImplementation((payload, options) => supabase.from("manual_tasks").update(payload, options));
    const { result } = hooks();
    await act(async () => { await result.current.complete.mutateAsync(task); });
    expect(fetch).toHaveBeenCalledTimes(1);
    const [url, init] = fetch.mock.calls[0];
    expect(new URL(String(url)).searchParams.get("id")).toBe("eq.a");
    expect(new Headers(init.headers).get("prefer")).toBe("count=exact");
  });

  it("keeps a successful completion and the existing status update", async () => {
    const { client, result } = hooks();
    await act(async () => { await result.current.complete.mutateAsync(task); });
    expect(client.getQueryData(key)).toEqual([other]);
    expect(db.update).toHaveBeenCalledWith(
      expect.objectContaining({ status: "Done", completed_at: expect.any(String) }),
      { count: "exact" },
    );
  });

  it("restores only the failed row while another task stays completed", async () => {
    const { client, result } = hooks();
    let settle: (value: unknown) => void;
    db.write.mockReturnValueOnce(new Promise(resolve => { settle = resolve; }));
    let outcome: Promise<unknown>;
    await act(async () => {
      outcome = result.current.complete.mutateAsync(task).catch(error => error);
    });
    await act(async () => { await result.current.complete.mutateAsync(other); });
    expect(client.getQueryData(key)).toEqual([]);
    await act(async () => {
      settle({ error: null, count: 0 });
      expect(await outcome).toBeInstanceOf(Error);
    });
    expect(client.getQueryData(key)).toEqual([task]);
  });

  it("does not restore a previous session's task into a replaced query", async () => {
    const { client, result } = hooks();
    let settle: (value: unknown) => void;
    db.write.mockReturnValueOnce(new Promise(resolve => { settle = resolve; }));
    let outcome: Promise<unknown>;
    await act(async () => {
      outcome = result.current.complete.mutateAsync(task).catch(error => error);
    });
    client.clear();
    client.setQueryData(key, [other]);
    await act(async () => {
      settle({ error: null, count: 0 });
      expect(await outcome).toBeInstanceOf(Error);
    });
    expect(client.getQueryData(key)).toEqual([other]);
  });

  it("rejects a missing partner action item without writing its parent note", async () => {
    const { result } = hooks();
    db.read.mockResolvedValue({ data: { action_items: [{ id: "other-action", status: "Open" }] }, error: null });
    await act(async () => {
      await expect(result.current.complete.mutateAsync({ ...task, source: "partner", id: "partner_action:note:gone" })).rejects.toThrow("No task change was confirmed");
    });
    expect(db.update).not.toHaveBeenCalled();
  });
});
