<script setup lang="ts">
import type { FormInst, FormRules } from "naive-ui";
import type { Skill } from "../types";
import { useChat } from "../useChat";

const props = defineProps<{
  // The skill to edit. A new one is created without it
  // 要编辑的技能，不传时创建新技能
  skill?: Skill;
}>();

const isShown = defineModel<boolean>("show", { required: true });

const { t } = useI18n();
const { saveSkill } = useChat();

const formRef = useTemplateRef<FormInst>("form");
const model = reactive({ name: "", description: "", prompt: "" });
const rules = computed<FormRules>(() => ({
  name: { required: true, whitespace: true, message: t("chat.form.namePlaceholder"), trigger: "blur" },
}));

watch(isShown, () => {
  const { name = "", description = "", prompt = "" } = props.skill ?? {};
  Object.assign(model, { name, description, prompt });
});

async function handleSubmit() {
  try {
    await formRef.value?.validate();
  } catch {
    // The form already shows what is wrong
    // 表单已显示校验错误
    return;
  }
  saveSkill({ ...model, id: props.skill?.id });
  isShown.value = false;
}
</script>

<template>
  <NModal
    v-model:show="isShown"
    preset="card"
    :title="t(skill ? 'chat.editSkill' : 'chat.createSkill')"
    class="w-[min(30rem,calc(100vw-2rem))]!"
  >
    <NForm ref="form" :model="model" :rules="rules" :show-require-mark="false" @submit.prevent="handleSubmit">
      <NFormItem path="name" :label="t('chat.form.name')">
        <NInput v-model:value="model.name" :placeholder="t('chat.form.namePlaceholder')" :maxlength="20" />
      </NFormItem>
      <NFormItem path="description" :label="t('chat.form.description')">
        <NInput v-model:value="model.description" :placeholder="t('chat.form.descriptionPlaceholder')" :maxlength="60" />
      </NFormItem>
      <NFormItem path="prompt" :label="t('chat.form.prompt')">
        <NInput v-model:value="model.prompt" type="textarea" :placeholder="t('chat.form.promptPlaceholder')" :autosize="{ minRows: 4, maxRows: 10 }" />
      </NFormItem>
      <div class="flex justify-end gap-3">
        <NButton @click="isShown = false">
          {{ t("common.cancel") }}
        </NButton>
        <NButton type="primary" attr-type="submit">
          {{ t("common.save") }}
        </NButton>
      </div>
    </NForm>
  </NModal>
</template>
