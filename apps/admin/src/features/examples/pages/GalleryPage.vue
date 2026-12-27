<script setup lang="ts">
import type { Component } from "vue";
import DirectiveIllustration from "~/shared/illustrations/DirectiveIllustration.vue";
import EmbeddedIllustration from "~/shared/illustrations/EmbeddedIllustration.vue";
import ExternalIllustration from "~/shared/illustrations/ExternalIllustration.vue";
import IconIllustration from "~/shared/illustrations/IconIllustration.vue";
import PaletteIllustration from "~/shared/illustrations/PaletteIllustration.vue";
import PermissionIllustration from "~/shared/illustrations/PermissionIllustration.vue";
import ResultIllustration from "~/shared/illustrations/ResultIllustration.vue";
import TableIllustration from "~/shared/illustrations/TableIllustration.vue";
import { useAccessStore } from "~/stores/access";

const { t } = useI18n();
const router = useRouter();
const accessStore = useAccessStore();

// The key of each example is also the one of its texts
// 每个示例的键名同时也是其文案的键名
const examples: { key: string; page: string; illustration: Component }[] = [
  { key: "table", page: "ExampleTable", illustration: TableIllustration },
  { key: "permission", page: "ExamplePermission", illustration: PermissionIllustration },
  { key: "palette", page: "ExamplePalette", illustration: PaletteIllustration },
  { key: "icon", page: "ExampleIcon", illustration: IconIllustration },
  { key: "directive", page: "ExampleDirective", illustration: DirectiveIllustration },
  { key: "result", page: "ExampleResult", illustration: ResultIllustration },
  { key: "embedded", page: "ExampleEmbedded", illustration: EmbeddedIllustration },
  { key: "external", page: "ExampleExternal", illustration: ExternalIllustration },
];

// In the backend mode the server decides which of them there are
// 后端权限模式下，由服务器决定包含哪些示例
const availableExamples = computed(() => accessStore.pages && examples.filter(({ page }) => router.hasRoute(page)));
</script>

<template>
  <PageContainer>
    <ul class="grid grid-cols-[repeat(auto-fill,minmax(min(16rem,100%),1fr))] gap-3 md:gap-4">
      <li v-for="{ key, page, illustration } in availableExamples" :key="key">
        <IllustratedCard :to="{ name: page }" :title="t(`examples.${key}.title`)" :description="t(`examples.${key}.description`)" :illustration="illustration" />
      </li>
    </ul>
  </PageContainer>
</template>
