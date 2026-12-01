import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import AppText from './ui/AppText';
import { colors, radius, spacing } from '../theme';

// Multi-select chips. `selected` is an array of tag strings.
const FeedBackTags = ({ tagList, selected = [], onToggle }) => (
  <View style={styles.wrap}>
    {tagList?.map(tag => {
      const active = selected.includes(tag);
      return (
        <Pressable
          key={tag}
          onPress={() => onToggle?.(tag)}
          accessibilityRole="checkbox"
          accessibilityState={{ checked: active }}
          style={[styles.chip, active && styles.chipActive]}>
          {active ? <Ionicons name="checkmark" size={14} color={colors.white} /> : null}
          <AppText variant="label" color={active ? 'white' : 'ink'}>
            {tag}
          </AppText>
        </Pressable>
      );
    })}
  </View>
);

export default FeedBackTags;

const styles = StyleSheet.create({
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    minHeight: 40,
    paddingHorizontal: spacing.md,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.white,
  },
  chipActive: { backgroundColor: colors.primary, borderColor: colors.primary },
});
