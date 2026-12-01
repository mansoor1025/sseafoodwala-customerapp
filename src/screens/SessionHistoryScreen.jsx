import React from 'react';
import { FlatList, StyleSheet } from 'react-native';
import Screen from '../components/ui/Screen';
import AppHeader from '../components/ui/AppHeader';
import { EmptyState } from '../components/ui/States';
import SessionHistoryCards from '../components/SessionHistoryCards';
import { sampleSessions } from '../data/sampleData';
import { spacing } from '../theme';

// No sessions endpoint yet; development builds show a sample.
const SessionHistoryScreen = () => (
  <Screen>
    <AppHeader title="Live cutting sessions" />
    <FlatList
      data={sampleSessions}
      keyExtractor={item => String(item.id)}
      renderItem={({ item }) => <SessionHistoryCards item={item} />}
      contentContainerStyle={styles.list}
      ListEmptyComponent={
        <EmptyState
          icon="videocam-outline"
          title="No sessions yet"
          message="Turn on live cutting when you add an item to watch it being cut."
        />
      }
    />
  </Screen>
);

export default SessionHistoryScreen;

const styles = StyleSheet.create({
  list: { padding: spacing.lg, flexGrow: 1 },
});
