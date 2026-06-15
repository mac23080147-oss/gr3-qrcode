import { useCallback, useRef } from 'react';
import type { ContentType } from '../types/qr.types';
import { ActionButtons } from '../components/ActionButtons';
import { ContentForm } from '../components/ContentForm';
import { ContentTypeSelector } from '../components/ContentTypeSelector';
import { CustomizationPanel } from '../components/CustomizationPanel';
import { Header } from '../components/Header';
import { HistoryList } from '../components/HistoryList';
import { QRPreview } from '../components/QRPreview';
import { Section } from '../components/Section';
import { useHistory } from '../hooks/useHistory';
import { useQrCustomization } from '../hooks/useQrCustomization';
import { useQrFormData } from '../hooks/useQrFormData';
import { useQrGenerator } from '../hooks/useQrGenerator';
import { copyQrToClipboard, downloadQrPng } from '../utils/qrExport';

export function HomePage() {
  const { contentType, setContentType, formData, updateFormData } = useQrFormData();
  const {
    customization,
    logoError,
    setSize,
    setColors,
    setFgColor,
    setBgColor,
    setLogo,
    removeLogo,
  } = useQrCustomization();
  const { history, loading: historyLoading, addHistoryEntry } = useHistory();

  const handleSuccess = useCallback(
    (type: ContentType, content: string) => {
      void addHistoryEntry(type, content);
    },
    [addHistoryEntry],
  );

  const { qrValue, status, error, generate } = useQrGenerator({ onSuccess: handleSuccess });

  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleGenerate = () => {
    void generate(contentType, formData[contentType]);
  };

  const handleDownload = () => {
    if (canvasRef.current) {
      downloadQrPng(canvasRef.current, `qrcode-${contentType}.png`);
    }
  };

  const handleCopy = async () => {
    if (canvasRef.current) {
      await copyQrToClipboard(canvasRef.current);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      <main className="mx-auto grid max-w-6xl gap-6 px-4 py-8 lg:grid-cols-2">
        <div className="flex flex-col gap-6">
          <Section title="1. Choose content type">
            <ContentTypeSelector value={contentType} onChange={setContentType} />
          </Section>

          <Section title="2. Enter content">
            <ContentForm contentType={contentType} formData={formData} onChange={updateFormData} />
          </Section>

          <Section title="3. Customize appearance">
            <CustomizationPanel
              customization={customization}
              logoError={logoError}
              onSizeChange={setSize}
              onColorsChange={setColors}
              onFgColorChange={setFgColor}
              onBgColorChange={setBgColor}
              onLogoChange={setLogo}
              onLogoRemove={removeLogo}
            />
          </Section>
        </div>

        <div className="flex flex-col gap-6">
          <Section title="4. Preview & generate">
            <div className="flex flex-col items-center gap-5">
              <QRPreview ref={canvasRef} value={qrValue} customization={customization} />
              <div className="w-full">
                <ActionButtons
                  status={status}
                  error={error}
                  qrValue={qrValue}
                  onGenerate={handleGenerate}
                  onDownload={handleDownload}
                  onCopy={handleCopy}
                />
              </div>
            </div>
          </Section>

          <Section title="Generation history">
            <HistoryList history={history} loading={historyLoading} />
          </Section>
        </div>
      </main>
    </div>
  );
}
