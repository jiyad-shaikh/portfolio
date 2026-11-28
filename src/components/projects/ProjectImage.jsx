
export default function ProjectImage({
  src,
  alt,
  label = 'Screenshot placeholder',
  className = '',
  eager = false,
  type = 'image',
}) {
  if (src) {
    if (type === 'video') {
      return (
        <video
          src={src}
          autoPlay
          muted
          loop
          playsInline
          preload={eager ? 'auto' : 'metadata'}
          aria-label={alt}
          className={`h-full w-full object-contain object-center ${className}`}
        />
      );
    }

    return (
      <img
        src={src}
        alt={alt}
        width="1200"
        height="750"
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className={`h-full w-full object-contain object-center ${className}`}
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative flex h-full w-full items-end overflow-hidden bg-gradient-to-br from-navy via-midnight to-navy p-5 ${className}`}
    >
      <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-cream/15 blur-2xl" />
      <span className="label-mono relative">{label}</span>
    </div>
  );
}