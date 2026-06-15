import type { WifiEncryption, WifiFormData } from '../../types/qr.types';
import { FormField, inputClassName } from './FormField';

interface WifiFormProps {
  data: WifiFormData;
  onChange: (data: Partial<WifiFormData>) => void;
}

const ENCRYPTION_OPTIONS: { value: WifiEncryption; label: string }[] = [
  { value: 'WPA', label: 'WPA/WPA2' },
  { value: 'WEP', label: 'WEP' },
  { value: 'nopass', label: 'Open (no password)' },
];

export function WifiForm({ data, onChange }: WifiFormProps) {
  return (
    <div className="flex flex-col gap-4">
      <FormField label="Network name (SSID)" htmlFor="qr-wifi-ssid">
        <input
          id="qr-wifi-ssid"
          type="text"
          placeholder="My Home WiFi"
          value={data.ssid}
          onChange={(event) => onChange({ ssid: event.target.value })}
          className={inputClassName}
        />
      </FormField>

      <FormField label="Security type" htmlFor="qr-wifi-encryption">
        <select
          id="qr-wifi-encryption"
          value={data.encryption}
          onChange={(event) => onChange({ encryption: event.target.value as WifiEncryption })}
          className={inputClassName}
        >
          {ENCRYPTION_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </FormField>

      {data.encryption !== 'nopass' && (
        <FormField label="Password" htmlFor="qr-wifi-password">
          <input
            id="qr-wifi-password"
            type="text"
            placeholder="WiFi password"
            value={data.password}
            onChange={(event) => onChange({ password: event.target.value })}
            className={inputClassName}
          />
        </FormField>
      )}

      <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
        <input
          type="checkbox"
          checked={data.hidden}
          onChange={(event) => onChange({ hidden: event.target.checked })}
          className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
        />
        Hidden network
      </label>
    </div>
  );
}
