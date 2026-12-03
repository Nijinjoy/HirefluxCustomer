import { useMemo, useState } from 'react';
import {
  FlatList,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  BackButton,
  FilterChips,
  WorkerCard,
  type FilterChip,
} from '../../components';
import { ALL_WORKERS } from '../../services/home';
import { colors, fonts } from '../../theme';
import type { Worker } from '../../types/worker';
import {
  ALL_CATEGORIES,
  filterWorkersByCategory,
  getWorkerCategories,
} from '../../utils/workers';

type Props = {
  initialCategory?: string;
  onBack: () => void;
  onViewProfile: (worker: Worker) => void;
};

export function PopularServicesScreen({
  initialCategory,
  onBack,
  onViewProfile,
}: Props) {
  const insets = useSafeAreaInsets();
  const categories = useMemo(() => getWorkerCategories(ALL_WORKERS), []);
  const [category, setCategory] = useState(
    initialCategory && categories.includes(initialCategory)
      ? initialCategory
      : ALL_CATEGORIES,
  );

  const chips: FilterChip<string>[] = categories.map(c => ({
    key: c,
    label: c,
  }));
  const workers = useMemo(
    () => filterWorkersByCategory(ALL_WORKERS, category),
    [category],
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
        <BackButton onPress={onBack} />
        <Text style={styles.title} accessibilityRole="header">
          Most Popular Services
        </Text>
      </View>

      <View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chips}
        >
          <FilterChips
            chips={chips}
            activeKey={category}
            onChange={setCategory}
          />
        </ScrollView>
      </View>

      <FlatList
        data={workers}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <WorkerCard worker={item} onViewProfile={onViewProfile} />
        )}
        ItemSeparatorComponent={Gap}
        contentContainerStyle={[
          styles.list,
          { paddingBottom: insets.bottom + 24 },
        ]}
        ListEmptyComponent={
          <Text style={styles.empty}>No {category.toLowerCase()}s yet.</Text>
        }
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  title: {
    flex: 1,
    fontSize: 20,
    fontFamily: fonts.extraBold,
    color: colors.textPrimary,
  },
  chips: {
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  list: {
    paddingHorizontal: 20,
    paddingTop: 4,
  },
  gap: {
    height: 14,
  },
  empty: {
    paddingVertical: 48,
    textAlign: 'center',
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.textSecondary,
  },
});
