import React, { useState } from 'react';
import { ScrollView, StyleSheet, Switch, View } from 'react-native';
import Screen from '../components/ui/Screen';
import AppHeader from '../components/ui/AppHeader';
import AppText from '../components/ui/AppText';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import TextField from '../components/ui/TextField';
import { StickyFooter } from '../components/ui/Layout';
import SelectOnlinePayment from '../components/SelectOnlinePayment';
import { useAuthStore } from '../store/useAuthStore';
import { colors, spacing } from '../theme';
import { displayPhone, parseUser } from '../utils/format';

const WALLETS = [
  { content: 'JazzCash', image: 'https://res.cloudinary.com/dgiot0v7s/image/upload/v1735119287/3dae7998e4ddfb250b1646b3bf6290c6_1_cmex9g.png' },
  { content: 'Easypaisa', image: 'https://res.cloudinary.com/dgiot0v7s/image/upload/v1735119308/unnamed_1_d6vq97.png' },
  { content: 'SadaPay', image: 'https://res.cloudinary.com/dgiot0v7s/image/upload/v1735119339/image_17_ps7kjv.png' },
];

// Settings are local-only until an account-settings endpoint exists.
const AccountSettingScreen = () => {
  const user = parseUser(useAuthStore(s => s.user));
  const [twoFactor, setTwoFactor] = useState(false);
  const [wallet, setWallet] = useState('');

  return (
    <Screen>
      <AppHeader title="Account and security" />
      <ScrollView contentContainerStyle={styles.content}>
        <TextField
          label="Login phone number"
          value={displayPhone(user?.phonenumber)}
          editable={false}
        />

        <Card style={styles.row}>
          <View style={styles.flex}>
            <AppText variant="bodyStrong">Two-step verification</AppText>
            <AppText variant="caption" color="inkMuted">
              Ask for a code each time you log in on a new device.
            </AppText>
          </View>
          <Switch
            value={twoFactor}
            onValueChange={setTwoFactor}
            trackColor={{ false: colors.line, true: colors.primary }}
            thumbColor={colors.white}
            ios_backgroundColor={colors.line}
            accessibilityLabel="Two-step verification"
          />
        </Card>

        <SelectOnlinePayment
          title="Preferred wallet"
          onlinePaymentMethodList={WALLETS}
          setOnlinePayment={setWallet}
          onlinePayment={wallet}
        />
      </ScrollView>
      <StickyFooter>
        <AppText variant="small" color="inkMuted" align="center" style={styles.note}>
          These settings can't be saved from the app yet.
        </AppText>
        <Button title="Save changes" disabled />
      </StickyFooter>
    </Screen>
  );
};

export default AccountSettingScreen;

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { padding: spacing.lg, paddingBottom: spacing.xxxl },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  note: { marginBottom: spacing.sm },
});
