import {
  Image,
  ImageSourcePropType,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { colors, fonts, gradients } from '../theme';
import { getInitials } from '../utils/name';

type Props = {
  name: string;
  size?: number;
  photo?: ImageSourcePropType;
};

export function Avatar({ name, size = 96, photo }: Props) {
  const initials = getInitials(name);

  if (photo) {
    return (
      <Image
        source={photo}
        style={[
          styles.photo,
          { width: size, height: size, borderRadius: size / 2 },
        ]}
        accessibilityRole="image"
        accessibilityLabel={`Photo of ${name}`}
        accessibilityIgnoresInvertColors
      />
    );
  }

  return (
    <View
      style={[
        styles.circle,
        { width: size, height: size, borderRadius: size / 2 },
      ]}
      accessibilityRole="image"
      accessibilityLabel={initials ? `Avatar for ${name}` : 'Avatar'}
    >
      <Text
        style={[
          styles.text,
          { fontSize: initials ? size * 0.38 : size * 0.42 },
        ]}
      >
        {initials || '🙂'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  circle: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.tealMid,
    backgroundImage: gradients.splash,
    boxShadow: '0px 10px 24px rgba(6, 81, 79, 0.25)',
  },
  photo: {
    backgroundColor: colors.tealSoft,
  },
  text: {
    fontFamily: fonts.extraBold,
    color: colors.white,
  },
});
