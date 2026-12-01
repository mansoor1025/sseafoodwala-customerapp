import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import AppText from './ui/AppText';
import Button from './ui/Button';
import { spacing } from '../theme';

// liveCuttingData: { title, sessionTime, buttonStatus: { title, enabled }, caption, onPress }
const LiveCuttingContent = ({ liveCuttingData }) => (
  <View style={styles.content}>
    <Image
      source={require('../assets/images/LiveCuttingIllustration.png')}
      style={styles.image}
      resizeMode="contain"
    />
    <AppText variant="title" align="center" style={styles.title}>
      {liveCuttingData.title}
    </AppText>
    <AppText variant="body" color="inkMuted" align="center" style={styles.body}>
      {liveCuttingData.sessionTime}
    </AppText>
    <Button
      title={liveCuttingData.buttonStatus.title}
      icon="videocam-outline"
      disabled={!liveCuttingData.buttonStatus.enabled}
      onPress={liveCuttingData.onPress}
      style={styles.button}
    />
    <AppText variant="caption" color="inkMuted" align="center">
      {liveCuttingData.caption}
    </AppText>
  </View>
);

export default LiveCuttingContent;

const styles = StyleSheet.create({
  content: { flex: 1, justifyContent: 'center', padding: spacing.xl },
  image: { width: 240, height: 200, alignSelf: 'center' },
  title: { marginTop: spacing.xxl },
  body: { marginTop: spacing.sm },
  button: { marginTop: spacing.xxxl, marginBottom: spacing.md },
});
