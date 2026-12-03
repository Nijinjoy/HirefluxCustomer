import { useState } from 'react';
import {
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { googleLogo } from '../../assets/icons';
import { Button } from '../../components';
import {
  GoogleSignInNotConfiguredError,
  signInWithGoogle,
} from '../../services/auth';
import { colors, fonts } from '../../theme';
import { getNameError, NAME_MAX_LENGTH, normalizeName } from '../../utils/name';

const ERROR_COLOR = '#E5484D';

type Props = {
  onSubmit: (name: string) => void;
};

export function NameScreen({ onSubmit }: Props) {
  const insets = useSafeAreaInsets();
  const [name, setName] = useState('');
  const [touched, setTouched] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const error = getNameError(name);
  const visibleError = touched ? error : null;

  const handleSubmit = () => {
    setTouched(true);
    if (!error) {
      onSubmit(normalizeName(name));
    }
  };

  const handleGoogle = async () => {
    setGoogleLoading(true);
    try {
      const profile = await signInWithGoogle();
      setName(profile.name);
      setTouched(true);
    } catch (err) {
      const message =
        err instanceof GoogleSignInNotConfiguredError
          ? 'Google sign-in is coming soon. Please enter your name for now.'
          : 'Could not sign in with Google. Please try again or enter your name.';
      Alert.alert('Google sign-in', message);
    } finally {
      setGoogleLoading(false);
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
          { paddingTop: insets.top + 20, paddingBottom: insets.bottom + 20 },
        ]}
      >
        <View style={styles.topSpacer} />

        <Text style={styles.title} accessibilityRole="header">
          What should we{'\n'}call you?
        </Text>

        <TextInput
          value={name}
          onChangeText={setName}
          onBlur={() => setTouched(name.length > 0)}
          onSubmitEditing={handleSubmit}
          placeholder="Type your name"
          placeholderTextColor="#C4C8D2"
          selectionColor={colors.tealMid}
          style={styles.input}
          textAlign="center"
          autoCapitalize="words"
          autoCorrect={false}
          textContentType="name"
          autoComplete="name"
          returnKeyType="done"
          autoFocus
          maxLength={NAME_MAX_LENGTH + 10}
          accessibilityLabel="Full name"
        />
        <View
          style={[styles.underline, !!visibleError && styles.underlineError]}
        />
        {!!visibleError && (
          <Text style={styles.error} accessibilityLiveRegion="polite">
            {visibleError}
          </Text>
        )}

        <Button
          title="Continue with Google"
          variant="outline"
          onPress={handleGoogle}
          loading={googleLoading}
          leftIcon={
            <Image
              source={googleLogo}
              style={styles.googleLogo}
              accessibilityIgnoresInvertColors
            />
          }
          style={styles.google}
          labelStyle={styles.googleLabel}
        />

        <View style={styles.bottomSpacer} />

        <Button
          title="Continue"
          onPress={handleSubmit}
          disabled={normalizeName(name).length === 0}
        />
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
  topSpacer: {
    flex: 1,
  },
  bottomSpacer: {
    flex: 1.4,
  },
  title: {
    textAlign: 'center',
    fontSize: 26,
    lineHeight: 34,
    fontFamily: fonts.extraBold,
    color: colors.textPrimary,
  },
  input: {
    marginTop: 32,
    padding: 0,
    fontSize: 30,
    fontFamily: fonts.bold,
    color: colors.textPrimary,
  },
  underline: {
    alignSelf: 'center',
    marginTop: 10,
    width: 60,
    height: 3,
    borderRadius: 2,
    backgroundColor: colors.tealMid,
  },
  underlineError: {
    backgroundColor: ERROR_COLOR,
  },
  error: {
    marginTop: 10,
    textAlign: 'center',
    fontSize: 13,
    fontFamily: fonts.regular,
    color: ERROR_COLOR,
  },
  google: {
    marginTop: 32,
    borderColor: colors.border,
    boxShadow: 'none',
  },
  googleLabel: {
    color: colors.textPrimary,
  },
  googleLogo: {
    width: 20,
    height: 20,
  },
});
