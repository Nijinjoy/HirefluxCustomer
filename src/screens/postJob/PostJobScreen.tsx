import { useCallback, useMemo, useState, type ReactNode } from 'react';
import {
  BackHandler,
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { launchImageLibrary } from 'react-native-image-picker';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  BackButton,
  Button,
  FormInput,
  Icon,
  useFloatingTabBarSpace,
} from '../../components';
import { MOST_BOOKED_SERVICES } from '../../services/home';
import { colors, fonts } from '../../theme';
import type { JobPhoto, JobPostDraft, JobPostErrors } from '../../types/job';
import {
  CUSTOM_CATEGORY_MAX,
  EMPTY_JOB_POST,
  JOB_DESCRIPTION_MAX,
  JOB_PHOTOS_MAX,
  JOB_POST_STEPS,
  OTHER_CATEGORY,
  OTHER_CATEGORY_ID,
  fromDateKey,
  jobCategoryLabel,
  toDateKey,
  upcomingDates,
  validateJobPost,
  validateJobPostFields,
} from '../../utils/jobPost';

const ERROR_COLOR = '#E5484D';
const PHOTO_SIZE = 84;
const CATEGORY_OPTIONS = [...MOST_BOOKED_SERVICES, OTHER_CATEGORY];
const LAST_STEP = JOB_POST_STEPS.length - 1;
const REVIEW_STEP = LAST_STEP;

const weekday = (d: Date) =>
  d.toLocaleDateString('en-IN', { weekday: 'short' });
const month = (d: Date) => d.toLocaleDateString('en-IN', { month: 'short' });
const longDate = (d: Date) =>
  d.toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });

