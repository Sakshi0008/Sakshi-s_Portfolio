import { motion } from 'framer-motion';
import { ArrowUpRight, Award, BookOpen } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { TodoLink, TodoText } from './TodoHelpers';
import { shouldRenderValue } from '../utils/todo';
import { useReducedMotion } from '../hooks/useReducedMotion';

function extractYear(venue = '') {
  const match = venue.match(/20\d{2}/);
  return match ? match[0] : 'Paper';
}

export function Publications({ publications, certifications = [] }) {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="publications"
      className="border-b border-[#CFD6E2] py-16 dark:border-[#232734] sm:py-20"
    >
      <SectionHeading
        index="05"
        title="Publications & Certifications"
        subtitle="Co-authored research papers and verified technical certifications."
      />

      {/* Vertical Timeline Spine + Borderless Editorial Rows */}
      <ol className="relative ml-3 border-l border-[#CFD6E2] pl-7 dark:border-[#232734] sm:ml-4 sm:pl-9">
        {publications.map((pub, idx) => {
          const showTitle = shouldRenderValue(pub.title);
          const showLink = shouldRenderValue(pub.link);
          const isJournal = (pub.type || '').toLowerCase().includes('journal');
          const year = extractYear(pub.venue);

          return (
            <motion.li
              key={pub.id}
              initial={reducedMotion ? false : { opacity: 0, x: -10 }}
              whileInView={reducedMotion ? undefined : { opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              className="group relative border-b border-[#CFD6E2]/70 py-6 first:pt-1 last:border-b-0 last:pb-1 dark:border-[#232734]/80"
            >
              {/* Timeline Node */}
              <span
                aria-hidden="true"
                className={`absolute -left-[2.15rem] top-7 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#ECEFF4] transition-transform group-hover:scale-125 dark:border-[#050507] sm:-left-[2.65rem] ${
                  isJournal ? 'bg-emerald-500' : 'bg-sky-500 dark:bg-cyan-400'
                }`}
              />

              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div className="max-w-4xl transition-transform duration-200 group-hover:translate-x-1">
                  <div className="mb-1.5 flex flex-wrap items-center gap-2.5">
                    <span className="rounded-full bg-[#090B10] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-white dark:bg-slate-100 dark:text-[#050507]">
                      {year}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 font-mono text-xs font-semibold ${
                        isJournal
                          ? 'text-emerald-700 dark:text-emerald-300'
                          : 'text-sky-700 dark:text-cyan-300'
                      }`}
                    >
                      <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{pub.venue}</span>
                    </span>
                    <span className="font-mono text-[11px] text-[#475569] dark:text-[#9CA3B4]">
                      · {pub.type}
                    </span>
                  </div>

                  {showTitle ? (
                    <TodoText
                      value={pub.title}
                      className="text-base font-semibold leading-snug text-[#090B10] dark:text-[#F4F6FA]"
                    />
                  ) : null}
                </div>

                {showLink ? (
                  <div className="shrink-0">
                    <TodoLink
                      href={pub.link}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#CFD6E2] bg-white px-4 py-2 font-mono text-xs font-medium text-[#090B10] transition-all hover:border-sky-500 hover:text-sky-700 active:scale-95 dark:border-[#232734] dark:bg-[#0C0E13] dark:text-[#F4F6FA] dark:hover:border-cyan-400 dark:hover:text-cyan-300"
                    >
                      <span>View paper</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </TodoLink>
                  </div>
                ) : null}
              </div>
            </motion.li>
          );
        })}
      </ol>

      {/* Certifications as Floating Capsule Ribbons */}
      {certifications.length > 0 ? (
        <div className="mt-12">
          <h3 className="mb-4 font-mono text-xs font-semibold uppercase tracking-wider text-[#475569] dark:text-[#9CA3B4]">
            Certifications
          </h3>
          <div className="flex flex-wrap gap-3">
            {certifications.map((cert, idx) => (
              <motion.a
                key={cert.title}
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.25, delay: idx * 0.04 }}
                whileHover={reducedMotion ? undefined : { y: -2 }}
                whileTap={reducedMotion ? undefined : { scale: 0.97 }}
                className="group inline-flex items-center gap-2.5 rounded-full border border-[#CFD6E2] bg-white px-4 py-2.5 text-sm shadow-sm shadow-slate-900/[0.04] transition-colors hover:border-amber-500/60 dark:border-[#232734] dark:bg-[#0C0E13] dark:shadow-none dark:hover:border-amber-400/60"
              >
                <Award
                  className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400"
                  aria-hidden="true"
                />
                <span className="font-medium text-[#090B10] dark:text-[#F4F6FA]">
                  {cert.title}
                </span>
                <span className="font-mono text-xs text-[#475569] dark:text-[#9CA3B4]">
                  · {cert.issuer}
                </span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 shrink-0 text-slate-400 transition-colors group-hover:text-amber-600 dark:text-[#9CA3B4] dark:group-hover:text-amber-300"
                  aria-hidden="true"
                />
              </motion.a>
            ))}
          </div>
        </div>
      ) : null}
    </section>
  );
}
