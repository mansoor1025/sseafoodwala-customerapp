import React from 'react';
import { useNavigation } from '@react-navigation/native';
import { ListRow } from './ui/Layout';

// Kept for existing imports. Rows without a screen render without a chevron
// instead of navigating to an undefined route.
const SettingFeatures = ({ feature, screen, icon }) => {
  const navigation = useNavigation();
  return (
    <ListRow
      icon={icon}
      title={feature}
      onPress={screen ? () => navigation.navigate(screen) : undefined}
    />
  );
};

export default SettingFeatures;
