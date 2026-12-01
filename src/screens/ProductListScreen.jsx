import React, { useMemo, useState } from 'react';
import { FlatList, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import ItemCards from '../components/ItemCards';
import Screen from '../components/ui/Screen';
import AppHeader from '../components/ui/AppHeader';
import AppText from '../components/ui/AppText';
import SearchBar from '../components/ui/SearchBar';
import { EmptyState } from '../components/ui/States';
import { colors, radius, spacing } from '../theme';

// Keeps a lone last card at half width in the two-column grid.
const SPACER = '__grid_spacer__';

const SORTS = [
  { key: 'default', label: 'Recommended' },
  { key: 'priceAsc', label: 'Price: low to high' },
  { key: 'priceDesc', label: 'Price: high to low' },
  { key: 'name', label: 'Name A–Z' },
];

const sortProducts = (list, key) => {
  const copy = [...list];
  switch (key) {
    case 'priceAsc':
      return copy.sort((a, b) => Number(a.price) - Number(b.price));
    case 'priceDesc':
      return copy.sort((a, b) => Number(b.price) - Number(a.price));
    case 'name':
      return copy.sort((a, b) => String(a.name).localeCompare(String(b.name)));
    default:
      return copy;
  }
};

// Params (unchanged): productDetails[], headerTitle. Optional: searchQuery.
const ProductListScreen = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const { productDetails, headerTitle, searchQuery } = route.params || {};
  const products = useMemo(() => productDetails || [], [productDetails]);
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('default');

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = q
      ? products.filter(p =>
          [p.name, p.urduName]
            .filter(Boolean)
            .some(f => String(f).toLowerCase().includes(q)),
        )
      : products;
    return sortProducts(filtered, sort);
  }, [products, query, sort]);

  const listHeader = (
    <View>
      {products.length > 4 ? (
        <SearchBar
          value={query}
          onChangeText={setQuery}
          placeholder={`Search in ${headerTitle || 'this list'}`}
          style={styles.search}
        />
      ) : null}
      {products.length > 1 ? (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chips}>
          {SORTS.map(option => {
            const active = option.key === sort;
            return (
              <Pressable
                key={option.key}
                onPress={() => setSort(option.key)}
                accessibilityRole="button"
                accessibilityState={{ selected: active }}
                style={[styles.chip, active && styles.chipActive]}>
                <AppText variant="label" color={active ? 'white' : 'ink'}>
                  {option.label}
                </AppText>
              </Pressable>
            );
          })}
        </ScrollView>
      ) : null}
      <AppText variant="caption" color="inkMuted" style={styles.count}>
        {visible.length} {visible.length === 1 ? 'item' : 'items'}
      </AppText>
    </View>
  );

  return (
    <Screen background={colors.surface}>
      <AppHeader title={headerTitle || 'Products'} />
      <FlatList
        data={visible.length % 2 ? [...visible, { id: SPACER }] : visible}
        keyExtractor={item => String(item.id)}
        numColumns={2}
        columnWrapperStyle={styles.column}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        ListHeaderComponent={listHeader}
        renderItem={({ item }) =>
          item.id === SPACER ? (
            <View style={styles.spacer} />
          ) : (
            <ItemCards item={item} related={products} />
          )
        }
        ListEmptyComponent={
          <EmptyState
            icon="search"
            title={
              query || searchQuery
                ? `No matches for “${query || searchQuery}”`
                : 'Nothing in this category yet'
            }
            message={
              query || searchQuery
                ? 'Try a different name, or browse the categories on Home.'
                : 'Fresh stock arrives daily. Check back soon.'
            }
            actionLabel={query ? 'Clear search' : 'Back to Home'}
            onAction={() => (query ? setQuery('') : navigation.goBack())}
          />
        }
      />
    </Screen>
  );
};

export default ProductListScreen;

const styles = StyleSheet.create({
  list: { padding: spacing.lg, paddingBottom: spacing.huge },
  column: { gap: spacing.md, marginBottom: spacing.md },
  search: { marginBottom: spacing.md },
  chips: { gap: spacing.sm, paddingBottom: spacing.md },
  chip: {
    height: 36,
    paddingHorizontal: spacing.md,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.white,
    justifyContent: 'center',
  },
  chipActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  count: { marginBottom: spacing.md },
  spacer: { flex: 1 },
});
