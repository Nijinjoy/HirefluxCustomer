import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, fonts } from '../theme';
import type { Conversation } from '../types/conversation';
import { Avatar } from './Avatar';

type Props = {
  conversation: Conversation;
  onPress?: (conversation: Conversation) => void;
};

const AVATAR_SIZE = 52;

export function ConversationItem({ conversation, onPress }: Props) {
  const { name, lastMessage, time, unread, online, fromMe } = conversation;
  const hasUnread = unread > 0;

  return (
    <Pressable
      onPress={() => onPress?.(conversation)}
      accessibilityRole="button"
      accessibilityLabel={`${name}. ${
        hasUnread ? `${unread} unread. ` : ''
      }${lastMessage}`}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      <View>
        <Avatar name={name} size={AVATAR_SIZE} />
        {online && <View style={styles.online} />}
      </View>

      <View style={styles.body}>
        <View style={styles.topLine}>
          <Text style={styles.name} numberOfLines={1}>
            {name}
          </Text>
          <Text style={[styles.time, hasUnread && styles.timeUnread]}>
            {time}
          </Text>
        </View>
        <View style={styles.bottomLine}>
          <Text
            style={[styles.message, hasUnread && styles.messageUnread]}
            numberOfLines={1}
          >
            {fromMe ? 'You: ' : ''}
            {lastMessage}
          </Text>
          {hasUnread && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{unread}</Text>
            </View>
          )}
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: colors.white,
  },
  pressed: {
    backgroundColor: colors.tealSoft,
  },
  online: {
    position: 'absolute',
    right: 1,
    bottom: 1,
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 2.5,
    borderColor: colors.white,
    backgroundColor: colors.success,
  },
  body: {
    flex: 1,
    marginLeft: 14,
  },
  topLine: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  name: {
    flex: 1,
    fontSize: 16,
    fontFamily: fonts.bold,
    color: colors.textPrimary,
  },
  time: {
    marginLeft: 8,
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.textSecondary,
  },
  timeUnread: {
    fontFamily: fonts.bold,
    color: colors.tealMid,
  },
  bottomLine: {
    marginTop: 4,
    flexDirection: 'row',
    alignItems: 'center',
  },
  message: {
    flex: 1,
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.textSecondary,
  },
  messageUnread: {
    fontFamily: fonts.semiBold,
    color: colors.textPrimary,
  },
  badge: {
    minWidth: 22,
    height: 22,
    marginLeft: 8,
    paddingHorizontal: 6,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.tealDeep,
  },
  badgeText: {
    fontSize: 12,
    fontFamily: fonts.bold,
    color: colors.white,
  },
});
