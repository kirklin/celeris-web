<script setup lang="ts">
import type { OrganizationSettings } from "@celeris/api/model";
import { NInput } from "naive-ui";
import { api } from "~/shared/api";
import EditableFields from "./EditableFields.vue";

type ProfileKey = keyof OrganizationSettings["profile"];

const { settings } = defineProps<{
  settings: OrganizationSettings;
}>();

const { t } = useI18n();
const dialog = useDialog();
const message = useMessage();

function createFields(keys: ProfileKey[], readonlyKeys: ProfileKey[] = []) {
  return keys.map(key => ({ key, label: t(`organization.profile.${key}`), isReadonly: readonlyKeys.includes(key) }));
}

const blocks = computed(() => [
  { title: t("organization.profile.basic"), fields: createFields(["name", "id", "industry", "size", "region", "domain"], ["id", "domain"]) },
  { title: t("organization.profile.contact"), fields: createFields(["contactName", "contactPhone", "contactEmail", "address"]) },
]);

function confirmDisband() {
  const typedName = ref("");
  const { name } = settings.profile;
  const instance = dialog.error({
    title: t("organization.disband.confirmTitle", { name }),
    showIcon: false,
    content: () => h("div", { class: "flex flex-col gap-3" }, [
      h("p", t("organization.disband.confirmHint", { name })),
      h(NInput, {
        "value": typedName.value,
        "placeholder": name,
        "autofocus": true,
        "aria-label": t("organization.profile.name"),
        "onUpdate:value": (value: string) => {
          typedName.value = value;
        },
      }),
    ]),
    positiveText: t("organization.disband.action"),
    negativeText: t("common.cancel"),
    positiveButtonProps: { disabled: true },
    onPositiveClick: () => api.disbandOrganization().then(() => message.success(t("organization.disband.success")), () => false),
  });
  // Too much depends on it for a single click
  // 影响范围较大，需要输入名称后才能确认
  watch(typedName, () => {
    instance.positiveButtonProps = { disabled: typedName.value.trim() !== name };
  });
}
</script>

<template>
  <div class="flex flex-col gap-3 md:gap-4">
    <EditableFields v-for="{ title, fields } in blocks" :key="title" :title="title" :fields="fields" :profile="settings.profile" />

    <PageSection :title="t('organization.disband.title')" :description="t('organization.disband.hint')">
      <template #extra>
        <NButton type="error" secondary @click="confirmDisband">
          {{ t("organization.disband.title") }}
        </NButton>
      </template>
    </PageSection>
  </div>
</template>
