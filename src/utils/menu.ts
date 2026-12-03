export type MenuGroupConfig<T> = {
  key: string;
  title?: string;
  rows: (T & { key: string })[];
};

export type MenuRowPosition = 'only' | 'first' | 'middle' | 'last';

export type MenuListItem<T> =
  | { type: 'header'; key: string; title: string }
  | { type: 'spacer'; key: string }
  | {
      type: 'row';
      key: string;
      row: T & { key: string };
      position: MenuRowPosition;
    };

function positionOf(index: number, count: number): MenuRowPosition {
  if (count === 1) {
    return 'only';
  }
  if (index === 0) {
    return 'first';
  }
  return index === count - 1 ? 'last' : 'middle';
}

/**
 * Flattens grouped menu rows into one list for a FlatList: each group starts
 * with its header (or a spacer when untitled), and every row knows where it
 * sits in its group so it can draw rounded card corners and dividers.
 * Empty groups are skipped.
 */
export function flattenMenu<T>(
  groups: readonly MenuGroupConfig<T>[],
): MenuListItem<T>[] {
  return groups
    .filter(g => g.rows.length > 0)
    .flatMap(group => [
      group.title
        ? {
            type: 'header' as const,
            key: `${group.key}:header`,
            title: group.title,
          }
        : { type: 'spacer' as const, key: `${group.key}:spacer` },
      ...group.rows.map((row, i) => ({
        type: 'row' as const,
        key: `${group.key}:${row.key}`,
        row,
        position: positionOf(i, group.rows.length),
      })),
    ]);
}
