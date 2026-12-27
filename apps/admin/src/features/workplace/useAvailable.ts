import { useAccessStore } from "~/stores/access";

/**
 * Those that lead to a page the user may open
 * 筛选出用户有权访问其页面的项目
 */
export function useAvailable<Item extends { to: { name: string } }>(items: Item[]) {
  const router = useRouter();
  const { pages } = storeToRefs(useAccessStore());

  // The routes follow the pages of the access store, so they are looked up again whenever these change
  // 路由随权限 store 中的页面变化，因此页面变化时需要重新查找
  return computed(() => pages.value && items.filter(({ to }) => router.hasRoute(to.name)));
}
