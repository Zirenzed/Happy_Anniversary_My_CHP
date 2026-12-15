import { useMemo } from 'react';

// Deterministic pseudo-random so stars don't jump on re-render.
function rng(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export default function Stars({ count = 70 }) {
  const stars = useMemo(() => {
    const r = rng(17052023);
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      x: r() * 100,
      y: r() * 100,
      size: 1 + r() * 2,
      delay: r() * 6,
      dur: 3 + r() * 5
    }));
  }, [count]);

  return (
    <div className="stars" aria-hidden="true">
      {stars.map((s) => (
        <i
          key={s.id}
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: s.size,
            height: s.size,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.dur}s`
          }}
        />
      ))}
    </div>
  );
}
