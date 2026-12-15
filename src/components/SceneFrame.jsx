import { motion, useReducedMotion } from 'framer-motion';
import { Film } from 'lucide-react';

// Full-bleed background + content column for every scene.
export function SceneFrame({ bg, children, align = 'left', className = '' }) {
  return (
    <section className={`scene ${align} ${className}`}>
      <div className="scene-bg" style={{ backgroundImage: `url("${bg}")` }} />
      <div className="scene-shade" />
      <div className="scene-inner">{children}</div>
    </section>
  );
}

export function Heading({ kicker, title, subtitle, center }) {
  const reduce = useReducedMotion();
  const fade = (d) => ({
    initial: reduce ? false : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay: reduce ? 0 : d, ease: 'easeOut' }
  });
  return (
    <header className={`heading${center ? ' center' : ''}`}>
      <motion.div className={`eyebrow${center ? ' center' : ''}`} {...fade(0.1)}>
        <Film size={13} /> {kicker}
      </motion.div>
      <motion.h1 {...fade(0.3)}>{title}</motion.h1>
      {subtitle && <motion.p className="subtitle" {...fade(0.6)}>{subtitle}</motion.p>}
      <motion.div className="gold-line" {...fade(0.8)} />
    </header>
  );
}

export function Body({ lines, delay = 1 }) {
  const reduce = useReducedMotion();
  return (
    <div className="story-body">
      {lines.map((l, i) => (
        <motion.p
          key={i}
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: reduce ? 0 : delay + i * 0.5 }}
        >
          {l}
        </motion.p>
      ))}
    </div>
  );
}
