import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import AppText from './ui/AppText';
import Badge from './ui/Badge';
import { imageUrlWrapper } from '../services/helper/helper';
import { colors, radius, shadows, spacing } from '../theme';
import { formatPKR } from '../utils/format';

// One cart line. Expects an item from normalizeCartItem().
// There is no update/remove endpoint in the app yet, so quantities are shown
// read-only rather than with controls that would not save.
const CartContainer = ({ item }) => (
  <View style={styles.card}>
    <Image
      source={{ uri: imageUrlWrapper(item.image) }}
      style={styles.image}
      resizeMode="cover"
    />
    <View style={styles.body}>
      <AppText variant="bodyStrong" numberOfLines={1}>
        {item.name}
      </AppText>
      {item.urduName ? (
        <AppText variant="caption" color="inkMuted" numberOfLines={1}>
          {item.urduName}
        </AppText>
      ) : null}
      <AppText variant="caption" color="inkMuted" style={styles.meta}>
        {item.weight} {item.unit} × {formatPKR(item.price)}
      </AppText>
      {item.isLiveCutting ? (
        <Badge label="Live cutting" icon="videocam-outline" tone="brand" style={styles.badge} />
      ) : null}
    </View>
    <AppText variant="subheading" color="primary">
      {formatPKR(item.lineTotal)}
    </AppText>
  </View>
);

export default CartContainer;

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
    padding: spacing.md,
    marginBottom: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.card,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.line,
    ...shadows.card,
  },
  image: {
    width: 84,
    height: 72,
    borderRadius: radius.sm,
    backgroundColor: colors.primarySoft,
  },
  body: { flex: 1 },
  meta: { marginTop: spacing.xs },
  badge: { marginTop: spacing.sm },
});
