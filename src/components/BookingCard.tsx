import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, fonts } from '../theme';
import type { Booking, BookingStatus, Quotation } from '../types/booking';
import type { Worker } from '../types/worker';
import { formatBookingDate } from '../utils/bookings';
import { formatPrice } from '../utils/price';
import { Avatar } from './Avatar';
import { Button } from './Button';
import { Icon } from './Icon';

type Props = {
  booking: Booking;
  findWorker: (id: string) => Worker | undefined;
  onAcceptQuote: (bookingId: string, workerId: string) => void;
  onDeclineQuote: (bookingId: string, workerId: string) => void;
  onCancel: (booking: Booking) => void;
  onComplete: (booking: Booking) => void;
  onRate: (bookingId: string, stars: number) => void;
  onMessage: (workerId: string) => void;
  onViewWorker: (workerId: string) => void;
};

const STATUS_TONE: Record<
  BookingStatus,
  { label: string; fg: string; bg: string }
> = {
  pending: { label: 'Awaiting quotes', fg: '#9A5B00', bg: '#FFF4DC' },
  confirmed: { label: 'Confirmed', fg: colors.primaryDark, bg: '#E4EEFF' },
  ongoing: { label: 'In progress', fg: colors.tealDeep, bg: colors.tealSoft },
  completed: { label: 'Completed', fg: colors.emeraldDeep, bg: '#E2F7EC' },
  cancelled: { label: 'Cancelled', fg: '#B42318', bg: '#FDECEC' },
};

export function BookingCard({
  booking,
  findWorker,
  onAcceptQuote,
  onDeclineQuote,
  onCancel,
  onComplete,
  onRate,
  onMessage,
  onViewWorker,
}: Props) {
  const tone = STATUS_TONE[booking.status];
  const worker = booking.workerId ? findWorker(booking.workerId) : undefined;
  const { status } = booking;
  const hasActions = status === 'pending' || !!worker;

  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <Text style={styles.category}>{booking.category}</Text>
        <View style={[styles.badge, { backgroundColor: tone.bg }]}>
          <Text style={[styles.badgeText, { color: tone.fg }]}>
            {status === 'pending' && booking.quotes.length > 0
              ? `${booking.quotes.length} quote${
                  booking.quotes.length === 1 ? '' : 's'
                }`
              : tone.label}
          </Text>
        </View>
      </View>

      <Text style={styles.title} numberOfLines={2}>
        {booking.title}
      </Text>

      <View style={styles.metaRow}>
        <Meta icon="calendar" text={formatBookingDate(booking.date)} />
        <Meta icon="pin" text={booking.location} />
      </View>

      {status === 'pending' && (
        <View style={styles.section}>
          {booking.quotes.length === 0 ? (
            <View style={styles.notice}>
              <Text style={styles.noticeText}>
                Your job is live. Nearby workers will send quotes soon.
              </Text>
            </View>
          ) : (
            booking.quotes.map(quote => (
              <QuoteRow
                key={quote.workerId}
                quote={quote}
                worker={findWorker(quote.workerId)}
                onAccept={() => onAcceptQuote(booking.id, quote.workerId)}
                onDecline={() => onDeclineQuote(booking.id, quote.workerId)}
                onViewWorker={() => onViewWorker(quote.workerId)}
              />
            ))
          )}
        </View>
      )}

      {status !== 'pending' && worker && (
        <View style={styles.section}>
          <WorkerRow
            worker={worker}
            price={
              booking.amount !== undefined
                ? formatPrice(booking.amount, booking.unit)
                : undefined
            }
            onPress={() => onViewWorker(worker.id)}
          />
        </View>
      )}

      {status === 'ongoing' && !!booking.progress && (
        <View style={styles.progress}>
          <View style={styles.progressDot} />
          <Text style={styles.progressText}>{booking.progress}</Text>
        </View>
      )}

      {status === 'completed' && (
        <Stars
          value={booking.rating}
          onRate={stars => onRate(booking.id, stars)}
        />
      )}

      {status === 'cancelled' && !!booking.cancelReason && (
        <Text style={styles.cancelReason}>{booking.cancelReason}</Text>
      )}

      {hasActions && (
        <View style={styles.actions}>
          {status === 'pending' && (
            <Button
              title="Cancel job"
              variant="ghost"
              size="sm"
              fullWidth={false}
              onPress={() => onCancel(booking)}
              labelStyle={styles.dangerLabel}
            />
          )}
          {status === 'confirmed' && worker && (
            <>
              <Button
                title="Cancel"
                variant="ghost"
                size="sm"
                fullWidth={false}
                onPress={() => onCancel(booking)}
                labelStyle={styles.dangerLabel}
              />
              <Button
                title="Message"
                variant="secondary"
                size="sm"
                fullWidth={false}
                onPress={() => onMessage(worker.id)}
              />
            </>
          )}
          {status === 'ongoing' && worker && (
            <>
              <Button
                title="Message"
                variant="secondary"
                size="sm"
                fullWidth={false}
                onPress={() => onMessage(worker.id)}
              />
              <Button
                title="Mark as complete"
                size="sm"
                fullWidth={false}
                onPress={() => onComplete(booking)}
              />
            </>
          )}
          {(status === 'completed' || status === 'cancelled') && worker && (
            <Button
              title="Book again"
              variant="outline"
              size="sm"
              fullWidth={false}
              onPress={() => onViewWorker(worker.id)}
            />
          )}
        </View>
      )}
    </View>
  );
}

