import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import AppText from './ui/AppText';
import { colors, radius, spacing } from '../theme';

const SCREENS = ['OfferIntroScreen', 'LiveCutting', 'FastDelivery'];

// Intro pager controls: progress, Skip and Next. Same screen order as before.
const SectionSliders = ({ currentScreen }) => {
  const navigation = useNavigation();
  const index = SCREENS.indexOf(currentScreen);
  const next = SCREENS[index + 1];

  return (
    <View style={styles.container}>
      <Pressable
        onPress={() => navigation.navigate('SelectCity')}
        accessibilityRole="button"
        hitSlop={12}
        style={styles.skip}>
        <AppText variant="label" color="rgba(255,255,255,0.8)">
          Skip
        </AppText>
      </Pressable>

      <View style={styles.dots} accessibilityLabel={`Page ${index + 1} of ${SCREENS.length}`}>
        {SCREENS.map(screen => (
          <View key={screen} style={[styles.dot, screen === currentScreen && styles.dotActive]} />
        ))}
      </View>

      <Pressable
        onPress={() => navigation.navigate(next || 'SelectCity')}
        accessibilityRole="button"
        accessibilityLabel="Next"
        style={({ pressed }) => [styles.next, pressed && styles.nextPressed]}>
        <Ionicons name="arrow-forward" size={22} color={colors.white} />
      </Pressable>
    </View>
  );
};

export default SectionSliders;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.xxxl,
  },
  skip: { minWidth: 56, minHeight: 44, justifyContent: 'center' },
  dots: { flexDirection: 'row', gap: 6 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: 'rgba(255,255,255,0.35)' },
  dotActive: { width: 24, backgroundColor: colors.accent },
  next: {
    width: 56,
    height: 56,
    borderRadius: radius.pill,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextPressed: { backgroundColor: colors.accentPressed },
});
