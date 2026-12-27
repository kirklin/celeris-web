<script setup lang="ts">
import { HttpStatusConstants, PageConstants } from "@celeris/constants";
import { getFailureMessage } from "@celeris/request";
import PageWrapper from "~/component/PageWrapper/src/PageWrapper.vue";
import { useAppSetting } from "~/composables";

const props = withDefaults(defineProps<exceptionProps>(), {
  status: HttpStatusConstants.NotFound,
});

enum StatusType {
  Error = "error",
  Info = "info",
  Success = "success",
  Warning = "warning",
}
interface exceptionProps {
  status?: number;
  title?: string;
  description?: string;
}
const router = useRouter();
const { t } = useI18n();
const { getLocale } = useAppSetting();
const statusType = computed(() => getStatusType(props.status));
const resultTitle = computed(() => {
  // The message follows the language, which has to be tracked here
  // 文字跟随语言变化，需要在此处建立依赖
  void getLocale.value;
  return props.title ?? `${props.status} ${getFailureMessage(props.status)}`;
});

function getStatusType(status: number): StatusType {
  if (status >= 500) {
    return StatusType.Error;
  } else if (status >= 400) {
    return StatusType.Error;
  } else if (status >= 300) {
    return StatusType.Warning;
  } else if (status >= 200) {
    return StatusType.Success;
  } else {
    return StatusType.Info;
  }
}
</script>

<template>
  <PageWrapper>
    <NResult class="p-4" :status="statusType" :title="resultTitle" :description="description" size="large">
      <template #footer>
        <NSpace justify="center">
          <NButton type="primary" @click="router.push(PageConstants.BASE_HOME)">
            {{ t('common.backHome') }}
          </NButton>
          <NButton @click="router.back()">
            {{ t('common.goBack') }}
          </NButton>
        </NSpace>
      </template>
    </NResult>
  </PageWrapper>
</template>
