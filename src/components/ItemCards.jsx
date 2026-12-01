import React, { useState } from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import AppText from './ui/AppText';
import Badge from './ui/Badge';
import QuantityStepper from './ui/QuantityStepper';
import { imageUrlWrapper } from '../services/helper/helper';
import { useAddToCart } from '../hooks/useAddToCart';
import { colors, radius, shadows, spacing } from '../theme';
import {
  cleanUrdu,
  formatPKR,
  formatUnit,
  hasRating,
  isOutOfStock,
} from '../utils/format';

// Product card used on Home sections, product lists and "Recommended" rows.
// Props:
//   item     – product from the API (id, name, urduName, productImage, price, unit, …)
//   related  – sibling products, forwarded to the detail screen for "More like this"
//   width    – fixed width for horizontal rows; omit inside grids
const ItemCards = ({ item, related, width, style }) => {
  const { handleAddToCart } = useAddToCart();
  const navigation = useNavigation();
  const [count, setCount] = useState(Number(item?.weight) || 1);
  const [adding, setAdding] = useState(false);
  const outOfStock = isOutOfStock(item);
  const unit = formatUnit(item?.unit);
  const urdu = cleanUrdu(item?.urduName);


  const openDetail = () =>
    navigation.navigate('ItemDetail', { item, itemCount: count, related });

  const add = async () => {
    if (adding || outOfStock) return;
    console.log("checker item*******",item);
    
    setAdding(true);
    try {
      await handleAddToCart(item, count, 0, 'BottomTab');
    } finally {
      setAdding(false);
    }
  };

  return (
    <Pressable
      onPress={openDetail}
      accessibilityRole="button"
      accessibilityLabel={`${item?.name}, ${formatPKR(item?.price)} per ${unit}`}
      style={({ pressed }) => [
        styles.card,
        width ? { width } : styles.flex,
        pressed && styles.pressed,
        style,
      ]}>
      <View style={styles.imageWrap}>
        <Image
          source={{ uri: imageUrlWrapper(item?.productImage) }}
          style={styles.image}
          resizeMode="cover"
        />
        {outOfStock ? (
          <View style={styles.imageBadge}>
            <Badge label="Out of stock" tone="danger" />
          </View>
        ) : null}
      </View>

      <View style={styles.body}>
        <AppText variant="bodyStrong" numberOfLines={1}>
          {item?.name}
        </AppText>
        <AppText variant="caption" color="inkMuted" numberOfLines={1} style={styles.urdu}>
          {urdu || ' '}
        </AppText>

        <View style={styles.priceRow}>
          <AppText variant="subheading" color="primary">
            {formatPKR(item?.price)}
          </AppText>
          <AppText variant="small" color="inkMuted">
            {' '}/ {unit}
          </AppText>
        </View>

        {hasRating(item) ? (
          <View style={styles.rating}>
            <Ionicons name="star" size={12} color={colors.accent} />
            <AppText variant="small" color="inkMuted">
              {Number(item.rating).toFixed(1)}
            </AppText>
          </View>
        ) : null}

        <View style={styles.actions}>
          <View style={styles.flex}>
            <QuantityStepper
              size="sm"
              value={count}
              onChange={setCount}
              unit={unit}
              disabled={outOfStock}
            />
          </View>
          <Pressable
            onPress={add}
            disabled={outOfStock || adding}
            accessibilityRole="button"
            accessibilityLabel={`Add ${count} ${unit} of ${item?.name} to cart`}
            style={({ pressed }) => [
              styles.addButton,
              pressed && styles.addPressed,
              (outOfStock || adding) && styles.addDisabled,
            ]}>
            <Ionicons name={adding ? 'hourglass-outline' : 'cart-outline'} size={18} color={colors.white} />
          </Pressable>
        </View>
      </View>
    </Pressable>
  );
};

export default ItemCards;

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.md,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.line,
    overflow: 'hidden',
    ...shadows.card,
  },
  flex: { flex: 1 },
  pressed: { opacity: 0.9 },
  imageWrap: { aspectRatio: 4 / 3, backgroundColor: colors.primarySoft },
  image: { width: '100%', height: '100%' },
  imageBadge: { position: 'absolute', top: spacing.sm, left: spacing.sm },
  body: { padding: spacing.md, paddingTop: spacing.sm + 2 },
  urdu: { marginTop: 1 },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginTop: spacing.sm,
  },
  rating: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 2 },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  addButton: {
    width: 36,
    height: 36,
    borderRadius: radius.sm,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addPressed: { backgroundColor: colors.accentPressed },
  addDisabled: { opacity: 0.4 },
});
