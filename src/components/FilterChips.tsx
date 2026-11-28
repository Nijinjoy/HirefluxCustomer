import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, fonts } from '../theme';

export type FilterChip<K extends string> = {
  key: K;
  label: string;
  count?: number;
};

type Props<K extends string> = {
  chips: readonly FilterChip<K>[];
  activeKey: K;
  onChange: (key: K) => void;
};

export function FilterChips<K extends string>({
  chips,
  activeKey,
  onChange,
}: Props<K>) {
  return (
    <View style={styles.row} accessibilityRole="tablist">
      {chips.map(chip => {
        const active = chip.key === activeKey;
        return (
          <Pressable
            key={chip.key}
            onPress={() => onChange(chip.key)}
            accessibilityRole="tab"
            accessibilityState={{ selected: active }}
            style={({ pressed }) => [
              styles.chip,
              active && styles.chipActive,
              pressed && styles.pressed,
            ]}
          >
            <Text style={[styles.label, active && styles.labelActive]}>
              {chip.label}
            </Text>
            {chip.count !== undefined && chip.count > 0 && (
              <View style={[styles.count, active && styles.countActive]}>
                <Text
                  style={[styles.countText, active && styles.countTextActive]}
                >
                  {chip.count}
                </Text>
              </View>
            )}
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 8,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 36,
    paddingHorizontal: 16,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.white,
  },
  chipActive: {
    borderColor: colors.tealDeep,
    backgroundColor: colors.tealDeep,
  },
  pressed: {
    transform: [{ scale: 0.96 }],
  },
  label: {
    fontSize: 14,
    fontFamily: fonts.semiBold,
    color: colors.textSecondary,
  },
  labelActive: {
    color: colors.white,
  },
  count: {
    minWidth: 20,
    height: 20,
    marginLeft: 6,
    paddingHorizontal: 5,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.tealSoft,
  },
  countActive: {
    backgroundColor: colors.white,
  },
  countText: {
    fontSize: 11,
    fontFamily: fonts.bold,
    color: colors.tealDeep,
  },
  countTextActive: {
    color: colors.tealDeep,
  },
});
