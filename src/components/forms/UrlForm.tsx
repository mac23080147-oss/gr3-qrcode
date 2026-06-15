import type { UrlFormData } from '../../types/qr.types';
import { FormField, inputClassName } from './FormField';

interface UrlFormProps {
  data: UrlFormData;
  onChange: (data: Partial<UrlFormData>) => void;
}

export function UrlForm({ data, onChange }: UrlFormProps) {
  return (
    <FormField label="Website URL" htmlFor="qr-url" hint="Must start with http:// or https://">
      <input
        id="qr-url"
        type="url"
        inputMode="url"
        placeholder="https://example.com"
        value={data.url}
        onChange={(event) => onChange({ url: event.target.value })}
        className={inputClassName}
      />
    </FormField>
  );
}
