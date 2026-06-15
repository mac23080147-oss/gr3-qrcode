import type { ContentType, QrFormDataMap, ValidationResult, WifiEncryption } from '../types/qr.types';

export function validateUrl(value: string): ValidationResult {
  const trimmed = value.trim();
  if (!trimmed) {
    return { valid: false, error: 'Please enter a URL.' };
  }
  if (!/^https?:\/\//i.test(trimmed)) {
    return { valid: false, error: 'URL must start with http:// or https://' };
  }
  try {
    new URL(trimmed);
  } catch {
    return { valid: false, error: 'Please enter a valid URL.' };
  }
  return { valid: true };
}

export function validateText(value: string): ValidationResult {
  if (!value.trim()) {
    return { valid: false, error: 'Please enter some text.' };
  }
  if (value.length > 2000) {
    return { valid: false, error: 'Text must be 2000 characters or fewer.' };
  }
  return { valid: true };
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateEmail(value: string): ValidationResult {
  const trimmed = value.trim();
  if (!trimmed) {
    return { valid: false, error: 'Please enter an email address.' };
  }
  if (!EMAIL_REGEX.test(trimmed)) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }
  return { valid: true };
}

const PHONE_REGEX = /^\+?[0-9()\-\s]{6,20}$/;

export function validatePhone(value: string): ValidationResult {
  const trimmed = value.trim();
  if (!trimmed) {
    return { valid: false, error: 'Please enter a phone number.' };
  }
  if (!PHONE_REGEX.test(trimmed)) {
    return {
      valid: false,
      error: 'Please enter a valid phone number (digits, spaces, +, -, () only).',
    };
  }
  if (trimmed.replace(/[^0-9]/g, '').length < 6) {
    return { valid: false, error: 'Phone number must contain at least 6 digits.' };
  }
  return { valid: true };
}

export function validateWifi(
  ssid: string,
  password: string,
  encryption: WifiEncryption,
): ValidationResult {
  if (!ssid.trim()) {
    return { valid: false, error: 'Please enter the network name (SSID).' };
  }
  if (ssid.length > 32) {
    return { valid: false, error: 'Network name must be 32 characters or fewer.' };
  }
  if (encryption !== 'nopass') {
    if (!password) {
      return { valid: false, error: 'Please enter the WiFi password.' };
    }
    if (encryption === 'WPA' && (password.length < 8 || password.length > 63)) {
      return {
        valid: false,
        error: 'WPA/WPA2 passwords must be between 8 and 63 characters.',
      };
    }
    if (encryption === 'WEP' && ![5, 10, 13, 26].includes(password.length)) {
      return {
        valid: false,
        error: 'WEP passwords must be 5, 13 (ASCII) or 10, 26 (hex) characters.',
      };
    }
  }
  return { valid: true };
}

export function validateFormData<T extends ContentType>(
  type: T,
  data: QrFormDataMap[T],
): ValidationResult {
  switch (type) {
    case 'url':
      return validateUrl((data as QrFormDataMap['url']).url);
    case 'text':
      return validateText((data as QrFormDataMap['text']).text);
    case 'email':
      return validateEmail((data as QrFormDataMap['email']).email);
    case 'phone':
      return validatePhone((data as QrFormDataMap['phone']).phone);
    case 'wifi': {
      const wifi = data as QrFormDataMap['wifi'];
      return validateWifi(wifi.ssid, wifi.password, wifi.encryption);
    }
    default:
      return { valid: true };
  }
}
