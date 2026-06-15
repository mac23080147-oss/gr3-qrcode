import { CONTENT_TYPE_LABELS } from '../utils/qrContentBuilder';
import type { HistoryRecord } from '../types/qr.types';

interface HistoryListProps {
  history: HistoryRecord[];
  loading: boolean;
}

const TYPE_BADGE_STYLES: Record<HistoryRecord['type'], string> = {
  url: 'bg-blue-100 text-blue-700',
  text: 'bg-slate-100 text-slate-700',
  email: 'bg-amber-100 text-amber-700',
  phone: 'bg-emerald-100 text-emerald-700',
  wifi: 'bg-purple-100 text-purple-700',
};

function formatTimestamp(timestamp: number): string {
  return new Date(timestamp).toLocaleString(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
}

export function HistoryList({ history, loading }: HistoryListProps) {
  if (loading) {
    return <p className="text-sm text-slate-400">Loading history...</p>;
  }

  if (history.length === 0) {
    return <p className="text-sm text-slate-400">No QR codes generated yet.</p>;
  }

  return (
    <ul className="flex flex-col gap-2">
      {history.map((record, index) => (
        <li
          key={record.id ?? `${record.timestamp}-${index}`}
          className="flex items-center gap-3 rounded-lg border border-slate-100 bg-slate-50 px-3 py-2"
        >
          <span
            className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-semibold ${TYPE_BADGE_STYLES[record.type]}`}
          >
            {CONTENT_TYPE_LABELS[record.type]}
          </span>
          <span className="flex-1 truncate text-sm text-slate-600" title={record.content}>
            {record.content}
          </span>
          <span className="shrink-0 text-xs text-slate-400">{formatTimestamp(record.timestamp)}</span>
        </li>
      ))}
    </ul>
  );
}
