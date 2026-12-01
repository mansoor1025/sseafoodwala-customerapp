import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import AppText from './AppText';
import { colors, radius } from '../../theme';

// Square/round icon-only control with a guaranteed 44pt touch target.
const IconButton = ({
  icon,
  onPress,
  accessibilityLabel,
  color = colors.ink,
  background = 'transparent',
  size = 44,
  iconSize = 22,
  round = true,
  badge,
  disabled,
  style,
}) => (
  <Pressable
    onPress={onPress}
    disabled={disabled}
    accessibilityRole="button"
    accessibilityLabel={accessibilityLabel}
    hitSlop={size < 44 ? (44 - size) / 2 : 0}
    style={({ pressed }) => [
      styles.base,
      {
        width: size,
        height: size,
        borderRadius: round ? size / 2 : radius.sm,
        backgroundColor: background,
        opacity: disabled ? 0.4 : pressed ? 0.7 : 1,
      },
      style,
    ]}>
    <Ionicons name={icon} size={iconSize} color={color} />
    {badge ? (
      <View style={styles.badge}>
        <AppText variant="small" color="white" style={styles.badgeText}>
          {badge}
        </AppText>
      </View>
    ) : null}
  </Pressable>
);

export default IconButton;

const styles = StyleSheet.create({
  base: { alignItems: 'center', justifyContent: 'center' },
  badge: {
    position: 'absolute',
    top: 2,
    right: 0,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    paddingHorizontal: 4,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.white,
  },
  badgeText: { fontSize: 10, lineHeight: 12 },
});
