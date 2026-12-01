import React from 'react';
import { StatusBar, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '../../theme';

// Page wrapper: safe-area padding, status bar style and page background in one
// place, so screens stop repeating SafeAreaView + StatusBar + paddingTop.
const Screen = ({
  children,
  background = colors.surface,
  statusBar = 'dark-content',
  edges = ['top'],
  style,
}) => {
  const insets = useSafeAreaInsets();
  return (
    <View
      style={[
        styles.root,
        { backgroundColor: background },
        edges.includes('top') && { paddingTop: insets.top },
        edges.includes('bottom') && { paddingBottom: insets.bottom },
        style,
      ]}>
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle={statusBar}
      />
      {children}
    </View>
  );
};

export default Screen;

const styles = StyleSheet.create({
  root: { flex: 1 },
});
