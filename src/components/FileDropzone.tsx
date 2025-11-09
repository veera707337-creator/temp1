export default function FileDropzone() {
  return (
    <div className="flex flex-col items-center gap-6 rounded-xl border-2 border-dashed border-primary/40 bg-primary/5 px-6 py-14 text-center">
      <div className="flex size-16 items-center justify-center rounded-full bg-primary/10 text-primary">
        <span className="material-symbols-outlined text-4xl">upload_file</span>
      </div>
      <div className="flex max-w-sm flex-col items-center gap-2">
        <p className="text-lg font-semibold text-text-primary">Drop your file here or click to browse</p>
        <p className="text-sm text-text-secondary">Supported formats: CSV, XLSX, PDF</p>
      </div>
      <button className="flex min-w-[120px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-11 px-6 bg-primary text-white text-sm font-semibold tracking-wide shadow-sm hover:bg-primary/90">
        <span>Browse Files</span>
      </button>
    </div>
  );
}
