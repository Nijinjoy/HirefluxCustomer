import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useKeyboardVisible } from '../hooks';
import { colors } from '../theme';
import { TabIcon, type TabIconName } from './TabIcon';

export type FloatingTab<K extends string> = {
  key: K;
  label: string;
  icon: TabIconName;
};

type Props<K extends string> = {
  tabs: readonly FloatingTab<K>[];
  activeKey: K;
  onChange: (key: K) => void;
};

export const FLOATING_TAB_BAR_HEIGHT = 68;
const BAR_OFFSET = 12;
const PILL_SIZE = 48;
const TAB_GAP = 8;

// The bar hides while the keyboard is open, so no space is reserved then.
export function useFloatingTabBarSpace() {
  const insets = useSafeAreaInsets();
  const keyboardVisible = useKeyboardVisible();
  return keyboardVisible
    ? BAR_OFFSET
    : FLOATING_TAB_BAR_HEIGHT + BAR_OFFSET * 2 + insets.bottom;
}

export function FloatingTabBar<K extends string>({
  tabs,
  activeKey,
  onChange,
}: Props<K>) {
  const insets = useSafeAreaInsets();
  // On Android (adjustResize) the bar would otherwise ride up over inputs.
  const keyboardVisible = useKeyboardVisible();
  if (keyboardVisible) {
    return null;
  }

  return (
    <View
      style={[styles.dock, { bottom: insets.bottom + BAR_OFFSET }]}
      pointerEvents="box-none"
    >
      <View style={styles.bar} accessibilityRole="tablist">
        {tabs.map(tab => {
          const active = tab.key === activeKey;
          const tint = active ? colors.white : colors.textSecondary;
          const background = active ? colors.tealDeep : colors.white;

          return (
            <Pressable
              key={tab.key}
              onPress={() => onChange(tab.key)}
              accessibilityRole="tab"
              accessibilityLabel={tab.label}
              accessibilityState={{ selected: active }}
              style={({ pressed }) => [styles.tab, pressed && styles.pressed]}
            >
              <View style={[styles.pill, { backgroundColor: background }]}>
                <TabIcon name={tab.icon} color={tint} />
              </View>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  dock: {
    position: 'absolute',
    left: 16,
    right: 16,
    alignItems: 'center',
  },
  bar: {
    height: FLOATING_TAB_BAR_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    gap: TAB_GAP,
    paddingHorizontal: (FLOATING_TAB_BAR_HEIGHT - PILL_SIZE) / 2,
    borderRadius: FLOATING_TAB_BAR_HEIGHT / 2,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    boxShadow: '0px 10px 28px rgba(6, 81, 79, 0.18)',
  },
  tab: {
    alignItems: 'center',
  },
  pressed: {
    opacity: 0.7,
    transform: [{ scale: 0.96 }],
  },
  pill: {
    alignItems: 'center',
    justifyContent: 'center',
    width: PILL_SIZE,
    height: PILL_SIZE,
    borderRadius: PILL_SIZE / 2,
  },
});
