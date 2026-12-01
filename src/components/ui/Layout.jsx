import React, { useContext } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { BottomTabBarHeightContext } from '@react-navigation/bottom-tabs';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import AppText from './AppText';
import { colors, radius, shadows, spacing } from '../../theme';

export const Divider = ({ style, inset = 0 }) => (
  <View style={[styles.divider, { marginLeft: inset }, style]} />
);

// Section title with an optional subtitle and "See all" style action.
export const SectionHeader = ({ title, subtitle, actionLabel, onAction, style }) => (
  <View style={[styles.sectionHeader, style]}>
    <View style={styles.sectionText}>
      <AppText variant="heading" numberOfLines={1}>
        {title}
      </AppText>
      {subtitle ? (
        <AppText variant="caption" color="inkMuted" numberOfLines={1}>
          {subtitle}
        </AppText>
      ) : null}
    </View>
    {actionLabel ? (
      <Pressable
        onPress={onAction}
        hitSlop={10}
        accessibilityRole="button"
        accessibilityLabel={`${actionLabel}: ${title}`}>
        <AppText variant="label" color="secondary">
          {actionLabel}
        </AppText>
      </Pressable>
    ) : null}
  </View>
);

// Settings / menu row.
export const ListRow = ({
  icon,
  title,
  subtitle,
  onPress,
  right,
  showChevron = true,
  destructive = false,
  style,
}) => (
  <Pressable
    onPress={onPress}
    disabled={!onPress}
    accessibilityRole={onPress ? 'button' : undefined}
    style={({ pressed }) => [styles.row, pressed && styles.rowPressed, style]}>
    {icon ? (
      <View style={[styles.rowIcon, destructive && styles.rowIconDanger]}>
        <Ionicons
          name={icon}
          size={20}
          color={destructive ? colors.danger : colors.primary}
        />
      </View>
    ) : null}
    <View style={styles.rowText}>
      <AppText variant="bodyStrong" color={destructive ? 'danger' : 'ink'}>
        {title}
      </AppText>
      {subtitle ? (
        <AppText variant="caption" color="inkMuted">
          {subtitle}
        </AppText>
      ) : null}
    </View>
    {right}
    {onPress && showChevron ? (
      <Ionicons name="chevron-forward" size={18} color={colors.inkSubtle} />
    ) : null}
  </Pressable>
);

// Radio option card (payment method, city, etc.).
export const OptionRow = ({ selected, onPress, title, subtitle, leading, right, style }) => (
  <Pressable
    onPress={onPress}
    accessibilityRole="radio"
    accessibilityState={{ selected }}
    style={({ pressed }) => [
      styles.option,
      selected && styles.optionSelected,
      pressed && styles.rowPressed,
      style,
    ]}>
    {leading}
    <View style={styles.rowText}>
      <AppText variant="bodyStrong">{title}</AppText>
      {subtitle ? (
        <AppText variant="caption" color="inkMuted">
          {subtitle}
        </AppText>
      ) : null}
    </View>
    {right}
    <View style={[styles.radio, selected && styles.radioSelected]}>
      {selected ? <View style={styles.radioDot} /> : null}
    </View>
  </Pressable>
);

// Label/value line in order summaries.
export const SummaryRow = ({ label, value, strong, muted, valueColor }) => (
  <View style={styles.summaryRow}>
    <AppText
      variant={strong ? 'subheading' : 'body'}
      color={muted ? 'inkMuted' : 'ink'}
      style={styles.summaryLabel}>
      {label}
    </AppText>
    <AppText
      variant={strong ? 'heading' : 'bodyStrong'}
      color={valueColor || (strong ? 'primary' : 'ink')}>
      {value}
    </AppText>
  </View>
);

// Bottom action bar. Above the home indicator on stack screens; directly on
// top of the tab bar (which already handles the inset) inside tabs.
export const StickyFooter = ({ children, style }) => {
  const insets = useSafeAreaInsets();
  const tabBarHeight = useContext(BottomTabBarHeightContext);
  const bottom = tabBarHeight ? spacing.md : Math.max(insets.bottom, spacing.md);
  return (
    <View
      style={[
        styles.footer,
        { paddingBottom: bottom },
        style,
      ]}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  divider: { height: StyleSheet.hairlineWidth, backgroundColor: colors.line },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  sectionText: { flex: 1, paddingRight: spacing.md },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    minHeight: 56,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: colors.white,
  },
  rowPressed: { backgroundColor: colors.surface },
  rowIcon: {
    width: 36,
    height: 36,
    borderRadius: radius.sm,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowIconDanger: { backgroundColor: colors.dangerSoft },
  rowText: { flex: 1 },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    minHeight: 64,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.white,
    marginBottom: spacing.md,
  },
  optionSelected: { borderColor: colors.primary, backgroundColor: colors.primarySoft },
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: colors.inkSubtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioSelected: { borderColor: colors.primary },
  radioDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: colors.primary },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.xs + 2,
  },
  summaryLabel: { flex: 1, paddingRight: spacing.md },
  footer: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    backgroundColor: colors.white,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.line,
    ...shadows.bar,
  },
});
