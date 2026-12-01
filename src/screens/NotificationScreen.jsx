import React from 'react';
import { FlatList, StyleSheet } from 'react-native';
import Screen from '../components/ui/Screen';
import AppHeader from '../components/ui/AppHeader';
import AppText from '../components/ui/AppText';
import { EmptyState } from '../components/ui/States';
import NotificationItem from '../components/NotificationItem';
import { sampleNotifications } from '../data/sampleData';
import { spacing } from '../theme';

// No notifications endpoint yet; development builds show samples.
const NotificationScreen = () => {
  const notifications = sampleNotifications;
  return (
    <Screen>
      <AppHeader title="Alerts" />
      <FlatList
        data={notifications}
        keyExtractor={item => String(item.id)}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          notifications.length ? (
            <AppText variant="label" color="inkMuted" style={styles.group}>
              Today
            </AppText>
          ) : null
        }
        renderItem={({ item, index }) => (
          <NotificationItem item={item} isLast={index === notifications.length - 1} />
        )}
        ListEmptyComponent={
          <EmptyState
            icon="notifications-outline"
            title="You're all caught up"
            message="Order updates and offers will appear here."
          />
        }
      />
    </Screen>
  );
};

export default NotificationScreen;

const styles = StyleSheet.create({
  list: { paddingBottom: spacing.xxxl, flexGrow: 1 },
  group: { paddingHorizontal: spacing.lg, paddingTop: spacing.lg, paddingBottom: spacing.sm },
});
