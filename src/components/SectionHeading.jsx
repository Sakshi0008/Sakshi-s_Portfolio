export function SectionHeading({ index, title, subtitle }) {
  return (
    <div className="mb-10">
      <div className="mb-3 flex items-center gap-3">
        <span className="inline-flex items-center gap-1.5 rounded border border-[#CFD6E2] bg-white px-2.5 py-0.5 font-mono text-xs font-semibold tracking-widest text-[#090B10] dark:border-[#232734] dark:bg-[#0C0E13] dark:text-slate-200">
          <span className="h-1.5 w-1.5 rounded-full bg-red-500" aria-hidden="true" />
          <span>{index}</span>
        </span>
        <span
          className="h-px flex-1 max-w-[4rem] bg-gradient-to-r from-slate-400 via-slate-300 to-transparent dark:from-slate-500 dark:via-slate-700"
          aria-hidden="true"
        />
      </div>
      <h2 className="text-2xl font-bold tracking-tight text-[#090B10] dark:text-[#F4F6FA] sm:text-3xl">
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#475569] dark:text-[#9CA3B4] sm:text-base">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
