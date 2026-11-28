import { useEffect, useRef } from 'react';
import {
  Animated,
  Image,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { splashMark } from '../assets/images';
import { colors, fonts, gradients } from '../theme';

const SPLASH_DURATION_MS = 2000;

type Props = {
  onFinish: () => void;
};

export function SplashScreen({ onFinish }: Props) {
  const opacity = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.85)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.spring(scale, {
        toValue: 1,
        friction: 6,
        useNativeDriver: true,
      }),
    ]).start();

    const timer = setTimeout(onFinish, SPLASH_DURATION_MS);
    return () => clearTimeout(timer);
  }, [opacity, scale, onFinish]);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <Animated.View
        style={[styles.content, { opacity, transform: [{ scale }] }]}
      >
        <Image
          source={splashMark}
          style={styles.mark}
          accessibilityIgnoresInvertColors
        />
        <Text style={styles.title} accessibilityRole="header">
          Hire<Text style={styles.titleAccent}>flux</Text>
        </Text>
        <Text style={styles.tagline}>Find skilled workers near you</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.tealMid,
    backgroundImage: gradients.splash,
  },
  content: {
    alignItems: 'center',
  },
  mark: {
    width: 130,
    height: 130,
  },
  title: {
    marginTop: 10,
    fontSize: 40,
    fontFamily: fonts.extraBold,
    letterSpacing: 0.5,
    color: colors.white,
  },
  titleAccent: {
    color: colors.accent,
  },
  tagline: {
    marginTop: 8,
    fontSize: 15,
    fontFamily: fonts.regular,
    color: colors.textOnPrimaryMuted,
  },
});
