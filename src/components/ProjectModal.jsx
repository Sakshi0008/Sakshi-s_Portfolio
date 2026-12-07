import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github, Images, X } from 'lucide-react';
import { TodoLink, TodoText } from './TodoHelpers';
import { filterVisibleItems, shouldRenderValue } from '../utils/todo';
import { PROJECT_MEDIA } from '../data/projectMedia';
import { getCategoryTheme } from '../utils/domainStyles';
import { useReducedMotion } from '../hooks/useReducedMotion';

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function ProjectModal({ project, onClose }) {
  const modalRef = useRef(null);
  const closeBtnRef = useRef(null);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    setActiveImageIdx(0);
  }, [project]);

  useEffect(() => {
    if (!project) return undefined;

    const previouslyFocused = document.activeElement;
    closeBtnRef.current?.focus();

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }

      if (e.key === 'Tab' && modalRef.current) {
        const focusables = Array.from(
          modalRef.current.querySelectorAll(FOCUSABLE_SELECTOR)
        ).filter((el) => el.offsetParent !== null || el === document.activeElement);

        if (focusables.length === 0) {
          e.preventDefault();
          return;
        }

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === first || !modalRef.current.contains(document.activeElement)) {
            e.preventDefault();
            last.focus();
          }
        } else if (document.activeElement === last || !modalRef.current.contains(document.activeElement)) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      if (previouslyFocused && typeof previouslyFocused.focus === 'function') {
        previouslyFocused.focus();
      }
    };
  }, [project, onClose]);

  if (!project) return null;

  const mediaList = PROJECT_MEDIA[project.id] || [];
  const activeMedia = mediaList[activeImageIdx] || mediaList[0] || null;
  const visibleStack = filterVisibleItems(project.stack || []);
  const showProblem = shouldRenderValue(project.problem);
  const showBuilt = shouldRenderValue(project.whatIBuilt);
  const showDesc = shouldRenderValue(project.description);
  const showResult = Boolean(project.result) && shouldRenderValue(project.result);
  const showContext = Boolean(project.context) && shouldRenderValue(project.context);
  const showRepo = Boolean(project.repoUrl) && shouldRenderValue(project.repoUrl);
  const showLive = Boolean(project.liveUrl) && shouldRenderValue(project.liveUrl);
  const showLinks = showRepo || showLive;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <motion.div
        ref={modalRef}
        initial={{ opacity: 0, scale: 0.97, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.22, ease: 'easeOut' }}
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xl border border-[#CFD6E2] bg-white p-6 shadow-2xl dark:border-[#232734] dark:bg-[#0C0E13] sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#CFD6E2] pb-4 dark:border-[#232734]">
          <div>
            <div className="mb-2 flex flex-wrap items-center gap-2">
              {project.isFeatured ? (
                <span className="rounded border border-emerald-500/35 bg-emerald-500/10 px-2 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-800 dark:border-emerald-400/40 dark:bg-emerald-500/15 dark:text-emerald-300">
                  Featured
                </span>
              ) : null}
              {(project.categories || []).map((cat) => (
                <span
                  key={cat}
                  className={`rounded border px-2 py-0.5 font-mono text-[11px] font-medium ${
                    getCategoryTheme(cat).pill
                  }`}
                >
                  {cat}
                </span>
              ))}
            </div>
            <h3
              id="project-modal-title"
              className="text-xl font-bold tracking-tight text-[#090B10] dark:text-[#F4F6FA] sm:text-2xl"
            >
              {project.title}
            </h3>
            {showContext ? (
              <div className="mt-1">
                <TodoText
                  value={project.context}
                  className="font-mono text-xs text-sky-700 dark:text-cyan-300"
                />
              </div>
            ) : null}
          </div>

          <motion.button
            ref={closeBtnRef}
            whileTap={{ scale: 0.92 }}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#CFD6E2] bg-[#ECEFF4] text-[#090B10] transition-colors hover:border-slate-500 dark:border-[#232734] dark:bg-[#07080C] dark:text-[#F4F6FA] dark:hover:border-slate-400"
          >
            <X className="h-4 w-4" />
          </motion.button>
        </div>

        {/* Project Dashboard Preview with Nothing-Inspired Hardware Frame & Wipe Reveal */}
        {activeMedia ? (
          <div className="mt-5 overflow-hidden rounded-xl border border-[#CFD6E2] bg-[#ECEFF4] dark:border-[#232734] dark:bg-[#050507]">
            <div className="bg-dot-matrix flex flex-wrap items-center justify-between gap-2 border-b border-[#CFD6E2] bg-white/90 px-3.5 py-2 dark:border-[#232734] dark:bg-[#0B0D13]">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium text-[#475569] dark:text-[#9CA3B4]">
                <span className="h-1.5 w-1.5 rounded-full bg-red-500" aria-hidden="true" />
                <Images className="h-3.5 w-3.5 text-sky-600 dark:text-cyan-300" aria-hidden="true" />
                <span>{activeMedia.label}</span>
              </span>

              {mediaList.length > 1 ? (
                <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Dashboard views">
                  {mediaList.map((item, idx) => {
                    const active = idx === activeImageIdx;
                    return (
                      <motion.button
                        key={item.src}
                        whileTap={{ scale: 0.95 }}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveImageIdx(idx)}
                        className={
                          active
                            ? 'rounded border border-slate-900 bg-slate-900 px-2.5 py-1 font-mono text-[11px] font-semibold text-white dark:border-slate-200 dark:bg-slate-100 dark:text-[#050507]'
                            : 'rounded border border-[#CFD6E2] bg-white px-2.5 py-1 font-mono text-[11px] text-[#475569] hover:border-slate-500 dark:border-[#232734] dark:bg-[#0C0E13] dark:text-[#9CA3B4] dark:hover:text-[#F4F6FA]'
                        }
                      >
                        {item.label}
                      </motion.button>
                    );
                  })}
                </div>
              ) : null}
            </div>

            <div className="overflow-hidden p-2 sm:p-3">
              <motion.img
                key={activeMedia.src}
                src={activeMedia.src}
                alt={activeMedia.alt}
                width={activeMedia.width}
                height={activeMedia.height}
                loading="lazy"
                decoding="async"
                initial={
                  reducedMotion
                    ? false
                    : { opacity: 0.3, clipPath: 'inset(0 0 100% 0)', filter: 'blur(6px)' }
                }
                animate={
                  reducedMotion
                    ? undefined
                    : { opacity: 1, clipPath: 'inset(0 0 0% 0)', filter: 'blur(0px)' }
                }
                transition={{ duration: 0.38, ease: 'easeOut' }}
                className="max-h-[360px] w-full rounded-lg object-contain"
              />
            </div>
          </div>
        ) : null}

        <dl className="mt-5 space-y-5 text-sm">
          {showProblem ? (
            <div>
              <dt className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-700 dark:text-cyan-300">
                Problem
              </dt>
              <dd className="mt-1.5">
                <TodoText
                  value={project.problem}
                  className="leading-relaxed text-[#090B10] dark:text-[#F4F6FA]"
                />
              </dd>
            </div>
          ) : null}

          {showBuilt ? (
            <div>
              <dt className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                What I Built
              </dt>
              <dd className="mt-1.5">
                <TodoText
                  value={project.whatIBuilt}
                  className="leading-relaxed text-[#475569] dark:text-[#9CA3B4]"
                />
              </dd>
            </div>
          ) : null}

          {!showBuilt && showDesc ? (
            <div>
              <dt className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                Overview
              </dt>
              <dd className="mt-1.5">
                <TodoText
                  value={project.description}
                  className="leading-relaxed text-[#475569] dark:text-[#9CA3B4]"
                />
              </dd>
            </div>
          ) : null}

          {showResult ? (
            <div>
              <dt className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                Outcome
              </dt>
              <dd className="mt-1.5">
                <TodoText
                  value={project.result}
                  className="font-medium text-emerald-700 dark:text-emerald-300"
                />
              </dd>
            </div>
          ) : null}
        </dl>

        {visibleStack.length > 0 ? (
          <div className="mt-6">
            <h4 className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#475569] dark:text-[#9CA3B4]">
              Tech Stack
            </h4>
            <ul className="flex flex-wrap gap-2" aria-label={`${project.title} tech stack`}>
              {visibleStack.map((tech) => (
                <li
                  key={tech}
                  className="rounded border border-[#CFD6E2] bg-[#ECEFF4] px-2.5 py-1 font-mono text-xs text-[#090B10] dark:border-[#232734] dark:bg-[#07080C] dark:text-[#F4F6FA]"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {showLinks ? (
          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#CFD6E2] pt-5 dark:border-[#232734]">
            {showRepo ? (
              <TodoLink
                href={project.repoUrl}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#CFD6E2] bg-[#ECEFF4] px-4 py-2 text-xs font-semibold text-[#090B10] transition-all hover:border-slate-500 active:scale-95 dark:border-[#232734] dark:bg-[#07080C] dark:text-[#F4F6FA] dark:hover:border-slate-400"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>View Repository</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </TodoLink>
            ) : null}

            {showLive ? (
              <TodoLink
                href={project.liveUrl}
                className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-slate-900 to-slate-700 px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-95 dark:from-slate-100 dark:to-slate-300 dark:text-[#050507]"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span>Live Demo</span>
              </TodoLink>
            ) : null}
          </div>
        ) : null}
      </motion.div>
    </div>
  );
}

export default ProjectModal;
