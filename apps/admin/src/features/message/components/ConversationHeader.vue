<script setup lang="ts">
import { useMessageStore } from "~/stores/message";
import { useOrganizationStore } from "~/stores/organization";
import { useMessageView } from "../useMessageView";
import ConversationAvatar from "./ConversationAvatar.vue";
import MessageSearch from "./MessageSearch.vue";

defineProps<{
  hasBackButton: boolean;
}>();

const isInfoOpen = defineModel<boolean>("isInfoOpen", { required: true });

const { t } = useI18n();
const messageStore = useMessageStore();
const { getDepartmentName } = useOrganizationStore();
const { current, members, getName, typingMembers } = useMessageView();

const subtitle = computed(() => {
  const { id, type } = current.value!;
  const typingName = typingMembers.value[id];
  if (typingName) {
    return t("message.memberTyping", { name: typingName });
  }
  if (type === "group") {
    return t("message.memberCount", { count: members.value.length });
  }
  const member = members.value[0];
  return member ? `${getDepartmentName(member.departmentId)} · ${member.title}` : t("message.botHint");
});
</script>

<template>
  <header v-if="current">
    <div class="flex h-14 items-center gap-1 border-b border-border px-3 md:px-4">
      <CAIconButton v-if="hasBackButton" :label="t('message.backToList')" icon="icon-[ca--chevron-left]" class="-ml-1.5" @click="messageStore.open()" />
      <div class="flex min-w-0 flex-1 items-center gap-3">
        <ConversationAvatar :conversation="current" :size="32" />
        <div class="min-w-0">
          <h1 class="flex items-center gap-1.5 leading-tight font-medium">
            <span class="truncate">{{ getName(current) }}</span>
            <CAIcon v-if="current.isMuted" icon="icon-[ca--bell-off]" class="text-sm! text-subtle-foreground" />
          </h1>
          <p class="truncate text-xs text-muted-foreground" aria-live="polite">
            {{ subtitle }}
          </p>
        </div>
      </div>
      <MessageSearch />
      <CAIconButton :label="t('message.info')" icon="icon-[ca--sidebar-right]" :aria-expanded="isInfoOpen" @click="isInfoOpen = !isInfoOpen" />
    </div>
    <button v-if="current.announcement" type="button" class="flex w-full items-center gap-2 border-b border-border px-4 py-2 text-left text-sm transition-colors hover:bg-hover" @click="isInfoOpen = true">
      <CAIcon icon="icon-[ca--megaphone]" class="text-base! text-warning" />
      <span class="truncate text-muted-foreground">{{ current.announcement }}</span>
    </button>
  </header>
</template>
