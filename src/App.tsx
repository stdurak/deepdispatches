import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useParams, useNavigate, Link, useLocation } from 'react-router-dom';
import { motion, type Variants } from 'framer-motion';
import { DISPATCHES, DISPATCH_COMPONENTS } from './dispatches';

type SortOption = 'latest' | 'popular' | 'oldest';

const fadeUpVariant: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
};

const AVAILABLE_PUBLIC_IMAGES = [
  '/orca-cover.jpg',
  '/ocean-decoupling.jpg',
  '/lionfish-hero.jpg',
  '/cuttlefish-hero.jpg',
  '/redsea-reef.jpg',
  '/africa-hero-poster.jpg',
  '/3d-hero-poster.webp',
];

const DOSSIER_IMAGE_MAP: Record<string, string> = {
  'dossier-001': '/orca-cover.jpg',
  'dossier-002': '/ocean-decoupling.jpg',
  'dossier-003': '/lionfish-hero.jpg',
  'dossier-004': '/cuttlefish-hero.jpg',
  'dossier-005': '/ocean-decoupling.jpg',
  'dossier-006': '/africa-2050-toll.png',
  'dossier-007': '/redsea-reef.jpg',
  'dossier-008': '/volcano-tambora.jpg',
  'dossier-009': '/africa-hero-poster.jpg',
  'dossier-010': '/3d-hero-poster.webp',
  'dossier-011': '/lightning-hero-poster.jpg',
};

