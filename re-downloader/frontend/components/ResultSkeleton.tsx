export default function ResultSkeleton() {
  return (
    <div className="mt-6 rounded-2xl border border-line bg-paper p-5 dark:border-white/10 dark:bg-black/30" aria-busy="true" aria-label="Memuat hasil">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
        <div className="skeleton h-32 w-32 flex-none" />
        <div className="min-w-0 flex-1 space-y-3">
          <div className="skeleton h-5 w-3/4" />
          <div className="skeleton h-3 w-1/3" />
          <div className="flex flex-wrap gap-2 pt-2">
            <div className="skeleton h-9 w-24" />
            <div className="skeleton h-9 w-28" />
            <div className="skeleton h-9 w-20" />
          </div>
        </div>
      </div>
    </div>
  );
}
