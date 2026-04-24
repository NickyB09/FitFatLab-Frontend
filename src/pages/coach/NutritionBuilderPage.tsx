import { SectionHeader } from '@/components/ui/SectionHeader';

const breakfastItems = [
  ['Greek Yogurt', '32P · 18C · 4F'],
  ['Blueberries', '2P · 20C · 1F'],
];

export function NutritionBuilderPage() {
  return (
    <section className="p-10">
      <SectionHeader
        eyebrow="Nutrition OS"
        title="Hyper-anabolic plan alpha"
        description="Builder nutricional del coach con bloques por comida, acumulación diaria y predicción de adherencia."
        action={
          <div className="flex gap-4">
            <button className="rounded border border-ff-border px-5 py-3 text-xs font-medium uppercase tracking-[0.16em] text-white">
              Duplicate plan
            </button>
            <button className="rounded bg-ff-primary px-5 py-3 text-xs font-bold uppercase tracking-[0.16em] text-ff-primary-dark">
              Publish plan
            </button>
          </div>
        }
      />

      <div className="mt-10 grid gap-8 xl:grid-cols-[minmax(0,1fr)_324px]">
        <div className="space-y-8">
          <article className="rounded-lg border border-ff-border bg-ff-surface p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded bg-ff-primary/10 text-ff-primary">
                  ◒
                </div>
                <div>
                  <h2 className="ff-heading text-2xl font-bold">Breakfast</h2>
                  <p className="text-sm text-ff-text-soft">07:30 AM</p>
                </div>
              </div>
              <p className="ff-label">530 kcal</p>
            </div>

            <div className="mt-8 space-y-4">
              {breakfastItems.map(([name, meta]) => (
                <div
                  key={name}
                  className="flex items-center justify-between rounded bg-ff-surface-3 p-4"
                >
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded bg-black" />
                    <div>
                      <p className="font-ui text-base font-bold text-white">{name}</p>
                      <p className="mt-1 text-xs uppercase tracking-[0.1em] text-ff-text-soft">
                        {meta}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button className="mt-6 flex h-12 w-full items-center justify-center gap-2 rounded border border-dashed border-ff-border text-xs uppercase tracking-[0.18em] text-ff-text-soft">
              ＋ Add food item
            </button>
          </article>

          <article className="rounded-lg border border-ff-border bg-ff-surface p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded bg-ff-surface-3 text-ff-text-soft">
                  ◐
                </div>
                <div>
                  <h2 className="ff-heading text-2xl font-bold">Lunch</h2>
                  <p className="text-sm text-ff-text-soft">01:00 PM</p>
                </div>
              </div>
              <p className="ff-label">680 kcal</p>
            </div>

            <div className="mt-8 rounded bg-ff-surface-3 p-4">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded bg-black" />
                <div>
                  <p className="font-ui text-base font-bold text-white">Chicken Breast</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.1em] text-ff-text-soft">
                    31P · 0C · 4F
                  </p>
                </div>
              </div>
            </div>

            <button className="mt-6 flex h-12 w-full items-center justify-center gap-2 rounded border border-dashed border-ff-border text-xs uppercase tracking-[0.18em] text-ff-text-soft">
              ＋ Add food item
            </button>
          </article>

          <button className="rounded-xl border border-ff-primary/20 bg-ff-surface-3 px-8 py-4 font-display text-sm font-bold uppercase tracking-[0.16em] text-ff-primary">
            + Add new meal block
          </button>
        </div>

        <aside className="space-y-8">
          <article className="relative overflow-hidden rounded-lg border border-ff-primary/20 bg-ff-surface-3 p-8">
            <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-ff-primary/10 blur-2xl" />
            <p className="ff-label text-ff-primary">Daily accumulation</p>
            <div className="mt-8 space-y-8">
              <div>
                <div className="flex items-end justify-between">
                  <p className="ff-label">Calories</p>
                  <div className="flex items-end gap-2">
                    <p className="ff-heading text-4xl font-black">2450</p>
                    <p className="ff-label">kcal</p>
                  </div>
                </div>
                <div className="mt-4 h-1 rounded-full bg-ff-surface">
                  <div className="h-1 w-[74%] rounded-full bg-ff-primary shadow-[0_0_12px_rgba(78,246,152,0.4)]" />
                </div>
                <div className="mt-3 flex justify-between text-[10px] uppercase tracking-[0.16em] text-ff-text-soft">
                  <span>Target</span>
                  <span>3300</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {[
                  ['Protein', '182g', '80%'],
                  ['Carbs', '210g', '30%'],
                ].map(([label, value, fill]) => (
                  <div key={label} className="rounded bg-black p-4">
                    <p className="ff-label">{label}</p>
                    <p className={`ff-heading mt-2 text-3xl font-bold ${label === 'Protein' ? 'text-ff-primary' : 'text-white'}`}>
                      {value}
                    </p>
                    <div className="mt-3 h-0.5 rounded-full bg-ff-surface-3">
                      <div
                        className={`h-0.5 rounded-full ${label === 'Protein' ? 'bg-ff-primary' : 'bg-ff-text-soft'}`}
                        style={{ width: fill }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded bg-black p-4">
                <div className="flex items-center justify-between">
                  <p className="ff-label">Fat</p>
                  <p className="ff-heading text-2xl font-bold">61g</p>
                </div>
                <div className="mt-4 grid grid-cols-5 gap-2">
                  <div className="h-1.5 rounded-full bg-ff-lime" />
                  <div className="h-1.5 rounded-full bg-ff-lime" />
                  <div className="h-1.5 rounded-full bg-ff-surface-3" />
                  <div className="h-1.5 rounded-full bg-ff-surface-3" />
                  <div className="h-1.5 rounded-full bg-ff-surface-3" />
                </div>
              </div>
            </div>
          </article>

          <article className="rounded-lg border border-ff-border bg-ff-surface p-6">
            <div className="flex items-center gap-3">
              <span className="text-ff-primary">▵</span>
              <h3 className="ff-heading text-sm font-bold uppercase tracking-[0.16em]">
                Adherence prediction
              </h3>
            </div>
            <p className="mt-4 text-sm leading-7 text-ff-text-soft">
              Based on current macros, metabolic window is optimized for lean mass retention.
              Hydration levels must be monitored.
            </p>

            <div className="mt-6 rounded border border-ff-primary/10 bg-ff-primary/5 p-8">
              <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full border-[6px] border-dashed border-ff-primary">
                <span className="ff-heading text-3xl font-black">82</span>
              </div>
            </div>
          </article>

          <article className="overflow-hidden rounded-lg border border-ff-border">
            <div className="h-36 bg-[linear-gradient(180deg,rgba(255,255,255,0.12),rgba(14,14,14,0.25)),radial-gradient(circle_at_top,rgba(78,246,152,0.2),transparent_45%)]" />
            <div className="p-4">
              <p className="ff-label text-ff-primary">Performance nutrition</p>
              <h3 className="mt-2 font-display text-xl text-white">
                Micronutrient Bioavailability Guide
              </h3>
            </div>
          </article>
        </aside>
      </div>
    </section>
  );
}
