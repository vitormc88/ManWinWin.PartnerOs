import { useQuery, useMutation, useQueryClient, type QueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { isSameLocalDay } from "@/lib/date-format";

export type TaskSource =
  | "manual"
  | "lead"
  | "pipeline"
  | "partner"
  | "renewal"
  | "customer"
  | "certification";

export type TaskType =
  | "call"
  | "email"
  | "meeting"
  | "proposal"
  | "renewal"
  | "review"
  | "customer"
  | "escalation"
  | "manual";

export type TaskPriority = "Critical" | "High" | "Medium" | "Low";
export type TaskStatus = "open" | "in_progress" | "waiting" | "done" | "snoozed";

export type UnifiedTask = {
  id: string;
  source: TaskSource;
  source_id: string;
  task_type: TaskType;
  title: string;
  description: string | null;
  company_name: string | null;
  related_entity_id: string | null;
  related_type: string | null;
  related_route: string | null;
  due_date: string | null;
  owner_user_id: string | null;
  owner_name: string | null;
  owner_email: string | null;
  status: TaskStatus;
  revenue_impact: number;
  is_auto: boolean;
  created_at: string;
  completed_at: string | null;
  priority: TaskPriority;
  priority_score: number;
};

export type TaskView =
  | "my"
  | "today"
  | "week"
  | "overdue"
  | "completed"
  | "team";

export type TaskFilters = {
  view: TaskView;
  source?: TaskSource | "all";
  priority?: TaskPriority | "all";
  search?: string;
  ownerId?: string | "all";
  relatedType?: string | "all";
  taskType?: string | "all";
  status?: "all" | "open" | "in_progress" | "waiting";
};


export function useTasks(filters: TaskFilters) {
  const { user, profile, roles } = useAuth();
  const isManager = roles.includes("hq_admin") || profile?.is_hq === true;

  return useQuery({
    queryKey: ["unified_tasks", filters, user?.id],
    staleTime: 60_000,
    queryFn: async () => {
      let q = supabase.from("unified_tasks" as any).select("*").limit(500);

      // view
      const today = new Date();
      const startOfToday = new Date(today.getFullYear(), today.getMonth(), today.getDate()).toISOString();
      const endOfToday = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1).toISOString();
      const endOfWeek = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 7).toISOString();

      if (filters.view === "my") {
        q = q.eq("owner_user_id", user?.id ?? "").neq("status", "done");
      } else if (filters.view === "today") {
        q = q.gte("due_date", startOfToday).lt("due_date", endOfToday).neq("status", "done");
        if (!isManager) q = q.eq("owner_user_id", user?.id ?? "");
      } else if (filters.view === "week") {
        q = q.gte("due_date", startOfToday).lt("due_date", endOfWeek).neq("status", "done");
        if (!isManager) q = q.eq("owner_user_id", user?.id ?? "");
      } else if (filters.view === "overdue") {
        q = q.lt("due_date", startOfToday).neq("status", "done");
        if (!isManager) q = q.eq("owner_user_id", user?.id ?? "");
      } else if (filters.view === "completed") {
        q = q.eq("status", "done");
        if (!isManager) q = q.eq("owner_user_id", user?.id ?? "");
      } else if (filters.view === "team") {
        if (!isManager) q = q.eq("owner_user_id", user?.id ?? "");
        q = q.neq("status", "done");
      }

      if (filters.source && filters.source !== "all") q = q.eq("source", filters.source);
      if (filters.priority && filters.priority !== "all") q = q.eq("priority", filters.priority);
      if (filters.ownerId && filters.ownerId !== "all") q = q.eq("owner_user_id", filters.ownerId);
      if (filters.search) q = q.ilike("title", `%${filters.search}%`);

      if (filters.relatedType && filters.relatedType !== "all") q = q.eq("related_type", filters.relatedType);
      if (filters.taskType && filters.taskType !== "all") q = q.eq("task_type", filters.taskType);
      if (filters.status && filters.status !== "all") q = q.eq("status", filters.status);

      const { data, error } = await q.order("priority_score", { ascending: false }).order("due_date", { ascending: true, nullsFirst: false });
      if (error) throw error;
      return (data || []) as unknown as UnifiedTask[];
    },
    enabled: !!user,
  });
}


