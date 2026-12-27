<script setup lang="ts">
import type { ModelPerformance } from "@celeris/api/model";
import { useQuery } from "@tanstack/vue-query";
import { createColumnHelper, tableFeatures, useTable } from "@tanstack/vue-table";
import { api } from "~/shared/api";
import { useFormatMetric } from "../useFormatMetric";

const { t } = useI18n();
const { formatMetric } = useFormatMetric();
const { data, isPending } = useQuery(api.queries.apiUsage());

const maxCalls = computed(() => Math.max(...data.value?.models.map(({ calls }) => calls) ?? [], 1));

const features = tableFeatures({});
const columnHelper = createColumnHelper<typeof features, ModelPerformance>();
const columns = columnHelper.columns([
  columnHelper.accessor("model", {
    header: () => t("dashboard.model"),
    cell: info => h("span", { class: "whitespace-nowrap" }, info.getValue()),
  }),
  columnHelper.accessor("calls", {
    header: () => t("dashboard.calls"),
    cell: info => renderCalls(info.getValue()),
  }),
  columnHelper.accessor("responseTime", {
    header: () => t("dashboard.responseTime"),
    cell: info => `${formatMetric(info.getValue(), "count")} ms`,
  }),
  columnHelper.accessor("errorRate", {
    header: () => t("dashboard.errorRate"),
    cell: info => formatMetric(info.getValue(), "percent"),
  }),
  columnHelper.accessor("satisfaction", {
    header: () => t("dashboard.metrics.satisfaction"),
    cell: info => formatMetric(info.getValue(), "percent"),
  }),
]);

const table = useTable({
  features,
  columns,
  get data() {
    return data.value?.models ?? [];
  },
});

// The bar shows at a glance which model is used the most
// 条形可以直观显示哪个模型使用最多
function renderCalls(calls: number) {
  return h("div", { class: "flex items-center gap-3" }, [
    h("span", { class: "w-14 tabular-nums" }, formatMetric(calls, "count")),
    h("span", { class: "h-1.5 w-24 rounded-full bg-sunken max-md:hidden" }, [
      h("span", { class: "block h-full rounded-full bg-primary", style: { width: `${calls / maxCalls.value * 100}%` } }),
    ]),
  ]);
}
</script>

<template>
  <PageSection :title="t('dashboard.models')">
    <template v-if="data" #extra>
      <dl class="flex gap-6">
        <div class="flex gap-2">
          <dt class="text-muted-foreground">
            {{ t("dashboard.balance") }}
          </dt>
          <dd>{{ formatMetric(data.balance, "currency", data.currency) }}</dd>
        </div>
        <div class="flex gap-2">
          <dt class="text-muted-foreground">
            {{ t("dashboard.errorsToday") }}
          </dt>
          <dd>{{ data.errors }}</dd>
        </div>
      </dl>
    </template>
    <NSkeleton v-if="isPending" text :repeat="4" />
    <CATable v-else :table="table" />
  </PageSection>
</template>
