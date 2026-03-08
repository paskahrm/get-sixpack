function About() {
  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
      <div className="space-y-5">
        <span className="badge">About Six Pack</span>
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Built for people who train hard, work busy, and still want to eat
          smart.
        </h2>
        <p className="text-sm text-slate-600 sm:text-base">
          Six Pack is a healthy catering and meal prep brand from Pontianak
          that focuses on high-protein, macro-friendly meals. We help you keep
          your nutrition as consistent as your workouts—without hours in the
          kitchen or confusing calorie math.
        </p>

        <ul className="mt-4 grid gap-3 text-sm text-slate-800 sm:grid-cols-2">
          <li className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <span className="mt-0.5 h-6 w-6 flex-none rounded-full bg-brand-accent/15 text-brand-green flex items-center justify-center text-xs font-semibold">
              01
            </span>
            <div>
              <p className="font-semibold">Protein-first menus</p>
              <p className="mt-1 text-xs text-slate-500">
                Set menu options built around enough protein, clear calories,
                and balanced carbs & fats.
              </p>
            </div>
          </li>
          <li className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <span className="mt-0.5 h-6 w-6 flex-none rounded-full bg-brand-accent/15 text-brand-green flex items-center justify-center text-xs font-semibold">
              02
            </span>
            <div>
              <p className="font-semibold">Prep once, reheat fast</p>
              <p className="mt-1 text-xs text-slate-500">
                Meals stay fresh in the freezer and are ready in 2–3 minutes in
                the microwave.
              </p>
            </div>
          </li>
          <li className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <span className="mt-0.5 h-6 w-6 flex-none rounded-full bg-brand-accent/15 text-brand-green flex items-center justify-center text-xs font-semibold">
              03
            </span>
            <div>
              <p className="font-semibold">Made for active lifestyles</p>
              <p className="mt-1 text-xs text-slate-500">
                Perfect for gym-goers, office workers, and anyone who wants
                steady energy all day.
              </p>
            </div>
          </li>
          <li className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <span className="mt-0.5 h-6 w-6 flex-none rounded-full bg-brand-accent/15 text-brand-green flex items-center justify-center text-xs font-semibold">
              04
            </span>
            <div>
              <p className="font-semibold">Simple ordering</p>
              <p className="mt-1 text-xs text-slate-500">
                Clear portions, clear prices, and quick chat-based ordering.
              </p>
            </div>
          </li>
        </ul>
      </div>

      <aside className="space-y-4 rounded-3xl border border-brand-green/10 bg-brand-green/5 p-6 shadow-soft-xl">
        <p className="text-xs uppercase tracking-[0.25em] text-brand-green">
          6 signals you&apos;re ready
        </p>
        <p className="text-lg font-semibold text-slate-900">
          Your body&apos;s been asking for better fuel. We&apos;re here to make
          the switch easier.
        </p>
        <div className="grid gap-3 text-xs text-slate-700">
          <Signal text="Sering capek dan lesu walaupun sudah cukup tidur." />
          <Signal text="Sakit sendi atau otot setelah aktivitas ringan." />
          <Signal text="Susah fokus, gampang blank di tengah hari." />
          <Signal text="Jerawatan atau kulit berminyak berlebih." />
          <Signal text="Sering skip makan atau cuma makan asal kenyang." />
          <Signal text="Latihan rutin, tapi bentuk badan nggak banyak berubah." />
        </div>
        <p className="pt-2 text-xs text-slate-600">
          Kalau kamu relate dengan beberapa hal di atas, mungkin ini saatnya
          coba meal prep sehat yang tetap enak. Chat kami dan tim Six Pack
          bantu rekomendasikan paket yang pas buat kamu.
        </p>
      </aside>
    </div>
  );
}

function Signal({ text }) {
  return (
    <div className="flex items-start gap-2">
      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-brand-accent" />
      <p>{text}</p>
    </div>
  );
}

export default About;

