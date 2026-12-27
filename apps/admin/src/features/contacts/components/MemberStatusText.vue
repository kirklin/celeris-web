<script setup lang="ts">
import type { MemberStatus } from "@celeris/api/model";

defineProps<{
  status: MemberStatus;
}>();

const { t } = useI18n();

const LOOKS = {
  active: { tone: "success", icon: undefined },
  invited: { tone: "warning", icon: "icon-[ca--mail]" },
  suspended: { tone: "neutral", icon: "icon-[ca--lock]" },
} as const;
</script>

<template>
  <StatusText v-bind="LOOKS[status]" :text="t(`contacts.members.status.${status}`)" />
</template>