export function useTodaysFocus() {
  const { user, profile, roles } = useAuth();
  const isManager = roles.includes("hq_admin") || profile?.is_hq === true;
  return useQuery({
    queryKey: ["unified_tasks_focus", user?.id],
    staleTime: 60_000,
    enabled: !!user,
    queryFn: async () => {
      let q = supabase.from("unified_tasks" as any).select("priority,due_date,revenue_impact,status,task_type,owner_user_id").neq("status", "done").limit(2000);
      if (!isManager) q = q.eq("owner_user_id", user?.id ?? "");
      const { data, error } = await q;
      if (error) throw error;
      const rows = (data || []) as any[];
      // Open = all open scoped tasks; Critical = open critical;
      // Due today = open tasks whose date-only due_date is the LOCAL calendar today.
      const dueToday = rows.filter(r => isSameLocalDay(r.due_date));
      const critical = rows.filter(r => r.priority === "Critical").length;
      const revenue = rows.reduce((s, r) => s + (Number(r.revenue_impact) || 0), 0);
      const estMin = rows.reduce((s, r) => s + estimateMinutes(r.task_type), 0);
      return {
        total: rows.length,
        critical,
        dueToday: dueToday.length,
        revenue,
        estMinutes: estMin,
      };
    },
  });
}

function estimateMinutes(t: string) {
  switch (t) {
    case "call": return 15;
    case "email": return 8;
    case "meeting": return 45;
    case "proposal": return 60;
    case "renewal": return 20;
    case "review": return 20;
    case "escalation": return 25;
    default: return 15;
  }
}

export function useWorkload(userId?: string) {
  const { user } = useAuth();
  const targetId = userId || user?.id;
  return useQuery({
    queryKey: ["unified_tasks_workload", targetId],
    enabled: !!targetId,
    staleTime: 60_000,
    queryFn: async () => {
      const weekAgo = new Date(); weekAgo.setDate(weekAgo.getDate() - 7);
      const { data: completed } = await supabase
        .from("unified_tasks" as any)
        .select("completed_at,created_at,due_date,status")
        .eq("owner_user_id", targetId!)
        .eq("status", "done")
        .gte("completed_at", weekAgo.toISOString())
        .limit(500);
      const { data: open } = await supabase
        .from("unified_tasks" as any)
        .select("due_date,status")
        .eq("owner_user_id", targetId!)
        .neq("status", "done")
        .limit(500);

      const completedRows = (completed || []) as any[];
      const openRows = (open || []) as any[];
      const now = new Date();
      const overdue = openRows.filter(r => r.due_date && new Date(r.due_date) < now).length;

      const avgMs =
        completedRows.length === 0
          ? 0
          : completedRows.reduce((s, r) => {
              if (!r.completed_at || !r.created_at) return s;
              return s + (new Date(r.completed_at).getTime() - new Date(r.created_at).getTime());
            }, 0) / completedRows.length;

      return {
        completedThisWeek: completedRows.length,
        avgCompletionHours: avgMs / (1000 * 60 * 60),
        openCount: openRows.length,
        dueTodayCount: openRows.filter(r => isSameLocalDay(r.due_date)).length,
        overdueCount: overdue,
      };
    },
  });
}

export function useTeamWorkload() {
  const { profile, roles } = useAuth();
  const isManager = roles.includes("hq_admin") || profile?.is_hq === true;
  return useQuery({
    queryKey: ["unified_tasks_team"],
    enabled: isManager,
    staleTime: 60_000,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("unified_tasks" as any)
        .select("owner_user_id,owner_name,due_date,status,priority")
        .limit(5000);
      if (error) throw error;
      const rows = (data || []) as any[];
      const now = new Date();
      const map = new Map<string, { id: string; name: string; open: number; overdue: number; completed: number; critical: number }>();
      for (const r of rows) {
        if (!r.owner_user_id) continue;
        const entry = map.get(r.owner_user_id) || {
          id: r.owner_user_id, name: r.owner_name || "Unassigned",
          open: 0, overdue: 0, completed: 0, critical: 0,
        };
        if (r.status === "done") entry.completed++;
        else {
          entry.open++;
          if (r.due_date && new Date(r.due_date) < now) entry.overdue++;
          if (r.priority === "Critical") entry.critical++;
        }
        map.set(r.owner_user_id, entry);
      }
      return Array.from(map.values()).sort((a, b) => b.open - a.open);
    },
  });
}

/* ----- Mutations dispatched to underlying tables ----- */

const exactCount = { count: "exact" } as const;

