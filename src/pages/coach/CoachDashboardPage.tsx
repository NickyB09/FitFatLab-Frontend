import { SectionHeader } from '@/components/ui/SectionHeader';
import { StatCard } from '@/components/ui/StatCard';

const priorityRows = [
  { student: 'Erik Sørensen', status: 'Activo', session: 'Hoy, 14:00', progress: '94%' },
  { student: 'Elena Vance', status: 'Pendiente', session: 'TBD', progress: '12%' },
];

export function CoachDashboardPage() {
  return (
    <section className="p-10">
      <SectionHeader
        eyebrow="FitFatLab / Dashboard"
        title="Bienvenido, Coach Marcus."
        description="Tienes 4 solicitudes pendientes. Este dashboard principal prioriza lectura rápida, identidad premium y accesos inmediatos para portfolio."
        action={
          <button className="rounded bg-ff-cream px-6 py-4 font-display text-sm font-bold uppercase tracking-wider text-[#4f6700]">
            Asignar rutina
          </button>
        }
      />

      <div className="mt-10 grid gap-4 xl:grid-cols-4">
        <StatCard label="Alumnos activos" value="42" hint="+4 este mes" accent="green" />
        <StatCard label="Pendientes" value="08" hint="Acción requerida inmediata" accent="lime" />
        <StatCard label="Rutinas esta semana" value="124" hint="80% del objetivo semanal" />
        <StatCard label="Sesiones hoy" value="15" hint="4 bloques ya confirmados" accent="green" />
      </div>

      <div className="mt-8 grid gap-8 xl:grid-cols-[minmax(0,2fr)_320px]">
        <div className="space-y-8">
          <article className="ff-grid-card overflow-hidden">
            <div className="flex items-center justify-between border-b border-ff-border px-6 py-5">
              <h2 className="ff-heading text-xl font-bold uppercase">Estudiantes prioritarios</h2>
              <span className="rounded bg-ff-surface-3 px-3 py-1 text-[10px] uppercase tracking-[0.14em] text-ff-text-muted">
                Filtrar por desempeño
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead className="bg-black/35">
                  <tr className="text-left">
                    {['Estudiante', 'Estado', 'Próxima sesión', 'Progreso', 'Acciones'].map(
                      (column) => (
                        <th
                          key={column}
                          className="px-6 py-4 font-label text-[10px] uppercase tracking-[0.18em] text-ff-text-muted"
                        >
                          {column}
                        </th>
                      ),
                    )}
                  </tr>
                </thead>
                <tbody>
                  {priorityRows.map((row) => (
                    <tr key={row.student} className="border-t border-ff-border">
                      <td className="px-6 py-5">
                        <p className="ff-heading text-sm font-bold uppercase">{row.student}</p>
                        <p className="text-xs text-ff-text-muted">Athlete</p>
                      </td>
                      <td className="px-6 py-5">
                        <span className="rounded bg-ff-primary/10 px-2 py-1 text-[10px] uppercase tracking-[0.14em] text-ff-primary">
                          {row.status}
                        </span>
                      </td>
                      <td className="px-6 py-5 text-sm text-white">{row.session}</td>
                      <td className="px-6 py-5 text-sm text-white">{row.progress}</td>
                      <td className="px-6 py-5 text-sm text-ff-text-soft">Ver · Edit · Ajustar</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </article>

          <div className="grid gap-6 md:grid-cols-2">
            <article className="ff-grid-card p-8">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded bg-ff-primary/10 text-ff-primary">
                ▣
              </div>
              <h3 className="ff-heading text-3xl font-bold uppercase leading-tight">
                64 plantillas de rutina
              </h3>
              <p className="mt-5 text-sm leading-7 text-ff-text-muted">
                Protocolos avanzados de fuerza, HIIT y recuperación calibrados para el rendimiento.
              </p>
              <button className="mt-8 font-display text-xs font-bold uppercase tracking-[0.18em] text-white">
                Explorar biblioteca →
              </button>
            </article>

            <article className="ff-grid-card p-8">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded bg-ff-primary/10 text-ff-primary">
                ◫
              </div>
              <h3 className="ff-heading text-3xl font-bold uppercase leading-tight">
                32 planes de comida activos
              </h3>
              <p className="mt-5 text-sm leading-7 text-ff-text-muted">
                Macros personalizados y plantillas de nutrición para resistencia e hipertrofia.
              </p>
              <button className="mt-8 font-display text-xs font-bold uppercase tracking-[0.18em] text-white">
                Crear nuevo →
              </button>
            </article>
          </div>
        </div>

        <div className="space-y-6">
          <article className="ff-grid-card p-6">
            <div className="flex items-center justify-between">
              <h2 className="ff-heading text-lg font-bold uppercase">Agenda de hoy</h2>
              <span className="ff-label text-ff-text-muted">Oct 24</span>
            </div>
            <div className="mt-6 space-y-6">
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-ff-primary">10:30 - 11:30</p>
                <p className="mt-1 font-display text-sm font-bold text-white">PT: Marcus G.</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-ff-text-muted">13:00 - 14:00</p>
                <p className="mt-1 font-display text-sm font-bold text-white">
                  Llamada nutrición: Sarah J.
                </p>
              </div>
              <div className="opacity-60">
                <p className="text-xs uppercase tracking-[0.16em] text-ff-text-muted">16:00 - 17:30</p>
                <p className="mt-1 font-display text-sm font-bold text-white">Sesión grupal</p>
              </div>
            </div>
          </article>

          <article className="ff-grid-card space-y-4 p-6">
            <h2 className="ff-heading text-sm font-bold uppercase tracking-[0.18em] text-ff-text-muted">
              Alertas del sistema
            </h2>

            <div className="rounded border-l-2 border-ff-danger bg-ff-danger/10 p-4">
              <p className="font-display text-sm font-bold">3 alumnos sin rutina</p>
              <p className="mt-1 text-xs text-ff-text-muted">
                Riesgo de abandono. Atención requerida.
              </p>
            </div>

            <div className="rounded border-l-2 border-ff-cream bg-ff-cream/10 p-4">
              <p className="font-display text-sm font-bold">2 solicitudes pendientes</p>
              <p className="mt-1 text-xs text-ff-text-muted">
                Revisa los perfiles de los atletas ahora.
              </p>
            </div>
          </article>

          <article className="overflow-hidden rounded-lg border border-ff-border bg-[#171717]">
            <div className="h-28 bg-[linear-gradient(180deg,rgba(255,255,255,0.1),rgba(14,14,14,0.3)),radial-gradient(circle_at_top_right,rgba(89,255,160,0.22),transparent_45%)]" />
            <div className="p-6">
              <p className="ff-heading text-3xl font-bold uppercase text-ff-primary">
                Performance Lab
              </p>
              <p className="mt-2 ff-label text-white">Gestión de atletas</p>
              <button className="mt-4 rounded-full border border-ff-primary/40 px-4 py-2 text-[10px] uppercase tracking-[0.18em] text-white">
                Configuración
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
