<script lang="ts" setup>
import { RouterTransitionConstants } from "@celeris/constants";
import { NTag } from "naive-ui";
import { useI18n } from "vue-i18n";
import { useTabs } from "~/composables/useTabs";
import { listenToRouteChange } from "~/router/mitt/routeChange";

defineOptions({
  name: "LayoutTabs",
});

const router = useRouter();

const { addTab, pinnedTab, unpinTab, closeTab, getLimitTabsList, getPinnedTabsList, getCurrentTab } = useTabs();

function go(fullPath: string) {
  router.push(fullPath);
  return true;
}
const { t, te } = useI18n();
function localize(key) {
  return te(key) ? t(key) : key;
}
listenToRouteChange((route) => {
  addTab(route);
});
</script>

<template>
  <div class="flex layout-tags items-center overflow-x-auto">
    <TransitionGroup :name="RouterTransitionConstants.FADE" tag="div" class="latest-list flex shrink-0 items-center gap-4">
      <NTag
        v-for="tab of getLimitTabsList()"
        :key="tab.fullPath"
        round
        :bordered="false"
        closable
        @close="closeTab(tab)"
      >
        <span class="router-name" :class="{ 'current-tab': getCurrentTab()?.fullPath === tab.fullPath }" @click="go(tab.fullPath)">
          {{ localize(tab.title) }}
        </span>
        <template #icon>
          <div class="rounded-full hover:color-primary-color hover:bg-[var(--action-color)] cursor-pointer transition" :title="t('layouts.header.pinTab')" @click="pinnedTab(tab)">
            <CAIcon :size="14" icon="tabler:pinned" />
          </div>
        </template>
      </NTag>
    </TransitionGroup>

    <div v-if="getLimitTabsList().length && getPinnedTabsList().length" class="divider-point h-1 w-1 shrink-0 rounded-full opacity-90 bg-primary mx-2" />
    <TransitionGroup :name="RouterTransitionConstants.FADE" tag="div" class="pinned-list flex shrink-0 items-center gap-2">
      <NTag
        v-for="tab of getPinnedTabsList()"
        :key="tab.fullPath"
        round
        :bordered="false"
        closable
        @close="unpinTab(tab)"
      >
        <div class="router-name" :class="{ 'current-tab': getCurrentTab()?.fullPath === tab.fullPath }" @click="go(tab.fullPath)">
          {{ localize(tab.title) }}
        </div>
      </NTag>
    </TransitionGroup>
    <!--    <div class="bar absolute bottom-[-0.5rem] bg-action-color rounded-2xl left-0 w-full h-1" /> -->
  </div>
</template>

<style scoped>
.layout-tags {
  scrollbar-width: none;
}
.layout-tags :deep(.ca-tag) {
  background-color: transparent;
}

.pinned-list :deep(.ca-tag) {
  background-color: var(--action-color);
}

.layout-tags :deep(.ca-tag).ca-tag--round {
  padding: 0.5rem;
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 400ms;
}
.layout-tags :deep(.ca-tag) .ca-tag__icon {
  margin: 0 !important;
}
.layout-tags :deep(.ca-tag) .ca-tag__close {
  overflow: hidden;
  width: 0;
  margin-left: 0;
  margin-right: 0;
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 400ms;
}
.layout-tags :deep(.ca-tag):hover {
  background-color: var(--action-color);
}
.layout-tags :deep(.ca-tag):hover.ca-tag--round {
  padding: 0 calc(var(--n-height) / 3) 0 calc(var(--n-height) / 3);
}
.layout-tags :deep(.ca-tag):hover .ca-tag__close {
  margin-left: 0.25rem;
  overflow: unset;
  width: 1rem;
}
.layout-tags :deep(.ca-tag) .ca-base-icon {
  transform: unset;
}

.layout-tags .router-name {
  cursor: pointer;
  margin-left: 0.25rem;
  margin-right: 0.25rem;
}
.layout-tags .current-tab {
  text-decoration: underline;
  text-decoration-thickness: 0.1rem;
  text-decoration-color: var(--primary-color);
}
</style>
