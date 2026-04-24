import { FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';

import { requestRecovery } from '@/features/auth/api/authApi';

export function RecoveryPage() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const response = await requestRecovery(email);
    setMessage(response.message);
  }

  return (
    <section className="mx-auto flex min-h-screen max-w-4xl items-center px-6 py-16">
      <div className="ff-card w-full rounded-2xl border p-10 md:p-14">
        <p className="ff-label text-ff-primary">Access recovery</p>
        <h1 className="ff-heading mt-4 text-4xl font-bold uppercase">
          Resume your coach sequence
        </h1>
        <p className="mt-4 max-w-xl text-ff-text-soft">
          We still need to wire the final backend endpoint, but the screen and workflow are ready
          so the product no longer feels incomplete while we keep building.
        </p>

        <form className="mt-8 max-w-xl space-y-5" onSubmit={handleSubmit}>
          <label className="block">
            <span className="ff-label">Account email</span>
            <input
              className="mt-2 h-12 w-full rounded border border-ff-border bg-black px-4 outline-none transition focus:border-ff-primary"
              placeholder="coach@fitfatlab.com"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </label>

          <button className="ff-heading rounded bg-ff-primary px-8 py-4 text-sm font-bold uppercase tracking-[0.14em] text-ff-primary-dark">
            Trigger recovery
          </button>
        </form>

        {message ? (
          <div className="mt-6 rounded-lg border border-ff-primary/20 bg-ff-primary/10 p-4 text-sm text-ff-text-soft">
            {message}
          </div>
        ) : null}

        <div className="mt-10">
          <Link className="text-sm text-ff-primary underline" to="/login">
            Back to login
          </Link>
        </div>
      </div>
    </section>
  );
}
