import type { App } from "vue";
import type { I18n, I18nOptions } from "vue-i18n";
import { deepMerge } from "@celeris/utils";
import { createI18n } from "vue-i18n";
import { LocalesConfiguration } from "./config";

// eslint-disable-next-line import/no-mutable-exports
export let i18n: I18n<any, any, any, string, false>;

async function createI18nOptions(): Promise<I18nOptions> {
  return deepMerge({
    legacy: false,
    locale: LocalesConfiguration.locale,
    fallbackLocale: LocalesConfiguration.fallbackLocale,
    messages: await LocalesConfiguration.messagesHandler(),
  }, LocalesConfiguration.otherOptions);
}
export async function setupI18n(app: App) {
  const options = await createI18nOptions();
  i18n = createI18n<false>(options as I18nOptions & { legacy: false }) as typeof i18n;
  app.use(i18n);
}
