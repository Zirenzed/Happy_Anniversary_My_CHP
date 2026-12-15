import { useEffect, useState } from 'react';
import { START_DATE } from '../data/config.js';

const dim = (y, m) => new Date(y, m + 1, 0).getDate(); // m is 0-based

// Calendar arithmetic in the visitor's local timezone.
export function computeElapsed(now = new Date(), start = START_DATE) {
  const sy = start.year, sm = start.month - 1, sd = start.day;
  const ny = now.getFullYear(), nm = now.getMonth(), nd = now.getDate();

  const totalDays = Math.max(
    0,
    Math.round((Date.UTC(ny, nm, nd) - Date.UTC(sy, sm, sd)) / 86400000)
  );

  let years = ny - sy;
  let months = nm - sm;
  let days = nd - sd;
  if (days < 0) {
    months -= 1;
    const pm = nm === 0 ? 11 : nm - 1;
    const py = nm === 0 ? ny - 1 : ny;
    days += dim(py, pm);
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }
  if (years < 0) return { totalDays: 0, years: 0, months: 0, days: 0 };
  return { totalDays, years, months, days };
}

export function useAnniversary() {
  const [value, setValue] = useState(() => computeElapsed());
  useEffect(() => {
    const id = setInterval(() => setValue(computeElapsed()), 60_000);
    return () => clearInterval(id);
  }, []);
  return value;
}
