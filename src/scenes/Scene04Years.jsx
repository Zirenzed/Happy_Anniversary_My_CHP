import { motion, useReducedMotion } from 'framer-motion';
import { SceneFrame, Heading, Body } from '../components/SceneFrame.jsx';
import { scenes, timeline } from '../data/content.js';
import { img, isPlaceholder } from '../data/images.js';

export default function Scene04Years() {
  const s = scenes.years;
  const reduce = useReducedMotion();
  return (
    <SceneFrame bg={img('years')}>
      <Heading kicker={s.kicker} title={s.title} subtitle={s.subtitle} />
      <Body lines={s.body} />
      <ol className="timeline">
        {timeline.map((t, i) => (
          <motion.li
            key={i}
            initial={reduce ? false : { opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: reduce ? 0 : 0.1 }}
          >
            <span className="dot" />
            <div className="t-card">
              <img src={img(t.image)} alt="" loading="lazy" />
              <div>
                <time>{t.date}</time>
                <h3>{t.title}</h3>
                <p>{t.text}</p>
                {isPlaceholder(t.image) && <em className="ph-note">placeholder image</em>}
              </div>
            </div>
          </motion.li>
        ))}
      </ol>
    </SceneFrame>
  );
}
