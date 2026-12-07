import { motion } from 'framer-motion';
import { Briefcase, RotateCcw } from 'lucide-react';
import { ROLE_LENS_OPTIONS, getRoleLensById } from '../data/roleLens';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function RoleLens({ selectedRole, onSelectRole, onClearRole, totalProjectCount }) {
  const reducedMotion = useReducedMotion();
  const activeRoleConfig = getRoleLensById(selectedRole);

  return (
    <section
      id="role-lens"
      aria-label="Recruiter role lens"
      className="border-b border-[#CFD6E2] py-8 dark:border-[#232734]"
    >
      <div className="rounded-2xl border border-[#CFD6E2] bg-white/90 px-4 py-4 shadow-sm shadow-slate-900/[0.03] dark:border-[#232734] dark:bg-[#0C0E13]/95 dark:shadow-none sm:px-6 sm:py-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded border border-[#CFD6E2] bg-[#ECEFF4] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-[#090B10] dark:border-[#232734] dark:bg-[#07080C] dark:text-cyan-300">
                <Briefcase className="h-3 w-3 text-sky-700 dark:text-cyan-300" aria-hidden="true" />
                <span>Recruiter Role-Lens</span>
              </span>
              <span className="font-mono text-[11px] text-[#475569] dark:text-[#9CA3B4]">
                Tailors Projects &amp; Skills below
              </span>
            </div>

            <p className="mt-1.5 text-sm font-medium text-[#090B10] dark:text-[#F4F6FA]">
              {activeRoleConfig
                ? activeRoleConfig.focusLine
                : 'Select an engineering role to prioritize matching projects, relevance notes, and core skills.'}
            </p>
          </div>

          <div
            role="group"
            aria-label="Select target engineering role"
            className="flex flex-wrap items-center gap-2"
          >
            <motion.button
              whileTap={reducedMotion ? undefined : { scale: 0.96 }}
              type="button"
              onClick={onClearRole}
              aria-pressed={selectedRole === null}
              className={
                selectedRole === null
                  ? 'rounded-full border border-slate-900 bg-gradient-to-r from-slate-900 to-slate-700 px-3.5 py-1.5 font-mono text-xs font-semibold text-white shadow-sm dark:border-slate-200 dark:from-slate-100 dark:to-slate-300 dark:text-[#050507]'
                  : 'rounded-full border border-[#CFD6E2] bg-[#ECEFF4] px-3.5 py-1.5 font-mono text-xs font-medium text-[#475569] transition-colors hover:border-slate-500 hover:text-[#090B10] dark:border-[#232734] dark:bg-[#07080C] dark:text-[#9CA3B4] dark:hover:border-slate-400 dark:hover:text-[#F4F6FA]'
              }
            >
              Full Portfolio ({totalProjectCount})
            </motion.button>

            {ROLE_LENS_OPTIONS.map((role) => {
              const active = selectedRole === role.id;
              return (
                <motion.button
                  key={role.id}
                  whileTap={reducedMotion ? undefined : { scale: 0.96 }}
                  type="button"
                  onClick={() => onSelectRole(role.id)}
                  aria-pressed={active}
                  className={
                    active
                      ? 'rounded-full border border-cyan-600 bg-cyan-500/15 px-3.5 py-1.5 font-mono text-xs font-semibold text-sky-900 shadow-sm dark:border-cyan-400/70 dark:bg-cyan-500/15 dark:text-cyan-200'
                      : 'rounded-full border border-[#CFD6E2] bg-white px-3.5 py-1.5 font-mono text-xs font-medium text-[#475569] transition-colors hover:border-sky-500/60 hover:text-[#090B10] dark:border-[#232734] dark:bg-[#07080C] dark:text-[#9CA3B4] dark:hover:border-cyan-400/50 dark:hover:text-[#F4F6FA]'
                  }
                >
                  {role.label}
                </motion.button>
              );
            })}
          </div>
        </div>

        {activeRoleConfig ? (
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.18 }}
            className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#CFD6E2]/80 pt-3 dark:border-[#232734]"
          >
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[#475569] dark:text-[#9CA3B4]">
              <span className="inline-flex h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
              <span>
                Active lens:{' '}
                <strong className="font-semibold text-[#090B10] dark:text-[#F4F6FA]">
                  {activeRoleConfig.label}
                </strong>
              </span>
              <span aria-hidden="true">·</span>
              <span>{activeRoleConfig.projectIds.length} prioritized projects</span>
              <span aria-hidden="true">·</span>
              <span>{activeRoleConfig.highlightedSkills.length} highlighted core skills</span>
            </div>

            <button
              type="button"
              onClick={onClearRole}
              className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-sky-700 transition-colors hover:underline dark:text-cyan-300"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              <span>Return to full portfolio</span>
            </button>
          </motion.div>
        ) : null}
      </div>
    </section>
  );
}
