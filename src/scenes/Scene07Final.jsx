import { motion, useReducedMotion } from 'framer-motion';
import { Heart, RotateCcw } from 'lucide-react';
import { SceneFrame, Heading } from '../components/SceneFrame.jsx';
import Stars from '../components/Stars.jsx';
import { scenes } from '../data/content.js';
import { img } from '../data/images.js';

export default function Scene07Final({ onReplay }) {
  const s = scenes.final;
  const reduce = useReducedMotion();
  const fade = (d) => ({
    initial: reduce ? false : { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1.4, delay: reduce ? 0 : d }
  });
  return (
    <SceneFrame bg={img('final')} align="center" className="final">
      <Stars count={40} />
      <div className="sun-glow" aria-hidden="true" />
      <Heading kicker={s.kicker} title={s.title} subtitle={s.subtitle} center />
      <motion.div className="story-body center" {...fade(1.3)}>
        {s.body.map((l) => <p key={l}>{l}</p>)}
        <p className="en">{s.english.join(' ')}</p>
      </motion.div>
      <motion.div className="final-heart" {...fade(2.4)}>
        <Heart size={16} fill="currentColor" className="beat" />
        <span>{s.date}</span>
      </motion.div>
      <motion.p className="tagline" {...fade(3)}>{s.tagline}</motion.p>
      <motion.div className="actions center" {...fade(3.4)}>
        <button className="primary" onClick={onReplay}>
          <RotateCcw size={14} /> {s.replay}
        </button>
      </motion.div>
    </SceneFrame>
  );
}
