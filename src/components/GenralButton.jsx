import React from 'react';
import Button from './ui/Button';

// Kept for existing imports; renders the design-system button.
const GenralButton = ({ content, onPress, customStyle, variant, disabled, loading }) => (
  <Button
    title={content}
    onPress={onPress}
    variant={variant}
    disabled={disabled}
    loading={loading}
    style={customStyle}
  />
);

export default GenralButton;
