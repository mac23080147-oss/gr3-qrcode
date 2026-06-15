import { useCallback, useState } from 'react';
import type { ContentType, QrFormDataMap } from '../types/qr.types';

export const DEFAULT_FORM_DATA: QrFormDataMap = {
  url: { url: '' },
  text: { text: '' },
  email: { email: '', subject: '', body: '' },
  phone: { phone: '' },
  wifi: { ssid: '', password: '', encryption: 'WPA', hidden: false },
};

export function useQrFormData() {
  const [contentType, setContentType] = useState<ContentType>('url');
  const [formData, setFormData] = useState<QrFormDataMap>(DEFAULT_FORM_DATA);

  const updateFormData = useCallback(
    <T extends ContentType>(type: T, data: Partial<QrFormDataMap[T]>) => {
      setFormData((prev) => ({
        ...prev,
        [type]: { ...prev[type], ...data },
      }));
    },
    [],
  );

  return { contentType, setContentType, formData, updateFormData };
}
