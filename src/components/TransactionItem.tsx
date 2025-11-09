interface TransactionItemProps {
  status: 'matched' | 'unmatched' | 'flagged';
  title: string;
  date: string;
  amount: string;
  bankInfo: string;
  systemInfo: string;
}

export default function TransactionItem({ status, title, date, amount, bankInfo, systemInfo }: TransactionItemProps) {
  const statusConfig = {
    matched: {
      icon: 'check_circle',
      color: 'success',
    },
    unmatched: {
      icon: 'pending',
      color: 'warning',
    },
    flagged: {
      icon: 'error',
      color: 'danger',
    },
  };

  return (
    <div className="rounded-xl border border-border-light bg-surface-light p-4 shadow-sm">
      <div className="flex items-center gap-4">
        <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-${statusConfig[status].color}/10`}>
          <span className={`material-symbols-outlined text-${statusConfig[status].color} text-2xl`}>{statusConfig[status].icon}</span>
        </div>
        <div className="flex-1">
          <p className="text-text-primary-light font-semibold">{title}</p>
          <p className="text-text-secondary-light text-sm">{date}</p>
        </div>
        <p className="text-lg font-bold text-text-primary-light">{amount}</p>
      </div>
      <div className="my-4 h-px w-full bg-border-light"></div>
      <div className="grid grid-cols-2 gap-4 text-sm">
        <div>
          <p className="font-medium text-text-secondary-light">Bank</p>
          <p className="text-text-primary-light">{bankInfo}</p>
        </div>
        <div>
          <p className="font-medium text-text-secondary-light">System</p>
          <p className="text-text-primary-light">{systemInfo}</p>
        </div>
      </div>
      {status === 'unmatched' && (
        <div className="mt-4 flex gap-2">
          <button className="flex h-10 flex-1 items-center justify-center gap-2 rounded-lg bg-primary/10 text-primary text-sm font-semibold">
            <span className="material-symbols-outlined text-base">link</span> Match
          </button>
          <button className="flex h-10 flex-1 items-center justify-center gap-2 rounded-lg bg-background-light border border-border-light text-text-secondary-light text-sm font-semibold">
            <span className="material-symbols-outlined text-base">visibility_off</span> Ignore
          </button>
        </div>
      )}
      {status === 'flagged' && (
        <div className="mt-4 flex gap-2">
          <button className="flex h-10 flex-1 items-center justify-center gap-2 rounded-lg bg-primary/10 text-primary text-sm font-semibold">
            <span className="material-symbols-outlined text-base">search</span> Investigate
          </button>
          <button className="flex h-10 flex-1 items-center justify-center gap-2 rounded-lg bg-background-light border border-border-light text-text-secondary-light text-sm font-semibold">
            <span className="material-symbols-outlined text-base">comment</span> Add Note
          </button>
        </div>
      )}
    </div>
  );
}
