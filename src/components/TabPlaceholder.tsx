import { StatusBar, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, fonts } from '../theme';
import { useFloatingTabBarSpace } from './FloatingTabBar';

type Props = {
  title: string;
  subtitle: string;
};

export function TabPlaceholder({ title, subtitle }: Props) {
  const insets = useSafeAreaInsets();
  const tabBarSpace = useFloatingTabBarSpace();

  return (
    <View
      style={[
        styles.container,
        { paddingTop: insets.top + 16, paddingBottom: tabBarSpace },
      ]}
    >
      <StatusBar barStyle="dark-content" />
      <Text style={styles.title} accessibilityRole="header">
        {title}
      </Text>
      <View style={styles.body}>
        <Text style={styles.subtitle}>{subtitle}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    backgroundColor: colors.white,
  },
  title: {
    fontSize: 28,
    lineHeight: 36,
    fontFamily: fonts.extraBold,
    color: colors.textPrimary,
  },
  body: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  subtitle: {
    fontSize: 15,
    lineHeight: 22,
    fontFamily: fonts.regular,
    textAlign: 'center',
    color: colors.textSecondary,
  },
});
