import type { TextFormData } from '../../types/qr.types';
import { FormField, inputClassName } from './FormField';

interface TextFormProps {
  data: TextFormData;
  onChange: (data: Partial<TextFormData>) => void;
}

export function TextForm({ data, onChange }: TextFormProps) {
  return (
    <FormField
      label="Text content"
      htmlFor="qr-text"
      hint="Supports Vietnamese and other Unicode characters."
    >
      <textarea
        id="qr-text"
        rows={4}
        placeholder="Nhập nội dung văn bản của bạn..."
        value={data.text}
        onChange={(event) => onChange({ text: event.target.value })}
        className={`${inputClassName} resize-none`}
      />
    </FormField>
  );
}
