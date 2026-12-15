import { motion, useReducedMotion } from 'framer-motion';
import { Play } from 'lucide-react';
import { SceneFrame, Heading } from '../components/SceneFrame.jsx';
import Counter from '../components/Counter.jsx';
import { scenes } from '../data/content.js';
import { img } from '../data/images.js';

export default function Scene01Opening({ onNext }) {
  const s = scenes.opening;
  const reduce = useReducedMotion();
  return (
    <SceneFrame bg={img('hero')} className="opening">
      <Heading kicker={s.kicker} title={s.title} subtitle={s.subtitle} />
      <motion.div
        className="date-badge"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: reduce ? 0 : 1 }}
      >
        {s.date}
      </motion.div>
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: reduce ? 0 : 1.3 }}
      >
        <Counter />
        <div className="actions">
          <button className="primary" onClick={onNext}>
            <Play size={14} fill="currentColor" /> {s.button}
          </button>
        </div>
      </motion.div>
    </SceneFrame>
  );
}
