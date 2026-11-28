export default function SectionHeading({ id, title, intro, className = '' }) {
  return (
    <div className={className}>
      <h2 id={id} className="text-[clamp(2.4rem,5.5vw,4.5rem)] font-medium leading-[1] tracking-[-0.02em]">
        {title}
      </h2>
      {intro && <p className="mt-4 max-w-md leading-relaxed">{intro}</p>}
    </div>
  );
}
