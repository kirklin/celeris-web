<script setup lang="ts">
import { usePermission } from "@celeris/vue";
import PermissionRow from "./PermissionRow.vue";

defineProps<{
  examples: { label: string; required: string | string[] }[];
}>();

const { t } = useI18n();
const hasPermission = usePermission();
</script>

<template>
  <!-- The same buttons, checked in three ways. 相同的按钮，分别用三种方式判断权限 -->
  <dl class="divide-y divide-border border-t border-border">
    <PermissionRow :label="t('examples.permission.byComponent')">
      <CAAuthority v-for="{ label, required } in examples" :key="label" :value="required">
        <NButton>{{ label }}</NButton>
      </CAAuthority>
    </PermissionRow>
    <PermissionRow :label="t('examples.permission.byFunction')">
      <template v-for="{ label, required } in examples" :key="label">
        <NButton v-if="hasPermission(required)">
          {{ label }}
        </NButton>
      </template>
    </PermissionRow>
    <PermissionRow :label="t('examples.permission.byDirective')" :hint="t('examples.permission.byDirectiveHint')">
      <NButton v-for="{ label, required } in examples" :key="label" v-auth="required">
        {{ label }}
      </NButton>
    </PermissionRow>
  </dl>
</template>
