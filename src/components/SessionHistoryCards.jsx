import React from 'react';
import { StyleSheet, View } from 'react-native';
import AppText from './ui/AppText';
import Badge from './ui/Badge';
import Card from './ui/Card';
import { colors, radius, spacing } from '../theme';

const SessionHistoryCards = ({ item }) => (
  <Card style={styles.card}>
    <View style={styles.top}>
      <View style={styles.flex}>
        <AppText variant="bodyStrong">{item.vendor}</AppText>
        <AppText variant="caption" color="inkMuted">
          {item.date}, {item.duration}
        </AppText>
      </View>
      <Badge label={item.status} tone="success" />
    </View>
    {item.yourComment ? (
      <View style={styles.comment}>
        <AppText variant="small" color="inkMuted">
          You said
        </AppText>
        <AppText variant="caption">{item.yourComment}</AppText>
      </View>
    ) : null}
    {item.vendorComment ? (
      <View style={[styles.comment, styles.vendor]}>
        <AppText variant="small" color="inkMuted">
          Vendor replied
        </AppText>
        <AppText variant="caption">{item.vendorComment}</AppText>
      </View>
    ) : null}
  </Card>
);

export default SessionHistoryCards;

const styles = StyleSheet.create({
  flex: { flex: 1 },
  card: { marginBottom: spacing.md },
  top: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.md },
  comment: {
    marginTop: spacing.md,
    padding: spacing.md,
    borderRadius: radius.sm,
    backgroundColor: colors.surface,
  },
  vendor: { backgroundColor: colors.primarySoft },
});
