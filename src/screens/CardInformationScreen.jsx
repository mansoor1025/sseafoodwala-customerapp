import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Screen from '../components/ui/Screen';
import AppHeader from '../components/ui/AppHeader';
import AppText from '../components/ui/AppText';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import TextField from '../components/ui/TextField';
import { StickyFooter, SummaryRow } from '../components/ui/Layout';
import { WALLETS } from './PaymentMethodScreen';
import { colors, spacing } from '../theme';
import { formatPKR } from '../utils/format';

const digits = v => String(v || '').replace(/\D/g, '');
const groupCard = v => digits(v).slice(0, 16).replace(/(\d{4})(?=\d)/g, '$1 ');
const formatExpiry = v => {
  const d = digits(v).slice(0, 4);
  return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
};

// Collects details for the chosen method. Params: method, advanceWallet, billing.
// Note: there is no payment or order API in the app yet; nothing entered here
// is sent anywhere.
const CardInformationScreen = () => {
  const navigation = useNavigation();
  const { method = 'card', advanceWallet, billing } = useRoute().params || {};
  const totalPrice = useSelector(state => state.cart.totalPrice);

  const isCard = method === 'card';
  const walletKey = method === 'cod' ? advanceWallet : method;
  const wallet = WALLETS.find(w => w.key === walletKey);
  const payNow = method === 'cod' ? Number(totalPrice || 0) * 0.2 : Number(totalPrice || 0);

  const [card, setCard] = useState({ number: '', name: '', expiry: '', cvv: '' });
  const [walletPhone, setWalletPhone] = useState(
    String(billing?.phone || '').replace(/\D/g, '').replace(/^0/, ''),
  );
  const [errors, setErrors] = useState({});

  const validate = () => {
    const next = {};
    if (isCard) {
      if (digits(card.number).length < 16) next.number = 'Enter the 16-digit card number.';
      if (card.name.trim().length < 2) next.name = 'Enter the name shown on the card.';
      const [mm, yy] = card.expiry.split('/');
      if (!(Number(mm) >= 1 && Number(mm) <= 12 && String(yy || '').length === 2)) {
        next.expiry = 'Use MM/YY.';
      }
      if (digits(card.cvv).length < 3) next.cvv = '3 or 4 digits.';
    } else if (digits(walletPhone).replace(/^0/, '').length !== 10) {
      next.walletPhone = `Enter the 10-digit number on your ${wallet?.title || 'wallet'} account.`;
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const placeOrder = () => {
    if (validate()) navigation.navigate('ConfirmOrder');
  };

  const setField = key => value => {
    setCard(c => ({ ...c, [key]: value }));
    if (errors[key]) setErrors(e => ({ ...e, [key]: undefined }));
  };

  return (
    <Screen>
      <AppHeader title={isCard ? 'Card details' : `${wallet?.title || 'Wallet'} payment`} />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          {isCard ? (
            <>
              <TextField
                label="Card number"
                required
                value={card.number}
                onChangeText={v => setField('number')(groupCard(v))}
                placeholder="0000 0000 0000 0000"
                keyboardType="number-pad"
                autoComplete="cc-number"
                textContentType="creditCardNumber"
                error={errors.number}
              />
              <TextField
                label="Name on card"
                required
                value={card.name}
                onChangeText={setField('name')}
                placeholder="As printed on the card"
                autoCapitalize="characters"
                autoComplete="name"
                error={errors.name}
              />
              <View style={styles.row}>
                <TextField
                  label="Expiry"
                  required
                  value={card.expiry}
                  onChangeText={v => setField('expiry')(formatExpiry(v))}
                  placeholder="MM/YY"
                  keyboardType="number-pad"
                  autoComplete="cc-exp"
                  error={errors.expiry}
                  style={styles.flex}
                />
                <TextField
                  label="CVV"
                  required
                  value={card.cvv}
                  onChangeText={v => setField('cvv')(digits(v).slice(0, 4))}
                  placeholder="123"
                  keyboardType="number-pad"
                  secureTextEntry
                  autoComplete="cc-csc"
                  error={errors.cvv}
                  style={styles.flex}
                />
              </View>
            </>
          ) : (
            <TextField
              label={`${wallet?.title || 'Wallet'} mobile number`}
              required
              prefix="+92"
              value={walletPhone}
              onChangeText={v => {
                setWalletPhone(v);
                if (errors.walletPhone) setErrors({});
              }}
              placeholder="3XX XXXXXXX"
              keyboardType="phone-pad"
              maxLength={11}
              error={errors.walletPhone}
            />
          )}

          <Card style={styles.summary}>
            {method === 'cod' ? (
              <>
                <SummaryRow label="Order total" value={formatPKR(totalPrice)} />
                <SummaryRow label="Pay on delivery (80%)" value={formatPKR(Number(totalPrice || 0) - payNow)} muted />
              </>
            ) : null}
            <SummaryRow label="Pay now" value={formatPKR(payNow)} strong />
            <AppText variant="small" color="inkMuted">
              Delivery charges are not included.
            </AppText>
          </Card>

          <View style={styles.secure}>
            <Ionicons name="lock-closed" size={14} color={colors.inkMuted} />
            <AppText variant="small" color="inkMuted">
              Your payment details are not stored on this device.
            </AppText>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      <StickyFooter>
        <Button title="Place order" onPress={placeOrder} />
      </StickyFooter>
    </Screen>
  );
};

export default CardInformationScreen;

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { padding: spacing.lg, paddingBottom: spacing.xxxl },
  row: { flexDirection: 'row', gap: spacing.md },
  summary: { marginTop: spacing.sm, gap: spacing.xs },
  secure: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    marginTop: spacing.lg,
  },
});
