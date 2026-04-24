import { SectionHeader } from '@/components/ui/SectionHeader';

const rows = [
  { id: '01', name: 'Hypertrophy Phase 1', status: 'Template', level: '3/4', athlete: 'Marcus R.' },
  { id: '02', name: 'Fat Loss Protocol', status: 'Assigned', level: '2/4', athlete: 'Elena V.' },
  { id: '03', name: 'Foundational Strength', status: 'Template', level: '1/4', athlete: 'Team Base' },
  { id: '04', name: 'Mobility Flow 2.0', status: 'Template', level: '2/4', athlete: 'Open Library' },
];

export function RoutinesPage() {
  return (
    <section className="p-10">
      <SectionHeader
        eyebrow="Coach / Routines"
        title="Routines"
        description="Vista pro-list para inventario de rutinas, templates y asignaciones. La idea es dejar la base exacta para iterar luego hacia un panel más denso."
        action={
          <div className="flex gap-3">
            <button className="rounded border border-ff-border bg-ff-surface-3 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-white">
              Filtros
            </button>
            <button className="rounded bg-ff-primary px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-ff-primary-dark">
              + Nueva rutina
            </button>
          </div>
        }
      />

      <div className="mt-8 grid gap-8 xl:grid-cols-[minmax(0,1fr)_398px]">
        <div className="overflow-hidden rounded-lg border border-ff-border">
          <div className="border-b border-ff-border bg-black p-8">
            <div className="grid gap-4 md:grid-cols-4">
              {[
                ['Activas', '12'],
                ['Asignadas', '8'],
                ['Fases', '4'],
                ['Archivadas', '3'],
              ].map(([label, value]) => (
                <div key={label} className="rounded border border-ff-border bg-ff-surface p-4">
                  <p className="ff-label text-ff-text-muted">{label}</p>
                  <p className="ff-heading mt-2 text-3xl font-bold">{value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="bg-ff-surface">
                <tr>
                  {['#', 'Routine', 'Status', 'Phase', 'Athlete', 'Actions'].map((column) => (
                    <th
                      key={column}
                      className="px-4 py-4 text-left font-label text-[10px] uppercase tracking-[0.18em] text-ff-text-muted"
                    >
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row, index) => (
                  <tr
                    key={row.id}
                    className={`${
                      index === 0 ? 'bg-ff-primary/5 border-l-2 border-ff-primary' : ''
                    } border-t border-ff-border`}
                  >
                    <td className="px-4 py-5 text-sm text-ff-text-soft">{row.id}</td>
                    <td className="px-4 py-5">
                      <p className="font-display text-sm font-bold uppercase">{row.name}</p>
                      <p className="text-xs uppercase tracking-[0.12em] text-ff-text-muted">
                        Base template
                      </p>
                    </td>
                    <td className="px-4 py-5">
                      <span className="rounded border border-ff-primary/30 bg-ff-primary/5 px-2 py-1 text-[10px] uppercase tracking-[0.16em] text-ff-primary">
                        {row.status}
                      </span>
                    </td>
                    <td className="px-4 py-5 text-sm text-white">{row.level}</td>
                    <td className="px-4 py-5 text-sm text-white">{row.athlete}</td>
                    <td className="px-4 py-5 text-sm text-ff-text-soft">View · Clone</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <aside className="rounded-lg border border-ff-border bg-ff-surface">
          <div className="border-b border-ff-border bg-black/30 p-6">
            <span className="rounded border border-ff-primary/20 bg-ff-primary/10 px-2 py-1 text-[9px] uppercase tracking-[0.16em] text-ff-primary">
              Active selection
            </span>
            <h2 className="ff-heading mt-4 text-3xl font-bold">Hypertrophy Phase 1</h2>
            <p className="mt-2 ff-label text-ff-text-muted">Structural analysis & sequence</p>
          </div>

          <div className="space-y-6 p-6">
            <div className="grid grid-cols-3 gap-3">
              {[
                ['Weeks', '4'],
                ['Blocks', '3'],
                ['Load', '7'],
              ].map(([label, value]) => (
                <div key={label} className="rounded border border-ff-border bg-black/30 p-3 text-center">
                  <p className="ff-label text-[8px]">{label}</p>
                  <p className="mt-1 font-display text-lg font-bold text-ff-primary">{value}</p>
                </div>
              ))}
            </div>

            <div className="space-y-4">
              {[
                ['Block A', 'Bench + Incline', 'Chest / Triceps'],
                ['Block B', 'Press + Fly', 'Anterior chain'],
                ['Block C', 'Accessories + Tempo', 'Shoulders / Lockout'],
              ].map(([title, item, meta], index) => (
                <div key={title} className="relative rounded border border-ff-border bg-black/30 p-4 pl-10">
                  <div className="absolute left-3 top-4 flex h-6 w-6 items-center justify-center rounded border border-ff-primary/40 bg-ff-primary/20 text-[10px] font-bold text-ff-primary">
                    {index + 1}
                  </div>
                  <p className="font-display text-sm font-bold uppercase">{title}</p>
                  <div className="mt-2 flex items-center justify-between rounded border border-ff-border bg-ff-surface px-3 py-2 text-sm">
                    <span>{item}</span>
                    <span className="text-xs text-ff-text-muted">{meta}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded border border-ff-primary/10 bg-ff-primary/5 p-4">
              <p className="ff-label text-ff-primary">Strategic note</p>
              <p className="mt-3 text-sm leading-6 text-ff-text-soft">
                Optimized for athletes transitioning from base phase to power-building. Focus on
                tempo 3-1-1-0 and monitor CNS fatigue weekly.
              </p>
            </div>

            <button className="w-full rounded bg-ff-primary px-4 py-3 font-display text-sm font-bold uppercase tracking-[0.16em] text-ff-primary-dark">
              Open in builder
            </button>
            <div className="grid grid-cols-2 gap-3">
              <button className="rounded border border-ff-border bg-ff-surface-3 px-4 py-3 text-xs font-bold uppercase tracking-[0.16em] text-white">
                Duplicate
              </button>
              <button className="rounded border border-ff-border bg-ff-surface-3 px-4 py-3 text-xs font-bold uppercase tracking-[0.16em] text-white">
                Archive
              </button>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
