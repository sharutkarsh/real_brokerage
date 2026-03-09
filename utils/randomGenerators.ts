// Secure random number (crypto works in Node.js/Playwright)
import crypto from 'crypto';

export function randomNumber(min: number = 1, max: number = 1000): number {
  return crypto.randomInt(min, max);
}

// Random alphanumeric string (e.g., for emails)
export function randomString(
  length: number = 5,
  chars: string = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789',
): string {
  let result = '';
  const randomBytes = crypto.randomBytes(length);
  for (let i = 0; i < length; i++) {
    result += chars[randomBytes[i] % chars.length];
  }
  return result;
}
