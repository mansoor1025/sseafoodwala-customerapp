import React from 'react';
import { Text } from 'react-native';
import { colors, type as typeScale } from '../../theme';

// Text that always uses the type scale. `variant` picks size/weight,
// `color` picks a theme colour name or any raw colour string.
const AppText = ({
  variant = 'body',
  color = 'ink',
  align,
  style,
  children,
  ...rest
}) => (
  <Text
    {...rest}
    style={[
      typeScale[variant] || typeScale.body,
      { color: colors[color] || color },
      align ? { textAlign: align } : null,
      style,
    ]}>
    {children}
  </Text>
);

export default AppText;
