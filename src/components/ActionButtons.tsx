import { useState } from 'react';
import type { GeneratorStatus } from '../hooks/useQrGenerator';

interface ActionButtonsProps {
  status: GeneratorStatus;
  error: string | null;
  qrValue: string | null;
  onGenerate: () => void;
  onDownload: () => void;
  onCopy: () => Promise<void>;
}

export function ActionButtons({
  status,
  error,
  qrValue,
  onGenerate,
  onDownload,
  onCopy,
}: ActionButtonsProps) {
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'error'>('idle');

  const handleCopy = async () => {
    try {
      await onCopy();
      setCopyState('copied');
    } catch {
      setCopyState('error');
    } finally {
      setTimeout(() => setCopyState('idle'), 2000);
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <button
        type="button"
        onClick={onGenerate}
        disabled={status === 'checking'}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-indigo-300"
      >
        {status === 'checking' ? (
          <>
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
            Checking content...
          </>
        ) : (
          'Generate QR Code'
        )}
      </button>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </div>
      )}

      {qrValue && (
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onDownload}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-indigo-300 hover:bg-slate-50"
          >
            Download PNG
          </button>
          <button
            type="button"
            onClick={handleCopy}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-indigo-300 hover:bg-slate-50"
          >
            {copyState === 'copied' ? 'Copied!' : copyState === 'error' ? 'Copy failed' : 'Copy Image'}
          </button>
        </div>
      )}
    </div>
  );
}
