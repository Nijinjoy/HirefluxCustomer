import { useEffect, useRef } from 'react';
import {
  Animated,
  Easing,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { colors, fonts, gradients } from '../theme';

type OrbitWorker = {
  /** A person in the work uniform of their trade. */
  emoji: string;
  trade: string;
};

// Medium (🏽) and medium-dark (🏾) skin tones, mixed genders.
const INNER_WORKERS: OrbitWorker[] = [
  { emoji: '👷🏽‍♂️', trade: 'construction worker' },
  { emoji: '👨🏾‍🔧', trade: 'plumber' },
  { emoji: '👩🏽‍🍳', trade: 'cook' },
  { emoji: '🧑🏾‍🎨', trade: 'painter' },
  { emoji: '👩🏾‍🔧', trade: 'electrician' },
  { emoji: '👨🏽‍🌾', trade: 'gardener' },
];
const OUTER_WORKERS: OrbitWorker[] = [
  { emoji: '💂🏽‍♂️', trade: 'security guard' },
  { emoji: '👩🏾‍⚕️', trade: 'nurse' },
  { emoji: '👨🏽‍🏭', trade: 'factory worker' },
  { emoji: '👩🏽‍🏫', trade: 'tutor' },
  { emoji: '👷🏾‍♀️', trade: 'mason' },
  { emoji: '👨🏾‍🍳', trade: 'chef' },
  { emoji: '🧑🏽‍🔧', trade: 'mechanic' },
  { emoji: '👩🏾‍🌾', trade: 'farm worker' },
  { emoji: '👨🏽‍⚕️', trade: 'caretaker' },
  { emoji: '🧑🏾‍🏭', trade: 'welder' },
];

const ACCESSIBILITY_LABEL = `Many kinds of workers: ${[
  ...INNER_WORKERS,
  ...OUTER_WORKERS,
]
  .map(w => w.trade)
  .join(', ')}`;

const MAX_SIZE = 340;
const SCREEN_PADDING = 48;

type RingProps = {
  workers: OrbitWorker[];
  stageSize: number;
  radius: number;
  chipSize: number;
  durationMs: number;
  reverse?: boolean;
};

function OrbitRing({
  workers,
  stageSize,
  radius,
  chipSize,
  durationMs,
  reverse = false,
}: RingProps) {
  const spin = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.timing(spin, {
        toValue: 1,
        duration: durationMs,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    );
    loop.start();
    return () => loop.stop();
  }, [spin, durationMs]);

  const rotate = spin.interpolate({
    inputRange: [0, 1],
    outputRange: reverse ? ['360deg', '0deg'] : ['0deg', '360deg'],
  });
  const counterRotate = spin.interpolate({
    inputRange: [0, 1],
    outputRange: reverse ? ['-360deg', '0deg'] : ['0deg', '-360deg'],
  });

  const center = stageSize / 2;

  return (
    <Animated.View
      style={[
        styles.ring,
        { width: stageSize, height: stageSize, transform: [{ rotate }] },
      ]}
    >
      <View
        style={[
          styles.track,
          { width: radius * 2, height: radius * 2, borderRadius: radius },
        ]}
      />
      {workers.map((worker, index) => {
        const angle = (index / workers.length) * Math.PI * 2;
        return (
          <Animated.View
            key={worker.trade}
            style={[
              styles.chip,
              {
                width: chipSize,
                height: chipSize,
                borderRadius: chipSize / 2,
                left: center + radius * Math.cos(angle) - chipSize / 2,
                top: center + radius * Math.sin(angle) - chipSize / 2,
                transform: [{ rotate: counterRotate }],
              },
            ]}
          >
            <Text style={{ fontSize: chipSize * 0.58 }}>{worker.emoji}</Text>
          </Animated.View>
        );
      })}
    </Animated.View>
  );
}

export function SkillOrbit() {
  const { width } = useWindowDimensions();
  const size = Math.min(width - SCREEN_PADDING, MAX_SIZE);
  const scale = size / MAX_SIZE;
  const hubSize = 104 * scale;

  return (
    <View
      style={[styles.stage, { width: size, height: size }]}
      accessible
      accessibilityLabel={ACCESSIBILITY_LABEL}
    >
      <OrbitRing
        workers={OUTER_WORKERS}
        stageSize={size}
        radius={150 * scale}
        chipSize={46 * scale}
        durationMs={40000}
        reverse
      />
      <OrbitRing
        workers={INNER_WORKERS}
        stageSize={size}
        radius={90 * scale}
        chipSize={50 * scale}
        durationMs={28000}
      />
      <View
        style={[
          styles.hub,
          {
            width: hubSize,
            height: hubSize,
            borderRadius: hubSize / 2,
            left: (size - hubSize) / 2,
            top: (size - hubSize) / 2,
          },
        ]}
      >
        <Text
          style={[styles.hubBrand, { fontSize: hubSize * 0.18 }]}
          numberOfLines={1}
          adjustsFontSizeToFit
        >
          Hire<Text style={styles.hubBrandAccent}>flux</Text>
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  stage: {
    alignSelf: 'center',
  },
  ring: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  track: {
    position: 'absolute',
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: 'rgba(14, 135, 131, 0.30)',
  },
  chip: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    boxShadow: '0px 6px 14px rgba(6, 81, 79, 0.14)',
  },
  hub: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.tealMid,
    backgroundImage: gradients.splash,
    boxShadow: '0px 10px 24px rgba(6, 81, 79, 0.35)',
  },
  hubBrand: {
    fontFamily: fonts.extraBold,
    color: colors.white,
    letterSpacing: 0.2,
  },
  hubBrandAccent: {
    color: colors.accent,
  },
});
