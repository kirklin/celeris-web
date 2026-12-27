import type { Member, MemberInput } from "@celeris/api/model";
import { fakeMembers } from "../../data/organization/members";

// Nothing is stored: the demo is public, and what one visitor writes must not show up for the next one
// 不会保存任何内容：演示站是公开的，一位访客填写的内容不应展示给其他人
export default eventHandler(async (event) => {
  const member = await readBody<MemberInput>(event);
  if (fakeMembers.some(({ id, email }) => email === member.email && id !== member.id)) {
    return createLocalizedErrorResponse(event, text("该邮箱已被使用", "This email is already taken"));
  }
  return createSuccessResponse<Member>({ ...member, id: member.id ?? crypto.randomUUID() });
});
