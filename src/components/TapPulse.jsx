import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function TapPulse() {
  const reducedMotion = useReducedMotion();
  const [pulses, setPulses] = useState([]);

  useEffect(() => {
    if (reducedMotion) return undefined;

    const handlePointerDown = (e) => {
      if (e.button !== undefined && e.button !== 0 && e.pointerType === 'mouse') {
        return;
      }
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      const next = { id, x: e.clientX, y: e.clientY };
      setPulses((prev) => [...prev.slice(-4), next]);

      window.setTimeout(() => {
        setPulses((prev) => prev.filter((item) => item.id !== id));
      }, 520);
    };

    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    return () => window.removeEventListener('pointerdown', handlePointerDown);
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[60] overflow-hidden"
    >
      <AnimatePresence>
        {pulses.map((p) => (
          <motion.span
            key={p.id}
            initial={{ opacity: 0.55, scale: 0.25 }}
            animate={{ opacity: 0, scale: 2.1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.48, ease: 'easeOut' }}
            style={{
              left: p.x - 18,
              top: p.y - 18,
              width: 36,
              height: 36,
            }}
            className="absolute rounded-full border border-blue-500/70 bg-cyan-400/15 dark:border-cyan-300/75 dark:bg-blue-400/20"
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
