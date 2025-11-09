export default function DashboardFooter() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-10 bg-surface-light/80 p-4 backdrop-blur-sm border-t border-border-light">
      <div className="flex items-center gap-3">
        <button className="flex h-12 flex-none items-center justify-center gap-2 rounded-xl border border-border-light bg-surface-light px-4 text-primary">
          <span className="material-symbols-outlined">download</span>
        </button>
        <button className="h-12 w-full rounded-xl bg-primary text-white text-base font-bold shadow-sm">Finalize Reconciliation</button>
      </div>
    </div>
  );
}
