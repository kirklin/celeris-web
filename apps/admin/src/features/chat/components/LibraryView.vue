<script setup lang="ts">
import { formatFileSize } from "~/shared/formatFileSize";
import { createFileAttachments } from "../createFileAttachments";
import { useChat } from "../useChat";

const { t } = useI18n();
const { library, addToLibrary, removeFromLibrary, startConversation } = useChat();

const viewRef = useTemplateRef<HTMLElement>("view");
const { open: openFileDialog, onChange } = useFileDialog({ reset: true });
const addFiles = (files: Iterable<File> | null) => addToLibrary(createFileAttachments(files));
onChange(addFiles);
const { isOverDropZone } = useDropZone(viewRef, addFiles);
</script>

<template>
  <div ref="view" class="overflow-y-auto rounded-b-xl transition-colors" :class="{ 'bg-primary-soft': isOverDropZone }">
    <div class="mx-auto flex w-full max-w-3xl flex-col gap-3 px-4 py-6">
      <NButton type="primary" class="self-start" @click="openFileDialog()">
        <template #icon>
          <CAIcon icon="icon-[ca--upload]" class="text-base!" />
        </template>
        {{ t("chat.upload") }}
      </NButton>
      <ul v-if="library.length" class="divide-y divide-border border-y border-border">
        <li v-for="file in library" :key="file.id" class="flex items-center gap-3 py-3">
          <AppTile icon="icon-[ca--file]" color="celerisBlue" :size="36" />
          <div class="min-w-0 flex-1">
            <p class="truncate">
              {{ file.name }}
            </p>
            <p class="text-sm text-muted-foreground">
              {{ formatFileSize(file.size ?? 0) }}
            </p>
          </div>
          <NButton size="small" @click="startConversation({ attachments: [file] })">
            {{ t("chat.useInTask") }}
          </NButton>
          <CAIconButton :label="t('common.remove')" icon="icon-[ca--trash]" @click="removeFromLibrary(file.id)" />
        </li>
      </ul>
      <NEmpty v-else :description="t('chat.noFiles')" class="py-16" />
    </div>
  </div>
</template>
