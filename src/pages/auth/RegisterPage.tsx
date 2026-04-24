import { FormEvent, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { register } from '@/features/auth/api/authApi';

export function RegisterPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  function updateField(name: keyof typeof form, value: string) {
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError(null);

    if (form.password !== form.confirmPassword) {
      setError('Las contraseñas deben coincidir para inicializar el perfil.');
      return;
    }

    setLoading(true);

    try {
      await register({
        fullName: form.fullName,
        email: form.email,
        password: form.password,
      });
      navigate('/login');
    } catch {
      setError('No pudimos registrar el perfil todavía. Revisa los datos e intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="mx-auto min-h-screen max-w-[1280px] px-6 py-24">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,486px)_minmax(0,1fr)]">
        <div className="flex flex-col justify-center">
          <div className="inline-flex w-fit rounded-xl border border-ff-primary/20 bg-ff-primary/10 px-3 py-1">
            <span className="ff-label text-ff-primary">Coach Performance System</span>
          </div>

          <h1 className="ff-heading mt-6 max-w-md text-5xl font-bold uppercase leading-none md:text-6xl">
            Unleash the elite version.
          </h1>
          <p className="mt-6 max-w-md text-lg leading-8 text-ff-text-soft">
            Launch the first FitFatLab coach experience with clean onboarding, dark premium
            identity, and a structure that already feels like a real product.
          </p>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <div className="rounded-lg border-l-2 border-ff-primary/30 bg-ff-surface p-6">
              <p className="ff-heading text-lg font-bold uppercase">Data integrity</p>
              <p className="mt-2 text-sm text-ff-text-soft">
                Structured access, secure registration, and backend-ready flows from day one.
              </p>
            </div>
            <div className="rounded-lg border-l-2 border-ff-cream/30 bg-ff-surface p-6">
              <p className="ff-heading text-lg font-bold uppercase">Instant sync</p>
              <p className="mt-2 text-sm text-ff-text-soft">
                Frontend prepared to connect with the Spring API without guessing payloads.
              </p>
            </div>
          </div>

          <div className="mt-8 overflow-hidden rounded-lg border border-ff-border bg-black/40">
            <div className="h-72 bg-[linear-gradient(180deg,rgba(255,255,255,0.18),rgba(5,5,5,0.1)),radial-gradient(circle_at_top,rgba(78,246,152,0.16),transparent_45%)]" />
            <div className="border-t border-ff-border px-4 py-4">
              <p className="ff-label text-ff-primary">FitFatLab / Performance Capture</p>
            </div>
          </div>
        </div>

        <div className="ff-card rounded-2xl border px-8 py-10 md:px-12">
          <div>
            <h2 className="ff-heading text-4xl font-bold uppercase">Initialize profile</h2>
            <p className="mt-2 text-sm text-ff-text-soft">
              Enter your credentials to begin the performance sequence.
            </p>
          </div>

          <div className="mt-8 space-y-4">
            <button className="h-12 w-full rounded border border-ff-border bg-ff-surface-3 text-sm font-medium text-white">
              Continue with Google
            </button>
            <button className="h-12 w-full rounded border border-ff-border bg-ff-surface-3 text-sm font-medium text-white">
              Continue with Apple
            </button>
          </div>

          <div className="my-8 flex items-center gap-4">
            <div className="h-px flex-1 bg-ff-border" />
            <span className="ff-label text-ff-text-muted">Or register manually</span>
            <div className="h-px flex-1 bg-ff-border" />
          </div>

          <form className="space-y-5" onSubmit={handleSubmit}>
            <label className="block">
              <span className="ff-label">Full name</span>
              <input
                className="mt-2 h-12 w-full rounded border border-ff-border bg-black px-4 outline-none transition focus:border-ff-primary"
                placeholder="Coach Marcus"
                value={form.fullName}
                onChange={(event) => updateField('fullName', event.target.value)}
              />
            </label>

            <label className="block">
              <span className="ff-label">Email address</span>
              <input
                className="mt-2 h-12 w-full rounded border border-ff-border bg-black px-4 outline-none transition focus:border-ff-primary"
                placeholder="coach@fitfatlab.com"
                type="email"
                value={form.email}
                onChange={(event) => updateField('email', event.target.value)}
              />
            </label>

            <div className="grid gap-5 md:grid-cols-2">
              <label className="block">
                <span className="ff-label">Password</span>
                <input
                  className="mt-2 h-12 w-full rounded border border-ff-border bg-black px-4 outline-none transition focus:border-ff-primary"
                  placeholder="Strong password"
                  type="password"
                  value={form.password}
                  onChange={(event) => updateField('password', event.target.value)}
                />
              </label>

              <label className="block">
                <span className="ff-label">Repeat password</span>
                <input
                  className="mt-2 h-12 w-full rounded border border-ff-border bg-black px-4 outline-none transition focus:border-ff-primary"
                  placeholder="Repeat password"
                  type="password"
                  value={form.confirmPassword}
                  onChange={(event) => updateField('confirmPassword', event.target.value)}
                />
              </label>
            </div>

            {error ? <p className="text-sm text-red-300">{error}</p> : null}

            <button
              className="ff-heading flex h-14 w-full items-center justify-center rounded bg-ff-primary text-sm font-bold uppercase tracking-[0.14em] text-ff-primary-dark disabled:opacity-70"
              disabled={loading}
              type="submit"
            >
              {loading ? 'Creating profile...' : 'Initialize profile'}
            </button>
          </form>

          <p className="mt-10 text-center text-sm text-ff-text-soft">
            Already synchronized?{' '}
            <Link className="font-medium text-ff-primary underline" to="/login">
              Login to terminal
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
