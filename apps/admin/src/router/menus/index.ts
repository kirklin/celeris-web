import type { Menu, MenuModule } from "@celeris/types";
import type { RouteRecordNormalized } from "vue-router";
import {
  createPathMatcher,
  filterTree,
  getAllParentPaths,
  getFirstMatchingParent,
  isHttpUrl,
  loadMenusFromModules,
  transformMenuModule,
} from "@celeris/utils";
import { router } from "~/router";
import { usePermissionStore } from "~/store/modules/permission";

const { isBackendPermissionMode, isRolePermissionMode, isRouteMappingPermissionMode } = useAppPermission();

// Load all menu modules and transform them into menus
const menuModuleList: MenuModule[] = loadMenusFromModules(import.meta.glob<{ default: any }>("./modules/**/*.ts", { eager: true }));
const staticMenus: Menu[] = menuModuleList.map(transformMenuModule);

// Menus come from the store or from the modules, so they are copied before anything is changed.
// Changing them in place would lose items for good and trigger every other component that reads them.
// 菜单来自 store 或静态模块，修改前先复制。直接修改会永久丢失菜单项，并触发其他使用菜单的组件。
function copyVisibleMenus(menus: Menu[]): Menu[] {
  return menus
    .filter(menu => !menu.meta?.shouldHideInMenu && !menu.shouldHideMenu)
    .map(menu => ({ ...menu, children: menu.children && copyVisibleMenus(menu.children) }));
}

// Filter menus based on the current permission mode
function filterMenusByPermissionMode(menus: Menu[]): Menu[] {
  const permissionStore = usePermissionStore();

  if (toValue(isBackendPermissionMode)) {
    return copyVisibleMenus(permissionStore.getBackendMenuList);
  } else if (toValue(isRouteMappingPermissionMode)) {
    return copyVisibleMenus(permissionStore.getFrontendMenuList);
  } else {
    return copyVisibleMenus(menus);
  }
}

// Get all menus, filtered by permission mode and role
export function getMenus(): Menu[] {
  const menus = filterMenusByPermissionMode(staticMenus);
  if (toValue(isRolePermissionMode)) {
    const routes = router.getRoutes();
    return filterTree(menus, basicFilter(routes));
  }
  return menus;
}

// Get the path of the closest parent menu
export function getCurrentParentPath(currentPath: string) {
  const menus = getMenus();
  const allParentPaths = getAllParentPaths<Menu>(menus, currentPath);
  return allParentPaths?.[0];
}

export function getCurrentParent(currentPath: string) {
  const menus = getMenus();
  return getFirstMatchingParent<Menu>(menus, currentPath);
}

// Get a list of top-level menus
export function getShallowMenus(): Menu[] {
  const menus = filterMenusByPermissionMode(staticMenus);
  const shallowMenus = menus.map(menu => ({ ...menu, children: undefined }));
  if (toValue(isRolePermissionMode)) {
    const routes = router.getRoutes();
    return shallowMenus.filter(basicFilter(routes));
  }
  return shallowMenus;
}

// Get a list of child menus for a given parent path
export function getChildrenMenus(parentPath: string) {
  const menus = getMenus();
  const parent = menus.find(menu => menu.path === parentPath);
  if (!parent || !parent.children || !!parent?.meta?.shouldHideSubMenuInMenu) {
    return [] as Menu[];
  }
  if (toValue(isRolePermissionMode)) {
    const routes = router.getRoutes();
    return filterTree(parent.children, basicFilter(routes));
  }
  return parent.children;
}

// Basic filter function to match menus with routes
function basicFilter(routes: RouteRecordNormalized[]) {
  return (menu: Menu) => {
    const route = routes.find((route) => {
      if (isHttpUrl(menu.path)) {
        return true;
      }
      if (route.meta?.shouldCarryQueryParams) {
        return createPathMatcher(route.path).test(menu.path);
      }
      if (route.meta?.shouldIgnoreAuth) {
        return true;
      }
      return route.path === menu.path || createPathMatcher(route.path).test(menu.path);
    });
    if (!route) {
      return false;
    }
    menu.icon = (menu.icon || route.meta.icon) as string;
    menu.meta = route.meta;
    return true;
  };
}
