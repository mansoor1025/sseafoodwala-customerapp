import React, { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, FlatList, RefreshControl, StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import CartContainer from '../components/CartContainer';
import Screen from '../components/ui/Screen';
import AppHeader from '../components/ui/AppHeader';
import AppText from '../components/ui/AppText';
import Button from '../components/ui/Button';
import { EmptyState, ErrorState } from '../components/ui/States';
import { StickyFooter, SummaryRow } from '../components/ui/Layout';
import { useAuthStore } from '../store/useAuthStore';
import { fetchCartThunk } from '../store/cartThunk';
import { colors, spacing } from '../theme';
import { formatPKR, normalizeCartItem, parseUser } from '../utils/format';

// Shows the cart already loaded into Redux by fetchCartThunk / addToCartThunk.
const AddToCartScreen = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const user = parseUser(useAuthStore(s => s.user));
  const cart = useSelector(state => state.cart);
  const [refreshing, setRefreshing] = useState(false);
  const [loadFailed, setLoadFailed] = useState(false);

  // If the cart wasn't loaded at launch (e.g. offline), try again here.
  useEffect(() => {
    if (!user?.id || cart.isLoaded) return;
    setLoadFailed(false);
    dispatch(fetchCartThunk({ userId: user.id })).then(result => {
      if (result?.error) setLoadFailed(true);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id, cart.isLoaded]);

  const items = useMemo(
    () => (cart.items || []).map(normalizeCartItem),
    [cart.items],
  );

  const refresh = async () => {
    if (!user?.id) return;
    setRefreshing(true);
    setLoadFailed(false);
    const result = await dispatch(fetchCartThunk({ userId: user.id }));
    if (result?.error && !cart.isLoaded) setLoadFailed(true);
    setRefreshing(false);
  };

  const goShopping = () => navigation.navigate('HomeTab');

  let body;
  if (!user) {
    body = (
      <EmptyState
        icon="person-circle-outline"
        title="Log in to see your cart"
        message="Your cart is saved to your account, so it's there on any device."
        actionLabel="Log in"
        onAction={() => navigation.navigate('Login', { loginBackScreen: 'BottomTab' })}
      />
    );
  } else if (loadFailed && !cart.isLoaded) {
    body = <ErrorState title="Couldn't load your cart" onRetry={refresh} />;
  } else if (!cart.isLoaded) {
    body = <ActivityIndicator color={colors.primary} style={styles.loader} />;
  } else if (!items.length) {
    body = (
      <EmptyState
        image={require('../assets/images/EmptyItems.png')}
        title="Your cart is empty"
        message="Add today's catch and it will show up here."
        actionLabel="Start shopping"
        onAction={goShopping}
      />
    );
  }

  return (
    <Screen>
      <AppHeader title="Your cart" />
      {body || (
        <>
          <FlatList
            data={items}
            keyExtractor={item => item.key}
            renderItem={({ item }) => <CartContainer item={item} />}
            contentContainerStyle={styles.list}
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={refresh} tintColor={colors.primary} />
            }
            ListHeaderComponent={
              <AppText variant="caption" color="inkMuted" style={styles.count}>
                {cart.totalCount || items.length} {Number(cart.totalCount || items.length) === 1 ? 'item' : 'items'}
              </AppText>
            }
          />
          <StickyFooter>
            <SummaryRow label="Items total" value={formatPKR(cart.totalPrice)} strong />
            <AppText variant="small" color="inkMuted" style={styles.note}>
              Delivery charges are not included.
            </AppText>
            <Button
              title="Go to checkout"
              onPress={() => navigation.navigate('Checkout')}
              style={styles.cta}
            />
          </StickyFooter>
        </>
      )}
    </Screen>
  );
};

export default AddToCartScreen;

const styles = StyleSheet.create({
  list: { padding: spacing.lg },
  count: { marginBottom: spacing.md },
  loader: { marginTop: spacing.huge },
  note: { marginBottom: spacing.md },
  cta: { marginBottom: spacing.xs },
});