function Meta({ icon, text }: { icon: 'calendar' | 'pin'; text: string }) {
  return (
    <View style={styles.meta}>
      <Icon name={icon} color={colors.textSecondary} size={15} />
      <Text style={styles.metaText} numberOfLines={1}>
        {text}
      </Text>
    </View>
  );
}

function WorkerRow({
  worker,
  price,
  onPress,
}: {
  worker: Worker;
  price?: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`View ${worker.name}'s profile`}
      style={({ pressed }) => [styles.workerRow, pressed && styles.pressed]}
    >
      <Avatar name={worker.name} photo={worker.photo} size={40} />
      <View style={styles.workerBody}>
        <Text style={styles.workerName} numberOfLines={1}>
          {worker.name}
        </Text>
        <View style={styles.ratingRow}>
          <Icon name="star" color={colors.rating} size={13} />
          <Text style={styles.ratingText}>
            {worker.rating.toFixed(1)} · {worker.service}
          </Text>
        </View>
      </View>
      {!!price && <Text style={styles.price}>{price}</Text>}
    </Pressable>
  );
}

function QuoteRow({
  quote,
  worker,
  onAccept,
  onDecline,
  onViewWorker,
}: {
  quote: Quotation;
  worker?: Worker;
  onAccept: () => void;
  onDecline: () => void;
  onViewWorker: () => void;
}) {
  if (!worker) {
    return null;
  }
  return (
    <View style={styles.quote}>
      <WorkerRow
        worker={worker}
        price={formatPrice(quote.amount, quote.unit)}
        onPress={onViewWorker}
      />
      {!!quote.note && <Text style={styles.quoteNote}>“{quote.note}”</Text>}
      <View style={styles.quoteActions}>
        <Button
          title="Decline"
          variant="outline"
          size="sm"
          onPress={onDecline}
          style={styles.quoteButton}
        />
        <Button
          title="Accept"
          size="sm"
          onPress={onAccept}
          style={styles.quoteButton}
        />
      </View>
    </View>
  );
}

function Stars({
  value,
  onRate,
}: {
  value?: number;
  onRate: (stars: number) => void;
}) {
  return (
    <View style={styles.stars}>
      <Text style={styles.starsLabel}>
        {value ? 'Your rating' : 'Rate this job'}
      </Text>
      <View style={styles.starsRow} accessibilityRole="adjustable">
        {[1, 2, 3, 4, 5].map(n => (
          <Pressable
            key={n}
            onPress={() => onRate(n)}
            hitSlop={4}
            accessibilityRole="button"
            accessibilityLabel={`${n} star${n === 1 ? '' : 's'}`}
            accessibilityState={{ selected: !!value && n <= value }}
          >
            <Icon
              name="star"
              size={22}
              color={value && n <= value ? colors.rating : colors.border}
            />
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 16,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.white,
    boxShadow: '0px 6px 18px rgba(26, 29, 46, 0.06)',
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  category: {
    fontSize: 12,
    fontFamily: fonts.bold,
    letterSpacing: 0.6,
    textTransform: 'uppercase',
    color: colors.tealMid,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  badgeText: {
    fontSize: 12,
    fontFamily: fonts.bold,
  },
  title: {
    marginTop: 6,
    fontSize: 17,
    fontFamily: fonts.bold,
    color: colors.textPrimary,
  },
  metaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    columnGap: 16,
    rowGap: 4,
    marginTop: 8,
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    flexShrink: 1,
  },
  metaText: {
    flexShrink: 1,
    fontSize: 13,
    fontFamily: fonts.medium,
    color: colors.textSecondary,
  },
  section: {
    marginTop: 14,
    gap: 10,
  },
  notice: {
    padding: 12,
    borderRadius: 14,
    backgroundColor: colors.background,
  },
  noticeText: {
    fontSize: 13,
    lineHeight: 19,
    fontFamily: fonts.medium,
    color: colors.textSecondary,
  },
  workerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  pressed: {
    opacity: 0.7,
  },
  workerBody: {
    flex: 1,
  },
  workerName: {
    fontSize: 15,
    fontFamily: fonts.bold,
    color: colors.textPrimary,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
  },
  ratingText: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.textSecondary,
  },
  price: {
    fontSize: 15,
    fontFamily: fonts.extraBold,
    color: colors.tealDeep,
  },
  quote: {
    padding: 12,
    gap: 10,
    borderRadius: 16,
    backgroundColor: colors.background,
  },
  quoteNote: {
    fontSize: 13,
    lineHeight: 19,
    fontFamily: fonts.medium,
    color: colors.textPrimary,
  },
  quoteActions: {
    flexDirection: 'row',
    gap: 10,
  },
  quoteButton: {
    flex: 1,
  },
  progress: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 12,
  },
  progressDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.teal,
  },
  progressText: {
    flexShrink: 1,
    fontSize: 13,
    fontFamily: fonts.semiBold,
    color: colors.tealDeep,
  },
  stars: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 14,
  },
  starsLabel: {
    fontSize: 13,
    fontFamily: fonts.semiBold,
    color: colors.textSecondary,
  },
  starsRow: {
    flexDirection: 'row',
    gap: 4,
  },
  cancelReason: {
    marginTop: 12,
    fontSize: 13,
    fontFamily: fonts.medium,
    color: colors.textSecondary,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
    marginTop: 14,
  },
  dangerLabel: {
    color: '#B42318',
  },
});
