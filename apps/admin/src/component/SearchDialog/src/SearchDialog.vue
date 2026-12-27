<script lang="ts" setup>
import type { Menu } from "@celeris/types";
import type { SearchGroupItem, SearchGroups } from "~/component/SearchDialog/src/types";
import { isMacOS } from "@celeris/utils";
import Highlighter from "headless-highlighter";
import { useSearchDialog } from "~/composables/useSearchDialog";
import { getMenus } from "~/router/menus";
import { usePermissionStore } from "~/store/modules/permission";

const SearchIcon = "tabler:search";
const ArrowEnterIcon = "fluent:arrow-enter-left-24-regular";
const ArrowSortIcon = "fluent:arrow-sort-24-regular";
const FullScreenIcon = "tabler:maximize";
const CloseIcon = "tabler:x";
const { toggle: toggleFullScreen } = useFullscreen();

const router = useRouter();
const permissionStore = usePermissionStore();
const { t, te } = useI18n();
const isDialogVisible = ref(false);
const search = ref("");
const activeItem = ref<null | string | number>(null);

function i18nRender(key: string) {
  return te(key) ? t(key) : key;
}

// Only the pages themselves can be opened, their parents are shown as a prefix
// 只列出可以打开的页面，上级菜单作为前缀显示
function createPageItems(menus: Menu[], parents: string[] = []): SearchGroupItem[] {
  return menus.flatMap((item) => {
    const titles = [...parents, i18nRender(item.name)];
    if (item.children?.length) {
      return createPageItems(item.children, titles);
    }
    return {
      iconName: item.icon ?? item.meta?.icon,
      iconImage: null,
      key: item.path,
      title: titles.join(" / "),
      label: t("searchDialog.shortcut"),
      action() {
        router.push({ path: item.path });
      },
    };
  });
}

// Computed, so that it follows the language and the menus of the current role
// 使用计算属性，跟随当前语言和角色菜单变化
const pageItems = computed(() => {
  // The router is not reactive, the store tells when its routes were rebuilt
  // 路由本身不是响应式的，由 store 告知路由何时重新生成
  void permissionStore.getLastMenuBuildTime;
  return createPageItems(getMenus());
});
const searchGroups = computed<SearchGroups>(() => [
  {
    name: t("searchDialog.applications"),
    items: pageItems.value,
  },
  {
    name: t("searchDialog.chatBot"),
    items: [
      {
        iconName: null,
        iconImage: "https://avatars.githubusercontent.com/u/17453452",
        key: "assistant",
        title: t("searchDialog.assistant.title"),
        label: t("searchDialog.assistant.description"),
        action() {
          router.push({ path: "/chat" });
        },
      },
    ],
  },
  {
    name: t("searchDialog.actions"),
    items: [
      {
        iconName: FullScreenIcon,
        iconImage: null,
        key: "fullscreen",
        title: t("layouts.header.toggleFullScreen"),
        label: t("searchDialog.action"),
        action() {
          toggleFullScreen();
        },
      },
    ],
  },
]);

const keywords = computed<string[]>(() => {
  return search.value.split(/\s+/).filter(Boolean);
});

const filteredGroups = computed<SearchGroups>(() => {
  if (keywords.value.length === 0) {
    return searchGroups.value;
  }

  const newGroups: SearchGroups = searchGroups.value.map((group) => {
    const items = group.items.filter((item) => {
      const titleMatch = keywords.value.some(k => item.title.toLowerCase().includes(k.toLowerCase()));
      const tagsMatch = item.tags && keywords.value.some(k => item.tags?.toLowerCase().includes(k.toLowerCase()));
      return titleMatch || tagsMatch;
    });

    return items.length ? { ...group, items } : null;
  }).filter(Boolean) as SearchGroups;

  return newGroups;
});

const filteredFlattenItems = computed<SearchGroupItem[]>(() => {
  return filteredGroups.value.flatMap(group => group.items);
});

// The first result is always preselected, so Enter works right away
// 始终预选第一个结果，按回车即可打开
watch(filteredFlattenItems, (items) => {
  if (!items.some(item => item.key === activeItem.value)) {
    activeItem.value = items[0]?.key ?? null;
  }
}, { immediate: true });

function openDialog() {
  search.value = "";
  activeItem.value = filteredFlattenItems.value[0]?.key ?? null;
  isDialogVisible.value = true;
}

function closeDialog() {
  isDialogVisible.value = false;
}

function executeAction(action: () => void) {
  closeDialog();
  action();
}

function moveActiveItem(increment: 1 | -1) {
  const items = filteredFlattenItems.value;
  if (!items.length) {
    return;
  }
  const currentIndex = items.findIndex(item => item.key === activeItem.value);
  activeItem.value = items[(currentIndex + increment + items.length) % items.length].key;
  nextTick(() => {
    document.getElementById(String(activeItem.value))?.scrollIntoView({ block: "nearest" });
  });
}

function performAction(event: KeyboardEvent) {
  // Enter also confirms a candidate of an input method
  // 输入法选词时也会触发回车
  if (event.isComposing) {
    return;
  }
  const item = filteredFlattenItems.value.find(item => item.key === activeItem.value);
  if (item) {
    executeAction(item.action);
  }
}

