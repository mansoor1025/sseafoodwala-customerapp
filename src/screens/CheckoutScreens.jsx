import React, { useMemo } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Screen from '../components/ui/Screen';
import AppHeader from '../components/ui/AppHeader';
import AppText from '../components/ui/AppText';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import Card from '../components/ui/Card';
import TextField from '../components/ui/TextField';
import { EmptyState } from '../components/ui/States';
import { Divider, StickyFooter, SummaryRow } from '../components/ui/Layout';
import { useAuthStore } from '../store/useAuthStore';
import { colors, spacing } from '../theme';
import { formatPKR, normalizeCartItem } from '../utils/format';

// Order review. Lines and subtotal come from the cart in Redux.
// Delivery fees, tax and promo codes have no endpoint in the app yet, so they
// are described rather than shown as invented numbers.
const CheckoutScreens = () => {
  const navigation = useNavigation();
  const user = useAuthStore(s => s.user);
  const cart = useSelector(state => state.cart);
  const items = useMemo(() => (cart.items || []).map(normalizeCartItem), [cart.items]);
  const liveCuttingCount = items.filter(i => i.isLiveCutting).length;

  const continueToDelivery = () => {
    if (user) navigation.navigate('BillingAddress');
    else navigation.navigate('Login', { loginBackScreen: 'BillingAddress' });
  };

  if (!items.length) {
    return (
      <Screen>
        <AppHeader title="Checkout" />
        <EmptyState
          image={require('../assets/images/EmptyItems.png')}
          title="Nothing to check out"
          message="Your cart is empty. Add some seafood first."
          actionLabel="Start shopping"
          onAction={() => navigation.navigate('HomeTab')}
        />
      </Screen>
    );
  }

  return (
    <Screen>
      <AppHeader title="Checkout" />
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Steps current={0} />

        <Card style={styles.block}>
          <View style={styles.cardTitle}>
            <Ionicons name="receipt-outline" size={20} color={colors.primary} />
            <AppText variant="subheading">Order summary</AppText>
          </View>
          {items.map(item => (
            <View key={item.key} style={styles.line}>
              <View style={styles.lineText}>
                <AppText variant="body" numberOfLines={1}>
                  {item.weight} {item.unit} {item.name}
                </AppText>
                {item.isLiveCutting ? (
                  <Badge label="Live cutting" icon="videocam-outline" style={styles.lineBadge} />
                ) : null}
              </View>
              <AppText variant="bodyStrong">{formatPKR(item.lineTotal)}</AppText>
            </View>
          ))}
          <Divider style={styles.divider} />
          <SummaryRow label="Items total" value={formatPKR(cart.totalPrice)} />
          <SummaryRow
            label="Delivery"
            value="Confirmed with your order"
            muted
            valueColor="inkMuted"
          />
        </Card>

        {liveCuttingCount ? (
          <Card style={[styles.block, styles.info]}>
            <Ionicons name="videocam-outline" size={20} color={colors.primary} />
            <AppText variant="caption" color="ink" style={styles.flex}>
              Live cutting requested for {liveCuttingCount}{' '}
              {liveCuttingCount === 1 ? 'item' : 'items'}.
            </AppText>
          </Card>
        ) : null}

        <View style={styles.block}>
          <TextField
            label="Promo or referral code"
            placeholder="Enter code"
            autoCapitalize="characters"
            editable={false}
            helper="Codes can't be applied in the app yet."
          />
        </View>

        <AppText variant="caption" color="inkMuted" style={styles.terms}>
          By placing this order you agree to our terms & conditions.
        </AppText>

        <Pressable
          onPress={() => navigation.navigate('HomeTab')}
          accessibilityRole="button"
          style={styles.keepShopping}>
          <AppText variant="label" color="secondary">
            Keep shopping
          </AppText>
        </Pressable>
      </ScrollView>

      <StickyFooter>
        <SummaryRow label="Total before delivery" value={formatPKR(cart.totalPrice)} strong />
        <Button title="Continue to delivery details" onPress={continueToDelivery} style={styles.cta} />
      </StickyFooter>
    </Screen>
  );
};

// Small progress indicator shared by the checkout steps.
export const Steps = ({ current }) => {
  const labels = ['Review', 'Delivery', 'Payment'];
  return (
    <View style={styles.steps} accessibilityLabel={`Step ${current + 1} of 3: ${labels[current]}`}>
      {labels.map((label, i) => {
        const done = i < current;
        const active = i === current;
        return (
          <React.Fragment key={label}>
            {i > 0 ? <View style={[styles.stepLine, i <= current && styles.stepLineDone]} /> : null}
            <View style={styles.step}>
              <View style={[styles.stepDot, (done || active) && styles.stepDotActive]}>
                {done ? (
                  <Ionicons name="checkmark" size={14} color={colors.white} />
                ) : (
                  <AppText variant="small" color={active ? 'white' : 'inkMuted'}>
                    {i + 1}
                  </AppText>
                )}
              </View>
              <AppText variant="small" color={active ? 'primary' : 'inkMuted'}>
                {label}
              </AppText>
            </View>
          </React.Fragment>
        );
      })}
    </View>
  );
};

export default CheckoutScreens;

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { padding: spacing.lg, paddingBottom: spacing.xxxl },
  block: { marginTop: spacing.lg },
  cardTitle: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginBottom: spacing.md },
  line: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: spacing.md,
    paddingVertical: spacing.xs + 2,
  },
  lineText: { flex: 1 },
  lineBadge: { marginTop: spacing.xs },
  divider: { marginVertical: spacing.md },
  info: { flexDirection: 'row', gap: spacing.md, backgroundColor: colors.primarySoft },
  terms: { marginTop: spacing.sm },
  keepShopping: { alignSelf: 'center', padding: spacing.md, marginTop: spacing.md },
  cta: { marginTop: spacing.md, marginBottom: spacing.xs },
  steps: { flexDirection: 'row', alignItems: 'flex-start', paddingHorizontal: spacing.md },
  step: { alignItems: 'center', gap: spacing.xs, width: 64 },
  stepDot: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: colors.line,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepDotActive: { backgroundColor: colors.primary },
  stepLine: { flex: 1, height: 2, backgroundColor: colors.line, marginTop: 12 },
  stepLineDone: { backgroundColor: colors.primary },
});
