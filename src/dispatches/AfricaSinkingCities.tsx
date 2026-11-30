import { AlertTriangle, ExternalLink } from 'lucide-react';

export default function AfricaSinkingCities({ article }: { article: any }) {
  return (
    <div className="min-h-screen w-full bg-[#051124] text-slate-100 font-sans selection:bg-[#CCFF00] selection:text-[#051124] pb-24">
      
      {/* HERO SECTION (Video Arka Plan) */}
      <section className="relative h-screen w-full flex items-end pb-24 px-6 md:px-16 overflow-hidden bg-[#081630]">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline 
          poster="/africa-hero-poster.jpg"
          className="absolute inset-0 w-full h-full object-cover opacity-80"
        >
          <source src="/africa-hero.mp4" type="video/mp4" />
        </video>
        
        <div className="absolute inset-0 bg-gradient-to-t from-[#051124] via-[#051124]/60 to-transparent" />

        <div className="relative z-10 max-w-5xl">
          <div className="font-mono text-[#CCFF00] tracking-widest text-sm mb-4 uppercase">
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
          <span className="text-slate-500">VIDEO CREDITS:</span> Tim Johnson and Vitalis Nwenyi via{' '}
          <a href="https://www.pexels.com" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-[#CCFF00] underline">
            Pexels ↗
          </a>
        </div>
      </section>

      {/* MAKALE GÖVDESİ */}
      <article className="max-w-4xl mx-auto px-6 pt-16 space-y-12">
        
        {/* Giriş */}
        <div className="text-lg text-slate-300 leading-relaxed space-y-6 font-light">
          <p>
            When we talk about coastal flooding, the public conversation almost always focuses on the skies and the seas: warming atmospheric temperatures, melting ice sheets, and global sea-level rise driven by climate change. But across the globe, a quieter, less visible transformation is occurring right under our feet. In many of the world's most rapidly expanding urban areas, the ground itself is sinking, accelerating relative sea-level rise far faster than ocean warming alone can explain.
          </p>
          <p>
            This hidden hazard is nowhere more urgent than across Africa's coastlines. Sub-Saharan Africa has faced rising flood mortality rates since 1990, yet global climate assessments have long struggled to capture localized ground movement. A landmark study published in <em>Science Advances</em> has finally pulled back the curtain on this hidden threat.
          </p>
        </div>

        {/* Bölüm 1 */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-white border-l-4 border-[#CCFF00] pl-4">
            Global Climate Models Left Out Local Land Subsidence
          </h2>
          <p className="text-lg text-slate-300 leading-relaxed font-light">
            For years, standard global climate projections have relied on background geodynamic models or assumed uniform land displacement. They routinely missed hyper-localized, human-driven land collapse.
          </p>
          
          {/* Görsel 1 */}
          <figure className="space-y-3 my-8">
            <div className="rounded-2xl overflow-hidden border border-slate-700/50 shadow-2xl bg-white p-2 group hover:border-[#CCFF00]/50 transition-colors">
              <img 
                src="/africa-models-comparison.png" 
                alt="IPCC AR6 vs InSAR Comparison" 
                className="w-full h-auto rounded-xl transition-transform duration-500 group-hover:scale-[1.01]" 
              />
            </div>
            <figcaption className="text-xs font-mono text-slate-400 px-2 flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-[#CCFF00] rounded-full"></span>
              Fig 1. Standard Global Models (IPCC) vs. Refined Local Framework (InSAR).
            </figcaption>
          </figure>

          <p className="text-lg text-slate-300 leading-relaxed font-light">
            The InSAR satellite measurements expose a stark discrepancy. Median contemporary subsidence rates reach −6.0 mm/yr in Alexandria and −5.0 mm/yr in Lagos, vastly outpacing background geodynamic processes.
          </p>

          {/* Görsel 2 */}
          <figure className="space-y-3 my-8">
            <div className="rounded-2xl overflow-hidden border border-slate-700/50 shadow-2xl bg-white p-2 group hover:border-[#CCFF00]/50 transition-colors">
              <img 
                src="/africa-sinking-mechanics.png" 
                alt="Mechanics of a sinking city" 
                className="w-full h-auto rounded-xl transition-transform duration-500 group-hover:scale-[1.01]" 
              />
            </div>
            <figcaption className="text-xs font-mono text-slate-400 px-2 flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-[#CCFF00] rounded-full"></span>
              Fig 2. The mechanics of a sinking city outpace the rising of the ocean (SLR + VLM).
            </figcaption>
          </figure>

          {/* Görsel 3 */}
          <figure className="space-y-3 my-8">
            <div className="rounded-2xl overflow-hidden border border-slate-700/50 shadow-2xl bg-white p-2 group hover:border-[#CCFF00]/50 transition-colors">
              <img 
                src="/africa-subsidence-spectrum.png" 
                alt="Subsidence Spectrum Map" 
                className="w-full h-auto rounded-xl transition-transform duration-500 group-hover:scale-[1.01]" 
              />
            </div>
            <figcaption className="text-xs font-mono text-slate-400 px-2 flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-[#CCFF00] rounded-full"></span>
              Fig 3. Satellite radar reveals extreme, localized ground subsidence far exceeding natural background rates.
            </figcaption>
          </figure>
        </div>

        {/* Alıntı */}
        <blockquote className="border-l-4 border-cyan-400 pl-6 py-2 my-10 bg-[#081630]/80 rounded-r-xl">
          <p className="text-xl italic text-slate-200">
            "Our results reveal a latent hazard masked by globally averaged models and demonstrate a scalable, transferable framework for risk assessment in data-scarce regions of the Global South..."
          </p>
        </blockquote>

        {/* Bölüm 2 */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-white border-l-4 border-[#CCFF00] pl-4">
            Alexandria and Lagos Are Sinking at Accelerated Rates
          </h2>
          <p className="text-lg text-slate-300 leading-relaxed font-light">
            The study identifies Alexandria (Egypt) and Lagos (Nigeria) as primary regional subsidence hotspots. In both cities, more than 40% of measured satellite radar pixels exhibit rapid ground sinking.
          </p>

          {/* Görsel 4 */}
          <figure className="space-y-3 my-8">
            <div className="rounded-2xl overflow-hidden border border-slate-700/50 shadow-2xl bg-white p-2 group hover:border-[#CCFF00]/50 transition-colors">
              <img 
                src="/africa-megacities-stats.png" 
                alt="Alexandria and Lagos Stats" 
                className="w-full h-auto rounded-xl transition-transform duration-500 group-hover:scale-[1.01]" 
              />
            </div>
            <figcaption className="text-xs font-mono text-slate-400 px-2 flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-[#CCFF00] rounded-full"></span>
              Fig 4. A tale of two megacities: different drivers, identical trajectories.
            </figcaption>
          </figure>

          <p className="text-lg text-slate-300 leading-relaxed font-light">
            In Alexandria, incorporating localized land subsidence into intermediate emissions projections increases projected relative sea-level rise by <strong className="text-[#CCFF00]">35.8%</strong> and expands the flood-exposed land area by ~15% by 2050.
          </p>

          {/* Görsel 5 */}
          <figure className="space-y-3 my-8">
            <div className="rounded-2xl overflow-hidden border border-slate-700/50 shadow-2xl bg-white p-2 group hover:border-[#CCFF00]/50 transition-colors">
              <img 
                src="/africa-dakar-projection.png" 
                alt="Dakar Projection Divergence" 
                className="w-full h-auto rounded-xl transition-transform duration-500 group-hover:scale-[1.01]" 
              />
            </div>
            <figcaption className="text-xs font-mono text-slate-400 px-2 flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-[#CCFF00] rounded-full"></span>
              Fig 5. Relying on global averages creates a widening, dangerous gap in risk assessment (Dakar 2 Station).
            </figcaption>
          </figure>
        </div>

        {/* Bölüm 3 */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-white border-l-4 border-[#CCFF00] pl-4">
            The Human and Economic Toll by 2050
          </h2>
          <p className="text-lg text-slate-300 leading-relaxed font-light">
            Under an intermediate emissions trajectory, the mid-century projections are staggering. By 2050, an extreme flood event across the 20 studied cities could impact over 7 million people, more than 1 million buildings, and approximately $180 billion in assets.
          </p>

          {/* Görsel 6 */}
          <figure className="space-y-3 my-8">
            <div className="rounded-2xl overflow-hidden border border-slate-700/50 shadow-2xl bg-white p-2 group hover:border-[#CCFF00]/50 transition-colors">
              <img 
                src="/africa-2050-flood-maps.png" 
                alt="2050 Flood Maps" 
                className="w-full h-auto rounded-xl transition-transform duration-500 group-hover:scale-[1.01]" 
              />
            </div>
            <figcaption className="text-xs font-mono text-slate-400 px-2 flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-[#CCFF00] rounded-full"></span>
              Fig 6. By 2050, extreme sea-level events will inundate vast stretches of Africa's urban coastline.
            </figcaption>
          </figure>

          <div className="bg-[#081630] border border-rose-500/40 rounded-xl p-6 my-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-[0_0_20px_rgba(244,63,94,0.1)]">
            <div className="flex items-center gap-4">
              <AlertTriangle className="w-12 h-12 text-rose-500" />
              <div>
                <div className="font-mono text-xs text-rose-400 uppercase tracking-widest mb-1">Exposure by 2050</div>
                <div className="text-3xl font-bold text-white">The True Toll</div>
              </div>
            </div>
            <div className="text-center md:text-right font-mono">
              <div className="text-4xl font-bold text-[#CCFF00]">&gt;7 Million</div>
              <div className="text-sm text-slate-400">People Exposed</div>
            </div>
          </div>

          {/* Görsel 7 */}
          <figure className="space-y-3 my-8">
            <div className="rounded-2xl overflow-hidden border border-slate-700/50 shadow-2xl bg-white p-2 group hover:border-[#CCFF00]/50 transition-colors">
              <img 
                src="/africa-2050-toll.png" 
                alt="2050 Exposure Toll" 
                className="w-full h-auto rounded-xl transition-transform duration-500 group-hover:scale-[1.01]" 
              />
            </div>
            <figcaption className="text-xs font-mono text-slate-400 px-2 flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-[#CCFF00] rounded-full"></span>
              Fig 7. Millions of lives and billions in assets exposed by mid-century.
            </figcaption>
          </figure>

          <p className="text-lg text-slate-300 leading-relaxed font-light">
            Lagos, Nigeria faces the highest absolute vulnerability on the continent. By 2100, over 7.2 million low-lying residents, 848,203 buildings, and more than $75 billion in economic assets will be exposed to extreme flooding.
          </p>

          {/* Görsel 8 */}
          <figure className="space-y-3 my-8">
            <div className="rounded-2xl overflow-hidden border border-slate-700/50 shadow-2xl bg-white p-2 group hover:border-[#CCFF00]/50 transition-colors">
              <img 
                src="/africa-feedback-loop.png" 
                alt="Urbanization Feedback Loop" 
                className="w-full h-auto rounded-xl transition-transform duration-500 group-hover:scale-[1.01]" 
              />
            </div>
            <figcaption className="text-xs font-mono text-slate-400 px-2 flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-[#CCFF00] rounded-full"></span>
              Fig 8. The urbanization feedback loop: Unplanned growth accelerates its own destruction.
            </figcaption>
          </figure>
        </div>

        {/* Sonuç */}
        <div className="space-y-6 border-t border-slate-800 pt-12">
          <h2 className="text-2xl font-bold text-white">Looking Ahead to a Resilient Future</h2>
          <p className="text-lg text-slate-300 leading-relaxed font-light">
            Integrating localized vertical land motion into climate projections is not a minor academic adjustment—it fundamentally rewrites our understanding of coastal vulnerability. By bridging the data gap with spaceborne radar, city planners finally have the decision-ready evidence needed to protect millions of lives.
          </p>
          <p className="text-xl italic text-[#CCFF00] font-light border-l-2 border-[#CCFF00] pl-4 mt-8">
            As coastal megacities expand at an unprecedented rate, how will urban leaders rethink their engineering, zoning, and groundwater use when the threat to their survival comes not just from rising oceans above, but from collapsing ground below?
          </p>
        </div>

        {/* REFERANSLAR */}
        <div className="mt-16 pt-8 border-t border-slate-800">
          <h3 className="text-sm font-mono text-slate-400 uppercase tracking-widest mb-6">// References and Sources</h3>
          <ul className="space-y-4 text-sm text-slate-400 font-light">
            <li className="flex gap-3">
              <span className="text-[#CCFF00]">01.</span>
              <div>
                Dasho, O. A., Shirzaei, M., Ohenhen, L. O., Sherpa, S. F., and Almar, R. (2026). 
                <em> Sinking cities: Latent flood risk in Africa's coastal megacities.</em> Science Advances. 
                <a href="https://www.science.org/doi/10.1126/sciadv.aeh6538" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-[#CCFF00] inline-flex items-center gap-1 ml-1">
                  Read Paper <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </li>
            <li className="flex gap-3">
              <span className="text-[#CCFF00]">02.</span>
              <div>
                Hero Video by Tim Johnson and Vitalis Nwenyi via Pexels. 
                <a href="https://www.pexels.com" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-[#CCFF00] inline-flex items-center gap-1 ml-1">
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