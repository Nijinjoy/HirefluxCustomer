import { flattenMenu } from './menu';

describe('flattenMenu', () => {
  it('puts a header before each group and marks row positions', () => {
    const items = flattenMenu([
      {
        key: 'a',
        title: 'Account',
        rows: [{ key: 'x' }, { key: 'y' }, { key: 'z' }],
      },
      { key: 'b', rows: [{ key: 'solo' }] },
    ]);

    expect(
      items.map(i => (i.type === 'row' ? `${i.key}:${i.position}` : i.key)),
    ).toEqual([
      'a:header',
      'a:x:first',
      'a:y:middle',
      'a:z:last',
      'b:spacer',
      'b:solo:only',
    ]);
  });

  it('skips empty groups', () => {
    expect(flattenMenu([{ key: 'e', title: 'Empty', rows: [] }])).toEqual([]);
  });

  it('gives every item a unique key', () => {
    const items = flattenMenu([
      { key: 'a', rows: [{ key: 'same' }] },
      { key: 'b', rows: [{ key: 'same' }] },
    ]);
    const keys = items.map(i => i.key);
    expect(new Set(keys).size).toBe(keys.length);
  });
});
