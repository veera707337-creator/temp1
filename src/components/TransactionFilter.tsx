export default function TransactionFilter() {
  return (
    <div className="flex px-4 py-3">
      <div className="flex h-10 flex-1 items-center justify-center rounded-lg bg-gray-200/60 p-1 border border-border-light">
        <label className="flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-md px-2 has-[:checked]:bg-white has-[:checked]:shadow-sm has-[:checked]:text-text-primary-light text-text-secondary-light text-sm font-medium leading-normal transition-colors">
          <span className="truncate">All</span>
          <input className="invisible w-0" name="transaction-filter" type="radio" value="All" />
        </label>
        <label className="flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-md px-2 has-[:checked]:bg-white has-[:checked]:shadow-sm has-[:checked]:text-text-primary-light text-text-secondary-light text-sm font-medium leading-normal transition-colors">
          <span className="truncate">Matched</span>
          <input className="invisible w-0" name="transaction-filter" type="radio" value="Matched" />
        </label>
        <label className="flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-md px-2 has-[:checked]:bg-white has-[:checked]:shadow-sm has-[:checked]:text-text-primary-light text-text-secondary-light text-sm font-medium leading-normal transition-colors">
          <span className="truncate">Unmatched</span>
          <input className="invisible w-0" name="transaction-filter" type="radio" value="Unmatched" />
        </label>
        <label className="flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-md px-2 has-[:checked]:bg-white has-[:checked]:shadow-sm has-[:checked]:text-text-primary-light text-text-secondary-light text-sm font-medium leading-normal transition-colors">
          <span className="truncate">Flagged</span>
          <input className="invisible w-0" name="transaction-filter" type="radio" value="Flagged" />
        </label>
      </div>
    </div>
  );
}
