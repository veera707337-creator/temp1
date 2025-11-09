export default function ProgressBar() {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-baseline justify-between">
        <p className="text-sm font-medium text-text-primary">Uploading...</p>
        <p className="text-sm font-medium text-primary">100%</p>
      </div>
      <div className="h-2 w-full rounded-full bg-gray-200">
        <div className="h-2 rounded-full bg-primary" style={{ width: '100%' }}></div>
      </div>
    </div>
  );
}
