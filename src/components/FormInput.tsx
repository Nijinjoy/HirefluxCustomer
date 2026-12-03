import { useState } from 'react';
import { StyleSheet, TextInput, type TextInputProps } from 'react-native';
import { colors, fonts } from '../theme';

type Props = TextInputProps & { invalid?: boolean };

const ERROR_COLOR = '#E5484D';

/** Boxed text input used in forms (job posting, profile details). */
export function FormInput({
  invalid,
  style,
  onFocus,
  onBlur,
  ...props
}: Props) {
  const [focused, setFocused] = useState(false);
  return (
    <TextInput
      {...props}
      style={[
        styles.input,
        focused && styles.focused,
        invalid && styles.invalid,
        props.editable === false && styles.readOnly,
        style,
      ]}
      placeholderTextColor="#A9AEBB"
      selectionColor={colors.tealMid}
      onFocus={e => {
        setFocused(true);
        onFocus?.(e);
      }}
      onBlur={e => {
        setFocused(false);
        onBlur?.(e);
      }}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    minHeight: 52,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: colors.border,
    backgroundColor: colors.background,
    fontSize: 16,
    fontFamily: fonts.semiBold,
    color: colors.textPrimary,
  },
  focused: {
    borderColor: colors.tealMid,
    backgroundColor: colors.white,
  },
  invalid: {
    borderColor: ERROR_COLOR,
  },
  readOnly: {
    color: colors.textSecondary,
  },
});
