import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Volume2, VolumeX } from 'lucide-react';

export function Topbar({ onHome, audio }) {
  return (
    <header className="topbar">
      <a className="wordmark" href="#top" onClick={(e) => { e.preventDefault(); onHome(); }}>
        OUR STORY<span>®</span>
      </a>
      <div className="top-meta">CHOMPOO <span>·</span> EST. 17.05.2023</div>
      <button
        className="icon-btn"
        onClick={audio.toggle}
        disabled={!audio.available}
        aria-pressed={audio.playing}
        aria-label={audio.available ? (audio.playing ? 'Mute music' : 'Play music') : 'Music unavailable'}
        title={audio.available ? '' : 'Add src/assets/audio/theme.mp3 to enable music'}
      >
        {audio.playing ? <Volume2 size={16} /> : <VolumeX size={16} />}
      </button>
    </header>
  );
}

export function Footer({ index, total, onGo }) {
  const progress = ((index + 1) / total) * 100;
  return (
    <footer className="film-footer">
      <div className="progress-track" role="progressbar" aria-valuemin={1} aria-valuemax={total} aria-valuenow={index + 1} aria-label="Scene progress">
        <motion.div className="progress-fill" animate={{ width: `${progress}%` }} transition={{ duration: 0.6 }} />
      </div>
      <div className="footer-row">
        <button className="nav-btn" onClick={() => onGo(index - 1)} disabled={index === 0} aria-label="Previous scene">
          <ChevronLeft size={18} /> <span>Previous</span>
        </button>
        <div className="chapter-dots">
          {Array.from({ length: total }, (_, i) => (
            <button
              key={i}
              aria-label={`Go to scene ${i + 1}`}
              aria-current={i === index}
              className={i === index ? 'active' : i < index ? 'seen' : ''}
              onClick={() => onGo(i)}
            />
          ))}
        </div>
        <button className="nav-btn" onClick={() => onGo(index + 1)} disabled={index === total - 1} aria-label="Next scene">
          <span>Next</span> <ChevronRight size={18} />
        </button>
      </div>
      <div className="scene-count">SCENE {index + 1} OF {total}</div>
    </footer>
  );
}
