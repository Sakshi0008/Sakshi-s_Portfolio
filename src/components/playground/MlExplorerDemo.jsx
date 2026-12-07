import { useMemo, useState } from 'react';
import { AlertCircle, Cpu, ExternalLink, Info, Sparkles } from 'lucide-react';
import { ML_CATEGORY_RULES, ML_PRESET_TRANSACTIONS } from '../../data/playgroundData';
import { classifyTransactionIllustrative } from '../../utils/playgroundEngines';

export default function MlExplorerDemo() {
  const [description, setDescription] = useState('Uber airport trip ride');
  const [amount, setAmount] = useState('650');

  const prediction = useMemo(
    () => classifyTransactionIllustrative(description, amount, ML_CATEGORY_RULES),
    [description, amount]
  );

  return (
    <div className="space-y-6">
      {/* Framing Header */}
      <div className="flex flex-col justify-between gap-3 border-b border-[#CFD6E2] pb-4 dark:border-[#232734] sm:flex-row sm:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-cyan-500/35 bg-cyan-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-cyan-900 dark:border-cyan-400/35 dark:bg-cyan-500/15 dark:text-cyan-300">
              Based on Personal Finance Management Platform
            </span>
            <span className="rounded-full border border-amber-500/40 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-amber-800 dark:border-amber-400/40 dark:bg-amber-500/15 dark:text-amber-300">
              Illustrative Client-Side Scoring
            </span>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-[#475569] dark:text-[#9CA3B4] sm:text-sm">
            Demonstrates transaction text tokenization, feature signals, and category explanation. The actual project&apos;s Python ML service uses TF-IDF and Random Forest—this browser explorer is illustrative only and is NOT the trained Random Forest model or live TF-IDF inference.
          </p>
        </div>

        <a
          href="https://github.com/Sakshi0008/Personal-Finance-Assistance"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-[#CFD6E2] bg-[#ECEFF4] px-3 py-1.5 font-mono text-xs font-medium text-[#090B10] transition-colors hover:border-sky-500 hover:text-sky-700 dark:border-[#232734] dark:bg-[#07080C] dark:text-[#F4F6FA] dark:hover:border-cyan-400 dark:hover:text-cyan-300"
        >
          <span>Project Repo</span>
          <ExternalLink className="h-3 w-3" aria-hidden="true" />
        </a>
      </div>

      {/* Inputs + Presets */}
      <div className="space-y-3">
        <div className="grid gap-3 md:grid-cols-12">
          <div className="md:col-span-8">
            <label
              htmlFor="ml-desc-input"
              className="mb-1.5 block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#475569] dark:text-[#9CA3B4]"
            >
              Transaction Description
            </label>
            <input
              id="ml-desc-input"
              type="text"
              maxLength={120}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g. Uber airport trip ride or FreshMart groceries"
              className="w-full rounded-xl border border-[#CFD6E2] bg-[#ECEFF4]/70 px-3.5 py-2.5 text-sm text-[#090B10] placeholder:text-slate-500 focus:border-sky-500 focus:bg-white focus:outline-none dark:border-[#232734] dark:bg-[#07080C] dark:text-[#F4F6FA] dark:focus:border-cyan-400"
            />
          </div>

          <div className="md:col-span-4">
            <label
              htmlFor="ml-amount-input"
              className="mb-1.5 block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#475569] dark:text-[#9CA3B4]"
            >
              Amount (INR ₹)
            </label>
            <input
              id="ml-amount-input"
              type="number"
              min={0}
              max={1000000}
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full rounded-xl border border-[#CFD6E2] bg-[#ECEFF4]/70 px-3.5 py-2.5 font-mono text-sm tabular-nums text-[#090B10] focus:border-sky-500 focus:bg-white focus:outline-none dark:border-[#232734] dark:bg-[#07080C] dark:text-[#F4F6FA] dark:focus:border-cyan-400"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="font-mono text-[11px] text-[#475569] dark:text-[#9CA3B4]">Samples:</span>
          {ML_PRESET_TRANSACTIONS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => {
                setDescription(preset.description);
                setAmount(String(preset.amountInr));
              }}
              className={`rounded-full border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                description.trim().toLowerCase() === preset.description.toLowerCase()
                  ? 'border-cyan-600 bg-cyan-500/15 font-semibold text-sky-900 dark:border-cyan-400/60 dark:text-cyan-200'
                  : 'border-[#CFD6E2] bg-white text-[#475569] hover:border-sky-500/60 hover:text-[#090B10] dark:border-[#232734] dark:bg-[#07080C] dark:text-[#9CA3B4] dark:hover:text-[#F4F6FA]'
              }`}
            >
              {preset.label} (₹{preset.amountInr})
            </button>
          ))}
        </div>
      </div>

      {/* Feature Extraction + Category Scoring */}
      <div className="grid gap-4 lg:grid-cols-12">
        {/* Left: Extracted Tokens & Predicted Category */}
        <div className="space-y-4 lg:col-span-5">
          <div className="rounded-xl border border-[#CFD6E2] bg-[#ECEFF4]/50 p-4 dark:border-[#232734] dark:bg-[#07080C]">
            <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-sky-700 dark:text-cyan-300">
              <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
              <span>1. Tokenization &amp; Extracted Features</span>
            </div>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {prediction.tokens.length > 0 ? (
                prediction.tokens.map((item) => (
                  <span
                    key={item.token}
                    className={`rounded-md border px-2 py-0.5 font-mono text-xs ${
                      item.recognized
                        ? 'border-cyan-600/50 bg-cyan-500/15 font-semibold text-sky-900 dark:border-cyan-400/50 dark:text-cyan-200'
                        : 'border-[#CFD6E2] bg-white text-[#475569] dark:border-[#232734] dark:bg-[#0C0E13] dark:text-[#9CA3B4]'
                    }`}
                  >
                    {item.token}
                  </span>
                ))
              ) : (
                <span className="font-mono text-xs text-[#475569] dark:text-[#9CA3B4]">
                  Enter a description to extract tokens.
                </span>
              )}
            </div>

            <div className="mt-3 flex items-center justify-between rounded-lg border border-[#CFD6E2] bg-white px-3 py-2 font-mono text-xs dark:border-[#232734] dark:bg-[#0C0E13]">
              <span className="text-[#475569] dark:text-[#9CA3B4]">Amount Bucket:</span>
              <span className="font-semibold text-[#090B10] dark:text-[#F4F6FA]">
                {prediction.amountBucket}
              </span>
            </div>
          </div>

          <div
            aria-live="polite"
            className="rounded-xl border border-emerald-500/35 bg-emerald-500/[0.07] p-4 dark:border-emerald-400/30 dark:bg-emerald-500/[0.08]"
          >
            <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>2. Predicted Category (Illustrative)</span>
            </div>
            <p className="mt-2 text-lg font-bold text-[#090B10] dark:text-[#F4F6FA]">
              {prediction.predictedCategory}
            </p>
            <p className="mt-1 font-mono text-xs text-[#475569] dark:text-[#9CA3B4]">
              {prediction.hasLexicalMatch
                ? `Relative lexical score share: ${prediction.topSharePct}% across 5 sample categories`
                : 'No sample category keywords matched this input; showing neutral baseline.'}
            </p>
          </div>
        </div>

        {/* Right: Explainable Category Scoring Bars */}
        <div className="rounded-xl border border-[#CFD6E2] bg-[#ECEFF4]/50 p-4 dark:border-[#232734] dark:bg-[#07080C] lg:col-span-7">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#090B10] dark:text-[#F4F6FA]">
              3. Explainable Category Score Breakdown
            </span>
            <span className="font-mono text-[10px] text-[#475569] dark:text-[#9CA3B4]">
              Illustrative score share (not accuracy)
            </span>
          </div>

          <div className="mt-3 space-y-3">
            {prediction.categoryBreakdown.map((item) => {
              const isWinner =
                prediction.hasLexicalMatch && item.category === prediction.predictedCategory;
              return (
                <div
                  key={item.category}
                  className="rounded-lg border border-[#CFD6E2] bg-white p-3 dark:border-[#232734] dark:bg-[#0C0E13]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                    <span
                      className={`font-semibold ${
                        isWinner
                          ? 'text-emerald-700 dark:text-emerald-300'
                          : 'text-[#090B10] dark:text-[#F4F6FA]'
                      }`}
                    >
                      {item.category}
                    </span>
                    <span className="tabular-nums text-[#475569] dark:text-[#9CA3B4]">
                      score {item.totalScore} ({item.sharePct}%)
                    </span>
                  </div>

                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#ECEFF4] dark:bg-[#171B26]">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        isWinner
                          ? 'bg-gradient-to-r from-emerald-500 to-cyan-400'
                          : 'bg-slate-400 dark:bg-slate-600'
                      }`}
                      style={{ width: `${item.sharePct}%` }}
                    />
                  </div>

                  <p className="mt-1.5 font-mono text-[10px] text-[#475569] dark:text-[#9CA3B4]">
                    {item.matchedTokens.length > 0
                      ? `Matched tokens: ${item.matchedTokens
                          .map((t) => `"${t.token}" (+${t.weight})`)
                          .join(', ')}`
                      : 'No lexical keyword matches'}
                    {item.amountSignal > 0 ? ` · amount range (+${item.amountSignal})` : ''}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Explicit Purpose & Limitations Box */}
      <div className="rounded-xl border border-amber-500/35 bg-amber-500/[0.06] p-4 dark:border-amber-400/25 dark:bg-amber-500/[0.07]">
        <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-amber-800 dark:text-amber-300">
          <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Model Purpose &amp; Explicit Limitations</span>
        </div>
        <ul className="mt-2 grid gap-1.5 text-xs leading-relaxed text-[#475569] dark:text-[#9CA3B4] sm:grid-cols-2">
          <li className="flex items-start gap-1.5">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-700 dark:text-amber-300" aria-hidden="true" />
            <span>
              <strong>Illustrative vs. Backend ML:</strong> The portfolio app simulates scoring via transparent keyword weights; the Python FastAPI service in the project repository uses TF-IDF and Random Forest.
            </span>
          </li>
          <li className="flex items-start gap-1.5">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-700 dark:text-amber-300" aria-hidden="true" />
            <span>
              <strong>No Unverified Metrics:</strong> Unseen merchant abbreviations or ambiguous strings fall back gracefully without inventing accuracy, F1 scores, or production claims.
            </span>
          </li>
        </ul>
      </div>
    </div>
  );
}
