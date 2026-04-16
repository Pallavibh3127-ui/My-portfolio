import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import useGameAudio from '../hooks/useGameAudio';

/**
 * GameAudio Component
 * A professional, animated component for background music that utilizes the useGameAudio hook.
 * Handles the "first click" autoplay requirement automatically through the hook.
 * 
 * @param {Object} props
 * @param {string} props.url - Direct URL to the Mixkit or other audio source.
 */
const GameAudio = ({ url = "https://drive.google.com/uc?export=download&id=1Jc7nMp07eK1-innzzZe-hC5uhTwdISqr" }) => {
  // Hook still handles the first-interaction autoplay logic
  useGameAudio(url);

  return null; // Headless component: music plays in the background
};

export default GameAudio;
