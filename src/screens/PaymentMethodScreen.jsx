import React, { useState } from 'react';
import { Image, ScrollView, StyleSheet, View } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Screen from '../components/ui/Screen';
import AppHeader from '../components/ui/AppHeader';
import AppText from '../components/ui/AppText';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import { OptionRow, StickyFooter } from '../components/ui/Layout';
import { Steps } from './CheckoutScreens';
import { colors, radius, spacing } from '../theme';

// Same methods and logos as before.
export const WALLETS = [
  {
    key: 'jazzcash',
    title: 'JazzCash',
    image: 'https://res.cloudinary.com/dgiot0v7s/image/upload/v1735119287/3dae7998e4ddfb250b1646b3bf6290c6_1_cmex9g.png',
  },
  {
    key: 'easypaisa',
    title: 'Easypaisa',
    image: 'https://res.cloudinary.com/dgiot0v7s/image/upload/v1735119308/unnamed_1_d6vq97.png',
  },
  {
    key: 'sadapay',
    title: 'SadaPay',
    image: 'https://res.cloudinary.com/dgiot0v7s/image/upload/v1735119339/image_17_ps7kjv.png',
  },
];

const METHODS = [
  {
    key: 'card',
    title: 'Debit or credit card',
    subtitle: 'Visa, Mastercard',
    image: 'https://res.cloudinary.com/dgiot0v7s/image/upload/v1735119257/credit-card_1_dia8lk.png',
  },
  ...WALLETS.map(w => ({ ...w, subtitle: 'Mobile wallet' })),
  {
    key: 'cod',
    title: 'Cash on delivery',
    subtitle: '20% advance online, 80% on delivery',
    image: 'https://res.cloudinary.com/dgiot0v7s/image/upload/v1735119357/cash-on-delivery_1_tgp7cs.png',
  },
];

const Logo = ({ uri }) => (
  <View style={styles.logo}>
    <Image source={{ uri }} style={styles.logoImage} resizeMode="contain" />
  </View>
);

const PaymentMethodScreen = () => {
  const navigation = useNavigation();
  const { billing } = useRoute().params || {};
  const codUnavailable = billing?.cityCod === false;

  const [method, setMethod] = useState('card');
  const [advanceWallet, setAdvanceWallet] = useState('');

  const needsAdvanceWallet = method === 'cod' && !advanceWallet;

  return (
    <Screen>
      <AppHeader title="Payment" />
      <ScrollView contentContainerStyle={styles.content}>
        <Steps current={2} />
        <AppText variant="body" color="inkMuted" style={styles.intro}>
          How would you like to pay?
        </AppText>

        {METHODS.map(m => {
          const disabled = m.key === 'cod' && codUnavailable;
          return (
            <OptionRow
              key={m.key}
              selected={method === m.key}
              onPress={() => !disabled && setMethod(m.key)}
              title={m.title}
              subtitle={disabled ? `Not available in ${billing?.city}` : m.subtitle}
              leading={<Logo uri={m.image} />}
              style={disabled ? styles.disabled : null}
            />
          );
        })}

        {method === 'cod' ? (
          <Card style={styles.codCard}>
            <View style={styles.codHeader}>
              <Ionicons name="information-circle" size={20} color={colors.primary} />
              <AppText variant="bodyStrong" style={styles.flex}>
                Pay 20% now, 80% when it arrives
              </AppText>
            </View>
            <AppText variant="caption" color="inkMuted" style={styles.codText}>
              Cash on delivery orders need a 20% advance. Choose a wallet for the advance.
            </AppText>
            {WALLETS.map(w => (
              <OptionRow
                key={w.key}
                selected={advanceWallet === w.key}
                onPress={() => setAdvanceWallet(w.key)}
                title={w.title}
                leading={<Logo uri={w.image} />}
              />
            ))}
          </Card>
        ) : null}
      </ScrollView>

      <StickyFooter>
        <Button
          title="Continue"
          disabled={needsAdvanceWallet}
          onPress={() =>
            navigation.navigate('CardInformation', { method, advanceWallet, billing })
          }
        />
      </StickyFooter>
    </Screen>
  );
};

export default PaymentMethodScreen;

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { padding: spacing.lg, paddingBottom: spacing.xxxl },
  intro: { marginTop: spacing.xl, marginBottom: spacing.lg },
  logo: {
    width: 48,
    height: 36,
    borderRadius: radius.sm,
    backgroundColor: colors.white,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.line,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoImage: { width: 36, height: 26 },
  disabled: { opacity: 0.45 },
  codCard: { marginTop: spacing.sm },
  codHeader: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  codText: { marginTop: spacing.xs, marginBottom: spacing.lg },
});
