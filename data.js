/* =========================================================
   EXCITE-MENT — Curated Visual Dataset & Aesthetic Rules
   Self-contained procedural SVG artworks (100% offline-ready)
   ========================================================= */

const THEMES = {
  "minimal-sand": {
    id: "minimal-sand",
    name: "Minimal Sand",
    swatch: "#b86b35",
    description: "Calidez arquitectónica, lino crudo y serenidad táctil."
  },
  "botanical-sage": {
    id: "botanical-sage",
    name: "Botanical Sage",
    swatch: "#2e7d52",
    description: "Frescura orgánica, equilibrio natural y slow living."
  },
  "cyber-neon": {
    id: "cyber-neon",
    name: "Cyber Electric",
    swatch: "#00e5a8",
    description: "Energía futurista, alto contraste y vanguardia digital."
  },
  "editorial-noir": {
    id: "editorial-noir",
    name: "Editorial Noir",
    swatch: "#d4a359",
    description: "Sofisticación nocturna, sastrería clásica y lujo discreto."
  },
  "terracotta-art": {
    id: "terracotta-art",
    name: "Terracotta Studio",
    swatch: "#d1492e",
    description: "Expresión artística, cerámica artesanal y luz mediterránea."
  },
  "pastel-dream": {
    id: "pastel-dream",
    name: "Pastel Dream",
    swatch: "#8b5cf6",
    description: "Sensibilidad poética, tonos etéreos y suavidad creativa."
  }
};

// Generates high-craft editorial SVG cards with varied aspect ratios (Pinterest masonry feel)
function generateArtworkSVG({ bg1, bg2, accent, shape, height = 340, label = "" }) {
  const shapes = {
    arch: `
      <rect x="65" y="45" width="170" height="${height - 70}" rx="85" fill="${accent}" opacity="0.88"/>
      <circle cx="150" cy="115" r="34" fill="${bg1}" opacity="0.9"/>
      <line x1="50" y1="${height - 55}" x2="250" y2="${height - 55}" stroke="${bg1}" stroke-width="2" opacity="0.5"/>
    `,
    orbit: `
      <circle cx="150" cy="${height / 2}" r="88" fill="none" stroke="${accent}" stroke-width="2.5" stroke-dasharray="6 6"/>
      <circle cx="150" cy="${height / 2}" r="54" fill="${accent}" opacity="0.85"/>
      <circle cx="205" cy="${height / 2 - 48}" r="16" fill="${bg1}"/>
    `,
    editorial: `
      <rect x="36" y="36" width="228" height="${height - 72}" fill="none" stroke="${accent}" stroke-width="2"/>
      <polygon points="150,65 225,${height - 75} 75,${height - 75}" fill="${accent}" opacity="0.82"/>
      <circle cx="150" cy="115" r="22" fill="${bg1}"/>
    `,
    waves: `
      <path d="M0,${height * 0.55} Q85,${height * 0.35} 150,${height * 0.55} T300,${height * 0.55} L300,${height} L0,${height} Z" fill="${accent}" opacity="0.85"/>
      <circle cx="210" cy="82" r="32" fill="${accent}" opacity="0.55"/>
    `,
    grid: `
      <rect x="52" y="48" width="88" height="88" rx="18" fill="${accent}" opacity="0.9"/>
      <rect x="160" y="48" width="88" height="145" rx="44" fill="${bg1}" opacity="0.75"/>
      <rect x="52" y="152" width="88" height="${Math.max(60, height - 200)}" rx="18" fill="${accent}" opacity="0.45"/>
      <circle cx="204" cy="${height - 78}" r="36" fill="${accent}"/>
    `
  };

  return `
    <svg viewBox="0 0 300 ${height}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="g_${label.replace(/\W/g, '')}_${height}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${bg1}"/>
          <stop offset="100%" stop-color="${bg2}"/>
        </linearGradient>
      </defs>
      <rect width="300" height="${height}" fill="url(#g_${label.replace(/\W/g, '')}_${height})"/>
      ${shapes[shape] || shapes.arch}
      <text x="22" y="${height - 20}" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="700" letter-spacing="2" fill="#ffffff" opacity="0.78">${label.toUpperCase()}</text>
    </svg>
  `;
}

