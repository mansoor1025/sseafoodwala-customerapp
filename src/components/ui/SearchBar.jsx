import React from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { colors, fonts, radius, spacing } from '../../theme';

const SearchBar = ({
  value,
  onChangeText,
  onSubmit,
  placeholder = 'Search fish, prawns, crabs…',
  tone = 'light', // 'light' on white pages, 'onBrand' inside the blue home header
  style,
  autoFocus,
}) => (
  <View style={[styles.container, tone === 'onBrand' && styles.onBrand, style]}>
    <Ionicons name="search" size={20} color={colors.inkMuted} />
    <TextInput
      value={value}
      onChangeText={onChangeText}
      onSubmitEditing={onSubmit}
      placeholder={placeholder}
      placeholderTextColor={colors.inkSubtle}
      returnKeyType="search"
      autoCorrect={false}
      autoFocus={autoFocus}
      style={styles.input}
      accessibilityLabel="Search products"
    />
    {value ? (
      <Pressable
        onPress={() => onChangeText?.('')}
        accessibilityRole="button"
        accessibilityLabel="Clear search"
        hitSlop={12}>
        <Ionicons name="close-circle" size={18} color={colors.inkSubtle} />
      </Pressable>
    ) : null}
  </View>
);

export default SearchBar;

const styles = StyleSheet.create({
  container: {
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.line,
  },
  onBrand: { borderColor: 'transparent' },
  input: {
    flex: 1,
    height: '100%',
    fontFamily: fonts.medium,
    fontSize: 15,
    color: colors.ink,
    paddingVertical: 0,
  },
});