async function confirmTaskWrite(write: PromiseLike<{ error: unknown; count: number | null }>) {
  const { error, count } = await write;
  if (error) throw error;
  if (count !== 1) throw new Error("No task change was confirmed. Refresh the list and try again.");
}

async function updatePartnerAction(taskId: string, patch: { status?: string; due_date?: string }) {
  const [, noteId, actionId] = taskId.split(":");
  const { data, error } = await supabase.from("partner_notes").select("action_items").eq("id", noteId).single();
  if (error) throw error;
  const items = data?.action_items;
  const matches = (item: unknown): item is { id: string } =>
    !!item && typeof item === "object" && "id" in item && item.id === actionId;
  if (!Array.isArray(items) || !items.some(matches)) {
    throw new Error("No task change was confirmed. The action item is no longer available.");
  }
  const next = items.map(item => matches(item) ? { ...item, ...patch } : item);
  await confirmTaskWrite(supabase.from("partner_notes").update({ action_items: next }, exactCount)
    .eq("id", noteId).contains("action_items", [{ id: actionId }]));
}

async function optimisticallyChangeTask(
  qc: QueryClient,
  id: string,
  update: (task: UnifiedTask) => UnifiedTask | null,
) {
  const filters = { queryKey: ["unified_tasks"] };
  await qc.cancelQueries(filters);
  const rollbacks = qc.getQueriesData<UnifiedTask[]>(filters).flatMap(([key, tasks]) => {
    const index = tasks?.findIndex(task => task.id === id) ?? -1;
    if (index < 0) return [];
    const previous = tasks[index];
    const query = qc.getQueryCache().find({ queryKey: key, exact: true });
    const updated = update(previous);
    const optimistic = qc.setQueryData<UnifiedTask[]>(key, updated
      ? tasks.map(task => task.id === id ? updated : task)
      : tasks.filter(task => task.id !== id));
    const optimisticRow = optimistic?.find(task => task.id === id);
    return [() => {
      // Ignore a replaced or cleared query, including on an identity change.
      if (!query || qc.getQueryCache().get(query.queryHash) !== query) return;
      qc.setQueryData<UnifiedTask[]>(key, current => {
        if (!current) return current;
        const row = current.find(task => task.id === id);
        // Keep a newer row or optimistic change from another action.
        if (row !== optimisticRow) return current;
        if (row) return current.map(task => task.id === id ? previous : task);
        const nextId = tasks[index + 1]?.id;
        const nextIndex = current.findIndex(task => task.id === nextId);
        const at = nextIndex >= 0 ? nextIndex : Math.min(index, current.length);
        return [...current.slice(0, at), previous, ...current.slice(at)];
      });
    }];
  });
  return { rollback: () => rollbacks.forEach(restore => restore()) };
}

function parseRawId(taskId: string) {
  // task ids are "<prefix>:<uuid>" or "partner_action:<noteId>:<actionId>"
  return taskId.split(":").slice(1).join(":");
}

export function useCompleteTask() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (task: UnifiedTask) => {
      const now = new Date().toISOString();
      if (task.source === "manual") {
        await confirmTaskWrite(supabase.from("manual_tasks").update({ status: "Done", completed_at: now }, exactCount).eq("id", parseRawId(task.id)));
      } else if (task.id.startsWith("lead:")) {
        await confirmTaskWrite(supabase.from("lead_tasks").update({ status: "Done", completed_at: now }, exactCount).eq("id", parseRawId(task.id)));
      } else if (task.id.startsWith("pipeline:")) {
        await confirmTaskWrite(supabase.from("deal_tasks").update({ status: "Done", is_completed: true, completed_at: now }, exactCount).eq("id", parseRawId(task.id)));
      } else if (task.id.startsWith("partner_action:")) {
        await updatePartnerAction(task.id, { status: "Done" });
      } else {
        throw new Error("This task is auto-generated from another module. Open the related record to act on it.");
      }
    },
    onMutate: task => optimisticallyChangeTask(qc, task.id, () => null),
    onError: (_error, _input, context) => context?.rollback(),
    onSettled: () => {
      qc.invalidateQueries({ queryKey: ["unified_tasks"] });
      qc.invalidateQueries({ queryKey: ["unified_tasks_focus"] });
      qc.invalidateQueries({ queryKey: ["unified_tasks_workload"] });
      qc.invalidateQueries({ queryKey: ["unified_tasks_team"] });
    },
  });
}

