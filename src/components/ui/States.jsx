import React, { useEffect, useRef } from 'react';
import { Animated, Image, StyleSheet, View } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import AppText from './AppText';
import Button from './Button';
import { colors, radius, spacing } from '../../theme';

// Empty screens say what's missing and offer the next step.
export const EmptyState = ({
  title,
  message,
  actionLabel,
  onAction,
  icon,
  image,
  style,
}) => (
  <View style={[styles.state, style]}>
    {image ? (
      <Image source={image} style={styles.image} resizeMode="contain" />
    ) : (
      <View style={styles.iconCircle}>
        <Ionicons name={icon || 'fish-outline'} size={36} color={colors.primary} />
      </View>
    )}
    <AppText variant="heading" align="center" style={styles.title}>
      {title}
    </AppText>
    {message ? (
      <AppText variant="body" color="inkMuted" align="center" style={styles.message}>
        {message}
      </AppText>
    ) : null}
    {actionLabel ? (
      <Button title={actionLabel} onPress={onAction} fullWidth={false} style={styles.action} />
    ) : null}
  </View>
);

export const ErrorState = ({
  title = "Couldn't load this page",
  message = 'Check your internet connection and try again.',
  onRetry,
  style,
}) => (
  <View style={[styles.state, style]}>
    <View style={[styles.iconCircle, styles.errorCircle]}>
      <Ionicons name="cloud-offline-outline" size={34} color={colors.danger} />
    </View>
    <AppText variant="heading" align="center" style={styles.title}>
      {title}
    </AppText>
    <AppText variant="body" color="inkMuted" align="center" style={styles.message}>
      {message}
    </AppText>
    {onRetry ? (
      <Button
        title="Try again"
        variant="outline"
        icon="refresh"
        onPress={onRetry}
        fullWidth={false}
        style={styles.action}
      />
    ) : null}
  </View>
);

// Pulsing placeholder block used while content loads.
export const Skeleton = ({ width = '100%', height = 16, rounded = radius.sm, style }) => {
  const opacity = useRef(new Animated.Value(0.5)).current;
  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, { toValue: 1, duration: 700, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 0.5, duration: 700, useNativeDriver: true }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [opacity]);
  return (
    <Animated.View
      style={[
        { width, height, borderRadius: rounded, backgroundColor: colors.line, opacity },
        style,
      ]}
    />
  );
};

const styles = StyleSheet.create({
  state: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xxxl,
    paddingVertical: spacing.huge,
  },
  iconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  errorCircle: { backgroundColor: colors.dangerSoft },
  image: { width: 180, height: 140 },
  title: { marginTop: spacing.xl },
  message: { marginTop: spacing.sm, maxWidth: 300 },
  action: { marginTop: spacing.xxl, minWidth: 180 },
});
