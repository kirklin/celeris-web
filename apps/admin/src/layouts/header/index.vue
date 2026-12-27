<script setup lang="ts">
import { useAppSetting, useHeaderSetting } from "~/composables";
import Breadcrumb from "~/layouts/header/components/Breadcrumb.vue";
import CollapseButton from "~/layouts/header/components/CollapseButton.vue";
import FullScreenButton from "~/layouts/header/components/FullScreenButton.vue";
import LocaleSwitcher from "~/layouts/header/components/LocaleSwitcher.vue";
import SearchAnyWhere from "~/layouts/header/components/SearchAnyWhere.vue";
import UserInfoButton from "~/layouts/header/components/UserInfoButton.vue";
import SettingButton from "~/layouts/setting/index.vue";
import LayoutTabs from "~/layouts/tabs/index.vue";

defineOptions({
  name: "HeaderLayout",
});

const { getShouldShowBreadCrumb, getShouldShowSettingButton } = useAppSetting();
const { getShouldShowFullScreen, getShouldShowSearch } = useHeaderSetting();
</script>

<template>
  <div class="flex h-16 items-center gap-2 px-2 md:(gap-4 px-4)">
    <CollapseButton class="shrink-0" />
    <Breadcrumb v-if="getShouldShowBreadCrumb" class="shrink-0 <xl:hidden" />
    <LayoutTabs class="flex-1 min-w-0 <lg:invisible" />
    <div class="flex items-center gap-2 shrink-0">
      <SearchAnyWhere v-if="getShouldShowSearch" />
      <FullScreenButton v-if="getShouldShowFullScreen" class="<sm:hidden" />
      <LocaleSwitcher />
      <SettingButton v-if="getShouldShowSettingButton" />
    </div>
    <UserInfoButton class="shrink-0" />
  </div>
</template>
