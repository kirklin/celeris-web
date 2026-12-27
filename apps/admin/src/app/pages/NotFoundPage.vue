<script setup lang="ts">
import { PageConstants } from "~/shared/constants";

const { t } = useI18n();
const router = useRouter();
</script>

<template>
  <div class="flex h-full flex-col items-center justify-center gap-6 bg-panel p-6 text-center" data-surface="panel">
    <div>
      <h1 class="text-2xl font-medium">
        {{ t("layout.pageNotFound") }}
      </h1>
      <p class="mt-2 text-muted-foreground">
        {{ t("layout.pageNotFoundHint") }}
      </p>
    </div>
    <div class="flex gap-3">
      <NButton @click="router.back()">
        {{ t("common.goBack") }}
      </NButton>
      <NButton type="primary" @click="router.push(PageConstants.ROOT)">
        {{ t("common.backHome") }}
      </NButton>
    </div>
  </div>
</template>
