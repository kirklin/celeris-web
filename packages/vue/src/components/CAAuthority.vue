<script setup lang="ts">
import { usePermission } from "../permission";

defineProps<{
  /**
   * The role or the permission code somebody needs to see the content, depending on the permission mode of the app.
   * Several values mean any of them.
   * 查看内容所需的角色或权限码，取决于应用的权限模式。传入多个值时，满足任意一个即可。
   */
  value?: string | string[];
}>();

const hasPermission = usePermission();
</script>

<template>
  <!-- Only show the slot content if the current user has permission -->
  <!-- 只有当前用户拥有权限时，才显示插槽内容 -->
  <slot v-if="hasPermission(value)" />
</template>
