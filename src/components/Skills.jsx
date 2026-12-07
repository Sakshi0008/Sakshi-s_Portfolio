import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from './SectionHeading';
import { filterVisibleItems, isTodo } from '../utils/todo';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { getHighlightedSkillSet, getRoleLensById } from '../data/roleLens';

const GROUP_DOT = {
  Languages: 'bg-sky-500',
  'Core CS': 'bg-cyan-400',
  Backend: 'bg-indigo-500',
  Frontend: 'bg-amber-500',
  Databases: 'bg-emerald-500',
  'ML/AI': 'bg-cyan-500',
  Tools: 'bg-teal-500',
};

export function normalizeSkillName(name) {
  return (name || '')
    .toLowerCase()
    .replace(/\.js$/i, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function countProjectsUsingSkill(skill, projects) {
  const norm = normalizeSkillName(skill);
  if (!norm) return 0;
  return projects.filter((p) =>
    (p.stack || []).some((tech) => {
      const tNorm = normalizeSkillName(tech);
      return tNorm === norm || tNorm.includes(norm) || norm.includes(tNorm);
    })
  ).length;
}

export function Skills({
  skills,
  allProjects = [],
  selectedRole = null,
  onClearRole,
  selectedSkill,
  onSelectSkill,
}) {
  const reducedMotion = useReducedMotion();
  const [activeGroup, setActiveGroup] = useState('All');

  const activeRoleConfig = useMemo(() => getRoleLensById(selectedRole), [selectedRole]);
  const highlightedSet = useMemo(() => getHighlightedSkillSet(selectedRole), [selectedRole]);

  const visibleGroups = useMemo(
    () =>
      skills
        .map((group) => ({
          ...group,
          visibleItems: filterVisibleItems(group.items),
        }))
        .filter((group) => group.visibleItems.length > 0),
    [skills]
  );

  const tabNames = useMemo(
    () => ['All', ...visibleGroups.map((g) => g.group)],
    [visibleGroups]
  );

  const displayedItems = useMemo(() => {
    const groups =
      activeGroup === 'All'
        ? visibleGroups
        : visibleGroups.filter((g) => g.group === activeGroup);

    const seen = new Set();
    const list = [];
    groups.forEach((g) => {
      g.visibleItems.forEach((item) => {
        if (!seen.has(item)) {
          seen.add(item);
          list.push({ item, group: g.group });
        }
      });
    });
    if (!highlightedSet) return list;

    const highlighted = [];
    const standard = [];
    list.forEach((entry) => {
      if (highlightedSet.has(entry.item)) {
        highlighted.push(entry);
      } else {
        standard.push(entry);
      }
    });
    return [...highlighted, ...standard];
  }, [visibleGroups, activeGroup, highlightedSet]);

  return (
    <section
      id="skills"
      className="border-b border-[#CFD6E2] py-16 dark:border-[#232734] sm:py-20"
    >
      <SectionHeading
        index="03"
        title="Skills"
        subtitle="Switch categories or click any skill with a project count to filter matching projects above."
      />

      {activeRoleConfig ? (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/[0.06] px-4 py-2.5 dark:border-emerald-400/25 dark:bg-emerald-500/[0.07]">
          <p className="font-mono text-xs text-[#090B10] dark:text-[#F4F6FA]">
            <span className="font-semibold text-emerald-800 dark:text-emerald-300">
              {activeRoleConfig.label}:
            </span>{' '}
            <span className="text-[#475569] dark:text-[#9CA3B4]">
              Core role skills are highlighted first; all remaining skills stay accessible.
            </span>
          </p>
          {onClearRole ? (
            <button
              type="button"
              onClick={onClearRole}
              className="font-mono text-xs font-medium text-sky-700 hover:underline dark:text-cyan-300"
            >
              Show all
            </button>
          ) : null}
        </div>
      ) : null}

      {/* Interactive Category Pill Tabs */}
      <div
        role="tablist"
        aria-label="Filter skills by group"
        className="mb-8 flex flex-wrap gap-2"
      >
        {tabNames.map((name) => {
          const active = activeGroup === name;
          return (
            <button
              key={name}
              role="tab"
              type="button"
              aria-selected={active}
              onClick={() => setActiveGroup(name)}
              className={`relative rounded-full px-4 py-1.5 font-mono text-xs font-medium transition-colors ${
                active
                  ? 'text-white dark:text-[#050507]'
                  : 'border border-[#CFD6E2] bg-white text-[#475569] hover:border-slate-500 hover:text-[#090B10] dark:border-[#232734] dark:bg-[#0C0E13] dark:text-[#9CA3B4] dark:hover:border-slate-400 dark:hover:text-[#F4F6FA]'
              }`}
            >
              {active ? (
                <motion.span
                  layoutId="skills-tab-pill"
                  transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-slate-900 to-slate-700 dark:from-slate-100 dark:to-slate-300"
                />
              ) : null}
              <span className="relative z-10">{name}</span>
            </button>
          );
        })}
      </div>

      {/* Open Floating Capsule Cloud (no rectangular card boxes) */}
      <ul className="flex flex-wrap gap-3" aria-label="Technical skills">
        {displayedItems.map(({ item, group }, idx) => {
          const todoItem = isTodo(item);
          const matchCount = todoItem ? 0 : countProjectsUsingSkill(item, allProjects);
          const isActive = selectedSkill === item;
          const isRoleMatch = highlightedSet ? highlightedSet.has(item) : false;
          const isSubdued = Boolean(highlightedSet && !isRoleMatch && !isActive);
          const dotClass = GROUP_DOT[group] || 'bg-sky-500';

          if (todoItem) {
            return (
              <li
                key={`${group}-${item}`}
                className="rounded-full border border-dashed border-amber-500/50 bg-amber-500/10 px-4 py-2 font-mono text-xs text-amber-700 dark:border-amber-400/40 dark:text-amber-300"
              >
                {item}
              </li>
            );
          }

          if (matchCount > 0 && onSelectSkill) {
            const pillClass = isActive
              ? 'border-slate-900 bg-gradient-to-r from-slate-900 to-slate-700 text-white shadow-md dark:border-slate-200 dark:from-slate-100 dark:to-slate-300 dark:text-[#050507]'
              : isRoleMatch
                ? 'border-cyan-600/60 bg-cyan-500/[0.08] text-[#090B10] shadow-sm hover:border-cyan-600 hover:text-sky-800 dark:border-cyan-400/60 dark:bg-cyan-500/[0.11] dark:text-[#F4F6FA] dark:hover:border-cyan-300 dark:hover:text-cyan-200'
                : `border-[#CFD6E2] bg-white text-[#090B10] shadow-sm shadow-slate-900/[0.03] hover:border-sky-500/70 hover:text-sky-800 dark:border-[#232734] dark:bg-[#0C0E13] dark:text-[#F4F6FA] dark:shadow-none dark:hover:border-cyan-400/70 dark:hover:text-cyan-300 ${
                    isSubdued ? 'opacity-55 hover:opacity-100' : ''
                  }`;

            return (
              <motion.li
                key={`${group}-${item}`}
                initial={reducedMotion ? false : { opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.2, delay: Math.min(idx * 0.015, 0.25) }}
              >
                <motion.button
                  whileHover={reducedMotion ? undefined : { y: -2 }}
                  whileTap={reducedMotion ? undefined : { scale: 0.94 }}
                  type="button"
                  onClick={() => onSelectSkill(item)}
                  aria-pressed={isActive}
                  data-role-highlighted={isRoleMatch ? 'true' : 'false'}
                  title={`${group} · Filter projects using ${item} (${matchCount})`}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all ${pillClass}`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${
                      isActive
                        ? 'bg-cyan-400'
                        : isRoleMatch
                          ? 'bg-emerald-500 dark:bg-emerald-400'
                          : dotClass
                    }`}
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] ${
                      isActive
                        ? 'bg-white/20 text-white dark:bg-black/15 dark:text-[#050507]'
                        : 'bg-[#ECEFF4] text-sky-700 dark:bg-[#07080C] dark:text-cyan-300'
                    }`}
                  >
                    {matchCount}
                  </span>
                </motion.button>
              </motion.li>
            );
          }

          return (
            <motion.li
              key={`${group}-${item}`}
              initial={reducedMotion ? false : { opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.2, delay: Math.min(idx * 0.015, 0.25) }}
              whileHover={reducedMotion ? undefined : { y: -2 }}
              data-role-highlighted={isRoleMatch ? 'true' : 'false'}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all ${
                isRoleMatch
                  ? 'border-cyan-600/60 bg-cyan-500/[0.08] text-[#090B10] shadow-sm dark:border-cyan-400/60 dark:bg-cyan-500/[0.11] dark:text-[#F4F6FA]'
                  : `border-[#CFD6E2] bg-white text-[#090B10] shadow-sm shadow-slate-900/[0.03] dark:border-[#232734] dark:bg-[#0C0E13] dark:text-[#F4F6FA] dark:shadow-none ${
                      isSubdued ? 'opacity-55' : ''
                    }`
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  isRoleMatch ? 'bg-emerald-500 dark:bg-emerald-400' : dotClass
                }`}
                aria-hidden="true"
              />
              <span>{item}</span>
            </motion.li>
          );
        })}
      </ul>
    </section>
  );
}
