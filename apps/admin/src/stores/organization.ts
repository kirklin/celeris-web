import type { Department, Group, GroupInput, Member, MemberInput, MemberStatus, OrganizationSettings } from "@celeris/api/model";
import { defineStore } from "pinia";
import { api } from "~/shared/api";
import { useUserStore } from "~/stores/user";
import { useSharedQuery } from "~/stores/useSharedQuery";

/**
 * The people of the organization, the departments and groups they are in, and the settings for all of them
 * 组织中的成员、所在的部门和群组，以及对所有成员生效的设置
 */
export const useOrganizationStore = defineStore("ORGANIZATION_STORE", () => {
  const userStore = useUserStore();
  const membersQuery = useSharedQuery(api.queries.members());
  const departmentsQuery = useSharedQuery(api.queries.departments());
  const groupsQuery = useSharedQuery(api.queries.groups());
  const settingsQuery = useSharedQuery(api.queries.organizationSettings());

  const members = computed(() => membersQuery.data.value ?? []);
  const departments = computed(() => departmentsQuery.data.value ?? []);
  const groups = computed(() => groupsQuery.data.value ?? []);

  const memberMap = computed(() => new Map(members.value.map(member => [member.id, member])));
  const departmentMap = computed(() => new Map(departments.value.map(department => [department.id, department])));
  const currentMember = computed(() => memberMap.value.get(userStore.userInfo?.id ?? ""));

  function getMember(id?: string): Member | undefined {
    return id === undefined ? undefined : memberMap.value.get(id);
  }

  function getMemberName(id?: string): string {
    return getMember(id)?.name ?? "-";
  }

  function getDepartmentName(id?: string): string {
    return (id && departmentMap.value.get(id)?.name) || "-";
  }

  /**
   * Add a member, or change the one with the same ID
   * 添加成员，传入 id 时则修改该成员
   */
  async function saveMember(input: MemberInput): Promise<Member> {
    const saved = await api.saveMember(input);
    membersQuery.update(current => replaceOrAdd(current, saved));
    return saved;
  }

  async function changeMembers(ids: string[], changes: { status?: MemberStatus; departmentId?: string }): Promise<void> {
    await Promise.all(ids.map(id => saveMember({ ...memberMap.value.get(id)!, ...changes })));
  }

  async function removeMembers(ids: string[]): Promise<void> {
    await api.removeMembers(ids);
    membersQuery.update(current => current.filter(({ id }) => !ids.includes(id)));
    groupsQuery.update(current => current.map(group => ({ ...group, memberIds: group.memberIds.filter(id => !ids.includes(id)) })));
  }

  async function saveGroup(input: GroupInput): Promise<Group> {
    const saved = await api.saveGroup(input);
    groupsQuery.update(current => replaceOrAdd(current, saved));
    return saved;
  }

  async function removeGroup(id: string): Promise<void> {
    await api.removeGroup(id);
    groupsQuery.update(current => current.filter(group => group.id !== id));
  }

  async function saveSettings(changes: Partial<OrganizationSettings>): Promise<void> {
    await api.saveOrganizationSettings(changes);
    settingsQuery.update(current => ({ ...current, ...changes }));
    // The top of the department tree is the organization itself
    // 部门树的最上级就是组织本身
    if (changes.profile) {
      const { name } = changes.profile;
      departmentsQuery.update(current => current.map(department => department.parentId ? department : { ...department, name }));
    }
  }

  return {
    members,
    departments,
    groups,
    settings: settingsQuery.data,
    isPending: membersQuery.isPending,
    currentMember,
    getMember,
    getMemberName,
    getDepartmentName,
    saveMember,
    changeMembers,
    removeMembers,
    saveGroup,
    removeGroup,
    saveSettings,
  };
});

/**
 * A department and everything below it
 * 部门自身及其所有下级部门
 */
export function getDepartmentIds(departments: Department[], id: string): string[] {
  return [id, ...departments.filter(({ parentId }) => parentId === id).flatMap(child => getDepartmentIds(departments, child.id))];
}

// New ones come first, where they are seen right away
// 新添加的排在最前，可以立即看到
function replaceOrAdd<T extends { id: string }>(items: T[], item: T): T[] {
  return items.some(({ id }) => id === item.id) ? items.map(current => current.id === item.id ? item : current) : [item, ...items];
}
