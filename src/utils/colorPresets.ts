import type { ColorPreset, QrSize } from '../types/qr.types';

export const COLOR_PRESETS: ColorPreset[] = [
  { name: 'Classic', fgColor: '#000000', bgColor: '#ffffff' },
  { name: 'Midnight', fgColor: '#1e293b', bgColor: '#f1f5f9' },
  { name: 'Ocean', fgColor: '#0c4a6e', bgColor: '#e0f2fe' },
  { name: 'Forest', fgColor: '#14532d', bgColor: '#f0fdf4' },
  { name: 'Sunset', fgColor: '#9a3412', bgColor: '#fff7ed' },
  { name: 'Berry', fgColor: '#831843', bgColor: '#fdf2f8' },
  { name: 'Royal', fgColor: '#4c1d95', bgColor: '#f5f3ff' },
  { name: 'Slate', fgColor: '#334155', bgColor: '#ffffff' },
];

export const QR_SIZES: QrSize[] = [150, 200, 300, 400, 500];
