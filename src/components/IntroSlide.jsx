import React from 'react';
import { ImageBackground, StyleSheet, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Screen from './ui/Screen';
import AppText from './ui/AppText';
import SectionSliders from './SectionSliders';
import { colors, spacing } from '../theme';

// Shared layout for the three onboarding screens: full-bleed photo, a deep
// blue gradient for legibility, copy at the bottom, pager controls below.
const IntroSlide = ({ image, eyebrow, title, body, screen, footer, children }) => {
  const insets = useSafeAreaInsets();
  return (
    <Screen edges={[]} background={colors.primaryDark} statusBar="light-content">
      <ImageBackground source={image} style={styles.bg} resizeMode="cover">
        <LinearGradient
          colors={['rgba(5,50,93,0.55)', 'rgba(5,50,93,0)', 'rgba(5,50,93,0.96)']}
          locations={[0, 0.3, 0.72]}
          style={StyleSheet.absoluteFill}
        />
        <View style={[styles.top, { paddingTop: insets.top + spacing.lg }]}>
          <AppText variant="label" color="rgba(255,255,255,0.85)">
            {eyebrow}
          </AppText>
        </View>
        {children}
        <View style={styles.copy}>
          <AppText variant="display" color="white" style={styles.title}>
            {title}
          </AppText>
          <AppText variant="body" color="rgba(255,255,255,0.86)" style={styles.body}>
            {body}
          </AppText>
        </View>
        {footer || <SectionSliders currentScreen={screen} />}
      </ImageBackground>
    </Screen>
  );
};

export default IntroSlide;

const styles = StyleSheet.create({
  bg: { flex: 1 },
  top: { paddingHorizontal: spacing.xl },
  copy: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.xxl,
  },
  title: { fontSize: 32, lineHeight: 38 },
  body: { marginTop: spacing.md, fontSize: 17, lineHeight: 25, maxWidth: 340 },
});
