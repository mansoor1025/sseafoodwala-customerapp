import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { CommonActions, useNavigation } from '@react-navigation/native';
import Screen from '../components/ui/Screen';
import AppText from '../components/ui/AppText';
import Button from '../components/ui/Button';
import { StickyFooter } from '../components/ui/Layout';
import { spacing } from '../theme';

const ConfirmOrderScreen = () => {
  const navigation = useNavigation();

  // Reset to the tabs so Back doesn't return into the checkout flow.
  const goHome = () =>
    navigation.dispatch(
      CommonActions.reset({ index: 0, routes: [{ name: 'BottomTab' }] }),
    );

  return (
    <Screen edges={['top']}>
      <View style={styles.content}>
        <Image
          source={require('../assets/images/confirm_order_illustration.png')}
          style={styles.image}
          resizeMode="contain"
        />
        <AppText variant="display" align="center" style={styles.title}>
          Order placed
        </AppText>
        <AppText variant="body" color="inkMuted" align="center" style={styles.message}>
          Thank you for ordering with SeafoodWala. You can follow your order's progress
          at any time.
        </AppText>
      </View>
      <StickyFooter style={styles.footer}>
        <Button
          title="Track your order"
          icon="navigate-outline"
          variant="secondary"
          onPress={() => navigation.navigate('TrackOrderScreen')}
        />
        <Button title="Continue shopping" variant="outline" onPress={goHome} />
      </StickyFooter>
    </Screen>
  );
};

export default ConfirmOrderScreen;

const styles = StyleSheet.create({
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xxl,
  },
  image: { width: 240, height: 200 },
  title: { marginTop: spacing.xxl },
  message: { marginTop: spacing.sm, maxWidth: 320 },
  footer: { gap: spacing.md },
});
