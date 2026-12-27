import type { ApiUsage } from "@celeris/api/model";

export default eventHandler(() => createSuccessResponse<ApiUsage>({
  balance: 64,
  currency: "CNY",
  errors: 32,
  models: [
    { model: "chat-large", calls: 18420, responseTime: 1280, errorRate: 0.4, satisfaction: 94.2 },
    { model: "chat-medium", calls: 52310, responseTime: 640, errorRate: 0.7, satisfaction: 91.5 },
    { model: "chat-small", calls: 87650, responseTime: 210, errorRate: 1.1, satisfaction: 86.3 },
  ],
}));
