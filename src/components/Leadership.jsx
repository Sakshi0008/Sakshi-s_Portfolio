import { motion } from 'framer-motion';
import { Users } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { TodoText } from './TodoHelpers';
import { shouldRenderValue } from '../utils/todo';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function Leadership({ leadership }) {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="leadership"
      className="border-b border-[#CFD6E2] py-16 dark:border-[#232734] sm:py-20"
    >
      <SectionHeading index="06" title="Leadership" />

      <div className="space-y-10">
        {leadership.map((item) => {
          const showOrg = shouldRenderValue(item.organization);
          const showPeriod = shouldRenderValue(item.period);
          const showImpact = shouldRenderValue(item.impact);

          return (
            <motion.article
              key={item.id}
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="grid items-center gap-8 lg:grid-cols-12"
            >
              {/* Left: Open Typographic Impact Callout */}
              <div className="lg:col-span-5">
                {showImpact ? (
                  <div className="inline-flex flex-col">
                    <span className="bg-gradient-to-r from-emerald-600 via-cyan-600 to-slate-800 bg-clip-text font-mono text-5xl font-bold tracking-tight text-transparent dark:from-emerald-400 dark:via-cyan-300 dark:to-white sm:text-6xl">
                      300+
                    </span>
                    <TodoText
                      value={item.impact}
                      className="mt-1.5 font-mono text-xs uppercase tracking-wider text-emerald-700 dark:text-emerald-300"
                    />
                  </div>
                ) : null}

                {showPeriod ? (
                  <div className="mt-4">
                    <TodoText
                      value={item.period}
                      as="span"
                      className="inline-block rounded-full border border-[#CFD6E2] bg-white px-3.5 py-1 font-mono text-xs text-[#475569] dark:border-[#232734] dark:bg-[#0C0E13] dark:text-[#9CA3B4]"
                    />
                  </div>
                ) : null}
              </div>

              {/* Right: Editorial Role Details */}
              <div className="border-t border-[#CFD6E2] pt-6 dark:border-[#232734] lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
                <div className="flex items-center gap-2.5 text-emerald-700 dark:text-emerald-300">
                  <Users className="h-4 w-4" aria-hidden="true" />
                  {showOrg ? (
                    <TodoText
                      value={item.organization}
                      as="span"
                      className="font-mono text-xs uppercase tracking-wider"
                    />
                  ) : null}
                </div>

                <h3 className="mt-2 text-2xl font-bold tracking-tight text-[#090B10] dark:text-[#F4F6FA]">
                  {item.role}
                </h3>

                <p className="mt-3 text-base leading-relaxed text-[#475569] dark:text-[#9CA3B4] sm:text-lg">
                  {item.description}
                </p>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