function getDispatchKey(dispatch: unknown): string {
  const item = dispatch as { id?: string; dossierId?: string; slug?: string };
  return item.id || item.dossierId || item.slug || '';
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen bg-[#051124] text-slate-100 font-sans selection:bg-[#CCFF00] selection:text-black relative overflow-x-hidden">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/dispatch/:id" element={<DispatchPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

// --- ANA SAYFA ---
function HomePage() {
  const [submitted, setSubmitted] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('latest');
  const navigate = useNavigate();

  // API Bağlantısı için gerekli state'ler
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      if (response.ok) {
        setSubmitted(true);
        setEmail('');
      } else {
        const data = await response.json();
        alert(data.error || 'Subscription failed. Please try again.');
      }
    } catch {
      alert('Network error. Please try again.');
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitted(false), 5000);
    }
  };

  const sortedDispatches = [...DISPATCHES].sort((a, b) => {
    if (sortBy === 'latest') return new Date(b.date).getTime() - new Date(a.date).getTime();
    if (sortBy === 'oldest') return new Date(a.date).getTime() - new Date(b.date).getTime();
    if (sortBy === 'popular') return b.views - a.views;
    return 0;
  });

  const getDispatchPoster = (dispatch: (typeof DISPATCHES)[number], index: number) => {
    const item = dispatch as {
      id?: string;
      dossierId?: string;
      hero?: { posterSrc?: string; image?: string };
      posterSrc?: string;
      image?: string;
    };

    const key = item.id || item.dossierId || '';
    if (key && DOSSIER_IMAGE_MAP[key]) {
      return DOSSIER_IMAGE_MAP[key];
    }

    return (
      item.hero?.posterSrc ||
      item.hero?.image ||
      item.image ||
      item.posterSrc ||
      AVAILABLE_PUBLIC_IMAGES[index % AVAILABLE_PUBLIC_IMAGES.length]
    );
  };

  return (
    <>
      <header className="sticky top-0 z-50 bg-[#051124]/85 backdrop-blur-md border-b border-slate-800/80 px-6 py-4">
        <div className="flex items-center justify-between max-w-6xl mx-auto">
          <Link to="/" className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#CCFF00] animate-pulse"></span>
            <span className="font-bold tracking-widest text-sm text-slate-200">DEEP DISPATCHES</span>
          </Link>
          <span className="text-xs text-slate-500 uppercase tracking-widest border border-slate-800 rounded-full px-3 py-1 hidden sm:inline-block">
            Independent Media
          </span>
        </div>
      </header>

      <div className="absolute top-0 left-0 w-full h-[650px] overflow-hidden pointer-events-none z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          ref={(el) => {
            if (el) el.muted = true;
          }}
          className="w-full h-full object-cover opacity-65 scale-105 brightness-125"
        >
          <source src="/bubble.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-[#051124]/25 via-[#051124]/50 to-[#051124]"></div>
      </div>

      <main className="max-w-6xl mx-auto px-6 py-12 space-y-24 relative z-10">
        {/* HERO SECTION */}
        <motion.section
          initial="hidden"
          animate="visible"
          variants={fadeUpVariant}
          className="text-center space-y-6 pt-12 pb-8 max-w-3xl mx-auto"
        >
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white leading-tight drop-shadow-2xl">
            Far Below The <span className="text-[#CCFF00]">Surface Noise.</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-200 font-light max-w-2xl mx-auto">
            No social algorithms. Timeless, interactive, and deeply researched ecological investigations.
          </p>

          <div className="pt-4 max-w-md mx-auto">
            {submitted ? (
              <div className="p-4 bg-[#081630]/90 border border-[#CCFF00]/40 rounded-lg text-[#CCFF00] text-sm font-mono">
                ✓ Subscription received.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="Enter your email..."
                  className="flex-1 px-4 py-3 bg-[#051124]/90 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-[#CCFF00]"
                />
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-6 py-3 bg-[#CCFF00] hover:bg-[#b8e600] disabled:opacity-50 text-black font-semibold rounded-lg cursor-pointer whitespace-nowrap transition-colors"
                >
                  {isSubmitting ? 'Subscribing...' : 'Subscribe'}
                </button>
              </form>
            )}
            <p className="text-xs text-slate-400 mt-3 font-medium">
              No spam. Unsubscribe anytime in one click.
            </p>
          </div>
        </motion.section>

        {/* INVESTIGATION STREAM */}
        <section className="space-y-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={fadeUpVariant}
            className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800/80 pb-4"
          >
            <h2 className="text-xs font-mono text-[#CCFF00] tracking-widest uppercase">
              // INVESTIGATION STREAM
            </h2>
            <div className="flex gap-2 text-xs font-mono">
              {(['latest', 'popular', 'oldest'] as const).map((option) => (
                <button
                  key={option}
                  onClick={() => setSortBy(option)}
                  className={`px-3 py-1.5 rounded-lg border cursor-pointer transition-colors ${
                    sortBy === option
                      ? 'bg-[#CCFF00] text-black border-[#CCFF00] font-semibold'
                      : 'bg-[#081630] text-slate-400 border-slate-800 hover:border-slate-600'
                  }`}
                >
                  {option.charAt(0).toUpperCase() + option.slice(1)}
                </button>
              ))}
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedDispatches.map((dispatch, index) => {
              const dispatchKey = getDispatchKey(dispatch) || String(index);
              const posterSrc = getDispatchPoster(dispatch, index);
              const fallbackSrc = AVAILABLE_PUBLIC_IMAGES[index % AVAILABLE_PUBLIC_IMAGES.length];

              return (
                <motion.article
                  key={dispatchKey}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-50px' }}
                  variants={{
                    hidden: { opacity: 0, y: 30 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.5, delay: Math.min(index * 0.08, 0.4) },
                    },
                  }}
                  onClick={() => navigate(`/dispatch/${dispatchKey}`)}
                  className="group bg-[#081630]/55 hover:bg-[#081630] border border-slate-800/80 hover:border-[#CCFF00]/40 rounded-2xl overflow-hidden transition-all duration-300 cursor-pointer flex flex-col justify-between shadow-lg backdrop-blur-sm hover:-translate-y-1"
                >
                  <div>
                    <div className="aspect-video w-full overflow-hidden bg-slate-900/90 border-b border-slate-800/70">
                      <img
                        src={posterSrc}
                        alt={dispatch.title}
                        loading="lazy"
                        onError={(e) => {
                          const target = e.currentTarget;
                          if (!target.dataset.fallbackApplied) {
                            target.dataset.fallbackApplied = 'true';
                            target.src = fallbackSrc;
                          }
                        }}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>

                    <div className="p-6">
                      <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-[#CCFF00] mb-3">
                        <div className="flex items-center gap-2 truncate">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#CCFF00] shrink-0"></span>
                          <span className="shrink-0">{dispatch.number}</span>
                          <span className="text-slate-600">·</span>
                          <span className="text-slate-400 truncate">{dispatch.category}</span>
                        </div>
                        <span className="shrink-0 text-slate-400">{dispatch.readTime}</span>
                      </div>

                      <h3 className="text-lg font-bold text-white mb-2.5 group-hover:text-[#CCFF00] leading-snug transition-colors line-clamp-2">
                        {dispatch.title}
                      </h3>

                      <p className="text-slate-300 text-xs md:text-sm font-light leading-relaxed line-clamp-3">
                        {dispatch.summary}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 py-4 border-t border-slate-800/50 flex items-center justify-between gap-2 text-xs">
                    <span className="text-slate-500 font-mono truncate">{dispatch.status}</span>
                    <span className="font-semibold text-[#CCFF00] group-hover:translate-x-1 transition-transform shrink-0">
                      Read Investigation →
                    </span>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </section>

        {/* MANIFESTO SECTION */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={fadeUpVariant}
          className="border-t border-slate-800/80 pt-16 space-y-10"
        >
          <div className="max-w-3xl">
            <h3 className="text-xs font-mono text-[#CCFF00] tracking-widest uppercase mb-4">
              // THE MANIFESTO
            </h3>
            <p className="text-lg md:text-xl text-slate-300 font-light leading-relaxed">
              Welcome to <strong className="text-white font-semibold">Deep Dispatches</strong>, a platform created far below the surface noise. Here, I bridge the gap between Deep Ecology, Marine Mysteries, and the critical worlds of Ecological Finance and Geo-Political Journeys.
            </p>
            <p className="text-base text-slate-400 font-light leading-relaxed mt-4">
              Moving beyond static reporting, I craft visually immersive scrollytelling experiences. Through interactive mapping, dynamic data, and cinematic narratives, I don&apos;t just tell these stories—I give you the depth to explore them. Don&apos;t miss the horizon.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 pt-4 border-t border-slate-800/40">
            <div>
              <h4 className="text-sm font-semibold text-[#CCFF00] tracking-wider uppercase mb-2">
                01. Independent
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Pure journalism uninfluenced by advertisers, algorithms, or clickbait metrics.
              </p>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-[#CCFF00] tracking-wider uppercase mb-2">
                02. Immersive
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Interactive scrollytelling, dynamic maps, and data visualizations instead of quick news bites.
              </p>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-[#CCFF00] tracking-wider uppercase mb-2">
                03. Timeless
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Deep investigative dossiers built to hold lasting intellectual and ecological value for years.
              </p>
            </div>
          </div>
        </motion.section>

        {/* THE INVESTIGATOR SECTION */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={fadeUpVariant}
          className="border-t border-slate-800/80 pt-16 space-y-6"
        >
          <h3 className="text-xs font-mono text-[#CCFF00] tracking-widest uppercase">
            // THE INVESTIGATOR
          </h3>

          <div className="bg-[#081630]/60 border border-slate-800/80 rounded-2xl p-8 md:p-10 relative overflow-hidden flex flex-col md:flex-row gap-8 items-start backdrop-blur-sm">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#CCFF00]/5 rounded-full blur-3xl pointer-events-none"></div>

            <div className="w-32 h-32 md:w-48 md:h-48 shrink-0 relative rounded-xl overflow-hidden border border-slate-700/50 shadow-2xl grayscale hover:grayscale-0 transition-all duration-500 bg-slate-900">
              <img src="/profile.jpg" alt="The Investigator" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#081630] via-transparent to-transparent"></div>
            </div>

            <div className="space-y-6 flex-1">
              <p className="text-base md:text-lg text-slate-300 font-light leading-relaxed">
                When people ask what I do for a living, the answer has changed many times over the years: camera operator, field correspondent, Editor-in-Chief, logistics manager, diving instructor... But deep down, I have always been one thing: <span className="text-[#CCFF00] font-normal">a journalist.</span>
              </p>

              <p className="text-sm md:text-base text-slate-400 font-light leading-relaxed">
                I spent decades inside major media networks and independent platforms—including <strong className="text-slate-200">CNN, NTV, ATV, Medyascope, and Reportare</strong>—navigating the high-pressure world of newsrooms. But chasing social media algorithms and being a &apos;content creator&apos; left me exhausted. I didn&apos;t want to add to the surface noise anymore; I wanted to explore the depths.
              </p>

              <p className="text-sm md:text-base text-slate-400 font-light leading-relaxed">
                As a journalist, master diver, and proud father—with dive logs spanning from the <span className="text-slate-300">Red Sea</span> and <span className="text-slate-300">Thailand</span> to <span className="text-slate-300">Malta, Cyprus, the Black Sea, and the Mediterranean</span>—I built <strong className="text-white">Deep Dispatches</strong> to mind my own business. Here, I focus entirely on marine mysteries, climate crises, and deep ecology. No daily clickbait, no corporate agendas. Just high-impact, deeply researched dossiers delivered directly to you.
              </p>

              <div className="pt-4 flex flex-wrap gap-3 text-xs font-mono text-slate-500">
                <span className="px-3 py-1 bg-slate-900/80 border border-slate-800 rounded-full">
                  Journalism &amp; Broadcast
                </span>
                <span className="px-3 py-1 bg-slate-900/80 border border-slate-800 rounded-full">
                  Scuba Diving Instructor
                </span>
                <span className="px-3 py-1 bg-slate-900/80 border border-slate-800 rounded-full">
                  Deep Ecology
                </span>
              </div>
            </div>
          </div>
        </motion.section>
      </main>

      <footer className="border-t border-slate-800/80 py-8 text-center text-xs text-slate-500 bg-[#051124] mt-24">
        <p>© {new Date().getFullYear()} DEEP DISPATCHES. All rights reserved.</p>
      </footer>
    </>
  );
}

// --- MAKALE SAYFASI ---
function DispatchPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);

  const article = DISPATCHES.find((d) => {
    const item = d as { id?: string; dossierId?: string; slug?: string };
    return item.id === id || item.dossierId === id || item.slug === id;
  });

  const lookupKey = getDispatchKey(article) || id;
  const DossierComponent = lookupKey ? DISPATCH_COMPONENTS[lookupKey] : null;

  useEffect(() => {
    if (!article) return;

    document.title = `${article.title} | Deep Dispatches`;

    const key = getDispatchKey(article);
    const item = article as {
      hero?: { posterSrc?: string; image?: string };
      image?: string;
      posterSrc?: string;
    };
    const posterPath =
      (key && DOSSIER_IMAGE_MAP[key]) ||
      item.hero?.posterSrc ||
      item.hero?.image ||
      item.image ||
      item.posterSrc ||
      '/lightning-hero-poster.jpg';

    const absoluteImageUrl = posterPath.startsWith('http')
      ? posterPath
      : `${window.location.origin}${posterPath}`;

    const setMeta = (attr: 'name' | 'property', prop: string, content: string) => {
      let el = document.querySelector(`meta[${attr}="${prop}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, prop);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    setMeta('name', 'description', article.summary);
    setMeta('property', 'og:title', article.title);
    setMeta('property', 'og:description', article.summary);
    setMeta('property', 'og:image', absoluteImageUrl);
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:image', absoluteImageUrl);
  }, [article]);

  const copyLink = async () => {
    await navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!article) {
    return (
      <div className="text-center py-20 text-white">
        Dispatch not found.{' '}
        <Link to="/" className="text-[#CCFF00] underline">
          Return to Home
        </Link>
      </div>
    );
  }

  return (
    <>
      <header className="sticky top-0 z-50 bg-[#051124]/85 backdrop-blur-md border-b border-slate-800/80 px-6 py-4">
        <div className="flex items-center justify-between max-w-6xl mx-auto">
          <Link to="/" className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#CCFF00] animate-pulse"></span>
            <span className="font-bold tracking-widest text-sm text-slate-200">DEEP DISPATCHES</span>
          </Link>
          <div className="flex gap-4">
            <button
              onClick={copyLink}
              className="text-xs text-black bg-[#CCFF00] hover:bg-[#b8e600] px-4 py-2 rounded-lg font-mono font-bold transition-all"
            >
              {copied ? '✓ Link Copied' : '🔗 Share this Dispatch'}
            </button>
            <button onClick={() => navigate('/')} className="text-xs text-[#CCFF00] hover:underline font-mono">
              ← Back to All Dispatches
            </button>
          </div>
        </div>
      </header>

      <main className="py-16 relative z-10">
        {DossierComponent ? (
          <DossierComponent article={article} />
        ) : (
          <div className="max-w-3xl mx-auto px-6 py-32 text-center space-y-6">
            <span className="text-xs font-mono text-amber-400 tracking-widest uppercase">
              {article.number} · IN DEVELOPMENT
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold text-white">{article.title}</h1>
            <p className="text-lg text-slate-400 italic">{article.subtitle}</p>
            <p className="text-sm text-slate-500">This dispatch is currently in development.</p>
          </div>
        )}
      </main>

      <footer className="border-t border-slate-800/80 py-8 text-center text-xs text-slate-500 bg-[#051124]">
        <p>© {new Date().getFullYear()} DEEP DISPATCHES. All rights reserved.</p>
      </footer>
    </>
  );
}