import type { UserAnalysis } from "@celeris/api/model";
import { createTrend, getRecentDates } from "../../utils/trend";

const DAYS = 30;

export default eventHandler(() => createSuccessResponse<UserAnalysis>({
  dates: getRecentDates(DAYS),
  currency: "CNY",
  metrics: [
    createTrend({ name: "satisfaction", unit: "percent", base: 91, spread: 0.08, days: DAYS }),
    createTrend({ name: "spending", unit: "currency", base: 268, spread: 0.4, days: DAYS }),
    createTrend({ name: "sharing", base: 146, spread: 0.6, days: DAYS }),
    createTrend({ name: "growth", base: 58, spread: 0.7, days: DAYS }),
  ],
}));
