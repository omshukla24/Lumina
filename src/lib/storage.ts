const API_KEY_KEY = 'lumina-gemini-api-key';

export function getUserApiKey(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem(API_KEY_KEY);
}

export function setUserApiKey(key: string): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(API_KEY_KEY, key);
}

export function clearUserApiKey(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(API_KEY_KEY);
}
