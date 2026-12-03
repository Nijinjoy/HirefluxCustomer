import { useMemo, useState } from 'react';
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Avatar, BackButton, ChatInput, MessageBubble } from '../../components';
import { getMockMessages } from '../../services/messages';
import { colors, fonts } from '../../theme';
import type { Conversation } from '../../types/conversation';
import type { ChatMessage } from '../../types/message';
import { formatClockTime } from '../../utils/time';

type Props = {
  conversation: Conversation;
  onBack: () => void;
};

export function ChatScreen({ conversation, onBack }: Props) {
  const insets = useSafeAreaInsets();
  const [messages, setMessages] = useState<ChatMessage[]>(() =>
    getMockMessages(conversation.id),
  );

  const newestFirst = useMemo(() => [...messages].reverse(), [messages]);

  const handleSend = (text: string) => {
    setMessages(current => [
      ...current,
      {
        id: `${conversation.id}-local-${Date.now()}`,
        text,
        fromMe: true,
        time: formatClockTime(new Date()),
      },
    ]);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <StatusBar barStyle="dark-content" />

      <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
        <BackButton onPress={onBack} />
        <Avatar name={conversation.name} size={42} photo={conversation.photo} />
        <View style={styles.headerText}>
          <Text
            style={styles.name}
            numberOfLines={1}
            accessibilityRole="header"
          >
            {conversation.name}
          </Text>
          <Text style={styles.trade} numberOfLines={1}>
            {conversation.trade}
          </Text>
        </View>
      </View>

      <FlatList
        data={newestFirst}
        inverted
        keyExtractor={item => item.id}
        renderItem={({ item }) => <MessageBubble message={item} />}
        ItemSeparatorComponent={Gap}
        contentContainerStyle={styles.list}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="interactive"
        showsVerticalScrollIndicator={false}
      />

      <View style={[styles.composer, { paddingBottom: insets.bottom + 12 }]}>
        <ChatInput onSend={handleSend} />
      </View>
    </KeyboardAvoidingView>
  );
}

function Gap() {
  return <View style={styles.gap} />;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
    backgroundColor: colors.white,
  },
  headerText: {
    flex: 1,
    marginLeft: 12,
  },
  name: {
    fontSize: 17,
    fontFamily: fonts.bold,
    color: colors.textPrimary,
  },
  trade: {
    marginTop: 1,
    fontSize: 13,
    fontFamily: fonts.medium,
    color: colors.textSecondary,
  },
  list: {
    paddingVertical: 16,
  },
  gap: {
    height: 8,
  },
  composer: {
    paddingTop: 10,
    paddingHorizontal: 16,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
    backgroundColor: colors.white,
  },
});
