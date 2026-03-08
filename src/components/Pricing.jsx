function Pricing() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="badge mb-3">Program pricing</span>
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Choose the plan that fits your goal.
          </h2>
          <p className="mt-2 max-w-xl text-sm text-slate-600">
            All packages are cooked fresh, calorie-counted, and balanced to
            support your training. Delivery available in Pontianak Kota.
          </p>
        </div>
        <div className="flex gap-3 text-[0.7rem] text-slate-500">
          <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1">
            <span className="h-2 w-2 rounded-full bg-brand-accent" />
            <span>Calorie-counted</span>
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1">
            <span className="h-2 w-2 rounded-full bg-brand-green" />
            <span>High-protein focus</span>
          </span>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <div className="grid gap-4 md:grid-cols-2">
          <ProgramCard
            variant="weight"
            label="Weight Loss Program"
            badge="Weight Loss"
            priceWeek="Rp 260.000 / week"
            prices={[
              '1 Week Lunch (5 meals) — Rp 260.000',
              '1 Week Lunch + Dinner (10 meals) — Rp 490.000',
              '1 Month Lunch (20 meals) — Rp 980.000',
              '1 Month Lunch + Dinner (40 meals) — Rp 1.880.000'
            ]}
            benefits={[
              'Kalori terkontrol untuk defisit yang sehat.',
              'Protein cukup supaya otot tetap terjaga.',
              'Menu berganti setiap minggu biar nggak bosan.'
            ]}
          />

          <ProgramCard
            variant="muscle"
            label="Muscle Gain Program"
            badge="Muscle Gain"
            priceWeek="Rp 350.000 / week"
            prices={[
              '1 Week Lunch (5 meals) — Rp 350.000',
              '1 Week Lunch + Dinner (10 meals) — Rp 690.000',
              '1 Month Lunch (20 meals) — Rp 1.380.000',
              '1 Month Lunch + Dinner (40 meals) — Rp 2.600.000'
            ]}
            benefits={[
              'Porsi lebih tinggi kalori untuk naik massa.',
              '60g protein per menu (rata-rata).',
              'Karbo dan lemak seimbang untuk performance.'
            ]}
          />
        </div>

        <aside className="space-y-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-soft-xl">
          <p className="text-xs uppercase tracking-[0.25em] text-brand-green">
            Catering references
          </p>
          <p className="text-sm font-semibold text-slate-900">
            Real portions, real ingredients. Exactly what you&apos;ll get in
            every box.
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            <figure className="overflow-hidden rounded-2xl border border-slate-200">
              <img
                src="/Assets/Catering Pics 1.png"
                alt="Six Pack catering containers on a table"
                className="h-full w-full object-cover"
              />
            </figure>
            <figure className="overflow-hidden rounded-2xl border border-slate-200">
              <img
                src="/Assets/Catering Pics 2.png"
                alt="Close-up of Six Pack meal prep box"
                className="h-full w-full object-cover"
              />
            </figure>
          </div>
          <p className="text-[0.75rem] text-slate-500">
            Untuk detail program lengkap dan slot ketersediaan, kamu bisa chat
            kami via WhatsApp. Tim kami akan bantu rekomendasikan paket dan
            jumlah minggu sesuai target kamu.
          </p>
          <a
            href="https://wa.me/6281234567890"
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-full items-center justify-center rounded-full bg-brand-accent px-4 py-2 text-xs font-semibold text-slate-950 shadow-sm shadow-brand-accent/60 hover:bg-brand-accent-soft transition-colors"
          >
            Chat untuk konsultasi gratis
          </a>
        </aside>
      </div>
    </div>
  );
}

function ProgramCard({
  variant,
  label,
  badge,
  priceWeek,
  prices,
  benefits
}) {
  const isWeight = variant === 'weight';

  return (
    <article className="flex flex-col rounded-3xl border border-slate-200 bg-white p-5 shadow-soft-xl">
      <div className="flex items-baseline justify-between gap-3">
        <div>
          <p className="text-[0.7rem] uppercase tracking-[0.25em] text-slate-500">
            {badge}
          </p>
          <h3 className="mt-1 text-lg font-semibold text-slate-900">
            {label}
          </h3>
        </div>
        <span
          className={`rounded-full px-3 py-1 text-[0.7rem] font-semibold ${
            isWeight
              ? 'bg-emerald-50 text-emerald-700 border border-emerald-100'
              : 'bg-orange-50 text-orange-700 border border-orange-100'
          }`}
        >
          {isWeight ? 'Defisit sehat' : 'Naik massa'}
        </span>
      </div>

      <p className="mt-3 text-sm font-semibold text-brand-green">
        Mulai dari {priceWeek}
      </p>

      <ul className="mt-2 space-y-1 text-[0.8rem] text-slate-600">
        {prices.map((item) => (
          <li key={item}>• {item}</li>
        ))}
      </ul>

      <div className="mt-4 h-px w-full bg-slate-100" />

      <ul className="mt-4 space-y-2 text-[0.8rem] text-slate-700">
        {benefits.map((benefit) => (
          <li key={benefit} className="flex items-start gap-2">
            <span className="mt-1 h-1.5 w-1.5 flex-none rounded-full bg-brand-accent" />
            <span>{benefit}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

export default Pricing;