export function useUncompleteTask() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (task: UnifiedTask) => {
      if (task.source === "manual") {
        await confirmTaskWrite(supabase.from("manual_tasks").update({ status: "Pending", completed_at: null }, exactCount).eq("id", parseRawId(task.id)));
      } else if (task.id.startsWith("lead:")) {
        await confirmTaskWrite(supabase.from("lead_tasks").update({ status: "Pending", completed_at: null }, exactCount).eq("id", parseRawId(task.id)));
      } else if (task.id.startsWith("pipeline:")) {
        await confirmTaskWrite(supabase.from("deal_tasks").update({ status: "Pending", is_completed: false, completed_at: null }, exactCount).eq("id", parseRawId(task.id)));
      } else if (task.id.startsWith("partner_action:")) {
        await updatePartnerAction(task.id, { status: "Open" });
      } else {
        throw new Error("Cannot undo auto-generated task.");
      }
    },
    onSettled: () => {
      qc.invalidateQueries({ queryKey: ["unified_tasks"] });
      qc.invalidateQueries({ queryKey: ["unified_tasks_focus"] });
    },
  });
}

export function useRescheduleTask() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ task, due_date }: { task: UnifiedTask; due_date: string }) => {
      if (task.source === "manual") {
        await confirmTaskWrite(supabase.from("manual_tasks").update({ due_date }, exactCount).eq("id", parseRawId(task.id)));
      } else if (task.id.startsWith("lead:")) {
        await confirmTaskWrite(supabase.from("lead_tasks").update({ due_date }, exactCount).eq("id", parseRawId(task.id)));
      } else if (task.id.startsWith("pipeline:")) {
        await confirmTaskWrite(supabase.from("deal_tasks").update({ due_date }, exactCount).eq("id", parseRawId(task.id)));
      } else if (task.id.startsWith("partner_action:")) {
        await updatePartnerAction(task.id, { due_date });
      } else {
        throw new Error("Auto tasks cannot be rescheduled here.");
      }
    },
    onMutate: ({ task, due_date }) => optimisticallyChangeTask(qc, task.id, row => ({ ...row, due_date })),
    onError: (_error, _input, context) => context?.rollback(),
    onSettled: () => qc.invalidateQueries({ queryKey: ["unified_tasks"] }),
  });
}

export function useAssignTask() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ task, owner_user_id }: { task: UnifiedTask; owner_user_id: string }) => {
      if (task.source === "manual") {
        await confirmTaskWrite(supabase.from("manual_tasks").update({ owner_user_id }, exactCount).eq("id", parseRawId(task.id)));
      } else if (task.id.startsWith("lead:")) {
        await confirmTaskWrite(supabase.from("lead_tasks").update({ assigned_user_id: owner_user_id }, exactCount).eq("id", parseRawId(task.id)));
      } else if (task.id.startsWith("pipeline:")) {
        await confirmTaskWrite(supabase.from("deal_tasks").update({ assigned_user_id: owner_user_id }, exactCount).eq("id", parseRawId(task.id)));
      } else {
        throw new Error("This task type can't be reassigned from here.");
      }
    },
    onMutate: ({ task, owner_user_id }) => optimisticallyChangeTask(qc, task.id, row => ({ ...row, owner_user_id })),
    onError: (_error, _input, context) => context?.rollback(),
    onSettled: () => qc.invalidateQueries({ queryKey: ["unified_tasks"] }),
  });
}

/**
 * Quick inline status change.
 * Only manual tasks fully support arbitrary statuses (Open / In Progress / Waiting / Completed).
 * Lead and pipeline tasks accept Open / In Progress / Completed via their legacy `status` column.
 * Auto-generated tasks (partner action items, renewal/stalled signals) cannot change status here.
 */
