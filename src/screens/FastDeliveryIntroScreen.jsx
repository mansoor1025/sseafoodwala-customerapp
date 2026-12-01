import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import IntroSlide from '../components/IntroSlide';
import Button from '../components/ui/Button';
import { spacing } from '../theme';

const FastDeliveryIntroScreen = () => {
  const navigation = useNavigation();
  return (
    <IntroSlide
      screen="FastDelivery"
      image={require('../assets/images/fastDelivery.jpg')}
      eyebrow="Fast, reliable delivery"
      title="Fresh seafood, delivered nationwide"
      body="In the city or beyond it, we deliver fresh seafood right to your door."
      footer={
        <View style={styles.footer}>
          <Button
            title="Get started"
            iconRight="arrow-forward"
            onPress={() => navigation.navigate('SelectCity')}
          />
        </View>
      }
    />
  );
};

export default FastDeliveryIntroScreen;

const styles = StyleSheet.create({
  footer: { paddingHorizontal: spacing.xl, paddingBottom: spacing.huge },
});
