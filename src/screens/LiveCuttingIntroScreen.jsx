import React from 'react';
import IntroSlide from '../components/IntroSlide';

const LiveCuttingIntroScreen = () => (
  <IntroSlide
    screen="LiveCutting"
    image={require('../assets/images/liveCutting.jpg')}
    eyebrow="Live cutting"
    title="Watch it cut, just like at the market"
    body="Request live cutting and choose exactly how your seafood is cleaned and cut."
  />
);

export default LiveCuttingIntroScreen;
