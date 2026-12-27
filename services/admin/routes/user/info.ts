import type { UserInfo } from "@celeris/api/model";
import { getFakeUserByToken } from "../../utils/user";

export default eventHandler((event) => {
  try {
    const { token: _token, password: _password, ...user } = getFakeUserByToken(extractAuthorizationToken(event));
    return createSuccessResponse<UserInfo>(user);
  } catch (error) {
    return createUnauthorizedResponse(event, error);
  }
});
