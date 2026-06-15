export function downloadQrPng(canvas: HTMLCanvasElement, filename = 'qrcode.png'): void {
  const url = canvas.toDataURL('image/png');
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export async function copyQrToClipboard(canvas: HTMLCanvasElement): Promise<void> {
  if (!navigator.clipboard || !('write' in navigator.clipboard)) {
    throw new Error('Clipboard image copy is not supported in this browser.');
  }

  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/png'));
  if (!blob) {
    throw new Error('Failed to create image from QR code.');
  }

  await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
}
