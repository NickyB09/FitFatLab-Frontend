import { SectionHeader } from '@/components/ui/SectionHeader';

const warmupExercises = [
  { name: 'Cat-Cow with Thoracic Rotation', reps: '8', rest: '30s', tempo: '2111' },
];

export function RoutineBuilderPage() {
  return (
    <section className="p-10">
      <SectionHeader
        eyebrow="Coach / Routines / Builder"
        title="Routine builder"
        description="Primera estructura del constructor: configuración general, bloques modulares y sidebar de resumen. Está pensada para que luego podamos conectar ejercicios reales y persistencia."
      />

      <div className="mt-10 grid gap-10 xl:grid-cols-[minmax(0,1fr)_384px]">
        <div className="space-y-10">
          <article className="relative rounded-lg border border-ff-border bg-ff-surface p-10">
            <div className="absolute -right-3 -top-3 text-8xl font-black text-white/5">◇</div>

            <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_243px]">
              <label className="block">
                <span className="ff-label">Routine name</span>
                <input
                  className="mt-3 h-16 w-full rounded border border-ff-border bg-black px-6 font-display text-2xl font-bold outline-none transition focus:border-ff-primary"
                  defaultValue="Hypertrophy Phase 1: Push Strength"
                />
              </label>

              <label className="block">
                <span className="ff-label">Primary goal</span>
                <div className="mt-3 flex h-[93px] items-center rounded border border-ff-border bg-black px-6 text-lg text-white">
                  Hypertrophy
                </div>
              </label>
            </div>

            <label className="mt-6 block">
              <span className="ff-label">Coaching intent</span>
              <textarea
                className="mt-3 h-24 w-full rounded border border-ff-border bg-black px-6 py-4 text-base text-ff-text-soft outline-none transition focus:border-ff-primary"
                defaultValue="Focus on explosive concentric and controlled eccentric (3011). Minimal rest between accessory sets."
              />
            </label>
          </article>

          <article>
            <div className="mb-6 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded bg-ff-primary font-display font-black text-ff-primary-dark">
                  01
                </div>
                <h2 className="ff-heading text-3xl font-bold uppercase">Warm-up</h2>
              </div>
              <button className="font-display text-xs font-bold uppercase tracking-[0.18em] text-ff-text-soft">
                Delete block
              </button>
            </div>

            {warmupExercises.map((exercise) => (
              <article
                key={exercise.name}
                className="rounded-lg border border-ff-border bg-ff-surface-3 p-8"
              >
                <div className="flex flex-col gap-8 xl:flex-row xl:items-center xl:justify-between">
                  <div className="flex items-start gap-8">
                    <div className="flex h-16 w-16 items-center justify-center rounded border border-ff-border bg-black text-2xl text-ff-primary">
                      ▦
                    </div>
                    <div>
                      <h3 className="ff-heading text-3xl font-bold uppercase leading-tight">
                        {exercise.name}
                      </h3>
                      <p className="mt-2 ff-label text-ff-text-soft">Movement prep</p>
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-3">
                    {[
                      ['Reps', exercise.reps],
                      ['Rest', exercise.rest],
                      ['Tempo', exercise.tempo],
                    ].map(([label, value]) => (
                      <div
                        key={label}
                        className="rounded border border-ff-border bg-black px-4 py-3 text-center"
                      >
                        <p className="ff-label">{label}</p>
                        <p className="mt-1 font-display text-lg font-bold">{value}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 grid gap-4 md:grid-cols-3">
                  {[
                    ['Total sets', '4'],
                    ['Intensity', 'Moderate'],
                    ['Rest budget', '02:30'],
                  ].map(([label, value], index) => (
                    <div key={label} className="rounded border border-ff-border bg-black p-6">
                      <p className="ff-label">{label}</p>
                      <p
                        className={`ff-heading mt-2 text-4xl font-black ${
                          index === 0 ? 'text-ff-primary' : 'text-white'
                        }`}
                      >
                        {value}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 border-t border-ff-border pt-6">
                  <input
                    className="w-full bg-transparent text-sm text-ff-text-soft outline-none"
                    defaultValue="Add specific coaching cue (e.g. 'Retract scapula throughout')"
                  />
                </div>
              </article>
            ))}

            <button className="mt-6 flex h-14 w-full items-center justify-center gap-2 rounded-lg border border-dashed border-ff-border text-sm font-bold uppercase tracking-[0.16em] text-ff-text-soft">
              <span>＋</span>
              Add exercise to warm-up
            </button>
          </article>

          <article className="rounded-2xl border-2 border-dashed border-ff-border p-10 text-center">
            <div className="text-4xl text-ff-text-soft">＋</div>
            <p className="mt-4 font-display text-sm font-bold uppercase tracking-[0.22em] text-ff-text-soft">
              Add new block
            </p>
          </article>
        </div>

        <aside className="space-y-10">
          <article className="rounded-2xl border border-ff-border bg-ff-surface p-10">
            <p className="ff-label">Routine summary</p>
            <div className="mt-8 grid gap-8 sm:grid-cols-2 xl:grid-cols-2">
              {[
                ['Est. duration', '42', 'MIN'],
                ['Exercises', '09', 'TOTAL'],
                ['Total rest', '18', 'MIN'],
                ['Intensity', 'High', ''],
              ].map(([label, value, suffix], index) => (
                <div key={label}>
                  <p className="ff-label">{label}</p>
                  <div className="mt-2 flex items-end gap-2">
                    <p
                      className={`ff-heading text-4xl font-black ${
                        index === 0 || index === 3 ? 'text-ff-primary' : 'text-white'
                      }`}
                    >
                      {value}
                    </p>
                    {suffix ? <p className="ff-label">{suffix}</p> : null}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 space-y-4">
              <button className="ff-heading flex h-16 w-full items-center justify-center gap-3 rounded bg-ff-primary text-sm font-black uppercase tracking-[0.18em] text-ff-primary-dark">
                Save routine
              </button>
              <button className="flex h-12 w-full items-center justify-center rounded border border-ff-border bg-ff-surface-3 text-xs font-bold uppercase tracking-[0.16em] text-white">
                Export structure
              </button>
            </div>
          </article>

          <article className="rounded-2xl border border-ff-border bg-ff-surface p-0">
            <div className="border-b border-ff-border px-8 py-6">
              <p className="ff-label text-white">Exercise Library</p>
            </div>
            <div className="space-y-4 px-6 py-6">
              {['Incline Dumbbell Press', 'Cable Fly', 'Dip Assist Machine'].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-4 rounded border border-ff-border bg-black p-5"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded bg-ff-surface-3 text-ff-primary/50">
                    ▣
                  </div>
                  <div>
                    <p className="font-display text-sm font-black uppercase">{item}</p>
                    <p className="text-[10px] uppercase tracking-[0.14em] text-ff-text-soft">
                      upper / push
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div className="border-t border-ff-border bg-black/40 px-6 py-6">
              <button className="w-full rounded bg-ff-surface-3 px-4 py-3 text-xs font-bold uppercase tracking-[0.16em] text-ff-primary">
                Open full exercise browser
              </button>
            </div>
          </article>
        </aside>
      </div>
    </section>
  );
}
