import { FormEvent, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

import { login } from '@/features/auth/api/authApi';

export function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setLoading(true);
    setError(null);

    try {
      await login({ email, password });
      navigate('/coach/dashboard');
    } catch (caughtError) {
      if (axios.isAxiosError(caughtError)) {
        const backendMessage =
          (caughtError.response?.data as { message?: string } | undefined)?.message ??
          (caughtError.response?.data as { error?: string } | undefined)?.error;

        setError(backendMessage ?? 'No pudimos autenticar la sesión. Verifica tus credenciales.');
      } else {
        setError('No pudimos autenticar la sesión. Verifica tus credenciales.');
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="mx-auto flex min-h-screen max-w-[1280px] items-center justify-center px-6 py-12">
      <div className="w-full max-w-[440px]">
        <div className="mb-8 text-center">
          <h1 className="ff-heading text-4xl font-bold text-ff-primary">FITFATLAB</h1>
          <p className="ff-label mt-2 text-ff-text-soft">Performance OS</p>
        </div>

        <div className="ff-card rounded-lg border px-12 py-10">
          <div>
            <h2 className="ff-heading text-3xl font-bold uppercase">Log In</h2>
            <p className="mt-2 text-sm text-ff-text-soft">
              Enter credentials to resume synchronization.
            </p>
          </div>

          <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
            <label className="block">
              <span className="ff-label">Email</span>
              <input
                className="mt-3 h-14 w-full rounded border border-ff-border bg-black px-4 text-sm outline-none transition focus:border-ff-primary"
                placeholder="email@performance.io"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
            </label>

            <label className="block">
              <span className="ff-label">Password</span>
              <input
                className="mt-3 h-14 w-full rounded border border-ff-border bg-black px-4 text-sm outline-none transition focus:border-ff-primary"
                placeholder="••••••••••••"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
            </label>

            <div className="flex items-center justify-between text-xs uppercase tracking-[0.12em]">
              <label className="flex items-center gap-3 text-ff-text-soft">
                <input type="checkbox" className="h-4 w-4 accent-ff-primary" />
                Persist data
              </label>

              <Link className="text-ff-primary" to="/recovery-access">
                Recovery access
              </Link>
            </div>

            {error ? <p className="text-sm text-red-300">{error}</p> : null}

            <button
              className="ff-heading flex h-14 w-full items-center justify-center rounded bg-ff-primary text-sm font-bold uppercase tracking-[0.1em] text-ff-primary-dark disabled:opacity-70"
              disabled={loading}
              type="submit"
            >
              {loading ? 'Sincronizando...' : 'Open Dashboard'}
            </button>
          </form>

          <div className="mt-10 border-t border-ff-border pt-8 text-center">
            <p className="ff-label text-ff-text-muted">Need a new profile?</p>
            <Link
              className="mt-4 inline-flex rounded-xl border border-ff-border px-8 py-3 font-display text-sm font-bold text-white"
              to="/register"
            >
              Register now
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
