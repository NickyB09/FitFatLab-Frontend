import { SectionHeader } from '@/components/ui/SectionHeader';

const week = [
  { day: 'Mon', date: '21', items: ['08:00 Marcus R.', 'Strength A'] },
  { day: 'Tue', date: '22', items: ['10:30 Elena G.', 'Mobility Flow'] },
  { day: 'Wed', date: '23', items: ['09:15 Alex Chen', 'VO2 Max Test'], active: true },
  { day: 'Thu', date: '24', items: ['07:00 Team Delta', 'Endurance'] },
  { day: 'Fri', date: '25', items: ['11:00 David L.', 'Hypertrophy'] },
  { day: 'Sat', date: '26', items: ['Open slots'], faded: true },
  { day: 'Sun', date: '27', items: ['Recovery'], faded: true },
];

export function SchedulesPage() {
  return (
    <section className="p-10">
      <SectionHeader
        eyebrow="Coach / Schedule"
        title="Schedule management"
        description="Weekly planner con columna activa de hoy, formulario rápido lateral y snapshots de carga/capacidad."
        action={
          <div className="flex gap-3">
            <button className="rounded border border-ff-primary/20 px-5 py-3 text-sm text-ff-primary">
              Today
            </button>
            <button className="rounded bg-ff-primary px-5 py-3 text-sm font-bold text-ff-primary-dark">
              + Add slot
            </button>
          </div>
        }
      />

      <div className="mt-10 grid gap-6 xl:grid-cols-[minmax(0,1fr)_226px]">
        <div className="rounded-lg bg-ff-surface p-4">
          <div className="grid grid-cols-7 gap-4">
            {week.map((slot) => (
              <div
                key={`${slot.day}-${slot.date}`}
                className={`rounded-t-md border-b ${
                  slot.active
                    ? 'border-ff-primary bg-ff-primary/6'
                    : 'border-transparent bg-ff-surface-3'
                } px-4 py-4`}
              >
                <p className={`ff-label ${slot.active ? 'text-ff-primary' : ''}`}>{slot.day}</p>
                <p
                  className={`ff-heading mt-1 text-3xl font-bold ${
                    slot.active ? 'text-ff-primary' : 'text-white'
                  }`}
                >
                  {slot.date}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-4 border-t border-ff-border bg-black/20 p-4">
            {week.map((slot) => (
              <div
                key={`${slot.day}-${slot.date}-body`}
                className={`min-h-[420px] rounded p-2 ${
                  slot.active ? 'border border-ff-primary/10 bg-ff-primary/5' : 'bg-black/20'
                } ${slot.faded ? 'opacity-60' : ''}`}
              >
                {slot.items.map((item, index) => (
                  <div
                    key={item}
                    className={`mb-3 rounded border-l-4 p-3 ${
                      slot.active && index === 0
                        ? 'border-ff-primary bg-ff-primary text-ff-primary-dark'
                        : slot.day === 'Fri'
                          ? 'border-ff-primary bg-ff-surface-3'
                          : slot.day === 'Wed' && index === 1
                            ? 'border-ff-lime bg-ff-surface-3'
                            : 'border-ff-primary/40 bg-ff-surface-3'
                    }`}
                  >
                    <p className={`text-xs ${slot.active && index === 0 ? 'text-ff-primary-dark/70' : 'text-ff-text-soft'}`}>
                      {index === 0 ? item : ''}
                    </p>
                    <p className="mt-1 font-display text-sm font-bold">{item}</p>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <aside className="space-y-6">
          <article className="rounded-lg bg-ff-surface-2 p-6">
            <h2 className="ff-heading text-xl font-bold text-ff-primary">Schedule session</h2>
            <div className="mt-6 space-y-4">
              <label className="block">
                <span className="ff-label">Student name</span>
                <input
                  className="mt-2 h-11 w-full rounded bg-black px-3 text-sm outline-none"
                  placeholder="Search student..."
                />
              </label>
              <div className="grid grid-cols-2 gap-4">
                <label className="block">
                  <span className="ff-label">Start time</span>
                  <input
                    className="mt-2 h-11 w-full rounded bg-black px-3 text-sm outline-none"
                    placeholder="09:15"
                  />
                </label>
                <label className="block">
                  <span className="ff-label">Duration</span>
                  <input
                    className="mt-2 h-11 w-full rounded bg-black px-3 text-sm outline-none"
                    placeholder="60 min"
                  />
                </label>
              </div>
              <label className="block">
                <span className="ff-label">Session notes</span>
                <textarea
                  className="mt-2 h-24 w-full rounded bg-black px-3 py-3 text-sm outline-none"
                  placeholder="Focus on eccentric phase today..."
                />
              </label>
              <button className="w-full rounded bg-ff-primary px-4 py-3 text-sm font-bold text-ff-primary-dark">
                Save session
              </button>
            </div>
          </article>

          <article className="space-y-4">
            <div className="flex items-center justify-between px-2">
              <h2 className="ff-heading text-sm font-bold uppercase tracking-[0.18em] text-ff-text-soft">
                Today’s list
              </h2>
              <span className="rounded-full bg-ff-primary/10 px-2 py-1 text-[10px] text-ff-primary">
                04 items
              </span>
            </div>

            {[
              ['Alex Chen', '09:15 · VO2 test'],
              ['Elena Gomez', '11:00 · Mobility flow'],
              ['Sarah J.', '14:00 · Recovery'],
            ].map(([name, meta], index) => (
              <div
                key={name}
                className={`rounded-lg bg-ff-surface-2 p-4 ${index === 2 ? 'opacity-60' : ''}`}
              >
                <p className="font-display text-sm font-bold text-white">{name}</p>
                <p className="mt-1 text-xs text-ff-text-soft">{meta}</p>
              </div>
            ))}
          </article>
        </aside>
      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-4">
        {[
          ['Weekly load', '18h'],
          ['Total athletes', '24'],
          ['Peak hours', 'AM'],
          ['Next evaluation', 'Apr 28'],
        ].map(([label, value], index) => (
          <article key={label} className="ff-grid-card p-6">
            <p className="ff-label">{label}</p>
            <p className={`ff-heading mt-4 text-4xl font-bold ${index === 0 ? 'text-white' : 'text-white'}`}>{value}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
