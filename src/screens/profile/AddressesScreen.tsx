import { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  Button,
  FilterChips,
  FormField,
  FormInput,
  Icon,
  ScreenHeader,
  type FilterChip,
} from '../../components';
import { useAccount } from '../../providers';
import { colors, fonts } from '../../theme';
import type { Address, AddressLabel } from '../../types/account';
import { createId, getAddressError } from '../../utils/account';

type Props = {
  onBack: () => void;
};

const LABELS: FilterChip<AddressLabel>[] = [
  { key: 'Home', label: 'Home' },
  { key: 'Work', label: 'Work' },
  { key: 'Other', label: 'Other' },
];

export function AddressesScreen({ onBack }: Props) {
  const insets = useSafeAreaInsets();
  const { addresses, addAddress, removeAddress, setDefaultAddress } =
    useAccount();
  const [adding, setAdding] = useState(addresses.length === 0);
  const [label, setLabel] = useState<AddressLabel>('Home');
  const [line, setLine] = useState('');
  const [landmark, setLandmark] = useState('');
  const [makeDefault, setMakeDefault] = useState(false);
  const [showErrors, setShowErrors] = useState(false);
  const lineError = getAddressError(line);

  function resetForm() {
    setAdding(false);
    setLabel('Home');
    setLine('');
    setLandmark('');
    setMakeDefault(false);
    setShowErrors(false);
  }

  function handleSave() {
    setShowErrors(true);
    if (lineError) {
      return;
    }
    addAddress({
      id: createId('addr'),
      label,
      line: line.trim(),
      landmark: landmark.trim() || undefined,
      isDefault: makeDefault,
    });
    resetForm();
  }

  function confirmRemove(address: Address) {
    Alert.alert('Remove address?', address.line, [
      { text: 'Keep', style: 'cancel' },
      {
        text: 'Remove',
        style: 'destructive',
        onPress: () => removeAddress(address.id),
      },
    ]);
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScreenHeader title="Saved addresses" onBack={onBack} />
      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingBottom: insets.bottom + 24 },
        ]}
        keyboardShouldPersistTaps="handled"
      >
        {addresses.map(address => (
          <View key={address.id} style={styles.card}>
            <View style={styles.cardTop}>
              <View style={styles.iconWrap}>
                <Icon
                  name={address.label === 'Home' ? 'home' : 'pin'}
                  color={colors.tealDeep}
                  size={18}
                />
              </View>
              <Text style={styles.cardLabel}>{address.label}</Text>
              {address.isDefault && (
                <View style={styles.defaultBadge}>
                  <Text style={styles.defaultText}>Default</Text>
                </View>
              )}
              <Pressable
                onPress={() => confirmRemove(address)}
                hitSlop={8}
                accessibilityRole="button"
                accessibilityLabel={`Remove ${address.label} address`}
                style={styles.trash}
              >
                <Icon name="trash" color={colors.textSecondary} size={18} />
              </Pressable>
            </View>
            <Text style={styles.cardLine}>{address.line}</Text>
            {!!address.landmark && (
              <Text style={styles.cardLandmark}>{address.landmark}</Text>
            )}
            {!address.isDefault && (
              <Pressable
                onPress={() => setDefaultAddress(address.id)}
                accessibilityRole="button"
                style={styles.setDefault}
              >
                <Text style={styles.setDefaultText}>Set as default</Text>
              </Pressable>
            )}
          </View>
        ))}

        {adding ? (
          <View style={styles.form}>
            <Text style={styles.formTitle}>New address</Text>
            <FormField label="Save as">
              <FilterChips
                chips={LABELS}
                activeKey={label}
                onChange={setLabel}
              />
            </FormField>
            <FormField label="Address" error={showErrors ? lineError : null}>
              <FormInput
                value={line}
                onChangeText={setLine}
                placeholder="House / flat, street, area, city, PIN"
                multiline
                maxLength={200}
                invalid={showErrors && !!lineError}
                style={styles.multiline}
              />
            </FormField>
            <FormField label="Landmark (optional)">
              <FormInput
                value={landmark}
                onChangeText={setLandmark}
                placeholder="e.g. Opposite City Hospital"
                maxLength={80}
              />
            </FormField>
            {addresses.length > 0 && (
              <Pressable
                onPress={() => setMakeDefault(v => !v)}
                accessibilityRole="checkbox"
                accessibilityState={{ checked: makeDefault }}
                style={styles.checkRow}
              >
                <View style={[styles.check, makeDefault && styles.checkOn]}>
                  {makeDefault && (
                    <Icon name="check" color={colors.white} size={14} />
                  )}
                </View>
                <Text style={styles.checkLabel}>Make this my default</Text>
              </Pressable>
            )}
            <View style={styles.formActions}>
              {addresses.length > 0 && (
                <Button
                  title="Cancel"
                  variant="outline"
                  size="md"
                  onPress={resetForm}
                  style={styles.flex}
                />
              )}
              <Button
                title="Save address"
                size="md"
                onPress={handleSave}
                style={styles.flex}
              />
            </View>
          </View>
        ) : (
          <Button
            title="Add new address"
            variant="secondary"
            leftIcon={<Icon name="plus" color={colors.tealDeep} size={18} />}
            onPress={() => setAdding(true)}
            style={styles.addButton}
          />
        )}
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
    gap: 14,
  },
  card: {
    padding: 16,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.border,
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  iconWrap: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.tealSoft,
  },
  cardLabel: {
    fontSize: 15,
    fontFamily: fonts.bold,
    color: colors.textPrimary,
  },
  defaultBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
    backgroundColor: colors.tealSoft,
  },
  defaultText: {
    fontSize: 11,
    fontFamily: fonts.bold,
    color: colors.tealDeep,
  },
  trash: {
    marginLeft: 'auto',
  },
  cardLine: {
    marginTop: 10,
    fontSize: 14,
    lineHeight: 20,
    fontFamily: fonts.medium,
    color: colors.textPrimary,
  },
  cardLandmark: {
    marginTop: 4,
    fontSize: 13,
    fontFamily: fonts.medium,
    color: colors.textSecondary,
  },
  setDefault: {
    alignSelf: 'flex-start',
    marginTop: 10,
  },
  setDefaultText: {
    fontSize: 13,
    fontFamily: fonts.bold,
    color: colors.tealMid,
  },
  form: {
    padding: 16,
    borderRadius: 18,
    backgroundColor: colors.background,
  },
  formTitle: {
    fontSize: 17,
    fontFamily: fonts.bold,
    color: colors.textPrimary,
  },
  multiline: {
    minHeight: 88,
    textAlignVertical: 'top',
    backgroundColor: colors.white,
  },
  checkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 18,
  },
  check: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white,
  },
  checkOn: {
    borderColor: colors.tealMid,
    backgroundColor: colors.tealMid,
  },
  checkLabel: {
    fontSize: 14,
    fontFamily: fonts.semiBold,
    color: colors.textPrimary,
  },
  formActions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 22,
  },
  flex: {
    flex: 1,
  },
  addButton: {
    marginTop: 4,
  },
});
