<script setup lang="ts">
import type { ApprovalStatus } from "@celeris/api/model";

defineProps<{
  status: ApprovalStatus;
}>();

const { t } = useI18n();

const TONES = { pending: "warning", approved: "success", rejected: "error", withdrawn: "neutral" } as const;
</script>

<template>
  <StatusText :tone="TONES[status]" :text="t(`approvalRequest.status.${status}`)" />
</template>
