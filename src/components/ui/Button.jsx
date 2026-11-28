import { Link } from 'react-router-dom';

const base =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold transition-colors duration-300';

const variants = {
  primary: 'bg-coral text-midnight hover:bg-cream',
  ghost: 'border border-cream/25 text-cream hover:border-coral hover:text-coral',
};

/**
 * One button for every case:
 *  - `to`   -> router Link (internal route, supports "/#section")
 *  - `href` -> plain anchor (external / downloads)
 *  - neither -> <button>
 *  - `disabled` -> inert, announced as unavailable (used for missing links)
 */
export default function Button({
  variant = 'primary',
  to,
  href,
  disabled = false,
  className = '',
  icon: Icon,
  children,
  ...rest
}) {
  const classes = `${base} ${variants[variant]} ${
    disabled ? 'pointer-events-none opacity-50' : ''
  } ${className}`;
  const content = (
    <>
      {children}
      {Icon && <Icon size={18} aria-hidden="true" />}
    </>
  );

  if (disabled) {
    return (
      <span className={classes} aria-disabled="true" {...rest}>
        {content}
      </span>
    );
  }
  if (to) return <Link to={to} className={classes} {...rest}>{content}</Link>;
  if (href) return <a href={href} className={classes} {...rest}>{content}</a>;
  return <button type="button" className={classes} {...rest}>{content}</button>;
}
