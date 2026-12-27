import type { Attachment } from "./types";
import { formatFileSize } from "~/shared/formatFileSize";
import { useOrganizationStore } from "~/stores/organization";
import { filterMenuItems } from "./filterMenuItems";
import { findTrigger } from "./findTrigger";
import { MODELS, PERMISSION_MODES, useChat } from "./useChat";
import { useNameDialog } from "./useNameDialog";

export type MenuName = "all" | "projects" | "permission" | "skills" | "plugins" | "library" | "models";

export interface ComposerMenuItem {
  key: string;
  group: string;
  label: string;
  hint?: string;
  icon?: string;
  isChecked?: boolean;
  // Leads to another list
  // 打开下一级列表
  hasMore?: boolean;
  select: () => void;
}

interface MenuState {
  name: MenuName;
  // The list this one was opened from
  // 打开当前列表的上级列表
  parent?: MenuName;
  query: string;
  // Where the sign that opened the menu stands in the text. A menu opened by a button has a search field instead
  // 打开菜单的符号在文本中的位置；通过按钮打开时没有该位置，使用搜索框筛选
  start?: number;
}

/**
 * The list that opens inside the input box, for everything that can be added to or set for a task.
 * There is a single one: the button with the plus lists it all, the buttons next to it open one part of it.
 * 在输入框内部展开的列表，包含可以添加到任务的内容和任务设置。
 * 只有这一个菜单：加号按钮列出全部内容，旁边的按钮分别打开其中的一部分。
 */
