import { useState, useEffect, useRef } from 'react';

/**
 * useGameAudio Hook
 * Handles background audio playback with browser autoplay restrictions in mind.
 * Listens for the first global interaction (click, keydown, touch) to start audio.
 * 
 * @param {string} url - The URL of the audio file (e.g., Mixkit URL).
 * @returns {Object} - { isPlaying, toggle, audioRef }
 */
const useGameAudio = (url) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    if (!url) return;

    // Initialize audio object
    const audio = new Audio(url);
    audio.loop = true;
    audio.volume = 0.5; // Default volume (balanced)
    audioRef.current = audio;

    const handleFirstInteraction = () => {
      // If audio is paused, attempt to play
      if (audio.paused) {
        audio.play()
          .then(() => {
            setIsPlaying(true);
            cleanupListeners();
          })
          .catch((err) => {
            // This is expected if the browser still blocks it
            console.log("Audio waiting for stronger interaction...");
          });
      }
    };

    const cleanupListeners = () => {
      window.removeEventListener('click', handleFirstInteraction);
      window.removeEventListener('keydown', handleFirstInteraction);
      window.removeEventListener('touchstart', handleFirstInteraction);
    };

    // Listen for global user interaction to satisfy autoplay policies
    window.addEventListener('click', handleFirstInteraction);
    window.addEventListener('keydown', handleFirstInteraction);
    window.addEventListener('touchstart', handleFirstInteraction);

    // Try playing immediately (works if user already interacted with the page)
    handleFirstInteraction();

    // Cleanup on unmount or URL change
    return () => {
      cleanupListeners();
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = ""; // Essential: kills the network stream
        audioRef.current = null;
      }
      setIsPlaying(false);
    };
  }, [url]);

  const toggle = () => {
    if (!audioRef.current) return;
    
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play()
        .then(() => setIsPlaying(true))
        .catch(err => console.error("Manual playback failed:", err));
    }
  };

  return { isPlaying, toggle, audioRef };
};

export default useGameAudio;