export function PostJobScreen() {
  const insets = useSafeAreaInsets();
  const tabBarSpace = useFloatingTabBarSpace();
  const [draft, setDraft] = useState<JobPostDraft>(EMPTY_JOB_POST);
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<JobPostErrors>({});
  const [showErrors, setShowErrors] = useState(false);
  /** Set when a step was opened from the review screen's Edit link. */
  const [editingFromReview, setEditingFromReview] = useState(false);
  const [posted, setPosted] = useState<JobPostDraft | null>(null);
  const dates = useMemo(() => upcomingDates(), []);
  const todayKey = toDateKey(dates[0]);

  const current = JOB_POST_STEPS[step];

  function update<K extends keyof JobPostDraft>(
    key: K,
    value: JobPostDraft[K],
  ) {
    const next = { ...draft, [key]: value };
    setDraft(next);
    if (showErrors) {
      setErrors(validateJobPostFields(next, current.fields));
    }
  }

  const goTo = useCallback((next: number) => {
    setStep(next);
    setErrors({});
    setShowErrors(false);
  }, []);

  function handleNext() {
    const stepErrors = validateJobPostFields(draft, current.fields);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      setShowErrors(true);
      return;
    }
    if (editingFromReview) {
      setEditingFromReview(false);
      goTo(REVIEW_STEP);
      return;
    }
    goTo(step + 1);
  }

  const handleBack = useCallback(() => {
    if (step === 0) {
      return false;
    }
    if (editingFromReview) {
      setEditingFromReview(false);
      goTo(REVIEW_STEP);
    } else {
      goTo(step - 1);
    }
    return true;
  }, [step, editingFromReview, goTo]);

  // Android back button steps back through the form instead of leaving it.
  useFocusEffect(
    useCallback(() => {
      const sub = BackHandler.addEventListener('hardwareBackPress', handleBack);
      return () => sub.remove();
    }, [handleBack]),
  );

  function editStep(index: number) {
    setEditingFromReview(true);
    goTo(index);
  }

  function handlePost() {
    const allErrors = validateJobPost(draft);
    const firstBadStep = JOB_POST_STEPS.findIndex(s =>
      s.fields.some(f => allErrors[f]),
    );
    if (firstBadStep !== -1) {
      setEditingFromReview(true);
      setStep(firstBadStep);
      setErrors(
        validateJobPostFields(draft, JOB_POST_STEPS[firstBadStep].fields),
      );
      setShowErrors(true);
      return;
    }
    setPosted(draft);
  }

  function handleReset() {
    setDraft(EMPTY_JOB_POST);
    setEditingFromReview(false);
    goTo(0);
    setPosted(null);
  }

  async function addPhotos() {
    const remaining = JOB_PHOTOS_MAX - draft.photos.length;
    if (remaining <= 0) {
      return;
    }
    const result = await launchImageLibrary({
      mediaType: 'photo',
      selectionLimit: remaining,
      quality: 0.8,
      maxWidth: 1600,
      maxHeight: 1600,
    });
    if (result.didCancel || result.errorCode || !result.assets) {
      return;
    }
    const picked: JobPhoto[] = result.assets
      .filter(a => !!a.uri)
      .map(a => ({ uri: a.uri!, fileName: a.fileName, type: a.type }));
    update('photos', [...draft.photos, ...picked].slice(0, JOB_PHOTOS_MAX));
  }

  function removePhoto(uri: string) {
    update(
      'photos',
      draft.photos.filter(p => p.uri !== uri),
    );
  }

  if (posted) {
    const isCustom = posted.categoryId === OTHER_CATEGORY_ID;
    const label = jobCategoryLabel(posted, MOST_BOOKED_SERVICES) ?? 'Job';
    return (
      <View
        style={[
          styles.container,
          styles.success,
          { paddingTop: insets.top + 12, paddingBottom: tabBarSpace },
        ]}
      >
        <StatusBar barStyle="dark-content" />
        <View style={styles.successBadge}>
          <Icon name="check" color={colors.white} size={36} strokeWidth={2.5} />
        </View>
        <Text style={styles.successTitle} accessibilityRole="header">
          Job posted
        </Text>
        <Text style={styles.successText}>
          We'll let nearby {isCustom ? 'worker' : label.toLowerCase()}s know.
          You'll get a message when someone responds.
        </Text>
        <View style={styles.successButton}>
          <Button title="Post another job" onPress={handleReset} />
        </View>
      </View>
    );
  }

  const categoryLabel = jobCategoryLabel(draft, MOST_BOOKED_SERVICES);
  const categoryEmoji = CATEGORY_OPTIONS.find(
    c => c.id === draft.categoryId,
  )?.emoji;

  function renderStep() {
    switch (current.key) {
      case 'category':
        return (
          <Section error={showErrors ? errors.categoryId : undefined}>
            <View style={styles.grid}>
              {CATEGORY_OPTIONS.map(service => {
                const active = service.id === draft.categoryId;
                return (
                  <Pressable
                    key={service.id}
                    onPress={() => update('categoryId', service.id)}
                    accessibilityRole="radio"
                    accessibilityLabel={service.label}
                    accessibilityState={{ selected: active }}
                    style={({ pressed }) => [
                      styles.tile,
                      styles.category,
                      active && styles.tileActive,
                      pressed && styles.pressed,
                    ]}
                  >
                    <Text style={styles.categoryEmoji}>{service.emoji}</Text>
                    <Text
                      style={[
                        styles.tileLabel,
                        active && styles.tileLabelActive,
                      ]}
                      numberOfLines={1}
                    >
                      {service.label}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
            {draft.categoryId === OTHER_CATEGORY_ID && (
              <View style={styles.customCategory}>
                <FormInput
                  value={draft.customCategory}
                  onChangeText={v => update('customCategory', v)}
                  placeholder="What kind of work? e.g. Tiler, AC repair"
                  maxLength={CUSTOM_CATEGORY_MAX}
                  invalid={showErrors && !!errors.categoryId}
                  autoFocus
                  autoCapitalize="words"
                  returnKeyType="done"
                />
              </View>
            )}
          </Section>
        );

      case 'details':
        return (
          <>
            <Section
              label="What needs doing?"
              error={showErrors ? errors.description : undefined}
            >
              <FormInput
                value={draft.description}
                onChangeText={v => update('description', v)}
                placeholder="e.g. Kitchen tap has been dripping for two days and the handle is loose."
                multiline
                maxLength={JOB_DESCRIPTION_MAX}
                invalid={showErrors && !!errors.description}
                style={styles.multiline}
              />
              <Text style={styles.counter}>
                {draft.description.length}/{JOB_DESCRIPTION_MAX}
              </Text>
            </Section>
            <Section
              label={`Photos (${draft.photos.length}/${JOB_PHOTOS_MAX})`}
              hint="Optional"
              error={showErrors ? errors.photos : undefined}
            >
              <View style={styles.photoRow}>
                {draft.photos.length < JOB_PHOTOS_MAX && (
                  <Pressable
                    onPress={addPhotos}
                    accessibilityRole="button"
                    accessibilityLabel="Add photos"
                    style={({ pressed }) => [
                      styles.photo,
                      styles.addPhoto,
                      pressed && styles.pressed,
                    ]}
                  >
                    <Text style={styles.addPhotoPlus}>+</Text>
                    <Text style={styles.addPhotoLabel}>Add</Text>
                  </Pressable>
                )}
                {draft.photos.map(photo => (
                  <View key={photo.uri} style={styles.photo}>
                    <Image
                      source={{ uri: photo.uri }}
                      style={styles.photoImage}
                    />
                    <Pressable
                      onPress={() => removePhoto(photo.uri)}
                      accessibilityRole="button"
                      accessibilityLabel="Remove photo"
                      hitSlop={8}
                      style={styles.removePhoto}
                    >
                      <Text style={styles.removePhotoText}>×</Text>
                    </Pressable>
                  </View>
                ))}
              </View>
            </Section>
          </>
        );

      case 'whereWhen':
        return (
          <>
            <Section
              label="Location"
              error={showErrors ? errors.location : undefined}
            >
              <View>
                <FormInput
                  value={draft.location}
                  onChangeText={v => update('location', v)}
                  placeholder="House / street, area, city"
                  maxLength={120}
                  invalid={showErrors && !!errors.location}
                  style={styles.withIcon}
                />
                <View style={styles.inputIcon} pointerEvents="none">
                  <Icon name="pin" color={colors.textSecondary} size={18} />
                </View>
              </View>
            </Section>
            <Section
              label="Preferred date"
              error={showErrors ? errors.preferredDate : undefined}
            >
              <View style={styles.grid}>
                {dates.map(date => {
                  const key = toDateKey(date);
                  const active = key === draft.preferredDate;
                  return (
                    <Pressable
                      key={key}
                      onPress={() => update('preferredDate', key)}
                      accessibilityRole="radio"
                      accessibilityLabel={longDate(date)}
                      accessibilityState={{ selected: active }}
                      style={({ pressed }) => [
                        styles.tile,
                        styles.date,
                        active && styles.tileActive,
                        pressed && styles.pressed,
                      ]}
                    >
                      <Text
                        style={[
                          styles.dateWeekday,
                          active && styles.tileLabelActive,
                        ]}
                      >
                        {key === todayKey ? 'Today' : weekday(date)}
                      </Text>
                      <Text
                        style={[
                          styles.dateDay,
                          active && styles.tileLabelActive,
                        ]}
                      >
                        {date.getDate()}
                      </Text>
                      <Text
                        style={[
                          styles.dateWeekday,
                          active && styles.tileLabelActive,
                        ]}
                      >
                        {month(date)}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </Section>
          </>
        );

      case 'review':
        return (
          <View style={styles.reviewList}>
            <ReviewCard title="Category" onEdit={() => editStep(0)}>
              <Text style={styles.reviewValue}>
                {categoryEmoji ? `${categoryEmoji}  ` : ''}
                {categoryLabel}
              </Text>
            </ReviewCard>
            <ReviewCard title="Details" onEdit={() => editStep(1)}>
              <Text style={styles.reviewBody}>{draft.description.trim()}</Text>
              {draft.photos.length > 0 && (
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.reviewPhotos}
                >
                  {draft.photos.map(photo => (
                    <Image
                      key={photo.uri}
                      source={{ uri: photo.uri }}
                      style={styles.reviewPhoto}
                    />
                  ))}
                </ScrollView>
              )}
            </ReviewCard>
            <ReviewCard title="Where and when" onEdit={() => editStep(2)}>
              <ReviewRow icon="pin" text={draft.location.trim()} />
              {draft.preferredDate && (
                <ReviewRow
                  icon="calendar"
                  text={longDate(fromDateKey(draft.preferredDate))}
                />
              )}
            </ReviewCard>
          </View>
        );
    }
  }

  const primaryTitle =
    step === LAST_STEP ? 'Post job' : editingFromReview ? 'Done' : 'Next';

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <StatusBar barStyle="dark-content" />

      <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
        <View style={styles.headerRow}>
          {step > 0 && (
            <BackButton
              onPress={handleBack}
              accessibilityLabel="Previous step"
            />
          )}
          <Text style={styles.headerTitle} accessibilityRole="header">
            Create job
          </Text>
          <Text style={styles.stepCount}>
            Step {step + 1} of {JOB_POST_STEPS.length}
          </Text>
        </View>
        <View
          style={styles.progressTrack}
          accessibilityRole="progressbar"
          accessibilityValue={{
            min: 1,
            max: JOB_POST_STEPS.length,
            now: step + 1,
          }}
        >
          <View
            style={[
              styles.progressFill,
              { width: `${((step + 1) / JOB_POST_STEPS.length) * 100}%` },
            ]}
          />
        </View>
      </View>

      <ScrollView
        key={step}
        style={styles.flex}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>{current.title}</Text>
        <Text style={styles.subtitle}>{current.subtitle}</Text>
        {renderStep()}
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: tabBarSpace }]}>
        <Button
          title={primaryTitle}
          onPress={step === LAST_STEP ? handlePost : handleNext}
        />
      </View>
    </KeyboardAvoidingView>
  );
}

function Section({
  label,
  hint,
  error,
  children,
}: {
  label?: string;
  hint?: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <View style={styles.section}>
      {!!label && (
        <View style={styles.labelRow}>
          <Text style={styles.label}>{label}</Text>
          {!!hint && <Text style={styles.hint}>{hint}</Text>}
        </View>
      )}
      {children}
      {!!error && (
        <Text style={styles.error} accessibilityLiveRegion="polite">
          {error}
        </Text>
      )}
    </View>
  );
}

function ReviewCard({
  title,
  onEdit,
  children,
}: {
  title: string;
  onEdit: () => void;
  children: ReactNode;
}) {
  return (
    <View style={styles.reviewCard}>
      <View style={styles.reviewHeader}>
        <Text style={styles.label}>{title}</Text>
        <Pressable
          onPress={onEdit}
          hitSlop={10}
          accessibilityRole="button"
          accessibilityLabel={`Edit ${title.toLowerCase()}`}
        >
          <Text style={styles.editLink}>Edit</Text>
        </Pressable>
      </View>
      {children}
    </View>
  );
}

function ReviewRow({ icon, text }: { icon: 'pin' | 'calendar'; text: string }) {
  return (
    <View style={styles.reviewRow}>
      <Icon name={icon} color={colors.textSecondary} size={16} />
      <Text style={styles.reviewMeta}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  flex: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingBottom: 12,
    gap: 12,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerTitle: {
    flex: 1,
    fontSize: 20,
    fontFamily: fonts.extraBold,
    color: colors.textPrimary,
  },
  stepCount: {
    fontSize: 13,
    fontFamily: fonts.semiBold,
    color: colors.textSecondary,
  },
  progressTrack: {
    height: 6,
    borderRadius: 3,
    overflow: 'hidden',
    backgroundColor: colors.border,
  },
  progressFill: {
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.tealMid,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 24,
  },
  title: {
    fontSize: 26,
    lineHeight: 34,
    fontFamily: fonts.extraBold,
    color: colors.textPrimary,
  },
  subtitle: {
    marginTop: 4,
    fontSize: 15,
    lineHeight: 21,
    fontFamily: fonts.medium,
    color: colors.textSecondary,
  },
  section: {
    marginTop: 24,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  label: {
    fontSize: 13,
    fontFamily: fonts.bold,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    color: colors.textSecondary,
  },
  hint: {
    fontSize: 13,
    fontFamily: fonts.medium,
    color: colors.textSecondary,
  },
  error: {
    marginTop: 8,
    fontSize: 13,
    fontFamily: fonts.medium,
    color: ERROR_COLOR,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  tile: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: colors.border,
    backgroundColor: colors.white,
  },
  tileActive: {
    borderColor: colors.tealMid,
    backgroundColor: colors.tealSoft,
  },
  tileLabel: {
    fontSize: 13,
    fontFamily: fonts.semiBold,
    color: colors.textSecondary,
  },
  tileLabelActive: {
    color: colors.tealDeep,
  },
  pressed: {
    transform: [{ scale: 0.96 }],
  },
  category: {
    // Three per row, leaving room for the two 10px gaps.
    width: '31%',
    height: 96,
    gap: 8,
    paddingHorizontal: 6,
  },
  categoryEmoji: {
    fontSize: 30,
  },
  customCategory: {
    marginTop: 16,
  },
  multiline: {
    minHeight: 140,
    textAlignVertical: 'top',
  },
  counter: {
    marginTop: 6,
    alignSelf: 'flex-end',
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.textSecondary,
  },
  photoRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  photo: {
    width: PHOTO_SIZE,
    height: PHOTO_SIZE,
    borderRadius: 16,
  },
  photoImage: {
    width: PHOTO_SIZE,
    height: PHOTO_SIZE,
    borderRadius: 16,
    backgroundColor: colors.background,
  },
  addPhoto: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: colors.tealMid,
    backgroundColor: colors.tealSoft,
  },
  addPhotoPlus: {
    fontSize: 26,
    lineHeight: 28,
    fontFamily: fonts.semiBold,
    color: colors.tealDeep,
  },
  addPhotoLabel: {
    fontSize: 12,
    fontFamily: fonts.semiBold,
    color: colors.tealDeep,
  },
  removePhoto: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(26, 29, 46, 0.7)',
  },
  removePhotoText: {
    fontSize: 16,
    lineHeight: 18,
    fontFamily: fonts.bold,
    color: colors.white,
  },
  withIcon: {
    paddingLeft: 42,
  },
  inputIcon: {
    position: 'absolute',
    left: 16,
    top: 0,
    bottom: 0,
    justifyContent: 'center',
  },
  date: {
    // Four per row, leaving room for the three 10px gaps.
    width: '22.5%',
    height: 80,
    gap: 2,
  },
  dateWeekday: {
    fontSize: 12,
    fontFamily: fonts.semiBold,
    color: colors.textSecondary,
  },
  dateDay: {
    fontSize: 22,
    fontFamily: fonts.extraBold,
    color: colors.textPrimary,
  },
  reviewList: {
    marginTop: 24,
    gap: 12,
  },
  reviewCard: {
    padding: 16,
    gap: 8,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.background,
  },
  reviewHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  editLink: {
    fontSize: 14,
    fontFamily: fonts.bold,
    color: colors.tealDeep,
  },
  reviewValue: {
    fontSize: 17,
    fontFamily: fonts.bold,
    color: colors.textPrimary,
  },
  reviewBody: {
    fontSize: 15,
    lineHeight: 21,
    fontFamily: fonts.medium,
    color: colors.textPrimary,
  },
  reviewPhotos: {
    gap: 8,
    paddingTop: 4,
  },
  reviewPhoto: {
    width: 56,
    height: 56,
    borderRadius: 12,
    backgroundColor: colors.border,
  },
  reviewRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  reviewMeta: {
    flexShrink: 1,
    fontSize: 15,
    fontFamily: fonts.medium,
    color: colors.textPrimary,
  },
  footer: {
    paddingHorizontal: 20,
    paddingTop: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
    backgroundColor: colors.white,
  },
  success: {
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  successBadge: {
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: colors.tealMid,
    boxShadow: '0px 10px 24px rgba(14, 135, 131, 0.30)',
  },
  successTitle: {
    marginTop: 20,
    textAlign: 'center',
    fontSize: 26,
    fontFamily: fonts.extraBold,
    color: colors.textPrimary,
  },
  successText: {
    marginTop: 8,
    textAlign: 'center',
    fontSize: 15,
    lineHeight: 22,
    fontFamily: fonts.medium,
    color: colors.textSecondary,
  },
  successButton: {
    marginTop: 28,
  },
});
