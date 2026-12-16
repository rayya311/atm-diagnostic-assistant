import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';

/** Hash password dengan scrypt + salt acak. Format: "salt:key" (hex). */
export function hash(password) {
  const salt = randomBytes(16).toString('hex');
  const key = scryptSync(password, salt, 32).toString('hex');
  return `${salt}:${key}`;
}

/** Bandingkan password dengan hash tersimpan (waktu konstan). */
export function verify(password, storedHash) {
  try {
    const [salt, key] = String(storedHash || '').split(':');
    if (!salt || !key) return false;

    const derivedKey = scryptSync(password, salt, 32);
    const storedKey = Buffer.from(key, 'hex');

    if (derivedKey.length !== storedKey.length) return false;

    return timingSafeEqual(derivedKey, storedKey);
  } catch (error) {
    console.error('Password verification error:', error);
    return false;
  }
}
