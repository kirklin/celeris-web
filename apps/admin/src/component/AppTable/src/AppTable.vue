<script setup lang="ts">
import type { Table_Core } from "@tanstack/vue-table";
import { FlexRender } from "@tanstack/vue-table";

defineProps<{
  // The table only uses the core API, so it takes a table with any set of features
  // 只用到核心接口，因此可以接收启用了任意功能的表格
  table: Table_Core<any, any>;
}>();
</script>

<template>
  <NTable :bordered="true" :single-line="false" striped>
    <thead>
      <tr
        v-for="headerGroup in table.getHeaderGroups()"
        :key="headerGroup.id"
      >
        <th
          v-for="(header) in headerGroup.headers"
          :key="header.id"
          :colspan="header.colSpan"
          class="font-bold!"
          scope="col"
        >
          <FlexRender :header="header" />
        </th>
      </tr>
    </thead>
    <tbody>
      <tr
        v-for="row in table.getRowModel().rows"
        :key="row.id"
      >
        <td
          v-for="(cell) in row.getAllCells()"
          :key="cell.id"
        >
          <div>
            <div>
              <FlexRender :cell="cell" />
            </div>
          </div>
        </td>
      </tr>
      <tr v-if="table.getRowModel().rows.length === 0">
        <td
          :colspan="table.getAllColumns().length"
        >
          <NEmpty />
        </td>
      </tr>
    </tbody>
  </NTable>
</template>
