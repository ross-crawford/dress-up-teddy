export const COOKIE = 'unlocked';

// Cookie value = HMAC(AUTH_SECRET, PASSCODE): can't be forged without the secret, and changing either logs everyone out.
export async function token() {
  const { PASSCODE, AUTH_SECRET } = process.env;
  if (!PASSCODE || !AUTH_SECRET) throw new Error('Set PASSCODE and AUTH_SECRET env vars');
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey('raw', enc.encode(AUTH_SECRET), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode(PASSCODE));
  return Array.from(new Uint8Array(sig), b => b.toString(16).padStart(2, '0')).join('');
}
