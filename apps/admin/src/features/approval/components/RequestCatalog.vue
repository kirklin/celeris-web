<script setup lang="ts">
import type { ApprovalCategory, ApprovalForm } from "@celeris/api/model";
import type { PresetPrimaryColor } from "@celeris/theme";
import { useApprovalStore } from "~/stores/approval";
import RequestFormDialog from "./RequestFormDialog.vue";

const { initialFormId } = defineProps<{
  // The form to open right away
  // 需要直接打开的表单
  initialFormId?: string;
}>();

defineEmits<{
  submitted: [];
}>();

const { t } = useI18n();
const { forms } = storeToRefs(useApprovalStore());

const CATEGORIES: ApprovalCategory[] = ["attendance", "finance", "personnel", "administration"];

const keyword = ref("");
const category = ref<ApprovalCategory | "all">("all");
const categoryOptions = computed(() => (["all", ...CATEGORIES] as const).map(value => ({
  value,
  label: value === "all" ? t("common.all") : t(`approval.categories.${value}`),
})));

const groups = computed(() => {
  const text = keyword.value.trim().toLowerCase();
  return CATEGORIES
    .filter(name => category.value === "all" || category.value === name)
    .map(name => ({
      name,
      forms: forms.value.filter(form => form.category === name && `${form.name} ${form.description}`.toLowerCase().includes(text)),
    }))
    .filter(group => group.forms.length);
});

const openedForm = shallowRef<ApprovalForm>();
const isFormOpen = ref(false);

function openForm(form: ApprovalForm) {
  openedForm.value = form;
  isFormOpen.value = true;
}

// The forms may still be on their way when the page opens
// 页面打开时，表单列表可能尚未加载完成
watch(forms, () => {
  const form = forms.value.find(({ id }) => id === initialFormId);
  if (form && !openedForm.value) {
    openForm(form);
  }
}, { immediate: true });
</script>

<template>
  <div>
    <div class="flex flex-wrap items-center gap-3 pt-1 pb-4">
      <CASegmented v-model="category" :options="categoryOptions" :label="t('approval.category')" />
      <NInput v-model:value="keyword" :placeholder="t('approval.searchForm')" clearable class="md:ml-auto md:max-w-60">
        <template #prefix>
          <CAIcon icon="icon-[ca--search]" class="text-base! text-subtle-foreground" />
        </template>
      </NInput>
    </div>

    <div v-for="group in groups" :key="group.name" class="mb-5 last:mb-0">
      <h2 class="mb-2 text-sm text-muted-foreground">
        {{ t(`approval.categories.${group.name}`) }}
      </h2>
      <div class="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-4">
        <button
          v-for="form in group.forms"
          :key="form.id"
          type="button"
          class="flex items-center gap-3 rounded-lg border border-border p-3 text-left transition-colors hover:border-primary"
          @click="openForm(form)"
        >
          <AppTile :icon="form.icon" :color="form.color as PresetPrimaryColor" />
          <span class="min-w-0 flex-1">
            <span class="block truncate">{{ form.name }}</span>
            <span class="block truncate text-sm text-muted-foreground">{{ form.description }}</span>
          </span>
        </button>
      </div>
    </div>
    <NEmpty v-if="forms.length && !groups.length" :description="t('common.noResults')" class="py-12" />

    <RequestFormDialog v-if="openedForm" v-model:show="isFormOpen" :form="openedForm" @submitted="$emit('submitted')" />
  </div>
</template>
