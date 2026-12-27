<script setup lang="ts">
import type { OrganizationSettings } from "@celeris/api/model";
import { useSaveSettings } from "../useSaveSettings";
import SettingRow from "./SettingRow.vue";

type Security = OrganizationSettings["security"];

const { settings } = defineProps<{
  settings: OrganizationSettings;
}>();

const { t } = useI18n();
const message = useMessage();
const { isSaving, save } = useSaveSettings();

const security = computed(() => settings.security);

const strengthOptions = computed(() => (["low", "medium", "high"] as const).map(value => ({ value, label: t(`organization.security.strengths.${value}`) })));
const sessionOptions = computed(() => [1, 7, 30, 90].map(value => ({ value, label: t("organization.security.days", { count: value }) })));

// Every change is saved right away, so there is nothing to forget
// 每项修改立即保存，不需要再点击保存按钮
function change(changes: Partial<Security>) {
  save({ security: { ...security.value, ...changes } });
}

const IP_PATTERN = /^(?:(?:25[0-5]|2[0-4]\d|1?\d?\d)(?:\.(?!$|\/)|(?=$|\/))){4}(?:\/(?:3[0-2]|[12]?\d))?$/;

function changeIps(ips: string[]) {
  const invalid = ips.find(ip => !IP_PATTERN.test(ip));
  if (invalid) {
    message.error(t("organization.security.ipInvalid", { ip: invalid }));
    return;
  }
  change({ allowedIps: [...new Set(ips)] });
}
</script>

<template>
  <div class="flex flex-col gap-3 md:gap-4">
    <PageSection :title="t('organization.security.login')">
      <SettingRow :title="t('organization.security.twoFactor')" :description="t('organization.security.twoFactorHint')">
        <NSwitch :value="security.isTwoFactorRequired" :disabled="isSaving" :aria-label="t('organization.security.twoFactor')" @update:value="(isTwoFactorRequired: boolean) => change({ isTwoFactorRequired })" />
      </SettingRow>
      <SettingRow :title="t('organization.security.passwordStrength')" :description="t(`organization.security.strengthHints.${security.passwordStrength}`)">
        <CASegmented :model-value="security.passwordStrength" :options="strengthOptions" :label="t('organization.security.passwordStrength')" @update:model-value="passwordStrength => change({ passwordStrength })" />
      </SettingRow>
      <SettingRow :title="t('organization.security.session')" :description="t('organization.security.sessionHint')">
        <NSelect :value="security.sessionDays" :options="sessionOptions" class="w-32!" :aria-label="t('organization.security.session')" @update:value="(sessionDays: number) => change({ sessionDays })" />
      </SettingRow>
      <SettingRow :title="t('organization.security.allowedIps')" :description="t('organization.security.allowedIpsHint')">
        <NDynamicTags :value="security.allowedIps" :input-props="{ placeholder: '192.0.2.1' }" class="w-full" @update:value="(ips: string[]) => changeIps(ips)" />
      </SettingRow>
    </PageSection>

    <PageSection :title="t('organization.security.data')">
      <SettingRow :title="t('organization.security.watermark')" :description="t('organization.security.watermarkHint')">
        <NSwitch :value="security.hasWatermark" :disabled="isSaving" :aria-label="t('organization.security.watermark')" @update:value="(hasWatermark: boolean) => change({ hasWatermark })" />
      </SettingRow>
      <SettingRow :title="t('organization.security.sharing')" :description="t('organization.security.sharingHint')">
        <NSwitch :value="security.canShareOutside" :disabled="isSaving" :aria-label="t('organization.security.sharing')" @update:value="(canShareOutside: boolean) => change({ canShareOutside })" />
      </SettingRow>
    </PageSection>
  </div>
</template>
