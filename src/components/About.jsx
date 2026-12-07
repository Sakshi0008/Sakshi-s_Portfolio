import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { TodoText } from './TodoHelpers';
import { IS_DEV, filterVisibleItems, isTodo } from '../utils/todo';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function About({ about }) {
  const [activeView, setActiveView] = useState('summary');
  const reducedMotion = useReducedMotion();
  const hasSummary = !isTodo(about.summary) || IS_DEV;
  const coursework = filterVisibleItems(about.coursework || []);

  // SVG radial ring for 8.7 / 10 CGPA (87% arc)
  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const numericCgpa = parseFloat(about.cgpa) || 8.7;
  const pct = Math.min(1, Math.max(0, numericCgpa / 10));
  const strokeDashoffset = circumference * (1 - pct);

  return (
    <section
      id="about"
      className="border-b border-[#CFD6E2] py-16 dark:border-[#232734] sm:py-20"
    >
      <SectionHeading index="01" title="About" />

      {/* Open Architectural Split (no heavy rectangular boxes) */}
      <div className="grid items-center gap-10 lg:grid-cols-12">
        {/* Left: Circular CGPA Gauge + Open Academic Identity */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, x: -12 }}
          whileInView={reducedMotion ? undefined : { opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="flex flex-col items-start gap-6 sm:flex-row sm:items-center lg:col-span-5"
        >
          <div className="relative flex h-28 w-28 shrink-0 items-center justify-center">
            <svg className="h-28 w-28 -rotate-90" viewBox="0 0 100 100" aria-hidden="true">
              <circle
                cx="50"
                cy="50"
                r={radius}
                fill="none"
                stroke="currentColor"
                strokeWidth="6"
                className="text-slate-300/70 dark:text-[#232734]"
              />
              <motion.circle
                cx="50"
                cy="50"
                r={radius}
                fill="none"
                stroke="url(#cgpaGradient)"
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray={circumference}
                initial={reducedMotion ? { strokeDashoffset } : { strokeDashoffset: circumference }}
                whileInView={{ strokeDashoffset }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.9, ease: 'easeOut' }}
              />
              <defs>
                <linearGradient id="cgpaGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#38BDF8" />
                  <stop offset="100%" stopColor="#10B981" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="font-mono text-lg font-bold text-[#090B10] dark:text-[#F4F6FA]">
                {numericCgpa}
              </span>
              <span className="font-mono text-[9px] uppercase tracking-wider text-[#475569] dark:text-[#9CA3B4]">
                / 10 CGPA
              </span>
            </div>
          </div>

          <div>
            <div className="mb-2 inline-flex items-center gap-2 font-mono text-xs text-sky-700 dark:text-cyan-300">
              <GraduationCap className="h-4 w-4" aria-hidden="true" />
              <span>Class of {about.graduationYear}</span>
            </div>
            <h3 className="text-lg font-bold leading-snug text-[#090B10] dark:text-[#F4F6FA] sm:text-xl">
              {about.degree}
            </h3>
            <p className="mt-1 text-sm text-[#475569] dark:text-[#9CA3B4]">
              {about.institution}
            </p>
          </div>
        </motion.div>

        {/* Right: Interactive Segmented Pill Switcher (Summary <-> Coursework) */}
        <div className="border-t border-[#CFD6E2] pt-6 dark:border-[#232734] lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
          {hasSummary || coursework.length > 0 ? (
            <>
              <div
                role="tablist"
                aria-label="About details"
                className="mb-5 inline-flex rounded-full border border-[#CFD6E2] bg-white p-1 dark:border-[#232734] dark:bg-[#0C0E13]"
              >
                {[
                  { id: 'summary', label: 'Overview' },
                  { id: 'coursework', label: `Coursework (${coursework.length})` },
                ].map((tab) => {
                  const active = activeView === tab.id;
                  return (
                    <button
                      key={tab.id}
                      role="tab"
                      type="button"
                      aria-selected={active}
                      onClick={() => setActiveView(tab.id)}
                      className={`relative rounded-full px-4 py-1.5 font-mono text-xs font-medium transition-colors ${
                        active
                          ? 'text-white dark:text-[#050507]'
                          : 'text-[#475569] hover:text-[#090B10] dark:text-[#9CA3B4] dark:hover:text-[#F4F6FA]'
                      }`}
                    >
                      {active ? (
                        <motion.span
                          layoutId="about-pill-indicator"
                          transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                          className="absolute inset-0 rounded-full bg-gradient-to-r from-slate-900 to-slate-700 dark:from-slate-100 dark:to-slate-300"
                        />
                      ) : null}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                {activeView === 'summary' && hasSummary ? (
                  <motion.div
                    key="about-summary"
                    initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                  >
                    <TodoText
                      value={about.summary}
                      className="text-base leading-relaxed text-[#090B10] dark:text-[#F4F6FA] sm:text-lg"
                    />
                  </motion.div>
                ) : null}

                {activeView === 'coursework' && coursework.length > 0 ? (
                  <motion.ul
                    key="about-coursework"
                    initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                    className="flex flex-wrap gap-2.5"
                    aria-label="Core coursework"
                  >
                    {coursework.map((course) => (
                      <motion.li
                        key={course}
                        whileHover={reducedMotion ? undefined : { y: -2 }}
                        className="rounded-full border border-[#CFD6E2] bg-white px-4 py-2 font-mono text-xs font-medium text-[#090B10] shadow-sm shadow-slate-900/[0.03] dark:border-[#232734] dark:bg-[#0C0E13] dark:text-[#F4F6FA] dark:shadow-none"
                      >
                        {course}
                      </motion.li>
                    ))}
                  </motion.ul>
                ) : null}
              </AnimatePresence>
            </>
          ) : null}
        </div>
      </div>
    </section>
  );
}
