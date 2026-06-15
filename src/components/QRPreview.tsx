import { forwardRef } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import type { QrCustomization } from '../types/qr.types';

interface QRPreviewProps {
  value: string | null;
  customization: QrCustomization;
}

const LOGO_RATIO = 0.22;

export const QRPreview = forwardRef<HTMLCanvasElement, QRPreviewProps>(
  ({ value, customization }, ref) => {
    if (!value) {
      return (
        <div
          className="flex items-center justify-center rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 text-center text-sm text-slate-400"
          style={{ width: customization.size, height: customization.size, maxWidth: '100%' }}
        >
          Your QR code will appear here
        </div>
      );
    }

    const logoSize = Math.round(customization.size * LOGO_RATIO);

    return (
      <div
        className="flex items-center justify-center rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
        style={{ maxWidth: '100%' }}
      >
        <QRCodeCanvas
          ref={ref}
          value={value}
          size={customization.size}
          fgColor={customization.fgColor}
          bgColor={customization.bgColor}
          level="H"
          marginSize={2}
          style={{ maxWidth: '100%', height: 'auto' }}
          imageSettings={
            customization.logo
              ? {
                  src: customization.logo,
                  height: logoSize,
                  width: logoSize,
                  excavate: true,
                }
              : undefined
          }
        />
      </div>
    );
  },
);

QRPreview.displayName = 'QRPreview';
