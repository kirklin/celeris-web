<script setup lang="ts">
defineProps<{
  items: { label: string; value?: string }[];
}>();
</script>

<template>
  <dl class="divide-y divide-border border-y border-border">
    <div v-for="{ label, value } in items" :key="label" class="flex min-h-11 items-center gap-4 py-2">
      <dt class="w-28 shrink-0 text-muted-foreground">
        {{ label }}
      </dt>
      <dd class="min-w-0 flex-1 wrap-anywhere">
        <slot :name="label">
          {{ value || "-" }}
        </slot>
      </dd>
    </div>
  </dl>
</template>
