import React from 'react';
import Screen from '../components/ui/Screen';
import AppHeader from '../components/ui/AppHeader';
import LiveCuttingContent from '../components/LiveCuttingContent';

// Two states from the Figma. No live-cutting session API exists yet, so the
// screen shows the "accepted / waiting" state with the join button disabled.
// Pass a meeting link and status from the backend when it's available.
const STATES = {
  request: {
    title: 'Live cutting request accepted',
    sessionTime: "We'll let you know the session time. Please be available to join.",
    buttonStatus: { title: 'Waiting for session', enabled: false },
    caption: "The join button turns on when it's time.",
  },
  join: {
    title: 'Your live cutting is starting',
    sessionTime: 'Join the video call to watch your seafood being cut.',
    buttonStatus: { title: 'Join now', enabled: true },
    caption: 'Your fish will be cleaned and cut while you watch.',
  },
};

const LiveCuttingRequestScreen = ({ route }) => {
  const state = STATES[route?.params?.state] || STATES.request;
  return (
    <Screen>
      <AppHeader title="Live cutting" />
      <LiveCuttingContent liveCuttingData={state} />
    </Screen>
  );
};

export default LiveCuttingRequestScreen;
