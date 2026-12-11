import { next } from '@vercel/edge';

export const config = {
  // Sadece /dispatch/ ile başlayan sayfalarda çalışır
  matcher: '/dispatch/:path*',
};

// Her bir dosya için özel bilgilerimizi tanımlıyoruz
const DOSSIER_DATA: Record<string, { title: string; desc: string; image: string }> = {
  'dossier-001': {
    title: 'Beyond Human Exceptionalism: 5 Mind-Bending Insights Into Orca Culture',
    desc: "What if intelligence isn't a ladder climbing toward humanity, but a vast, interconnected evolutionary tree?",
    image: '/orca-cover.jpg',
  },
  'dossier-002': {
    title: 'The Posidonia Crisis: The Lungs of the Mediterranean',
    desc: 'An unvarnished assessment of Mediterranean seagrass meadows: from ancient carbon vaults to anchor chain scarring.',
    image: '/posidonia-hero.jpg',
  },
  'dossier-003': {
    title: 'The Lessepsian Mirage: How the Suez Canal Weaponized the Mediterranean',
    desc: 'Thirty years of context collapse into a single truth: the Lionfish is not a monster. It is a victim.',
    image: '/lionfish-hero.jpg',
  },
  'dossier-004': {
    title: "The Ocean's Double Agents: Split-Screen Camouflage...",
    desc: 'Three hundred million years before human telecommunications, cuttlefish engineered a living, biophotonic equivalent.',
    image: '/cuttlefish-hero.jpg',
  },
  'dossier-005': {
    title: 'When Oceans Stop Talking: The Surprising Science of the Indo-Pacific Breakup',
    desc: 'A landmark WHOI study reveals that the long-standing marriage between the Indian and Pacific Oceans is failing.',
    image: '/indopacific-hero-poster.jpg',
  },
  'dossier-006': {
    title: 'Tracked Across the Southern Ocean: Young Emperor Penguins',
    desc: 'Satellite telemetry of 48 juveniles reveals a 1,500-kilometer open-ocean migration highway.',
    image: '/penguin-hero.jpg',
  },
  'dossier-007': {
    title: 'Mediterranean Sea Levantine Lessepsian Corridor',
    desc: 'Interactive corridor and seasonal thermal timeline exploring Indo-Pacific dispersal across the Mediterranean basin.',
    image: '/mediterranean-lessepsian-cover.jpg',
  },
  'dossier-008': {
    title: 'October 2026 Was the Warmest Month in 176 Years of Climate Records',
    desc: 'Berkeley Earth confirms a new all-time monthly anomaly record driven by record ocean warmth and a Super El Niño.',
    image: '/october-2026-heat-record-cover.jpg',
  },
  'dossier-009': {
    title: 'Africa Faces New Threats: Sinking Megacities and the Hidden Floods',
    desc: 'A landmark InSAR study reveals that localized land subsidence is amplifying flood risk in African coastal cities far beyond sea-level rise projections.',
    image: '/africa-hero-poster.jpg',
  },
  'dossier-010': {
    title: 'Into the Deep 3D Ocean: Animal Oceanographers Are Rewriting Marine Science',
    desc: "Equipping marine megafauna with multisensor tags is yielding mind-bending discoveries about animal behavior while providing critical insights into Earth's climate system.",
    image: '/3d-hero-poster.webp',
  },
  'dossier-011': {
    title: 'Earth Under Fire: Lightning Strikes Could Increase 140%, Study Finds',
    desc: 'A new XGBoost machine learning model trained on high-resolution ground networks projects a ~30% increase in cloud-to-ground lightning per degree of global warming.',
    image: '/lightning-hero-poster.jpg',
  },
  // İŞTE YENİ EKLENEN DOSYA BURADA:
  'dossier-012': {
    title: "UNESCO's 2026 Ocean Report: The World's 5th-Largest Economy Runs on Less Than 1% of Science Budgets",
    desc: "The Intergovernmental Oceanographic Commission (IOC) of UNESCO reveals a stark paradox: a multi-trillion dollar ocean economy is funded by less than 1% of national research budgets.",
    image: '/unesco-ocean-cover.jpg',
  },
    'dossier-013': {
    title: 'The Secret Habitats Inside Deep-Sea Metals: 5 Counter-Intuitive Discoveries About Life in Abyssal Nodules',
    desc: 'A groundbreaking study reveals that polymetallic nodules are not inert rocks, but porous, living micro-habitats housing unique evolutionary lineages.',
    image: '/deepsea-hero.jpg', // Eğer kapak görselin .webp ise uzantısını değiştir
  },
    'dossier-014': {
    title: "WHOI and KIMST Research Partnership Aims To Develop Heat-tolerant Kelp",
    desc: "A $2.7 million international collaboration combining marine biology, engineering, and genomics to unlock climate-resilient kelp and advance seaweed farming.",
    image: '/kelp-hero-poster.jpg',
  },
};

export default async function middleware(request: Request) {
  const url = new URL(request.url);
  const id = url.pathname.split('/').pop() || '';

  const data = DOSSIER_DATA[id];

  // Eğer url'deki id bizim listemizde yoksa varsayılan ana sayfayı göster
  if (!data) {
    return next();
  }

  // Görselin ve sayfanın tam (absolute) URL'sini oluştur
  const absoluteImageUrl = `https://www.deepdispatches.com${data.image}`;
  const pageUrl = `https://www.deepdispatches.com/dispatch/${id}`;

  try {
    // Vite'ın ürettiği ana index.html dosyasını çek
    const response = await fetch(new URL('/index.html', request.url));
    let html = await response.text();

    // 1. Sekme Başlığını ve Meta Title'ları değiştir
    html = html.replace(/<title>[^<]*<\/title>/, `<title>${data.title} | Deep Dispatches</title>`);
    html = html.replace(/<meta property="og:title" content="[^"]*"/g, `<meta property="og:title" content="${data.title}"`);
    html = html.replace(/<meta name="twitter:title" content="[^"]*"/g, `<meta name="twitter:title" content="${data.title}"`);

    // 2. Açıklamaları (Description) değiştir
    html = html.replace(/<meta name="description" content="[^"]*"/g, `<meta name="description" content="${data.desc}"`);
    html = html.replace(/<meta property="og:description" content="[^"]*"/g, `<meta property="og:description" content="${data.desc}"`);
    html = html.replace(/<meta name="twitter:description" content="[^"]*"/g, `<meta name="twitter:description" content="${data.desc}"`);

    // 3. Görselleri değiştir
    html = html.replace(/<meta property="og:image" content="[^"]*"/g, `<meta property="og:image" content="${absoluteImageUrl}"`);
    html = html.replace(/<meta name="twitter:image" content="[^"]*"/g, `<meta name="twitter:image" content="${absoluteImageUrl}"`);

    // 4. Sayfa URL'sini ve Tipini güncelle
    html = html.replace(/<meta property="og:url" content="[^"]*"/g, `<meta property="og:url" content="${pageUrl}"`);
    html = html.replace(/<meta property="og:type" content="[^"]*"/g, `<meta property="og:type" content="article"`);

    // Botlara değiştirilmiş HTML'i sun
    return new Response(html, {
      headers: {
        'content-type': 'text/html;charset=UTF-8',
      },
    });
  } catch (e) {
    return next();
  }
}