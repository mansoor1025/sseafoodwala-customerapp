import React from 'react';
import Badge from './ui/Badge';

const STATUS = {
  in_progress: { label: 'In progress', tone: 'accent' },
  completed: { label: 'Delivered', tone: 'success' },
  cancelled: { label: 'Cancelled', tone: 'danger' },
  // Legacy labels used by earlier screens.
  'In Progress': { label: 'In progress', tone: 'accent' },
  Complete: { label: 'Delivered', tone: 'success' },
  Cancel: { label: 'Cancelled', tone: 'danger' },
};

const OrderStatusButton = ({ content }) => {
  const s = STATUS[content] || { label: content, tone: 'neutral' };
  return <Badge label={s.label} tone={s.tone} />;
};

export default OrderStatusButton;
