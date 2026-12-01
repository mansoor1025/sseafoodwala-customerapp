import React, { useMemo, useState } from 'react';
import {
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  Switch,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';
import Ionicons from 'react-native-vector-icons/Ionicons';
import ItemCards from '../components/ItemCards';
import Screen from '../components/ui/Screen';
import AppText from '../components/ui/AppText';
import Button from '../components/ui/Button';
import IconButton from '../components/ui/IconButton';
import Badge from '../components/ui/Badge';
import Card from '../components/ui/Card';
import QuantityStepper from '../components/ui/QuantityStepper';
import { SectionHeader, StickyFooter } from '../components/ui/Layout';
import { imageUrlWrapper } from '../services/helper/helper';
import { useAddToCart } from '../hooks/useAddToCart';
import { colors, radius, spacing } from '../theme';
import {
  cleanUrdu,
  formatPKR,
  formatUnit,
  hasRating,
  isOutOfStock,
} from '../utils/format';

// Params: item, itemCount (unchanged) and optional `related` products.
const ItemDetailScreen = ({ route }) => {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const { handleAddToCart } = useAddToCart();
  const cartCount = useSelector(state => state.cart.totalCount);

  const { item = {}, itemCount, related } = route.params || {};
  const [count, setCount] = useState(Number(itemCount) || Number(item.weight) || 1);
  const [liveCutting, setLiveCutting] = useState(false);
  const [adding, setAdding] = useState(false);

  const unit = formatUnit(item.unit);
  const subTotal = Number(item.price || 0) * count;
  const outOfStock = isOutOfStock(item);
  const urdu = cleanUrdu(item.urduName);

  const recommended = useMemo(
    () => (related || []).filter(p => p.id !== item.id).slice(0, 10),
    [related, item.id],
  );

  const add = async () => {
    setAdding(true);
    try {
      // Live cutting is now passed through; addToCartThunk already maps it to 1/0.
      await handleAddToCart(item, count, liveCutting, 'ItemDetail');
    } finally {
      setAdding(false);
    }
  };

  return (
    <Screen edges={[]} background={colors.surface}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        <View style={styles.hero}>
          <Image
            source={{ uri: imageUrlWrapper(item.productImage) }}
            style={styles.heroImage}
            resizeMode="cover"
          />
          <View style={[styles.heroBar, { top: insets.top + spacing.sm }]}>
            <IconButton
              icon="chevron-back"
              accessibilityLabel="Go back"
              background={colors.white}
              onPress={() => navigation.goBack()}
            />
            <IconButton
              icon="cart-outline"
              accessibilityLabel={`Open cart, ${cartCount || 0} items`}
              background={colors.white}
              badge={cartCount > 0 ? (cartCount > 99 ? '99+' : String(cartCount)) : null}
              onPress={() => navigation.navigate('Cart')}
            />
          </View>
        </View>

        <View style={styles.sheet}>
          <View style={styles.titleRow}>
            <View style={styles.flex}>
              <AppText variant="title">{item.name}</AppText>
              {urdu ? (
                <AppText variant="subheading" color="inkMuted" style={styles.urdu}>
                  {urdu}
                </AppText>
              ) : null}
            </View>
            {outOfStock ? <Badge label="Out of stock" tone="danger" /> : null}
          </View>

          <View style={styles.priceRow}>
            <AppText variant="title" color="primary">
              {formatPKR(item.price)}
            </AppText>
            <AppText variant="body" color="inkMuted">
              {' '}per {unit}
            </AppText>
            {hasRating(item) ? (
              <View style={styles.rating}>
                <Ionicons name="star" size={14} color={colors.accent} />
                <AppText variant="label">{Number(item.rating).toFixed(1)}</AppText>
              </View>
            ) : null}
          </View>

          <Card style={styles.block}>
            <View style={styles.optionRow}>
              <View style={styles.flex}>
                <AppText variant="subheading">Weight</AppText>
                <AppText variant="caption" color="inkMuted">
                  Final weight may vary slightly after cleaning.
                </AppText>
              </View>
              <QuantityStepper
                value={count}
                onChange={setCount}
                unit={unit}
                disabled={outOfStock}
              />
            </View>

            <View style={styles.rule} />

            <View style={styles.optionRow}>
              <View style={styles.flex}>
                <AppText variant="subheading">Live cutting</AppText>
                <AppText variant="caption" color="inkMuted">
                  Watch your fish being cleaned and cut on a video call.
                </AppText>
              </View>
              <Switch
                value={liveCutting}
                onValueChange={setLiveCutting}
                trackColor={{ false: colors.line, true: colors.primary }}
                thumbColor={colors.white}
                ios_backgroundColor={colors.line}
                accessibilityLabel="Request live cutting"
              />
            </View>
          </Card>

          {item.description ? (
            <View style={styles.block}>
              <AppText variant="subheading" style={styles.blockTitle}>
                About this item
              </AppText>
              <AppText variant="body" color="inkMuted">
                {item.description}
              </AppText>
            </View>
          ) : null}
        </View>

        {recommended.length ? (
          <View style={styles.recommended}>
            <SectionHeader title="More like this" />
            <FlatList
              data={recommended}
              horizontal
              keyExtractor={p => String(p.id)}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.recList}
              renderItem={({ item: p }) => (
                <ItemCards item={p} related={related} width={172} />
              )}
            />
          </View>
        ) : null}
      </ScrollView>

      <StickyFooter style={styles.footer}>
        <View>
          <AppText variant="caption" color="inkMuted">
            Subtotal for {count} {unit}
          </AppText>
          <AppText variant="heading" color="primary">
            {formatPKR(subTotal)}
          </AppText>
        </View>
        <Button
          title={outOfStock ? 'Out of stock' : 'Add to cart'}
          icon="cart-outline"
          onPress={add}
          loading={adding}
          disabled={outOfStock}
          fullWidth={false}
          style={styles.addButton}
        />
      </StickyFooter>
    </Screen>
  );
};

export default ItemDetailScreen;

const styles = StyleSheet.create({
  flex: { flex: 1 },
  scroll: { paddingBottom: spacing.xxxl },
  hero: { aspectRatio: 1.15, backgroundColor: colors.primarySoft },
  heroImage: { width: '100%', height: '100%' },
  heroBar: {
    position: 'absolute',
    left: spacing.lg,
    right: spacing.lg,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  sheet: {
    marginTop: -radius.lg,
    borderTopLeftRadius: radius.lg,
    borderTopRightRadius: radius.lg,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
  },
  titleRow: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.md },
  urdu: { marginTop: 2 },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    flexWrap: 'wrap',
    marginTop: spacing.md,
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginLeft: spacing.md,
  },
  block: { marginTop: spacing.xl },
  blockTitle: { marginBottom: spacing.sm },
  optionRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  rule: { height: StyleSheet.hairlineWidth, backgroundColor: colors.line, marginVertical: spacing.lg },
  recommended: { marginTop: spacing.xxxl },
  recList: { paddingHorizontal: spacing.lg, gap: spacing.md },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.lg,
  },
  addButton: { flex: 1, maxWidth: 220 },
});
