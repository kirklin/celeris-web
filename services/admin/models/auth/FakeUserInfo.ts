import type { UserInfo } from "@celeris/api/model";

export interface FakeUserInfo extends UserInfo {
  token: string;
  password: string;
}
