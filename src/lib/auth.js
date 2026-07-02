export const COOKIE = 'orbita_demo_auth';

// Demo pública: qualquer um entra. Credenciais fixas de demonstração.
export const DEMO_USER = 'demo';
export const DEMO_PASS = 'demo';

export function sessionToken() {
  return process.env.SESSION_TOKEN || 'orbita-demo-token';
}

export function checkCredentials(user, pass) {
  const U = process.env.ACCESS_USER || DEMO_USER;
  const P = process.env.ACCESS_PASSWORD || DEMO_PASS;
  return typeof user === 'string' && typeof pass === 'string' &&
    user.trim().toLowerCase() === U.toLowerCase() && pass === P;
}
