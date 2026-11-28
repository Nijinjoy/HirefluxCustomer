import { Fragment, useEffect, useRef } from 'react';
import {
  Animated,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { APP_VERSION } from '../config';
import { colors, fonts, gradients } from '../theme';

const SPLASH_DURATION_MS = 2000;
const HIGHLIGHTS = ['Find', 'Hire', 'Done'];
const TITLE_LETTER_SPACING = 4;

type Props = {
  onFinish?: () => void;
};

export function SplashScreen({ onFinish }: Props) {
  const opacity = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.85)).current;
  const insets = useSafeAreaInsets();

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

    if (!onFinish) {
      return;
    }
    const timer = setTimeout(onFinish, SPLASH_DURATION_MS);
    return () => clearTimeout(timer);
  }, [opacity, scale, onFinish]);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <Animated.View
        style={[styles.content, { opacity, transform: [{ scale }] }]}
      >
        <Text style={styles.title} accessibilityRole="header">
          Hire<Text style={styles.titleAccent}>flux</Text>
        </Text>
        <View
          style={styles.highlights}
          accessible
          accessibilityLabel={HIGHLIGHTS.join(', ')}
        >
          {HIGHLIGHTS.map((word, index) => (
            <Fragment key={word}>
              {index > 0 && <Text style={styles.star}>★</Text>}
              <Text style={styles.highlight}>{word}</Text>
            </Fragment>
          ))}
        </View>
      </Animated.View>
      <Text style={[styles.version, { bottom: insets.bottom + 20 }]}>
        Version {APP_VERSION}
      </Text>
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
    alignItems: 'stretch',
  },
  title: {
    fontSize: 40,
    fontFamily: fonts.extraBold,
    letterSpacing: TITLE_LETTER_SPACING,
    textAlign: 'center',
    color: colors.white,
  },
  titleAccent: {
    color: colors.accent,
  },
  highlights: {
    marginTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  highlight: {
    fontSize: 15,
    fontFamily: fonts.semiBold,
    letterSpacing: 0.4,
    color: colors.white,
  },
  star: {
    marginHorizontal: 6,
    fontSize: 13,
    color: colors.accent,
  },
  version: {
    position: 'absolute',
    fontSize: 12,
    fontFamily: fonts.medium,
    letterSpacing: 0.3,
    color: colors.textOnPrimaryMuted,
  },
});
