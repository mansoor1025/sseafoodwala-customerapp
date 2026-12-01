import React from 'react';
import { StyleSheet, View } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import AppText from './ui/AppText';
import { colors, spacing } from '../theme';

const KIND = {
  order: { icon: 'receipt-outline', bg: colors.primarySoft, fg: colors.primary },
  cutting: { icon: 'cut-outline', bg: colors.accentSoft, fg: colors.warning },
  rider: { icon: 'bicycle-outline', bg: colors.primarySoft, fg: colors.primary },
  delivered: { icon: 'checkmark-done-outline', bg: colors.successSoft, fg: colors.success },
};

const NotificationItem = ({ item, isLast }) => {
  const k = KIND[item.kind] || KIND.order;
  return (
    <View style={[styles.row, !isLast && styles.divider]}>
      <View style={[styles.icon, { backgroundColor: k.bg }]}>
        <Ionicons name={k.icon} size={20} color={k.fg} />
      </View>
      <View style={styles.text}>
        <View style={styles.titleRow}>
          <AppText variant="bodyStrong" style={styles.flex} numberOfLines={1}>
            {item.title}
          </AppText>
          <AppText variant="small" color="inkMuted">
            {item.time}
          </AppText>
        </View>
        <AppText variant="caption" color="inkMuted">
          {item.body}
        </AppText>
      </View>
    </View>
  );
};

export default NotificationItem;

const styles = StyleSheet.create({
  flex: { flex: 1 },
  row: {
    flexDirection: 'row',
    gap: spacing.md,
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.lg,
    backgroundColor: colors.white,
  },
  divider: { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.line },
  icon: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  text: { flex: 1, gap: 2 },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
});
