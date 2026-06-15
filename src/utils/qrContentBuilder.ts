import type {
  ContentType,
  EmailFormData,
  PhoneFormData,
  QrFormDataMap,
  TextFormData,
  UrlFormData,
  WifiFormData,
} from '../types/qr.types';

/** Escapes characters that have special meaning in the WIFI: QR payload format. */
function escapeWifiValue(value: string): string {
  return value.replace(/([\\;,:"])/g, '\\$1');
}

export function buildWifiPayload(data: WifiFormData): string {
  const encryption = data.encryption === 'nopass' ? 'nopass' : data.encryption;
  const ssid = escapeWifiValue(data.ssid);
  const password = data.encryption === 'nopass' ? '' : escapeWifiValue(data.password);
  const hidden = data.hidden ? 'true' : 'false';
  return `WIFI:T:${encryption};S:${ssid};P:${password};H:${hidden};;`;
}

export function buildQrContent<T extends ContentType>(
  type: T,
  data: QrFormDataMap[T],
): string {
  switch (type) {
    case 'url':
      return (data as UrlFormData).url.trim();
    case 'text':
      return (data as TextFormData).text;
    case 'email': {
      const { email, subject, body } = data as EmailFormData;
      const params = new URLSearchParams();
      if (subject) params.set('subject', subject);
      if (body) params.set('body', body);
      const query = params.toString();
      return `mailto:${email.trim()}${query ? `?${query}` : ''}`;
    }
    case 'phone':
      return `tel:${(data as PhoneFormData).phone.trim().replace(/[\s()-]/g, '')}`;
    case 'wifi':
      return buildWifiPayload(data as WifiFormData);
    default:
      return '';
  }
}

/** A human-readable label for the type, used in the generation history. */
export const CONTENT_TYPE_LABELS: Record<ContentType, string> = {
  url: 'URL',
  text: 'Text',
  email: 'Email',
  phone: 'Phone',
  wifi: 'WiFi',
};
