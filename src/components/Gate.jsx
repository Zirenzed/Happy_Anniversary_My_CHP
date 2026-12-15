import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, LockKeyhole } from 'lucide-react';
import { ACCESS_CODE } from '../data/config.js';
import { gate } from '../data/content.js';
import { img } from '../data/images.js';

export default function Gate({ onEnter }) {
  const [code, setCode] = useState('');
  const [error, setError] = useState(false);
  const [shake, setShake] = useState(0);

  const submit = (e) => {
    e.preventDefault();
    if (code.trim() === ACCESS_CODE) {
      onEnter();
    } else {
      setError(true);
      setShake((n) => n + 1);
    }
  };

  return (
    <main className="gate" style={{ '--bg': `url("${img('hero')}")` }}>
      <div className="gate-bg" />
      <div className="grain" aria-hidden="true" />
      <motion.div
        className="gate-card"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
      >
        <div className="eyebrow center"><LockKeyhole size={13} /> A PRIVATE FILM</div>
        <div className="gate-mark">{gate.mark}</div>
        <h1>
          {gate.title1}
          <br />
          <i>{gate.title2}</i>
        </h1>
        <p className="gate-blurb">{gate.blurb}</p>
        <form onSubmit={submit} noValidate>
          <label htmlFor="passcode">{gate.label}</label>
          <input
            id="passcode"
            key={shake}
            className={shake ? 'shake' : ''}
            type="password"
            inputMode="numeric"
            autoComplete="off"
            maxLength={8}
            placeholder={gate.placeholder}
            value={code}
            aria-invalid={error}
            onChange={(e) => {
              setCode(e.target.value);
              setError(false);
            }}
          />
          <div className="error" role="alert">{error ? gate.error : ' '}</div>
          <button className="primary" type="submit">
            {gate.button} <ChevronRight size={16} />
          </button>
        </form>
        <div className="gate-foot">{gate.foot}</div>
      </motion.div>
    </main>
  );
}
