import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import IntroSlide from '../components/IntroSlide';

const OfferIntroScreen = () => (
  <IntroSlide
    screen="OfferIntroScreen"
    image={require('../assets/images/waterbackground.png')}
    eyebrow="What we offer"
    title="Fresh, live and ready-to-cook seafood"
    body="From the day's catch to ready-to-fry specials, we bring the Arabian Sea to your door.">
    <View style={styles.fishWrap}>
      <Image
        source={require('../assets/images/fish.png')}
        style={styles.fish}
        resizeMode="contain"
        accessibilityIgnoresInvertColors
      />
    </View>
  </IntroSlide>
);

export default OfferIntroScreen;

const styles = StyleSheet.create({
  fishWrap: { alignItems: 'center', marginTop: 48 },
  fish: { width: 320, height: 160, transform: [{ rotate: '-18deg' }] },
});
