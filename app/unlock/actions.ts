'use server';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { COOKIE, token } from '@/lib/auth';

export async function unlock(code: string) {
  if (code !== process.env.PASSCODE) return false;
  // No maxAge: a session cookie, gone when the browser closes.
  (await cookies()).set(COOKIE, await token(), { httpOnly: true, secure: true, sameSite: 'lax', path: '/' });
  redirect('/');
}