export function useUpdateTaskStatus() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ task, status }: { task: UnifiedTask; status: ManualTaskStatus }) => {
      const now = new Date().toISOString();
      const completedAt = status === "Completed" ? now : null;

      if (task.source === "manual") {
        await confirmTaskWrite(supabase.from("manual_tasks").update({ task_status: status as any, completed_at: completedAt } as any, exactCount).eq("id", parseRawId(task.id)));
        return;
      }
      // Map to legacy values supported by lead_tasks / deal_tasks
      const legacy =
        status === "Completed" ? "Done" :
        status === "In Progress" ? "In Progress" :
        "Pending";
      if (task.id.startsWith("lead:")) {
        await confirmTaskWrite(supabase.from("lead_tasks").update({ status: legacy, completed_at: completedAt }, exactCount).eq("id", parseRawId(task.id)));
        return;
      }
      if (task.id.startsWith("pipeline:") && !task.id.startsWith("pipeline:deal_stalled")) {
        await confirmTaskWrite(supabase.from("deal_tasks").update({ status: legacy, is_completed: status === "Completed", completed_at: completedAt }, exactCount).eq("id", parseRawId(task.id)));
        return;
      }
      throw new Error("This task is auto-generated and cannot change status here.");
    },
    onMutate: ({ task, status }) => {
      const mapped: TaskStatus =
        status === "Completed" ? "done" :
        status === "In Progress" ? "in_progress" :
        status === "Waiting" ? "waiting" : "open";
      return optimisticallyChangeTask(qc, task.id, row => ({ ...row, status: mapped }));
    },
    onError: (_error, _input, context) => context?.rollback(),
    onSettled: () => {
      qc.invalidateQueries({ queryKey: ["unified_tasks"] });
      qc.invalidateQueries({ queryKey: ["unified_tasks_focus"] });
    },
  });
}


export const TASK_RELATED_TYPES = [
  "client",
  "deal",
  "renewal",
  "lead",
  "partner",
  "general",
] as const;
export type TaskRelatedType = (typeof TASK_RELATED_TYPES)[number];

export const TASK_TYPES = [
  "call",
  "email",
  "meeting",
  "proposal",
  "renewal",
  "follow_up",
  "internal",
  "other",
] as const;
export type ManualTaskType = (typeof TASK_TYPES)[number];

export const TASK_STATUSES = ["Open", "In Progress", "Waiting", "Completed"] as const;
export type ManualTaskStatus = (typeof TASK_STATUSES)[number];

const RELATED_ROUTE: Record<TaskRelatedType, (id: string) => string | null> = {
  client: (id) => `/clients/${id}`,
  deal: (id) => `/deals/${id}`,
  renewal: (id) => `/renewals?focus=${id}`,
  lead: (id) => `/incoming-leads/${id}`,
  partner: (id) => `/partners/${id}`,
  general: () => null,
};

export type CreateManualTaskInput = {
  title: string;
  description?: string;
  due_date?: string | null;
  priority?: string;
  owner_user_id?: string | null;
  task_type?: ManualTaskType | string;
  task_status?: ManualTaskStatus;
  related_type?: TaskRelatedType;
  related_entity_id?: string | null;
  related_company?: string | null;
  related_route?: string | null;
  // legacy alias — still accepted for backwards compatibility
  related_source?: string | null;
};

export function useCreateManualTask() {
  const qc = useQueryClient();
  const { user } = useAuth();
  return useMutation({
    mutationFn: async (input: CreateManualTaskInput) => {
      const related_type: TaskRelatedType = (input.related_type ?? "general") as TaskRelatedType;
      const related_route =
        input.related_route ??
        (input.related_entity_id ? RELATED_ROUTE[related_type]?.(input.related_entity_id) ?? null : null);

      const payload: Record<string, any> = {
        title: input.title,
        description: input.description,
        due_date: input.due_date ?? null,
        priority: input.priority ?? "Medium",
        task_type: input.task_type ?? "other",
        task_status: input.task_status ?? "Open",
        related_type,
        related_entity_id: input.related_entity_id ?? null,
        related_company: input.related_company ?? null,
        related_source: input.related_source ?? related_type,
        related_route,
        owner_user_id: input.owner_user_id ?? user?.id ?? null,
        created_by: user?.id ?? null,
      };

      const { data, error } = await supabase
        .from("manual_tasks")
        .insert(payload as any)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["unified_tasks"] }),
  });
}

export function useUpdateManualTask() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (
      input: { id: string } & Partial<Omit<CreateManualTaskInput, "title"> & { title: string }>,
    ) => {
      const { id, ...rest } = input;
      const patch: Record<string, any> = { ...rest };
      if (rest.related_type && rest.related_entity_id && !rest.related_route) {
        patch.related_route = RELATED_ROUTE[rest.related_type as TaskRelatedType]?.(rest.related_entity_id) ?? null;
      }
      const { data, error } = await supabase
        .from("manual_tasks")
        .update(patch as any)
        .eq("id", id)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["unified_tasks"] }),
  });
}

export function useDeleteManualTask() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      await confirmTaskWrite(supabase.from("manual_tasks").delete(exactCount).eq("id", id));
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["unified_tasks"] }),
  });
}
