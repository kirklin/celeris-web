<script setup lang="ts">
import type { MenuItem } from "@celeris/core/menu";
import type { DropdownOption } from "naive-ui";
import { findMenuPath, flattenMenu } from "@celeris/core/menu";
import { renderIcon } from "@celeris/vue";
import { useAccessStore } from "~/stores/access";
import { useSettingStore } from "~/stores/setting";

const { t } = useI18n();
const route = useRoute();
const router = useRouter();
const accessStore = useAccessStore();
const { projectSetting } = useSettingStore();

const items = computed(() => {
  if (route.meta.shouldHideBreadcrumb) {
    return [];
  }
  const path = findMenuPath(accessStore.menus, route.meta.currentActiveMenu ?? route.path)
    .map(({ title, icon, children }) => ({ title, icon, options: children?.map(createOption) }));
  // Pages outside of the menu, such as the profile, still say where the user is
  // 不在菜单中的页面（例如个人资料）也会显示当前位置
  const { title, icon } = route.meta;
  return path.at(-1)?.title === title || !title ? path : [...path, { title, icon, options: undefined }];
});

function createOption(menu: MenuItem): DropdownOption {
  const { title, icon } = menu;
  // A group has no page of its own, so it leads to its first one
  // 分组本身没有页面，因此跳转到其中的第一个页面
  return { key: flattenMenu([menu])[0].path, label: t(title), icon: renderIcon(icon) };
}
</script>

<template>
  <nav :aria-label="t('layout.breadcrumb')">
    <ol class="flex items-center">
      <!-- A phone has room for the current page only. 手机上只显示当前页面 -->
      <li v-for="({ title, icon, options }, index) in items" :key="title" class="flex min-w-0 shrink-0 items-center last:shrink not-last:max-md:hidden">
        <span v-if="index > 0" class="text-subtle-foreground max-md:hidden" aria-hidden="true">/</span>
        <NDropdown v-if="options" :options="options" trigger="hover" @select="(path: string) => router.push(path)">
          <button type="button" class="flex h-7 items-center gap-1.5 rounded-md px-2 text-muted-foreground transition-colors hover:bg-hover hover:text-foreground">
            <CAIcon v-if="projectSetting.shouldShowBreadcrumbIcon && icon" :icon="icon" class="text-base!" />
            {{ t(title) }}
          </button>
        </NDropdown>
        <span v-else class="flex h-7 min-w-0 items-center gap-1.5 px-2" aria-current="page">
          <CAIcon v-if="projectSetting.shouldShowBreadcrumbIcon && icon" :icon="icon" class="text-base! text-muted-foreground" />
          <span class="truncate">{{ t(title) }}</span>
        </span>
      </li>
    </ol>
  </nav>
</template>
