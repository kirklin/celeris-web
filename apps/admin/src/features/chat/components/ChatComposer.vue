<script setup lang="ts">
import type { InputInst } from "naive-ui";
import { formatFileSize } from "~/shared/formatFileSize";
import { createFileAttachments } from "../createFileAttachments";
import { useChat } from "../useChat";
import { useComposerMenu } from "../useComposerMenu";
import ChatSuggestions from "./ChatSuggestions.vue";
import ComposerButton from "./ComposerButton.vue";
import ComposerMenu from "./ComposerMenu.vue";

const { t } = useI18n();
const { conversation, draft, getSkill, projects, projectId, permissionMode, plugins, model, isReplying, send, stop } = useChat();

const boxRef = useTemplateRef<HTMLElement>("box");
const inputRef = useTemplateRef<InputInst>("input");
const searchRef = useTemplateRef<InputInst>("search");

const { open: openFileDialog, onChange } = useFileDialog({ reset: true });
onChange(addFiles);
const { isOverDropZone } = useDropZone(boxRef, addFiles);

const { menu, items, activeIndex, hasSearchField, getModelName, toggleMenu, closeMenu, goBack, updateTrigger, handleMenuKey } = useComposerMenu({
  openFileDialog: () => openFileDialog(),
  focusInput: () => inputRef.value?.focus(),
});
const menuId = useId();

const skill = computed(() => getSkill(draft.value.skillId));
const project = computed(() => projects.value.find(({ id }) => id === projectId.value));
const canSend = computed(() => (Boolean(draft.value.text.trim()) || draft.value.attachments.length > 0) && !isReplying.value);
const isUntouched = computed(() => !conversation.value && !menu.value && !draft.value.text && !draft.value.skillId && !draft.value.attachments.length);

// The buttons below the text, each one opens its part of the menu
// 文本下方的按钮，分别打开菜单中对应的部分
const buttons = computed(() => [
  { name: "projects", label: project.value?.name ?? t("chat.project"), icon: "icon-[ca--folder]", isActive: Boolean(project.value) },
  { name: "permission", label: t(`chat.permissionModes.${permissionMode.value}.name`), icon: "icon-[ca--shield]", isActive: false },
  { name: "skills", label: t("chat.skill"), icon: "icon-[ca--layers]", isActive: false },
  { name: "plugins", label: t("chat.pluginCount", { count: plugins.value.filter(({ isEnabled }) => isEnabled).length }), icon: "icon-[ca--plugin]", isActive: false },
] as const);

// Every list comes with an empty search field, ready to type in
// 每次打开列表时，搜索框均为空并自动获得焦点
watch(() => hasSearchField.value && menu.value?.name, name => name && nextTick(() => searchRef.value?.focus()));

// The cursor is only in its new place once the browser is done with the key
// 浏览器处理完按键后，光标才会到达新的位置
async function handleInput() {
  await nextTick();
  updateTrigger(draft.value.text.slice(0, inputRef.value?.textareaElRef?.selectionStart ?? undefined));
}

function submit() {
  if (canSend.value) {
    send({ ...draft.value, text: draft.value.text.trim() });
  }
}

function handleKeydown(event: KeyboardEvent) {
  // Keys of an input method, and those meant for a button, are none of its business
  // 不处理输入法和按钮的按键
  if (event.isComposing || (event.target as HTMLElement).closest("button")) {
    return;
  }
  if (handleMenuKey(event.key)) {
    event.preventDefault();
  } else if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    submit();
  } else if (event.key === "Backspace" && !draft.value.text && !menu.value) {
    // Nothing left to delete but the skill
    // 文本已清空时，再按退格键移除技能
    draft.value.skillId = undefined;
  }
}

onClickOutside(boxRef, () => {
  menu.value = undefined;
});

function addFiles(files: Iterable<File> | null) {
  draft.value.attachments = [...draft.value.attachments, ...createFileAttachments(files)];
}

function removeAttachment(id: string) {
  draft.value.attachments = draft.value.attachments.filter(file => file.id !== id);
}

function handlePaste(event: ClipboardEvent) {
  const files = event.clipboardData?.files;
  if (files?.length) {
    event.preventDefault();
    addFiles(files);
  }
}

// A new task, or a skill chosen on another page: go on typing right away
// 开始新任务或在其他页面选择技能后，可以直接输入
const { isMobile } = useScreen();
watch([() => conversation.value?.id, () => draft.value.skillId], () => {
  if (!isMobile.value) {
    nextTick(() => inputRef.value?.focus());
  }
}, { immediate: true });
</script>

