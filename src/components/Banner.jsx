import React, { useState } from 'react';
import {
  Dimensions,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import AppText from './ui/AppText';
import { imageUrlWrapper } from '../services/helper/helper';
import { colors, radius, spacing } from '../theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_WIDTH = SCREEN_WIDTH - spacing.lg * 2;
const GAP = spacing.md;

// Promotional banners from banners/getBanners. Tapping opens the banner's
// products in ProductList (same params as before).
const Banner = ({ bannersList }) => {
  const navigation = useNavigation();
  const [index, setIndex] = useState(0);
  if (!bannersList?.length) return null;

  return (
    <View style={styles.container}>
      <FlatList
        data={bannersList}
        horizontal
        keyExtractor={(item, i) => String(item.id ?? i)}
        showsHorizontalScrollIndicator={false}
        snapToInterval={CARD_WIDTH + GAP}
        decelerationRate="fast"
        contentContainerStyle={styles.list}
        onMomentumScrollEnd={e =>
          setIndex(Math.round(e.nativeEvent.contentOffset.x / (CARD_WIDTH + GAP)))
        }
        renderItem={({ item }) => (
          <Pressable
            onPress={() =>
              navigation.navigate('ProductList', {
                productDetails: item.products,
                headerTitle: item.name,
              })
            }
            accessibilityRole="button"
            accessibilityLabel={`Offer: ${item.name}`}
            style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
            <Image
              source={{ uri: imageUrlWrapper(item.bannerImage) }}
              style={styles.image}
              resizeMode="cover"
            />
            <LinearGradient
              colors={['rgba(5,50,93,0)', 'rgba(5,50,93,0.85)']}
              locations={[0.35, 1]}
              style={StyleSheet.absoluteFill}
            />
            <View style={styles.caption}>
              <AppText variant="title" color="white" numberOfLines={1}>
                {item.name}
              </AppText>
              <AppText variant="label" color="accent">
                Shop the offer
              </AppText>
            </View>
          </Pressable>
        )}
      />
      {bannersList.length > 1 ? (
        <View style={styles.dots}>
          {bannersList.map((b, i) => (
            <View key={String(b.id ?? i)} style={[styles.dot, i === index && styles.dotActive]} />
          ))}
        </View>
      ) : null}
    </View>
  );
};

export default Banner;

const styles = StyleSheet.create({
  container: { marginTop: spacing.xl },
  list: { paddingHorizontal: spacing.lg, gap: GAP },
  card: {
    width: CARD_WIDTH,
    height: 164,
    borderRadius: radius.lg,
    overflow: 'hidden',
    backgroundColor: colors.primarySoft,
  },
  pressed: { opacity: 0.92 },
  image: { width: '100%', height: '100%' },
  caption: { position: 'absolute', left: spacing.lg, right: spacing.lg, bottom: spacing.lg },
  dots: { flexDirection: 'row', justifyContent: 'center', gap: 6, marginTop: spacing.md },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: colors.line },
  dotActive: { width: 18, backgroundColor: colors.primary },
});
