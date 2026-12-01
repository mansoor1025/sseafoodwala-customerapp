import React from 'react';
import { Image, ScrollView, Share, StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Screen from '../components/ui/Screen';
import AppHeader from '../components/ui/AppHeader';
import AppText from '../components/ui/AppText';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import { Divider } from '../components/ui/Layout';
import { useAuthStore } from '../store/useAuthStore';
import { sampleReferralStats } from '../data/sampleData';
import { colors, radius, spacing } from '../theme';

// Code is unchanged from the previous screen. Replace with the user's own
// code when the referral endpoint exists.
const REFERRAL_CODE = 'SEAFOODRE2545';

const Stat = ({ label, value }) => (
  <View style={styles.stat}>
    <AppText variant="body" color="inkMuted">
      {label}
    </AppText>
    <AppText variant="bodyStrong">{value}</AppText>
  </View>
);

const ReferralEarn = () => {
  const navigation = useNavigation();
  const user = useAuthStore(s => s.user);
  const stats = sampleReferralStats;

  const share = async () => {
    if (!user) {
      navigation.navigate('Login', { loginBackScreen: 'ReferralEarn' });
      return;
    }
    try {
      await Share.share({
        message: `Get 10% off your first SeafoodWala order with my code ${REFERRAL_CODE}. Fresh seafood from the Arabian Sea, delivered.`,
      });
    } catch (e) {
      console.log('Share failed', e?.message);
    }
  };

  return (
    <Screen>
      <AppHeader title="Refer and earn" />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.hero}>
          <Image source={require('../assets/images/referEarn.png')} style={styles.image} resizeMode="contain" />
          <AppText variant="title" align="center" style={styles.title}>
            Share fresh seafood with friends
          </AppText>
          <AppText variant="body" color="inkMuted" align="center" style={styles.body}>
            They get 10% off their first order. You get 20% off your next one.
          </AppText>
        </View>

        <Card style={styles.codeCard}>
          <AppText variant="caption" color="inkMuted">
            Your invite code
          </AppText>
          <View style={styles.codeRow}>
            <AppText variant="title" color="primary" style={styles.code} selectable>
              {REFERRAL_CODE}
            </AppText>
            <Ionicons name="pricetag-outline" size={22} color={colors.primary} />
          </View>
          <Button
            title={user ? 'Share invite' : 'Log in to share'}
            icon="share-social-outline"
            onPress={share}
          />
        </Card>

        <Card padded={false} style={styles.stats}>
          <Stat label="Invites sent" value={stats.sent} />
          <Divider inset={spacing.lg} />
          <Stat label="Friends who joined" value={stats.accepted} />
          <Divider inset={spacing.lg} />
          <Stat label="Discounts earned" value={stats.earned} />
        </Card>
      </ScrollView>
    </Screen>
  );
};

export default ReferralEarn;

const styles = StyleSheet.create({
  content: { padding: spacing.lg, paddingBottom: spacing.xxxl },
  hero: { alignItems: 'center', paddingVertical: spacing.lg },
  image: { width: 220, height: 160 },
  title: { marginTop: spacing.xl },
  body: { marginTop: spacing.sm, maxWidth: 320 },
  codeCard: { marginTop: spacing.xl, gap: spacing.md },
  codeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.md,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: colors.secondary,
    backgroundColor: colors.primarySoft,
  },
  code: { letterSpacing: 1 },
  stats: { marginTop: spacing.lg },
  stat: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md + 2,
  },
});
