import { useState } from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
} from 'react-native';
import { colors, fonts } from '../theme';

type Props = Omit<TextInputProps, 'style'> & {
  error?: string | null;
};

const ERROR_COLOR = '#E5484D';

export function TextField({ error, onFocus, onBlur, ...inputProps }: Props) {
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
        <TextInput
          {...inputProps}
          style={styles.input}
          placeholderTextColor="#C4C8D2"
          selectionColor={colors.tealMid}
          onFocus={event => {
            setFocused(true);
            onFocus?.(event);
          }}
          onBlur={event => {
            setFocused(false);
            onBlur?.(event);
          }}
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
  input: {
    padding: 0,
    fontSize: 24,
    fontFamily: fonts.semiBold,
    color: colors.textPrimary,
  },
  error: {
    marginTop: 10,
    fontSize: 13,
    fontFamily: fonts.regular,
    color: ERROR_COLOR,
  },
});
