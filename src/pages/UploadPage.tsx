import FileDropzone from '../components/FileDropzone';
import FileInfo from '../components/FileInfo';
import ProgressBar from '../components/ProgressBar';
import FilePreview from '../components/FilePreview';
import UploadError from '../components/UploadError';

export default function UploadPage() {
  return (
    <div className="relative flex min-h-screen w-full flex-col">
      <div className="flex h-16 shrink-0 items-center justify-between border-b border-border-default px-4 bg-white">
        <div className="flex size-10 items-center justify-center">
          <span className="material-symbols-outlined text-2xl text-text-secondary">arrow_back_ios_new</span>
        </div>
        <h1 className="flex-1 text-center text-lg font-semibold text-text-primary">Upload Document</h1>
        <div className="size-10"></div>
      </div>
      <main className="flex-1 flex flex-col p-4 md:p-6 space-y-8">
        <div className="flex flex-col space-y-4">
          <FileDropzone />
        </div>
        <div className="flex flex-col space-y-6">
          <FileInfo />
          <ProgressBar />
          <FilePreview />
          <UploadError />
        </div>
      </main>
      <div className="sticky bottom-0 mt-auto shrink-0 border-t border-border-default bg-white p-4">
        <button className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-accent-green text-white text-base font-bold leading-normal tracking-wide shadow-sm hover:bg-accent-green/90 disabled:opacity-50 disabled:cursor-not-allowed">
          <span>Start Reconciliation</span>
        </button>
      </div>
    </div>
  );
}
