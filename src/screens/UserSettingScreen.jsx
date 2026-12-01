import React from 'react';
import { Alert, ScrollView, StyleSheet, View } from 'react-native';
import { CommonActions, useNavigation } from '@react-navigation/native';
import { useDispatch } from 'react-redux';
import Screen from '../components/ui/Screen';
import AppHeader from '../components/ui/AppHeader';
import AppText from '../components/ui/AppText';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import { Divider, ListRow } from '../components/ui/Layout';
import { useAuthStore } from '../store/useAuthStore';
import { clearCart } from '../store/cartSlice';
import { colors, spacing } from '../theme';
import { displayPhone, initialsOf, parseUser } from '../utils/format';

const UserSettingScreen = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const user = parseUser(useAuthStore(s => s.user));
  const logout = useAuthStore(s => s.logout);
  const name = user?.name || user?.fullName;

  const confirmLogout = () =>
    Alert.alert('Log out?', "You'll need your phone number to log back in.", [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Log out',
        style: 'destructive',
        onPress: async () => {
          await logout();
          dispatch(clearCart());
          navigation.dispatch(
            CommonActions.reset({ index: 0, routes: [{ name: 'BottomTab' }] }),
          );
        },
      },
    ]);

  return (
    <Screen>
      <AppHeader title="Account" />
      <ScrollView contentContainerStyle={styles.content}>
        {user ? (
          <Card style={styles.profile}>
            <View style={styles.avatar}>
              <AppText variant="heading" color="primary">
                {initialsOf(name) || '•'}
              </AppText>
            </View>
            <View style={styles.flex}>
              <AppText variant="heading" numberOfLines={1}>
                {name || 'SeafoodWala customer'}
              </AppText>
              {user.phonenumber ? (
                <AppText variant="caption" color="inkMuted">
                  {displayPhone(user.phonenumber)}
                </AppText>
              ) : null}
            </View>
            <Button
              title="Edit"
              size="sm"
              variant="outline"
              fullWidth={false}
              onPress={() => navigation.navigate('EditProfile')}
            />
          </Card>
        ) : (
          <Card style={styles.guest}>
            <AppText variant="heading">You're browsing as a guest</AppText>
            <AppText variant="body" color="inkMuted" style={styles.guestText}>
              Log in to save your cart, check out and track your orders.
            </AppText>
            <Button
              title="Log in"
              onPress={() => navigation.navigate('Login', { loginBackScreen: 'BottomTab' })}
            />
          </Card>
        )}

        <AppText variant="label" color="inkMuted" style={styles.group}>
          Shopping
        </AppText>
        <Card padded={false} style={styles.list}>
          <ListRow icon="receipt-outline" title="Your orders" onPress={() => navigation.navigate('order')} />
          <Divider inset={64} />
          <ListRow
            icon="videocam-outline"
            title="Live cutting sessions"
            onPress={() => navigation.navigate('SessionHistory')}
          />
          <Divider inset={64} />
          <ListRow
            icon="gift-outline"
            title="Refer and earn"
            subtitle="Give 10%, get 20% off"
            onPress={() => navigation.navigate('ReferralEarn')}
          />
        </Card>

        {user ? (
          <>
            <AppText variant="label" color="inkMuted" style={styles.group}>
              Settings
            </AppText>
            <Card padded={false} style={styles.list}>
              <ListRow
                icon="person-outline"
                title="Edit profile"
                onPress={() => navigation.navigate('EditProfile')}
              />
              <Divider inset={64} />
              <ListRow
                icon="shield-checkmark-outline"
                title="Account and security"
                onPress={() => navigation.navigate('AccountSetting')}
              />
            </Card>

            <Card padded={false} style={[styles.list, styles.logout]}>
              <ListRow
                icon="log-out-outline"
                title="Log out"
                destructive
                showChevron={false}
                onPress={confirmLogout}
              />
            </Card>
          </>
        ) : null}
      </ScrollView>
    </Screen>
  );
};

export default UserSettingScreen;

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { padding: spacing.lg, paddingBottom: spacing.xxxl },
  profile: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  guest: { gap: spacing.sm },
  guestText: { marginBottom: spacing.md },
  group: { marginTop: spacing.xxl, marginBottom: spacing.sm, marginLeft: spacing.xs },
  list: { overflow: 'hidden' },
  logout: { marginTop: spacing.xxl },
});
