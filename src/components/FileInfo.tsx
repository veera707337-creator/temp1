export default function FileInfo() {
  return (
    <div className="flex items-center gap-4 rounded-lg border border-border-default bg-background-subtle p-4 shadow-subtle">
      <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
        <span className="material-symbols-outlined text-2xl">description</span>
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-base font-medium text-text-primary truncate">Quarterly_Report_Q3.xlsx</p>
        <p className="text-sm text-text-secondary">1.2 MB</p>
      </div>
      <button className="flex size-8 shrink-0 items-center justify-center rounded-full text-text-secondary hover:bg-gray-200">
        <span className="material-symbols-outlined text-xl">close</span>
      </button>
    </div>
  );
}
