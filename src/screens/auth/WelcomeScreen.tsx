import { useEffect, useRef } from 'react';
import { Animated, StatusBar, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button, SkillOrbit } from '../../components';
import { colors, fonts } from '../../theme';

type Props = {
  onContinue: () => void;
};

export function WelcomeScreen({ onContinue }: Props) {
  const insets = useSafeAreaInsets();
  const fade = useRef(new Animated.Value(0)).current;
  const rise = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fade, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.timing(rise, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fade, rise]);

  return (
    <View
      style={[
        styles.container,
        { paddingTop: insets.top + 20, paddingBottom: insets.bottom + 24 },
      ]}
    >
      <StatusBar barStyle="dark-content" />

      <Text style={styles.brand}>
        Hire<Text style={styles.brandAccent}>flux</Text>
      </Text>

      <Animated.View
        style={{ opacity: fade, transform: [{ translateY: rise }] }}
      >
        <SkillOrbit />
      </Animated.View>

      <View style={styles.bottom}>
        <Text style={styles.title} accessibilityRole="header">
          Every skill you need,{'\n'}
          <Text style={styles.titleAccent}>one tap away</Text>
        </Text>
        <Text style={styles.subtitle}>
          From skilled tradespeople to daily helpers, find any kind of worker
          near you, anywhere in India.
        </Text>
        <Button title="Continue" onPress={onContinue} style={styles.button} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    backgroundColor: colors.white,
  },
  brand: {
    fontSize: 24,
    fontFamily: fonts.extraBold,
    color: colors.textPrimary,
  },
  brandAccent: {
    color: colors.accent,
  },
  bottom: {
    width: '100%',
  },
  title: {
    fontSize: 30,
    lineHeight: 38,
    fontFamily: fonts.extraBold,
    color: colors.textPrimary,
  },
  titleAccent: {
    color: colors.tealMid,
  },
  subtitle: {
    marginTop: 10,
    fontSize: 15,
    fontFamily: fonts.regular,
    lineHeight: 22,
    color: colors.textSecondary,
  },
  button: {
    marginTop: 28,
  },
});
