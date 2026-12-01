import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { colors } from '../theme';

// Star rating. Read-only by default; pass `onChange` to make it selectable.
const RatingStars = ({ value = 0, onChange, size = 16 }) => (
  <View style={styles.row} accessibilityLabel={`${value} out of 5 stars`}>
    {[1, 2, 3, 4, 5].map(n => {
      const icon = (
        <Ionicons
          name={n <= value ? 'star' : 'star-outline'}
          size={size}
          color={n <= value ? colors.accent : colors.inkSubtle}
        />
      );
      return onChange ? (
        <Pressable
          key={n}
          onPress={() => onChange(n)}
          hitSlop={6}
          accessibilityRole="button"
          accessibilityLabel={`${n} star${n > 1 ? 's' : ''}`}
          style={styles.touch}>
          {icon}
        </Pressable>
      ) : (
        <View key={n} style={styles.star}>
          {icon}
        </View>
      );
    })}
  </View>
);

export default RatingStars;

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
  star: { marginRight: 2 },
  touch: { padding: 4 },
});
