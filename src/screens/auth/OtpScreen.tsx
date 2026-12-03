import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BackButton, Button, OtpInput } from '../../components';
import { useCountdown } from '../../hooks';
import { colors, fonts } from '../../theme';
import { COUNTRY_CODE, formatPhone } from '../../utils/phone';
import { formatCountdown } from '../../utils/time';

const OTP_LENGTH = 6;
const RESEND_SECONDS = 30;

type Props = {
  phone: string;
  onBack: () => void;
  onEditNumber: () => void;
  onVerify: (code: string) => void;
  onResend: () => void;
};

export function OtpScreen({
  phone,
  onBack,
  onEditNumber,
  onVerify,
  onResend,
}: Props) {
  const insets = useSafeAreaInsets();
  const [code, setCode] = useState('');
  const { remaining, isDone, restart } = useCountdown(RESEND_SECONDS);

  const isComplete = code.length === OTP_LENGTH;

  const handleVerify = () => {
    if (isComplete) {
      onVerify(code);
    }
  };

  const handleResend = () => {
    setCode('');
    restart();
    onResend();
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
          Enter verification code
        </Text>
        <Text style={styles.subtitle}>
          We sent a {OTP_LENGTH}-digit code to{' '}
          <Text style={styles.phone}>
            {COUNTRY_CODE} {formatPhone(phone)}
          </Text>
          .{' '}
          <Text
            style={styles.link}
            onPress={onEditNumber}
            accessibilityRole="link"
          >
            Edit
          </Text>
        </Text>

        <View style={styles.field}>
          <OtpInput
            value={code}
            onChangeText={setCode}
            length={OTP_LENGTH}
            autoFocus
          />
        </View>

        <View style={styles.resend}>
          {isDone ? (
            <Pressable
              onPress={handleResend}
              hitSlop={8}
              accessibilityRole="button"
            >
              <Text style={styles.resendText}>
                Didn't get it? <Text style={styles.link}>Resend code</Text>
              </Text>
            </Pressable>
          ) : (
            <Text style={styles.resendText}>
              Resend code in{' '}
              <Text style={styles.timer}>{formatCountdown(remaining)}</Text>
            </Text>
          )}
        </View>

        <View style={styles.spacer} />

        <Button title="Verify" onPress={handleVerify} disabled={!isComplete} />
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
    lineHeight: 22,
    fontFamily: fonts.regular,
    color: colors.textSecondary,
  },
  phone: {
    fontFamily: fonts.semiBold,
    color: colors.textPrimary,
  },
  link: {
    fontFamily: fonts.bold,
    color: colors.tealMid,
  },
  field: {
    marginTop: 40,
  },
  resend: {
    marginTop: 24,
  },
  resendText: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.textSecondary,
  },
  timer: {
    fontFamily: fonts.semiBold,
    color: colors.textPrimary,
  },
  spacer: {
    flex: 1,
  },
});
