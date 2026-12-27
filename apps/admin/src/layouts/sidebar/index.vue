<script setup lang="ts">
import MenuLayout from "~/layouts/sidebar/components/Menu.vue";
import SidebarFooter from "./components/SidebarFooter.vue";
import SidebarHeader from "./components/SidebarHeader.vue";

defineOptions({
  name: "SidebarLayout",
});

withDefaults(
  defineProps<{
    collapsed?: boolean;
  }>(),
  { collapsed: false },
);
</script>

<template>
  <aside
    id="sidebar"
    class="sidebar flex flex-col h-full"
    :class="{ collapsed, opened: !collapsed }"
  >
    <div class="sidebar-wrap grow flex flex-col">
      <SidebarHeader :collapsed="collapsed" />
      <NScrollbar>
        <MenuLayout :collapsed="collapsed" />
      </NScrollbar>
      <SidebarFooter :collapsed="collapsed" />
    </div>
  </aside>
</template>

<style scoped>

</style>
