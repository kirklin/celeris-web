<script setup lang="ts">
import type { Role } from "@celeris/api/model";
import { RoleConstants } from "@celeris/api/model";
import { useAccessStore } from "~/stores/access";
import { useUserStore } from "~/stores/user";
import ButtonExamples from "../components/ButtonExamples.vue";
import ExamplePage from "../components/ExamplePage.vue";
import PermissionRow from "../components/PermissionRow.vue";
import { useDemoAccount } from "../useDemoAccount";

const { ADMIN, USER } = RoleConstants;

const { t } = useI18n();
const router = useRouter();
const userStore = useUserStore();
const accessStore = useAccessStore();
const { getRoleLabel } = useRoleLabel();
const { isBackendMode, setBackendMode, switchRole } = useDemoAccount();

const modes = computed(() => [
  { value: false, label: t("examples.permission.frontendMode") },
  { value: true, label: t("examples.permission.backendMode") },
]);
const roles = computed(() => [ADMIN, USER].map(role => ({ value: role as Role, label: getRoleLabel(role) })));

// The routes follow the pages of the access store, so they are looked up again whenever these change
// 路由随权限 store 中的页面变化，因此页面变化时需要重新查找
const rolePages = computed(() => [
  { name: "ExampleAdminOnly", label: t("examples.permission.adminPage") },
  { name: "ExampleUserOnly", label: t("examples.permission.userPage") },
].map(page => ({ ...page, isAllowed: Boolean(accessStore.pages) && router.hasRoute(page.name) })));

// Roles in the frontend mode, permission codes in the backend mode
// 前端模式判断角色，后端模式判断权限码
const buttons = computed(() => isBackendMode.value
  ? [["1000"], ["2000"], ["1000", "2000"]].map(codes => ({
      label: t("examples.permission.visibleWith", { code: codes.join(" / ") }),
      required: codes,
    }))
  : [[ADMIN], [USER], [ADMIN, USER]].map(allowedRoles => ({
      label: t("examples.permission.visibleTo", { role: getRoleLabel(allowedRoles) }),
      required: allowedRoles as string[],
    })));
</script>

<template>
  <ExamplePage>
    <PageSection :description="t(isBackendMode ? 'examples.permission.backendHint' : 'examples.permission.frontendHint')">
      <dl class="divide-y divide-border border-t border-border">
        <PermissionRow :label="t('examples.permission.mode')">
          <CASegmented :model-value="isBackendMode" :options="modes" :label="t('examples.permission.mode')" @update:model-value="setBackendMode" />
        </PermissionRow>
        <PermissionRow :label="t('examples.permission.role')">
          <CASegmented :model-value="userStore.roles[0]" :options="roles" :label="t('examples.permission.role')" @update:model-value="switchRole" />
        </PermissionRow>
        <PermissionRow v-if="isBackendMode" :label="t('examples.permission.codes')">
          <span class="font-mono">{{ accessStore.permissionCodes.join("  ") || "-" }}</span>
        </PermissionRow>
      </dl>
    </PageSection>

    <PageSection :title="t('examples.permission.pageAccess')">
      <dl class="divide-y divide-border border-t border-border">
        <PermissionRow v-for="{ name, label, isAllowed } in rolePages" :key="name" :label="label">
          <RouterLink v-if="isAllowed" :to="{ name }" class="text-link hover:underline">
            {{ t("examples.permission.open") }}
          </RouterLink>
          <span v-else class="text-subtle-foreground">{{ t("examples.permission.noAccess") }}</span>
        </PermissionRow>
      </dl>
    </PageSection>

    <PageSection :title="t('examples.permission.buttonAccess')">
      <!-- Built again with the mode and once the codes are there, because v-auth only checks once -->
      <!-- 切换模式或权限码返回后重新创建，因为 v-auth 只判断一次 -->
      <ButtonExamples :key="`${isBackendMode} ${accessStore.permissionCodes.length > 0}`" :examples="buttons" />
    </PageSection>
  </ExamplePage>
</template>
