<script lang="ts" setup>
import ToolTipper from "~/component/ActionIcon/src/ToolTipper.vue";
import PageWrapper from "~/component/PageWrapper/src/PageWrapper.vue";
import { useRoleLabel } from "~/composables";
import { useUserStore } from "~/store/modules/user";

const ROLE_ICON = "tabler:user";
const MAIL_ICON = "tabler:mail";
const PHONE_ICON = "tabler:phone";

const tabActive = ref("settings");
const userStore = useUserStore();
const userInfo = computed(() => userStore.getUserInfo);
const { t } = useI18n();
const { getRoleLabel } = useRoleLabel();
</script>

<template>
  <PageWrapper>
    <NCard class="header flex flex-col" :content-style="{ padding: 0 }">
      <div class="user-info flex flex-wrap gap-8 p-8 pb-6 border-b border-solid border-[var(--divider-color)]">
        <div class="avatar relative h-24">
          <NAvatar round :src="userInfo?.avatarUrl" :size="80" />
        </div>
        <div class="info grow flex flex-col justify-center">
          <div class="name mb-4">
            <h1 class="lg:text-2xl md:text-lg sm:text-base font-bold">
              {{ userInfo?.fullName }}
            </h1>
          </div>
          <NSpace size="large">
            <ToolTipper :tooltip-text="t('page.profile.roles')" placement="top">
              <div class="tooltip-wrap flex items-center">
                <CAIcon :name="ROLE_ICON" />
                <span class="line-height-1 ml-2">{{ getRoleLabel(userInfo?.roles) }}</span>
              </div>
            </ToolTipper>
            <ToolTipper :tooltip-text="t('page.profile.email')" placement="top">
              <div class="tooltip-wrap flex items-center">
                <CAIcon :name="MAIL_ICON" />
                <span class="line-height-1 ml-2">{{ userInfo?.email }}</span>
              </div>
            </ToolTipper>
            <ToolTipper :tooltip-text="t('page.profile.phone')" placement="top">
              <div class="tooltip-wrap flex items-center">
                <CAIcon :name="PHONE_ICON" />
                <span class="line-height-1 ml-2">{{ userInfo?.phone }}</span>
              </div>
            </ToolTipper>
          </NSpace>
        </div>
      </div>
      <div class="section-selector p-5 md:p-6 pt-0">
        <NTabs v-model:value="tabActive">
          <NTab name="settings">
            {{ t('page.profile.settings') }}
          </NTab>
        </NTabs>
      </div>
    </NCard>
    <div class="main mt-8">
      <NTabs v-model:value="tabActive" :tab-style="{ display: 'none' }" animated>
        <NTabPane name="settings">
          <NEmpty :description="t('page.profile.noSettings')" />
        </NTabPane>
      </NTabs>
    </div>
  </PageWrapper>
</template>

<style scoped>
</style>
