<script setup lang="ts">
import type { TreeOption } from "naive-ui";
import { flattenToTree } from "@celeris/core/utils";
import { renderIcon } from "@celeris/vue";
import { getDepartmentIds, useOrganizationStore } from "~/stores/organization";

defineProps<{
  // A select instead of a tree, for narrow screens
  // 以下拉选择代替树，用于较窄的屏幕
  isSelect?: boolean;
  placeholder?: string;
}>();

const departmentId = defineModel<string>();

const organizationStore = useOrganizationStore();

const options = computed(() => {
  const { departments, members } = organizationStore;
  return withoutEmptyChildren(flattenToTree<TreeOption>(departments.map(({ id, name, parentId }) => {
    const ids = getDepartmentIds(departments, id);
    return { id, parentId, key: id, label: name, count: members.filter(member => ids.includes(member.departmentId)).length };
  })));
});

// A department without departments below it has no arrow
// 没有下级部门时不显示展开箭头
function withoutEmptyChildren(nodes: TreeOption[]): TreeOption[] {
  return nodes.map(node => ({ ...node, children: node.children?.length ? withoutEmptyChildren(node.children) : undefined }));
}

function renderCount({ option }: { option: TreeOption }) {
  return h("span", { class: "text-sm text-subtle-foreground tabular-nums" }, String(option.count));
}
</script>

<template>
  <NTreeSelect
    v-if="isSelect"
    :value="departmentId"
    :options="options"
    :placeholder="placeholder"
    :render-switcher-icon="renderIcon('icon-[ca--chevron-right]')"
    default-expand-all
    clearable
    @update:value="(id: string | null) => departmentId = id ?? undefined"
  />
  <!-- Rendered once there is data, only then can everything be expanded. 有数据后再渲染，这样才能默认全部展开 -->
  <NTree
    v-else-if="options.length"
    :data="options"
    :selected-keys="departmentId ? [departmentId] : []"
    :render-suffix="renderCount"
    :render-switcher-icon="renderIcon('icon-[ca--chevron-right]')"
    :indent="16"
    default-expand-all
    block-line
    @update:selected-keys="([id]: string[]) => departmentId = id"
  />
</template>
