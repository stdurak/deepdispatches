import { useState } from 'react';
import { ExternalLink, Globe, Ship, Users, AlertTriangle } from 'lucide-react';

export default function UnescoOceanReport({ article }: { article: any }) {
  const [activeTab, setActiveTab] = useState<'fully' | 'half' | 'unfunded'>('fully');

  return (
    <div className="min-h-screen w-full bg-[#051124] text-slate-100 font-sans selection:bg-[#00F0FF] selection:text-[#051124] pb-24">
      
      {/* HERO SECTION */}
      <section className="relative h-screen w-full flex items-end pb-24 px-6 md:px-16 overflow-hidden bg-[#02050f]">
        <video autoPlay loop muted playsInline poster="/unesco-ocean-cover.jpg" className="absolute inset-0 w-full h-full object-cover opacity-60">
          <source src="/unesco-hero-video.mp4" type="video/mp4" />
        </video>
        
        <div className="absolute inset-0 bg-gradient-to-t from-[#051124] via-[#051124]/70 to-transparent" />

        <div className="relative z-10 max-w-5xl">
          <div className="font-mono text-[#00F0FF] tracking-widest text-sm mb-4 uppercase flex items-center gap-2">
            <Globe className="w-4 h-4 text-[#00F0FF]" />
            {article?.number} · {article?.category}
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight text-white mb-6">
            {article?.title}
          </h1>
          <p className="text-lg md:text-xl text-slate-300 font-light max-w-3xl leading-relaxed">
            {article?.summary}
          </p>
        </div>

        {/* Pexels Video Referansı */}
        <div className="absolute bottom-6 right-6 z-10 text-[10px] font-mono text-slate-400 bg-[#051124]/80 px-3 py-2 rounded-lg border border-slate-800 backdrop-blur-sm">
          <span className="text-slate-500">VIDEO CREDITS:</span> Logan Vos via{' '}
          <a href="https://www.pexels.com" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-[#00F0FF] underline">
            Pexels ↗
          </a>
        </div>
      </section>

      {/* MAKALE GÖVDESİ */}
      <article className="max-w-4xl mx-auto px-6 pt-16 space-y-12">
        
        {/* Giriş */}
        <div className="text-lg text-slate-300 leading-relaxed space-y-6 font-light">
          <p>
            Imagine a massive economic entity—a power that drives global trade, feeds billions, regulates planetary climate, and sustains emerging industries. Now imagine running that vital machinery without investing in its basic maintenance or understanding its core mechanics. That is precisely the paradox defining humanity's relationship with the ocean.
          </p>
          <p>
            The Intergovernmental Oceanographic Commission (IOC) of UNESCO recently published the Executive Summary of its <strong className="text-white">Global Ocean Science Report (GOSR) Third Edition</strong>. The findings expose critical vulnerabilities, shifting geopolitical dynamics, and technological breakthroughs.
          </p>
        </div>

        {/* 1. Bölüm: Ekonomik Dev vs Bilim Bütçesi (Görsel Karşılaştırma) */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-white border-l-4 border-[#00F0FF] pl-4">
            The World's 5th-Largest Economy Runs on &lt;1% of Science Budgets
          </h2>
          <p className="text-lg text-slate-300 leading-relaxed font-light">
            Contributing an estimated 3% to 4% of total global economic value, the ocean would stand as the world's fifth-largest economy if it were a single nation. Yet, government investment in understanding this planetary engine remains astonishingly small.
          </p>

          {/* İnteraktif Görsel: Uçurum */}
          <div className="bg-[#081630] border border-[#00F0FF]/30 rounded-2xl p-6 md:p-8 my-8 relative overflow-hidden">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
              {/* Okyanus Ekonomisi */}
              <div className="flex-1 text-center md:text-left">
                <div className="font-mono text-xs text-slate-400 uppercase tracking-widest mb-2">Ocean Economy Value</div>
                <div className="text-5xl font-bold text-white mb-2">3–4%</div>
                <p className="text-sm text-slate-400">of total global economic value ($2.5T+)</p>
                <div className="mt-4 h-4 bg-slate-800 rounded-full w-full overflow-hidden">
                  <div className="h-full bg-[#00F0FF] w-[35%] rounded-full shadow-[0_0_15px_#00F0FF]"></div>
                </div>
              </div>

              <div className="hidden md:block w-px h-32 bg-slate-700"></div>

              {/* Bilim Bütçesi */}
              <div className="flex-1 text-center md:text-left">
                <div className="font-mono text-xs text-slate-400 uppercase tracking-widest mb-2">Ocean Science Budget</div>
                <div className="text-5xl font-bold text-rose-400 mb-2">&lt;1%</div>
                <p className="text-sm text-slate-400">median share of national research budgets</p>
                <div className="mt-4 h-4 bg-slate-800 rounded-full w-full overflow-hidden">
                  <div className="h-full bg-rose-500 w-[8%] rounded-full shadow-[0_0_15px_#f43f5e]"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 2. Bölüm: Finansman Açığı (İnteraktif Sekmeler) */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-white border-l-4 border-[#00F0FF] pl-4">
            The Ocean Decade Funding Gap
          </h2>
          <p className="text-lg text-slate-300 leading-relaxed font-light">
            Under the UN Decade of Ocean Science, hundreds of actions have been mobilized, yet financing remains a primary bottleneck.
          </p>

          <div className="bg-[#081630] rounded-xl border border-slate-800 p-6">
            <div className="flex gap-2 mb-6">
              <button 
                onClick={() => setActiveTab('fully')}
                className={`flex-1 py-2 font-mono text-xs sm:text-sm font-bold rounded-lg transition-colors ${activeTab === 'fully' ? 'bg-[#00F0FF] text-[#051124]' : 'bg-[#051124] text-slate-400 hover:text-white'}`}
              >
                Fully Funded
              </button>
              <button 
                onClick={() => setActiveTab('half')}
                className={`flex-1 py-2 font-mono text-xs sm:text-sm font-bold rounded-lg transition-colors ${activeTab === 'half' ? 'bg-[#FBBF24] text-[#051124]' : 'bg-[#051124] text-slate-400 hover:text-white'}`}
              >
                &lt;50% Funded
              </button>
              <button 
                onClick={() => setActiveTab('unfunded')}
                className={`flex-1 py-2 font-mono text-xs sm:text-sm font-bold rounded-lg transition-colors ${activeTab === 'unfunded' ? 'bg-rose-500 text-white' : 'bg-[#051124] text-slate-400 hover:text-white'}`}
              >
                Critical Gap
              </button>
            </div>

            <div className="min-h-[120px] flex items-center justify-center">
              {activeTab === 'fully' && (
                <div className="text-center">
                  <div className="text-6xl font-bold text-[#00F0FF] mb-2">28%</div>
                  <p className="text-slate-300">of endorsed Ocean Decade actions are fully funded.</p>
                </div>
              )}
              {activeTab === 'half' && (
                <div className="text-center">
                  <div className="text-6xl font-bold text-[#FBBF24] mb-2">50%</div>
                  <p className="text-slate-300">have secured less than half of their required funding.</p>
                </div>
              )}
              {activeTab === 'unfunded' && (
                <div className="text-center">
                  <AlertTriangle className="w-12 h-12 text-rose-500 mx-auto mb-2" />
                  <p className="text-slate-300">Operating an economic powerhouse without funding the science behind it leaves global supply chains exposed.</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 3. Bölüm: Gemi Tekeli */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-white border-l-4 border-[#00F0FF] pl-4 flex items-center gap-2">
            <Ship className="text-[#00F0FF] w-6 h-6" /> A Mega-Ship Monopoly
          </h2>
          <p className="text-lg text-slate-300 leading-relaxed font-light">
            Exploring open waters requires heavy physical infrastructure. A narrow group of 10 countries operates two-thirds (66%) to 77% of all reported research vessels globally.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-8">
            <div className="bg-[#081630] border border-[#00F0FF]/20 p-5 rounded-xl">
              <div className="text-3xl font-bold text-[#00F0FF] mb-1">66% - 77%</div>
              <h3 className="text-white font-bold mb-2">Vessel Monopoly</h3>
              <p className="text-sm text-slate-400">of global research vessels are controlled by just 10 countries.</p>
            </div>
            <div className="bg-[#081630] border border-rose-500/20 p-5 rounded-xl">
              <div className="text-3xl font-bold text-rose-400 mb-1">55%</div>
              <h3 className="text-white font-bold mb-2">Size Constraints</h3>
              <p className="text-sm text-slate-400">of vessels are under 24m, rendering them unsuitable for deep-sea research.</p>
            </div>
          </div>
        </div>

        {/* 4. Bölüm: Veri Paylaşımı ve İnsan Gücü */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-white border-l-4 border-[#00F0FF] pl-4 flex items-center gap-2">
            <Users className="text-[#00F0FF] w-6 h-6" /> The Data & Workforce Divide
          </h2>
          <p className="text-lg text-slate-300 leading-relaxed font-light">
            While over 75% of countries collect marine data, access is routinely restricted. More than 30% actively restrict access through legal limits or commercial boundaries. Meanwhile, human capacity reflects global inequalities.
          </p>

          {/* PDF'ten alınan personel grafiği (Görsel) */}
          <figure className="space-y-3 my-8">
            <div className="rounded-2xl overflow-hidden border border-slate-700/50 shadow-2xl bg-white p-2 group">
              <img src="/unesco-workforce-chart.png" alt="Ocean Science Workforce" className="w-full h-auto rounded-xl" />
            </div>
            <figcaption className="text-xs font-mono text-slate-400 px-2 flex items-center gap-2 mt-3">
              <span className="w-1.5 h-1.5 bg-[#00F0FF] rounded-full"></span>
              Fig 1. Total number of ocean science personnel reported by countries (logarithmic scale).
            </figcaption>
          </figure>
        </div>

        {/* 5. Bölüm: Gelecek ve Yapay Zeka */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-white border-l-4 border-[#00F0FF] pl-4">
            Tech to the Rescue: AI & Philanthropy
          </h2>
          <p className="text-lg text-slate-300 leading-relaxed font-light">
            As public budgets struggle, alternative funding sources and digital tools are reshaping how marine science is conducted. Philanthropic funding has grown from $0.5 billion to $1.2 billion, and 69% of countries now invest in AI for automated data quality control and "Digital Twins of the Ocean."
          </p>
        </div>

        {/* Sonuç */}
        <div className="space-y-6 border-t border-slate-800 pt-12">
          <h2 className="text-2xl font-bold text-white">Closing the Gap Between Ambition and Reality</h2>
          <p className="text-lg text-slate-300 leading-relaxed font-light">
            The next five years will be decisive. They will determine whether international initiatives like the UN Ocean Decade can bridge the gap between ambitious sustainability goals and the technical reality on the ground.
          </p>
          <p className="text-xl italic text-[#00F0FF] font-light border-l-2 border-[#00F0FF] pl-4 mt-8">
            Can we afford to keep neglecting the science of the very ecosystem that keeps our planet alive and prosperous?
          </p>
        </div>

        {/* REFERANSLAR */}
        <div className="mt-16 pt-8 border-t border-slate-800">
          <h3 className="text-sm font-mono text-slate-400 uppercase tracking-widest mb-6">// References & Sources</h3>
          <ul className="space-y-4 text-sm text-slate-400 font-light">
            <li className="flex gap-3">
              <span className="text-[#00F0FF]">01.</span>
              <div>
                IOC-UNESCO. (2026). <em>Global Ocean Science Report – Investing in Sustainable Ocean Solutions, Executive Summary.</em> Paris: UNESCO. 
                <a href="https://doi.org/10.71245/MSEK9116" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-[#00F0FF] inline-flex items-center gap-1 ml-1">
                  Read Report <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </li>
            <li className="flex gap-3">
              <span className="text-[#00F0FF]">02.</span>
              <div>
                Hero Video by Logan Vos via Pexels. 
                <a href="https://www.pexels.com" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-[#00F0FF] inline-flex items-center gap-1 ml-1">
                  Pexels <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </li>
          </ul>
        </div>

      </article>
    </div>
  );
}