import { api } from '@/lib/http/api';
import { persistSession } from '@/lib/http/authStorage';

export type LoginPayload = {
  email: string;
  password: string;
};

export type RegisterPayload = {
  fullName: string;
  email: string;
  password: string;
};

export type AuthResponse = {
  token: string;
  refreshToken: string;
  email: string;
  fullName: string;
  roles: string[];
  expiresIn: number;
};

export async function login(payload: LoginPayload) {
  const { data } = await api.post<AuthResponse>('/api/v1/auth/login', payload);
  persistSession(data.token, data.refreshToken);
  return data;
}

export async function register(payload: RegisterPayload) {
  const { data } = await api.post('/api/v1/users/register', payload);
  return data;
}

export async function requestRecovery(email: string) {
  /**
   * El backend aún no expone recuperación real.
   * Dejamos el contrato listo para reemplazarlo cuando exista endpoint dedicado.
   */
  return Promise.resolve({
    ok: true,
    email,
    message: 'Recovery flow placeholder until backend endpoint is available.',
  });
}
