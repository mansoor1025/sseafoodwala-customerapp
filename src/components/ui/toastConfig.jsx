import React from 'react';
import { StyleSheet, View } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import AppText from './AppText';
import { colors, radius, shadows, spacing } from '../../theme';

const ToastCard = ({ text1, text2, icon, tint }) => (
  <View style={styles.card}>
    <Ionicons name={icon} size={22} color={tint} />
    <View style={styles.text}>
      {text1 ? (
        <AppText variant="bodyStrong" numberOfLines={1}>
          {text1}
        </AppText>
      ) : null}
      {text2 ? (
        <AppText variant="caption" color="inkMuted" numberOfLines={2}>
          {text2}
        </AppText>
      ) : null}
    </View>
  </View>
);

// Brand-styled toasts for react-native-toast-message.
export const toastConfig = {
  success: props => <ToastCard {...props} icon="checkmark-circle" tint={colors.success} />,
  error: props => <ToastCard {...props} icon="alert-circle" tint={colors.danger} />,
  info: props => <ToastCard {...props} icon="information-circle" tint={colors.secondary} />,
};

const styles = StyleSheet.create({
  card: {
    width: '92%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.white,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.line,
    ...shadows.raised,
  },
  text: { flex: 1 },
});
