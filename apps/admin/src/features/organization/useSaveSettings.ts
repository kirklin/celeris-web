import type { OrganizationSettings } from "@celeris/api/model";
import { useOrganizationStore } from "~/stores/organization";

/**
 * Save one part of the settings and tell the user. Resolves to whether it worked.
 * 保存部分设置并提示用户，返回是否保存成功
 */
export function useSaveSettings() {
  const { t } = useI18n();
  const message = useMessage();
  const { saveSettings } = useOrganizationStore();
  const isSaving = ref(false);

  async function save(changes: Partial<OrganizationSettings>): Promise<boolean> {
    isSaving.value = true;
    try {
      await saveSettings(changes);
      message.success(t("common.saveSuccess"));
      return true;
    } catch {
      // The request has already shown the error
      // 请求已显示错误信息
      return false;
    } finally {
      isSaving.value = false;
    }
  }

  return { isSaving, save };
}
