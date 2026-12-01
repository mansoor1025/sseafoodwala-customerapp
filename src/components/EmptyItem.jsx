import React from 'react';
import { EmptyState } from './ui/States';

// Kept for existing imports; renders the design-system empty state.
const EmptyItem = ({ title = 'Nothing here yet', content, actionLabel, onAction }) => (
  <EmptyState
    image={require('../assets/images/EmptyItems.png')}
    title={title}
    message={content}
    actionLabel={actionLabel}
    onAction={onAction}
  />
);

export default EmptyItem;
