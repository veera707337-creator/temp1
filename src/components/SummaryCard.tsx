interface SummaryCardProps {
  title: string;
  value: string;
  change: string;
  changeType: 'increase' | 'decrease';
}

export default function SummaryCard({ title, value, change, changeType }: SummaryCardProps) {
  return (
    <div className="flex min-w-[158px] flex-1 flex-col gap-2 rounded-xl p-4 sm:p-6 border border-border-light bg-surface-light shadow-sm">
      <p className="text-text-secondary-light text-base font-medium leading-normal">{title}</p>
      <p className="text-text-primary-light tracking-light text-2xl font-bold leading-tight">{value}</p>
      <p className={`${changeType === 'increase' ? 'text-success' : 'text-danger'} text-base font-medium leading-normal`}>{change}</p>
    </div>
  );
}
