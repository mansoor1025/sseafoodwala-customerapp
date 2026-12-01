import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AppText from './ui/AppText';
import Button from './ui/Button';
import Card from './ui/Card';
import OrderStatusButton from './OrderStatusButton';
import { colors, radius, spacing } from '../theme';
import { formatPKR } from '../utils/format';

// One order in the order history list.
const TrackOrder = ({ item }) => {
  const navigation = useNavigation();
  const inProgress = item.status === 'in_progress';

  return (
    <Card style={styles.card}>
      <View style={styles.top}>
        <Image source={{ uri: item.image }} style={styles.image} resizeMode="cover" />
        <View style={styles.text}>
          <View style={styles.titleRow}>
            <AppText variant="bodyStrong">Order {item.id}</AppText>
            <OrderStatusButton content={item.status} />
          </View>
          <AppText variant="caption" color="inkMuted" numberOfLines={1}>
            {item.summary}
          </AppText>
          <AppText variant="caption" color="inkMuted">
            {item.placedAt}
          </AppText>
        </View>
      </View>
      <View style={styles.bottom}>
        <View>
          <AppText variant="small" color="inkMuted">
            {inProgress ? 'Delivery window' : 'Total'}
          </AppText>
          <AppText variant="bodyStrong" color={inProgress ? 'ink' : 'primary'}>
            {inProgress ? item.deliveryWindow : formatPKR(item.total)}
          </AppText>
        </View>
        {inProgress ? (
          <Button
            title="Track order"
            size="sm"
            variant="secondary"
            fullWidth={false}
            onPress={() => navigation.navigate('TrackOrderScreen', { orderId: item.id })}
          />
        ) : item.status === 'completed' ? (
          <Button
            title="Rate order"
            size="sm"
            variant="outline"
            fullWidth={false}
            onPress={() => navigation.navigate('FeedBack', { orderId: item.id })}
          />
        ) : null}
      </View>
    </Card>
  );
};

export default TrackOrder;

const styles = StyleSheet.create({
  card: { marginBottom: spacing.md },
  top: { flexDirection: 'row', gap: spacing.md },
  image: { width: 72, height: 72, borderRadius: radius.sm, backgroundColor: colors.primarySoft },
  text: { flex: 1, gap: 2 },
  titleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.sm },
  bottom: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.md,
    paddingTop: spacing.md,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.line,
  },
});
