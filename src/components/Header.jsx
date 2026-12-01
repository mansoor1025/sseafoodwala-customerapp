import React from 'react';
import AppHeader from './ui/AppHeader';

// Kept for existing imports; renders the design-system header.
const Header = ({ title, right, showBack, onBack }) => (
  <AppHeader title={title} right={right} showBack={showBack} onBack={onBack} />
);

export default Header;
