interface SearchableItem {
  group: string;
  label: string;
  hint?: string;
}

/**
 * Keep what matches the query. Within a group, a match in the name comes before one in the description.
 * 筛选出匹配的菜单项。同一分组内，名称匹配的排在描述匹配的前面。
 */
export function filterMenuItems<Item extends SearchableItem>(items: Item[], query: string): Item[] {
  const text = query.trim().toLowerCase();
  const isNamed = ({ label }: Item) => label.toLowerCase().includes(text);
  const isDescribed = ({ hint = "" }: Item) => hint.toLowerCase().includes(text);

  return [...new Set(items.map(({ group }) => group))].flatMap((name) => {
    const group = items.filter(item => item.group === name);
    return [...group.filter(isNamed), ...group.filter(item => !isNamed(item) && isDescribed(item))];
  });
}
