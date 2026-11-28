import type { Conversation } from '../types/conversation';

export type ConversationFilter = 'all' | 'unread' | 'online';

export function filterConversations(
  conversations: Conversation[],
  query: string,
  filter: ConversationFilter = 'all',
): Conversation[] {
  const needle = query.trim().toLowerCase();
  if (!needle && filter === 'all') {
    return conversations;
  }
  return conversations.filter(c => {
    if (filter === 'unread' && c.unread === 0) {
      return false;
    }
    if (filter === 'online' && !c.online) {
      return false;
    }
    return (
      !needle ||
      c.name.toLowerCase().includes(needle) ||
      c.trade.toLowerCase().includes(needle)
    );
  });
}
