import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import AppText from './AppText';
import { colors, radius, spacing } from '../../theme';

const VARIANTS = {
  // The one main action on a screen.
  primary: { bg: colors.accent, pressed: colors.accentPressed, fg: colors.white, border: colors.accent },
  // Brand-coloured action that should not compete with the primary.
  secondary: { bg: colors.primary, pressed: colors.primaryDark, fg: colors.white, border: colors.primary },
  outline: { bg: colors.white, pressed: colors.primarySoft, fg: colors.primary, border: colors.line },
  ghost: { bg: 'transparent', pressed: colors.primarySoft, fg: colors.primary, border: 'transparent' },
  danger: { bg: colors.white, pressed: colors.dangerSoft, fg: colors.danger, border: colors.line },
};

const SIZES = {
  lg: { height: 52, paddingHorizontal: spacing.xl, icon: 20 },
  md: { height: 44, paddingHorizontal: spacing.lg, icon: 18 },
  sm: { height: 36, paddingHorizontal: spacing.md, icon: 16 },
};

const Button = ({
  title,
  onPress,
  variant = 'primary',
  size = 'lg',
  icon,
  iconRight,
  loading = false,
  disabled = false,
  fullWidth = true,
  style,
  accessibilityLabel,
}) => {
  const v = VARIANTS[variant] || VARIANTS.primary;
  const s = SIZES[size] || SIZES.lg;
  const isDisabled = disabled || loading;

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel || title}
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      style={({ pressed }) => [
        styles.base,
        {
          height: s.height,
          paddingHorizontal: s.paddingHorizontal,
          backgroundColor: pressed ? v.pressed : v.bg,
          borderColor: v.border,
        },
        fullWidth && styles.fullWidth,
        isDisabled && styles.disabled,
        style,
      ]}>
      {loading ? (
        <ActivityIndicator color={v.fg} />
      ) : (
        <View style={styles.content}>
          {icon ? <Ionicons name={icon} size={s.icon} color={v.fg} /> : null}
          {title ? (
            <AppText
              variant="button"
              color={v.fg}
              style={size === 'sm' ? styles.smallText : null}
              numberOfLines={1}>
              {title}
            </AppText>
          ) : null}
          {iconRight ? <Ionicons name={iconRight} size={s.icon} color={v.fg} /> : null}
        </View>
      )}
    </Pressable>
  );
};

export default Button;

const styles = StyleSheet.create({
  base: {
    borderRadius: radius.md,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fullWidth: { alignSelf: 'stretch' },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  disabled: { opacity: 0.45 },
  smallText: { fontSize: 14 },
});
