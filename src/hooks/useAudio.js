import { useCallback, useEffect, useRef, useState } from 'react';
import { audioUrl } from '../data/images.js';

// Never autoplays: playback only starts from a user click on toggle().
export function useAudio() {
  const ref = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [available, setAvailable] = useState(Boolean(audioUrl));

  useEffect(() => {
    if (!audioUrl) return undefined;
    const a = new Audio(audioUrl);
    a.loop = true;
    a.volume = 0.5;
    a.preload = 'none';
    a.addEventListener('error', () => {
      setAvailable(false);
      setPlaying(false);
    });
    ref.current = a;
    return () => {
      a.pause();
      ref.current = null;
    };
  }, []);

  const toggle = useCallback(async () => {
    const a = ref.current;
    if (!a) return;
    if (playing) {
      a.pause();
      setPlaying(false);
      return;
    }
    try {
      await a.play();
      setPlaying(true);
    } catch {
      setAvailable(false);
      setPlaying(false);
    }
  }, [playing]);

  return { playing, available, toggle };
}
