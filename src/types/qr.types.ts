export type ContentType = 'url' | 'text' | 'email' | 'phone' | 'wifi';

export type WifiEncryption = 'WPA' | 'WEP' | 'nopass';

export interface UrlFormData {
  url: string;
}

export interface TextFormData {
  text: string;
}

export interface EmailFormData {
  email: string;
  subject: string;
  body: string;
}

export interface PhoneFormData {
  phone: string;
}

export interface WifiFormData {
  ssid: string;
  password: string;
  encryption: WifiEncryption;
  hidden: boolean;
}

export interface QrFormDataMap {
  url: UrlFormData;
  text: TextFormData;
  email: EmailFormData;
  phone: PhoneFormData;
  wifi: WifiFormData;
}

export type QrSize = 150 | 200 | 300 | 400 | 500;

export interface QrCustomization {
  size: QrSize;
  fgColor: string;
  bgColor: string;
  logo: string | null;
}

export interface ColorPreset {
  name: string;
  fgColor: string;
  bgColor: string;
}

export interface ValidationResult {
  valid: boolean;
  error?: string;
}

export interface ModerationResult {
  safe: boolean;
  reason?: string;
}

export interface HistoryRecord {
  id?: string;
  type: ContentType;
  content: string;
  timestamp: number;
}
