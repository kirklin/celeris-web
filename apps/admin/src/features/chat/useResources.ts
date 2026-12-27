import type { Attachment, Automation, Plugin, Project, Skill } from "./types";
import { createLocalId } from "~/shared/createLocalId";
import { BUILT_IN_SKILLS, createDemoAutomations, createDemoLibrary, createDemoProjects, PLUGINS } from "./demoData";

/**
 * Everything a task can make use of: skills, plugins, files and projects, and the tasks that start by themselves
 * 任务可以使用的所有内容：技能、插件、资料和项目，以及定时开始的任务
 */
export function useResources() {
  const { t } = useI18n();

  const ownSkills = ref<Skill[]>([]);
  const skills = computed<Skill[]>(() => [
    ...BUILT_IN_SKILLS.map(skill => ({
      ...skill,
      name: t(`chat.skills.${skill.id}.name`),
      description: t(`chat.skills.${skill.id}.description`),
      prompt: "",
      isBuiltIn: true,
    })),
    ...ownSkills.value,
  ]);

  const enabledPluginIds = ref(PLUGINS.filter(({ isEnabledAtFirst }) => isEnabledAtFirst).map(({ id }) => id));
  const plugins = computed<Plugin[]>(() => PLUGINS.map(({ id, icon, color }) => ({
    id,
    icon,
    color,
    name: t(`chat.plugins.${id}.name`),
    description: t(`chat.plugins.${id}.description`),
    isEnabled: enabledPluginIds.value.includes(id),
  })));

  const library = ref<Attachment[]>(createDemoLibrary(t));
  const projects = ref<Project[]>(createDemoProjects(t));
  const automations = ref<Automation[]>(createDemoAutomations(t));

  function getSkill(id?: string): Skill | undefined {
    return skills.value.find(skill => skill.id === id);
  }

  /**
   * Create a skill, or change the one with the same ID
   * 创建技能，传入 id 时则修改该技能
   */
  function saveSkill({ id, ...changes }: Pick<Skill, "name" | "description" | "prompt"> & { id?: string }): void {
    if (id) {
      ownSkills.value = ownSkills.value.map(skill => skill.id === id ? { ...skill, ...changes } : skill);
    } else {
      ownSkills.value.push({ ...changes, id: createLocalId(), icon: "icon-[ca--sparkle]", color: "gray", isBuiltIn: false });
    }
  }

  function deleteSkill(id: string): void {
    ownSkills.value = ownSkills.value.filter(skill => skill.id !== id);
  }

  function getPlugin(id?: string): Plugin | undefined {
    return plugins.value.find(plugin => plugin.id === id);
  }

  function togglePlugin(id: string): void {
    enabledPluginIds.value = enabledPluginIds.value.includes(id)
      ? enabledPluginIds.value.filter(enabledId => enabledId !== id)
      : [...enabledPluginIds.value, id];
  }

  function addToLibrary(files: Attachment[]): void {
    library.value.unshift(...files);
  }

  function removeFromLibrary(id: string): void {
    library.value = library.value.filter(file => file.id !== id);
  }

  /**
   * Create a project, or rename the one with the same ID
   * 创建项目，传入 id 时则重命名该项目
   */
  function saveProject(name: string, id?: string): string {
    if (id) {
      projects.value = projects.value.map(project => project.id === id ? { ...project, name } : project);
      return id;
    }
    const project = { id: createLocalId(), name };
    projects.value.push(project);
    return project.id;
  }

  function saveAutomation({ id, ...changes }: Omit<Automation, "id" | "isEnabled"> & { id?: string }): void {
    if (id) {
      automations.value = automations.value.map(automation => automation.id === id ? { ...automation, ...changes } : automation);
    } else {
      automations.value.push({ ...changes, id: createLocalId(), isEnabled: true });
    }
  }

  function deleteAutomation(id: string): void {
    automations.value = automations.value.filter(automation => automation.id !== id);
  }

  return {
    skills,
    getSkill,
    saveSkill,
    deleteSkill,
    plugins,
    getPlugin,
    togglePlugin,
    library,
    addToLibrary,
    removeFromLibrary,
    projects,
    saveProject,
    automations,
    saveAutomation,
    deleteAutomation,
  };
}
