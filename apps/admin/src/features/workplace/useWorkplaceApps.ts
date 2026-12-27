import { useAccessStore } from "~/stores/access";
import { workplaceApps } from "./apps";

/**
 * The apps whose page the user may open
 * 用户有权访问其页面的应用
 */
export function useWorkplaceApps() {
  const router = useRouter();
  const { pages } = storeToRefs(useAccessStore());

  // The routes follow the pages of the access store, so they are looked up again whenever these change
  // 路由随权限 store 中的页面变化，因此页面变化时需要重新查找
  return computed(() => pages.value && workplaceApps.filter(({ to }) => router.hasRoute(to.name)));
}
