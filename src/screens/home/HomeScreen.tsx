import { useMemo, useState } from 'react';
import { ScrollView, StatusBar, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  HomeHeader,
  Icon,
  IconButton,
  PromoBanner,
  SearchBar,
  SectionHeader,
  ServiceGrid,
  WorkerCard,
  useFloatingTabBarSpace,
} from '../../components';
import {
  ALL_WORKERS,
  MOST_BOOKED_SERVICES,
  POPULAR_WORKERS,
} from '../../services/home';
import { colors, fonts } from '../../theme';
import type { Worker } from '../../types/worker';
import { filterWorkers } from '../../utils/workers';

type Props = {
  locationLabel?: string;
  locationText?: string;
  onLocationPress?: () => void;
  onViewAllServices: (category?: string) => void;
  onViewProfile: (worker: Worker) => void;
};

export function HomeScreen({
  locationLabel,
  locationText,
  onLocationPress,
  onViewAllServices,
  onViewProfile,
}: Props) {
  const insets = useSafeAreaInsets();
  const tabBarSpace = useFloatingTabBarSpace();
  const [query, setQuery] = useState('');

  const searching = query.trim().length > 0;
  const workers = useMemo(
    () => (searching ? filterWorkers(ALL_WORKERS, query) : POPULAR_WORKERS),
    [searching, query],
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
        <HomeHeader
          locationLabel={locationLabel}
          locationText={locationText}
          onLocationPress={onLocationPress}
          notificationCount={2}
        />
      </View>
      <ScrollView
        contentContainerStyle={[styles.content, { paddingBottom: tabBarSpace }]}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.section, styles.searchRow]}>
          <View style={styles.searchField}>
            <SearchBar
              value={query}
              onChangeText={setQuery}
              placeholder="Search for any service…"
            />
          </View>
          <IconButton accessibilityLabel="Filters" size={48}>
            <Icon name="sliders" color={colors.textPrimary} size={20} />
          </IconButton>
        </View>

        {!searching && (
          <>
            <View style={styles.section}>
              <PromoBanner
                eyebrow="Save 25% today!"
                title={'Exclusive discounts\non home services'}
                cta="Book Now"
                emoji="👷"
              />
            </View>

            <View style={styles.section}>
              <SectionHeader
                title="Most Booked Services"
                onActionPress={() => onViewAllServices()}
              />
              <View style={styles.sectionBody}>
                <ServiceGrid
                  services={MOST_BOOKED_SERVICES}
                  onPress={service => onViewAllServices(service.label)}
                  onMorePress={() => onViewAllServices()}
                />
              </View>
            </View>
          </>
        )}

        <View style={styles.section}>
          <SectionHeader
            title={searching ? 'Results' : 'Popular Near You'}
            onActionPress={searching ? undefined : () => onViewAllServices()}
          />
          <View style={[styles.sectionBody, styles.cards]}>
            {workers.map(worker => (
              <WorkerCard
                key={worker.id}
                worker={worker}
                onViewProfile={onViewProfile}
              />
            ))}
            {workers.length === 0 && (
              <Text style={styles.empty}>
                No workers match "{query.trim()}".
              </Text>
            )}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  header: {
    paddingHorizontal: 20,
    paddingBottom: 16,
    backgroundColor: colors.white,
  },
  content: {
    paddingTop: 4,
  },
  section: {
    marginBottom: 24,
    paddingHorizontal: 20,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  searchField: {
    flex: 1,
  },
  sectionBody: {
    marginTop: 14,
  },
  cards: {
    gap: 14,
  },
  empty: {
    paddingVertical: 24,
    textAlign: 'center',
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.textSecondary,
  },
});
