<script setup lang="ts">
import type { NoticeChannel, NoticeEvent, OrganizationSettings } from "@celeris/api/model";
import { useSaveSettings } from "../useSaveSettings";

const { settings } = defineProps<{
  settings: OrganizationSettings;
}>();

const { t } = useI18n();
const { isSaving, save } = useSaveSettings();

const CHANNELS: NoticeChannel[] = ["app", "email", "sms"];
const events = computed(() => Object.keys(settings.notices) as NoticeEvent[]);

function toggle(event: NoticeEvent, channel: NoticeChannel, isOn: boolean) {
  const channels = settings.notices[event].filter(item => item !== channel);
  save({ notices: { ...settings.notices, [event]: isOn ? [...channels, channel] : channels } });
}
</script>

<template>
  <PageSection :title="t('organization.notices.title')" :description="t('organization.notices.hint')">
    <div class="overflow-x-auto">
      <table class="w-full border-collapse text-left">
        <thead>
          <tr class="border-b border-border text-muted-foreground">
            <th scope="col" class="h-10 pr-3 font-normal">
              {{ t("organization.notices.event") }}
            </th>
            <th v-for="channel in CHANNELS" :key="channel" scope="col" class="w-14 px-1 text-center font-normal whitespace-nowrap md:w-24">
              {{ t(`organization.notices.channels.${channel}`) }}
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="event in events" :key="event" class="border-b border-border last:border-b-0">
            <th scope="row" class="py-3 pr-3 font-normal">
              {{ t(`organization.notices.events.${event}.title`) }}
              <span class="block text-sm text-muted-foreground">{{ t(`organization.notices.events.${event}.hint`) }}</span>
            </th>
            <td v-for="channel in CHANNELS" :key="channel" class="px-1 text-center">
              <!-- Security notices always reach the people in the app. 安全通知始终会在应用内发送 -->
              <NCheckbox
                :checked="settings.notices[event].includes(channel)"
                :disabled="isSaving || (event === 'security' && channel === 'app')"
                :aria-label="`${t(`organization.notices.events.${event}.title`)} ${t(`organization.notices.channels.${channel}`)}`"
                @update:checked="(isOn: boolean) => toggle(event, channel, isOn)"
              />
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </PageSection>
</template>
