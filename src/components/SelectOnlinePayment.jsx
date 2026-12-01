import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import AppText from './ui/AppText';
import { OptionRow } from './ui/Layout';
import { colors, radius, spacing } from '../theme';

// Wallet picker. `onlinePaymentMethodList` items: { image, content }.
const SelectOnlinePayment = ({
  title,
  onlinePaymentMethodList,
  setOnlinePayment,
  onlinePayment,
}) => (
  <View style={styles.container}>
    {title ? (
      <AppText variant="subheading" style={styles.title}>
        {title}
      </AppText>
    ) : null}
    {onlinePaymentMethodList?.map(item => (
      <OptionRow
        key={item.content}
        selected={onlinePayment === item.content}
        onPress={() => setOnlinePayment(item.content)}
        title={item.content}
        leading={
          <View style={styles.logo}>
            <Image source={{ uri: item.image }} style={styles.logoImage} resizeMode="contain" />
          </View>
        }
      />
    ))}
  </View>
);

export default SelectOnlinePayment;

const styles = StyleSheet.create({
  container: { marginTop: spacing.xl },
  title: { marginBottom: spacing.md },
  logo: {
    width: 48,
    height: 36,
    borderRadius: radius.sm,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.line,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoImage: { width: 36, height: 26 },
});
