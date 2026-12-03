import { useState } from 'react';
import {
  ActionSheetIOS,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {
  launchCamera,
  launchImageLibrary,
  type ImagePickerResponse,
} from 'react-native-image-picker';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  Avatar,
  Button,
  FormField,
  FormInput,
  Icon,
  ScreenHeader,
} from '../../components';
import { useAccount, useUser } from '../../providers';
import { colors, fonts } from '../../theme';
import { getEmailError } from '../../utils/account';
import { NAME_MAX_LENGTH, getNameError, normalizeName } from '../../utils/name';
import { COUNTRY_CODE, formatPhone } from '../../utils/phone';

type Props = {
  onBack: () => void;
};

const PICKER_OPTIONS = {
  mediaType: 'photo',
  quality: 0.8,
  maxWidth: 800,
  maxHeight: 800,
} as const;

/** URI of the picked photo, or null if cancelled. Alerts on real errors. */
function pickedUri(result: ImagePickerResponse): string | null {
  if (result.didCancel) {
    return null;
  }
  if (result.errorCode) {
    Alert.alert(
      'Could not get photo',
      result.errorCode === 'camera_unavailable'
        ? 'No camera is available on this device.'
        : result.errorCode === 'permission'
        ? 'Allow access in your phone settings and try again.'
        : 'Please try again.',
    );
    return null;
  }
  return result.assets?.[0]?.uri ?? null;
}

export function PersonalInfoScreen({ onBack }: Props) {
  const insets = useSafeAreaInsets();
  const user = useUser();
  const account = useAccount();
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(account.email);
  const [showErrors, setShowErrors] = useState(false);

  const nameError = getNameError(name);
  const emailError = getEmailError(email);
  const dirty =
    normalizeName(name) !== user.name || email.trim() !== account.email;

  async function choosePhoto(source: 'camera' | 'library') {
    const result =
      source === 'camera'
        ? await launchCamera({ ...PICKER_OPTIONS, saveToPhotos: false })
        : await launchImageLibrary({ ...PICKER_OPTIONS, selectionLimit: 1 });
    const uri = pickedUri(result);
    if (uri) {
      user.setPhotoUri(uri);
    }
  }

  function confirmRemovePhoto() {
    Alert.alert('Remove profile photo?', 'Your initials will show instead.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Remove',
        style: 'destructive',
        onPress: () => user.setPhotoUri(null),
      },
    ]);
  }

  function openPhotoOptions() {
    const hasPhoto = !!user.photoUri;
    if (Platform.OS === 'ios') {
      const options = ['Take photo', 'Choose from library'];
      if (hasPhoto) {
        options.push('Remove photo');
      }
      options.push('Cancel');
      ActionSheetIOS.showActionSheetWithOptions(
        {
          title: 'Profile photo',
          options,
          cancelButtonIndex: options.length - 1,
          destructiveButtonIndex: hasPhoto ? 2 : undefined,
        },
        index => {
          if (index === 0) {
            choosePhoto('camera');
          } else if (index === 1) {
            choosePhoto('library');
          } else if (hasPhoto && index === 2) {
            confirmRemovePhoto();
          }
        },
      );
      return;
    }
    // Android alerts show at most three buttons; tapping outside cancels.
    Alert.alert(
      'Profile photo',
      undefined,
      [
        ...(hasPhoto
          ? [{ text: 'Remove', onPress: confirmRemovePhoto }]
          : [{ text: 'Cancel', style: 'cancel' as const }]),
        { text: 'Camera', onPress: () => choosePhoto('camera') },
        { text: 'Library', onPress: () => choosePhoto('library') },
      ],
      { cancelable: true },
    );
  }

  function handleSave() {
    setShowErrors(true);
    if (nameError || emailError) {
      return;
    }
    user.setName(normalizeName(name));
    account.setEmail(email.trim());
    onBack();
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScreenHeader title="Personal information" onBack={onBack} />
      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingBottom: insets.bottom + 24 },
        ]}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.avatar}>
          <Pressable
            onPress={openPhotoOptions}
            accessibilityRole="button"
            accessibilityLabel={
              user.photoUri
                ? 'Change or remove profile photo'
                : 'Add profile photo'
            }
            style={({ pressed }) => pressed && styles.pressed}
          >
            <Avatar
              name={name}
              size={88}
              photo={user.photoUri ? { uri: user.photoUri } : undefined}
            />
            <View style={styles.cameraBadge}>
              <Icon name="camera" color={colors.white} size={16} />
            </View>
          </Pressable>
          <Pressable
            onPress={openPhotoOptions}
            hitSlop={8}
            accessibilityElementsHidden
            importantForAccessibility="no"
          >
            <Text style={styles.photoLink}>
              {user.photoUri ? 'Change photo' : 'Add photo'}
            </Text>
          </Pressable>
        </View>

        <FormField label="Full name" error={showErrors ? nameError : null}>
          <FormInput
            value={name}
            onChangeText={setName}
            placeholder="Your name"
            autoCapitalize="words"
            autoComplete="name"
            maxLength={NAME_MAX_LENGTH}
            invalid={showErrors && !!nameError}
          />
        </FormField>

        <FormField
          label="Mobile number"
          hint="Your number is verified and used to sign in."
        >
          <FormInput
            value={
              user.phone ? `${COUNTRY_CODE} ${formatPhone(user.phone)}` : ''
            }
            placeholder="Not added"
            editable={false}
          />
        </FormField>

        <FormField
          label="Email (optional)"
          hint="For receipts and booking updates."
          error={showErrors ? emailError : null}
        >
          <FormInput
            value={email}
            onChangeText={setEmail}
            placeholder="you@example.com"
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
            autoCorrect={false}
            invalid={showErrors && !!emailError}
          />
        </FormField>

        <View style={styles.footer}>
          <Button title="Save changes" onPress={handleSave} disabled={!dirty} />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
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
  avatar: {
    alignItems: 'center',
    gap: 10,
    marginTop: 8,
    marginBottom: 8,
  },
  pressed: {
    opacity: 0.85,
  },
  cameraBadge: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.white,
    backgroundColor: colors.tealDeep,
  },
  photoLink: {
    fontSize: 14,
    fontFamily: fonts.bold,
    color: colors.tealDeep,
  },
  footer: {
    marginTop: 32,
  },
});
