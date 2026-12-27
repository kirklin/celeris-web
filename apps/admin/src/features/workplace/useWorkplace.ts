import type { Task, WorkplaceOverview } from "@celeris/api/model";
import { useQuery, useQueryClient } from "@tanstack/vue-query";
import { api } from "~/shared/api";
import { createLocalId } from "~/shared/createLocalId";

/**
 * The tasks, events and announcements of the current user
 * 当前用户的待办、日程和公告
 */
export function useWorkplace() {
  const queryClient = useQueryClient();
  const query = api.queries.workplace();
  // The demo server stores nothing, so what was changed here is kept for this visit
  // 演示服务器不保存任何内容，因此本地的修改在本次访问中一直保留
  const { data } = useQuery({ ...query, staleTime: Number.POSITIVE_INFINITY, gcTime: Number.POSITIVE_INFINITY });

  const tasks = computed(() => data.value?.tasks.toSorted((a, b) => Number(a.isDone) - Number(b.isDone) || a.dueDate.localeCompare(b.dueDate)) ?? []);
  const events = computed(() => data.value?.events ?? []);
  const announcements = computed(() => data.value?.announcements ?? []);

  function update(changes: (current: WorkplaceOverview) => Partial<WorkplaceOverview>): void {
    queryClient.setQueryData<WorkplaceOverview>(query.queryKey, current => current && { ...current, ...changes(current) });
  }

  function toggleTask(id: string): void {
    update(({ tasks }) => ({ tasks: tasks.map(task => task.id === id ? { ...task, isDone: !task.isDone } : task) }));
  }

  function addTask(task: Pick<Task, "title" | "dueDate">): void {
    update(({ tasks }) => ({ tasks: [...tasks, { ...task, id: createLocalId(), isDone: false }] }));
  }

  function readAnnouncement(id: string): void {
    update(({ announcements }) => ({ announcements: announcements.map(item => item.id === id ? { ...item, isRead: true } : item) }));
  }

  return { tasks, events, announcements, toggleTask, addTask, readAnnouncement };
}
