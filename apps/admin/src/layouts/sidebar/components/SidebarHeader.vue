<script lang="ts" setup>
import { useAppSetting, useGlobSetting } from "~/composables";

defineOptions({
  name: "SidebarHeader",
});

const props = defineProps<{
  collapsed?: boolean;
}>();
const { collapsed } = toRefs(props);

const { getShouldShowLogo } = useAppSetting();
const { APP_TITLE: applicationName } = useGlobSetting();
</script>

<template>
  <div v-if="getShouldShowLogo" class="my-auto flex h-16">
    <CAAppLogo :display-title="!collapsed" :application-name="applicationName" />
  </div>
</template>

<style scoped>
</style>
