<script setup lang="ts">
import type { FormInst, FormRules } from "naive-ui";
import type { Automation, Frequency } from "../types";
import { FREQUENCIES } from "../types";
import { useChat } from "../useChat";

const props = defineProps<{
  // The task to edit. A new one is created without it
  // 要编辑的任务，不传时创建新任务
  automation?: Automation;
}>();

const isShown = defineModel<boolean>("show", { required: true });

const { t } = useI18n();
const { skills, saveAutomation } = useChat();

const formRef = useTemplateRef<FormInst>("form");
const model = reactive({ prompt: "", skillId: undefined as string | undefined, frequency: "daily" as Frequency, time: "09:00" });
const rules = computed<FormRules>(() => ({
  prompt: { required: true, whitespace: true, message: t("chat.form.taskPlaceholder"), trigger: "blur" },
}));
const frequencies = computed(() => FREQUENCIES.map(value => ({ value, label: t(`chat.frequencies.${value}`) })));
const skillOptions = computed(() => skills.value.map(({ id, name }) => ({ value: id, label: name })));

watch(isShown, () => {
  const { prompt = "", skillId, frequency = "daily", time = "09:00" } = props.automation ?? {};
  Object.assign(model, { prompt, skillId, frequency, time });
});

async function handleSubmit() {
  try {
    await formRef.value?.validate();
  } catch {
    // The form already shows what is wrong
    // 表单已显示校验错误
    return;
  }
  saveAutomation({ ...model, id: props.automation?.id });
  isShown.value = false;
}
</script>

<template>
  <NModal
    v-model:show="isShown"
    preset="card"
    :title="t(automation ? 'chat.editAutomation' : 'chat.createAutomation')"
    class="w-[min(30rem,calc(100vw-2rem))]!"
  >
    <NForm ref="form" :model="model" :rules="rules" :show-require-mark="false" @submit.prevent="handleSubmit">
      <NFormItem path="prompt" :label="t('chat.form.task')">
        <NInput v-model:value="model.prompt" type="textarea" :placeholder="t('chat.form.taskPlaceholder')" :autosize="{ minRows: 3, maxRows: 8 }" />
      </NFormItem>
      <NFormItem :label="t('chat.skill')">
        <NSelect v-model:value="model.skillId" :options="skillOptions" :placeholder="t('chat.form.optional')" clearable />
      </NFormItem>
      <NFormItem :label="t('chat.form.schedule')">
        <div class="flex w-full flex-wrap items-center gap-3">
          <CASegmented v-model="model.frequency" :options="frequencies" :label="t('chat.form.schedule')" />
          <NTimePicker v-model:formatted-value="model.time" format="HH:mm" value-format="HH:mm" :actions="['confirm']" class="w-32!" />
        </div>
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
