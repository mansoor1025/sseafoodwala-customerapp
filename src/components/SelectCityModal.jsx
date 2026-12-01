import React from 'react';
import {
  ActivityIndicator,
  FlatList,
  Modal,
  Pressable,
  StyleSheet,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import AppText from './ui/AppText';
import Badge from './ui/Badge';
import { colors, radius, spacing } from '../theme';

// Bottom sheet for choosing the delivery city.
// `cities` items: { label, value, cod } from cities/getCities.
const SelectCityModal = ({
  isModalVisible,
  setModalVisible,
  setSelectedCity,
  selectedCity,
  cities,
  loading,
}) => {
  const insets = useSafeAreaInsets();
  const close = () => setModalVisible(false);

  return (
    <Modal
      visible={isModalVisible}
      transparent
      animationType="slide"
      onRequestClose={close}>
      <Pressable style={styles.scrim} onPress={close} accessibilityLabel="Close" />
      <View style={[styles.sheet, { paddingBottom: insets.bottom + spacing.lg }]}>
        <View style={styles.handle} />
        <AppText variant="heading" style={styles.title}>
          Where should we deliver?
        </AppText>
        {loading ? (
          <ActivityIndicator color={colors.primary} style={styles.loader} />
        ) : (
          <FlatList
            data={cities || []}
            keyExtractor={item => String(item.value)}
            ListEmptyComponent={
              <AppText variant="body" color="inkMuted" style={styles.empty}>
                No delivery cities are available right now.
              </AppText>
            }
            renderItem={({ item }) => {
              const selected = item.value === selectedCity;
              return (
                <Pressable
                  onPress={() => {
                    setSelectedCity(item.value);
                    close();
                  }}
                  accessibilityRole="radio"
                  accessibilityState={{ selected }}
                  style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}>
                  <Ionicons
                    name="location-outline"
                    size={20}
                    color={selected ? colors.primary : colors.inkMuted}
                  />
                  <AppText
                    variant={selected ? 'bodyStrong' : 'body'}
                    color={selected ? 'primary' : 'ink'}
                    style={styles.rowText}>
                    {item.value}
                  </AppText>
                  {item.cod ? <Badge label="Cash on delivery" tone="success" /> : null}
                  {selected ? (
                    <Ionicons name="checkmark" size={20} color={colors.primary} />
                  ) : null}
                </Pressable>
              );
            }}
          />
        )}
      </View>
    </Modal>
  );
};

export default SelectCityModal;

const styles = StyleSheet.create({
  scrim: { flex: 1, backgroundColor: colors.scrim },
  sheet: {
    maxHeight: '70%',
    backgroundColor: colors.white,
    borderTopLeftRadius: radius.lg,
    borderTopRightRadius: radius.lg,
    paddingHorizontal: spacing.lg,
  },
  handle: {
    alignSelf: 'center',
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.line,
    marginTop: spacing.sm,
  },
  title: { marginTop: spacing.lg, marginBottom: spacing.sm },
  loader: { marginVertical: spacing.xxxl },
  empty: { paddingVertical: spacing.xl },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    minHeight: 52,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.line,
  },
  rowPressed: { backgroundColor: colors.surface },
  rowText: { flex: 1 },
});
