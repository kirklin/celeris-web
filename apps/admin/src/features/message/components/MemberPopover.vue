<script setup lang="ts">
import { useMessageStore } from "~/stores/message";
import { useOrganizationStore } from "~/stores/organization";

const { memberId } = defineProps<{
  memberId?: string;
}>();

const { t } = useI18n();
const { copy } = useCopy();
const messageStore = useMessageStore();
const { getMember, getDepartmentName, currentMember } = useOrganizationStore();

const isOpen = ref(false);
const member = computed(() => getMember(memberId));

function openConversation() {
  isOpen.value = false;
  messageStore.openMember(memberId!);
}
</script>

<template>
  <NPopover v-if="member" v-model:show="isOpen" trigger="click" placement="right-start" :show-arrow="false" class="w-68! p-4!">
    <template #trigger>
      <button type="button" class="block rounded-full" :aria-label="member.name">
        <slot />
      </button>
    </template>
    <div class="mb-3 flex items-center gap-3">
      <NameAvatar :name="member.name" :size="44" />
      <div class="min-w-0">
        <p class="truncate font-medium">
          {{ member.name }}
        </p>
        <p class="truncate text-sm text-muted-foreground">
          {{ getDepartmentName(member.departmentId) }} · {{ member.title }}
        </p>
      </div>
    </div>
    <ul class="mb-3 flex flex-col gap-1">
      <li v-for="{ icon, value } in [{ icon: 'icon-[ca--mail]', value: member.email }, { icon: 'icon-[ca--phone]', value: member.phone }]" :key="icon" class="flex items-center gap-2">
        <CAIcon :icon="icon" class="text-base! text-muted-foreground" />
        <span class="min-w-0 flex-1 truncate">{{ value }}</span>
        <CAIconButton :label="t('common.copy')" icon="icon-[ca--copy]" class="size-7!" @click="copy(value)" />
      </li>
    </ul>
    <NButton v-if="member.id !== currentMember?.id" type="primary" block @click="openConversation">
      {{ t("message.sendMessage") }}
    </NButton>
  </NPopover>
  <slot v-else />
</template>
