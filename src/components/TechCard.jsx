import { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useReducedMotion } from '../hooks/useReducedMotion';

/**
 * Shared industrial-hardware card wrapper inspired by transparent machined-glass UI:
 * - Subtle 3D perspective tilt on fine pointer hover
 * - Cursor-tracking metallic specular sheen
 * - Precision corner registration crosshairs
 * - Staggered scroll-reveal + tactile tap scale
 */
export function TechCard({
  children,
  className = '',
  as = 'div',
  delay = 0,
  tilt = true,
  crosshairs = true,
  ...rest
}) {
  const reducedMotion = useReducedMotion();
  const cardRef = useRef(null);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 260, damping: 24, mass: 0.5 });
  const rotateY = useSpring(rawRotateY, { stiffness: 260, damping: 24, mass: 0.5 });

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    el.style.setProperty('--spot-x', `${x}px`);
    el.style.setProperty('--spot-y', `${y}px`);

    if (!tilt || reducedMotion) return;
    const px = x / rect.width - 0.5;
    const py = y / rect.height - 0.5;
    rawRotateX.set(-py * 4.5);
    rawRotateY.set(px * 4.5);
  };

  const handleMouseLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  const MotionTag = motion[as] || motion.div;

  return (
    <MotionTag
      ref={cardRef}
      initial={reducedMotion ? false : { opacity: 0, y: 16 }}
      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.35, delay, ease: 'easeOut' }}
      whileTap={reducedMotion ? undefined : { scale: 0.985 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        tilt && !reducedMotion
          ? { rotateX, rotateY, transformPerspective: 900 }
          : undefined
      }
      className={`spotlight-card group relative overflow-hidden rounded-xl border border-[#CFD6E2] bg-white shadow-sm shadow-slate-900/[0.05] transition-colors hover:border-slate-500 dark:border-[#232734] dark:bg-[#0C0E13] dark:shadow-none dark:hover:border-slate-400/70 ${className}`}
      {...rest}
    >
      {crosshairs ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 opacity-45 transition-opacity duration-200 group-hover:opacity-95"
        >
          <span className="absolute left-2 top-2 font-mono text-[9px] leading-none text-slate-400 dark:text-slate-600">
            +
          </span>
          <span className="absolute right-2 top-2 font-mono text-[9px] leading-none text-slate-400 dark:text-slate-600">
            +
          </span>
          <span className="absolute bottom-2 left-2 font-mono text-[9px] leading-none text-slate-400 dark:text-slate-600">
            +
          </span>
          <span className="absolute bottom-2 right-2 font-mono text-[9px] leading-none text-slate-400 dark:text-slate-600">
            +
          </span>
        </div>
      ) : null}
      {children}
    </MotionTag>
  );
}
