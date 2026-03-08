import Hero from './components/Hero.jsx';
import Gallery from './components/Gallery.jsx';
import Pricing from './components/Pricing.jsx';
import About from './components/About.jsx';

function App() {
  return (
    <div className="min-h-screen bg-[#f9fbf8] text-slate-900">
      <header className="sticky top-0 z-30 border-b border-brand-green/90 bg-brand-green/95 text-slate-50 backdrop-blur-xl">
        <div className="section-inner flex items-center justify-between py-3">
          <a href="#hero" className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-white">
              <img
                src="/Assets/Six Pack Logo.jpg"
                alt="Six Pack logo"
                className="h-9 w-9 object-contain"
              />
            </div>
            <div className="leading-tight">
              <p className="text-[0.65rem] uppercase tracking-[0.3em] text-brand-accent-soft">
                Six Pack
              </p>
              <p className="text-sm font-medium text-slate-50">
                Healthy Catering & Meal Prep
              </p>
            </div>
          </a>
          <nav className="hidden items-center gap-6 text-xs font-medium text-slate-100 sm:flex">
            <a
              href="#hero"
              className="hover:text-brand-accent transition-colors"
            >
              Home
            </a>
            <a
              href="#gallery"
              className="hover:text-brand-accent transition-colors"
            >
              Latest Posts
            </a>
            <a
              href="#pricing"
              className="hover:text-brand-accent transition-colors"
            >
              Pricelist
            </a>
            <a
              href="#about"
              className="hover:text-brand-accent transition-colors"
            >
              About
            </a>
            <a
              href="https://wa.me/6281234567890"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-brand-accent px-4 py-1.5 text-[0.7rem] font-semibold text-slate-950 shadow-sm shadow-brand-accent/60 hover:bg-brand-accent-soft transition-colors"
            >
              Order via WhatsApp
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section id="hero" className="section">
          <div className="section-inner">
            <Hero />
          </div>
        </section>

        <section
          id="gallery"
          className="section bg-slate-100/80 border-y border-slate-200"
        >
          <div className="section-inner">
            <Gallery />
          </div>
        </section>

        <section id="pricing" className="section">
          <div className="section-inner">
            <Pricing />
          </div>
        </section>

        <section id="about" className="section">
          <div className="section-inner">
            <About />
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white/90">
        <div className="section-inner flex flex-col items-center justify-between gap-3 py-6 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} Six Pack • Meal time, made easy.</p>
          <a
            href="https://instagram.com/get_sixpack"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700 hover:border-brand-green/40 hover:bg-white transition-colors"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-brand-accent" />
            Follow us on Instagram
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;

