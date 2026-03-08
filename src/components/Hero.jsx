function Hero() {
  return (
    <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
      <div className="space-y-7">
        <span className="badge">Healthy catering • Meal prep</span>
        <div className="space-y-4">
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-[3.35rem]">
            <span className="block text-slate-900">We do the</span>
            <span className="block">
              <span className="font-semibold text-brand-green">PREP.</span>{' '}
              <span className="text-slate-900">You do the</span>{' '}
              <span className="font-semibold text-brand-green">REP.</span>
            </span>
          </h1>
          <p className="max-w-xl text-sm text-slate-600 sm:text-base">
            High-protein, calorie-counted meal prep for your fitness goals.
            Perfect portions, clear macros, and chef-cooked flavour—so you can
            focus on training, not worrying about what&apos;s on your plate.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <a
            href="https://wa.me/6281234567890"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-brand-accent px-7 py-3 text-sm font-semibold text-slate-950 shadow-md shadow-brand-accent/50 transition hover:bg-brand-accent-soft"
          >
            Order via WhatsApp
          </a>
          <a
            href="#gallery"
            className="inline-flex items-center gap-2 text-xs font-medium text-slate-500 hover:text-brand-green transition-colors"
          >
            See our latest posts
            <span aria-hidden="true" className="text-sm">
              ↓
            </span>
          </a>
        </div>

        <dl className="mt-4 grid gap-4 text-xs text-slate-600 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
            <dt className="text-[0.65rem] uppercase tracking-[0.2em] text-slate-500">
              Macro clear
            </dt>
            <dd className="mt-1 text-sm font-semibold text-slate-900">
              Calories & protein shown
            </dd>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
            <dt className="text-[0.65rem] uppercase tracking-[0.2em] text-slate-500">
              80 / 20 rule
            </dt>
            <dd className="mt-1 text-sm font-semibold text-slate-900">
              80% plate, 20% gym
            </dd>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
            <dt className="text-[0.65rem] uppercase tracking-[0.2em] text-slate-500">
              Ready in minutes
            </dt>
            <dd className="mt-1 text-sm font-semibold text-slate-900">
              2–3 min microwave
            </dd>
          </div>
        </dl>
      </div>

      <div className="relative">
        <div className="pointer-events-none absolute inset-0 -translate-x-6 -translate-y-6 rounded-[2.5rem] bg-gradient-to-br from-brand-green/12 via-brand-accent/8 to-emerald-200/20 blur-3xl" />
        <div className="relative rounded-[2.25rem] border border-slate-200 bg-white p-4 shadow-soft-xl">
          <div className="flex items-center justify-between px-2 pb-3 pt-1">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 overflow-hidden rounded-full bg-white">
                <img
                  src="/Assets/Six Pack Logo.jpg"
                  alt="Six Pack logo"
                  className="h-8 w-8 object-contain"
                />
              </div>
              <div className="leading-tight">
                <p className="text-xs font-semibold text-slate-900">
                  get_sixpack
                </p>
                <p className="text-[0.65rem] text-slate-500">
                  Healthy Meal Prep • Pontianak
                </p>
              </div>
            </div>
            <span className="text-xs text-emerald-600 font-medium">
              Following
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            <MockPost
              label="We do the PREP."
              emphasis="You do the REP."
              tone="primary"
            />
            <MockPost label="80% plate." emphasis="20% gym." tone="accent" />
            <MockPost
              label="Meal Prep"
              emphasis="vs Catering"
              tone="light"
            />
            <MockPost label="Mulai hidup" emphasis="sehat!" tone="soft" />
            <MockPost label="Diet Starter" emphasis="Pack" tone="primary" />
            <MockPost label="Our" emphasis="Menu" tone="accent" />
          </div>
        </div>
      </div>
    </div>
  );
}

function MockPost({ label, emphasis, tone }) {
  const base =
    'relative aspect-square overflow-hidden rounded-2xl border text-xs font-medium tracking-wide';

  const toneClasses =
    tone === 'primary'
      ? 'border-brand-green/30 bg-gradient-to-br from-brand-green/90 via-emerald-700 to-slate-900 text-slate-50'
      : tone === 'light'
      ? 'border-slate-200 bg-gradient-to-br from-slate-50 via-lime-50 to-slate-200 text-slate-900'
      : tone === 'soft'
      ? 'border-emerald-200 bg-gradient-to-br from-emerald-100 via-slate-50 to-emerald-50 text-slate-900'
      : 'border-brand-accent/40 bg-gradient-to-br from-brand-accent via-emerald-400 to-brand-green text-slate-50';

  const textTone =
    tone === 'light' || tone === 'soft'
      ? 'text-slate-900'
      : 'text-slate-50 drop-shadow-[0_1px_6px_rgba(15,23,42,0.9)]';

  return (
    <article className={`${base} ${toneClasses}`}>
      <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-white/10 mix-blend-soft-light" />
      <div className="absolute inset-0 flex flex-col justify-between p-3">
        <div className="flex justify-between text-[0.6rem] text-slate-200/90">
          <span className="rounded-full bg-black/30 px-2 py-0.5 text-[0.6rem] uppercase tracking-[0.18em]">
            Six Pack
          </span>
          <span className="rounded-full bg-white/10 px-2 py-0.5 text-[0.6rem]">
            New
          </span>
        </div>
        <div className={`space-y-0.5 ${textTone}`}>
          <p className="text-[0.7rem] uppercase tracking-[0.18em] opacity-80">
            {label}
          </p>
          <p className="text-sm font-semibold sm:text-base underline decoration-brand-accent decoration-2 underline-offset-4">
            {emphasis}
          </p>
        </div>
      </div>
    </article>
  );
}

export default Hero;

