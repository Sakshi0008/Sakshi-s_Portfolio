const CATEGORY_THEME = {
  Backend: {
    pill: 'border-blue-500/35 bg-blue-500/10 text-blue-700 dark:border-blue-400/35 dark:bg-blue-500/15 dark:text-blue-300',
    bar: 'from-blue-500 to-sky-400',
  },
  'AI/ML': {
    pill: 'border-cyan-500/35 bg-cyan-500/10 text-cyan-800 dark:border-cyan-400/35 dark:bg-cyan-500/15 dark:text-cyan-300',
    bar: 'from-cyan-400 to-teal-400',
  },
  Security: {
    pill: 'border-emerald-500/35 bg-emerald-500/10 text-emerald-800 dark:border-emerald-400/35 dark:bg-emerald-500/15 dark:text-emerald-300',
    bar: 'from-emerald-400 to-cyan-400',
  },
  Frontend: {
    pill: 'border-amber-500/35 bg-amber-500/10 text-amber-800 dark:border-amber-400/35 dark:bg-amber-500/15 dark:text-amber-300',
    bar: 'from-amber-400 to-orange-400',
  },
};

const DEFAULT_THEME = {
  pill: 'border-slate-300 bg-slate-100 text-slate-700 dark:border-[#1E2F57] dark:bg-[#070B1A] dark:text-[#94A3C0]',
  bar: 'from-blue-500 to-cyan-400',
};

export function getCategoryTheme(category) {
  return CATEGORY_THEME[category] || DEFAULT_THEME;
}

export function handleCardSpotlight(e) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
}
