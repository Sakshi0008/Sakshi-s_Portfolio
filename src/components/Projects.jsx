import { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Github,
  Images,
  LayoutGrid,
  Maximize2,
  Pause,
  Play,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { TodoLink, TodoText } from './TodoHelpers';
import { TechCard } from './TechCard';
import { filterVisibleItems, shouldRenderValue } from '../utils/todo';
import { getCategoryTheme } from '../utils/domainStyles';
import { PROJECT_MEDIA } from '../data/projectMedia';
import {
  getProjectRoleRelevance,
  getRoleLensById,
  getRoleScopedProjects,
} from '../data/roleLens';
import { normalizeSkillName } from './Skills';
import { useReducedMotion } from '../hooks/useReducedMotion';

const LazyProjectModal = lazy(() => import('./ProjectModal'));

function ProjectCard({
  project,
  onSelect,
  isSlide = false,
  isDuplicate = false,
  index = 0,
  roleRelevance = null,
}) {
  const showProblem = shouldRenderValue(project.problem);
  const showBuilt = shouldRenderValue(project.whatIBuilt || project.description);
  const builtText = project.whatIBuilt || project.description;
  const showContext = Boolean(project.context) && shouldRenderValue(project.context);
  const visibleStack = filterVisibleItems(project.stack || []);
  const previewStack = visibleStack.slice(0, 5);
  const extraCount = visibleStack.length - previewStack.length;
  const showRepo = shouldRenderValue(project.repoUrl);
  const primaryCat = project.categories?.[0] || 'Backend';
  const topGradient = getCategoryTheme(primaryCat).bar;
  const mediaList = PROJECT_MEDIA[project.id] || [];

  return (
    <TechCard
      as="article"
      delay={0}
      className={`flex flex-col justify-between !rounded-3xl ${
        isSlide ? 'w-[86vw] shrink-0 sm:w-[25rem] lg:w-[27rem]' : ''
      }`}
    >
      <div className={`h-1 w-full bg-gradient-to-r ${topGradient}`} aria-hidden="true" />

      {/* Compact Hardware Header Strip */}
      <div className="bg-dot-matrix flex items-center justify-between border-b border-[#CFD6E2]/80 bg-[#ECEFF4]/80 px-5 py-2.5 dark:border-[#232734] dark:bg-[#080A0E]">
        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-red-500" aria-hidden="true" />
          <span className="font-mono text-[10px] tracking-widest text-[#475569] dark:text-[#9CA3B4]">
            PRJ // {String(index + 1).padStart(2, '0')}
          </span>
        </div>

        <button
          type="button"
          tabIndex={isDuplicate ? -1 : undefined}
          onClick={() => onSelect(project)}
          aria-label={`Open ${project.title} dashboard visuals and details`}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#CFD6E2] bg-white px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#090B10] transition-colors hover:border-sky-500 hover:text-sky-700 dark:border-[#232734] dark:bg-[#0C0E13] dark:text-slate-200 dark:hover:border-cyan-400 dark:hover:text-cyan-300"
        >
          <Images className="h-3 w-3 text-sky-600 dark:text-cyan-300" aria-hidden="true" />
          <span>{mediaList.length > 1 ? `${mediaList.length} UI views` : 'UI preview'}</span>
        </button>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {project.isFeatured ? (
                <span className="rounded-full border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-800 dark:border-emerald-400/35 dark:bg-emerald-500/15 dark:text-emerald-300">
                  Featured
                </span>
              ) : null}
              {(project.categories || []).map((cat) => (
                <span
                  key={cat}
                  className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium ${
                    getCategoryTheme(cat).pill
                  }`}
                >
                  {cat}
                </span>
              ))}
            </div>

            <motion.button
              whileTap={{ scale: 0.94 }}
              type="button"
              tabIndex={isDuplicate ? -1 : undefined}
              onClick={() => onSelect(project)}
              aria-label={`Inspect details for ${project.title}`}
              className="inline-flex items-center gap-1 rounded-full border border-[#CFD6E2] bg-[#ECEFF4] px-2.5 py-1 font-mono text-[10px] text-[#090B10] transition-colors hover:border-slate-500 dark:border-[#232734] dark:bg-[#07080C] dark:text-slate-200 dark:hover:border-slate-400"
            >
              <Maximize2 className="h-3 w-3" aria-hidden="true" />
              <span>Details</span>
            </motion.button>
          </div>

          <h3 className="text-lg font-bold tracking-tight text-[#090B10] dark:text-[#F4F6FA]">
            <button
              type="button"
              tabIndex={isDuplicate ? -1 : undefined}
              onClick={() => onSelect(project)}
              className="text-left transition-colors hover:text-sky-700 dark:hover:text-cyan-300"
            >
              {project.title}
            </button>
          </h3>

          {showContext ? (
            <div className="mt-1">
              <TodoText
                value={project.context}
                className="font-mono text-xs text-sky-700 dark:text-cyan-300"
              />
            </div>
          ) : null}

          {(showProblem || showBuilt) ? (
            <dl className="mt-3.5 space-y-2.5 text-xs sm:text-sm">
              {showProblem ? (
                <div>
                  <dt className="font-mono text-[10px] font-semibold uppercase tracking-wider text-sky-700 dark:text-cyan-300">
                    Problem
                  </dt>
                  <dd className="mt-0.5">
                    <TodoText
                      value={project.problem}
                      className="line-clamp-2 leading-relaxed text-[#475569] dark:text-[#9CA3B4]"
                    />
                  </dd>
                </div>
              ) : null}

              {showBuilt ? (
                <div>
                  <dt className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                    What I Built
                  </dt>
                  <dd className="mt-0.5">
                    <TodoText
                      value={builtText}
                      className="line-clamp-3 leading-relaxed text-[#090B10]/85 dark:text-[#F4F6FA]/85"
                    />
                  </dd>
                </div>
              ) : null}
            </dl>
          ) : null}

          {roleRelevance ? (
            <div className="mt-3.5 rounded-xl border border-cyan-500/30 bg-cyan-500/[0.06] px-3 py-2.5 dark:border-cyan-400/25 dark:bg-cyan-500/[0.07]">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-sky-800 dark:text-cyan-300">
                Why this project is relevant
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#090B10]/90 dark:text-[#F4F6FA]/90">
                {roleRelevance}
              </p>
            </div>
          ) : null}

          {previewStack.length > 0 ? (
            <ul
              className="mt-4 flex flex-wrap gap-1.5"
              aria-label={`${project.title} tech stack`}
            >
              {previewStack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-[#CFD6E2] bg-[#ECEFF4] px-2.5 py-0.5 font-mono text-[10px] text-[#090B10] dark:border-[#232734] dark:bg-[#07080C] dark:text-[#F4F6FA]"
                >
                  {tech}
                </li>
              ))}
              {extraCount > 0 ? (
                <li className="rounded-full border border-[#CFD6E2] bg-[#ECEFF4] px-2.5 py-0.5 font-mono text-[10px] text-[#475569] dark:border-[#232734] dark:bg-[#07080C] dark:text-[#9CA3B4]">
                  +{extraCount}
                </li>
              ) : null}
            </ul>
          ) : null}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#CFD6E2] pt-4 dark:border-[#232734]">
          {showRepo ? (
            <TodoLink
              href={project.repoUrl}
              tabIndex={isDuplicate ? -1 : undefined}
              className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-sky-700 hover:underline dark:text-cyan-300"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Code</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </TodoLink>
          ) : (
            <span />
          )}

          <button
            type="button"
            tabIndex={isDuplicate ? -1 : undefined}
            onClick={() => onSelect(project)}
            className="font-mono text-xs font-medium text-[#475569] transition-colors hover:text-sky-700 dark:text-[#9CA3B4] dark:hover:text-cyan-300"
          >
            View UI &amp; details →
          </button>
        </div>
      </div>
    </TechCard>
  );
}

export function Projects({
  featuredProjects,
  otherProjects,
  selectedRole = null,
  onClearRole,
  selectedSkill,
  onClearSkill,
}) {
  const reducedMotion = useReducedMotion();

  const allProjects = useMemo(
    () => [
      ...featuredProjects.map((p) => ({ ...p, isFeatured: true })),
      ...otherProjects.map((p) => ({ ...p, isFeatured: false })),
    ],
    [featuredProjects, otherProjects]
  );

  const activeRoleConfig = useMemo(() => getRoleLensById(selectedRole), [selectedRole]);

  const roleScopedProjects = useMemo(
    () => getRoleScopedProjects(allProjects, selectedRole),
    [allProjects, selectedRole]
  );

  const categories = useMemo(() => {
    const set = new Set(['All']);
    roleScopedProjects.forEach((p) => {
      (p.categories || []).forEach((c) => set.add(c));
    });
    return Array.from(set);
  }, [roleScopedProjects]);

  const [activeCategory, setActiveCategory] = useState('All');
  const [viewAll, setViewAll] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [isRevolving, setIsRevolving] = useState(true);
  const [isPaused, setIsPaused] = useState(false);

  const trackRef = useRef(null);
  const touchResumeTimerRef = useRef(null);

  useEffect(() => {
    setActiveCategory('All');
  }, [selectedRole]);

  const filteredProjects = useMemo(() => {
    return roleScopedProjects.filter((p) => {
      const matchesCategory =
        activeCategory === 'All' || (p.categories || []).includes(activeCategory);
      if (!matchesCategory) return false;
      if (!selectedSkill) return true;
      const norm = normalizeSkillName(selectedSkill);
      return (p.stack || []).some((tech) => {
        const tNorm = normalizeSkillName(tech);
        return tNorm === norm || tNorm.includes(norm) || norm.includes(tNorm);
      });
    });
  }, [roleScopedProjects, activeCategory, selectedSkill]);

  const loopItems = useMemo(() => {
    if (filteredProjects.length <= 1) {
      return filteredProjects.map((p, idx) => ({ project: p, idx, copy: 0 }));
    }
    return [
      ...filteredProjects.map((p, idx) => ({ project: p, idx, copy: 0 })),
      ...filteredProjects.map((p, idx) => ({ project: p, idx, copy: 1 })),
    ];
  }, [filteredProjects]);

  useEffect(() => {
    if (trackRef.current) {
      trackRef.current.scrollLeft = 0;
    }
  }, [activeCategory, selectedSkill, selectedRole, viewAll]);

  useEffect(() => {
    return () => {
      if (touchResumeTimerRef.current) {
        window.clearTimeout(touchResumeTimerRef.current);
      }
    };
  }, []);

  // Continuous seamless cyclic horizontal revolution via requestAnimationFrame
  useEffect(() => {
    if (
      reducedMotion ||
      !isRevolving ||
      isPaused ||
      viewAll ||
      selectedProject !== null ||
      filteredProjects.length <= 1
    ) {
      return undefined;
    }

    let rafId;
    let lastTime = performance.now();
    const speedPxPerSec = 44;

    const tick = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const track = trackRef.current;
      if (track) {
        const halfWidth = track.scrollWidth / 2;
        if (halfWidth > 0) {
          let next = track.scrollLeft + speedPxPerSec * dt;
          if (next >= halfWidth) {
            next -= halfWidth;
          }
          track.scrollLeft = next;
        }
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [
    reducedMotion,
    isRevolving,
    isPaused,
    viewAll,
    selectedProject,
    filteredProjects.length,
  ]);

  const nudgeTrack = useCallback(
    (direction) => {
      const track = trackRef.current;
      if (!track || filteredProjects.length <= 1) return;
      const halfWidth = track.scrollWidth / 2;
      const step = Math.min(430, track.clientWidth * 0.78);
      let next = track.scrollLeft + direction * step;
      if (next < 0) next += halfWidth;
      if (next >= halfWidth) next -= halfWidth;
      track.scrollTo({
        left: next,
        behavior: reducedMotion ? 'auto' : 'smooth',
      });
    },
    [filteredProjects.length, reducedMotion]
  );

  const handleKeyDown = useCallback(
    (e) => {
      if (viewAll) return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        nudgeTrack(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        nudgeTrack(-1);
      }
    },
    [viewAll, nudgeTrack]
  );

  const handleTouchStart = useCallback(() => {
    if (touchResumeTimerRef.current) {
      window.clearTimeout(touchResumeTimerRef.current);
    }
    setIsPaused(true);
  }, []);

  // Delay resuming auto-revolve so mobile momentum scrolling glides smoothly to rest
  const handleTouchEnd = useCallback(() => {
    if (touchResumeTimerRef.current) {
      window.clearTimeout(touchResumeTimerRef.current);
    }
    touchResumeTimerRef.current = window.setTimeout(() => {
      setIsPaused(false);
    }, 1200);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedProject(null);
  }, []);

  return (
    <section
      id="projects"
      className="border-b border-[#CFD6E2] py-16 dark:border-[#232734] sm:py-20"
    >
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <SectionHeading index="02" title="Projects" />

        <div className="mb-10 flex items-center gap-2">
          <motion.button
            whileTap={{ scale: 0.95 }}
            type="button"
            onClick={() => setViewAll((prev) => !prev)}
            aria-pressed={viewAll}
            className="inline-flex items-center gap-2 rounded-full border border-[#CFD6E2] bg-white px-4 py-2 font-mono text-xs font-medium text-[#090B10] shadow-sm transition-colors hover:border-slate-500 dark:border-[#232734] dark:bg-[#0C0E13] dark:text-[#F4F6FA] dark:hover:border-slate-400"
          >
            <LayoutGrid
              className="h-3.5 w-3.5 text-sky-700 dark:text-cyan-300"
              aria-hidden="true"
            />
            <span>
              {viewAll ? 'Revolving view' : `View all (${filteredProjects.length})`}
            </span>
          </motion.button>
        </div>
      </div>

      {/* Category + Active Skill Filter Bar */}
      <div
        role="group"
        aria-label="Filter projects by category"
        className="mb-7 flex flex-wrap items-center justify-between gap-4"
      >
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 inline-flex items-center gap-1.5 font-mono text-xs text-[#475569] dark:text-[#9CA3B4]">
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Domain:</span>
          </span>
          {categories.map((cat) => {
            const active = activeCategory === cat;
            return (
              <motion.button
                key={cat}
                whileTap={{ scale: 0.95 }}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveCategory(cat)}
                className={
                  active
                    ? 'rounded-full border border-slate-900 bg-gradient-to-r from-slate-900 to-slate-700 px-3.5 py-1.5 font-mono text-xs font-semibold text-white shadow-sm dark:border-slate-200 dark:from-slate-100 dark:to-slate-300 dark:text-[#050507]'
                    : 'rounded-full border border-[#CFD6E2] bg-white px-3.5 py-1.5 font-mono text-xs font-medium text-[#475569] transition-colors hover:border-slate-500 hover:text-[#090B10] dark:border-[#232734] dark:bg-[#0C0E13] dark:text-[#9CA3B4] dark:hover:border-slate-400 dark:hover:text-[#F4F6FA]'
                }
              >
                {cat}
              </motion.button>
            );
          })}

          {activeRoleConfig && onClearRole ? (
            <motion.button
              whileTap={{ scale: 0.95 }}
              type="button"
              onClick={onClearRole}
              aria-label={`Clear ${activeRoleConfig.label} role lens`}
              className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/15 px-3.5 py-1.5 font-mono text-xs font-semibold text-emerald-900 transition-colors hover:bg-emerald-500/25 dark:border-emerald-400/40 dark:text-emerald-300"
            >
              <span>Role: {activeRoleConfig.shortLabel}</span>
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </motion.button>
          ) : null}

          {selectedSkill ? (
            <motion.button
              whileTap={{ scale: 0.95 }}
              type="button"
              onClick={onClearSkill}
              className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/40 bg-cyan-500/15 px-3.5 py-1.5 font-mono text-xs font-semibold text-cyan-900 transition-colors hover:bg-cyan-500/25 dark:border-cyan-400/40 dark:text-cyan-300"
            >
              <span>Skill: {selectedSkill}</span>
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </motion.button>
          ) : null}
        </div>

        {!viewAll && filteredProjects.length > 1 ? (
          <div className="flex items-center gap-2">
            {!reducedMotion ? (
              <motion.button
                whileTap={{ scale: 0.92 }}
                type="button"
                onClick={() => setIsRevolving((prev) => !prev)}
                aria-label={isRevolving ? 'Pause project motion' : 'Resume project motion'}
                title={isRevolving ? 'Pause motion' : 'Resume motion'}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#CFD6E2] bg-white text-[#090B10] transition-colors hover:border-slate-500 dark:border-[#232734] dark:bg-[#0C0E13] dark:text-[#F4F6FA]"
              >
                {isRevolving ? (
                  <Pause className="h-3.5 w-3.5" />
                ) : (
                  <Play className="h-3.5 w-3.5" />
                )}
              </motion.button>
            ) : null}

            <motion.button
              whileTap={{ scale: 0.92 }}
              type="button"
              onClick={() => nudgeTrack(-1)}
              aria-label="Scroll projects left"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#CFD6E2] bg-white text-[#090B10] transition-colors hover:border-slate-500 dark:border-[#232734] dark:bg-[#0C0E13] dark:text-[#F4F6FA]"
            >
              <ChevronLeft className="h-4 w-4" />
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.92 }}
              type="button"
              onClick={() => nudgeTrack(1)}
              aria-label="Scroll projects right"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#CFD6E2] bg-white text-[#090B10] transition-colors hover:border-slate-500 dark:border-[#232734] dark:bg-[#0C0E13] dark:text-[#F4F6FA]"
            >
              <ChevronRight className="h-4 w-4" />
            </motion.button>
          </div>
        ) : null}
      </div>

      {/* Empty State */}
      {filteredProjects.length === 0 ? (
        <div className="rounded-3xl border border-[#CFD6E2] bg-white p-8 text-center dark:border-[#232734] dark:bg-[#0C0E13]">
          <p className="text-sm text-[#475569] dark:text-[#9CA3B4]">
            No projects match the active filter combination
            {activeRoleConfig ? (
              <>
                {' '}
                (<span className="font-mono">{activeRoleConfig.label}</span>
                {activeCategory !== 'All' ? ` + ${activeCategory}` : ''}
                {selectedSkill ? ` + ${selectedSkill}` : ''})
              </>
            ) : (
              <>
                {' '}
                (<span className="font-mono">{activeCategory}</span>
                {selectedSkill ? ` + ${selectedSkill}` : ''})
              </>
            )}
            .
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveCategory('All');
              if (onClearSkill) onClearSkill();
              if (onClearRole) onClearRole();
            }}
            className="mt-4 rounded-full bg-slate-900 px-5 py-2 font-mono text-xs font-semibold text-white dark:bg-slate-100 dark:text-[#050507]"
          >
            Reset filters
          </button>
        </div>
      ) : viewAll ? (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          {filteredProjects.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelect={setSelectedProject}
              index={idx}
              roleRelevance={getProjectRoleRelevance(selectedRole, project.id)}
            />
          ))}
        </div>
      ) : (
        <div
          role="region"
          aria-label="Projects showcase"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative focus:outline-none"
        >
          <div
            ref={trackRef}
            className="no-scrollbar flex gap-5 overflow-x-auto pb-3 pt-1"
          >
            {loopItems.map(({ project, idx, copy }) =>
              copy === 1 ? (
                <div
                  key={`${project.id}-${copy}`}
                  aria-hidden="true"
                  ref={(node) => {
                    if (node) node.setAttribute('inert', '');
                  }}
                  className="flex shrink-0"
                >
                  <ProjectCard
                    project={project}
                    onSelect={setSelectedProject}
                    isSlide
                    isDuplicate
                    index={idx}
                    roleRelevance={getProjectRoleRelevance(selectedRole, project.id)}
                  />
                </div>
              ) : (
                <ProjectCard
                  key={`${project.id}-${copy}`}
                  project={project}
                  onSelect={setSelectedProject}
                  isSlide
                  isDuplicate={false}
                  index={idx}
                  roleRelevance={getProjectRoleRelevance(selectedRole, project.id)}
                />
              )
            )}
          </div>
        </div>
      )}

      {selectedProject ? (
        <Suspense fallback={null}>
          <LazyProjectModal
            project={selectedProject}
            onClose={handleCloseModal}
          />
        </Suspense>
      ) : null}
    </section>
  );
}
