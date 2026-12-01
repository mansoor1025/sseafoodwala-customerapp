import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { RefreshControl, ScrollView, StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import HomeHeader from '../components/HomeHeader';
import Banner from '../components/Banner';
import EarnRewards from '../components/EarnRewards';
import CategoriesListing from '../components/CategoriesListing';
import ProductListing from '../components/ProductListing';
import SelectCityModal from '../components/SelectCityModal';
import Screen from '../components/ui/Screen';
import { ErrorState, Skeleton } from '../components/ui/States';
import { useRemoteData } from '../hooks/useRemoteData';
import { adminApi } from '../services/adminApiService';
import { useAuthStore } from '../store/useAuthStore';
import { colors, radius, spacing } from '../theme';
import { parseUser } from '../utils/format';

// Strip the "(COD)" suffix older builds stored on iOS.
const normaliseCity = value =>
  value ? String(value).replace(/\s*\((NON )?COD\)\s*$/i, '') : value;

const HomeSkeleton = () => (
  <View style={styles.skeleton}>
    <Skeleton height={164} rounded={radius.lg} />
    <View style={styles.skeletonRow}>
      {[0, 1, 2, 3].map(i => (
        <Skeleton key={i} width={92} height={92} rounded={radius.lg} />
      ))}
    </View>
    <Skeleton width={160} height={20} style={styles.skeletonTitle} />
    <View style={styles.skeletonRow}>
      {[0, 1].map(i => (
        <Skeleton key={i} width={172} height={250} rounded={radius.md} />
      ))}
    </View>
  </View>
);

const HomeScreen = ({ route }) => {
  const navigation = useNavigation();
  const user = parseUser(useAuthStore(s => s.user));

  const categories = useRemoteData('seaFoodCategory/getSeaFoodCategory');
  const banners = useRemoteData('banners/getBanners');
  const sections = useRemoteData('section/getSections');

  const [city, setCity] = useState(normaliseCity(route?.params?.city));
  const [cities, setCities] = useState([]);
  const [citiesLoading, setCitiesLoading] = useState(false);
  const [cityModal, setCityModal] = useState(false);
  const [query, setQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    let active = true;
    setCitiesLoading(true);
    adminApi
      .get('/cities/getCities')
      .then(response => {
        if (!active) return;
        setCities(
          (response?.data?.data || []).map(c => ({
            label: c.name,
            value: c.name,
            cod: !!c.cod,
          })),
        );
      })
      .catch(error => console.log('Error fetching cities', error?.message))
      .finally(() => active && setCitiesLoading(false));
    return () => {
      active = false;
    };
  }, []);

  const allProducts = useMemo(() => {
    const seen = new Set();
    const list = [];
    (sections.data || []).forEach(section =>
      (section.products || []).forEach(p => {
        if (!seen.has(p.id)) {
          seen.add(p.id);
          list.push(p);
        }
      }),
    );
    return list;
  }, [sections.data]);

  // Searches the products already loaded on Home (no extra API call).
  const runSearch = () => {
    const q = query.trim().toLowerCase();
    if (!q) return;
    const results = allProducts.filter(p =>
      [p.name, p.urduName, p.description]
        .filter(Boolean)
        .some(field => String(field).toLowerCase().includes(q)),
    );
    navigation.navigate('ProductList', {
      productDetails: results,
      headerTitle: `Results for “${query.trim()}”`,
      searchQuery: query.trim(),
    });
  };

  const refresh = useCallback(async () => {
    setRefreshing(true);
    await Promise.all([categories.reload(), banners.reload(), sections.reload()]);
    setRefreshing(false);
  }, [categories, banners, sections]);

  const initialLoading =
    !refreshing &&
    sections.loading &&
    !sections.data?.length &&
    !categories.data?.length;
  const allFailed = categories.error && banners.error && sections.error;

  return (
    <Screen edges={[]} statusBar="light-content">
      <HomeHeader
        city={city}
        onCityPress={() => setCityModal(true)}
        userName={user?.name || user?.fullName}
        onAccountPress={() => navigation.navigate('UserSetting')}
        query={query}
        onQueryChange={setQuery}
        onSearch={runSearch}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={refresh}
            tintColor={colors.primary}
            colors={[colors.primary]}
          />
        }>
        {allFailed ? (
          <ErrorState
            title="Couldn't load today's catch"
            onRetry={refresh}
          />
        ) : initialLoading ? (
          <HomeSkeleton />
        ) : (
          <>
            {/* <Banner bannersList={banners.data} /> */}
            <CategoriesListing categoriesList={categories.data} />
            {(sections.data || []).map((section, i) => (
              <React.Fragment key={section.id ?? section.name ?? i}>
                <ProductListing item={section} />
                {i === 0 ? <EarnRewards /> : null}
              </React.Fragment>
            ))}
            {!sections.data?.length ? <EarnRewards /> : null}
          </>
        )}
      </ScrollView>

      <SelectCityModal
        isModalVisible={cityModal}
        setModalVisible={setCityModal}
        setSelectedCity={setCity}
        selectedCity={city}
        cities={cities}
        loading={citiesLoading}
      />
    </Screen>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  content: { paddingBottom: spacing.xxxl },
  skeleton: { padding: spacing.lg, paddingTop: spacing.xl },
  skeletonRow: { flexDirection: 'row', gap: spacing.md, marginTop: spacing.xl },
  skeletonTitle: { marginTop: spacing.xxl },
});
