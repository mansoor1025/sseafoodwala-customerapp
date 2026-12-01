import React from 'react';
import { StyleSheet, View } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import AppText from './AppText';
import { colors, radius, spacing } from '../../theme';

const TONES = {
  brand: { bg: colors.primarySoft, fg: colors.primary },
  accent: { bg: colors.accentSoft, fg: colors.warning },
  success: { bg: colors.successSoft, fg: colors.success },
  danger: { bg: colors.dangerSoft, fg: colors.danger },
  neutral: { bg: colors.surface, fg: colors.inkMuted },
  solid: { bg: colors.accent, fg: colors.white },
};

// Small status label: stock, live cutting, COD, order status.
const Badge = ({ label, tone = 'brand', icon, style }) => {
  const t = TONES[tone] || TONES.brand;
  return (
    <View style={[styles.badge, { backgroundColor: t.bg }, style]}>
      {icon ? <Ionicons name={icon} size={12} color={t.fg} /> : null}
      <AppText variant="small" color={t.fg} numberOfLines={1}>
        {label}
      </AppText>
    </View>
  );
};

export default Badge;

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: spacing.xs,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: radius.pill,
  },
});
