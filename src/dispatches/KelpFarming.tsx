import { useState } from 'react';
import { Waves, Thermometer, Microscope, Factory, Anchor } from 'lucide-react';

export default function KelpFarming({ article }: { article: any }) {
  const [depth, setDepth] = useState(5);
  const [activeProduct, setActiveProduct] = useState<'bioplastics' | 'biofuels' | 'food' | 'nutrients'>('bioplastics');

  return (
    <div className="min-h-screen w-full bg-[#051124] text-slate-100 font-sans selection:bg-[#10B981] selection:text-[#051124] pb-24">
      
      {/* HERO SECTION */}
      <section className="relative h-screen w-full flex items-end pb-24 px-6 md:px-16 overflow-hidden bg-[#02050f]">
        {/* Kullanıcının kendi hero videosunu koyacağını varsayıyoruz */}
        <video autoPlay loop muted playsInline poster="/kelp-hero-poster.jpg" className="absolute inset-0 w-full h-full object-cover opacity-60">
          <source src="/kelp-hero-video.mp4" type="video/mp4" />
        </video>
        
        <div className="absolute inset-0 bg-gradient-to-t from-[#051124] via-[#051124]/70 to-transparent" />

        <div className="relative z-10 max-w-5xl">
          <div className="font-mono text-[#10B981] tracking-widest text-sm mb-4 uppercase flex items-center gap-2">
            <Waves className="w-4 h-4 text-[#10B981]" />
            {article?.number} · {article?.category}
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight text-white mb-6">
            {article?.title}
          </h1>
          <p className="text-lg md:text-xl text-slate-300 font-light max-w-3xl leading-relaxed">
            {article?.summary}
          </p>
        </div>

        {/* WHOI / Daniel Cojanu Referansı */}
        <div className="absolute bottom-6 right-6 z-10 text-[10px] font-mono text-slate-400 bg-[#051124]/80 px-3 py-2 rounded-lg border border-slate-800 backdrop-blur-sm">
          <span className="text-slate-500">VIDEO CREDITS:</span> Daniel Cojanu, ©Woods Hole Oceanographic Institution
        </div>
      </section>

      {/* MAKALE GÖVDESİ */}
      <article className="max-w-4xl mx-auto px-6 pt-16 space-y-12">
        
        {/* Giriş */}
        <div className="text-lg text-slate-300 leading-relaxed space-y-6 font-light">
          <p>
            While climate change headlines regularly focus on scorching land temperatures, a quiet ecological crisis is unfolding beneath the waves. Rapid ocean warming and increasingly frequent marine heatwaves are dramatically reshaping our seas. Among the hardest-hit habitats are kelp forests—some of the most productive, biodiverse, and ecologically vital ecosystems on Earth.
          </p>
          <p>
            Today, a staggering <strong className="text-white">60% of global kelp beds</strong> have already been degraded by thermal stress. To confront this threat, the Woods Hole Oceanographic Institution (WHOI) and the Korea Institute of Marine Science & Technology Promotion (KIMST) have launched a three-year, $2.7 million international research collaboration.
          </p>
        </div>

        {/* Görsel: Hasat Hattı */}
        <figure className="space-y-3 my-12">
          <div className="rounded-2xl overflow-hidden border border-slate-700/50 shadow-2xl group">
            <img src="/kelp-harvest.jpg" alt="Kelp Harvesting Line" className="w-full h-auto transition-transform duration-500 group-hover:scale-[1.02]" />
          </div>
          <figcaption className="text-xs font-mono text-slate-400 px-2 flex items-center gap-2 mt-3">
            <span className="w-1.5 h-1.5 bg-[#10B981] rounded-full"></span>
            Fig 1. Scott Lindell Lab's team harvests kelp from test plots in Moriches Bay, Long Island Sound. (Photo by Daniel Cojanu, ©WHOI)
          </figcaption>
        </figure>

        {/* 1. Bölüm: Okyanus Tarımı */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-white border-l-4 border-[#10B981] pl-4">
            Oceans Cover 70% of the Planet, Yet Supply Only 2% of Our Food
          </h2>
          <p className="text-lg text-slate-300 leading-relaxed font-light">
            Despite covering nearly three-quarters of the Earth’s surface, the world's oceans supply a shockingly tiny fraction of human resource needs. Currently, global aquaculture accounts for just 2% of our nutritional and material needs. Meanwhile, the global population is projected to grow by an additional 1.5 billion people by 2050.
          </p>
          <p className="text-lg text-slate-300 leading-relaxed font-light">
            Expanding seaweed and kelp cultivation represents an untapped frontier. Kelp requires no land, fresh water, or synthetic fertilizers to grow, making it uniquely positioned to meet human needs while absorbing ocean carbon.
          </p>

          {/* Görsel: Askıda Yosunlar */}
          <figure className="space-y-3 my-8">
            <div className="rounded-2xl overflow-hidden border border-slate-700/50 shadow-2xl group">
              <img src="/kelp-closeup.jpg" alt="Hanging Kelp" className="w-full h-auto transition-transform duration-500 group-hover:scale-[1.02]" />
            </div>
            <figcaption className="text-xs font-mono text-slate-400 px-2 flex items-center gap-2 mt-3">
              <span className="w-1.5 h-1.5 bg-[#10B981] rounded-full"></span>
              Fig 2. Cultivated kelp strands. (Photo by Dan Gossard, ©WHOI)
            </figcaption>
          </figure>
        </div>

        {/* İNTERAKTİF BÖLÜM: Derinlik Simülatörü */}
        <div className="bg-[#081630] border border-[#10B981]/30 rounded-2xl p-6 md:p-8 my-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#10B981] rounded-full blur-[100px] opacity-10 pointer-events-none"></div>

          <div className="flex items-center gap-3 mb-6 relative z-10">
            <Thermometer className="w-8 h-8 text-[#10B981]" />
            <h2 className="text-2xl font-bold text-white">Deepwater Farming Simulator</h2>
          </div>
          
          <p className="text-slate-300 mb-8 relative z-10">
            Marine heatwaves penetrate deep into the water column. Drag the slider to lower the kelp farm into cooler depths and protect it from surface thermal stress.
          </p>

          <div className="space-y-6 relative z-10">
            {/* Görsel Simülasyon */}
            <div className="h-48 w-full bg-[#051124] border border-slate-800 rounded-xl relative overflow-hidden flex flex-col justify-between p-4">
              {/* Yüzey Isı Dalgası */}
              <div className="absolute top-0 left-0 w-full h-1/3 bg-gradient-to-b from-rose-500/30 to-transparent flex items-start justify-center pt-2">
                 <span className="font-mono text-xs text-rose-400 font-bold uppercase tracking-widest">Surface Marine Heatwave</span>
              </div>
              
              {/* Yosun Çiftliği */}
              <div 
                className="absolute w-full flex justify-center transition-all duration-700 ease-in-out"
                style={{ top: `${Math.max(20, depth * 2)}%` }}
              >
                <div className="flex flex-col items-center gap-2">
                   <Anchor className="w-6 h-6 text-[#10B981]" />
                   <div className="w-1 h-12 bg-[#10B981] rounded-full shadow-[0_0_10px_#10B981]"></div>
                   <span className="font-mono text-xs text-white bg-slate-800 px-2 py-1 rounded">{depth}m</span>
                </div>
              </div>
              
              {/* Derin Okyanus */}
              <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-[#051124] to-transparent flex items-end justify-center pb-2">
                <span className="font-mono text-xs text-[#38BDF8] uppercase tracking-widest">Cool Deep Water</span>
              </div>
            </div>

            <div className="flex justify-between items-end">
              <span className="text-slate-400 font-mono text-sm">Farming Depth (Meters)</span>
              <span className="text-xl font-bold text-[#10B981] font-mono">{depth}m</span>
            </div>
            
            <input 
              type="range" min="0" max="50" step="1" 
              value={depth} 
              onChange={(e) => setDepth(parseInt(e.target.value))}
              className="w-full accent-[#10B981] cursor-pointer h-2 bg-slate-800 rounded-lg appearance-none" 
            />
            <p className="text-sm text-slate-400 text-center">
              Adjustable-depth offshore farms shield heat-sensitive species like sugar kelp during surface heatwaves.
            </p>
          </div>
        </div>

        {/* 2. Bölüm: Biyorafineri */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-white border-l-4 border-[#10B981] pl-4 flex items-center gap-2">
            <Factory className="text-[#10B981] w-6 h-6" /> The Zero-Waste Biorefinery
          </h2>
          <p className="text-lg text-slate-300 leading-relaxed font-light">
            The potential of kelp extends far beyond food. Researchers are developing a "circular marine biorefinery framework" designed to convert raw macroalgae into high-value bioproducts without generating secondary waste.
          </p>

          {/* İnteraktif Ürün Seçici */}
          <div className="bg-[#081630] border border-slate-800 rounded-xl p-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-6">
              {[
                { id: 'bioplastics', label: 'Bioplastics' },
                { id: 'biofuels', label: 'Biofuels' },
                { id: 'food', label: 'Food & Feed' },
                { id: 'nutrients', label: 'Nutrients' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveProduct(item.id as any)}
                  className={`py-2 px-3 rounded-lg font-mono text-xs font-bold transition-colors ${activeProduct === item.id ? 'bg-[#10B981] text-[#051124]' : 'bg-[#051124] text-slate-400 hover:text-white'}`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="min-h-[100px] flex items-center justify-center bg-[#051124] rounded-lg p-4 border border-slate-800">
              {activeProduct === 'bioplastics' && <p className="text-center text-slate-300">Kelp biomass can be converted into scalable, biodegradable <strong>bioplastic packaging</strong>, replacing fossil-fuel-based plastics.</p>}
              {activeProduct === 'biofuels' && <p className="text-center text-slate-300">Through advanced digestion, kelp is processed into <strong>biofuels</strong>, offering a sustainable alternative to fossil fuels.</p>}
              {activeProduct === 'food' && <p className="text-center text-slate-300">Rich in nutrients, kelp serves as a sustainable source of <strong>food and animal feed</strong>, requiring no freshwater or synthetic fertilizers.</p>}
              {activeProduct === 'nutrients' && <p className="text-center text-slate-300">A zero-waste pipeline recovers valuable <strong>nutrients</strong>, which can be used in cosmetics, pharmaceuticals, and agriculture.</p>}
            </div>
          </div>
        </div>

        {/* Görsel: Kurutma Çadırı */}
        <figure className="space-y-3 my-12">
          <div className="rounded-2xl overflow-hidden border border-slate-700/50 shadow-2xl group">
            <img src="/kelp-drying.jpg" alt="Kelp Drying Tent" className="w-full h-auto transition-transform duration-500 group-hover:scale-[1.02]" />
          </div>
          <figcaption className="text-xs font-mono text-slate-400 px-2 flex items-center gap-2 mt-3">
            <span className="w-1.5 h-1.5 bg-[#10B981] rounded-full"></span>
            Fig 3. Kelp drying process, part of the zero-waste biorefinery pipeline. (Photo by Dan Gossard, ©WHOI)
          </figcaption>
        </figure>

        {/* 3. Bölüm: Mikrobiyom ve Bilim İnsanları */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-white border-l-4 border-[#10B981] pl-4 flex items-center gap-2">
            <Microscope className="text-[#10B981] w-6 h-6" /> The Secret Weapon: Microscopic Ocean Bacteria
          </h2>
          <p className="text-lg text-slate-300 leading-relaxed font-light">
            When searching for temperature resilience, scientists are looking closely at the kelp microbiome. Findings show that certain beneficial bacteria assist kelp in withstanding severe heat stress and enhance growth through biological nitrogen fixation.
          </p>
          <p className="text-lg text-slate-300 leading-relaxed font-light">
            This biological strategy complements the physical engineering of adjustable-depth ocean farms, proving that saving kelp forests requires looking beyond the macro-plant itself.
          </p>

          {/* Görsel: Bilim İnsanları */}
          <figure className="space-y-3 my-8">
            <div className="rounded-2xl overflow-hidden border border-slate-700/50 shadow-2xl group">
              <img src="/kelp-researchers.jpg" alt="Researchers holding kelp" className="w-full h-auto transition-transform duration-500 group-hover:scale-[1.02]" />
            </div>
            <figcaption className="text-xs font-mono text-slate-400 px-2 flex items-center gap-2 mt-3">
              <span className="w-1.5 h-1.5 bg-[#10B981] rounded-full"></span>
              Fig 4. WHOI and KIMST colleagues mark the start of a three-year international research partnership. (Photo by Dan Gossard, ©WHOI)
            </figcaption>
          </figure>
        </div>

        {/* Alıntı */}
        <blockquote className="border-l-4 border-[#38BDF8] pl-6 py-2 my-10 bg-[#081630]/80 rounded-r-xl">
          <p className="text-xl italic text-slate-200">
            "If we are to meet the projected needs of an additional 1.5 billion people by 2050, we must vastly increase our cultivation of seaweeds... This international partnership is an important step in developing climate-resilient kelp strains."
          </p>
          <footer className="text-sm font-mono text-slate-400 mt-2">— Scott Lindell, WHOI Senior Research Specialist</footer>
        </blockquote>

        {/* Sonuç */}
        <div className="space-y-6 border-t border-slate-800 pt-12">
          <h2 className="text-2xl font-bold text-white">The Future of Our Oceans Is Cultivated</h2>
          <p className="text-lg text-slate-300 leading-relaxed font-light">
            By uniting genomic strain selection, deep-water ocean engineering, microbial ecology, and circular biorefinery processing, this international effort shows that wild ecosystem restoration and sustainable offshore aquaculture are two sides of the same coin.
          </p>
          <p className="text-xl italic text-[#10B981] font-light border-l-2 border-[#10B981] pl-4 mt-8">
            As we look toward a warmer world in 2050, one inspiring question remains: Could our ability to cultivate and restore underwater forests redefine how we feed, fuel, and heal our planet?
          </p>
        </div>

        {/* REFERANSLAR */}
        <div className="mt-16 pt-8 border-t border-slate-800">
          <h3 className="text-sm font-mono text-slate-400 uppercase tracking-widest mb-6">// References & Sources</h3>
          <ul className="space-y-4 text-sm text-slate-400 font-light">
            <li className="flex gap-3">
              <span className="text-[#10B981]">01.</span>
              <div>
                Woods Hole Oceanographic Institution (WHOI) & Korea Institute of Marine Science & Technology Promotion (KIMST). (2026). 
                <em> WHOI and KIMST Research Partnership Aims To Develop Heat-tolerant Kelp and Advance Seaweed Farming.</em> Press Release.
              </div>
            </li>
            <li className="flex gap-3">
              <span className="text-[#10B981]">02.</span>
              <div>
                Photos by Dan Gossard and Daniel Cojanu, ©Woods Hole Oceanographic Institution.
              </div>
            </li>
          </ul>
        </div>

      </article>
    </div>
  );
}