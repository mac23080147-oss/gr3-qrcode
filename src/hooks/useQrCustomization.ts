import { useCallback, useState } from 'react';
import { COLOR_PRESETS } from '../utils/colorPresets';
import type { QrCustomization, QrSize } from '../types/qr.types';

export const DEFAULT_CUSTOMIZATION: QrCustomization = {
  size: 300,
  fgColor: COLOR_PRESETS[0].fgColor,
  bgColor: COLOR_PRESETS[0].bgColor,
  logo: null,
};

const MAX_LOGO_SIZE_BYTES = 2 * 1024 * 1024;

export function useQrCustomization() {
  const [customization, setCustomization] = useState<QrCustomization>(DEFAULT_CUSTOMIZATION);
  const [logoError, setLogoError] = useState<string | null>(null);

  const setSize = useCallback((size: QrSize) => {
    setCustomization((prev) => ({ ...prev, size }));
  }, []);

  const setColors = useCallback((fgColor: string, bgColor: string) => {
    setCustomization((prev) => ({ ...prev, fgColor, bgColor }));
  }, []);

  const setFgColor = useCallback((fgColor: string) => {
    setCustomization((prev) => ({ ...prev, fgColor }));
  }, []);

  const setBgColor = useCallback((bgColor: string) => {
    setCustomization((prev) => ({ ...prev, bgColor }));
  }, []);

  const setLogo = useCallback((file: File | null) => {
    setLogoError(null);

    if (!file) {
      setCustomization((prev) => ({ ...prev, logo: null }));
      return;
    }

    if (!['image/png', 'image/jpeg', 'image/jpg'].includes(file.type)) {
      setLogoError('Logo must be a PNG or JPG image.');
      return;
    }

    if (file.size > MAX_LOGO_SIZE_BYTES) {
      setLogoError('Logo image must be smaller than 2MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setCustomization((prev) => ({ ...prev, logo: reader.result as string }));
    };
    reader.onerror = () => {
      setLogoError('Failed to read the logo image. Please try another file.');
    };
    reader.readAsDataURL(file);
  }, []);

  const removeLogo = useCallback(() => {
    setLogoError(null);
    setCustomization((prev) => ({ ...prev, logo: null }));
  }, []);

  return {
    customization,
    logoError,
    setSize,
    setColors,
    setFgColor,
    setBgColor,
    setLogo,
    removeLogo,
  };
}
