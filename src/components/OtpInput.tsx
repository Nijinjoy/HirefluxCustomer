import { useRef, useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TextInputInstance,
  View,
} from 'react-native';
import { colors, fonts } from '../theme';

type Props = {
  value: string;
  onChangeText: (code: string) => void;
  length?: number;
  error?: string | null;
  autoFocus?: boolean;
};

const ERROR_COLOR = '#E5484D';

export function OtpInput({
  value,
  onChangeText,
  length = 6,
  error,
  autoFocus = false,
}: Props) {
  const inputRef = useRef<TextInputInstance>(null);
  const [focused, setFocused] = useState(false);
  const activeIndex = Math.min(value.length, length - 1);

  return (
    <View>
      <Pressable
        style={styles.row}
        onPress={() => inputRef.current?.focus()}
        accessible={false}
      >
        {Array.from({ length }, (_, index) => {
          const digit = value[index] ?? '';
          const isActive = focused && index === activeIndex;
          return (
            <View
              key={index}
              style={[
                styles.box,
                !!digit && styles.boxFilled,
                isActive && styles.boxActive,
                !!error && styles.boxError,
              ]}
            >
              <Text style={styles.digit}>{digit}</Text>
              {isActive && !digit && <View style={styles.caret} />}
            </View>
          );
        })}
        <TextInput
          ref={inputRef}
          style={styles.hiddenInput}
          value={value}
          onChangeText={text =>
            onChangeText(text.replace(/\D/g, '').slice(0, length))
          }
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          maxLength={length}
          keyboardType="number-pad"
          textContentType="oneTimeCode"
          autoComplete="sms-otp"
          autoFocus={autoFocus}
          caretHidden
          accessibilityLabel={`Verification code, ${length} digits`}
        />
      </Pressable>
      {!!error && (
        <Text style={styles.error} accessibilityLiveRegion="polite">
          {error}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  box: {
    flex: 1,
    maxWidth: 52,
    height: 60,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: colors.border,
    backgroundColor: colors.white,
  },
  boxFilled: {
    borderColor: colors.textPrimary,
  },
  boxActive: {
    borderColor: colors.tealMid,
    boxShadow: '0px 0px 0px 4px rgba(14, 135, 131, 0.12)',
  },
  boxError: {
    borderColor: ERROR_COLOR,
  },
  digit: {
    fontSize: 24,
    fontFamily: fonts.bold,
    color: colors.textPrimary,
  },
  caret: {
    position: 'absolute',
    width: 2,
    height: 26,
    borderRadius: 1,
    backgroundColor: colors.tealMid,
  },
  hiddenInput: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    opacity: 0.01,
    color: 'transparent',
  },
  error: {
    marginTop: 12,
    fontSize: 13,
    fontFamily: fonts.regular,
    color: ERROR_COLOR,
  },
});
