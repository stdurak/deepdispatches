import { useState } from 'react';
import { ExternalLink, Zap, Thermometer, CloudLightning, AlertTriangle, Globe } from 'lucide-react';

export default function EarthUnderFire({ article }: { article: any }) {
  const [tempIncrease, setTempIncrease] = useState(2);
  const [activeTab, setActiveTab] = useState<'tropics' | 'arctic'>('tropics');

  return (
    <div className="min-h-screen w-full bg-[#051124] text-slate-100 font-sans selection:bg-[#FBBF24] selection:text-[#051124] pb-24">
      
      {/* HERO SECTION */}
      <section className="relative h-screen w-full flex items-end pb-24 px-6 md:px-16 overflow-hidden bg-[#02050f]">
        <video autoPlay loop muted playsInline poster="/lightning-hero-poster.jpg" className="absolute inset-0 w-full h-full object-cover opacity-60">
          {/* Video adı güncellendi */}
          <source src="/lightning-hero.mp4" type="video/mp4" />
        </video>
        
        <div className="absolute inset-0 bg-gradient-to-t from-[#051124] via-[#051124]/70 to-transparent" />

        <div className="relative z-10 max-w-5xl">
          <div className="font-mono text-[#FBBF24] tracking-widest text-sm mb-4 uppercase flex items-center gap-2">
            <Zap className="w-4 h-4 text-[#FBBF24]" />
            {article?.number} · {article?.category}
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight text-white mb-6">
            {article?.title}
          </h1>
          <p className="text-lg md:text-xl text-slate-300 font-light max-w-3xl leading-relaxed">
            {article?.summary}
          </p>
        </div>

        {/* Pexels Video Referansı Eklendi */}
        <div className="absolute bottom-6 right-6 z-10 text-[10px] font-mono text-slate-400 bg-[#051124]/80 px-3 py-2 rounded-lg border border-slate-800 backdrop-blur-sm">
          <span className="text-slate-500">VIDEO CREDITS:</span> Nicola Narracci via{' '}
          <a href="https://www.pexels.com" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-[#FBBF24] underline">
            Pexels ↗
          </a>
        </div>
      </section>

      {/* MAKALE GÖVDESİ */}
      <article className="max-w-4xl mx-auto px-6 pt-16 space-y-12">
        
        {/* Giriş */}
        <div className="text-lg text-slate-300 leading-relaxed space-y-6 font-light">
          <p>
            When we discuss climate change, public conversations usually focus on familiar threats: scorching heatwaves, rising sea levels, or devastating droughts. High above our heads, however, a quieter, far more volatile transformation is taking place within the atmosphere’s electrical systems.
          </p>
          <p>
            New research by Krause et al. (2026), utilizing advanced machine learning trained on high-resolution ground observation networks, reveals a startling reality: cloud-to-ground lightning strikes—the specific type that destroys power grids, ignites catastrophic wildfires, and directly threatens human lives—are set to surge far more aggressively than previously estimated.
          </p>
        </div>

        {/* Model Karşılaştırma Görseli */}
        <figure className="space-y-3 my-12">
          <div className="rounded-2xl overflow-hidden border border-[#FBBF24]/30 shadow-[0_0_30px_rgba(251,191,36,0.1)] bg-[#081630] p-2 group">
            <img src="/lightning-model-comparison.png" alt="Model Comparison" className="w-full h-auto rounded-xl transition-transform duration-500 group-hover:scale-[1.02]" />
          </div>
          <figcaption className="text-xs font-mono text-slate-400 px-2 flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-[#FBBF24] rounded-full"></span>
            Fig 1. AI vs Traditional Physics: XGBoost significantly outperforms older parameterizations.
          </figcaption>
        </figure>

        {/* Bölüm 1 */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-white border-l-4 border-[#FBBF24] pl-4">
            We've Been Tracking the Wrong Strikes
          </h2>
          <p className="text-lg text-slate-300 leading-relaxed font-light">
            Most legacy climate studies evaluated "total lightning," combining intra-cloud discharges with cloud-to-ground (CG) lightning. While intra-cloud lightning remains high in the sky—influencing atmospheric chemistry—it poses no immediate physical threat to the surface.
          </p>
          <p className="text-lg text-slate-300 leading-relaxed font-light">
            CG lightning is fundamentally different: it strikes land directly, causing thousands of human fatalities each year, damaging power grids, and killing an estimated 301 to 340 million trees annually.
          </p>
        </div>

        {/* İNTERAKTİF BÖLÜM: Isınma Simülatörü */}
        <div className="bg-[#081630] border border-[#FBBF24]/30 rounded-2xl p-6 md:p-8 my-12 relative overflow-hidden">
          {/* Arka plan efekti */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#FBBF24] rounded-full blur-[100px] opacity-10 pointer-events-none"></div>

          <div className="flex items-center gap-3 mb-6 relative z-10">
            <Thermometer className="w-8 h-8 text-[#FBBF24]" />
            <h2 className="text-2xl font-bold text-white">The 30% Surge Simulator</h2>
          </div>
          
          <p className="text-slate-300 mb-8 relative z-10">
            Drag the slider to see how much ground-striking lightning increases for every degree of global warming.
          </p>

          <div className="space-y-6 relative z-10">
            <div className="flex justify-between items-end">
              <span className="text-slate-400 font-mono text-sm">Global Warming (+°C)</span>
              <span className="text-4xl font-bold text-white font-mono">+{tempIncrease.toFixed(1)}°C</span>
            </div>
            
            <input 
              type="range" min="1" max="4" step="0.1" 
              value={tempIncrease} 
              onChange={(e) => setTempIncrease(parseFloat(e.target.value))}
              className="w-full accent-[#FBBF24] cursor-pointer h-2 bg-slate-800 rounded-lg appearance-none" 
            />

            <div className="bg-[#051124] border border-[#FBBF24]/50 rounded-xl p-6 flex flex-col md:flex-row items-center justify-between gap-4 mt-4 shadow-[0_0_20px_rgba(251,191,36,0.15)]">
              <div className="flex items-center gap-4">
                <CloudLightning className="w-12 h-12 text-[#FBBF24] animate-pulse" />
                <div>
                  <div className="font-mono text-xs text-slate-400 uppercase tracking-widest">Projected Increase</div>
                  <div className="text-3xl font-bold text-[#FBBF24]">~{(tempIncrease * 30).toFixed(0)}%</div>
                </div>
              </div>
              <p className="text-sm text-slate-400 text-center md:text-right max-w-xs">
                Based on XGBoost projections of ~30% more CG lightning per degree of warming.
              </p>
            </div>
          </div>
        </div>

        {/* İNTERAKTİF BÖLÜM: Bölgesel Etkiler (Sekmeler) */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-white border-l-4 border-[#FBBF24] pl-4">
            The High-Latitude Explosion
          </h2>
          <p className="text-lg text-slate-300 leading-relaxed font-light">
            The geographical distribution of future lightning strikes reveals a striking divergence. While the largest absolute volume of additional strikes will occur in tropical zones, the largest relative percentage increases will strike cold, high-latitude regions.
          </p>

          {/* Sekmeler */}
          <div className="flex gap-2 border-b border-slate-800 pb-2">
            <button 
              onClick={() => setActiveTab('tropics')}
              className={`px-4 py-2 font-mono text-sm font-bold rounded-t-lg transition-colors ${activeTab === 'tropics' ? 'bg-[#FBBF24]/10 text-[#FBBF24] border-b-2 border-[#FBBF24]' : 'text-slate-400 hover:text-white'}`}
            >
              <Globe className="w-4 h-4 inline mr-2" />
              Tropics (Absolute Increase)
            </button>
            <button 
              onClick={() => setActiveTab('arctic')}
              className={`px-4 py-2 font-mono text-sm font-bold rounded-t-lg transition-colors ${activeTab === 'arctic' ? 'bg-cyan-500/10 text-cyan-400 border-b-2 border-cyan-400' : 'text-slate-400 hover:text-white'}`}
            >
              <AlertTriangle className="w-4 h-4 inline mr-2" />
              High Latitudes (Relative Increase)
            </button>
          </div>

          {/* Sekme İçerikleri */}
          <div className="bg-[#081630] rounded-xl p-6 border border-slate-800">
            {activeTab === 'tropics' ? (
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-white mb-2">Amazon & Central Africa</h3>
                <p className="text-slate-300">Tropical landmasses will absorb the vast majority of additional strike volumes. However, predicting extreme changes pushes AI models into unfamiliar territory.</p>
                <div className="grid grid-cols-2 gap-4 mt-4">
                   <div className="bg-[#051124] p-4 rounded-lg border border-slate-800">
                      <span className="block text-xs font-mono text-slate-400">Absolute Volume</span>
                      <span className="text-2xl font-bold text-[#FBBF24]">Highest</span>
                   </div>
                   <div className="bg-[#051124] p-4 rounded-lg border border-slate-800">
                      <span className="block text-xs font-mono text-slate-400">Model Certainty</span>
                      <span className="text-2xl font-bold text-rose-400">Low (Uncharted)</span>
                   </div>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-white mb-2">Arctic & Boreal Forests</h3>
                <p className="text-slate-300">Doubling or tripling ground strikes in cold environments filled with unadapted vegetation creates an unprecedented ignition threat.</p>
                <div className="grid grid-cols-3 gap-4 mt-4">
                   <div className="bg-[#051124] p-4 rounded-lg border border-cyan-500/30">
                      <span className="block text-xs font-mono text-slate-400">Alaska</span>
                      <span className="text-2xl font-bold text-cyan-400">+116% to +594%</span>
                   </div>
                   <div className="bg-[#051124] p-4 rounded-lg border border-cyan-500/30">
                      <span className="block text-xs font-mono text-slate-400">Canada</span>
                      <span className="text-2xl font-bold text-cyan-400">+80% to +203%</span>
                   </div>
                   <div className="bg-[#051124] p-4 rounded-lg border border-cyan-500/30">
                      <span className="block text-xs font-mono text-slate-400">Arctic ({'>'}55°N)</span>
                      <span className="text-2xl font-bold text-cyan-400">+81% to +245%</span>
                   </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Haritalar */}
        <figure className="space-y-3 my-8">
          <div className="rounded-2xl overflow-hidden border border-slate-700/50 shadow-2xl bg-white p-2 group">
            <img src="/lightning-change-maps.png" alt="Lightning Change Maps" className="w-full h-auto rounded-xl" />
          </div>
          <figcaption className="text-xs font-mono text-slate-400 px-2 flex items-center gap-2 mt-3">
            <span className="w-1.5 h-1.5 bg-[#FBBF24] rounded-full"></span>
            Fig 2. Maps of simulated changes in CG lightning density (Absolute vs Relative).
          </figcaption>
        </figure>

        {/* Sonuç */}
        <div className="space-y-6 border-t border-slate-800 pt-12">
          <h2 className="text-2xl font-bold text-white">Rethinking Risk in an Electrified World</h2>
          <p className="text-lg text-slate-300 leading-relaxed font-light">
            The integration of machine learning into atmospheric modeling proves that global warming will supercharge ground-striking lightning far more intensely than linear approximations ever suggested. As climate change accelerates, relying on legacy parameterizations risks leaving energy grids and forestry management unprepared.
          </p>
          <p className="text-xl italic text-[#FBBF24] font-light border-l-2 border-[#FBBF24] pl-4 mt-8">
            How must our civil infrastructure, forest conservation strategies, and global emergency response systems adapt to endure a world where ground-striking lightning increases by nearly a third for every single degree of global warming?
          </p>
        </div>

        {/* REFERANSLAR */}
        <div className="mt-16 pt-8 border-t border-slate-800">
          <h3 className="text-sm font-mono text-slate-400 uppercase tracking-widest mb-6">// References & Sources</h3>
          <ul className="space-y-4 text-sm text-slate-400 font-light">
            <li className="flex gap-3">
              <span className="text-[#FBBF24]">01.</span>
              <div>
                Krause, A., Gregor, K., Qu, Y., Veraverbeke, S., & Rammig, A. (2026). 
                <em> Large projected increase in cloud-to-ground lightning under future climate.</em> Earth's Future. 
                <a href="https://doi.org/10.1029/2026EF008820" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-[#FBBF24] inline-flex items-center gap-1 ml-1">
                  Read Paper <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </li>
            <li className="flex gap-3">
              <span className="text-[#FBBF24]">02.</span>
              <div>
                Hero Video by Nicola Narracci via Pexels. 
                <a href="https://www.pexels.com" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-[#FBBF24] inline-flex items-center gap-1 ml-1">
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