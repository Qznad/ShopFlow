'use client';

import { User } from '@/types';

const ACCESS_TOKEN_KEY = 'accessToken';
const REFRESH_TOKEN_KEY = 'refreshToken';

export function getAccessToken(): string | null {
  if (typeof window === 'undefined') {
    return null;
  }

  return sessionStorage.getItem(ACCESS_TOKEN_KEY);
}

export function setTokens(accessToken: string, refreshToken: string) {
  if (typeof window === 'undefined') {
    return;
  }

  sessionStorage.setItem(ACCESS_TOKEN_KEY, accessToken);
  sessionStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
}

export function clearTokens() {
  if (typeof window === 'undefined') {
    return;
  }

  sessionStorage.removeItem(ACCESS_TOKEN_KEY);
  sessionStorage.removeItem(REFRESH_TOKEN_KEY);
}

export function decodeUserFromToken(token: string): User | null {
  try {
    const payload = JSON.parse(atob(token.split('.')[1] ?? ''));

    if (!payload?.sub || !payload?.prenom || !payload?.nom || !payload?.role) {
      return null;
    }

    return {
      id: Number(payload.userId ?? 0),
      email: payload.sub,
      prenom: payload.prenom,
      nom: payload.nom,
      role: payload.role,
      actif: true,
      dateCreation: new Date().toISOString(),
    };
  } catch (error) {
    console.error('Error decoding token:', error);
    return null;
  }
}
