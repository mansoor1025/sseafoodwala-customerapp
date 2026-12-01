import React from 'react';
import { StyleSheet, View } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import AppText from './ui/AppText';
import { colors, spacing } from '../theme';

// One step in the order timeline. Done steps are filled blue, the current
// step is outlined in orange, later steps are grey.
const TrackOrderSteps = ({ item, isLast, isCurrent }) => (
  <View style={styles.row}>
    <View style={styles.rail}>
      <View
        style={[
          styles.dot,
          item.done && styles.dotDone,
          isCurrent && styles.dotCurrent,
        ]}>
        {item.done ? <Ionicons name="checkmark" size={14} color={colors.white} /> : null}
      </View>
      {!isLast ? <View style={[styles.line, item.done && styles.lineDone]} /> : null}
    </View>
    <View style={styles.text}>
      <View style={styles.titleRow}>
        <AppText variant="bodyStrong" color={item.done || isCurrent ? 'ink' : 'inkMuted'}>
          {item.title}
        </AppText>
        {item.time ? (
          <AppText variant="small" color="inkMuted">
            {item.time}
          </AppText>
        ) : null}
      </View>
      <AppText variant="caption" color="inkMuted">
        {item.description}
      </AppText>
    </View>
  </View>
);

export default TrackOrderSteps;

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: spacing.md },
  rail: { alignItems: 'center', width: 24 },
  dot: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.line,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dotDone: { backgroundColor: colors.primary, borderColor: colors.primary },
  dotCurrent: { borderColor: colors.accent },
  line: { flex: 1, width: 2, minHeight: 28, backgroundColor: colors.line, marginVertical: 2 },
  lineDone: { backgroundColor: colors.primary },
  text: { flex: 1, paddingBottom: spacing.xl },
  titleRow: { flexDirection: 'row', justifyContent: 'space-between', gap: spacing.sm },
});
