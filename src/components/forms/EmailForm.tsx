import type { EmailFormData } from '../../types/qr.types';
import { FormField, inputClassName } from './FormField';

interface EmailFormProps {
  data: EmailFormData;
  onChange: (data: Partial<EmailFormData>) => void;
}

export function EmailForm({ data, onChange }: EmailFormProps) {
  return (
    <div className="flex flex-col gap-4">
      <FormField label="Email address" htmlFor="qr-email">
        <input
          id="qr-email"
          type="email"
          inputMode="email"
          placeholder="name@example.com"
          value={data.email}
          onChange={(event) => onChange({ email: event.target.value })}
          className={inputClassName}
        />
      </FormField>
      <FormField label="Subject (optional)" htmlFor="qr-email-subject">
        <input
          id="qr-email-subject"
          type="text"
          placeholder="Subject"
          value={data.subject}
          onChange={(event) => onChange({ subject: event.target.value })}
          className={inputClassName}
        />
      </FormField>
      <FormField label="Message (optional)" htmlFor="qr-email-body">
        <textarea
          id="qr-email-body"
          rows={3}
          placeholder="Message body"
          value={data.body}
          onChange={(event) => onChange({ body: event.target.value })}
          className={`${inputClassName} resize-none`}
        />
      </FormField>
    </div>
  );
}