const INITIAL_PINS = [
  {
    id: "pin-1",
    title: "Sastrería fluida en lino crudo y tonos arena",
    category: "Moda",
    theme: "minimal-sand",
    undertoneMatch: ["warm", "neutral"],
    contrastMatch: ["low", "medium"],
    buildMatch: ["fluid", "tall", "structured"],
    personalityMatch: ["introspective", "analytical"],
    tags: ["Capsule Wardrobe", "Lino Natural", "Tonos Tierra"],
    description: "Cortes relajados que alargan la silueta sin rigidez, ideales para subtonos cálidos y personalidades serenas.",
    art: { bg1: "#d8c7b2", bg2: "#9e7f61", accent: "#5c3d24", shape: "arch", height: 370 }
  },
  {
    id: "pin-2",
    title: "Santuario botánico con luz cenital y travertino",
    category: "Interiores",
    theme: "botanical-sage",
    undertoneMatch: ["warm", "neutral"],
    contrastMatch: ["low", "medium"],
    buildMatch: ["fluid", "structured", "petite", "tall"],
    personalityMatch: ["introspective", "adventurous"],
    tags: ["Biofilia", "Slow Living", "Plantas Interior"],
    description: "Integración de vegetación escultórica con piedra caliza para reducir el ruido visual y fomentar la calma.",
    art: { bg1: "#8ab096", bg2: "#3b6349", accent: "#183322", shape: "waves", height: 310 }
  },
  {
    id: "pin-3",
    title: "Interfaz holográfica y tipografía cinética nocturna",
    category: "Tech & UI",
    theme: "cyber-neon",
    undertoneMatch: ["cool", "neutral"],
    contrastMatch: ["high"],
    buildMatch: ["structured", "tall"],
    personalityMatch: ["expressive", "analytical"],
    tags: ["Neo-UI", "Alto Contraste", "Arte Digital"],
    description: "Estética de alto voltaje con acentos neón sobre fondos abisales para mentes innovadoras y audaces.",
    art: { bg1: "#1a2240", bg2: "#090c17", accent: "#00e5a8", shape: "orbit", height: 390 }
  },
  {
    id: "pin-4",
    title: "Abrigo estructurado negro & acentos dorados",
    category: "Moda",
    theme: "editorial-noir",
    undertoneMatch: ["cool", "warm", "neutral"],
    contrastMatch: ["high", "medium"],
    buildMatch: ["structured", "tall", "petite"],
    personalityMatch: ["expressive", "analytical"],
    tags: ["Old Money", "Sastrería", "Noche"],
    description: "Líneas arquitectónicas marcadas en hombros que proyectan seguridad magnética y elegancia atemporal.",
    art: { bg1: "#36312c", bg2: "#141312", accent: "#d4a359", shape: "editorial", height: 350 }
  },
  {
    id: "pin-5",
    title: "Cerámica brutalista en terracota quemada",
    category: "Arte",
    theme: "terracotta-art",
    undertoneMatch: ["warm"],
    contrastMatch: ["medium", "high"],
    buildMatch: ["fluid", "structured", "petite", "tall"],
    personalityMatch: ["expressive", "adventurous"],
    tags: ["Artesanía", "Textura", "Mediterráneo"],
    description: "Piezas hechas a mano con pigmentos minerales que celebran la imperfección orgánica.",
    art: { bg1: "#e38b6b", bg2: "#8f341e", accent: "#2c1810", shape: "grid", height: 320 }
  },
  {
    id: "pin-6",
    title: "Layering etéreo en lavanda suave y seda",
    category: "Moda",
    theme: "pastel-dream",
    undertoneMatch: ["cool", "neutral"],
    contrastMatch: ["low", "medium"],
    buildMatch: ["fluid", "petite"],
    personalityMatch: ["introspective", "expressive"],
    tags: ["Soft Aesthetic", "Seda", "Colorimetría Fría"],
    description: "Armonía monocromática en tonos pastel fríos que ilumina el rostro con suavidad poética.",
    art: { bg1: "#cbb8eb", bg2: "#7c5fb5", accent: "#2c1e4a", shape: "arch", height: 380 }
  },
  {
    id: "pin-7",
    title: "Pabellón minimalista de hormigón y madera clara",
    category: "Interiores",
    theme: "minimal-sand",
    undertoneMatch: ["neutral", "warm"],
    contrastMatch: ["low", "medium"],
    buildMatch: ["structured", "tall", "fluid", "petite"],
    personalityMatch: ["analytical", "introspective"],
    tags: ["Arquitectura", "Japandi", "Geometría"],
    description: "Proporciones áureas y luz natural filtrada para mentes que buscan claridad mental.",
    art: { bg1: "#cfc5b6", bg2: "#877b6b", accent: "#2b2620", shape: "grid", height: 295 }
  },
  {
    id: "pin-8",
    title: "Ruta alpina entre niebla y pinos silvestres",
    category: "Naturaleza",
    theme: "botanical-sage",
    undertoneMatch: ["cool", "neutral", "warm"],
    contrastMatch: ["medium", "low"],
    buildMatch: ["adventurous", "tall", "structured", "fluid", "petite"],
    personalityMatch: ["adventurous", "introspective"],
    tags: ["Escapada", "Bosque", "Aire Puro"],
    description: "Horizontes verdes profundos que recargan la energía creativa lejos del ritmo urbano.",
    art: { bg1: "#6c947b", bg2: "#243d2e", accent: "#d9ede0", shape: "waves", height: 360 }
  },
  {
    id: "pin-9",
    title: "Look monocromo cobalt & silver street-editorial",
    category: "Moda",
    theme: "cyber-neon",
    undertoneMatch: ["cool"],
    contrastMatch: ["high"],
    buildMatch: ["structured", "petite", "tall"],
    personalityMatch: ["expressive", "adventurous"],
    tags: ["Streetwear", "Subtono Frío", "Vanguardia"],
    description: "Conjunto monocromático frío con accesorios metálicos que estiliza visualmente y destaca rasgos definidos.",
    art: { bg1: "#294899", bg2: "#0d1633", accent: "#5ef2d6", shape: "editorial", height: 340 }
  },
  {
    id: "pin-10",
    title: "Mesa mediterránea: higos, aceite de oliva y pan rústico",
    category: "Gastronomía",
    theme: "terracotta-art",
    undertoneMatch: ["warm", "neutral"],
    contrastMatch: ["medium"],
    buildMatch: ["fluid", "structured", "petite", "tall"],
    personalityMatch: ["adventurous", "expressive"],
    tags: ["Slow Food", "Color", "Ritual"],
    description: "Gastronomía sensorial donde la paleta cromática de los ingredientes inspira el estilo de vida.",
    art: { bg1: "#d97854", bg2: "#6e2918", accent: "#f7d6bf", shape: "orbit", height: 305 }
  },
  {
    id: "pin-11",
    title: "Biblioteca privada con iluminación cálida y nogal",
    category: "Interiores",
    theme: "editorial-noir",
    undertoneMatch: ["warm", "neutral"],
    contrastMatch: ["high", "medium"],
    buildMatch: ["structured", "fluid", "petite", "tall"],
    personalityMatch: ["introspective", "analytical"],
    tags: ["Dark Academia", "Lectura", "Madera"],
    description: "Atmósfera envolvente de penumbra elegante ideal para concentración profunda.",
    art: { bg1: "#574333", bg2: "#1c1612", accent: "#e0b36c", shape: "arch", height: 365 }
  },
  {
    id: "pin-12",
    title: "Ilustración botánica surrealista en tonos lila",
    category: "Arte",
    theme: "pastel-dream",
    undertoneMatch: ["cool", "neutral"],
    contrastMatch: ["low", "medium"],
    buildMatch: ["fluid", "petite", "tall", "structured"],
    personalityMatch: ["introspective", "expressive"],
    tags: ["Ilustración", "Onírico", "Arte Contemporáneo"],
    description: "Formas orgánicas flotantes que despiertan la imaginación y la sensibilidad estética.",
    art: { bg1: "#b9a7e0", bg2: "#54417d", accent: "#f3ebff", shape: "orbit", height: 330 }
  }
];
