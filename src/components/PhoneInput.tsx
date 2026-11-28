import { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { colors, fonts } from '../theme';
import { COUNTRY_CODE, digitsOnly, formatPhone } from '../utils/phone';

type Props = {
  value: string;
  onChangeText: (digits: string) => void;
  onSubmitEditing?: () => void;
  error?: string | null;
  autoFocus?: boolean;
};

const ERROR_COLOR = '#E5484D';

export function PhoneInput({
  value,
  onChangeText,
  onSubmitEditing,
  error,
  autoFocus = false,
}: Props) {
  const [focused, setFocused] = useState(false);

  return (
    <View>
      <View
        style={[
          styles.field,
          focused && styles.fieldFocused,
          !!error && styles.fieldError,
        ]}
      >
        <Text style={styles.code}>{COUNTRY_CODE}</Text>
        <TextInput
          autoFocus={autoFocus}
          style={styles.input}
          value={formatPhone(value)}
          onChangeText={text => onChangeText(digitsOnly(text))}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onSubmitEditing={onSubmitEditing}
          placeholder="98765 43210"
          placeholderTextColor="#C4C8D2"
          keyboardType="number-pad"
          textContentType="telephoneNumber"
          autoComplete="tel"
          maxLength={11}
          returnKeyType="done"
          selectionColor={colors.tealMid}
          accessibilityLabel="Mobile number"
          accessibilityHint="Enter your 10 digit Indian mobile number"
        />
      </View>
      {!!error && (
        <Text style={styles.error} accessibilityLiveRegion="polite">
          {error}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingBottom: 10,
    borderBottomWidth: 2,
    borderBottomColor: colors.border,
  },
  fieldFocused: {
    borderBottomColor: colors.tealMid,
  },
  fieldError: {
    borderBottomColor: ERROR_COLOR,
  },
  code: {
    fontSize: 26,
    fontFamily: fonts.semiBold,
    color: colors.textPrimary,
  },
  input: {
    flex: 1,
    padding: 0,
    fontSize: 26,
    fontFamily: fonts.semiBold,
    letterSpacing: 1,
    color: colors.textPrimary,
  },
  error: {
    marginTop: 10,
    fontSize: 13,
    fontFamily: fonts.regular,
    color: ERROR_COLOR,
  },
});
