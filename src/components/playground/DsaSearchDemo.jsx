import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Database,
  ExternalLink,
  Layers,
  Search,
  Sparkles,
} from 'lucide-react';
import { SAMPLE_PRODUCTS, DSA_PRESET_QUERIES } from '../../data/playgroundData';
import { buildInvertedIndex, executeInvertedIndexSearch } from '../../utils/playgroundEngines';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const STEP_LABELS = [
  { id: 'all', label: 'All Steps' },
  { id: '1', label: '1. Tokenize' },
  { id: '2', label: '2. Map Lookup' },
  { id: '3', label: '3. Set Combine' },
  { id: '4', label: '4. Results' },
];

export default function DsaSearchDemo() {
  const reducedMotion = useReducedMotion();
  const [query, setQuery] = useState('wireless headphones');
  const [mode, setMode] = useState('AND');
  const [activeStep, setActiveStep] = useState('all');
  const [showAllTerms, setShowAllTerms] = useState(false);

  const indexBundle = useMemo(() => buildInvertedIndex(SAMPLE_PRODUCTS), []);

  const searchResult = useMemo(
    () => executeInvertedIndexSearch(indexBundle.indexMap, SAMPLE_PRODUCTS, query, mode),
    [indexBundle.indexMap, query, mode]
  );

  const allVocabularyTerms = useMemo(
    () => Array.from(indexBundle.indexMap.keys()).sort(),
    [indexBundle.indexMap]
  );

  const isHighlighted = (stepNum) => activeStep === 'all' || activeStep === stepNum;

  const handleAppendTerm = (term) => {
    setQuery((prev) => {
      const cleaned = prev.trim();
      if (!cleaned) return term;
      const existing = cleaned.toLowerCase().split(/\s+/);
      if (existing.includes(term.toLowerCase())) return prev;
      return `${cleaned} ${term}`;
    });
  };

  return (
    <div className="space-y-6">
      {/* Header & Framing Strip */}
      <div className="flex flex-col justify-between gap-3 border-b border-[#CFD6E2] pb-4 dark:border-[#232734] sm:flex-row sm:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-sky-500/35 bg-sky-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-sky-800 dark:border-cyan-400/35 dark:bg-cyan-500/15 dark:text-cyan-300">
              Based on E-Commerce Product Search Engine
            </span>
            <span className="rounded-full border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-emerald-800 dark:border-emerald-400/35 dark:bg-emerald-500/15 dark:text-emerald-300">
              Live Browser Map + Set Execution
            </span>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-[#475569] dark:text-[#9CA3B4] sm:text-sm">
            Mirrors the inverted-index lookup logic of the Python/Flask project directly in JavaScript using{' '}
            <code className="font-mono text-sky-700 dark:text-cyan-300">Map&lt;term, Set&lt;id&gt;&gt;</code>{' '}
            over a 12-item sample product catalog (client-side reference, not a live Flask backend).
          </p>
        </div>

        <a
          href="https://github.com/Sakshi0008/Ecommerce-Website-Using-DSA"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-[#CFD6E2] bg-[#ECEFF4] px-3 py-1.5 font-mono text-xs font-medium text-[#090B10] transition-colors hover:border-sky-500 hover:text-sky-700 dark:border-[#232734] dark:bg-[#07080C] dark:text-[#F4F6FA] dark:hover:border-cyan-400 dark:hover:text-cyan-300"
        >
          <span>Project Repo</span>
          <ExternalLink className="h-3 w-3" aria-hidden="true" />
        </a>
      </div>

      {/* Controls: Search Input, AND/OR Set Mode, Presets */}
      <div className="space-y-3">
        <div className="flex flex-col gap-3 md:flex-row md:items-end">
          <div className="flex-1">
            <label
              htmlFor="dsa-search-input"
              className="mb-1.5 block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#475569] dark:text-[#9CA3B4]"
            >
              Search Keywords (try multi-word or repeated terms)
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#475569] dark:text-[#9CA3B4]"
                aria-hidden="true"
              />
              <input
                id="dsa-search-input"
                type="text"
                maxLength={100}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="e.g. wireless headphones or running shoes black"
                className="w-full rounded-xl border border-[#CFD6E2] bg-[#ECEFF4]/70 py-2.5 pl-10 pr-20 text-sm text-[#090B10] placeholder:text-slate-500 focus:border-sky-500 focus:bg-white focus:outline-none dark:border-[#232734] dark:bg-[#07080C] dark:text-[#F4F6FA] dark:placeholder:text-slate-500 dark:focus:border-cyan-400"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md border border-[#CFD6E2] bg-white px-2 py-0.5 font-mono text-[10px] text-[#475569] hover:text-[#090B10] dark:border-[#232734] dark:bg-[#0C0E13] dark:text-[#9CA3B4] dark:hover:text-[#F4F6FA]"
                >
                  Clear
                </button>
              ) : null}
            </div>
          </div>

          <div role="group" aria-label="Set operation mode" className="flex shrink-0 flex-col">
            <span className="mb-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#475569] dark:text-[#9CA3B4]">
              Set Operation
            </span>
            <div className="inline-flex rounded-xl border border-[#CFD6E2] bg-[#ECEFF4] p-1 dark:border-[#232734] dark:bg-[#07080C]">
              <button
                type="button"
                aria-pressed={mode === 'AND'}
                onClick={() => setMode('AND')}
                className={`rounded-lg px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
                  mode === 'AND'
                    ? 'bg-[#090B10] text-white dark:bg-slate-100 dark:text-[#050507]'
                    : 'text-[#475569] hover:text-[#090B10] dark:text-[#9CA3B4] dark:hover:text-[#F4F6FA]'
                }`}
              >
                AND (Intersection ∩)
              </button>
              <button
                type="button"
                aria-pressed={mode === 'OR'}
                onClick={() => setMode('OR')}
                className={`rounded-lg px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
                  mode === 'OR'
                    ? 'bg-[#090B10] text-white dark:bg-slate-100 dark:text-[#050507]'
                    : 'text-[#475569] hover:text-[#090B10] dark:text-[#9CA3B4] dark:hover:text-[#F4F6FA]'
                }`}
              >
                OR (Union ∪)
              </button>
            </div>
          </div>
        </div>

        {/* Presets & Step Filter */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-mono text-[11px] text-[#475569] dark:text-[#9CA3B4]">Presets:</span>
            {DSA_PRESET_QUERIES.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setQuery(preset)}
                className={`rounded-full border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                  query.trim().toLowerCase() === preset
                    ? 'border-cyan-600 bg-cyan-500/15 font-semibold text-sky-900 dark:border-cyan-400/60 dark:text-cyan-200'
                    : 'border-[#CFD6E2] bg-white text-[#475569] hover:border-sky-500/60 hover:text-[#090B10] dark:border-[#232734] dark:bg-[#07080C] dark:text-[#9CA3B4] dark:hover:text-[#F4F6FA]'
                }`}
              >
                {preset}
              </button>
            ))}
          </div>

          <div role="group" aria-label="Focus execution step" className="flex flex-wrap items-center gap-1">
            {STEP_LABELS.map((step) => (
              <button
                key={step.id}
                type="button"
                aria-pressed={activeStep === step.id}
                onClick={() => setActiveStep(step.id)}
                className={`rounded-md px-2 py-1 font-mono text-[10px] font-medium transition-colors ${
                  activeStep === step.id
                    ? 'bg-sky-600 text-white dark:bg-cyan-400 dark:text-[#050507]'
                    : 'border border-[#CFD6E2] bg-white text-[#475569] hover:text-[#090B10] dark:border-[#232734] dark:bg-[#07080C] dark:text-[#9CA3B4] dark:hover:text-[#F4F6FA]'
                }`}
              >
                {step.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Step-by-Step Pipeline Trace */}
      <div className="grid gap-4 lg:grid-cols-12">
        {/* Steps 1 to 3 */}
        <div className="space-y-3 lg:col-span-7">
          {/* Step 1: Tokenize */}
          <div
            className={`rounded-xl border p-4 transition-opacity ${
              isHighlighted('1')
                ? 'border-[#CFD6E2] bg-[#ECEFF4]/50 dark:border-[#232734] dark:bg-[#07080C]'
                : 'border-[#CFD6E2]/50 bg-[#ECEFF4]/20 opacity-45 dark:border-[#232734]/50 dark:bg-[#07080C]/40'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-sky-700 dark:text-cyan-300">
                Step 1 · Query Tokenization &amp; Term Deduplication
              </span>
              {searchResult.duplicateQueryTokensRemoved > 0 ? (
                <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] text-emerald-800 dark:text-emerald-300">
                  {searchResult.duplicateQueryTokensRemoved} repeated term skipped
                </span>
              ) : null}
            </div>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {searchResult.queryTokens.length > 0 ? (
                searchResult.queryTokens.map((tok) => (
                  <span
                    key={tok}
                    className="rounded-md border border-[#CFD6E2] bg-white px-2.5 py-1 font-mono text-xs font-medium text-[#090B10] dark:border-[#232734] dark:bg-[#0C0E13] dark:text-[#F4F6FA]"
                  >
                    &quot;{tok}&quot;
                  </span>
                ))
              ) : (
                <span className="font-mono text-xs text-[#475569] dark:text-[#9CA3B4]">
                  Enter one or more keywords above to tokenize.
                </span>
              )}
            </div>
          </div>

          {/* Step 2: HashMap Lookup */}
          <div
            className={`rounded-xl border p-4 transition-opacity ${
              isHighlighted('2')
                ? 'border-[#CFD6E2] bg-[#ECEFF4]/50 dark:border-[#232734] dark:bg-[#07080C]'
                : 'border-[#CFD6E2]/50 bg-[#ECEFF4]/20 opacity-45 dark:border-[#232734]/50 dark:bg-[#07080C]/40'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-sky-700 dark:text-cyan-300">
                Step 2 · Inverted Index Map Lookup
              </span>
              <span className="font-mono text-[11px] tabular-nums text-[#475569] dark:text-[#9CA3B4]">
                {searchResult.indexLookupsCount} Map lookup
                {searchResult.indexLookupsCount === 1 ? '' : 's'} vs.{' '}
                {searchResult.linearScanComparisons} full-scan checks
              </span>
            </div>

            <div className="mt-2.5 space-y-2">
              {searchResult.lookups.length > 0 ? (
                searchResult.lookups.map((entry) => (
                  <div
                    key={entry.term}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#CFD6E2] bg-white px-3 py-2 font-mono text-xs dark:border-[#232734] dark:bg-[#0C0E13]"
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-[#475569] dark:text-[#9CA3B4]">indexMap.get(</span>
                      <span className="font-semibold text-sky-700 dark:text-cyan-300">
                        &quot;{entry.term}&quot;
                      </span>
                      <span className="text-[#475569] dark:text-[#9CA3B4]">)</span>
                      <ArrowRight className="h-3 w-3 text-[#475569] dark:text-[#9CA3B4]" aria-hidden="true" />
                    </div>
                    {entry.found ? (
                      <span className="text-emerald-800 dark:text-emerald-300">
                        Set {'{ '}
                        {entry.docIds.join(', ')}
                        {' }'}
                      </span>
                    ) : (
                      <span className="text-amber-700 dark:text-amber-300">Set {'{ }'} (not indexed)</span>
                    )}
                  </div>
                ))
              ) : (
                <p className="font-mono text-xs text-[#475569] dark:text-[#9CA3B4]">
                  No lookup keys yet.
                </p>
              )}
            </div>
          </div>

          {/* Step 3: Set Operations & Deduplication */}
          <div
            className={`rounded-xl border p-4 transition-opacity ${
              isHighlighted('3')
                ? 'border-[#CFD6E2] bg-[#ECEFF4]/50 dark:border-[#232734] dark:bg-[#07080C]'
                : 'border-[#CFD6E2]/50 bg-[#ECEFF4]/20 opacity-45 dark:border-[#232734]/50 dark:bg-[#07080C]/40'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-sky-700 dark:text-cyan-300">
                Step 3 · {mode === 'AND' ? 'Set Intersection (∩)' : 'Set Union (∪) & Deduplication'}
              </span>
              {searchResult.duplicatesRemovedInCombine > 0 && mode === 'OR' ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-800 dark:text-emerald-300">
                  <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                  <span>
                    {searchResult.duplicatesRemovedInCombine} overlapping match
                    {searchResult.duplicatesRemovedInCombine === 1 ? '' : 'es'} deduplicated
                  </span>
                </span>
              ) : null}
            </div>

            <div className="mt-2.5 flex flex-wrap items-center gap-2 font-mono text-xs">
              <span className="text-[#475569] dark:text-[#9CA3B4]">Unique Result Set:</span>
              {searchResult.matchedIds.length > 0 ? (
                <span className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-2.5 py-1 font-semibold text-emerald-900 dark:border-emerald-400/40 dark:text-emerald-300">
                  Set {'{ '}
                  {searchResult.matchedIds.join(', ')}
                  {' }'}
                </span>
              ) : (
                <span className="rounded-lg border border-[#CFD6E2] bg-white px-2.5 py-1 text-[#475569] dark:border-[#232734] dark:bg-[#0C0E13] dark:text-[#9CA3B4]">
                  Set {'{ }'}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Inverted Index Inspector & Complexity */}
        <div className="space-y-3 lg:col-span-5">
          <div className="rounded-xl border border-[#CFD6E2] bg-[#ECEFF4]/50 p-4 dark:border-[#232734] dark:bg-[#07080C]">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#090B10] dark:text-[#F4F6FA]">
                <Database className="h-3.5 w-3.5 text-sky-700 dark:text-cyan-300" aria-hidden="true" />
                <span>Inverted Index Inspector</span>
              </span>
              <span className="font-mono text-[10px] text-[#475569] dark:text-[#9CA3B4]">
                {indexBundle.vocabularySize} keys · {indexBundle.totalPostings} postings
              </span>
            </div>
            <p className="mt-1.5 text-xs text-[#475569] dark:text-[#9CA3B4]">
              Click any indexed term below to append it to your query:
            </p>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {(showAllTerms ? allVocabularyTerms : allVocabularyTerms.slice(0, 18)).map((term) => {
                const active = searchResult.queryTokens.includes(term);
                const count = indexBundle.indexMap.get(term)?.size || 0;
                return (
                  <button
                    key={term}
                    type="button"
                    onClick={() => handleAppendTerm(term)}
                    className={`rounded-md border px-2 py-0.5 font-mono text-[10px] transition-colors ${
                      active
                        ? 'border-cyan-600 bg-cyan-500/15 font-semibold text-sky-900 dark:border-cyan-400/70 dark:text-cyan-200'
                        : 'border-[#CFD6E2] bg-white text-[#475569] hover:border-sky-500 hover:text-[#090B10] dark:border-[#232734] dark:bg-[#0C0E13] dark:text-[#9CA3B4] dark:hover:border-cyan-400 dark:hover:text-[#F4F6FA]'
                    }`}
                  >
                    {term} ({count})
                  </button>
                );
              })}
            </div>
            {allVocabularyTerms.length > 18 ? (
              <button
                type="button"
                onClick={() => setShowAllTerms((prev) => !prev)}
                className="mt-2.5 font-mono text-[11px] font-medium text-sky-700 hover:underline dark:text-cyan-300"
              >
                {showAllTerms
                  ? 'Show fewer indexed terms'
                  : `Show all ${allVocabularyTerms.length} indexed terms`}
              </button>
            ) : null}
          </div>

          <div className="rounded-xl border border-[#CFD6E2] bg-[#ECEFF4]/50 p-4 dark:border-[#232734] dark:bg-[#07080C]">
            <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#090B10] dark:text-[#F4F6FA]">
              <Layers className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
              <span>Complexity &amp; Trade-Offs</span>
            </div>
            <dl className="mt-2.5 space-y-2 text-xs text-[#475569] dark:text-[#9CA3B4]">
              <div>
                <dt className="font-mono text-[11px] font-semibold text-[#090B10] dark:text-[#F4F6FA]">
                  Query Lookup: O(k + Σ|posting_i|)
                </dt>
                <dd className="mt-0.5 leading-relaxed">
                  Each of the <code className="font-mono">k</code> unique keywords resolves in{' '}
                  <code className="font-mono">O(1)</code> average hash-map lookup time instead of scanning all{' '}
                  <code className="font-mono">N</code> products linearly per keyword.
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] font-semibold text-[#090B10] dark:text-[#F4F6FA]">
                  Index Build: O(N · T) time · O(V + P) space
                </dt>
                <dd className="mt-0.5 leading-relaxed">
                  Upfront indexing stores <code className="font-mono">V</code> unique terms and{' '}
                  <code className="font-mono">P</code> product ID references in memory so subsequent queries read only matched sets.
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      {/* Step 4: Matched Products Output */}
      <div
        aria-live="polite"
        className={`rounded-xl border p-4 transition-opacity ${
          isHighlighted('4')
            ? 'border-[#CFD6E2] bg-[#ECEFF4]/40 dark:border-[#232734] dark:bg-[#07080C]'
            : 'border-[#CFD6E2]/50 bg-[#ECEFF4]/20 opacity-45 dark:border-[#232734]/50 dark:bg-[#07080C]/40'
        }`}
      >
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-sky-700 dark:text-cyan-300">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              Step 4 · Hydrated Matches ({searchResult.matchedProducts.length} of {SAMPLE_PRODUCTS.length})
            </span>
          </span>
        </div>

        {searchResult.matchedProducts.length === 0 ? (
          <div className="rounded-lg border border-dashed border-[#CFD6E2] bg-white p-5 text-center text-xs text-[#475569] dark:border-[#232734] dark:bg-[#0C0E13] dark:text-[#9CA3B4]">
            {searchResult.queryTokens.length === 0
              ? 'Type a keyword or pick a preset query above to run an inverted-index search.'
              : mode === 'AND'
                ? 'No single product contains all query terms together. Switch to OR (Union) or adjust keywords.'
                : 'No products in the 12-item sample catalog match those keywords.'}
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {searchResult.matchedProducts.map((product) => (
              <motion.div
                key={product.id}
                layout={!reducedMotion}
                className="rounded-xl border border-[#CFD6E2] bg-white p-3.5 dark:border-[#232734] dark:bg-[#0C0E13]"
              >
                <div className="flex items-center justify-between gap-2 font-mono text-[10px] text-[#475569] dark:text-[#9CA3B4]">
                  <span>ID #{product.id}</span>
                  <span>{product.category}</span>
                </div>
                <h3 className="mt-1 text-sm font-semibold text-[#090B10] dark:text-[#F4F6FA]">
                  {product.name}
                </h3>
                <p className="mt-1 font-mono text-xs text-emerald-700 dark:text-emerald-300">
                  ₹{product.priceInr.toLocaleString('en-IN')}
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1">
                  {product.keywords.map((kw) => {
                    const hit = searchResult.queryTokens.includes(kw);
                    return (
                      <span
                        key={kw}
                        className={`rounded px-1.5 py-0.5 font-mono text-[10px] ${
                          hit
                            ? 'bg-cyan-500/20 font-semibold text-sky-900 dark:text-cyan-200'
                            : 'bg-[#ECEFF4] text-[#475569] dark:bg-[#07080C] dark:text-[#9CA3B4]'
                        }`}
                      >
                        {kw}
                      </span>
                    );
                  })}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
