import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import AppText from './AppText';
import { colors, radius } from '../../theme';
import { formatUnit } from '../../utils/format';

const SMALL = { height: 36, control: 32, icon: 16, hitSlop: 6 };
const MEDIUM = { height: 48, control: 44, icon: 20, hitSlop: 0 };

const StepControl = ({ icon, enabled, onPress, label, dims }) => (
  <Pressable
    onPress={onPress}
    disabled={!enabled}
    hitSlop={dims.hitSlop}
    accessibilityRole="button"
    accessibilityLabel={label}
    style={({ pressed }) => [
      styles.control,
      { width: dims.control, height: dims.control },
      pressed && styles.pressed,
      !enabled && styles.controlDisabled,
    ]}>
    <Ionicons name={icon} size={dims.icon} color={colors.primary} />
  </Pressable>
);

// Weight / quantity selector. Never goes below `min`, so an item can't be
// added to the cart at 0 kg.
const QuantityStepper = ({
  value,
  onChange,
  unit,
  min = 1,
  max = 99,
  step = 1,
  size = 'md', // 'sm' for product cards, 'md' for detail screens
  disabled,
}) => {
  const dims = size === 'sm' ? SMALL : MEDIUM;
  const canDecrease = !disabled && value - step >= min;
  const canIncrease = !disabled && value + step <= max;

  return (
    <View
      style={[styles.container, { height: dims.height }]}
      accessibilityLabel={`Weight ${value} ${formatUnit(unit)}`}>
      <StepControl
        icon="remove"
        dims={dims}
        enabled={canDecrease}
        onPress={() => onChange(Math.max(min, value - step))}
        label="Decrease weight"
      />
      <AppText
        variant={size === 'sm' ? 'small' : 'bodyStrong'}
        style={[styles.value, size === 'sm' && styles.valueSmall]}
        numberOfLines={1}>
        {value} {formatUnit(unit)}
      </AppText>
      <StepControl
        icon="add"
        dims={dims}
        enabled={canIncrease}
        onPress={() => onChange(Math.min(max, value + step))}
        label="Increase weight"
      />
    </View>
  );
};

export default QuantityStepper;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.white,
    paddingHorizontal: 1,
  },
  control: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.sm - 2,
  },
  pressed: { backgroundColor: colors.primarySoft },
  controlDisabled: { opacity: 0.3 },
  value: { minWidth: 56, textAlign: 'center', color: colors.ink },
  valueSmall: { flex: 1, minWidth: 32, fontSize: 13 },
});
