import React, { useEffect, useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Screen from '../components/ui/Screen';
import AppText from '../components/ui/AppText';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import { OptionRow, StickyFooter } from '../components/ui/Layout';
import { ErrorState, Skeleton } from '../components/ui/States';
import { adminApi } from '../services/adminApiService';
import { colors, radius, spacing } from '../theme';

// Same endpoint and navigation as before. The city is now always stored as
// its plain name on both platforms.
const SelectCityScreen = () => {
  const navigation = useNavigation();
  const [cities, setCities] = useState([]);
  const [selectedCity, setSelectedCity] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const fetchCities = async () => {
    setLoading(true);
    setError(false);
    try {
      const response = await adminApi.get('/cities/getCities');
      setCities(
        (response?.data?.data || []).map(item => ({
          value: item.name,
          cod: !!item.cod,
        })),
      );
    } catch (e) {
      console.error('Error fetching cities:', e);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCities();
  }, []);

  const header = (
    <View style={styles.header}>
      <View style={styles.icon}>
        <Ionicons name="location" size={26} color={colors.primary} />
      </View>
      <AppText variant="display" style={styles.title}>
        Where should we deliver?
      </AppText>
      <AppText variant="body" color="inkMuted" style={styles.subtitle}>
        Choose your city to see what's fresh from the Arabian Sea today.
      </AppText>
    </View>
  );

  return (
    <Screen background={colors.surface}>
      {error ? (
        <View style={[styles.list, styles.flex]}>
          {header}
          <ErrorState title="Couldn't load cities" onRetry={fetchCities} />
        </View>
      ) : (
        <FlatList
          data={loading ? [] : cities}
          keyExtractor={item => item.value}
          ListHeaderComponent={header}
          contentContainerStyle={styles.list}
          ListEmptyComponent={
            loading ? (
              <View style={styles.skeletons}>
                {[0, 1, 2, 3].map(i => (
                  <Skeleton key={i} height={64} rounded={radius.md} />
                ))}
              </View>
            ) : (
              <AppText variant="body" color="inkMuted">
                We're not delivering anywhere yet. Please check back soon.
              </AppText>
            )
          }
          renderItem={({ item }) => (
            <OptionRow
              selected={selectedCity === item.value}
              onPress={() => setSelectedCity(item.value)}
              title={item.value}
              right={item.cod ? <Badge label="Cash on delivery" tone="success" /> : null}
            />
          )}
        />
      )}
      <StickyFooter>
        <Button
          title="Continue"
          iconRight="arrow-forward"
          disabled={!selectedCity}
          onPress={() => navigation.navigate('BottomTab', { city: selectedCity })}
        />
      </StickyFooter>
    </Screen>
  );
};

export default SelectCityScreen;

const styles = StyleSheet.create({
  flex: { flex: 1 },
  list: { padding: spacing.lg },
  header: { paddingTop: spacing.xxl, paddingBottom: spacing.xl },
  icon: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { marginTop: spacing.lg },
  subtitle: { marginTop: spacing.sm },
  skeletons: { gap: spacing.md },
});
