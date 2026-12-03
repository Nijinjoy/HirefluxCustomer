import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Avatar, Icon, ScreenHeader } from '../../components';
import { MOCK_REVIEWS } from '../../services/account';
import { ALL_WORKERS } from '../../services/home';
import { colors, fonts } from '../../theme';
import { averageRating } from '../../utils/account';
import { formatBookingDate } from '../../utils/bookings';

type Props = {
  onBack: () => void;
  onViewWorker: (workerId: string) => void;
};

export function ReviewsScreen({ onBack, onViewWorker }: Props) {
  const insets = useSafeAreaInsets();
  const avg = averageRating(MOCK_REVIEWS.map(r => r.rating));

  return (
    <View style={styles.container}>
      <ScreenHeader title="My reviews" onBack={onBack} />
      <FlatList
        data={MOCK_REVIEWS}
        keyExtractor={r => r.id}
        contentContainerStyle={[
          styles.content,
          { paddingBottom: insets.bottom + 24 },
        ]}
        ItemSeparatorComponent={Gap}
        ListHeaderComponent={
          avg === null ? undefined : (
            <View style={styles.summary}>
              <Text style={styles.summaryValue}>{avg.toFixed(1)}</Text>
              <View>
                <Stars value={Math.round(avg)} size={18} />
                <Text style={styles.summaryText}>
                  Average of {MOCK_REVIEWS.length} reviews you've given
                </Text>
              </View>
            </View>
          )
        }
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyTitle}>No reviews yet</Text>
            <Text style={styles.emptyText}>
              Rate completed jobs in My bookings and they'll show up here.
            </Text>
          </View>
        }
        renderItem={({ item }) => {
          const worker = ALL_WORKERS.find(w => w.id === item.workerId);
          return (
            <View style={styles.card}>
              <Pressable
                onPress={() => worker && onViewWorker(worker.id)}
                disabled={!worker}
                accessibilityRole="button"
                style={styles.cardTop}
              >
                <Avatar
                  name={worker?.name ?? '?'}
                  photo={worker?.photo}
                  size={40}
                />
                <View style={styles.flex}>
                  <Text style={styles.workerName} numberOfLines={1}>
                    {worker?.name ?? 'Worker'}
                  </Text>
                  <Text style={styles.job} numberOfLines={1}>
                    {item.job}
                  </Text>
                </View>
                <Text style={styles.date}>{formatBookingDate(item.date)}</Text>
              </Pressable>
              <View style={styles.starsRow}>
                <Stars value={item.rating} size={16} />
              </View>
              <Text style={styles.text}>{item.text}</Text>
            </View>
          );
        }}
      />
    </View>
  );
}

function Stars({ value, size }: { value: number; size: number }) {
  return (
    <View
      style={styles.stars}
      accessible
      accessibilityLabel={`${value} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map(n => (
        <Icon
          key={n}
          name="star"
          size={size}
          color={n <= value ? colors.rating : colors.border}
        />
      ))}
    </View>
  );
}

function Gap() {
  return <View style={styles.gap} />;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  content: {
    paddingHorizontal: 20,
  },
  summary: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginBottom: 18,
    padding: 16,
    borderRadius: 18,
    backgroundColor: colors.tealSoft,
  },
  summaryValue: {
    fontSize: 36,
    fontFamily: fonts.extraBold,
    color: colors.tealDeep,
  },
  summaryText: {
    marginTop: 4,
    fontSize: 13,
    fontFamily: fonts.medium,
    color: colors.textSecondary,
  },
  card: {
    padding: 16,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.border,
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  flex: {
    flex: 1,
  },
  workerName: {
    fontSize: 15,
    fontFamily: fonts.bold,
    color: colors.textPrimary,
  },
  job: {
    marginTop: 2,
    fontSize: 13,
    fontFamily: fonts.medium,
    color: colors.textSecondary,
  },
  date: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.textSecondary,
  },
  starsRow: {
    marginTop: 12,
  },
  stars: {
    flexDirection: 'row',
    gap: 2,
  },
  text: {
    marginTop: 8,
    fontSize: 14,
    lineHeight: 21,
    fontFamily: fonts.medium,
    color: colors.textPrimary,
  },
  gap: {
    height: 12,
  },
  empty: {
    alignItems: 'center',
    paddingTop: 48,
  },
  emptyTitle: {
    fontSize: 18,
    fontFamily: fonts.bold,
    color: colors.textPrimary,
  },
  emptyText: {
    marginTop: 6,
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
    fontFamily: fonts.regular,
    color: colors.textSecondary,
  },
});
