import type { QueryFunctionContext } from "@tanstack/vue-query";
import { useQuery, useQueryClient } from "@tanstack/vue-query";
import { useUserStore } from "~/stores/user";

interface SharedQuery<T> {
  queryKey: string[];
  queryFn: (context: Pick<QueryFunctionContext, "signal">) => Promise<T>;
}

/**
 * Server data several features work with, held by a store. It is fetched once and then kept up to date by the
 * changes made here. The server of the demo stores nothing, so asking it again would undo them.
 * 由 store 持有、供多个功能共用的服务端数据。只请求一次，之后随本地的修改保持最新。
 * 演示服务器不保存任何内容，重新请求会丢失这些修改。
 */
export function useSharedQuery<T>({ queryKey, queryFn }: SharedQuery<T>) {
  const userStore = useUserStore();
  const queryClient = useQueryClient();
  const { data, isPending } = useQuery({
    queryKey,
    queryFn,
    enabled: () => Boolean(userStore.token),
    staleTime: Number.POSITIVE_INFINITY,
  });

  /**
   * Change the data everywhere it is shown
   * 修改数据，所有展示的位置都会更新
   */
  function update(change: (current: T) => T): void {
    queryClient.setQueryData<T>(queryKey, current => current && change(current));
  }

  return { data, isPending, update };
}
