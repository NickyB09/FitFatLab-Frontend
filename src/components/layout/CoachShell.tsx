import { NavLink, Outlet } from 'react-router-dom';

const coachNav = [
  { label: 'Dashboard', to: '/coach/dashboard' },
  { label: 'Alumnos', to: '/coach/students' },
  { label: 'Rutinas', to: '/coach/routines' },
  { label: 'Builder', to: '/coach/routines/builder' },
  { label: 'Schedules', to: '/coach/schedules' },
  { label: 'Nutrición', to: '/coach/nutrition/builder' },
];

export function CoachShell() {
  return (
    <div className="min-h-screen bg-ff-bg text-ff-text">
      <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-ff-border bg-black/70 px-6 backdrop-blur-xl">
        <div className="flex items-center gap-8">
          <span className="ff-heading text-2xl font-bold tracking-tight text-ff-primary">
            FITFATLAB
          </span>
          <div className="hidden items-center gap-6 md:flex">
            <span className="ff-label text-ff-text-muted">COACH SYSTEM</span>
            <span className="ff-label text-ff-primary">FRONTEND MVP</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden rounded-full border border-ff-primary/20 px-4 py-2 text-xs uppercase tracking-[0.24em] text-ff-text-soft md:block">
            Coach Marcus
          </div>
          <div className="h-10 w-10 rounded-full border border-ff-primary/20 bg-ff-surface-3" />
        </div>
      </header>

      <div className="grid min-h-[calc(100vh-4rem)] grid-cols-1 lg:grid-cols-[288px_minmax(0,1fr)]">
        <aside className="border-r border-ff-border bg-[#0a0a0a] p-8">
          <div className="mb-10 rounded-xl border border-ff-border bg-ff-surface p-4">
            <p className="ff-heading text-2xl font-bold text-ff-primary">FITFATLAB</p>
            <p className="mt-1 text-xs uppercase tracking-[0.2em] text-ff-text-soft">
              Performance OS
            </p>
          </div>

          <nav className="space-y-2">
            {coachNav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  [
                    'flex items-center rounded-md px-4 py-3 transition-colors',
                    isActive
                      ? 'border-l-4 border-ff-primary bg-ff-surface-3 text-ff-primary'
                      : 'text-ff-text-soft hover:bg-ff-surface',
                  ].join(' ')
                }
              >
                <span className="ff-heading text-sm font-bold uppercase tracking-wide">
                  {item.label}
                </span>
              </NavLink>
            ))}
          </nav>

          <div className="mt-10 rounded-lg border border-ff-border bg-ff-surface p-4">
            <button className="ff-heading flex w-full items-center justify-center rounded-md bg-ff-primary px-4 py-3 text-sm font-bold uppercase tracking-wider text-ff-primary-dark">
              + Nuevo atleta
            </button>
            <div className="mt-4 space-y-2 border-t border-ff-border pt-4 text-xs uppercase tracking-[0.2em] text-ff-text-soft">
              <div>Soporte</div>
              <div>Cerrar sesión</div>
            </div>
          </div>
        </aside>

        <main className="min-w-0 bg-ff-bg">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
