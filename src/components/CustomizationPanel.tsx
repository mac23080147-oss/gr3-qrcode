import { useRef } from 'react';
import { COLOR_PRESETS, QR_SIZES } from '../utils/colorPresets';
import type { QrCustomization, QrSize } from '../types/qr.types';

interface CustomizationPanelProps {
  customization: QrCustomization;
  logoError: string | null;
  onSizeChange: (size: QrSize) => void;
  onColorsChange: (fgColor: string, bgColor: string) => void;
  onFgColorChange: (color: string) => void;
  onBgColorChange: (color: string) => void;
  onLogoChange: (file: File | null) => void;
  onLogoRemove: () => void;
}

export function CustomizationPanel({
  customization,
  logoError,
  onSizeChange,
  onColorsChange,
  onFgColorChange,
  onBgColorChange,
  onLogoChange,
  onLogoRemove,
}: CustomizationPanelProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h3 className="mb-2 text-sm font-semibold text-slate-700">Size</h3>
        <div className="flex flex-wrap gap-2">
          {QR_SIZES.map((size) => (
            <button
              key={size}
              type="button"
              onClick={() => onSizeChange(size)}
              className={`rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors ${
                customization.size === size
                  ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-indigo-300'
              }`}
            >
              {size}×{size}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-2 text-sm font-semibold text-slate-700">Color presets</h3>
        <div className="flex flex-wrap gap-2">
          {COLOR_PRESETS.map((preset) => {
            const isActive =
              customization.fgColor === preset.fgColor && customization.bgColor === preset.bgColor;
            return (
              <button
                key={preset.name}
                type="button"
                title={preset.name}
                onClick={() => onColorsChange(preset.fgColor, preset.bgColor)}
                className={`flex h-9 w-9 items-center justify-center rounded-full border-2 transition-transform ${
                  isActive ? 'border-indigo-600 scale-110' : 'border-slate-200'
                }`}
                style={{ backgroundColor: preset.bgColor }}
              >
                <span
                  className="block h-4 w-4 rounded-full"
                  style={{ backgroundColor: preset.fgColor }}
                />
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <h3 className="mb-2 text-sm font-semibold text-slate-700">Foreground</h3>
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={customization.fgColor}
              onChange={(event) => onFgColorChange(event.target.value)}
              className="h-9 w-9 cursor-pointer rounded border border-slate-200"
              aria-label="Foreground color"
            />
            <span className="text-sm text-slate-500">{customization.fgColor}</span>
          </div>
        </div>
        <div>
          <h3 className="mb-2 text-sm font-semibold text-slate-700">Background</h3>
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={customization.bgColor}
              onChange={(event) => onBgColorChange(event.target.value)}
              className="h-9 w-9 cursor-pointer rounded border border-slate-200"
              aria-label="Background color"
            />
            <span className="text-sm text-slate-500">{customization.bgColor}</span>
          </div>
        </div>
      </div>

      <div>
        <h3 className="mb-2 text-sm font-semibold text-slate-700">Logo (optional)</h3>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-600 transition-colors hover:border-indigo-300 hover:bg-slate-50"
          >
            Upload logo
          </button>
          {customization.logo && (
            <>
              <img
                src={customization.logo}
                alt="Logo preview"
                className="h-9 w-9 rounded border border-slate-200 object-contain"
              />
              <button
                type="button"
                onClick={onLogoRemove}
                className="text-sm font-medium text-red-500 hover:text-red-600"
              >
                Remove
              </button>
            </>
          )}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/png,image/jpeg"
            className="hidden"
            onChange={(event) => onLogoChange(event.target.files?.[0] ?? null)}
          />
        </div>
        {logoError && <p className="mt-1.5 text-xs text-red-500">{logoError}</p>}
        <p className="mt-1.5 text-xs text-slate-400">PNG or JPG, up to 2MB. Displayed in the center of the QR code.</p>
      </div>
    </div>
  );
}
