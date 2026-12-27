export default eventHandler(event =>
  createLocalizedErrorResponse(event, text("演示组织不支持解散", "The demo organization can’t be disbanded")));
