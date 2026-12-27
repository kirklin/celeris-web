import { workplaceApps } from "./apps";
import { useAvailable } from "./useAvailable";

const DEFAULT_FAVORITES = ["message", "approval", "members", "leave", "expense", "dashboard"];

/**
 * The apps kept at the top, remembered in this browser
 * 固定在顶部的应用，保存在当前浏览器中
 */
export function useFavoriteApps() {
  const apps = useAvailable(workplaceApps);
  const favoriteIds = useLocalStorage<string[]>("celeris-workplace-favorites", DEFAULT_FAVORITES);

  // In the order they were added
  // 按添加的顺序排列
  const favorites = computed(() => favoriteIds.value.flatMap(id => apps.value.find(app => app.id === id) ?? []));

  function isFavorite(id: string): boolean {
    return favoriteIds.value.includes(id);
  }

  function toggleFavorite(id: string): void {
    favoriteIds.value = isFavorite(id) ? favoriteIds.value.filter(favorite => favorite !== id) : [...favoriteIds.value, id];
  }

  return { favorites, isFavorite, toggleFavorite };
}
