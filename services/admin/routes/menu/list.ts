import type { ServerPage } from "@celeris/api/model";
import { fakePages } from "../../data/menu/pages";
import { getFakeUserByToken } from "../../utils/user";

export default eventHandler((event) => {
  try {
    const { id } = getFakeUserByToken(extractAuthorizationToken(event));
    return createSuccessResponse<ServerPage[]>(fakePages[id] ?? []);
  } catch (error) {
    return createUnauthorizedResponse(event, error);
  }
});
