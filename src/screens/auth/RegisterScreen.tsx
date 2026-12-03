import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BackButton, Button, PhoneInput } from '../../components';
import { colors, fonts } from '../../theme';
import { getPhoneError, PHONE_LENGTH } from '../../utils/phone';

type Props = {
  onBack: () => void;
  onSubmit: (phone: string) => void;
};

export function RegisterScreen({ onBack, onSubmit }: Props) {
  const insets = useSafeAreaInsets();
  const [phone, setPhone] = useState('');
  const [showError, setShowError] = useState(false);

  const error = getPhoneError(phone);
  const isComplete = phone.length === PHONE_LENGTH;

  const handleChange = (digits: string) => {
    setPhone(digits);
    setShowError(digits.length === PHONE_LENGTH);
  };

  const handleSubmit = () => {
    setShowError(true);
    if (!error) {
      onSubmit(phone);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <StatusBar barStyle="dark-content" />
      <View
        style={[
          styles.content,
          { paddingTop: insets.top + 8, paddingBottom: insets.bottom + 20 },
        ]}
      >
        <BackButton onPress={onBack} />

        <Text style={styles.title} accessibilityRole="header">
          Enter your mobile number
        </Text>
        <Text style={styles.subtitle}>We'll send you a code to verify it.</Text>

        <View style={styles.field}>
          <PhoneInput
            value={phone}
            onChangeText={handleChange}
            onSubmitEditing={handleSubmit}
            error={showError ? error : null}
            autoFocus
          />
        </View>

        <View style={styles.action}>
          <Button
            title="Send OTP"
            onPress={handleSubmit}
            disabled={!isComplete}
          />
        </View>
        <Text style={styles.terms}>
          By continuing, you agree to our <Text style={styles.link}>Terms</Text>{' '}
          and <Text style={styles.link}>Privacy Policy</Text>.
        </Text>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
  },
  title: {
    marginTop: 24,
    fontSize: 28,
    lineHeight: 36,
    fontFamily: fonts.extraBold,
    color: colors.textPrimary,
  },
  subtitle: {
    marginTop: 8,
    fontSize: 15,
    fontFamily: fonts.regular,
    lineHeight: 22,
    color: colors.textSecondary,
  },
  field: {
    marginTop: 40,
  },
  action: {
    marginTop: 24,
  },
  terms: {
    marginTop: 14,
    fontSize: 12,
    fontFamily: fonts.regular,
    lineHeight: 18,
    textAlign: 'center',
    color: colors.textSecondary,
  },
  link: {
    fontFamily: fonts.semiBold,
    color: colors.textPrimary,
  },
});
