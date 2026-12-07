import { IS_DEV, isTodo } from '../utils/todo';

/**
 * Renders text content, styling [TODO...] placeholders visibly in dev
 * and hiding them completely in production builds.
 */
export function TodoText({ value, label, className = '', as: Tag = 'p' }) {
  const missing = isTodo(value);
  if (missing && !IS_DEV) return null;

  if (missing) {
    return (
      <Tag
        className={`inline-flex flex-wrap items-center gap-1.5 rounded border border-dashed border-amber-500/50 bg-amber-500/10 px-2 py-0.5 font-mono text-xs text-amber-700 dark:border-amber-400/40 dark:bg-amber-400/10 dark:text-amber-300 ${className}`}
      >
        {label ? <span className="font-semibold">{label}:</span> : null}
        <span>{value}</span>
      </Tag>
    );
  }

  return <Tag className={className}>{value}</Tag>;
}

/**
 * Renders a link or button when href is valid.
 * If href is a [TODO...] placeholder or empty:
 *  - in dev: renders a non-interactive dashed badge so missing links are obvious
 *  - in prod: returns null (completely hidden)
 */
export function TodoLink({
  href,
  children,
  className = '',
  devClassName = '',
  external = true,
  ariaLabel,
  tabIndex,
}) {
  const missing = isTodo(href);
  if (missing && !IS_DEV) return null;

  if (missing) {
    return (
      <span
        aria-disabled="true"
        title={href}
        className={`inline-flex cursor-not-allowed items-center gap-2 rounded-lg border border-dashed border-amber-500/50 bg-amber-500/10 px-3.5 py-2 font-mono text-xs text-amber-700 dark:border-amber-400/40 dark:bg-amber-400/10 dark:text-amber-300 ${devClassName}`}
      >
        {children}
        <span className="opacity-75">[TODO]</span>
      </span>
    );
  }

  const linkProps = external
    ? { target: '_blank', rel: 'noopener noreferrer' }
    : {};

  return (
    <a href={href} aria-label={ariaLabel} tabIndex={tabIndex} className={className} {...linkProps}>
      {children}
    </a>
  );
}
