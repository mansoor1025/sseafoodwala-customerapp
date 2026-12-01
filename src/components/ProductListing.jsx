import React from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import ItemCards from './ItemCards';
import { SectionHeader } from './ui/Layout';
import { spacing } from '../theme';

const CARD_WIDTH = 172;

// One home section from section/getSections: { name, title, products[] }.
const ProductListing = ({ item }) => {
  const navigation = useNavigation();
  const products = item?.products || [];
  if (!products.length) return null;

  return (
    <View style={styles.container}>
      <SectionHeader
        title={item.name}
        subtitle={item.title}
        actionLabel={products.length > 2 ? 'See all' : undefined}
        onAction={() =>
          navigation.navigate('ProductList', {
            productDetails: products,
            headerTitle: item.name,
          })
        }
      />
      <FlatList
        data={products}
        horizontal
        keyExtractor={p => String(p.id)}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.list}
        renderItem={({ item: product }) => (
          <ItemCards item={product} related={products} width={CARD_WIDTH} />
        )}
      />
    </View>
  );
};

export default ProductListing;

const styles = StyleSheet.create({
  container: { marginTop: spacing.xxl },
  list: { paddingHorizontal: spacing.lg, paddingBottom: spacing.xs, gap: spacing.md },
});
