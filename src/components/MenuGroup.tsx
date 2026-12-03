import { Children, type ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, fonts } from '../theme';

type Props = {
  title?: string;
  children: ReactNode;
};

/** A titled card that separates its rows with hairlines. */
export function MenuGroup({ title, children }: Props) {
  const rows = Children.toArray(children).filter(Boolean);
  return (
    <View style={styles.group}>
      {!!title && <Text style={styles.title}>{title}</Text>}
      <View style={styles.card}>
        {rows.map((row, i) => (
          <View key={i}>
            {i > 0 && <View style={styles.divider} />}
            {row}
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  group: {
    marginTop: 24,
  },
  title: {
    marginBottom: 10,
    marginLeft: 4,
    fontSize: 13,
    fontFamily: fonts.bold,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    color: colors.textSecondary,
  },
  card: {
    overflow: 'hidden',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.white,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    marginLeft: 70,
    backgroundColor: colors.border,
  },
});
