export default function TagList({ items, label = 'Technologies used' }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label={label}>
      {items.map((item) => (
        <li key={item} className="rounded-full border border-cream/20 bg-cream/[0.04] px-4 py-1.5 text-sm text-cream">
          {item}
        </li>
      ))}
    </ul>
  );
}
