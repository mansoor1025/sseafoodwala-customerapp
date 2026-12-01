import React from 'react';
import { FlatList, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Screen from '../components/ui/Screen';
import AppHeader from '../components/ui/AppHeader';
import { EmptyState } from '../components/ui/States';
import TrackOrder from '../components/TrackOrder';
import { sampleOrders } from '../data/sampleData';
import { spacing } from '../theme';

// There is no orders endpoint yet. Development builds show sample orders so
// the layout can be reviewed; release builds show the empty state.
const PreviousOrderScreen = () => {
  const navigation = useNavigation();
  const orders = sampleOrders;

  return (
    <Screen>
      <AppHeader title="Your orders" />
      <FlatList
        data={orders}
        keyExtractor={item => String(item.id)}
        renderItem={({ item }) => <TrackOrder item={item} />}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <EmptyState
            image={require('../assets/images/EmptyItems.png')}
            title="No orders yet"
            message="When you place an order, you can track it here."
            actionLabel="Start shopping"
            onAction={() => navigation.navigate('HomeTab')}
          />
        }
      />
    </Screen>
  );
};

export default PreviousOrderScreen;

const styles = StyleSheet.create({
  list: { padding: spacing.lg, flexGrow: 1 },
});
