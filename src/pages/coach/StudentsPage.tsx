import { SectionHeader } from '@/components/ui/SectionHeader';

const students = [
  { name: 'Marcus Chen', status: 'Active', lastCheckIn: 'Hoy, 09:00', mealPlan: 'Editable' },
  { name: 'Elena Vance', status: 'Active', lastCheckIn: 'Ayer, 20:00', mealPlan: 'Bloqueado' },
  { name: 'Mateo Ruiz', status: 'Active', lastCheckIn: 'Hace 2 días', mealPlan: 'Editable' },
];

export function StudentsPage() {
  return (
    <section className="p-10">
      <SectionHeader
        eyebrow="Coach / Alumnos"
        title="Gestión de alumnos"
        description="Tabla principal del roster con tabs, estados y acciones rápidas para que luego conectemos el módulo real al backend de coaching."
        action={
          <button className="rounded bg-ff-primary px-6 py-3 font-display text-sm font-bold uppercase tracking-[0.14em] text-ff-primary-dark">
            Invitar atleta
          </button>
        }
      />

      <div className="mt-10 rounded border border-ff-border bg-ff-surface p-2">
        <div className="flex flex-wrap gap-2 rounded border border-ff-border bg-black/20 p-1">
          {['Todos', 'Activos', 'Revisión', 'Archivados'].map((tab, index) => (
            <button
              key={tab}
              className={`rounded px-6 py-2 font-display text-xs font-bold uppercase tracking-[0.14em] ${
                index === 0 ? 'bg-ff-surface-3 text-ff-primary' : 'text-ff-text-soft'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="mt-6 overflow-x-auto rounded-lg border border-ff-border bg-ff-surface-3/60">
          <table className="min-w-full">
            <thead className="bg-white/3">
              <tr>
                {['Nombre', 'Estado', 'Último check-in', 'Meal plan', 'Acción'].map((column) => (
                  <th
                    key={column}
                    className="px-8 py-6 text-left font-display text-[10px] font-bold uppercase tracking-[0.2em] text-ff-text-soft"
                  >
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {students.map((student, index) => (
                <tr key={student.name} className={index ? 'border-t border-ff-border' : ''}>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-full border border-ff-primary/20 bg-ff-surface" />
                      <div>
                        <p className="font-display text-sm font-bold uppercase">{student.name}</p>
                        <p className="text-xs uppercase tracking-[0.12em] text-ff-text-soft">
                          High performance
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <span className="rounded bg-ff-primary/10 px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-ff-primary">
                      {student.status}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-sm text-ff-text-soft">{student.lastCheckIn}</td>
                  <td className="px-8 py-6 text-sm text-ff-text-soft">{student.mealPlan}</td>
                  <td className="px-8 py-6 text-right">
                    <button className="font-display text-xs font-bold uppercase tracking-[0.16em] text-ff-text-soft">
                      Ver perfil
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-10 grid gap-6 xl:grid-cols-3">
        <article className="ff-grid-card p-6">
          <p className="ff-label">Capacity</p>
          <p className="ff-heading mt-3 text-4xl font-bold">12 / 20</p>
          <div className="mt-3 h-1 rounded-full bg-ff-surface-3">
            <div className="h-1 w-3/5 rounded-full bg-ff-primary" />
          </div>
          <p className="mt-4 text-sm text-ff-text-soft">
            8 slots available for new elite athletes this season.
          </p>
        </article>

        <article className="ff-grid-card p-6">
          <p className="ff-label">Meal plan autonomy</p>
          <p className="ff-heading mt-3 text-4xl font-bold">75%</p>
          <p className="mt-4 text-sm text-ff-primary">Nutritional autonomy enabled</p>
          <p className="mt-4 text-sm text-ff-text-soft">
            9 of 12 athletes have permission to modify their meal plans.
          </p>
        </article>

        <article className="ff-grid-card p-6">
          <p className="ff-label">Retention outlook</p>
          <p className="ff-heading mt-3 text-4xl font-bold">18m</p>
          <p className="mt-4 text-sm text-ff-primary">+12% from last quarter</p>
          <p className="mt-4 text-sm text-ff-text-soft">
            High-performance athletes show longer commitment cycles.
          </p>
        </article>
      </div>
    </section>
  );
}
