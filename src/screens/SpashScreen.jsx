import React, { useEffect } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Screen from '../components/ui/Screen';
import { configureGoogleSignIn } from '../services/googleSignIn';
import { colors } from '../theme';

// Unchanged behaviour: configure Google Sign-In, then show the intro after 3s.
const SpashScreen = () => {
  const navigation = useNavigation();

  useEffect(() => {
    configureGoogleSignIn();
    const timer = setTimeout(() => {
      navigation.navigate('OfferIntroScreen');
    }, 3000);
    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <Screen background={colors.white} statusBar="dark-content">
      <View style={styles.center}>
        <Image
          source={require('../assets/images/logo.png')}
          style={styles.logo}
          accessibilityLabel="SeafoodWala"
        />
        <Image
          source={require('../assets/images/seafoodTextImage.png')}
          style={styles.wordmark}
          resizeMode="contain"
        />
      </View>
    </Screen>
  );
};

export default SpashScreen;

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  logo: { width: 124, height: 124, resizeMode: 'contain' },
  wordmark: { width: 171, height: 40, marginTop: 12 },
});
