export default function LandingPage() {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden animated-gradient">
      <header className="sticky top-0 z-10 bg-white/80 backdrop-blur-sm">
        <div className="flex items-center p-4 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-3xl">data_exploration</span>
            <h2 className="text-text-primary text-lg font-bold leading-tight tracking-[-0.015em] hidden sm:block">ReconAI</h2>
          </div>
          <div className="flex-1"></div>
          <div className="flex items-center justify-end gap-2">
            <button className="flex h-10 w-10 cursor-pointer items-center justify-center overflow-hidden rounded-full bg-transparent text-text-secondary transition-colors hover:bg-gray-100 hover:text-text-primary">
              <span className="material-symbols-outlined">upload_file</span>
            </button>
            <button className="flex h-10 w-10 cursor-pointer items-center justify-center overflow-hidden rounded-full bg-transparent text-text-secondary transition-colors hover:bg-gray-100 hover:text-text-primary">
              <span className="material-symbols-outlined">bar_chart</span>
            </button>
          </div>
        </div>
      </header>
      <main className="flex flex-1 flex-col items-center justify-center p-4 text-center">
        <div className="flex max-w-2xl flex-col items-center">
          <h1 className="text-text-primary tracking-tight text-4xl font-bold leading-tight sm:text-5xl md:text-6xl pb-4">Smart Reconciliation. Simplified.</h1>
          <p className="text-text-secondary text-lg font-normal leading-normal max-w-md pb-8">Automate your financial matching with AI-powered precision.</p>
          <div className="flex w-full max-w-sm flex-col items-center gap-3">
            <button className="flex min-w-[84px] w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-primary text-white text-base font-bold leading-normal tracking-[0.015em] transition-transform hover:scale-105">
              <span className="truncate">Start Reconciliation</span>
            </button>
            <button className="flex min-w-[84px] w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-transparent text-primary text-base font-bold leading-normal tracking-[0.015em] transition-colors hover:bg-blue-50">
              <span className="truncate">Watch Demo</span>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
