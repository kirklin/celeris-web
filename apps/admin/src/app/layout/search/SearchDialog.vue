<script setup lang="ts">
import type { SearchItem } from "./useSearchGroups";
import { isMacOS } from "@celeris/core/utils";
import Highlighter from "headless-highlighter";
import { useSearchDialog } from "./useSearchDialog";
import { useSearchGroups } from "./useSearchGroups";

const { t } = useI18n();
const { isOpen, open, close } = useSearchDialog();

const search = ref("");
const keywords = computed(() => search.value.split(/\s+/).filter(Boolean));
const { groups } = useSearchGroups(keywords);
const items = computed(() => groups.value.flatMap(group => group.items));

const listRef = useTemplateRef("list");
const activeKey = ref<string>();

// The first result is always preselected, so Enter works right away
// 始终预选第一个结果，按回车即可打开
watch(items, (list) => {
  if (!list.some(({ key }) => key === activeKey.value)) {
    activeKey.value = list[0]?.key;
  }
}, { immediate: true });

watch(isOpen, (isNowOpen) => {
  if (isNowOpen) {
    search.value = "";
    activeKey.value = items.value[0]?.key;
  }
});

function select(item: SearchItem) {
  close();
  item.onSelect();
}

async function moveActiveItem(step: 1 | -1) {
  const list = items.value;
  if (!list.length) {
    return;
  }
  const index = list.findIndex(({ key }) => key === activeKey.value);
  activeKey.value = list[(index + step + list.length) % list.length].key;
  await nextTick();
  listRef.value?.querySelector("[aria-selected=true]")?.scrollIntoView({ block: "nearest" });
}

function selectActiveItem(event: KeyboardEvent) {
  const item = items.value.find(({ key }) => key === activeKey.value);
  // Enter also confirms a candidate of an input method
  // 输入法选词时也会触发回车
  if (item && !event.isComposing) {
    event.preventDefault();
    select(item);
  }
}

useEventListener(document, "keydown", (event) => {
  const isCommandPressed = isMacOS() ? event.metaKey : event.ctrlKey;
  if (isCommandPressed && event.key.toLowerCase() === "k") {
    event.preventDefault();
    isOpen.value ? close() : open();
  }
});
</script>

<template>
  <NModal v-model:show="isOpen" transform-origin="center" :aria-label="t('search.title')">
    <div class="mx-auto mt-[12vh] mb-auto w-[min(40rem,calc(100vw-1rem))] overflow-hidden rounded-xl border border-border bg-popover shadow-2xl">
      <div
        class="flex h-12 items-center gap-3 border-b border-border px-4"
        @keydown.up.prevent="moveActiveItem(-1)"
        @keydown.down.prevent="moveActiveItem(1)"
        @keydown.enter="selectActiveItem"
      >
        <CAIcon icon="icon-[tabler--search]" class="text-muted-foreground" />
        <input
          v-model="search"
          :placeholder="t('search.placeholder')"
          class="min-w-0 flex-1 bg-transparent text-lg outline-none placeholder:text-subtle-foreground"
          role="combobox"
          aria-expanded="true"
          aria-controls="search-results"
          autofocus
        >
        <CAIconButton :label="t('common.close')" icon="icon-[tabler--x]" class="-mr-2" @click="close" />
      </div>

      <div id="search-results" ref="list" class="max-h-[min(26rem,60vh)] overflow-y-auto p-2" role="listbox">
        <NEmpty v-if="!items.length" :description="t('search.noResults')" class="py-12" />
        <div v-for="group of groups" :key="group.title" role="group" :aria-label="group.title" class="not-first:mt-2">
          <div class="px-3 py-1.5 text-xs text-muted-foreground">
            {{ group.title }}
          </div>
          <button
            v-for="item of group.items"
            :key="item.key"
            type="button"
            tabindex="-1"
            role="option"
            :aria-selected="item.key === activeKey"
            class="flex h-10 w-full items-center gap-3 rounded-lg px-3 text-left"
            :class="{ 'bg-hover': item.key === activeKey }"
            @pointermove="activeKey = item.key"
            @click="select(item)"
          >
            <CAIcon :icon="item.icon" class="text-muted-foreground" />
            <Highlighter
              :search-words="keywords"
              :auto-escape="true"
              :text-to-highlight="item.title"
              highlight-class-name="bg-transparent text-link"
              class="min-w-0 flex-1 truncate"
            />
            <CAIcon v-if="item.key === activeKey" icon="icon-[tabler--corner-down-left]" class="text-subtle-foreground" />
          </button>
        </div>
      </div>
    </div>
  </NModal>
</template>
