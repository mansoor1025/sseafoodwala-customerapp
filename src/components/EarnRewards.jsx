import React from 'react';
import { ImageBackground, Pressable, StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import AppText from './ui/AppText';
import { colors, radius, spacing } from '../theme';

// Referral promo strip on Home → ReferralEarn.
const EarnRewards = () => {
  const navigation = useNavigation();

  return (
    <Pressable
      onPress={() => navigation.navigate('ReferralEarn')}
      accessibilityRole="button"
      accessibilityLabel="Invite friends and earn rewards"
      style={({ pressed }) => [styles.container, pressed && styles.pressed]}>
      <ImageBackground
        source={require('../assets/images/earnRewardBg.png')}
        style={styles.bg}
        imageStyle={styles.bgImage}>
        <View style={styles.overlay} />
        <View style={styles.text}>
          <AppText variant="subheading" color="white">
            Invite friends, earn discounts
          </AppText>
          <AppText variant="caption" color="rgba(255,255,255,0.85)">
            They save on their first order. You save on your next.
          </AppText>
        </View>
        <View style={styles.cta}>
          <Ionicons name="gift" size={20} color={colors.white} />
        </View>
      </ImageBackground>
    </Pressable>
  );
};

export default EarnRewards;

const styles = StyleSheet.create({
  container: {
    marginHorizontal: spacing.lg,
    marginTop: spacing.xxl,
    borderRadius: radius.md,
    overflow: 'hidden',
  },
  pressed: { opacity: 0.9 },
  bg: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.lg,
    gap: spacing.md,
  },
  bgImage: { borderRadius: radius.md },
  overlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(5,50,93,0.55)' },
  text: { flex: 1 },
  cta: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
