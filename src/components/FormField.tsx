import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, fonts } from '../theme';

type Props = {
  label: string;
  hint?: string;
  error?: string | null;
  children: ReactNode;
};

/** Uppercase label above a form control, with a hint or an error below. */
export function FormField({ label, hint, error, children }: Props) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      {children}
      {error ? (
        <Text style={styles.error} accessibilityLiveRegion="polite">
          {error}
        </Text>
      ) : (
        !!hint && <Text style={styles.hint}>{hint}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    marginTop: 20,
  },
  label: {
    marginBottom: 8,
    fontSize: 13,
    fontFamily: fonts.bold,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    color: colors.textSecondary,
  },
  hint: {
    marginTop: 6,
    fontSize: 13,
    fontFamily: fonts.medium,
    color: colors.textSecondary,
  },
  error: {
    marginTop: 6,
    fontSize: 13,
    fontFamily: fonts.medium,
    color: '#E5484D',
  },
});
