import { StyleSheet, Text, View } from 'react-native';
import { colors, fonts } from '../theme';
import type { Worker } from '../types/worker';
import { formatPrice } from '../utils/price';
import { Avatar } from './Avatar';
import { Button } from './Button';
import { Icon } from './Icon';

type Props = {
  worker: Worker;
  onViewProfile?: (worker: Worker) => void;
  onBook?: (worker: Worker) => void;
};

const AVATAR_SIZE = 56;

export function WorkerCard({ worker, onViewProfile, onBook }: Props) {
  const { name, service, category, price, priceUnit, rating, reviews } = worker;

  return (
    <View style={styles.card}>
      <View style={styles.top}>
        <View>
          <Avatar name={name} size={AVATAR_SIZE} photo={worker.photo} />
          {worker.verified && (
            <View style={styles.verified} accessibilityLabel="Verified">
              <Icon
                name="check"
                color={colors.white}
                size={10}
                strokeWidth={3.5}
              />
            </View>
          )}
        </View>

        <View style={styles.info}>
          <View style={styles.titleRow}>
            <Text style={styles.service} numberOfLines={1}>
              {service}
            </Text>
            <View style={styles.tag}>
              <Text style={styles.tagText}>{category}</Text>
            </View>
          </View>
          <Text style={styles.name} numberOfLines={1}>
            {name}
          </Text>
          <View style={styles.metaRow}>
            <Text style={styles.price}>{formatPrice(price, priceUnit)}</Text>
            <View style={styles.dot} />
            <Icon name="star" color={colors.rating} size={14} />
            <Text style={styles.rating}>
              {rating.toFixed(1)}{' '}
              <Text style={styles.reviews}>({reviews} reviews)</Text>
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.actions}>
        <Button
          title="View Profile"
          variant="outline"
          size="sm"
          onPress={() => onViewProfile?.(worker)}
          leftIcon={<Icon name="eye" color={colors.tealMid} size={16} />}
          style={styles.action}
        />
        <Button
          title="Book Now"
          size="sm"
          onPress={() => onBook?.(worker)}
          leftIcon={<Icon name="calendar" color={colors.white} size={16} />}
          style={styles.action}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 16,
    borderRadius: 22,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    boxShadow: '0px 8px 20px rgba(6, 81, 79, 0.06)',
  },
  top: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  verified: {
    position: 'absolute',
    right: -1,
    bottom: -1,
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.white,
    backgroundColor: colors.tealMid,
  },
  info: {
    flex: 1,
    marginLeft: 14,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  service: {
    flex: 1,
    fontSize: 16,
    fontFamily: fonts.bold,
    color: colors.textPrimary,
  },
  tag: {
    marginLeft: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: '#FFEDE5',
  },
  tagText: {
    fontSize: 11,
    fontFamily: fonts.bold,
    color: colors.accent,
  },
  name: {
    marginTop: 2,
    fontSize: 13,
    fontFamily: fonts.medium,
    color: colors.textSecondary,
  },
  metaRow: {
    marginTop: 6,
    flexDirection: 'row',
    alignItems: 'center',
  },
  price: {
    fontSize: 15,
    fontFamily: fonts.extraBold,
    color: colors.tealMid,
  },
  dot: {
    width: 4,
    height: 4,
    marginHorizontal: 8,
    borderRadius: 2,
    backgroundColor: colors.border,
  },
  rating: {
    marginLeft: 4,
    fontSize: 13,
    fontFamily: fonts.bold,
    color: colors.textPrimary,
  },
  reviews: {
    fontFamily: fonts.regular,
    color: colors.textSecondary,
  },
  actions: {
    marginTop: 14,
    flexDirection: 'row',
    gap: 10,
  },
  action: {
    flex: 1,
  },
});
