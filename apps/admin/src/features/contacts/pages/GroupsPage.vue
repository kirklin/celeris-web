<script setup lang="ts">
import type { Group } from "@celeris/api/model";
import { useOrganizationStore } from "~/stores/organization";
import GroupDetail from "../components/GroupDetail.vue";
import GroupFormDialog from "../components/GroupFormDialog.vue";
import GroupItem from "../components/GroupItem.vue";

const FILTERS = ["all", "joined", "owned"] as const;
type GroupFilter = typeof FILTERS[number];

const { t } = useI18n();
const organizationStore = useOrganizationStore();

const keyword = ref("");
const filter = ref<GroupFilter>("all");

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
  <PagePanel :title="t('contacts.groups.title')">
    <template #actions>
      <NButton type="primary" @click="openForm()">
        <template #icon>
          <CAIcon icon="icon-[ca--plus]" class="text-base!" />
        </template>
        {{ t("contacts.groups.create") }}
      </NButton>
    </template>
    <template #tabs>
      <NTabs v-model:value="filter" type="line" :aria-label="t('contacts.groups.filter')" class="[&_.ca-tabs-nav]:border-0!">
        <NTab v-for="name in FILTERS" :key="name" :name="name">
          {{ t(`contacts.groups.filters.${name}`) }}
        </NTab>
      </NTabs>
    </template>

    <NInput v-model:value="keyword" :placeholder="t('contacts.groups.search')" clearable class="md:max-w-60">
      <template #prefix>
        <CAIcon icon="icon-[ca--search]" class="text-base! text-subtle-foreground" />
      </template>
    </NInput>
    <ul class="divide-y divide-border md:-mx-3">
      <li v-for="group in results" :key="group.id">
        <GroupItem :group="group" @open="openDetail(group.id)" />
      </li>
    </ul>
    <NEmpty v-if="!results.length && !organizationStore.isPending" :description="t(keyword ? 'common.noResults' : 'contacts.groups.empty')" class="py-16" />

    <NDrawer v-model:show="isDetailOpen" :width="400">
      <GroupDetail v-if="openedId" :group-id="openedId" @edit="openForm" @closed="isDetailOpen = false" />
    </NDrawer>
    <GroupFormDialog v-model:show="isFormOpen" :group="editedGroup" />
  </PagePanel>
</template>
