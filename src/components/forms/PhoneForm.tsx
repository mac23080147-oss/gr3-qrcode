import type { PhoneFormData } from '../../types/qr.types';
import { FormField, inputClassName } from './FormField';

interface PhoneFormProps {
  data: PhoneFormData;
  onChange: (data: Partial<PhoneFormData>) => void;
}

export function PhoneForm({ data, onChange }: PhoneFormProps) {
  return (
    <FormField label="Phone number" htmlFor="qr-phone" hint="Scanning will prompt the user to call this number.">
      <input
        id="qr-phone"
        type="tel"
        inputMode="tel"
        placeholder="+1 (555) 123-4567"
        value={data.phone}
        onChange={(event) => onChange({ phone: event.target.value })}
        className={inputClassName}
      />
    </FormField>
  );
}