export function useComposerMenu({ openFileDialog, focusInput }: { openFileDialog: () => void; focusInput: () => void }) {
  const { t } = useI18n();
  const { draft, skills, plugins, togglePlugin, library, projects, projectId, saveProject, permissionMode, model } = useChat();
  const organizationStore = useOrganizationStore();
  const openNameDialog = useNameDialog();

  const menu = ref<MenuState>();
  const activeIndex = ref(0);
  const hasSearchField = computed(() => menu.value !== undefined && menu.value.start === undefined);

  const getModelName = (name: string) => name === "auto" ? t("chat.autoModel") : name;

  function addAttachment(attachment: Attachment) {
    draft.value.attachments = [...draft.value.attachments.filter(({ id }) => id !== attachment.id), attachment];
  }

  const lists: Record<Exclude<MenuName, "all">, () => ComposerMenuItem[]> = {
    skills: () => skills.value.map(({ id, name, description, icon }) => ({
      key: id,
      group: t("chat.skill"),
      label: name,
      hint: description,
      icon,
      isChecked: draft.value.skillId === id,
      select: () => choose(() => {
        draft.value.skillId = draft.value.skillId === id ? undefined : id;
      }),
    })),
    // Several can be in use at once, so the list stays open
    // 可以同时使用多个插件，因此列表保持打开
    plugins: () => plugins.value.map(({ id, name, description, icon, isEnabled }) => ({
      key: id,
      group: t("chat.plugin"),
      label: name,
      hint: description,
      icon,
      isChecked: isEnabled,
      select: () => togglePlugin(id),
    })),
    library: () => library.value.map(file => ({
      key: file.id,
      group: t("chat.libraryTitle"),
      label: file.name,
      hint: formatFileSize(file.size ?? 0),
      icon: "icon-[ca--file]",
      select: () => choose(() => addAttachment(file)),
    })),
    projects: () => [
      ...projects.value.map(({ id, name }) => ({
        key: id,
        group: t("chat.project"),
        label: name,
        icon: "icon-[ca--folder]",
        isChecked: projectId.value === id,
        select: () => choose(() => {
          projectId.value = projectId.value === id ? undefined : id;
        }),
      })),
      {
        key: "create-project",
        group: t("chat.project"),
        label: t("chat.createProject"),
        icon: "icon-[ca--plus]",
        select: () => choose(() => openNameDialog({
          title: t("chat.createProject"),
          save: (name) => {
            projectId.value = saveProject(name);
          },
        })),
      },
    ],
    permission: () => PERMISSION_MODES.map(mode => ({
      key: mode,
      group: t("chat.permission"),
      label: t(`chat.permissionModes.${mode}.name`),
      hint: t(`chat.permissionModes.${mode}.description`),
      isChecked: permissionMode.value === mode,
      select: () => choose(() => {
        permissionMode.value = mode;
      }),
    })),
    models: () => MODELS.map(name => ({
      key: name,
      group: t("chat.model"),
      label: getModelName(name),
      hint: name === "auto" ? t("chat.autoModelHint") : undefined,
      isChecked: model.value === name,
      select: () => choose(() => {
        model.value = name;
      }),
    })),
  };

  // A group chat can be handed over as well, the assistant then reads what was said there
  // 群组也可以作为资料添加，助手会阅读其中的消息
  function listGroups(): ComposerMenuItem[] {
    const userId = organizationStore.currentMember?.id ?? "";
    return organizationStore.groups.filter(({ memberIds }) => memberIds.includes(userId)).map(({ id, name }) => ({
      key: `group-${id}`,
      group: t("chat.groupChats"),
      label: name,
      icon: "icon-[ca--users]",
      select: () => choose(() => addAttachment({ id: `group-${id}`, kind: "group", name })),
    }));
  }

  function listAll(isSearching: boolean): ComposerMenuItem[] {
    const upload: ComposerMenuItem = { key: "upload", group: t("chat.addContent"), label: t("chat.upload"), icon: "icon-[ca--upload]", select: () => choose(openFileDialog) };
    // A search goes through every list at once
    // 搜索时同时查找所有列表
    if (isSearching) {
      return [upload, ...lists.skills(), ...lists.plugins(), ...lists.projects(), ...listGroups(), ...lists.library()];
    }
    const createLink = (name: MenuName, label: string, icon: string): ComposerMenuItem =>
      ({ key: name, group: t("chat.addContent"), label, icon, hasMore: true, select: () => openMenu(name, "all") });
    return [
      upload,
      createLink("library", t("chat.selectFromLibrary"), "icon-[ca--book]"),
      createLink("skills", t("chat.skill"), "icon-[ca--layers]"),
      createLink("plugins", t("chat.plugin"), "icon-[ca--plugin]"),
      createLink("projects", t("chat.project"), "icon-[ca--folder]"),
      ...listGroups(),
    ];
  }

  const items = computed(() => {
    if (!menu.value) {
      return [];
    }
    const { name, query, start } = menu.value;
    // The @ sign is for whatever can be read: files and group chats
    // @ 用于添加可阅读的内容：资料和群组
    const list = name === "all" ? listAll(Boolean(query.trim())) : [...lists[name](), ...(name === "library" && start !== undefined ? listGroups() : [])];
    return filterMenuItems(list, query);
  });

  watch(() => [menu.value?.name, menu.value?.query], () => {
    activeIndex.value = 0;
  });

  function openMenu(name: MenuName, parent?: MenuName): void {
    menu.value = { name, parent, query: "" };
  }

  function toggleMenu(name: MenuName): void {
    if (hasSearchField.value && menu.value?.name === name) {
      closeMenu();
    } else {
      openMenu(name);
    }
  }

  function closeMenu(): void {
    menu.value = undefined;
    nextTick(focusInput);
  }

  function goBack(): void {
    if (menu.value?.parent) {
      openMenu(menu.value.parent);
    } else {
      closeMenu();
    }
  }

  /**
   * Take the choice, and the sign that asked for it out of the text
   * 应用所选内容，并从文本中移除触发符号
   */
  function choose(apply: () => void): void {
    const { start, query } = menu.value!;
    if (start !== undefined) {
      const { text } = draft.value;
      draft.value.text = text.slice(0, start) + text.slice(start + 1 + query.length);
    }
    closeMenu();
    apply();
  }

  /**
   * Follow what is typed in front of the cursor: `/` lists the skills, `@` the files
   * 根据光标前输入的内容更新菜单：`/` 列出技能，`@` 列出资料
   */
  function updateTrigger(textBeforeCursor: string): void {
    const trigger = findTrigger(textBeforeCursor);
    menu.value = trigger && { name: trigger.type, start: trigger.start, query: trigger.query };
  }

  /**
   * Move through the menu with the keyboard
   * 使用键盘操作菜单
   * @returns Whether the menu took the key 菜单是否已处理该按键
   */
  function handleMenuKey(key: string): boolean {
    if (!menu.value) {
      return false;
    }
    const item = items.value[activeIndex.value];
    const isEmpty = hasSearchField.value && !menu.value.query;
    if (key === "Escape" || (isEmpty && menu.value.parent && (key === "Backspace" || key === "ArrowLeft"))) {
      goBack();
    } else if (item && (key === "ArrowDown" || key === "ArrowUp")) {
      activeIndex.value = (activeIndex.value + (key === "ArrowDown" ? 1 : -1) + items.value.length) % items.value.length;
    } else if (item && (key === "Enter" || (key === "ArrowRight" && isEmpty && item.hasMore))) {
      item.select();
    } else {
      // Nothing to choose from, but Enter in the search field must not send the message either
      // 没有可选内容时，在搜索框中按回车也不应发送消息
      return key === "Enter" && hasSearchField.value;
    }
    return true;
  }

  return { menu, items, activeIndex, hasSearchField, getModelName, toggleMenu, closeMenu, goBack, updateTrigger, handleMenuKey };
}
