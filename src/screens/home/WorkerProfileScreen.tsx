import { useState } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  Avatar,
  BackButton,
  Button,
  Icon,
  SectionHeader,
} from '../../components';
import { MOST_BOOKED_SERVICES } from '../../services/home';
import { colors, fonts } from '../../theme';
import type { Worker } from '../../types/worker';
import { formatPrice } from '../../utils/price';

type Props = {
  worker: Worker;
  onBack: () => void;
  onMessage: (worker: Worker) => void;
  onBook?: (worker: Worker) => void;
};

const HERO_HEIGHT = 300;
const SHEET_OVERLAP = 24;
const UNIT_TEXT = {
  visit: 'per visit',
  day: 'per day',
  hour: 'per hour',
  session: 'per session',
} as const;

export function WorkerProfileScreen({
  worker,
  onBack,
  onMessage,
  onBook,
}: Props) {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const heroHeight = worker.photo
    ? width + SHEET_OVERLAP
    : HERO_HEIGHT + insets.top;
  const [saved, setSaved] = useState(false);

  const emoji =
    MOST_BOOKED_SERVICES.find(s => s.label === worker.category)?.emoji ?? '🛠️';

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <ScrollView
        contentContainerStyle={{ paddingBottom: insets.bottom + 110 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.hero, { height: heroHeight }]}>
          {worker.photo ? (
            <Image
              source={worker.photo}
              style={[styles.heroPhoto, { width, height: width }]}
              resizeMode="cover"
              accessibilityRole="image"
              accessibilityLabel={`Photo of ${worker.name}`}
              accessibilityIgnoresInvertColors
            />
          ) : (
            <View style={styles.heroGlow} />
          )}
          <View style={[styles.heroBar, { paddingTop: insets.top + 8 }]}>
            <BackButton onPress={onBack} variant="outline" />
            <Pressable
              onPress={() => setSaved(v => !v)}
              accessibilityRole="button"
              accessibilityLabel={saved ? 'Remove from saved' : 'Save worker'}
              accessibilityState={{ selected: saved }}
              style={({ pressed }) => [
                styles.heroButton,
                pressed && styles.pressed,
              ]}
            >
              <Icon
                name={saved ? 'bookmarkFilled' : 'bookmark'}
                color={saved ? colors.tealMid : colors.textPrimary}
                size={20}
              />
            </Pressable>
          </View>
          <View
            style={worker.photo ? styles.heroPhotoFooter : styles.heroAvatar}
          >
            {!worker.photo && <Avatar name={worker.name} size={150} />}
            {worker.verified && (
              <View
                style={[
                  styles.verified,
                  !!worker.photo && styles.verifiedOnPhoto,
                ]}
              >
                <Icon
                  name="check"
                  color={colors.white}
                  size={14}
                  strokeWidth={3.5}
                />
                <Text style={styles.verifiedText}>Verified</Text>
              </View>
            )}
          </View>
        </View>

        <View style={styles.sheet}>
          <View style={styles.nameRow}>
            <Text style={styles.name} accessibilityRole="header">
              {worker.name}
            </Text>
            <View style={styles.tag}>
              <Text style={styles.tagText}>{worker.category}</Text>
            </View>
            <View style={styles.rating}>
              <Icon name="star" color={colors.rating} size={16} />
              <Text style={styles.ratingText}>
                {worker.rating.toFixed(1)}
                <Text style={styles.reviews}> ({worker.reviews})</Text>
              </Text>
            </View>
          </View>

          <View style={styles.locationRow}>
            <Icon name="pin" color={colors.textSecondary} size={16} />
            <Text style={styles.location}>{worker.location}</Text>
          </View>

          <Text style={styles.price}>
            {formatPrice(worker.price)}
            {worker.priceUnit && (
              <Text style={styles.priceUnit}>
                {'  '}({UNIT_TEXT[worker.priceUnit]})
              </Text>
            )}
          </Text>

          <View style={styles.divider} />

          <Text style={styles.sectionTitle}>About Me</Text>
          <Text style={styles.about}>{worker.about}</Text>

          <View style={styles.gallery}>
            <SectionHeader title="Gallery" />
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.galleryRow}
            >
              {[0, 1, 2, 3].map(i => (
                <View
                  key={i}
                  style={[styles.galleryTile, i % 2 === 1 && styles.tileAlt]}
                  accessibilityLabel={`${worker.category} work photo ${i + 1}`}
                >
                  <Text style={styles.galleryEmoji}>{emoji}</Text>
                </View>
              ))}
            </ScrollView>
          </View>
        </View>
      </ScrollView>

      <View style={[styles.bottomBar, { paddingBottom: insets.bottom + 12 }]}>
        <Button
          title="Message"
          variant="outline"
          size="md"
          onPress={() => onMessage(worker)}
          leftIcon={<Icon name="chat" color={colors.tealMid} size={18} />}
          style={styles.bottomButton}
        />
        <Button
          title="Book Now"
          size="md"
          onPress={() => onBook?.(worker)}
          leftIcon={<Icon name="calendar" color={colors.white} size={18} />}
          style={styles.bottomButton}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  hero: {
    overflow: 'hidden',
    backgroundColor: colors.tealSoft,
    backgroundImage: `linear-gradient(180deg, ${colors.tealSoft} 0%, #F4FBFB 100%)`,
  },
  heroGlow: {
    position: 'absolute',
    alignSelf: 'center',
    bottom: -60,
    width: 320,
    height: 320,
    borderRadius: 160,
    backgroundColor: 'rgba(28, 181, 176, 0.12)',
  },
  heroBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
  },
  heroButton: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
  },
  pressed: {
    opacity: 0.7,
  },
  heroAvatar: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 24,
  },
  heroPhoto: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
  heroPhotoFooter: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'flex-start',
    paddingHorizontal: 20,
    paddingBottom: SHEET_OVERLAP + 16,
  },
  verifiedOnPhoto: {
    marginTop: 0,
  },
  verified: {
    marginTop: -16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 999,
    borderWidth: 2,
    borderColor: colors.white,
    backgroundColor: colors.tealMid,
  },
  verifiedText: {
    fontSize: 12,
    fontFamily: fonts.bold,
    color: colors.white,
  },
  sheet: {
    marginTop: -SHEET_OVERLAP,
    paddingHorizontal: 20,
    paddingTop: 24,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    backgroundColor: colors.white,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
  },
  name: {
    flexShrink: 1,
    fontSize: 22,
    fontFamily: fonts.extraBold,
    color: colors.textPrimary,
  },
  tag: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: '#FFEDE5',
  },
  tagText: {
    fontSize: 12,
    fontFamily: fonts.bold,
    color: colors.accent,
  },
  rating: {
    marginLeft: 'auto',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ratingText: {
    fontSize: 14,
    fontFamily: fonts.bold,
    color: colors.textPrimary,
  },
  reviews: {
    fontFamily: fonts.regular,
    color: colors.textSecondary,
  },
  locationRow: {
    marginTop: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  location: {
    fontSize: 14,
    fontFamily: fonts.medium,
    color: colors.textSecondary,
  },
  price: {
    marginTop: 14,
    fontSize: 22,
    fontFamily: fonts.extraBold,
    color: colors.tealMid,
  },
  priceUnit: {
    fontSize: 13,
    fontFamily: fonts.medium,
    color: colors.textSecondary,
  },
  divider: {
    height: 1,
    marginVertical: 18,
    backgroundColor: colors.border,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: fonts.extraBold,
    color: colors.textPrimary,
  },
  about: {
    marginTop: 8,
    fontSize: 14,
    lineHeight: 22,
    fontFamily: fonts.regular,
    color: colors.textSecondary,
  },
  gallery: {
    marginTop: 22,
  },
  galleryRow: {
    gap: 12,
    paddingTop: 14,
  },
  galleryTile: {
    width: 104,
    height: 104,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.tealSoft,
  },
  tileAlt: {
    backgroundColor: '#FFEDE5',
  },
  galleryEmoji: {
    fontSize: 40,
  },
  bottomBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    gap: 12,
    paddingTop: 12,
    paddingHorizontal: 20,
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  bottomButton: {
    flex: 1,
  },
});
