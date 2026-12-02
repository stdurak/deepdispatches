import { ExternalLink, Waves, Maximize, ShieldAlert, Cpu, Clock } from 'lucide-react';

export default function ThreeDOceanTracking({ article }: { article: any }) {
  return (
    <div className="min-h-screen w-full bg-[#051124] text-slate-100 font-sans selection:bg-[#00F0FF] selection:text-[#051124] pb-24">
      
      {/* HERO SECTION */}
      <section className="relative h-screen w-full flex items-end pb-24 px-6 md:px-16 overflow-hidden bg-[#020914]">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline 
          poster="/3d-hero-poster.webp"
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        >
          <source src="/3d-hero-video.mp4" type="video/mp4" />
        </video>
        
        {/* Karartma ve Derinlik Gradyanı */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#051124] via-[#051124]/70 to-transparent" />
        
        {/* HUD Çizgileri (Süsleme) */}
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'linear-gradient(#00F0FF 1px, transparent 1px), linear-gradient(90deg, #00F0FF 1px, transparent 1px)', backgroundSize: '120px 120px' }} />

        <div className="relative z-10 max-w-5xl">
          <div className="font-mono text-[#00F0FF] tracking-widest text-sm mb-4 uppercase flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#00F0FF] animate-pulse"></span>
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
            For decades, our understanding of the ocean has been constrained by flat, two-dimensional maps. We draw latitude and longitude lines across a blue surface, tracking marine life as if creatures navigate a thin canvas. Yet the ocean is a dynamic, multi-layered realm extending thousands of meters into the dark.
          </p>
          <p>
            Traditional satellite tags could only provide disconnected streams of information: horizontal trajectories (x, y) on one map, and vertical depth dive profiles (z) on a separate graph. This flat perspective is undergoing a radical shift with the emergence of <strong className="text-white">"true 3D tracking."</strong>
          </p>
        </div>

        {/* PPTX Slide 2 Görseli (Flat Fallacy) */}
        <figure className="space-y-3 my-12">
          <div className="rounded-2xl overflow-hidden border border-[#00F0FF]/30 shadow-[0_0_30px_rgba(0,240,255,0.1)] bg-[#081630] p-2 group">
            <img 
              src="/3d-flat-fallacy.webp" 
              alt="The Flat Ocean Fallacy" 
              className="w-full h-auto rounded-xl transition-transform duration-500 group-hover:scale-[1.02]" 
            />
          </div>
          <figcaption className="text-xs font-mono text-slate-400 px-2 flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-[#00F0FF] rounded-full"></span>
            Fig 0. The Flat Ocean Fallacy: Missing the biological reality of a multi-story ecosystem.
          </figcaption>
        </figure>

        {/* Bölüm 1 */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-white border-l-4 border-[#00F0FF] pl-4">
            Undersea Power Naps & Thermal Warm-Ups
          </h2>
          <p className="text-lg text-slate-300 leading-relaxed font-light">
            Pairing true 3D tracking devices with physiological sensors reveals that animal dives are far from random. Every movement represents a finely calculated trade-off between energy expenditure, thermal limits, and vital rest.
          </p>
          <p className="text-lg text-slate-300 leading-relaxed font-light">
            By recording brain activity in free-ranging northern elephant seals, scientists discovered that these mammals take undersea <strong className="text-white">"power naps"</strong> during spiralling drift dives. Meanwhile, scalloped hammerhead sharks perform a physiological "breath holding" strategy, delaying the circulation of newly oxygenated cold blood to avoid chilling their internal organs during deep excursions.
          </p>

          {/* PDF Figure 1 (Cube) */}
          <figure className="space-y-3 my-8">
            <div className="rounded-2xl overflow-hidden border border-slate-700/50 shadow-2xl bg-white p-2 group">
              <img src="/3d-tracking-cube.webp" alt="Vertical vs True 3D Tracking" className="w-full h-auto rounded-xl" />
            </div>
            <figcaption className="text-xs font-mono text-slate-400 px-2 flex items-center gap-2 mt-3">
              <span className="w-1.5 h-1.5 bg-[#00F0FF] rounded-full"></span>
              Fig 1. Conceptual differences between early approaches (top) and true 3D tracking (bottom).
            </figcaption>
          </figure>
        </div>

        {/* Alıntı */}
        <blockquote className="border-l-4 border-[#CCFF00] pl-6 py-2 my-10 bg-[#081630]/80 rounded-r-xl">
          <p className="text-xl italic text-slate-200">
            "These 'animal oceanographers' provide observations of features that are difficult to obtain using traditional platforms... particularly in remote, data-poor regions of the ocean."
          </p>
        </blockquote>

        {/* Bölüm 2: Animal Oceanographers */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-white border-l-4 border-[#00F0FF] pl-4 flex items-center gap-2">
            <Waves className="text-[#00F0FF] w-6 h-6" /> Living Oceanographers
          </h2>
          <p className="text-lg text-slate-300 leading-relaxed font-light">
            Large air-breathing animals like elephant seals dive regularly to deep zones and surface frequently to breathe. This routine allows their tags to beam in situ oceanographic data—such as temperature, salinity, and subsurface marine heatwaves—directly to the Global Ocean Observing System (GOOS).
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-8">
            <div className="bg-[#081630] border border-[#00F0FF]/20 p-5 rounded-xl">
              <Cpu className="text-[#00F0FF] w-8 h-8 mb-3" />
              <h3 className="text-white font-bold mb-2">Onboard AI & Nanosatellites</h3>
              <p className="text-sm text-slate-400">Machine learning algorithms process raw accelerometer data onboard, summarizing dense files into compact metrics for satellite constellations like Kinéis.</p>
            </div>
            <div className="bg-[#081630] border border-rose-500/20 p-5 rounded-xl">
              <ShieldAlert className="text-rose-500 w-8 h-8 mb-3" />
              <h3 className="text-white font-bold mb-2">Vertical Habitat Compression</h3>
              <p className="text-sm text-slate-400">Expanding oxygen minimum zones squeeze pelagic species into narrow shallow depths, drastically increasing their vulnerability to bycatch and ship strikes.</p>
            </div>
          </div>

          {/* PDF Figure 2 (Whale Shark) */}
          <figure className="space-y-3 my-8">
            <div className="rounded-2xl overflow-hidden border border-slate-700/50 shadow-2xl bg-white p-2 group">
              <img src="/3d-whale-shark.webp" alt="Whale Shark 3D Tracking" className="w-full h-auto rounded-xl" />
            </div>
            <figcaption className="text-xs font-mono text-slate-400 px-2 flex items-center gap-2 mt-3">
              <span className="w-1.5 h-1.5 bg-[#00F0FF] rounded-full"></span>
              Fig 2. A 24-h track of a whale shark represented in true 3D volumetric space.
            </figcaption>
          </figure>
        </div>

        {/* Bölüm 3: Overcoming Bottlenecks */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-white border-l-4 border-[#00F0FF] pl-4">
            The Data Bottleneck & The Future
          </h2>
          <p className="text-lg text-slate-300 leading-relaxed font-light">
            Historically, because seawater rapidly attenuates radio frequency signals, tags could not transmit large 3D files underwater. True 3D trajectories were restricted to animals that returned to land for tag recovery.
          </p>
          <p className="text-lg text-slate-300 leading-relaxed font-light">
            Today, the deployment of next-generation small-satellite networks dramatically expands communication bandwidth. Fast-surfacing species like pelagic sharks can now offload high-resolution 3D movement data remotely, democratizing high-tech ecology.
          </p>

          {/* PDF Figure I (Timeline & Table) */}
          <figure className="space-y-3 my-8">
            <div className="rounded-2xl overflow-hidden border border-slate-700/50 shadow-2xl bg-white p-2 group">
              <img src="/3d-timeline.webp" alt="3D Tracking Timeline" className="w-full h-auto rounded-xl" />
            </div>
            <figcaption className="text-xs font-mono text-slate-400 px-2 flex items-center gap-2 mt-3">
              <span className="w-1.5 h-1.5 bg-[#00F0FF] rounded-full"></span>
              Fig 3. Timeline of developments in 3D tracking technologies and hardware requirements.
            </figcaption>
          </figure>

          {/* PDF Figure 3 (Ecosystem) */}
          <figure className="space-y-3 my-8">
            <div className="rounded-2xl overflow-hidden border border-slate-700/50 shadow-2xl bg-white p-2 group">
              <img src="/3d-ecosystem.webp" alt="3D Tracking Ecosystem" className="w-full h-auto rounded-xl" />
            </div>
            <figcaption className="text-xs font-mono text-slate-400 px-2 flex items-center gap-2 mt-3">
              <span className="w-1.5 h-1.5 bg-[#00F0FF] rounded-full"></span>
              Fig 4. Barriers being overcome and how 3D tracking will transform marine megafauna ecology.
            </figcaption>
          </figure>
        </div>

        {/* Sonuç */}
        <div className="space-y-6 border-t border-slate-800 pt-12">
          <h2 className="text-2xl font-bold text-white">Looking Beyond the Surface</h2>
          <p className="text-lg text-slate-300 leading-relaxed font-light">
            Transitioning from flat 2D tracks to dynamic 3D trajectories transforms our understanding of ocean life. By observing marine megafauna across depth, latitude, and longitude simultaneously, science is uncovering complex animal mechanics, hidden climate dynamics, and urgent conservation priorities that were previously invisible beneath the waves.
          </p>
          <p className="text-xl italic text-[#00F0FF] font-light border-l-2 border-[#00F0FF] pl-4 mt-8">
            How much of our planet's wild natural world remains hidden simply because we have not yet learned to look at it in all dimensions?
          </p>
        </div>

        {/* REFERANSLAR */}
        <div className="mt-16 pt-8 border-t border-slate-800">
          <h3 className="text-sm font-mono text-slate-400 uppercase tracking-widest mb-6">// References & Sources</h3>
          <ul className="space-y-4 text-sm text-slate-400 font-light">
            <li className="flex gap-3">
              <span className="text-[#00F0FF]">01.</span>
              <div>
                D'Antonio, B., Hays, G. C., Calich, H., Costa, D. P., Favilla, A., Giuggioli, L., ... & Sequeira, A. M. M. (2026). 
                <em> 3D tracking of marine megafauna to advance movement ecology.</em> Trends in Ecology & Evolution. 
                <a href="https://doi.org/10.1016/j.tree.2026.08.003" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-[#00F0FF] inline-flex items-center gap-1 ml-1">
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