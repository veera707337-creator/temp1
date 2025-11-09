export default function UploadError() {
  return (
    <div className="flex items-start gap-3 rounded-lg bg-error-background p-4 border border-error/30">
      <div className="text-error mt-0.5">
        <span className="material-symbols-outlined text-xl">error</span>
      </div>
      <div className="flex-1">
        <p className="text-sm font-semibold text-error">Upload Failed</p>
        <p className="text-sm text-error/90">Invalid file type. Please upload a CSV, XLSX, or PDF.</p>
      </div>
    </div>
  );
}
