import { NInput } from "naive-ui";

/**
 * Ask for a name, for a new project or to rename something
 * 询问名称，用于创建项目或重命名
 */
export function useNameDialog() {
  const { t } = useI18n();
  const dialog = useDialog();

  return function openNameDialog({ title, value = "", save }: { title: string; value?: string; save: (name: string) => void }): void {
    const name = ref(value);
    const { destroy } = dialog.create({
      title,
      showIcon: false,
      content: () => h(NInput, {
        "value": name.value,
        "maxlength": 40,
        "autofocus": true,
        "aria-label": title,
        "onUpdate:value": (text: string) => {
          name.value = text;
        },
        "onKeydown": (event: KeyboardEvent) => {
          if (event.key === "Enter" && !event.isComposing) {
            submit();
            destroy();
          }
        },
      }),
      positiveText: t("common.save"),
      negativeText: t("common.cancel"),
      onPositiveClick: submit,
    });

    // An empty name changes nothing
    // 名称为空时不做修改
    function submit() {
      if (name.value.trim()) {
        save(name.value.trim());
      }
    }
  };
}
