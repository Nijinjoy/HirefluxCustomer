import type { Conversation } from '../types/conversation';
import { filterConversations } from './conversations';

const make = (
  id: string,
  name: string,
  trade: string,
  extra: Partial<Conversation> = {},
): Conversation => ({
  id,
  name,
  trade,
  lastMessage: '',
  time: '',
  unread: 0,
  online: false,
  fromMe: false,
  ...extra,
});

const list = [
  make('1', 'Ramesh Kumar', 'Plumber', { unread: 2 }),
  make('2', 'Anita Sharma', 'House cleaner', { online: true }),
];

describe('filterConversations', () => {
  it('returns everything for an empty or blank query', () => {
    expect(filterConversations(list, '')).toBe(list);
    expect(filterConversations(list, '   ')).toBe(list);
  });

  it('matches name case-insensitively', () => {
    expect(filterConversations(list, 'anita').map(c => c.id)).toEqual(['2']);
  });

  it('matches trade', () => {
    expect(filterConversations(list, 'PLUMB').map(c => c.id)).toEqual(['1']);
  });

  it('returns nothing when no match', () => {
    expect(filterConversations(list, 'driver')).toEqual([]);
  });

  it('keeps only unread chats with the unread filter', () => {
    expect(filterConversations(list, '', 'unread').map(c => c.id)).toEqual([
      '1',
    ]);
  });

  it('keeps only online workers with the online filter', () => {
    expect(filterConversations(list, '', 'online').map(c => c.id)).toEqual([
      '2',
    ]);
  });

  it('combines filter and query', () => {
    expect(filterConversations(list, 'anita', 'unread')).toEqual([]);
  });
});
