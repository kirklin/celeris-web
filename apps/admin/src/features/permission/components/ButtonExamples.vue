<script setup lang="ts">
import { usePermission } from "@celeris/vue";

defineProps<{
  examples: { label: string; required: string | string[] }[];
}>();

const { t } = useI18n();
const hasPermission = usePermission();
</script>

<template>
  <!-- The same buttons, checked in three ways. 相同的按钮，分别用三种方式判断权限 -->
  <PageSection :title="t('permission.byComponent')">
    <div class="flex min-h-8.5 flex-wrap gap-3">
      <CAAuthority v-for="{ label, required } in examples" :key="label" :value="required">
        <NButton>{{ label }}</NButton>
      </CAAuthority>
    </div>
  </PageSection>

  <PageSection :title="t('permission.byFunction')">
    <div class="flex min-h-8.5 flex-wrap gap-3">
      <template v-for="{ label, required } in examples" :key="label">
        <NButton v-if="hasPermission(required)">
          {{ label }}
        </NButton>
      </template>
    </div>
  </PageSection>

  <PageSection :title="t('permission.byDirective')" :description="t('permission.byDirectiveHint')">
    <div class="flex min-h-8.5 flex-wrap gap-3">
      <NButton v-for="{ label, required } in examples" :key="label" v-auth="required">
        {{ label }}
      </NButton>
    </div>
  </PageSection>
</template>
