import { useState } from 'react';
import {
  Alert,
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Icon, MenuGroup, MenuRow, ScreenHeader } from '../../components';
import { SUPPORT_EMAIL, SUPPORT_PHONE } from '../../config';
import { colors, fonts } from '../../theme';

type Props = {
  onBack: () => void;
};

const FAQS = [
  {
    q: 'How do quotes work?',
    a: 'After you post a job, nearby workers send a price and a short note. Compare them in Profile → My bookings → Pending quotes and accept the one you like.',
  },
  {
    q: 'When do I pay?',
    a: 'Only after you accept a quote. You can pay by UPI, card or cash once the job is done.',
  },
  {
    q: 'Can I cancel a booking?',
    a: 'Yes. Pending and confirmed bookings can be cancelled from Profile → My bookings. Once work has started, message the worker first.',
  },
  {
    q: 'Are workers verified?',
    a: 'Workers with a verified badge have had their ID and phone number checked by Hireflux.',
  },
  {
    q: 'Something went wrong with a job',
    a: 'Contact us below with the job name and date, and we will help sort it out, including refunds where they apply.',
  },
];

async function open(url: string) {
  try {
    await Linking.openURL(url);
  } catch {
    Alert.alert('Could not open', 'Please try again from another app.');
  }
}

export function SupportScreen({ onBack }: Props) {
  const insets = useSafeAreaInsets();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <View style={styles.container}>
      <ScreenHeader title="Help & support" onBack={onBack} />
      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingBottom: insets.bottom + 24 },
        ]}
      >
        <MenuGroup title="Contact us">
          <MenuRow
            icon="phone"
            title="Call support"
            subtitle="Mon–Sat, 8 am – 8 pm"
            onPress={() => open(`tel:${SUPPORT_PHONE}`)}
          />
          <MenuRow
            icon="mail"
            title="Email us"
            subtitle={SUPPORT_EMAIL}
            onPress={() =>
              open(`mailto:${SUPPORT_EMAIL}?subject=Hireflux%20support`)
            }
          />
          <MenuRow
            icon="chat"
            title="WhatsApp"
            subtitle="Usually replies within an hour"
            onPress={() =>
              open(`https://wa.me/${SUPPORT_PHONE.replace(/\D/g, '')}`)
            }
          />
        </MenuGroup>

        <MenuGroup title="Frequently asked">
          {FAQS.map((faq, i) => {
            const expanded = openIndex === i;
            return (
              <Pressable
                key={faq.q}
                onPress={() => setOpenIndex(expanded ? null : i)}
                accessibilityRole="button"
                accessibilityState={{ expanded }}
                style={styles.faq}
              >
                <View style={styles.faqTop}>
                  <Text style={styles.faqQ}>{faq.q}</Text>
                  <View style={expanded && styles.rotated}>
                    <Icon
                      name="chevronRight"
                      color={colors.textSecondary}
                      size={18}
                    />
                  </View>
                </View>
                {expanded && <Text style={styles.faqA}>{faq.a}</Text>}
              </Pressable>
            );
          })}
        </MenuGroup>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  content: {
    paddingHorizontal: 20,
  },
  faq: {
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  faqTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  faqQ: {
    flex: 1,
    fontSize: 15,
    fontFamily: fonts.semiBold,
    color: colors.textPrimary,
  },
  rotated: {
    transform: [{ rotate: '90deg' }],
  },
  faqA: {
    marginTop: 8,
    fontSize: 14,
    lineHeight: 21,
    fontFamily: fonts.medium,
    color: colors.textSecondary,
  },
});
