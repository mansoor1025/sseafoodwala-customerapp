import React, { useRef } from 'react';
import { StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AppText from './AppText';
import IconButton from './IconButton';
import { colors, layout, spacing } from '../../theme';

// Standard screen header: back button, centred title, optional right action.
// `showBack` defaults to "only when there is somewhere to go back to", so tab
// root screens don't show a dead back arrow.
const AppHeader = ({ title, right, showBack, onBack, transparent = false }) => {
  const navigation = useNavigation();
  const busy = useRef(false);
  const canGoBack = showBack ?? navigation.canGoBack();

  const goBack = () => {
    if (busy.current) return;
    busy.current = true;
    if (onBack) onBack();
    else if (navigation.canGoBack()) navigation.goBack();
    setTimeout(() => {
      busy.current = false;
    }, 500);
  };

  return (
    <View style={[styles.container, transparent ? styles.transparent : styles.solid]}>
      <View style={styles.side}>
        {canGoBack ? (
          <IconButton icon="chevron-back" accessibilityLabel="Go back" onPress={goBack} />
        ) : null}
      </View>
      <AppText variant="heading" numberOfLines={1} style={styles.title}>
        {title}
      </AppText>
      <View style={[styles.side, styles.right]}>{right}</View>
    </View>
  );
};

export default AppHeader;

const styles = StyleSheet.create({
  container: {
    height: layout.headerHeight,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.xs,
  },
  solid: {
    backgroundColor: colors.white,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.line,
  },
  transparent: { backgroundColor: 'transparent' },
  side: { width: 52, justifyContent: 'center' },
  right: { alignItems: 'flex-end', paddingRight: spacing.xs },
  title: { flex: 1, textAlign: 'center' },
});
