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
const roles = [RoleConstants.ADMIN, RoleConstants.USER];
</script>

<template>
  <PageSection :title="t(`permission.${mode}`)" :description="t(`permission.${mode}Hint`)">
    <dl class="divide-y divide-border border-y border-border">
      <div class="flex min-h-13 items-center gap-4 py-2">
        <dt class="w-28 shrink-0 text-muted-foreground">
          {{ t("permission.mode") }}
        </dt>
        <dd>
          <NRadioGroup :value="isBackendMode" size="small" @update:value="setBackendMode">
            <NRadioButton :value="false">
              {{ t("permission.frontendMode") }}
            </NRadioButton>
            <NRadioButton :value="true">
              {{ t("permission.backendMode") }}
            </NRadioButton>
          </NRadioGroup>
        </dd>
      </div>
      <div class="flex min-h-13 items-center gap-4 py-2">
        <dt class="w-28 shrink-0 text-muted-foreground">
          {{ t("permission.role") }}
        </dt>
        <dd>
          <NRadioGroup :value="userStore.roles[0]" :disabled="!isActive" size="small" @update:value="(role: Role) => switchRole(role)">
            <NRadioButton v-for="role in roles" :key="role" :value="role">
              {{ getRoleLabel(role) }}
            </NRadioButton>
          </NRadioGroup>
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
    <p v-if="!isActive" class="mt-3 text-sm text-muted-foreground">
      {{ t(`permission.switchTo.${mode}`) }}
    </p>
  </PageSection>
</template>
