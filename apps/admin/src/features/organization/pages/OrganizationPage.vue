<script setup lang="ts">
import { useOrganizationStore } from "~/stores/organization";
import AdminSettings from "../components/AdminSettings.vue";
import NoticeSettings from "../components/NoticeSettings.vue";
import ProfileSettings from "../components/ProfileSettings.vue";
import SecuritySettings from "../components/SecuritySettings.vue";

const { t } = useI18n();
const organizationStore = useOrganizationStore();
const { settings, members, departments } = storeToRefs(organizationStore);

const tabs = { profile: ProfileSettings, security: SecuritySettings, notices: NoticeSettings, admins: AdminSettings };
const tab = ref<keyof typeof tabs>("profile");
</script>

<template>
  <PageContainer>
    <template v-if="settings">
      <PageSection class="pb-0!">
        <div class="flex items-center gap-4">
          <NameAvatar :name="settings.profile.name" :size="56" is-group />
          <div class="min-w-0">
            <h1 class="truncate text-xl font-medium">
              {{ settings.profile.name }}
            </h1>
            <p class="truncate text-muted-foreground">
              {{ t("organization.summary", { members: members.length, departments: departments.length - 1 }) }}
            </p>
          </div>
        </div>
        <NTabs v-model:value="tab" type="line" class="mt-3 [&_.ca-tabs-nav]:border-0!">
          <NTab v-for="(_, name) in tabs" :key="name" :name="name">
            {{ t(`organization.tabs.${name}`) }}
          </NTab>
        </NTabs>
      </PageSection>
      <component :is="tabs[tab]" :settings="settings" />
    </template>
  </PageContainer>
</template>
