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
  <!-- A block in a page made of blocks, and a plain part of a page that is one surface already -->
  <!-- 在由区块组成的页面中是一个区块，在铺满的页面中只是其中的一部分 -->
  <section class="min-w-0 rounded-xl bg-panel p-4 shadow-block in-data-[surface=panel]:p-0! in-data-[surface=panel]:shadow-none md:p-5">
    <header v-if="title || description || $slots.extra" class="flex flex-wrap items-center gap-x-4 gap-y-2" :class="{ 'mb-3': $slots.default, 'min-h-8': $slots.extra }">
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
