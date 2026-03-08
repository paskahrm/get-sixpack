const posts = [
  {
    id: 1,
    tag: 'Prep / Rep',
    title: 'We do the PREP. You do the REP.',
    description:
      'We cook, you stay consistent. You focus on reps, we handle the rest—high-protein meals ready when you are.',
    meta: 'Inspired by our Six Pack chef post.',
    tone: 'primary',
    image: '/Assets/prep-rep-hamster.png'
  },
  {
    id: 2,
    tag: '80 / 20 Rule',
    title: 'Rumus sakti: 80% di piring, 20% di gym.',
    description:
      'Percuma olahraga mati-matian kalau makan masih berantakan. Six Pack bantu beresin 80% di piring: kalori dan macro jelas, latihan tetap maksimal.',
    meta: 'From our 80/20 education post.',
    tone: 'accent',
    image: '/Assets/80-20-infographic.png'
  },
  {
    id: 3,
    tag: '6 Sinyal Tubuh',
    title: '6 sinyal tubuh yang bilang kamu harus mulai hidup sehat.',
    description:
      'Sering capek, susah fokus, tidur nggak nyenyak, kulit bermasalah—tubuhmu lagi kasih kode. Meal prep bernutrisi bantu badan balik prima pelan-pelan.',
    meta: 'From the “6 Sinyal” health tips carousel.',
    tone: 'soft',
    image: '/Assets/6-signals-man.png'
  }
];

function Gallery() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="badge mb-3">Instagram feed</span>
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Latest from @get_sixpack
          </h2>
          <p className="mt-2 max-w-xl text-sm text-slate-600">
            A snapshot of our real Instagram content—education, reminders, and
            gentle nudges from your future healthy self. Swap these cards with
            live IG embeds anytime.
          </p>
        </div>
        <div className="flex items-center gap-3 text-[0.7rem] text-slate-500">
          <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1">
            <span className="h-2 w-2 rounded-full bg-brand-accent" />
            <span>Education</span>
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1">
            <span className="h-2 w-2 rounded-full bg-brand-green" />
            <span>Tips & reminders</span>
          </span>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {posts.map((post) => (
          <PostCard key={post.id} {...post} />
        ))}
      </div>
    </div>
  );
}

function PostCard({ tag, title, description, meta, tone, image }) {
  const base =
    'relative flex aspect-[4/5] flex-col justify-between overflow-hidden rounded-[1.75rem] border text-slate-50 shadow-soft-xl';

  const toneClasses =
    tone === 'primary'
      ? 'border-brand-green/40'
      : tone === 'accent'
      ? 'border-brand-accent/70'
      : tone === 'soft'
      ? 'border-emerald-200/80'
      : 'border-slate-200/80';

  const textTone =
    tone === 'soft' || tone === 'light'
      ? 'text-slate-900'
      : 'text-slate-50 drop-shadow-[0_1px_6px_rgba(15,23,42,0.9)]';

  return (
    <article className={`${base} ${toneClasses}`}>
      {image && (
        <img
          src={image}
          alt={title}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />

      <header className="relative z-10 flex items-center justify-between px-5 pt-5 text-xs text-slate-200">
        <div className="flex items-center gap-2">
          <span className="h-7 w-7 overflow-hidden rounded-full bg-white flex items-center justify-center shadow shadow-slate-900/60">
            <img
              src="/Assets/Six Pack Logo.jpg"
              alt="Six Pack logo"
              className="h-7 w-7 object-contain"
            />
          </span>
          <div className="leading-tight">
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.18em]">
              Six Pack
            </p>
            <p className="text-[0.65rem] opacity-80">{tag}</p>
          </div>
        </div>
        <span className="rounded-full bg-black/30 px-2 py-0.5 text-[0.6rem] uppercase tracking-[0.18em] text-slate-100">
          Save
        </span>
      </header>

      <div className={`relative z-10 space-y-1 px-5 ${textTone}`}>
        <p className="text-xs uppercase tracking-[0.2em] opacity-80">
          {title}
        </p>
        <p className="text-sm font-medium leading-relaxed sm:text-[0.9rem]">
          {description}
        </p>
      </div>

      <footer className="relative z-10 space-y-2 px-5 pb-5 text-[0.7rem] text-slate-200/90">
        <p className="max-w-[90%] text-[0.7rem] opacity-90">{meta}</p>
        <div className="flex items-center justify-between text-[0.65rem]">
          <span className="flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-accent" />
            <span>Meal time, made easy.</span>
          </span>
          <span className="opacity-80">get_sixpack</span>
        </div>
      </footer>
    </article>
  );
}

export default Gallery;

