<script setup lang="ts">
import type { Member, MemberStatus } from "@celeris/api/model";
import { createPaginatedRowModel, rowPaginationFeature, rowSelectionFeature, tableFeatures, useTable } from "@tanstack/vue-table";
import { getDepartmentIds, useOrganizationStore } from "~/stores/organization";
import DepartmentTree from "../components/DepartmentTree.vue";
import MemberActions from "../components/MemberActions.vue";
import MemberDetail from "../components/MemberDetail.vue";
import MemberFormDialog from "../components/MemberFormDialog.vue";
import MemberSelectionBar from "../components/MemberSelectionBar.vue";
import { useMemberColumns } from "../useMemberColumns";

const { t } = useI18n();
const { isMobile } = useScreen();
const organizationStore = useOrganizationStore();

const departmentId = ref<string>();
const keyword = ref("");
const status = ref<MemberStatus | null>(null);
const statusOptions = computed(() => (["active", "invited", "suspended"] as const).map(value => ({ value, label: t(`contacts.members.status.${value}`) })));

const results = computed(() => {
  // A department includes the ones below it
  // 选择部门时包含其下级部门
  const departmentIds = departmentId.value && getDepartmentIds(organizationStore.departments, departmentId.value);
  const text = keyword.value.trim().toLowerCase();
  return organizationStore.members.filter(member =>
    (!departmentIds || departmentIds.includes(member.departmentId))
    && (!status.value || member.status === status.value)
    && `${member.name} ${member.title} ${member.email} ${member.phone.replaceAll(" ", "")}`.toLowerCase().includes(text));
});

// Only the registered features end up in the bundle
// 只有注册过的功能才会打包
const features = tableFeatures({
  rowPaginationFeature,
  rowSelectionFeature,
  paginatedRowModel: createPaginatedRowModel(),
});
const table = useTable({
  features,
  columns: useMemberColumns<typeof features>({
    onOpen: openDetail,
    renderActions: member => h(MemberActions, { member, onEdit: () => openForm(member) }),
  }),
  getRowId: member => member.id,
  // Removing or suspending oneself would lock the user out
  // 不能选择自己，否则可能将自己移除或停用
  enableRowSelection: row => row.original.id !== organizationStore.currentMember?.id,
  get data() {
    return results.value;
  },
});

const pagination = computed(() => table.atoms.pagination.get());
const selectedIds = computed(() => Object.keys(table.atoms.rowSelection.get()));

// Another list starts from its first page, with nothing chosen that is out of sight
// 筛选条件变化后回到第一页，并清除已不可见的选择
watch([departmentId, keyword, status], () => {
  table.setPageIndex(0);
  table.resetRowSelection(true);
});

const openedId = ref<string>();
const isDetailOpen = ref(false);
function openDetail(member: Member) {
  openedId.value = member.id;
  isDetailOpen.value = true;
}

const editedMember = shallowRef<Member>();
const isFormOpen = ref(false);
function openForm(member?: Member) {
  editedMember.value = member;
  isDetailOpen.value = false;
  isFormOpen.value = true;
}
</script>

<template>
  <PageContainer>
    <!-- Where to look on the left, who is there on the right -->
    <!-- 左侧选择部门，右侧显示其中的成员 -->
    <div class="flex items-start gap-3 md:gap-4">
      <PageSection class="sticky top-0 w-56 shrink-0 p-3! max-lg:hidden">
        <DepartmentTree v-model="departmentId" />
      </PageSection>

      <PageSection class="flex-1">
        <div class="mb-3 flex flex-wrap items-center gap-3">
          <NInput v-model:value="keyword" :placeholder="t('contacts.members.search')" clearable class="md:max-w-60">
            <template #prefix>
              <CAIcon icon="icon-[ca--search]" class="text-base! text-subtle-foreground" />
            </template>
          </NInput>
          <DepartmentTree v-model="departmentId" is-select :placeholder="t('contacts.members.allDepartments')" class="max-md:flex-1 md:w-40! lg:hidden!" />
          <NSelect v-model:value="status" :options="statusOptions" :placeholder="t('contacts.members.allStatuses')" clearable class="max-md:flex-1 md:w-32!" />
          <NButton type="primary" class="max-md:w-full md:ml-auto" @click="openForm()">
            <template #icon>
              <CAIcon icon="icon-[ca--plus]" class="text-base!" />
            </template>
            {{ t("contacts.members.add") }}
          </NButton>
        </div>

        <MemberSelectionBar v-if="selectedIds.length" :member-ids="selectedIds" class="mb-2" @clear="table.resetRowSelection(true)" />
        <CATable :table="table" />
        <NPagination
          v-if="results.length"
          :page="pagination.pageIndex + 1"
          :page-size="pagination.pageSize"
          :page-count="table.getPageCount()"
          :page-sizes="[10, 20, 50]"
          :page-slot="isMobile ? 5 : 9"
          :show-size-picker="!isMobile"
          class="mt-4 justify-end"
          @update:page="(page: number) => table.setPageIndex(page - 1)"
          @update:page-size="(size: number) => table.setPageSize(size)"
        >
          <template v-if="!isMobile" #prefix>
            <span class="text-muted-foreground">{{ t("contacts.members.total", { count: results.length }) }}</span>
          </template>
          <template #prev>
            <CAIcon icon="icon-[ca--chevron-left]" class="text-base!" />
          </template>
          <template #next>
            <CAIcon icon="icon-[ca--chevron-right]" class="text-base!" />
          </template>
        </NPagination>
      </PageSection>
    </div>

    <NDrawer v-model:show="isDetailOpen" :width="400">
      <MemberDetail v-if="openedId" :member-id="openedId" @edit="openForm" />
    </NDrawer>
    <MemberFormDialog v-model:show="isFormOpen" :member="editedMember" :default-department-id="departmentId" />
  </PageContainer>
</template>
