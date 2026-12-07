import { useEffect, useMemo, useRef, useState } from 'react';
import { AlertCircle, Check, Copy, ExternalLink, Filter, Table2 } from 'lucide-react';
import { SAMPLE_STUDENT_RECORDS, SUBJECT_COLUMNS } from '../../data/playgroundData';
import { runTabularPipeline } from '../../utils/playgroundEngines';

const STAGES = [
  { id: 'raw', label: '1. Raw Records', desc: 'Unvalidated sample student entries containing whitespace, mixed casing, string numbers, missing cells, and one duplicate ID.' },
  { id: 'cleaned', label: '2. Clean & Validate', desc: 'Trimmed strings, uppercase registration IDs, duplicate removal, numeric coercion, and configurable missing-value handling.' },
  { id: 'derived', label: '3. Derived Metrics', desc: 'Per-student subject average, strongest subject, weakest subject, and performance-band label calculated deterministically.' },
  { id: 'grouped', label: '4. Group & Export', desc: 'Aggregated by performance band and subject cohort alongside formatted JSON and CSV export previews.' },
];

export default function DataPipelineDemo() {
  const [stage, setStage] = useState('raw');
  const [missingStrategy, setMissingStrategy] = useState('impute_mean');
  const [exportFormat, setExportFormat] = useState('json');
  const [copyStatus, setCopyStatus] = useState('idle'); // 'idle' | 'copied' | 'selected' | 'error'
  const exportPreRef = useRef(null);
  const copyTimerRef = useRef(null);

  const pipeline = useMemo(
    () => runTabularPipeline(SAMPLE_STUDENT_RECORDS, SUBJECT_COLUMNS, missingStrategy),
    [missingStrategy]
  );

  const activeStageMeta = STAGES.find((s) => s.id === stage) || STAGES[0];

  useEffect(() => {
    setCopyStatus('idle');
  }, [exportFormat, missingStrategy, stage]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const scheduleStatusReset = () => {
    if (copyTimerRef.current) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => setCopyStatus('idle'), 3000);
  };

  const handleCopyExport = async () => {
    const content = exportFormat === 'json' ? pipeline.exports.json : pipeline.exports.csv;
    try {
      if (
        typeof navigator !== 'undefined' &&
        navigator.clipboard &&
        typeof navigator.clipboard.writeText === 'function'
      ) {
        await navigator.clipboard.writeText(content);
        setCopyStatus('copied');
        scheduleStatusReset();
        return;
      }
    } catch {
      // Fall through to safe selection fallback when Clipboard API is unavailable or blocked
    }

    let didSelect = false;
    if (exportPreRef.current && typeof window !== 'undefined' && window.getSelection) {
      try {
        const range = document.createRange();
        range.selectNodeContents(exportPreRef.current);
        const selection = window.getSelection();
        if (selection) {
          selection.removeAllRanges();
          selection.addRange(range);
          didSelect = true;
        }
      } catch {
        didSelect = false;
      }
    }
    setCopyStatus(didSelect ? 'selected' : 'error');
    scheduleStatusReset();
  };

  return (
    <div className="space-y-6">
      {/* Framing Header */}
      <div className="flex flex-col justify-between gap-3 border-b border-[#CFD6E2] pb-4 dark:border-[#232734] sm:flex-row sm:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-cyan-500/35 bg-cyan-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-cyan-900 dark:border-cyan-400/35 dark:bg-cyan-500/15 dark:text-cyan-300">
              Based on Personalised Study Plan &amp; Performance Analysis
            </span>
            <span className="rounded-full border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-emerald-800 dark:border-emerald-400/35 dark:bg-emerald-500/15 dark:text-emerald-300">
              Client-Side Tabular Workflow Demo
            </span>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-[#475569] dark:text-[#9CA3B4] sm:text-sm">
            Demonstrates deterministic tabular cleaning, validation, feature derivation, and cohort grouping modeled on the Pandas workflow in the Study Plan project—plus CSV/JSON export previews. Not a production ETL pipeline.
          </p>
        </div>

        <a
          href="https://github.com/Sakshi0008/Personalised-Study-Plan-and-Performance-Analysis"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-[#CFD6E2] bg-[#ECEFF4] px-3 py-1.5 font-mono text-xs font-medium text-[#090B10] transition-colors hover:border-sky-500 hover:text-sky-700 dark:border-[#232734] dark:bg-[#07080C] dark:text-[#F4F6FA] dark:hover:border-cyan-400 dark:hover:text-cyan-300"
        >
          <span>Project Repo</span>
          <ExternalLink className="h-3 w-3" aria-hidden="true" />
        </a>
      </div>

      {/* Stage Stepper + Missing Value Strategy Toggle */}
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        <div
          role="group"
          aria-label="Data processing pipeline stages"
          data-stage-control="true"
          className="flex flex-wrap gap-2"
        >
          {STAGES.map((item) => {
            const active = stage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                data-stage-btn={item.id}
                aria-pressed={active}
                onClick={() => setStage(item.id)}
                className={`rounded-full px-3.5 py-1.5 font-mono text-xs font-medium transition-colors ${
                  active
                    ? 'bg-[#090B10] text-white dark:bg-slate-100 dark:text-[#050507]'
                    : 'border border-[#CFD6E2] bg-white text-[#475569] hover:border-sky-500/60 hover:text-[#090B10] dark:border-[#232734] dark:bg-[#07080C] dark:text-[#9CA3B4] dark:hover:text-[#F4F6FA]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#475569] dark:text-[#9CA3B4]">
            <Filter className="h-3 w-3" aria-hidden="true" />
            <span>Missing scores:</span>
          </span>
          <div role="group" aria-label="Missing value handling strategy" className="inline-flex rounded-lg border border-[#CFD6E2] bg-[#ECEFF4] p-0.5 dark:border-[#232734] dark:bg-[#07080C]">
            <button
              type="button"
              aria-pressed={missingStrategy === 'impute_mean'}
              onClick={() => setMissingStrategy('impute_mean')}
              className={`rounded-md px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
                missingStrategy === 'impute_mean'
                  ? 'bg-white text-[#090B10] shadow-sm dark:bg-[#0C0E13] dark:text-cyan-300'
                  : 'text-[#475569] dark:text-[#9CA3B4]'
              }`}
            >
              Impute Mean
            </button>
            <button
              type="button"
              aria-pressed={missingStrategy === 'drop_row'}
              onClick={() => setMissingStrategy('drop_row')}
              className={`rounded-md px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
                missingStrategy === 'drop_row'
                  ? 'bg-white text-[#090B10] shadow-sm dark:bg-[#0C0E13] dark:text-cyan-300'
                  : 'text-[#475569] dark:text-[#9CA3B4]'
              }`}
            >
              Drop Row
            </button>
          </div>
        </div>
      </div>

      {/* Audit Summary Strip */}
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
        <div className="rounded-xl border border-[#CFD6E2] bg-[#ECEFF4]/50 p-3 dark:border-[#232734] dark:bg-[#07080C]">
          <p className="font-mono text-[10px] uppercase text-[#475569] dark:text-[#9CA3B4]">Raw Rows</p>
          <p className="mt-0.5 font-mono text-base font-bold tabular-nums text-[#090B10] dark:text-[#F4F6FA]">
            {pipeline.auditStats.rawCount}
          </p>
        </div>
        <div className="rounded-xl border border-[#CFD6E2] bg-[#ECEFF4]/50 p-3 dark:border-[#232734] dark:bg-[#07080C]">
          <p className="font-mono text-[10px] uppercase text-[#475569] dark:text-[#9CA3B4]">Duplicates Dropped</p>
          <p className="mt-0.5 font-mono text-base font-bold tabular-nums text-amber-700 dark:text-amber-300">
            {pipeline.auditStats.duplicatesDropped}
          </p>
        </div>
        <div className="rounded-xl border border-[#CFD6E2] bg-[#ECEFF4]/50 p-3 dark:border-[#232734] dark:bg-[#07080C]">
          <p className="font-mono text-[10px] uppercase text-[#475569] dark:text-[#9CA3B4]">Type Casts (str→num)</p>
          <p className="mt-0.5 font-mono text-base font-bold tabular-nums text-sky-700 dark:text-cyan-300">
            {pipeline.auditStats.numericsCoerced}
          </p>
        </div>
        <div className="rounded-xl border border-[#CFD6E2] bg-[#ECEFF4]/50 p-3 dark:border-[#232734] dark:bg-[#07080C]">
          <p className="font-mono text-[10px] uppercase text-[#475569] dark:text-[#9CA3B4]">
            {missingStrategy === 'impute_mean' ? 'Cells Imputed' : 'Incomplete Dropped'}
          </p>
          <p className="mt-0.5 font-mono text-base font-bold tabular-nums text-emerald-700 dark:text-emerald-300">
            {missingStrategy === 'impute_mean'
              ? pipeline.auditStats.missingImputed
              : pipeline.auditStats.incompleteDropped}
          </p>
        </div>
        <div className="col-span-2 rounded-xl border border-[#CFD6E2] bg-[#ECEFF4]/50 p-3 sm:col-span-1 dark:border-[#232734] dark:bg-[#07080C]">
          <p className="font-mono text-[10px] uppercase text-[#475569] dark:text-[#9CA3B4]">Valid Output Rows</p>
          <p className="mt-0.5 font-mono text-base font-bold tabular-nums text-[#090B10] dark:text-[#F4F6FA]">
            {pipeline.cleanedRows.length}
          </p>
        </div>
      </div>

      {/* Active Stage Explanation */}
      <div className="rounded-xl border border-cyan-500/30 bg-cyan-500/[0.06] px-4 py-3 text-xs leading-relaxed text-[#090B10] dark:border-cyan-400/25 dark:bg-cyan-500/[0.08] dark:text-[#F4F6FA]">
        <span className="font-mono font-semibold text-sky-800 dark:text-cyan-300">
          {activeStageMeta.label}:
        </span>{' '}
        {activeStageMeta.desc}
      </div>

      {/* Stage Body */}
      {stage === 'raw' ? (
        <div className="overflow-x-auto rounded-xl border border-[#CFD6E2] dark:border-[#232734]">
          <table className="w-full min-w-[660px] text-left font-mono text-xs">
            <thead className="border-b border-[#CFD6E2] bg-[#ECEFF4] text-[11px] uppercase text-[#475569] dark:border-[#232734] dark:bg-[#07080C] dark:text-[#9CA3B4]">
              <tr>
                <th className="px-3 py-2.5">Reg No</th>
                <th className="px-3 py-2.5">Name</th>
                {SUBJECT_COLUMNS.map((c) => (
                  <th key={c} className="px-2.5 py-2.5">{c}</th>
                ))}
                <th className="px-3 py-2.5">Detected Issues</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#CFD6E2] bg-white dark:divide-[#232734] dark:bg-[#0C0E13]">
              {pipeline.rawAnnotated.map((row) => (
                <tr key={row.rowId}>
                  <td className="px-3 py-2 text-[#090B10] dark:text-[#F4F6FA]">&quot;{row.regNo}&quot;</td>
                  <td className="px-3 py-2 text-[#475569] dark:text-[#9CA3B4]">&quot;{row.name}&quot;</td>
                  {SUBJECT_COLUMNS.map((c) => (
                    <td key={c} className="px-2.5 py-2 tabular-nums text-[#090B10] dark:text-[#F4F6FA]">
                      {typeof row[c] === 'string' ? (
                        <span className="text-amber-700 dark:text-amber-300">&quot;{row[c]}&quot;</span>
                      ) : (
                        row[c]
                      )}
                    </td>
                  ))}
                  <td className="px-3 py-2">
                    {row.issues.length > 0 ? (
                      <span className="rounded bg-amber-500/15 px-2 py-0.5 text-[10px] text-amber-800 dark:text-amber-300">
                        {row.issues.join(', ')}
                      </span>
                    ) : (
                      <span className="text-[10px] text-emerald-700 dark:text-emerald-300">clean</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}

      {stage === 'cleaned' ? (
        <div className="overflow-x-auto rounded-xl border border-[#CFD6E2] dark:border-[#232734]">
          <table className="w-full min-w-[600px] text-left font-mono text-xs">
            <thead className="border-b border-[#CFD6E2] bg-[#ECEFF4] text-[11px] uppercase text-[#475569] dark:border-[#232734] dark:bg-[#07080C] dark:text-[#9CA3B4]">
              <tr>
                <th className="px-3 py-2.5">Reg No</th>
                <th className="px-3 py-2.5">Normalized Name</th>
                {SUBJECT_COLUMNS.map((c) => (
                  <th key={c} className="px-2.5 py-2.5">{c}</th>
                ))}
                <th className="px-3 py-2.5">Cleaning Note</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#CFD6E2] bg-white dark:divide-[#232734] dark:bg-[#0C0E13]">
              {pipeline.cleanedRows.map((row) => (
                <tr key={row.regNo}>
                  <td className="px-3 py-2 font-semibold text-sky-700 dark:text-cyan-300">{row.regNo}</td>
                  <td className="px-3 py-2 text-[#090B10] dark:text-[#F4F6FA]">{row.name}</td>
                  {SUBJECT_COLUMNS.map((c) => {
                    const imputed = row.imputedCols.includes(c);
                    return (
                      <td
                        key={c}
                        className={`px-2.5 py-2 tabular-nums ${
                          imputed
                            ? 'font-semibold text-emerald-700 dark:text-emerald-300'
                            : 'text-[#090B10] dark:text-[#F4F6FA]'
                        }`}
                      >
                        {row[c]}
                        {imputed ? '*' : ''}
                      </td>
                    );
                  })}
                  <td className="px-3 py-2 text-[10px] text-[#475569] dark:text-[#9CA3B4]">
                    {row.imputedCols.length > 0
                      ? `*Imputed ${row.imputedCols.join(', ')} with mean`
                      : 'Validated numeric'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}

      {stage === 'derived' ? (
        <div className="overflow-x-auto rounded-xl border border-[#CFD6E2] dark:border-[#232734]">
          <table className="w-full min-w-[660px] text-left font-mono text-xs">
            <thead className="border-b border-[#CFD6E2] bg-[#ECEFF4] text-[11px] uppercase text-[#475569] dark:border-[#232734] dark:bg-[#07080C] dark:text-[#9CA3B4]">
              <tr>
                <th className="px-3 py-2.5">Student</th>
                <th className="px-3 py-2.5">Average</th>
                <th className="px-3 py-2.5">Strongest Subject</th>
                <th className="px-3 py-2.5">Weakest Subject</th>
                <th className="px-3 py-2.5">Performance Band</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#CFD6E2] bg-white dark:divide-[#232734] dark:bg-[#0C0E13]">
              {pipeline.enrichedRows.map((row) => (
                <tr key={row.regNo}>
                  <td className="px-3 py-2.5 text-[#090B10] dark:text-[#F4F6FA]">
                    <span className="font-semibold">{row.name}</span>{' '}
                    <span className="text-[10px] text-[#475569] dark:text-[#9CA3B4]">({row.regNo})</span>
                  </td>
                  <td className="px-3 py-2.5 font-semibold tabular-nums text-sky-700 dark:text-cyan-300">
                    {row.average}
                  </td>
                  <td className="px-3 py-2.5 text-emerald-700 dark:text-emerald-300">
                    {row.strongestSubject}
                  </td>
                  <td className="px-3 py-2.5 text-amber-700 dark:text-amber-300">
                    {row.weakestSubject}
                  </td>
                  <td className="px-3 py-2.5">
                    <span className="rounded-full border border-[#CFD6E2] bg-[#ECEFF4] px-2.5 py-0.5 text-[10px] text-[#090B10] dark:border-[#232734] dark:bg-[#07080C] dark:text-[#F4F6FA]">
                      {row.band}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}

      {stage === 'grouped' ? (
        <div className="grid gap-4 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-6">
            {/* Grouped by Performance Band */}
            <div className="overflow-x-auto rounded-xl border border-[#CFD6E2] dark:border-[#232734]">
              <div className="flex items-center gap-2 border-b border-[#CFD6E2] bg-[#ECEFF4] px-4 py-2.5 font-mono text-[11px] font-semibold uppercase text-[#090B10] dark:border-[#232734] dark:bg-[#07080C] dark:text-[#F4F6FA]">
                <Table2 className="h-3.5 w-3.5 text-sky-700 dark:text-cyan-300" aria-hidden="true" />
                <span>Grouped by Performance Band</span>
              </div>
              <table className="w-full text-left font-mono text-xs">
                <thead className="border-b border-[#CFD6E2] bg-[#ECEFF4]/50 text-[10px] uppercase text-[#475569] dark:border-[#232734] dark:bg-[#07080C]/60 dark:text-[#9CA3B4]">
                  <tr>
                    <th className="px-3 py-2">Band</th>
                    <th className="px-3 py-2">Count</th>
                    <th className="px-3 py-2">Cohort Avg</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#CFD6E2] bg-white dark:divide-[#232734] dark:bg-[#0C0E13]">
                  {pipeline.byBand.map((g) => (
                    <tr key={g.band}>
                      <td className="px-3 py-2.5 text-[#090B10] dark:text-[#F4F6FA]">{g.band}</td>
                      <td className="px-3 py-2.5 tabular-nums text-emerald-700 dark:text-emerald-300">{g.studentCount}</td>
                      <td className="px-3 py-2.5 tabular-nums text-sky-700 dark:text-cyan-300">{g.meanAverage}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Subject Cohort Aggregation */}
            <div className="overflow-x-auto rounded-xl border border-[#CFD6E2] dark:border-[#232734]">
              <div className="border-b border-[#CFD6E2] bg-[#ECEFF4] px-4 py-2.5 font-mono text-[11px] font-semibold uppercase text-[#090B10] dark:border-[#232734] dark:bg-[#07080C] dark:text-[#F4F6FA]">
                Subject Cohort Summary
              </div>
              <table className="w-full text-left font-mono text-xs">
                <thead className="border-b border-[#CFD6E2] bg-[#ECEFF4]/50 text-[10px] uppercase text-[#475569] dark:border-[#232734] dark:bg-[#07080C]/60 dark:text-[#9CA3B4]">
                  <tr>
                    <th className="px-3 py-2">Subject</th>
                    <th className="px-3 py-2">Mean</th>
                    <th className="px-3 py-2">Min</th>
                    <th className="px-3 py-2">Max</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#CFD6E2] bg-white dark:divide-[#232734] dark:bg-[#0C0E13]">
                  {pipeline.bySubject.map((sub) => (
                    <tr key={sub.subject}>
                      <td className="px-3 py-2 font-semibold text-[#090B10] dark:text-[#F4F6FA]">{sub.subject}</td>
                      <td className="px-3 py-2 tabular-nums text-sky-700 dark:text-cyan-300">{sub.mean}</td>
                      <td className="px-3 py-2 tabular-nums text-[#475569] dark:text-[#9CA3B4]">{sub.min}</td>
                      <td className="px-3 py-2 tabular-nums text-emerald-700 dark:text-emerald-300">{sub.max}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Export Preview (JSON & CSV) */}
          <div className="flex flex-col rounded-xl border border-[#CFD6E2] bg-[#ECEFF4]/40 dark:border-[#232734] dark:bg-[#07080C] lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#CFD6E2] px-4 py-2.5 dark:border-[#232734]">
              <div className="inline-flex rounded-lg border border-[#CFD6E2] bg-white p-0.5 dark:border-[#232734] dark:bg-[#0C0E13]">
                <button
                  type="button"
                  data-export-tab="json"
                  aria-pressed={exportFormat === 'json'}
                  onClick={() => setExportFormat('json')}
                  className={`rounded-md px-2.5 py-1 font-mono text-[11px] font-semibold ${
                    exportFormat === 'json'
                      ? 'bg-[#090B10] text-white dark:bg-slate-100 dark:text-[#050507]'
                      : 'text-[#475569] dark:text-[#9CA3B4]'
                  }`}
                >
                  JSON Export
                </button>
                <button
                  type="button"
                  data-export-tab="csv"
                  aria-pressed={exportFormat === 'csv'}
                  onClick={() => setExportFormat('csv')}
                  className={`rounded-md px-2.5 py-1 font-mono text-[11px] font-semibold ${
                    exportFormat === 'csv'
                      ? 'bg-[#090B10] text-white dark:bg-slate-100 dark:text-[#050507]'
                      : 'text-[#475569] dark:text-[#9CA3B4]'
                  }`}
                >
                  CSV Export
                </button>
              </div>

              <button
                type="button"
                data-copy-btn="true"
                onClick={handleCopyExport}
                className="inline-flex items-center gap-1 rounded-md border border-[#CFD6E2] bg-white px-2.5 py-1 font-mono text-[11px] font-medium text-[#090B10] hover:border-sky-500 dark:border-[#232734] dark:bg-[#0C0E13] dark:text-[#F4F6FA]"
              >
                {copyStatus === 'copied' ? (
                  <Check className="h-3 w-3 text-emerald-500" aria-hidden="true" />
                ) : copyStatus === 'selected' || copyStatus === 'error' ? (
                  <AlertCircle className="h-3 w-3 text-amber-500" aria-hidden="true" />
                ) : (
                  <Copy className="h-3 w-3" aria-hidden="true" />
                )}
                <span>
                  {copyStatus === 'copied'
                    ? 'Copied'
                    : copyStatus === 'selected'
                      ? 'Selected · Ctrl+C'
                      : copyStatus === 'error'
                        ? 'Copy failed'
                        : 'Copy'}
                </span>
              </button>
            </div>

            <span className="sr-only" aria-live="polite">
              {copyStatus === 'copied'
                ? `Copied ${exportFormat.toUpperCase()} export to clipboard`
                : copyStatus === 'selected'
                  ? `Clipboard access blocked. ${exportFormat.toUpperCase()} export text selected; press Ctrl+C or Cmd+C to copy.`
                  : copyStatus === 'error'
                    ? `Unable to copy ${exportFormat.toUpperCase()} export automatically.`
                    : ''}
            </span>

            <pre
              ref={exportPreRef}
              className="max-h-72 overflow-auto p-4 font-mono text-[11px] leading-relaxed text-[#090B10] dark:text-slate-200"
            >
              {exportFormat === 'json' ? pipeline.exports.json : pipeline.exports.csv}
            </pre>
          </div>
        </div>
      ) : null}
    </div>
  );
}
