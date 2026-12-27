export default eventHandler(async (event) => {
  const { id } = await readBody<{ id: string }>(event);
  return createSuccessResponse(id);
});
