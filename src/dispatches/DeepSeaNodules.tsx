import { useState } from 'react';
import { ExternalLink, Microscope, Box, Activity, ShieldAlert } from 'lucide-react';

export default function DeepSeaNodules({ article }: { article: any }) {
  // Simülatör için nodül boyutu state'i (1 = Küçük, 4 = Büyük)
  const [noduleSize, setNoduleSize] = useState(1);

  // Boyut arttıkça toplam canlı artar ama yoğunluk (density) azalır.
  const totalOrganisms = Math.round(100 * Math.pow(noduleSize, 0.43));
  const density = Math.round(100 / Math.pow(noduleSize, 0.57)); 

  return (
    <div className="min-h-screen w-full bg-[#051124] text-slate-100 font-sans selection:bg-[#FF7A00] selection:text-[#051124] pb-24">
      
      {/* HERO SECTION */}
      <section className="relative h-screen w-full flex items-end pb-24 px-6 md:px-16 overflow-hidden bg-[#02050f]">
        <video autoPlay loop muted playsInline poster="/deepsea-hero.jpg" className="absolute inset-0 w-full h-full object-cover opacity-60">
          <source src="/deepsea-hero-video.mp4" type="video/mp4" />
        </video>
        
        <div className="absolute inset-0 bg-gradient-to-t from-[#051124] via-[#051124]/70 to-transparent" />

        <div className="relative z-10 max-w-5xl">
          <div className="font-mono text-[#FF7A00] tracking-widest text-sm mb-4 uppercase flex items-center gap-2">
            <Box className="w-4 h-4 text-[#FF7A00]" />
            {article?.number} · {article?.category}
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight text-white mb-6">
            {article?.title}
          </h1>
          <p className="text-lg md:text-xl text-slate-300 font-light max-w-3xl leading-relaxed">
            {article?.summary}
          </p>
        </div>
      </section>

      {/* MAKALE GÖVDESİ */}
      <article className="max-w-4xl mx-auto px-6 pt-16 space-y-12">
        
        {/* Giriş */}
        <div className="text-lg text-slate-300 leading-relaxed space-y-6 font-light">
          <p>
            Four thousand meters beneath the surface of the Pacific Ocean lies the Clarion-Clipperton Zone (CCZ), a vast abyssal plain spanning millions of square kilometers. For decades, this remote realm was assumed to be a dark, low-energy desert of soft sediment littered with millions of solid, potato-sized metallic rocks.
          </p>
          <p>
            Industry proposals often picture these metal accretions as inert, lifeless lumps resting passively on the ocean floor. However, a groundbreaking study led by Coral Diaz-Recio Lorenzo and an international team (2026) turns this assumption on its head. Deep-sea nodules are not solid ore, but <strong className="text-white">porous, three-dimensional micro-habitats</strong> housing distinct, highly specialized animal communities.
          </p>
        </div>

        {/* Görsel: Metropolis */}
        <figure className="space-y-3 my-8">
          <div className="rounded-2xl overflow-hidden border border-slate-700/50 shadow-2xl bg-[#081630] group">
            <img src="/nodule-metropolis.png" alt="The Microscopic Metropolis" className="w-full h-auto transition-transform duration-500 group-hover:scale-[1.02]" />
          </div>
          <figcaption className="text-xs font-mono text-slate-400 px-2 flex items-center gap-2 mt-3">
            <span className="w-1.5 h-1.5 bg-[#FF7A00] rounded-full"></span>
            Fig 1. The Microscopic Metropolis: Polymetallic nodules as distinct abyssal habitats.
          </figcaption>
        </figure>

        {/* 1. Bölüm: Porozite */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-white border-l-4 border-[#FF7A00] pl-4">
            Deep-Sea "Rocks" Are Alive Inside
          </h2>
          <p className="text-lg text-slate-300 leading-relaxed font-light">
            Far from being solid chunks of metal, abyssal polymetallic nodules feature a complex, spongy interior filled with networks of microscopic cracks, pores, and channels. Scanning electron microscopy revealed an average internal porosity of approximately <strong className="text-[#FF7A00]">23.0%</strong>.
          </p>
          
          {/* Görsel: SEM */}
          <figure className="space-y-3 my-8">
            <div className="rounded-2xl overflow-hidden border border-slate-700/50 shadow-2xl bg-white p-2 group">
              <img src="/nodule-sem.png" alt="SEM Images of Nodule Structure" className="w-full h-auto rounded-xl" />
            </div>
            <figcaption className="text-xs font-mono text-slate-400 px-2 flex items-center gap-2 mt-3">
              <span className="w-1.5 h-1.5 bg-[#FF7A00] rounded-full"></span>
              Fig 2. Scanning electron microscopy revealing the porous internal structures and micro-fossils.
            </figcaption>
          </figure>

          {/* Görsel: Architecture of the Abyss */}
          <figure className="space-y-3 my-8">
            <div className="rounded-2xl overflow-hidden border border-slate-700/50 shadow-2xl bg-[#081630] group">
              <img src="/nodule-architecture.png" alt="Architecture of the Abyss" className="w-full h-auto transition-transform duration-500 group-hover:scale-[1.02]" />
            </div>
            <figcaption className="text-xs font-mono text-slate-400 px-2 flex items-center gap-2 mt-3">
              <span className="w-1.5 h-1.5 bg-[#FF7A00] rounded-full"></span>
              Fig 3. Architecture of the Abyss: High void space and interconnected internal crack networks.
            </figcaption>
          </figure>

          <div className="bg-[#081630] border border-[#FF7A00]/30 rounded-2xl p-6 my-8 relative overflow-hidden flex flex-col md:flex-row items-center gap-6">
             <Microscope className="w-16 h-16 text-[#FF7A00] shrink-0" />
             <p className="text-sm text-slate-300 italic">
                "Polymetallic nodules add persistent hard substrate and three-dimensional habitat heterogeneity to an otherwise sediment-dominated abyssal seafloor, providing refugia and crevice networks that take millions of years to form."
             </p>
          </div>
        </div>

        {/* İNTERAKTİF BÖLÜM: Nodül Boyutu Simülatörü */}
        <div className="bg-[#081630] border border-[#FF7A00]/30 rounded-2xl p-6 md:p-8 my-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#FF7A00] rounded-full blur-[100px] opacity-10 pointer-events-none"></div>

          <div className="flex items-center gap-3 mb-6 relative z-10">
            <Activity className="w-8 h-8 text-[#FF7A00]" />
            <h2 className="text-2xl font-bold text-white">The Nodule Size Paradox</h2>
          </div>
          
          <p className="text-slate-300 mb-8 relative z-10">
            Intuition suggests larger nodules host more life. But while total numbers increase, <strong>smaller nodules are actually density hotspots</strong> for abyssal life per unit of ore. Drag the slider to see.
          </p>

          <div className="space-y-6 relative z-10">
            <div className="flex justify-between items-end">
              <span className="text-slate-400 font-mono text-sm">Nodule Volume (Relative)</span>
              <span className="text-xl font-bold text-white font-mono">{noduleSize}x</span>
            </div>
            
            <input 
              type="range" min="1" max="4" step="1" 
              value={noduleSize} 
              onChange={(e) => setNoduleSize(parseInt(e.target.value))}
              className="w-full accent-[#FF7A00] cursor-pointer h-2 bg-slate-800 rounded-lg appearance-none" 
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
              <div className="bg-[#051124] border border-slate-800 rounded-xl p-6 flex flex-col items-center justify-center">
                <div className="font-mono text-xs text-slate-400 uppercase tracking-widest mb-2">Total Organisms</div>
                <div className="text-4xl font-bold text-white mb-2">{totalOrganisms}</div>
                <div className="text-xs text-slate-400">Increases +34.4% per volume doubling</div>
              </div>
              
              <div className="bg-[#051124] border border-[#FF7A00]/50 rounded-xl p-6 flex flex-col items-center justify-center shadow-[0_0_20px_rgba(255,122,0,0.15)]">
                <div className="font-mono text-xs text-[#FF7A00] uppercase tracking-widest mb-2">Habitat Density</div>
                <div className="text-4xl font-bold text-[#FF7A00] mb-2">{density}</div>
                <div className="text-xs text-[#FF7A00]/70">Drops as nodule size increases</div>
              </div>
            </div>
          </div>
        </div>

        {/* Görsel: Volume Equation */}
        <figure className="space-y-3 my-8">
          <div className="rounded-2xl overflow-hidden border border-slate-700/50 shadow-2xl bg-[#081630] group">
            <img src="/nodule-volume-equation.png" alt="The Volume Equation" className="w-full h-auto transition-transform duration-500 group-hover:scale-[1.02]" />
          </div>
          <figcaption className="text-xs font-mono text-slate-400 px-2 flex items-center gap-2 mt-3">
            <span className="w-1.5 h-1.5 bg-[#FF7A00] rounded-full"></span>
            Fig 4. The Volume Equation: How smaller nodules pack a higher density of life.
          </figcaption>
        </figure>

        {/* 2. Bölüm: Gizli Ekosistem */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-white border-l-4 border-[#FF7A00] pl-4">
            Nodule Crevices Host a Distinct Animal Ecosystem
          </h2>
          <p className="text-lg text-slate-300 leading-relaxed font-light">
            A common assumption was that organisms found on nodules were merely "sediment strays." However, quantitative extraction and molecular profiling of 244 nodules proved that nodule interiors host dedicated, habitat-specific communities.
          </p>

          {/* Görsel: Inhabitants */}
          <figure className="space-y-3 my-8">
            <div className="rounded-2xl overflow-hidden border border-slate-700/50 shadow-2xl bg-[#081630] group">
              <img src="/nodule-inhabitants.png" alt="The Inhabitants of the Crevices" className="w-full h-auto transition-transform duration-500 group-hover:scale-[1.02]" />
            </div>
            <figcaption className="text-xs font-mono text-slate-400 px-2 flex items-center gap-2 mt-3">
              <span className="w-1.5 h-1.5 bg-[#FF7A00] rounded-full"></span>
              Fig 5. The Inhabitants of the Crevices: Nematodes, Foraminifera, Copepods, and Polychaetes.
            </figcaption>
          </figure>

          <p className="text-lg text-slate-300 leading-relaxed font-light">
            Nematode and copepod abundances reach equivalent levels of approximately 10% and 25%, respectively, of those recorded in nearby sediment. Specific genera were found to segregate strictly by habitat.
          </p>

          {/* Görsel: Bar Charts */}
          <figure className="space-y-3 my-8">
            <div className="rounded-2xl overflow-hidden border border-slate-700/50 shadow-2xl bg-white p-2 group">
              <img src="/nodule-charts.png" alt="Relative Abundance Charts" className="w-full h-auto rounded-xl" />
            </div>
            <figcaption className="text-xs font-mono text-slate-400 px-2 flex items-center gap-2 mt-3">
              <span className="w-1.5 h-1.5 bg-[#FF7A00] rounded-full"></span>
              Fig 6. Relative abundance of taxa across BGR and GSR exploration contract areas.
            </figcaption>
          </figure>

          {/* Görsel: Two Distinct Worlds */}
          <figure className="space-y-3 my-8">
            <div className="rounded-2xl overflow-hidden border border-slate-700/50 shadow-2xl bg-[#081630] group">
              <img src="/nodule-distinct-worlds.png" alt="Two Distinct Worlds" className="w-full h-auto transition-transform duration-500 group-hover:scale-[1.02]" />
            </div>
            <figcaption className="text-xs font-mono text-slate-400 px-2 flex items-center gap-2 mt-3">
              <span className="w-1.5 h-1.5 bg-[#FF7A00] rounded-full"></span>
              Fig 7. Two Distinct Worlds: Comparing nodule crevices to surrounding sediment.
            </figcaption>
          </figure>

          {/* Görsel: Genetic Isolation */}
          <figure className="space-y-3 my-8">
            <div className="rounded-2xl overflow-hidden border border-slate-700/50 shadow-2xl bg-[#081630] group">
              <img src="/nodule-genetic-isolation.png" alt="Genetic Isolation" className="w-full h-auto transition-transform duration-500 group-hover:scale-[1.02]" />
            </div>
            <figcaption className="text-xs font-mono text-slate-400 px-2 flex items-center gap-2 mt-3">
              <span className="w-1.5 h-1.5 bg-[#FF7A00] rounded-full"></span>
              Fig 8. Genetic Isolation: 18S rRNA metabarcoding reveals distinct molecular lineages.
            </figcaption>
          </figure>
        </div>

        {/* 3. Bölüm: Foraminifera */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-white border-l-4 border-[#FF7A00] pl-4">
            Specialized Protists Soft-Sculpt Homes
          </h2>
          <p className="text-lg text-slate-300 leading-relaxed font-light">
            Beyond roundworms and crustaceans, single-celled protists known as Foraminifera form a major cornerstone of nodule crevice communities. Most notably, <em className="text-white">Thurammina sp. 1</em> constructs a reddish, iron-rich agglutinated test (shell) inside internal nodule fractures, drawing directly upon bioavailable iron oxides within the crevice walls.
          </p>

          {/* Görsel: Thurammina */}
          <figure className="space-y-3 my-8">
            <div className="rounded-2xl overflow-hidden border border-slate-700/50 shadow-2xl bg-[#081630] group">
              <img src="/nodule-thurammina.png" alt="The Ecosystem Engineer: Thurammina" className="w-full h-auto transition-transform duration-500 group-hover:scale-[1.02]" />
            </div>
            <figcaption className="text-xs font-mono text-slate-400 px-2 flex items-center gap-2 mt-3">
              <span className="w-1.5 h-1.5 bg-[#FF7A00] rounded-full"></span>
              Fig 9. The Ecosystem Engineer: Thurammina sp. 1 and its architectural plasticity.
            </figcaption>
          </figure>
        </div>

        {/* 4. Bölüm: Tehdit */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-white border-l-4 border-rose-500 pl-4 flex items-center gap-2">
            <ShieldAlert className="text-rose-500 w-6 h-6" /> Irreversible Loss on Evolutionary Timescales
          </h2>
          <p className="text-lg text-slate-300 leading-relaxed font-light">
            As commercial interest accelerates, the study’s findings radically raise the conservation stakes. Because polymetallic nodules require millions of years to accrete, physical removal results in the immediate, total destruction of the 3D crevice ecosystem.
          </p>

          {/* Görsel: Mining Map */}
          <figure className="space-y-3 my-8">
            <div className="rounded-2xl overflow-hidden border border-slate-700/50 shadow-2xl bg-[#081630] group">
              <img src="/nodule-mining-map.png" alt="Ground Zero for Abyssal Extraction" className="w-full h-auto transition-transform duration-500 group-hover:scale-[1.02]" />
            </div>
            <figcaption className="text-xs font-mono text-slate-400 px-2 flex items-center gap-2 mt-3">
              <span className="w-1.5 h-1.5 bg-rose-500 rounded-full"></span>
              Fig 10. Ground Zero for Abyssal Extraction: The Clarion-Clipperton Zone.
            </figcaption>
          </figure>
          
          <div className="bg-[#081630] border border-rose-500/30 rounded-xl p-6 my-8">
            <p className="text-xl italic text-slate-200 border-l-2 border-rose-500 pl-4">
              "Nodule collection will effectively cause permanent loss of the physical nodule habitat within the footprint of mining activity, preventing recovery of nodule-associated communities at those locations on geological timescales."
            </p>
          </div>

          {/* Görsel: Geologic Cost */}
          <figure className="space-y-3 my-8">
            <div className="rounded-2xl overflow-hidden border border-slate-700/50 shadow-2xl bg-[#081630] group">
              <img src="/nodule-geologic-cost.png" alt="The Geologic Cost of Extraction" className="w-full h-auto transition-transform duration-500 group-hover:scale-[1.02]" />
            </div>
            <figcaption className="text-xs font-mono text-slate-400 px-2 flex items-center gap-2 mt-3">
              <span className="w-1.5 h-1.5 bg-rose-500 rounded-full"></span>
              Fig 11. The Geologic Cost of Extraction: Millions of years to accrete, decades to destroy.
            </figcaption>
          </figure>
        </div>

        {/* Sonuç */}
        <div className="space-y-6 border-t border-slate-800 pt-12">
          <h2 className="text-2xl font-bold text-white">Balancing Green Technology with Abyssal Preservation</h2>
          <p className="text-lg text-slate-300 leading-relaxed font-light">
            The revelation that polymetallic nodules are porous, living micro-habitats fundamentally changes our understanding of the deep ocean floor. As human society stands at a historic crossroad, these microscopic crevice inhabitants compel us to re-evaluate the true ecological cost of deep-sea resource extraction.
          </p>
          <p className="text-xl italic text-[#FF7A00] font-light border-l-2 border-[#FF7A00] pl-4 mt-8">
            Are we prepared to accept the permanent, irreversible loss of ancient, highly specialized ocean habitats hidden inside the very metals we seek?
          </p>
        </div>

        {/* REFERANSLAR */}
        <div className="mt-16 pt-8 border-t border-slate-800">
          <h3 className="text-sm font-mono text-slate-400 uppercase tracking-widest mb-6">// References & Sources</h3>
          <ul className="space-y-4 text-sm text-slate-400 font-light">
            <li className="flex gap-3">
              <span className="text-[#FF7A00]">01.</span>
              <div>
                Diaz-Recio Lorenzo, C., Stratmann, T., Gollner, S., et al. (2026). 
                <em> Polymetallic nodules provide a distinct habitat for abyssal meiofauna.</em> Scientific Reports, 16, 36610. 
                <a href="https://doi.org/10.1038/s41598-026-76737-w" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-[#FF7A00] inline-flex items-center gap-1 ml-1">
                  Read Paper <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </li>
          </ul>
        </div>

      </article>
    </div>
  );
}