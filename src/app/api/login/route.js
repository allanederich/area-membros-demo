import { NextResponse } from 'next/server';
import { COOKIE, sessionToken, checkCredentials } from '@/lib/auth';

export const runtime = 'nodejs';

export async function POST(request) {
  let body = {};
  try { body = await request.json(); } catch {}
  const { user, pass } = body;

  if (!checkCredentials(user, pass)) {
    return NextResponse.json({ ok: false, error: 'Usuário ou senha inválidos.' }, { status: 401 });
  }

  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE, sessionToken(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 30, // 30 dias
  });
  return res;
}
