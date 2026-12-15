import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import Gate from './components/Gate.jsx';
import { Footer, Topbar } from './components/Chrome.jsx';
import { useAudio } from './hooks/useAudio.js';
import Scene01Opening from './scenes/Scene01Opening.jsx';
import Scene02Beginning from './scenes/Scene02Beginning.jsx';
import Scene03Moments from './scenes/Scene03Moments.jsx';
import Scene04Years from './scenes/Scene04Years.jsx';
import Scene05Letter from './scenes/Scene05Letter.jsx';
import Scene06Future from './scenes/Scene06Future.jsx';
import Scene07Final from './scenes/Scene07Final.jsx';

const TOTAL = 7;

export default function App() {
  const [entered, setEntered] = useState(false);
  const [index, setIndex] = useState(0);
  const [letter, setLetter] = useState('closed');
  const [run, setRun] = useState(0); // bumps on replay to remount scenes
  const reduce = useReducedMotion();
  const audio = useAudio();
  const stageRef = useRef(null);

  // New scene always starts at the top.
  useEffect(() => {
    stageRef.current?.scrollTo({ top: 0, behavior: 'auto' });
  }, [index, run]);

  const go = useCallback((n) => {
    setIndex(Math.max(0, Math.min(TOTAL - 1, n)));
  }, []);

  const replay = useCallback(() => {
    setLetter('closed');
    setRun((r) => r + 1);
    setIndex(0);
  }, []);

  // Keyboard navigation (Lightbox captures arrows/Escape first while open).
  useEffect(() => {
    if (!entered) return undefined;
    const onKey = (e) => {
      if (e.target instanceof HTMLElement && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
      if (e.key === 'ArrowRight' || e.key === 'PageDown') go(index + 1);
      else if (e.key === 'ArrowLeft' || e.key === 'PageUp') go(index - 1);
      else if (e.key === 'Home') go(0);
      else if (e.key === 'End') go(TOTAL - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [entered, index, go]);

  if (!entered) return <Gate onEnter={() => setEntered(true)} />;

  const scenes = [
    <Scene01Opening key="s1" onNext={() => go(1)} />,
    <Scene02Beginning key="s2" />,
    <Scene03Moments key="s3" />,
    <Scene04Years key="s4" />,
    <Scene05Letter key="s5" letter={letter} setLetter={setLetter} />,
    <Scene06Future key="s6" />,
    <Scene07Final key="s7" onReplay={replay} />
  ];

  return (
    <div className="film" id="top">
      <div className="grain" aria-hidden="true" />
      <Topbar onHome={() => go(0)} audio={audio} />
      <main className="stage" ref={stageRef}>
        <AnimatePresence mode="wait">
          <motion.div
            key={`${run}-${index}`}
            className="scene-wrap"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.7, ease: 'easeInOut' }}
          >
            {scenes[index]}
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer index={index} total={TOTAL} onGo={go} />
    </div>
  );
}
