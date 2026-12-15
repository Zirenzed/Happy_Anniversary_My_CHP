import { useAnniversary } from '../hooks/useAnniversary.js';

export default function Counter() {
  const { totalDays, years, months, days } = useAnniversary();
  const items = [
    [totalDays.toLocaleString('en-US'), 'DAYS TOGETHER'],
    [years, years === 1 ? 'YEAR' : 'YEARS'],
    [months, months === 1 ? 'MONTH' : 'MONTHS'],
    [days, days === 1 ? 'DAY' : 'DAYS']
  ];
  return (
    <div className="counter" role="group" aria-label="Time since 17 May 2023">
      {items.map(([n, label]) => (
        <div key={label}>
          <strong>{n}</strong>
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}
