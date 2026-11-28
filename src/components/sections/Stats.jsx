import { stats, statsNote } from '../../data/stats.js';

export default function Stats() {
  return (
    <section aria-label="At a glance" className="pb-8">
      <div className="page-container">
        <dl className="glass grid grid-cols-2 rounded-3xl lg:grid-cols-4">
          {stats.map(({ value, label }, i) => (
            <div
              key={label}
              className={`px-6 py-8 text-center ${i % 2 === 1 ? 'border-l border-cream/10' : ''} ${
                i > 1 ? 'border-t border-cream/10 lg:border-t-0' : ''
              } ${i > 0 ? 'lg:border-l lg:border-cream/10' : ''}`}
            >
              <dd className="order-1 font-display text-5xl font-medium text-cream sm:text-6xl">{value}</dd>
              <dt className="label-mono mt-2">{label}</dt>
            </div>
          ))}
        </dl>
        <p className="label-mono mt-3 text-center text-beige/50">{statsNote}</p>
      </div>
    </section>
  );
}
