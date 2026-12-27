export default eventHandler(async (event) => {
  const { ids } = await readBody<{ ids: string[] }>(event);
  return createSuccessResponse(ids);
});
