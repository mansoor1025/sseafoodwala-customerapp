import React, { useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Toast from 'react-native-toast-message';
import AppText from './ui/AppText';
import { SectionHeader } from './ui/Layout';
import { getFetchData, imageUrlWrapper } from '../services/helper/helper';
import { colors, radius, spacing } from '../theme';
import { cleanUrdu } from '../utils/format';

const TILE = 92;

// Category row. Same request as before (category/productListingViaCategory),
// now with a loading indicator on the tapped tile and an error message.
const CategoriesListing = ({ categoriesList }) => {
  const navigation = useNavigation();
  const [loadingId, setLoadingId] = useState(null);

  const openCategory = async (id, catName) => {
    if (loadingId) return;
    setLoadingId(id);
    const productData = await getFetchData(
      `/category/productListingViaCategory?id=${id}`,
      false,
      true,
    );
    setLoadingId(null);
    if (!productData) {
      Toast.show({
        type: 'error',
        text1: `Couldn't open ${catName}`,
        text2: 'Please try again.',
      });
      return;
    }
    navigation.navigate('ProductList', {
      productDetails: productData,
      headerTitle: catName,
    });
  };

  if (!categoriesList?.length) return null;

  return (
    <View style={styles.container}>
      <SectionHeader title="Shop by category" />
      <FlatList
        data={categoriesList}
        horizontal
        keyExtractor={item => String(item.id)}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => openCategory(item.id, item.catName)}
            accessibilityRole="button"
            accessibilityLabel={`Category ${item.catName}`}
            style={({ pressed }) => [styles.tile, pressed && styles.pressed]}>
            <View style={styles.imageWrap}>
              <Image
                source={{ uri: imageUrlWrapper(item.catImage) }}
                style={styles.image}
                resizeMode="cover"
              />
              {loadingId === item.id ? (
                <View style={styles.loading}>
                  <ActivityIndicator color={colors.white} />
                </View>
              ) : null}
            </View>
            <AppText variant="label" align="center" numberOfLines={1} style={styles.name}>
              {item.catName}
            </AppText>
            {item.catUrduName ? (
              <AppText variant="small" color="inkMuted" align="center" numberOfLines={1}>
                {cleanUrdu(item.catUrduName)}
              </AppText>
            ) : null}
          </Pressable>
        )}
      />
    </View>
  );
};

export default CategoriesListing;

const styles = StyleSheet.create({
  container: { marginTop: spacing.xxl },
  list: { paddingHorizontal: spacing.lg, gap: spacing.md },
  tile: { width: TILE },
  pressed: { opacity: 0.8 },
  imageWrap: {
    width: TILE,
    height: TILE,
    borderRadius: radius.lg,
    overflow: 'hidden',
    backgroundColor: colors.primarySoft,
  },
  image: { width: '100%', height: '100%' },
  loading: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(7,66,122,0.55)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: { marginTop: spacing.sm },
});
