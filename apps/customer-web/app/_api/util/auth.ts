import { cookies } from 'next/headers';

const TOKEN_KEY = 'accessToken';
const REFRESH_TOKEN_KEY = 'refreshToken';
const USERNAME_KEY = 'username';

export async function setAuthToken(payload: {
  username: string;
  access: string;
  refresh: string;
  expiresIn: number;
}) {
  const ck = await cookies();
  ck.set(TOKEN_KEY, payload.access, { maxAge: payload.expiresIn });

  /** 1 year max age for refresh token and username */
  const maxAge = 60 * 60 * 24 * 365;
  ck.set(REFRESH_TOKEN_KEY, payload.refresh, { maxAge });
  ck.set(USERNAME_KEY, payload.username, { maxAge });
}

export async function setAccessToken(token: string, expiration = 60 * 60) {
  const ck = await cookies();
  return ck.set(TOKEN_KEY, token, { maxAge: expiration });
}

export async function getAuthToken() {
  const ck = await cookies();
  return {
    username: ck.get(USERNAME_KEY)?.value,
    access: ck.get(TOKEN_KEY)?.value,
    refresh: ck.get(REFRESH_TOKEN_KEY)?.value,
  };
}
