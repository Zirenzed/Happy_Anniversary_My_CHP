import { useCallback, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { SceneFrame, Heading, Body } from '../components/SceneFrame.jsx';
import Lightbox from '../components/Lightbox.jsx';
import { gallery, scenes } from '../data/content.js';
import { img, isPlaceholder } from '../data/images.js';

export default function Scene03Moments() {
  const s = scenes.moments;
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(null);
  const items = gallery.map((g) => ({ ...g, src: img(g.image) }));
  const close = useCallback(() => setOpen(null), []);

  return (
    <SceneFrame bg={img('moments')}>
      <Heading kicker={s.kicker} title={s.title} subtitle={s.subtitle} />
      <Body lines={s.body} />
      <div className="gallery">
        {items.map((it, i) => (
          <motion.button
            key={it.image}
            className="tile"
            onClick={() => setOpen(i)}
            aria-label={`Open photo ${i + 1}: ${it.caption}`}
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: reduce ? 0 : 1.8 + i * 0.12 }}
          >
            <img src={it.src} alt="" loading="lazy" />
            {isPlaceholder(it.image) && <span className="ph-tag">PLACEHOLDER</span>}
          </motion.button>
        ))}
      </div>
      <Lightbox items={items} index={open} onClose={close} onChange={setOpen} />
    </SceneFrame>
  );
}
