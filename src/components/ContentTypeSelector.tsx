import type { ContentType } from '../types/qr.types';

interface ContentTypeOption {
  type: ContentType;
  label: string;
  icon: string;
}

const OPTIONS: ContentTypeOption[] = [
  { type: 'url', label: 'URL', icon: '🔗' },
  { type: 'text', label: 'Text', icon: '📝' },
  { type: 'email', label: 'Email', icon: '✉️' },
  { type: 'phone', label: 'Phone', icon: '📞' },
  { type: 'wifi', label: 'WiFi', icon: '📶' },
];

interface ContentTypeSelectorProps {
  value: ContentType;
  onChange: (type: ContentType) => void;
}

export function ContentTypeSelector({ value, onChange }: ContentTypeSelectorProps) {
  return (
    <div className="grid grid-cols-5 gap-2">
      {OPTIONS.map((option) => {
        const isActive = option.type === value;
        return (
          <button
            key={option.type}
            type="button"
            onClick={() => onChange(option.type)}
            aria-pressed={isActive}
            className={`flex flex-col items-center gap-1 rounded-xl border px-2 py-3 text-xs font-medium transition-colors sm:text-sm ${
              isActive
                ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                : 'border-slate-200 bg-white text-slate-600 hover:border-indigo-300 hover:bg-slate-50'
            }`}
          >
            <span className="text-lg sm:text-xl">{option.icon}</span>
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
