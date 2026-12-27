import { createAppI18n } from "@celeris/vue";
import { collectMessages } from "~/app/locales";

export const i18n = createAppI18n({ messages: collectMessages(), fallbackLocale: "en" });
