import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Screen from '../components/ui/Screen';
import AppHeader from '../components/ui/AppHeader';
import AppText from '../components/ui/AppText';
import Card from '../components/ui/Card';
import { EmptyState } from '../components/ui/States';
import TrackOrderSteps from '../components/TrackOrderSteps';
import { sampleTracking } from '../data/sampleData';
import { colors, spacing } from '../theme';
import { formatPKR } from '../utils/format';

// No tracking endpoint yet: development builds show sample tracking data.
const TrackOrderScreen = () => {
  const navigation = useNavigation();
  const order = sampleTracking;

  if (!order) {
    return (
      <Screen>
        <AppHeader title="Track order" />
        <EmptyState
          icon="navigate-outline"
          title="Tracking isn't available yet"
          message="You'll be able to follow your order here once it's on its way."
          actionLabel="Back to orders"
          onAction={() => navigation.navigate('BottomTab', { screen: 'order' })}
        />
      </Screen>
    );
  }

  const currentIndex = order.steps.findIndex(s => !s.done);

  return (
    <Screen>
      <AppHeader title="Track order" />
      <ScrollView contentContainerStyle={styles.content}>
        <Card style={styles.hero}>
          <AppText variant="caption" color="rgba(255,255,255,0.8)">
            Order {order.orderId} placed {order.date}
          </AppText>
          <AppText variant="title" color="white" style={styles.eta}>
            {order.eta}
          </AppText>
          <AppText variant="label" color="rgba(255,255,255,0.85)">
            Total {formatPKR(order.total)}
          </AppText>
        </Card>

        <Card style={styles.block}>
          {order.steps.map((step, i) => (
            <TrackOrderSteps
              key={step.key}
              item={step}
              isLast={i === order.steps.length - 1}
              isCurrent={i === currentIndex}
            />
          ))}
        </Card>

        <Card style={[styles.block, styles.address]}>
          <View style={styles.addressIcon}>
            <Ionicons name="home-outline" size={20} color={colors.primary} />
          </View>
          <View style={styles.flex}>
            <AppText variant="bodyStrong">Delivery address</AppText>
            <AppText variant="caption" color="inkMuted">
              {order.address}
            </AppText>
          </View>
        </Card>
      </ScrollView>
    </Screen>
  );
};

export default TrackOrderScreen;

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { padding: spacing.lg, paddingBottom: spacing.xxxl },
  hero: { backgroundColor: colors.primary, borderColor: colors.primary },
  eta: { marginVertical: spacing.xs },
  block: { marginTop: spacing.lg },
  address: { flexDirection: 'row', gap: spacing.md, alignItems: 'center' },
  addressIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