useSearchDialog().trigger(openDialog);
useEventListener(document, "keydown", (event) => {
  const isCommandPressed = isMacOS() ? event.metaKey : event.ctrlKey;
  if (isCommandPressed && event.key.toLowerCase() === "k") {
    event.preventDefault();
    openDialog();
  }
});
</script>

<template>
  <NModal v-model:show="isDialogVisible" class="search-dialog">
    <NCard
      class="w-[650px] max-w-[calc(100vw-1rem)]"
      content-style="padding: 0;"
      :bordered="false"
      size="huge"
      role="dialog"
      aria-modal="true"
    >
      <div class="search-dialog-action-bar rounded-2xl" @keydown.up.prevent="moveActiveItem(-1)" @keydown.down.prevent="moveActiveItem(1)" @keydown.enter.prevent="performAction">
        <div class="search-input flex items-center gap-5 px-5 h-12">
          <CAIcon :name="SearchIcon" :size="16" />
          <input v-model="search" :placeholder="t('searchDialog.searchPlaceholder')" class="grow bg-transparent outline-none border-none">
          <NText code>
            ESC
          </NText>
          <CAIcon :name="CloseIcon" :size="20" class="cursor-pointer" @click="closeDialog()" />
        </div>
        <NDivider />
        <NScrollbar style="height: min(400px, 60vh)">
          <div class="content-wrap">
            <div v-for="group of filteredGroups" :key="group.name" class="group">
              <div class="group-title">
                {{ group.name }}
              </div>
              <NEl class="group-list">
                <div
                  v-for="item of group.items"
                  :id="item.key.toString()"
                  :key="item.key"
                  class="item flex items-center my-2"
                  :class="{ active: item.key === activeItem }"
                  @click="executeAction(item.action)"
                >
                  <NEl class="icon">
                    <NAvatar v-if="item.iconImage" round :size="28" :src="item.iconImage" />
                    <CAIcon v-if="item.iconName" :name="item.iconName" :size="18" />
                  </NEl>
                  <div class="title grow">
                    <Highlighter
                      highlight-class-name="highlight"
                      :search-words="keywords"
                      :auto-escape="true"
                      :text-to-highlight="item.title"
                    />
                  </div>
                  <div class="label">
                    {{ item.label }}
                  </div>
                </div>
              </NEl>
            </div>
            <div v-if="!filteredGroups.length" class="group-empty">
              {{ t('searchDialog.noResultsFound', { search }) }}
            </div>
          </div>
        </NScrollbar>
        <NDivider />
        <NEl class="flex items-center justify-center space-x-4 py-2 text-xs">
          <div class="flex items-center space-x-1">
            <NEl class="w-4 h-4 bg-[var(--code-color)] rounded flex-center">
              <CAIcon :name="ArrowEnterIcon" :size="12" />
            </NEl>
            <span class="opacity-70">{{ t('searchDialog.toSelectTooltip') }}</span>
          </div>
          <div class="flex items-center space-x-1">
            <NEl class="w-4 h-4 bg-[var(--code-color)] rounded flex-center">
              <CAIcon :name="ArrowSortIcon" :size="12" />
            </NEl>
            <span class="opacity-70">{{ t('searchDialog.toNavigateTooltip') }}</span>
          </div>
        </NEl>
      </div>
    </NCard>
  </NModal>
</template>

<style scoped>
.search-dialog .search-dialog-action-bar .search-input .ca-text--code {
  white-space: nowrap;
}
.search-dialog .search-dialog-action-bar .ca-divider {
  margin-top: 0;
  margin-bottom: 0;
}
.search-dialog .search-dialog-action-bar .content-wrap {
  padding-bottom: 30px;
}
.search-dialog .search-dialog-action-bar .content-wrap .group-empty {
  text-align: center;
  padding: 30px 0 40px 0;
}
.search-dialog .search-dialog-action-bar .content-wrap .group {
  padding: 0 10px;
}
.search-dialog .search-dialog-action-bar .content-wrap .group .group-title {
  opacity: 0.6;
  margin-bottom: 5px;
  padding: 20px 10px 5px;
}
.search-dialog .search-dialog-action-bar .content-wrap .group .group-list .item {
  padding: 7px 10px;
  gap: 10px;
  cursor: pointer;
  border-radius: 10px;
  width: 100%;
  text-align: left;
}
.search-dialog .search-dialog-action-bar .content-wrap .group .group-list .item .icon {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background-color: var(--code-color);
  display: flex;
  justify-content: center;
  align-items: center;
}
.search-dialog .search-dialog-action-bar .content-wrap .group .group-list .item .title {
  font-weight: bold;
}
.search-dialog .search-dialog-action-bar .content-wrap .group .group-list .item .label {
  opacity: 0.8;
  font-size: 0.9em;
  flex-shrink: 0;
}
.search-dialog .search-dialog-action-bar .content-wrap .group .group-list .item.active {
  background-color: var(--hover-color);
}
.search-dialog .search-dialog-action-bar .content-wrap .group .group-list .item:hover {
  box-shadow: 0 0 0 1px var(--primary-color-hover) inset;
}
</style>
