<script setup lang="ts">
import type { Group } from "@celeris/api/model";
import { useOrganizationStore } from "~/stores/organization";
import { useJoinGroup } from "../useJoinGroup";
import { useOpenConversation } from "../useOpenConversation";

const { group } = defineProps<{
  group: Group;
}>();

defineEmits<{
  open: [];
}>();

const { t } = useI18n();
const { getMemberName, currentMember } = useOrganizationStore();
const { openGroupConversation } = useOpenConversation();
const { isJoining, join } = useJoinGroup();

const isMember = computed(() => group.memberIds.includes(currentMember?.id ?? ""));
</script>

<template>
  <!-- The whole row opens the details, the button on top of it opens the conversation or joins the group -->
  <!-- 点击整行查看详情，点击其中的按钮打开会话或加入群组 -->
  <article class="relative flex items-center gap-3 rounded-lg py-3 transition-colors hover:bg-hover md:px-3">
    <NameAvatar :name="group.name" :size="40" is-group />
    <div class="min-w-0 flex-1">
      <h2 class="flex items-center gap-1.5">
        <button type="button" class="truncate text-left after:absolute after:inset-0 after:rounded-lg" @click="$emit('open')">
          {{ group.name }}
        </button>
        <CAIcon v-if="!group.isPublic" icon="icon-[ca--lock]" class="text-sm! text-subtle-foreground" />
      </h2>
      <p class="truncate text-sm text-muted-foreground">
        {{ group.description || t("contacts.groups.noDescription") }}
      </p>
    </div>
    <div class="flex w-40 shrink-0 items-center gap-2 max-md:hidden">
      <span class="flex -space-x-1.5">
        <NameAvatar v-for="id in group.memberIds.slice(0, 3)" :key="id" :name="getMemberName(id)" :size="24" class="ring-2 ring-panel" />
      </span>
      <span class="truncate text-sm text-muted-foreground">{{ t("contacts.groups.memberCount", { count: group.memberIds.length }) }}</span>
    </div>
    <div class="flex w-22 shrink-0 justify-end">
      <NButton v-if="isMember" size="small" secondary class="relative" @click="openGroupConversation(group.id)">
        {{ t("contacts.sendMessage") }}
      </NButton>
      <NButton v-else-if="group.isPublic" size="small" type="primary" secondary class="relative" :loading="isJoining" @click="join(group)">
        {{ t("contacts.groups.join") }}
      </NButton>
    </div>
  </article>
</template>
