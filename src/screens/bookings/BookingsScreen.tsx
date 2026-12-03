import { useMemo, useState } from 'react';
import {
  Alert,
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  BookingCard,
  FilterChips,
  ScreenHeader,
  type FilterChip,
} from '../../components';
import { createMockBookings } from '../../services/bookings';
import { ALL_WORKERS } from '../../services/home';
import { colors, fonts } from '../../theme';
import type { Booking, BookingStatus } from '../../types/booking';
import {
  BOOKING_STATUSES,
  BOOKING_STATUS_LABEL,
  acceptQuote,
  bookingsWithStatus,
  cancelBooking,
  completeBooking,
  countByStatus,
  declineQuote,
  rateBooking,
} from '../../utils/bookings';

type Props = {
  onBack: () => void;
  onMessage: (workerId: string) => void;
  onViewWorker: (workerId: string) => void;
};

const EMPTY_TEXT: Record<BookingStatus, string> = {
  pending: 'Jobs you post will wait here while workers send quotes.',
  confirmed: 'Accept a quote and the booking shows up here.',
  ongoing: 'Jobs that are being worked on right now show up here.',
  completed: 'Finished jobs show up here so you can rate and rebook.',
  cancelled: 'Nothing cancelled. Nice!',
};

const findWorker = (id: string) => ALL_WORKERS.find(w => w.id === id);

export function BookingsScreen({ onBack, onMessage, onViewWorker }: Props) {
  const insets = useSafeAreaInsets();
  const [bookings, setBookings] = useState<Booking[]>(createMockBookings);
  const [status, setStatus] = useState<BookingStatus>('pending');

  const counts = useMemo(() => countByStatus(bookings), [bookings]);
  const visible = useMemo(
    () => bookingsWithStatus(bookings, status),
    [bookings, status],
  );

  const chips: FilterChip<BookingStatus>[] = BOOKING_STATUSES.map(key => ({
    key,
    label: BOOKING_STATUS_LABEL[key],
    count: counts[key],
  }));

  function handleAccept(bookingId: string, workerId: string) {
    const name = findWorker(workerId)?.name ?? 'this worker';
    Alert.alert('Accept quote?', `${name} will be booked for this job.`, [
      { text: 'Not now', style: 'cancel' },
      {
        text: 'Accept',
        onPress: () => {
          setBookings(prev => acceptQuote(prev, bookingId, workerId));
          setStatus('confirmed');
        },
      },
    ]);
  }

  function handleCancel(booking: Booking) {
    Alert.alert(
      'Cancel this job?',
      booking.status === 'confirmed'
        ? 'The worker will be told the booking is cancelled.'
        : 'Your job post will be removed and quotes closed.',
      [
        { text: 'Keep it', style: 'cancel' },
        {
          text: 'Cancel job',
          style: 'destructive',
          onPress: () => setBookings(prev => cancelBooking(prev, booking.id)),
        },
      ],
    );
  }

  function handleComplete(booking: Booking) {
    Alert.alert('Mark as complete?', 'Confirm the work has been finished.', [
      { text: 'Not yet', style: 'cancel' },
      {
        text: 'Complete',
        onPress: () => {
          setBookings(prev => completeBooking(prev, booking.id));
          setStatus('completed');
        },
      },
    ]);
  }

  return (
    <View style={styles.container}>
      <ScreenHeader title="Bookings" onBack={onBack} />

      <View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.padded}
        >
          <FilterChips chips={chips} activeKey={status} onChange={setStatus} />
        </ScrollView>
      </View>

      <FlatList
        data={visible}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <BookingCard
            booking={item}
            findWorker={findWorker}
            onAcceptQuote={handleAccept}
            onDeclineQuote={(bookingId, workerId) =>
              setBookings(prev => declineQuote(prev, bookingId, workerId))
            }
            onCancel={handleCancel}
            onComplete={handleComplete}
            onRate={(bookingId, stars) =>
              setBookings(prev => rateBooking(prev, bookingId, stars))
            }
            onMessage={onMessage}
            onViewWorker={onViewWorker}
          />
        )}
        ItemSeparatorComponent={Gap}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyTitle}>
              No {BOOKING_STATUS_LABEL[status].toLowerCase()}
            </Text>
            <Text style={styles.emptyText}>{EMPTY_TEXT[status]}</Text>
          </View>
        }
        contentContainerStyle={[
          styles.list,
          { paddingBottom: insets.bottom + 24 },
        ]}
        showsVerticalScrollIndicator={false}
      />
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
  padded: {
    paddingHorizontal: 20,
  },
  list: {
    paddingTop: 18,
    paddingHorizontal: 20,
  },
  gap: {
    height: 14,
  },
  empty: {
    alignItems: 'center',
    paddingTop: 48,
    paddingHorizontal: 24,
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
    fontFamily: fonts.regular,
    textAlign: 'center',
    color: colors.textSecondary,
  },
});
