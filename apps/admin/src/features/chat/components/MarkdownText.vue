<script setup lang="ts">
import { hideUnfinishedTable, parseMarkdown } from "../parseMarkdown";
import CodeBlock from "./CodeBlock.vue";

const { text, isPartial = false } = defineProps<{
  text: string;
  // Still being written, or stopped half way
  // 正在生成，或中途停止
  isPartial?: boolean;
}>();

const blocks = computed(() => parseMarkdown(isPartial ? hideUnfinishedTable(text) : text));
</script>

<template>
  <div class="flex min-w-0 flex-col gap-3 leading-6 wrap-anywhere">
    <template v-for="(block, index) in blocks" :key="index">
      <CodeBlock v-if="block.type === 'code'" :language="block.language" :code="block.code" />
      <!-- The parser leaves out raw HTML. 解析时不会输出原始 HTML -->
      <div v-else class="markdown" v-html="block.html" />
    </template>
  </div>
</template>

<style scoped>
.markdown {
  display: flex;
  min-width: 0;
  flex-direction: column;
  gap: 0.75rem;
}

.markdown :deep(:is(h1, h2, h3, h4)) {
  margin-top: 0.25rem;
  font-size: 1rem;
  font-weight: 500;
}

.markdown :deep(strong) {
  font-weight: 500;
}

.markdown :deep(:is(ul, ol)) {
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
  padding-left: 1.375rem;
}

.markdown :deep(ul) {
  list-style: disc;
}

.markdown :deep(ol) {
  list-style: decimal;
}

.markdown :deep(li::marker) {
  color: var(--subtle-foreground);
}

.markdown :deep(a) {
  color: var(--link);
}

.markdown :deep(a:hover) {
  text-decoration: underline;
}

.markdown :deep(code) {
  padding: 0.125rem 0.375rem;
  border-radius: 0.25rem;
  background-color: var(--sunken);
  font-size: 0.875em;
}

.markdown :deep(blockquote) {
  padding-left: 0.75rem;
  border-left: 2px solid var(--input);
  color: var(--muted-foreground);
}

.markdown :deep(.table-wrapper) {
  max-width: 100%;
  overflow-x: auto;
  border: 1px solid var(--border);
  border-radius: 0.5rem;
}

.markdown :deep(table) {
  width: 100%;
  font-variant-numeric: tabular-nums;
}

.markdown :deep(:is(th, td)) {
  padding: 0.5rem 0.75rem;
  text-align: left;
  white-space: nowrap;
}

.markdown :deep(th) {
  background-color: var(--sunken);
  color: var(--muted-foreground);
  font-weight: 400;
}

.markdown :deep(td) {
  border-top: 1px solid var(--border);
}
</style>
