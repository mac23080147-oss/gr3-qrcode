import type { ContentType, QrFormDataMap } from '../types/qr.types';
import { EmailForm } from './forms/EmailForm';
import { PhoneForm } from './forms/PhoneForm';
import { TextForm } from './forms/TextForm';
import { UrlForm } from './forms/UrlForm';
import { WifiForm } from './forms/WifiForm';

interface ContentFormProps {
  contentType: ContentType;
  formData: QrFormDataMap;
  onChange: <T extends ContentType>(type: T, data: Partial<QrFormDataMap[T]>) => void;
}

export function ContentForm({ contentType, formData, onChange }: ContentFormProps) {
  switch (contentType) {
    case 'url':
      return <UrlForm data={formData.url} onChange={(data) => onChange('url', data)} />;
    case 'text':
      return <TextForm data={formData.text} onChange={(data) => onChange('text', data)} />;
    case 'email':
      return <EmailForm data={formData.email} onChange={(data) => onChange('email', data)} />;
    case 'phone':
      return <PhoneForm data={formData.phone} onChange={(data) => onChange('phone', data)} />;
    case 'wifi':
      return <WifiForm data={formData.wifi} onChange={(data) => onChange('wifi', data)} />;
    default:
      return null;
  }
}
