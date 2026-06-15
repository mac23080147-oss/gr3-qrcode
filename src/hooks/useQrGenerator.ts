import { useCallback, useState } from 'react';
import { moderateContent } from '../services/geminiModerationService';
import { buildQrContent } from '../utils/qrContentBuilder';
import { validateFormData } from '../utils/validation';
import type { ContentType, QrFormDataMap } from '../types/qr.types';

export type GeneratorStatus = 'idle' | 'checking' | 'success' | 'error';

interface UseQrGeneratorOptions {
  onSuccess: (type: ContentType, content: string) => void;
}

export function useQrGenerator({ onSuccess }: UseQrGeneratorOptions) {
  const [qrValue, setQrValue] = useState<string | null>(null);
  const [status, setStatus] = useState<GeneratorStatus>('idle');
  const [error, setError] = useState<string | null>(null);

  const generate = useCallback(
    async <T extends ContentType>(type: T, data: QrFormDataMap[T]) => {
      setError(null);

      const validation = validateFormData(type, data);
      if (!validation.valid) {
        setStatus('error');
        setError(validation.error ?? 'Please check your input.');
        return;
      }

      const content = buildQrContent(type, data);

      setStatus('checking');
      try {
        const moderation = await moderateContent(content);
        if (!moderation.safe) {
          setStatus('error');
          setQrValue(null);
          setError(
            moderation.reason ?? 'This content was flagged as unsafe and cannot be used.',
          );
          return;
        }

        setQrValue(content);
        setStatus('success');
        onSuccess(type, content);
      } catch {
        setStatus('error');
        setError('Something went wrong while checking your content. Please try again.');
      }
    },
    [onSuccess],
  );

  const reset = useCallback(() => {
    setQrValue(null);
    setStatus('idle');
    setError(null);
  }, []);

  return { qrValue, status, error, generate, reset };
}
