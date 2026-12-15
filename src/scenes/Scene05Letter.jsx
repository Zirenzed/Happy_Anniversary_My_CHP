import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { SceneFrame, Heading } from '../components/SceneFrame.jsx';
import { scenes } from '../data/content.js';
import { img } from '../data/images.js';

const STEP = 0.4;

// letter: 'closed' | 'typing' | 'done'  (lifted to App so it survives navigation)
export default function Scene05Letter({ letter, setLetter }) {
  const s = scenes.letter;
  const reduce = useReducedMotion();
  const open = letter !== 'closed';
  const animate = letter === 'typing' && !reduce;

  useEffect(() => {
    if (letter !== 'typing') return undefined;
    const ms = reduce ? 0 : (s.lines.length * STEP + 1.2) * 1000;
    const id = setTimeout(() => setLetter('done'), ms);
    return () => clearTimeout(id);
  }, [letter, reduce, setLetter, s.lines.length]);

  return (
    <SceneFrame bg={img('letter')} align="center" className="letter-scene">
      <Heading kicker={s.kicker} title={s.title} subtitle={s.subtitle} center />
      {!open && (
        <motion.button
          className="envelope"
          onClick={() => setLetter('typing')}
          aria-label="Open the envelope"
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: reduce ? 0 : 1 }}
          whileHover={reduce ? undefined : { y: -4 }}
        >
          <span className="env-flap" />
          <span className="env-seal">♥</span>
          <span className="env-hint">{s.openHint}</span>
        </motion.button>
      )}
      <AnimatePresence>
        {open && (
          <motion.article
            className="letter"
            initial={reduce ? false : { opacity: 0, y: 30, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
          >
            {s.lines.map((line, i) => (
              <motion.p
                key={i}
                className={line === '' ? 'gap' : ''}
                initial={animate ? { opacity: 0, y: 6 } : false}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: animate ? 0.5 + i * STEP : 0 }}
              >
                {line || ' '}
              </motion.p>
            ))}
            <div className="letter-actions">
              {letter === 'typing' && (
                <button className="text-btn" onClick={() => setLetter('done')}>{s.skipLabel}</button>
              )}
              <button className="text-btn" onClick={() => setLetter('closed')}>{s.closeLabel}</button>
            </div>
          </motion.article>
        )}
      </AnimatePresence>
    </SceneFrame>
  );
}
