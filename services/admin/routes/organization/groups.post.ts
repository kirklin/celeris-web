import type { Group, GroupInput } from "@celeris/api/model";

export default eventHandler(async (event) => {
  const { id = crypto.randomUUID(), createdAt = getDateFromToday(0), ownerId, ...group } = await readBody<GroupInput>(event);
  return createSuccessResponse<Group>({ ...group, id, createdAt, ownerId: ownerId ?? group.memberIds[0] });
});
