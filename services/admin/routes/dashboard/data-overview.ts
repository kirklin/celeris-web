import type { DataOverview } from "@celeris/api/model";
import { createTrend, getRecentDates } from "../../utils/trend";

const DAYS = 30;

export default eventHandler(() => createSuccessResponse<DataOverview>({
  dates: getRecentDates(DAYS),
  metrics: [
    createTrend({ name: "users", base: 1240, days: DAYS }),
    createTrend({ name: "conversations", base: 3860, days: DAYS }),
    createTrend({ name: "copied", base: 720, spread: 0.4, days: DAYS }),
    createTrend({ name: "likes", base: 310, spread: 0.5, days: DAYS }),
  ],
}));
