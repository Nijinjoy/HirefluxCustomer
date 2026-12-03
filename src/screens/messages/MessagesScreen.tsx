import { useMemo, useState } from 'react';
import { FlatList, StatusBar, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  ConversationItem,
  FilterChips,
  SearchBar,
  useFloatingTabBarSpace,
  type FilterChip,
} from '../../components';
import { MOCK_CONVERSATIONS } from '../../services/messages';
import { colors, fonts } from '../../theme';
import type { Conversation } from '../../types/conversation';
import {
  filterConversations,
  type ConversationFilter,
} from '../../utils/conversations';

type Props = {
  onOpenChat: (conversation: Conversation) => void;
};

export function MessagesScreen({ onOpenChat }: Props) {
  const insets = useSafeAreaInsets();
  const tabBarSpace = useFloatingTabBarSpace();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<ConversationFilter>('all');

  const conversations = useMemo(
    () => filterConversations(MOCK_CONVERSATIONS, query, filter),
    [query, filter],
  );
  const onlineCount = MOCK_CONVERSATIONS.filter(c => c.online).length;
  const unreadChats = MOCK_CONVERSATIONS.filter(c => c.unread > 0).length;

  const chips: FilterChip<ConversationFilter>[] = [
    { key: 'all', label: 'All' },
    { key: 'unread', label: 'Unread', count: unreadChats },
    { key: 'online', label: 'Online', count: onlineCount },
  ];

  const header = (
    <View>
      <View style={styles.chips}>
        <FilterChips chips={chips} activeKey={filter} onChange={setFilter} />
      </View>
      <Text style={styles.sectionTitle}>Recent chats</Text>
    </View>
  );

  return (
    <View style={[styles.container, { paddingTop: insets.top + 12 }]}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.header}>
        <Text style={styles.title} accessibilityRole="header">
          Messages
        </Text>
      </View>

      <View style={styles.search}>
        <SearchBar
          value={query}
          onChangeText={setQuery}
          placeholder="Search by name or skill"
        />
      </View>

      <FlatList
        data={conversations}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <ConversationItem conversation={item} onPress={onOpenChat} />
        )}
        ItemSeparatorComponent={Divider}
        ListHeaderComponent={header}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyTitle}>
              {query ? 'No matches' : 'Nothing here'}
            </Text>
            <Text style={styles.emptyText}>
              {query
                ? `Nobody matches "${query.trim()}".`
                : 'No chats match this filter yet.'}
            </Text>
          </View>
        }
        contentContainerStyle={{ paddingBottom: tabBarSpace }}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

function Divider() {
  return <View style={styles.divider} />;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  header: {
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 30,
    lineHeight: 38,
    fontFamily: fonts.extraBold,
    color: colors.textPrimary,
  },
  search: {
    marginTop: 16,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    marginTop: 22,
    marginBottom: 12,
    paddingHorizontal: 20,
    fontSize: 13,
    fontFamily: fonts.bold,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    color: colors.textSecondary,
  },
  chips: {
    marginTop: 18,
    paddingHorizontal: 20,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    marginLeft: 86,
    marginRight: 20,
    backgroundColor: colors.border,
  },
  empty: {
    alignItems: 'center',
    paddingTop: 48,
    paddingHorizontal: 24,
  },
  emptyTitle: {
    fontSize: 18,
    fontFamily: fonts.bold,
    color: colors.textPrimary,
  },
  emptyText: {
    marginTop: 6,
    fontSize: 14,
    lineHeight: 20,
    fontFamily: fonts.regular,
    textAlign: 'center',
    color: colors.textSecondary,
  },
});
