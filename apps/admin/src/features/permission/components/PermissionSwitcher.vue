<script setup lang="ts">
import type { Role } from "@celeris/api/model";
import { RoleConstants } from "@celeris/api/model";
import { useAccessStore } from "~/stores/access";
import { useUserStore } from "~/stores/user";
import { useDemoAccount } from "../useDemoAccount";

const props = defineProps<{
  // The mode these examples are about
  // 示例对应的权限模式
  mode: "frontend" | "backend";
}>();

const { t } = useI18n();
const userStore = useUserStore();
const accessStore = useAccessStore();
const { getRoleLabel } = useRoleLabel();
const { isBackendMode, setBackendMode, switchRole } = useDemoAccount();

const isActive = computed(() => isBackendMode.value === (props.mode === "backend"));
const modes = computed(() => [
  { value: false, label: t("permission.frontendMode") },
  { value: true, label: t("permission.backendMode") },
]);
const roles = computed(() => [RoleConstants.ADMIN, RoleConstants.USER].map(role => ({ value: role as Role, label: getRoleLabel(role) })));
</script>

<template>
  <PageSection :title="t(`permission.${mode}`)" :description="t(`permission.${mode}Hint`)">
    <dl class="divide-y divide-border border-t border-border">
      <div class="flex min-h-13 items-center gap-4 py-2">
        <dt class="w-28 shrink-0 text-muted-foreground">
          {{ t("permission.mode") }}
        </dt>
        <dd>
          <CASegmented :model-value="isBackendMode" :options="modes" :label="t('permission.mode')" @update:model-value="setBackendMode" />
        </dd>
      </div>
      <div class="flex min-h-13 items-center gap-4 py-2">
        <dt class="w-28 shrink-0 text-muted-foreground">
          {{ t("permission.role") }}
        </dt>
        <dd>
          <CASegmented :model-value="userStore.roles[0]" :options="roles" :label="t('permission.role')" :disabled="!isActive" @update:model-value="switchRole" />
        </dd>
      </div>
      <div v-if="isBackendMode" class="flex min-h-13 items-center gap-4 py-2">
        <dt class="w-28 shrink-0 text-muted-foreground">
          {{ t("permission.codes") }}
        </dt>
        <dd class="font-mono">
          {{ accessStore.permissionCodes.join("  ") || "-" }}
        </dd>
      </div>
    </dl>
    <p v-if="!isActive" class="mt-1 text-sm text-muted-foreground">
      {{ t(`permission.switchTo.${mode}`) }}
    </p>
  </PageSection>
</template>