<template>
  <form class="flex flex-col gap-4" @submit.prevent="submit">
    <ChatSuggestions v-if="isUntouched" />
    <!-- The box stands at the bottom and grows upwards. 输入框固定在底部，向上展开 -->
    <div
      ref="box"
      class="overflow-hidden rounded-3xl border bg-panel transition-[border-color,box-shadow] focus-within:border-primary focus-within:shadow-[0_4px_20px_color-mix(in_srgb,var(--primary)_14%,transparent)]"
      :class="isOverDropZone ? 'border-primary bg-primary-soft' : 'border-input'"
      @keydown.capture="handleKeydown"
      @paste="handlePaste"
    >
      <ComposerMenu v-if="menu && (items.length || hasSearchField)" :id="menuId" v-model:active-index="activeIndex" :items="items" :has-back="Boolean(menu.parent)" @back="goBack" />

      <template v-if="!hasSearchField">
        <ul v-if="draft.attachments.length" class="flex flex-wrap gap-2 px-4 pt-4">
          <li v-for="{ id, kind, name, size } in draft.attachments" :key="id" class="flex h-8 max-w-64 items-center gap-2 rounded-lg bg-sunken pr-1 pl-2.5 text-sm">
            <CAIcon :icon="kind === 'group' ? 'icon-[ca--users]' : 'icon-[ca--file]'" class="text-base! text-muted-foreground" />
            <span class="truncate" :title="name">{{ name }}</span>
            <span v-if="size" class="shrink-0 text-subtle-foreground">{{ formatFileSize(size) }}</span>
            <CAIconButton :label="t('chat.removeAttachment', { name })" icon="icon-[ca--close]" class="size-6!" @click="removeAttachment(id)" />
          </li>
        </ul>
        <div v-if="skill" class="px-4 pt-3">
          <span class="inline-flex h-7 items-center gap-1.5 rounded-lg bg-primary-soft pr-0.5 pl-2 text-sm text-link">
            <CAIcon :icon="skill.icon" class="text-base!" />
            {{ skill.name }}
            <CAIconButton :label="t('chat.removeSkill')" icon="icon-[ca--close]" class="size-6! text-link!" @click="draft.skillId = undefined" />
          </span>
        </div>
      </template>

      <NInput
        v-if="hasSearchField"
        ref="search"
        v-model:value="menu!.query"
        :placeholder="t('chat.searchPlaceholder')"
        :bordered="false"
        class="bg-transparent! px-1.5 py-2"
        :input-props="{ 'aria-controls': menuId, 'aria-activedescendant': `${menuId}-${activeIndex}` }"
      />
      <NInput
        v-else
        ref="input"
        v-model:value="draft.text"
        type="textarea"
        :placeholder="t('chat.inputPlaceholder')"
        :autosize="{ minRows: 1, maxRows: 10 }"
        :bordered="false"
        class="bg-transparent! px-1.5 pt-2 pb-1"
        :input-props="{ 'aria-controls': menu && menuId, 'aria-activedescendant': menu && `${menuId}-${activeIndex}` }"
        @update:value="handleInput"
      />

      <div class="flex items-center gap-1.5 px-2.5 pb-2.5">
        <CAIconButton
          :label="t('chat.addContent')"
          icon="icon-[ca--plus]"
          placement="top"
          :tooltip-disabled="hasSearchField"
          :aria-expanded="menu?.name === 'all'"
          class="rounded-full! bg-sunken text-foreground!"
          @click="toggleMenu('all')"
        />
        <span class="mx-0.5 h-4 w-px bg-border" aria-hidden="true" />
        <!-- On a phone the buttons scroll. 手机上按钮可以横向滚动 -->
        <div class="[scrollbar-width:none] flex min-w-0 flex-1 gap-1 overflow-x-auto">
          <ComposerButton v-for="{ name, label, icon, isActive } in buttons" :key="name" :label="label" :icon="icon" :is-active="isActive || (hasSearchField && menu?.name === name)" :aria-expanded="menu?.name === name" @click="toggleMenu(name)" />
        </div>
        <ComposerButton :label="getModelName(model)" :is-active="hasSearchField && menu?.name === 'models'" :aria-label="`${t('chat.model')} ${getModelName(model)}`" :aria-expanded="menu?.name === 'models'" @click="toggleMenu('models')" />
        <button v-if="isReplying" type="button" class="flex size-8 shrink-0 items-center justify-center rounded-full transition-colors bg-primary text-primary-foreground" :aria-label="t('chat.stop')" :title="t('chat.stop')" @click="stop">
          <CAIcon icon="icon-[ca--stop]" />
        </button>
        <button v-else type="submit" class="flex size-8 shrink-0 items-center justify-center rounded-full transition-colors" :class="canSend ? 'bg-primary text-primary-foreground' : 'bg-sunken text-subtle-foreground'" :disabled="!canSend" :aria-label="t('chat.send')" @click="closeMenu">
          <CAIcon icon="icon-[ca--arrow-up]" />
        </button>
      </div>
    </div>
  </form>
</template>
