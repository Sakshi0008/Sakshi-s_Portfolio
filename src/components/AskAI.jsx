import { motion } from 'framer-motion';
import { ArrowUpRight, Bot, Sparkles } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { SUGGESTED_QUESTIONS } from '../utils/faq';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function AskAI({ onAskQuestion, onOpenChat }) {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="ask-ai"
      className="border-b border-[#CFD6E2] py-16 dark:border-[#232734] sm:py-20"
    >
      <SectionHeading index="07" title="Ask my AI" />

      <div className="grid items-start gap-8 lg:grid-cols-12">
        {/* Left: Status + Assistant Launcher */}
        <div className="lg:col-span-5">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] font-medium text-emerald-800 dark:text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
            <span>Online · Assistant Ready</span>
          </div>

          <div className="flex items-center gap-2.5">
            <Bot className="h-5 w-5 text-sky-700 dark:text-cyan-300" aria-hidden="true" />
            <h3 className="text-xl font-bold text-[#090B10] dark:text-[#F4F6FA]">
              Ask about Sakshi
            </h3>
          </div>

          <p className="mt-2.5 text-sm leading-relaxed text-[#475569] dark:text-[#9CA3B4] sm:text-base">
            Pick any prompt or start a conversation about her projects, stack, coursework, and research.
          </p>

          <motion.button
            whileTap={reducedMotion ? undefined : { scale: 0.96 }}
            whileHover={reducedMotion ? undefined : { y: -2 }}
            type="button"
            onClick={() => onOpenChat()}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-slate-900 to-slate-700 px-5 py-2.5 text-xs font-semibold text-white shadow-md shadow-slate-900/20 dark:from-slate-100 dark:to-slate-300 dark:text-[#050507]"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>Open Assistant</span>
          </motion.button>
        </div>

        {/* Right: Floating Capsule Prompt Pills */}
        <div className="flex flex-col gap-3 lg:col-span-7">
          {SUGGESTED_QUESTIONS.map((question, idx) => (
            <motion.button
              key={question}
              initial={reducedMotion ? false : { opacity: 0, x: 10 }}
              whileInView={reducedMotion ? undefined : { opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.25, delay: idx * 0.05 }}
              whileHover={reducedMotion ? undefined : { x: 4 }}
              whileTap={reducedMotion ? undefined : { scale: 0.98 }}
              type="button"
              onClick={() => onAskQuestion(question)}
              className="group flex items-center justify-between gap-4 rounded-full border border-[#CFD6E2] bg-white px-5 py-3.5 text-left text-sm font-medium text-[#090B10] shadow-sm shadow-slate-900/[0.03] transition-colors hover:border-sky-500/70 hover:text-sky-800 dark:border-[#232734] dark:bg-[#0C0E13] dark:text-[#F4F6FA] dark:shadow-none dark:hover:border-cyan-400/70 dark:hover:text-cyan-300"
            >
              <span className="flex items-center gap-3">
                <span className="font-mono text-xs text-sky-700 dark:text-cyan-300">
                  0{idx + 1}
                </span>
                <span>{question}</span>
              </span>
              <ArrowUpRight
                className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-sky-700 dark:text-[#9CA3B4] dark:group-hover:text-cyan-300"
                aria-hidden="true"
              />
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
