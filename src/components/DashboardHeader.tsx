export default function DashboardHeader() {
  return (
    <div className="flex items-center p-4 pb-2 justify-between bg-surface-light sticky top-0 z-10 border-b border-border-light">
      <div className="flex size-12 shrink-0 items-center justify-start">
        <span className="material-symbols-outlined text-text-primary-light text-3xl">widgets</span>
      </div>
      <h1 className="text-text-primary-light text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center">Reconciliation</h1>
      <div className="flex size-12 shrink-0 items-center justify-end">
        <img className="size-8 rounded-full object-cover" alt="User profile picture" src="https://lh3.googleusercontent.com/aida-public/AB6AXuArFBF4zHJvFQKlmVaARSXvHmqkb_hd5MAke7xJfBvZoQaEFKSuQy9lPy_QDxueLLK5nZBAYw9eWjEfFTytYe5c1TYGyJYF1unGTvEUhLG_KwL4B6LUog6ZK8eQbkEnkSdRoHtA30Ats6ConHCgntGeTa-N85zSNaqddTX2OfyDT5FJw_by8SXWdcm9A-lkROCH0aWuDf8pAmklggGrg6Wg5YFdeY9V_5Ts-ep6JfrBk4Uv6V3NEycdcl_P2eMOfeBcACTcSaNxLQ8" />
      </div>
    </div>
  );
}
