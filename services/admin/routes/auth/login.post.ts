import type { LoginParams, LoginResult } from "@celeris/api/model";
import { fakeUserList } from "../../data/auth/fakeUserList";

export default eventHandler(async (event) => {
  const { username, password } = await readBody<LoginParams>(event);

  // Find a user in the fake user list that matches the username and password
  // 在模拟用户列表中查找用户名和密码都匹配的用户
  const matchedUser = fakeUserList.find(user => user.username === username && user.password === password);
  return matchedUser
    ? createSuccessResponse<LoginResult>({ token: matchedUser.token })
    : createErrorResponse("Incorrect username or password.");
});
