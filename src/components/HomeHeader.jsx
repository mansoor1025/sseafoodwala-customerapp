import React from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import AppText from './ui/AppText';
import SearchBar from './ui/SearchBar';
import { colors, radius, spacing } from '../theme';
import { initialsOf } from '../utils/format';

// The "waterline": deep-blue block holding delivery city, account and search.
const HomeHeader = ({
  city,
  onCityPress,
  userName,
  onAccountPress,
  query,
  onQueryChange,
  onSearch,
}) => {
  const insets = useSafeAreaInsets();
  const initials = initialsOf(userName);

  return (
    <View style={[styles.container, { paddingTop: insets.top + spacing.md }]}>
      <View style={styles.topRow}>
        <View style={styles.logoWrap}>
          <Image
            source={require('../assets/images/logo.png')}
            style={styles.logo}
            accessibilityLabel="SeafoodWala"
          />
        </View>

        <Pressable
          onPress={onCityPress}
          style={styles.city}
          accessibilityRole="button"
          accessibilityLabel={`Delivering to ${city || 'your city'}. Change city`}>
          <AppText variant="small" color="rgba(255,255,255,0.72)">
            Delivering to
          </AppText>
          <View style={styles.cityRow}>
            <AppText variant="subheading" color="white" numberOfLines={1} style={styles.cityName}>
              {city || 'Choose city'}
            </AppText>
            <Ionicons name="chevron-down" size={16} color={colors.white} />
          </View>
        </Pressable>

        <Pressable
          onPress={onAccountPress}
          style={styles.account}
          accessibilityRole="button"
          accessibilityLabel="Your account">
          {initials ? (
            <AppText variant="label" color="primary">
              {initials}
            </AppText>
          ) : (
            <Ionicons name="person" size={20} color={colors.primary} />
          )}
        </Pressable>
      </View>

      <SearchBar
        tone="onBrand"
        value={query}
        onChangeText={onQueryChange}
        onSubmit={onSearch}
        style={styles.search}
      />
    </View>
  );
};

export default HomeHeader;

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
    borderBottomLeftRadius: radius.lg + 4,
    borderBottomRightRadius: radius.lg + 4,
  },
  topRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  logoWrap: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  logo: { width: 38, height: 38, resizeMode: 'contain' },
  city: { flex: 1, minHeight: 44, justifyContent: 'center' },
  cityRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  cityName: { flexShrink: 1 },
  account: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  search: { marginTop: spacing.lg },
});
