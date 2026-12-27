<script setup lang="ts">
defineProps<{
  // What the section is about, left out when it would only repeat the name of the page
  // 该部分的标题，与页面名称相同时不需要填写
  title?: string;
  // One sentence below the title, for what the title cannot say
  // 标题下方的一句说明，用于补充标题无法表达的内容
  description?: string;
}>();
</script>

<template>
  <!-- Sections are told apart by headings and space, not by boxes. 各部分通过标题和留白区分，不使用卡片 -->
  <section>
    <header v-if="title || description || $slots.extra" class="mb-3 flex min-h-8 flex-wrap items-center gap-x-4 gap-y-1">
      <div class="min-w-fit flex-1">
        <h2 v-if="title" class="text-base font-medium">
          {{ title }}
        </h2>
        <p v-if="description" class="text-sm text-muted-foreground">
          {{ description }}
        </p>
      </div>
      <slot name="extra" />
    </header>
    <slot />
  </section>
</template>
