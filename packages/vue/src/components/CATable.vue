<script setup lang="ts">
import type { Table_Core } from "@tanstack/vue-table";
import { FlexRender } from "@tanstack/vue-table";
import { NEmpty } from "naive-ui";

defineProps<{
  /**
   * The table only uses the core API, so it takes a table with any set of features
   * 只用到核心接口，因此可以接收启用了任意功能的表格
   */
  table: Table_Core<any, any>;
}>();
</script>

<template>
  <div class="overflow-x-auto">
    <table class="w-full border-collapse text-left">
      <thead>
        <tr v-for="headerGroup in table.getHeaderGroups()" :key="headerGroup.id" class="border-b border-border">
          <th
            v-for="header in headerGroup.headers"
            :key="header.id"
            :colspan="header.colSpan"
            class="h-10 px-3 font-normal whitespace-nowrap text-muted-foreground"
            scope="col"
          >
            <FlexRender :header="header" />
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in table.getRowModel().rows" :key="row.id" class="border-b border-border transition-colors hover:bg-hover">
          <td v-for="cell in row.getAllCells()" :key="cell.id" class="h-11 px-3 py-2">
            <FlexRender :cell="cell" />
          </td>
        </tr>
        <tr v-if="table.getRowModel().rows.length === 0">
          <td :colspan="table.getAllColumns().length" class="py-12">
            <NEmpty />
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
