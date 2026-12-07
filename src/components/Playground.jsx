import { Suspense, lazy, useCallback, useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, Database, Search } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { TechCard } from './TechCard';
import { useReducedMotion } from '../hooks/useReducedMotion';

const LazyDsaSearchDemo = lazy(() => import('./playground/DsaSearchDemo'));
const LazyDataPipelineDemo = lazy(() => import('./playground/DataPipelineDemo'));
const LazyMlExplorerDemo = lazy(() => import('./playground/MlExplorerDemo'));

const PLAYGROUND_TABS = [
  {
    id: 'dsa-search',
    label: 'DSA Search Visualizer',
    shortLabel: 'DSA Search',
    tag: 'HashMap + Set',
    icon: Search,
    ready: true,
  },
  {
    id: 'data-processing',
    label: 'Data Processing Explorer',
    shortLabel: 'Data Pipeline',
    tag: 'Tabular Cleaning',
    icon: Database,
    ready: true,
  },
  {
    id: 'ml-explorer',
    label: 'ML Prediction Explorer',
    shortLabel: 'ML Explorer',
    tag: 'Feature Scoring',
    icon: Cpu,
    ready: true,
  },
];

function DemoFallback() {
  return (
    <div className="flex min-h-[280px] items-center justify-center font-mono text-xs text-[#475569] dark:text-[#9CA3B4]">
      Loading interactive demonstration…
    </div>
  );
}

export function Playground() {
  const reducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState('dsa-search');

  const readyTabs = PLAYGROUND_TABS.filter((t) => t.ready);

  const handleTabKeyDown = useCallback(
    (e) => {
      const idx = readyTabs.findIndex((t) => t.id === activeTab);
      if (idx === -1) return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        const next = readyTabs[(idx + 1) % readyTabs.length];
        setActiveTab(next.id);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        const prev = readyTabs[(idx - 1 + readyTabs.length) % readyTabs.length];
        setActiveTab(prev.id);
      } else if (e.key === 'Home') {
        e.preventDefault();
        setActiveTab(readyTabs[0].id);
      } else if (e.key === 'End') {
        e.preventDefault();
        setActiveTab(readyTabs[readyTabs.length - 1].id);
      }
    },
    [activeTab, readyTabs]
  );

  return (
    <section
      id="playground"
      className="border-b border-[#CFD6E2] py-16 dark:border-[#232734] sm:py-20"
    >
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <SectionHeading
          index="04"
          title="Engineering Playground"
          subtitle="Interactive client-side demonstrations grounded in project implementations—step through inverted-index search, tabular processing, and classification logic."
        />

        <div className="mb-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#CFD6E2] bg-white px-3.5 py-1.5 font-mono text-[11px] font-medium text-[#475569] dark:border-[#232734] dark:bg-[#0C0E13] dark:text-[#9CA3B4]">
            <span className="h-2 w-2 rounded-full bg-cyan-500 dark:bg-cyan-400" aria-hidden="true" />
            <span>Client-Side Reference Demos</span>
          </span>
        </div>
      </div>

      {/* Tabbed Switcher */}
      <div
        role="tablist"
        aria-label="Engineering playground demonstrations"
        onKeyDown={handleTabKeyDown}
        className="mb-6 flex flex-wrap gap-2"
      >
        {PLAYGROUND_TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              id={`playground-tab-${tab.id}`}
              role="tab"
              type="button"
              aria-selected={active}
              aria-controls={`playground-panel-${tab.id}`}
              disabled={!tab.ready}
              onClick={() => tab.ready && setActiveTab(tab.id)}
              className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-xs font-medium transition-colors ${
                !tab.ready
                  ? 'cursor-not-allowed border border-dashed border-[#CFD6E2] bg-[#ECEFF4]/60 text-[#475569]/60 dark:border-[#232734] dark:bg-[#07080C] dark:text-[#9CA3B4]/50'
                  : active
                    ? 'text-white dark:text-[#050507]'
                    : 'border border-[#CFD6E2] bg-white text-[#475569] hover:border-sky-500/60 hover:text-[#090B10] dark:border-[#232734] dark:bg-[#0C0E13] dark:text-[#9CA3B4] dark:hover:border-cyan-400/60 dark:hover:text-[#F4F6FA]'
              }`}
            >
              {active ? (
                <motion.span
                  layoutId={reducedMotion ? undefined : 'playground-tab-pill'}
                  transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-slate-900 to-slate-700 dark:from-slate-100 dark:to-slate-300"
                />
              ) : null}
              <Icon className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
              <span className="relative z-10">{tab.label}</span>
              <span
                className={`relative z-10 hidden rounded-full px-1.5 py-0.5 text-[10px] sm:inline-block ${
                  active
                    ? 'bg-white/20 text-white dark:bg-black/15 dark:text-[#050507]'
                    : 'bg-[#ECEFF4] text-[#475569] dark:bg-[#07080C] dark:text-[#9CA3B4]'
                }`}
              >
                {tab.ready ? tab.tag : 'Next'}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Demo Panel */}
      <TechCard tilt={false} className="!rounded-3xl">
        <div className="bg-dot-matrix flex items-center justify-between border-b border-[#CFD6E2] bg-[#ECEFF4]/80 px-5 py-2.5 dark:border-[#232734] dark:bg-[#080A0E]">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
            <span className="font-mono text-[10px] tracking-widest text-[#475569] dark:text-[#9CA3B4]">
              LAB // {activeTab.toUpperCase()}
            </span>
          </div>
          <span className="font-mono text-[10px] text-[#475569] dark:text-[#9CA3B4]">
            Zero backend · Interactive sandbox
          </span>
        </div>

        <div
          id={`playground-panel-${activeTab}`}
          role="tabpanel"
          aria-labelledby={`playground-tab-${activeTab}`}
          className="p-5 sm:p-7"
        >
          <Suspense fallback={<DemoFallback />}>
            {activeTab === 'dsa-search' ? <LazyDsaSearchDemo /> : null}
            {activeTab === 'data-processing' ? <LazyDataPipelineDemo /> : null}
            {activeTab === 'ml-explorer' ? <LazyMlExplorerDemo /> : null}
          </Suspense>
        </div>
      </TechCard>
    </section>
  );
}

export default Playground;
