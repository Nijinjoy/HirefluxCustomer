import { StyleSheet, Text, View } from 'react-native';
import { colors, fonts } from '../theme';
import type { ChatMessage } from '../types/message';

type Props = {
  message: ChatMessage;
};

export function MessageBubble({ message }: Props) {
  const { text, time, fromMe } = message;

  return (
    <View style={[styles.row, fromMe ? styles.rowMine : styles.rowTheirs]}>
      <View
        style={[
          styles.bubble,
          fromMe ? styles.bubbleMine : styles.bubbleTheirs,
        ]}
      >
        <Text style={[styles.text, fromMe && styles.textMine]}>{text}</Text>
        <Text style={[styles.time, fromMe && styles.timeMine]}>{time}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    paddingHorizontal: 16,
  },
  rowMine: {
    justifyContent: 'flex-end',
  },
  rowTheirs: {
    justifyContent: 'flex-start',
  },
  bubble: {
    maxWidth: '78%',
    paddingHorizontal: 14,
    paddingTop: 10,
    paddingBottom: 6,
    borderRadius: 20,
  },
  bubbleMine: {
    backgroundColor: colors.tealDeep,
    borderBottomRightRadius: 6,
  },
  bubbleTheirs: {
    backgroundColor: '#F1F3F7',
    borderBottomLeftRadius: 6,
  },
  text: {
    fontSize: 15,
    lineHeight: 21,
    fontFamily: fonts.regular,
    color: colors.textPrimary,
  },
  textMine: {
    color: colors.white,
  },
  time: {
    marginTop: 2,
    alignSelf: 'flex-end',
    fontSize: 11,
    fontFamily: fonts.medium,
    color: colors.textSecondary,
  },
  timeMine: {
    color: 'rgba(255, 255, 255, 0.7)',
  },
});
