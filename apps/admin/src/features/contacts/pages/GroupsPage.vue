<script setup lang="ts">
import type { Group } from "@celeris/api/model";
import { useOrganizationStore } from "~/stores/organization";
import GroupCard from "../components/GroupCard.vue";
import GroupDetail from "../components/GroupDetail.vue";
import GroupFormDialog from "../components/GroupFormDialog.vue";

type GroupFilter = "all" | "joined" | "owned";

const { t } = useI18n();
const organizationStore = useOrganizationStore();

const keyword = ref("");
const filter = ref<GroupFilter>("all");
const filterOptions = computed(() => (["all", "joined", "owned"] as const).map(value => ({ value, label: t(`contacts.groups.filters.${value}`) })));

const results = computed(() => {
  const text = keyword.value.trim().toLowerCase();
  return organizationStore.groups.filter(group => matchesFilter(group) && `${group.name} ${group.description}`.toLowerCase().includes(text));
});

function matchesFilter({ ownerId, memberIds }: Group): boolean {
  const userId = organizationStore.currentMember?.id ?? "";
  return filter.value === "all" || (filter.value === "owned" ? ownerId === userId : memberIds.includes(userId));
}

const openedId = ref<string>();
const isDetailOpen = ref(false);
function openDetail(id: string) {
  openedId.value = id;
  isDetailOpen.value = true;
}

const editedGroup = shallowRef<Group>();
const isFormOpen = ref(false);
function openForm(group?: Group) {
  editedGroup.value = group;
  isDetailOpen.value = false;
  isFormOpen.value = true;
}
</script>

<template>
  <PageContainer>
    <PageSection>
      <div class="flex flex-wrap items-center gap-3">
        <CASegmented v-model="filter" :options="filterOptions" :label="t('contacts.groups.filter')" />
        <NInput v-model:value="keyword" :placeholder="t('contacts.groups.search')" clearable class="md:max-w-60">
          <template #prefix>
            <CAIcon icon="icon-[ca--search]" class="text-base! text-subtle-foreground" />
          </template>
        </NInput>
        <NButton type="primary" class="max-md:w-full md:ml-auto" @click="openForm()">
          <template #icon>
            <CAIcon icon="icon-[ca--plus]" class="text-base!" />
          </template>
          {{ t("contacts.groups.create") }}
        </NButton>
      </div>
    </PageSection>

    <ul class="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4 2xl:grid-cols-3">
      <li v-for="group in results" :key="group.id">
        <GroupCard :group="group" @open="openDetail(group.id)" />
      </li>
    </ul>
    <NEmpty v-if="!results.length && !organizationStore.isPending" :description="t(keyword ? 'common.noResults' : 'contacts.groups.empty')" class="py-16" />

    <NDrawer v-model:show="isDetailOpen" :width="400">
      <GroupDetail v-if="openedId" :group-id="openedId" @edit="openForm" @closed="isDetailOpen = false" />
    </NDrawer>
    <GroupFormDialog v-model:show="isFormOpen" :group="editedGroup" />
  </PageContainer>
</template>
