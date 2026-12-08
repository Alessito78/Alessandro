/* =========================================================
   EXCITE-MENT — Application State, Dynamic Color Engine & Weekly Wrapped
   ========================================================= */

const STORAGE_KEY = "excite_ment_app_v1";

const DEFAULT_STATE = {
  pins: INITIAL_PINS,
  savedIds: ["pin-1", "pin-4"],
  interactions: {
    "minimal-sand": 4,
    "botanical-sage": 2,
    "cyber-neon": 1,
    "editorial-noir": 3,
    "terracotta-art": 1,
    "pastel-dream": 1
  },
  categoryClicks: {
    "Moda": 5,
    "Interiores": 3,
    "Arte": 2,
    "Naturaleza": 1,
    "Tech & UI": 1,
    "Gastronomía": 1
  },
  autoColor: true,
  manualTheme: "minimal-sand",
  activeCategory: "Todos",
  activeView: "explore",
  searchQuery: "",
  profile: {
    undertone: "warm",
    contrast: "medium",
    build: "structured",
    energy: "introspective",
    aesthetic: "minimal-sand",
    interests: ["Moda", "Interiores", "Arte"]
  }
};

let state = loadState();
let currentWrappedSlide = 0;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    return {
      ...structuredClone(DEFAULT_STATE),
      ...parsed,
      profile: { ...DEFAULT_STATE.profile, ...(parsed.profile || {}) }
    };
  } catch (e) {
    return structuredClone(DEFAULT_STATE);
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

/* =========================================================
   1. DYNAMIC COLOR ENGINE (Adapts to user tastes or manual mode)
   ========================================================= */
function computeDominantTheme() {
  if (!state.autoColor) {
    return state.manualTheme;
  }
  // Combine user interaction weights + base profile aesthetic
  const scores = { ...state.interactions };
  if (state.profile.aesthetic) {
    scores[state.profile.aesthetic] = (scores[state.profile.aesthetic] || 0) + 2.5;
  }
  let bestTheme = "minimal-sand";
  let maxScore = -1;
  for (const [themeId, score] of Object.entries(scores)) {
    if (score > maxScore && THEMES[themeId]) {
      maxScore = score;
      bestTheme = themeId;
    }
  }
  return bestTheme;
}

function applyDynamicTheme(forceThemeId = null) {
  const themeId = forceThemeId || computeDominantTheme();
  const themeObj = THEMES[themeId] || THEMES["minimal-sand"];
  document.documentElement.setAttribute("data-theme", themeId);

  const badge = document.getElementById("activeThemeBadge");
  if (badge) {
    badge.textContent = `${themeObj.name}${state.autoColor ? " • Auto" : ""}`;
  }

  document.querySelectorAll(".swatch-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.theme === themeId);
  });
}

function registerTasteSignal(pin, weight = 1) {
  if (!pin) return;
  state.interactions[pin.theme] = (state.interactions[pin.theme] || 0) + weight;
  state.categoryClicks[pin.category] = (state.categoryClicks[pin.category] || 0) + weight;
  saveState();
  applyDynamicTheme();
}

/* =========================================================
   2. PERSONALIZATION & MATCH SCORING (Physical + Personality)
   ========================================================= */
function calculatePinMatch(pin) {
  let score = 58; // Base affinity
  const p = state.profile;

  if (p.interests.includes(pin.category)) score += 14;
  if (pin.theme === p.aesthetic) score += 10;
  if (pin.undertoneMatch && pin.undertoneMatch.includes(p.undertone)) score += 7;
  if (pin.contrastMatch && pin.contrastMatch.includes(p.contrast)) score += 5;
  if (pin.buildMatch && pin.buildMatch.includes(p.build)) score += 4;
  if (pin.personalityMatch && pin.personalityMatch.includes(p.energy)) score += 6;

  // Boost from live behavior
  const themeAffinity = state.interactions[pin.theme] || 0;
  score += Math.min(8, Math.round(themeAffinity * 0.8));

  return Math.min(99, score);
}

/* =========================================================
   3. RENDERING: Swatches, Categories, Banner & Masonry Grid
   ========================================================= */
function renderSwatches() {
  const container = document.getElementById("paletteSwatches");
  container.innerHTML = Object.values(THEMES).map(t => `
    <button
      class="swatch-btn"
      data-theme="${t.id}"
      style="background:${t.swatch};"
      title="${t.name}: ${t.description}"
      aria-label="Cambiar paleta a ${t.name}">
    </button>
  `).join("");

  container.querySelectorAll(".swatch-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      state.autoColor = false;
      state.manualTheme = btn.dataset.theme;
      document.getElementById("autoColorToggle").checked = false;
      saveState();
      applyDynamicTheme(btn.dataset.theme);
      showToast(`Paleta cambiada a ${THEMES[btn.dataset.theme].name} (Modo independiente)`);
    });
  });
}

function renderCategories() {
  const categories = ["Todos", "Moda", "Interiores", "Arte", "Naturaleza", "Tech & UI", "Gastronomía"];
  const container = document.getElementById("categoryChips");
  container.innerHTML = categories.map(cat => `
    <button class="chip ${state.activeCategory === cat ? "active" : ""}" data-cat="${cat}">
      ${cat}
    </button>
  `).join("");

  container.querySelectorAll(".chip").forEach(chip => {
    chip.addEventListener("click", () => {
      state.activeCategory = chip.dataset.cat;
      if (cat !== "Todos") {
        state.categoryClicks[chip.dataset.cat] = (state.categoryClicks[chip.dataset.cat] || 0) + 0.5;
      }
      saveState();
      renderCategories();
      renderGrid();
    });
  });
}

function updateBanner() {
  const activeTheme = THEMES[computeDominantTheme()];
  const p = state.profile;
  const energyLabels = {
    introspective: "Introspectiva & Serena",
    expressive: "Expresiva & Magnética",
    analytical: "Analítica & Minimalista",
    adventurous: "Aventurera & Libre"
  };
  const undertoneLabels = {
    warm: "Colorimetría Cálida",
    cool: "Colorimetría Fría",
    neutral: "Colorimetría Neutra"
  };

  document.getElementById("bannerEyebrow").textContent =
    `ATMÓSFERA: ${activeTheme.name.toUpperCase()} • ${undertoneLabels[p.undertone].toUpperCase()}`;
  document.getElementById("bannerTitle").textContent =
    state.activeView === "saved"
      ? `Tu Colección Guardada (${state.savedIds.length} ideas)`
      : `Inspiración curada para tu esencia ${energyLabels[p.energy]}`;
  document.getElementById("bannerSubtitle").textContent =
    `${activeTheme.description} Explora o guarda pines para recalibrar tu paleta o cambia de color libremente arriba.`;
}

function renderGrid() {
  const grid = document.getElementById("masonryGrid");
  const emptyState = document.getElementById("emptyState");
  document.getElementById("savedCount").textContent = state.savedIds.length;
  updateBanner();

  let filtered = state.pins.map(pin => ({
    ...pin,
    matchScore: calculatePinMatch(pin)
  }));

  if (state.activeView === "saved") {
    filtered = filtered.filter(p => state.savedIds.includes(p.id));
  }

  if (state.activeCategory !== "Todos") {
    filtered = filtered.filter(p => p.category === state.activeCategory);
  }

  if (state.searchQuery.trim() !== "") {
    const q = state.searchQuery.toLowerCase();
    filtered = filtered.filter(p =>
      p.title.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.tags.some(t => t.toLowerCase().includes(q))
    );
  }

  // Sort by personalized affinity score
  filtered.sort((a, b) => b.matchScore - a.matchScore);

  if (filtered.length === 0) {
    grid.innerHTML = "";
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");

  grid.innerHTML = filtered.map(pin => {
    const isSaved = state.savedIds.includes(pin.id);
    const svgArt = generateArtworkSVG({ ...pin.art, label: pin.category });
    return `
      <article class="pin-card" data-id="${pin.id}">
        <div class="pin-visual">
          ${svgArt}
          <div class="pin-overlay">
            <div class="pin-top-actions">
              <span class="match-pill">${pin.matchScore}% para ti</span>
              <button class="save-btn ${isSaved ? "saved" : ""}" data-save="${pin.id}">
                ${isSaved ? "Guardado ✓" : "Guardar"}
              </button>
            </div>
          </div>
        </div>
        <div class="pin-body">
          <div class="pin-meta">
            <span>${pin.category}</span>
            <span>${THEMES[pin.theme]?.name || ""}</span>
          </div>
          <h3 class="pin-title">${pin.title}</h3>
          <div class="pin-tags">
            ${pin.tags.map(t => `<span class="mini-tag">#${t}</span>`).join("")}
          </div>
        </div>
      </article>
    `;
  }).join("");

  // Card click -> detail modal + soft taste signal
  grid.querySelectorAll(".pin-card").forEach(card => {
    card.addEventListener("click", e => {
      if (e.target.closest("[data-save]")) return;
      const pin = state.pins.find(p => p.id === card.dataset.id);
      if (pin) {
        registerTasteSignal(pin, 1);
        openPinDetail(pin);
      }
    });
  });

  // Save button click -> strong taste signal (shifts app color faster!)
  grid.querySelectorAll("[data-save]").forEach(btn => {
    btn.addEventListener("click", e => {
      e.stopPropagation();
      toggleSavePin(btn.dataset.save);
    });
  });
}

function toggleSavePin(pinId) {
  const pin = state.pins.find(p => p.id === pinId);
  if (!pin) return;

  const idx = state.savedIds.indexOf(pinId);
  if (idx >= 0) {
    state.savedIds.splice(idx, 1);
    showToast("Eliminado de tus guardados");
  } else {
    state.savedIds.push(pinId);
    registerTasteSignal(pin, 2.5);
    showToast(`Guardado • Tu interfaz se adapta a "${THEMES[pin.theme].name}"`);
  }
  saveState();
  renderGrid();
}

function openPinDetail(pin) {
  const match = calculatePinMatch(pin);
  const isSaved = state.savedIds.includes(pin.id);
  document.getElementById("detailCategory").textContent = `${pin.category.toUpperCase()} • ${match}% AFINIDAD`;

  document.getElementById("detailBody").innerHTML = `
    <div class="detail-art">
      ${generateArtworkSVG({ ...pin.art, label: pin.category })}
    </div>
    <div class="detail-info">
      <h3>${pin.title}</h3>
      <p>${pin.description}</p>
      <div class="affinity-box">
        <strong>¿Por qué encaja contigo?</strong><br/>
        Armoniza con tu perfil de <em>${getUndertoneName(state.profile.undertone)}</em> y tu energía <em>${getEnergyName(state.profile.energy)}</em>. Atmósfera cromática: <strong>${THEMES[pin.theme]?.name}</strong>.
      </div>
      <div class="pin-tags" style="margin-bottom:18px;">
        ${pin.tags.map(t => `<span class="mini-tag">#${t}</span>`).join("")}
      </div>
      <div style="display:flex; gap:10px; flex-wrap:wrap;">
        <button class="btn-primary" id="detailSaveBtn">${isSaved ? "Guardado en tu tablero ✓" : "Guardar y Adaptar Paleta"}</button>
        <button class="btn-secondary" id="detailTryColorBtn">Probar color de este Pin</button>
      </div>
    </div>
  `;

  document.getElementById("detailSaveBtn").addEventListener("click", () => {
    toggleSavePin(pin.id);
    openPinDetail(pin);
  });

  document.getElementById("detailTryColorBtn").addEventListener("click", () => {
    state.autoColor = false;
    state.manualTheme = pin.theme;
    document.getElementById("autoColorToggle").checked = false;
    saveState();
    applyDynamicTheme(pin.theme);
    showToast(`Vista previa con atmósfera ${THEMES[pin.theme].name}`);
  });

  openModal("detailModal");
}

/* =========================================================
   4. WEEKLY WRAPPED ENGINE (Physical + Personality Synthesis)
   ========================================================= */
function getWeekRangeLabel() {
  const now = new Date();
  const day = now.getDay() || 7;
  const monday = new Date(now);
  monday.setDate(now.getDate() - day + 1);
  const sunday = new Date(monday);
  sunday.setDate(monday.getDate() + 6);
  const fmt = d => d.toLocaleDateString("es-ES", { day: "numeric", month: "short" });
  return `SEMANA DEL ${fmt(monday).toUpperCase()} AL ${fmt(sunday).toUpperCase()}`;
}

function getUndertoneName(val) {
  return { warm: "Subtono Cálido", cool: "Subtono Frío", neutral: "Subtono Neutro" }[val] || val;
}

function getEnergyName(val) {
  return {
    introspective: "Introspectiva & Serena",
    expressive: "Expresiva & Magnética",
    analytical: "Analítica & Minimalista",
    adventurous: "Aventurera & Libre"
  }[val] || val;
}

function buildWrappedSlides() {
  const p = state.profile;
  const sortedThemes = Object.entries(state.interactions)
    .sort((a, b) => b[1] - a[1]);
  const topThemeId = sortedThemes[0]?.[0] || "minimal-sand";
  const topTheme = THEMES[topThemeId];

  const sortedCats = Object.entries(state.categoryClicks)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4);
  const maxCatVal = Math.max(1, ...sortedCats.map(c => c[1]));

  // Physical harmony recommendations
  const physicalAdvice = {
    warm: {
      palette: "Terracota suave, arena, verde oliva, camel y dorado cepillado.",
      cuts: {
        structured: "Blazers desestructurados en lino grueso, pantalones pinzados de tiro medio y cuellos en V limpios.",
        fluid: "Vestidos envolventes en seda mate, tejidos con caída orgánica y cintura definida sin rigidez.",
        petite: "Conjuntos monocromáticos en tonos crema o camel con cortes a la cintura que alargan la figura.",
        tall: "Abrigos largos fluidos, capas superpuestas en tonos tierra y pantalones wide-leg."
      }
    },
    cool: {
      palette: "Azul cobalto, lavanda, gris perla, negro tinta, verde esmeralda y plata.",
      cuts: {
        structured: "Sastrería de hombros definidos, camisas crisp blancas/azul hielo y cortes geométricos.",
        fluid: "Prendas satinadas en tonos joya o pastel frío con drapeados suaves.",
        petite: "Siluetas verticales de alto contraste sutil y chaquetas cropped estructuradas.",
        tall: "Trench coats largos en gris carbón, punto fino y pantalones rectos de caída impecable."
      }
    },
    neutral: {
      palette: "Salvia, topo, blanco roto, azul marino suave y oro rosa.",
      cuts: {
        structured: "Básicos arquitectónicos atemporales con texturas contrastadas (lana fría + algodón).",
        fluid: "Siluetas híbridas que equilibran estructura en hombros y movimiento en la base.",
        petite: "Proporciones limpias de dos piezas en gamas tonales cercanas.",
        tall: "Maxi-prendas minimalistas y superposiciones equilibradas."
      }
    }
  };

  // Personality synergy recommendations
  const personalityAdvice = {
    introspective: {
      archetype: "Curador/a Contemplativo/a",
      recommendation: "Tus gustos semanales confirman que te nutres de espacios con calma sensorial, texturas naturales y belleza sin estridencias. Prioriza piezas duraderas y rincones de lectura o desconexión.",
      idealAesthetic: "Minimalismo Cálido, Japandi y Botánica Orgánica"
    },
    expressive: {
      archetype: "Visionario/a Magnético/a",
      recommendation: "Tu actividad refleja hambre por el impacto visual, el contraste y las piezas con narrativa propia. Te favorecen acentos cromáticos audaces y arte protagonista.",
      idealAesthetic: "Editorial Noir, Neo-Futurismo y Arte Contemporáneo"
    },
    analytical: {
      archetype: "Arquitecto/a de la Forma",
      recommendation: "Buscas coherencia, líneas puras y funcionalidad estética. Tu mente disfruta sistemas visuales ordenados donde cada elemento cumple un propósito claro.",
      idealAesthetic: "Arquitectura Minimalista, Sastrería y Diseño UI"
    },
    adventurous: {
      archetype: "Explorador/a Sensorial",
      recommendation: "Tus clics gravitan hacia lo orgánico, lo artesanal y la libertad de movimiento. Conectas con materiales vivos, paisajes abiertos y estética sin ataduras.",
      idealAesthetic: "Mediterráneo Artesanal, Naturaleza y Slow Travel"
    }
  };

  const phys = physicalAdvice[p.undertone] || physicalAdvice.neutral;
  const cutRec = phys.cuts[p.build] || phys.cuts.structured;
  const pers = personalityAdvice[p.energy] || personalityAdvice.introspective;

  // Top 2 pins matching both physical + personality
  const bestMatches = [...state.pins]
    .map(pin => ({ ...pin, matchScore: calculatePinMatch(pin) }))
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, 2);

  return [
    // Slide 1: Aura & Top Categories
    `
      <div class="wrapped-slide-box">
        <span class="modal-tag">01 / 03 • TU ATMÓSFERA DOMINANTE</span>
        <div class="wrapped-big-stat">${topTheme.name}</div>
        <p>${topTheme.description} Esta semana guardaste <strong>${state.savedIds.length} ideas</strong> y moldeaste la paleta de EXCITE-MENT hacia esta frecuencia.</p>

        <div style="margin-top:20px;">
          <h4 style="font-size:0.85rem; margin-bottom:10px; color:var(--text-muted);">TUS CATEGORÍAS MÁS EXPLORADAS ESTA SEMANA</h4>
          ${sortedCats.map(([cat, val]) => `
            <div class="bar-row">
              <div class="bar-label"><span>${cat}</span><span>${Math.round((val / maxCatVal) * 100)}%</span></div>
              <div class="bar-track"><div class="bar-fill" style="width:${Math.round((val / maxCatVal) * 100)}%"></div></div>
            </div>
          `).join("")}
        </div>
      </div>
    `,
    // Slide 2: Physical & Personality Alignment
    `
      <div class="wrapped-slide-box">
        <span class="modal-tag">02 / 03 • ARMONÍA FÍSICA & PERSONALIDAD</span>
        <div class="wrapped-big-stat" style="font-size:2.1rem;">${pers.archetype}</div>
        <p>${pers.recommendation}</p>

        <div class="wrapped-grid-2">
          <div class="wrapped-stat-card">
            <h4>✦ Acoplamiento a tu Físico (${getUndertoneName(p.undertone)})</h4>
            <p><strong>Paleta ideal:</strong> ${phys.palette}</p>
            <p style="margin-top:6px;"><strong>Silueta y cortes:</strong> ${cutRec}</p>
          </div>
          <div class="wrapped-stat-card">
            <h4>✦ Acoplamiento a tu Personalidad</h4>
            <p><strong>Energía:</strong> ${getEnergyName(p.energy)}</p>
            <p style="margin-top:6px;"><strong>Estéticas clave:</strong> ${pers.idealAesthetic}</p>
          </div>
        </div>
      </div>
    `,
    // Slide 3: Top Matched Recommendations for Next Week
    `
      <div class="wrapped-slide-box">
        <span class="modal-tag">03 / 03 • TUS MATCHES PERFECTOS</span>
        <div class="wrapped-big-stat" style="font-size:2rem;">Lo que mejor encaja contigo</div>
        <p>Cruzando tus gustos de esta semana con tu fisonomía y forma de ser, estas son tus 2 apuestas ganadoras:</p>

        <div class="wrapped-grid-2">
          ${bestMatches.map(m => `
            <div class="wrapped-stat-card">
              <h4>${m.matchScore}% COMPATIBILIDAD • ${m.category}</h4>
              <p style="font-weight:700; margin-bottom:6px;">${m.title}</p>
              <p style="font-size:0.84rem; color:var(--text-muted);">${m.description}</p>
            </div>
          `).join("")}
        </div>
      </div>
    `
  ];
}

function renderWrappedModal() {
  document.getElementById("wrappedWeekLabel").textContent = getWeekRangeLabel();
  const slides = buildWrappedSlides();
  const content = document.getElementById("wrappedContent");
  const dots = document.getElementById("wrappedDots");

  content.innerHTML = slides[currentWrappedSlide];
  dots.innerHTML = slides.map((_, i) => `
    <span class="dot ${i === currentWrappedSlide ? "active" : ""}" data-slide="${i}"></span>
  `).join("");

  dots.querySelectorAll(".dot").forEach(dot => {
    dot.addEventListener("click", () => {
      currentWrappedSlide = Number(dot.dataset.slide);
      renderWrappedModal();
    });
  });

  document.getElementById("prevSlideBtn").disabled = currentWrappedSlide === 0;
  document.getElementById("nextSlideBtn").textContent =
    currentWrappedSlide === slides.length - 1 ? "Finalizar ✦" : "Siguiente →";
}

/* =========================================================
   5. MODALS, PROFILE FORM & NEW PIN CREATION
   ========================================================= */
function openModal(id) {
  document.getElementById(id).classList.remove("hidden");
}

function closeModal(id) {
  document.getElementById(id).classList.add("hidden");
}

function syncProfileForm() {
  const p = state.profile;
  document.getElementById("physUndertone").value = p.undertone;
  document.getElementById("physContrast").value = p.contrast;
  document.getElementById("physBuild").value = p.build;
  document.getElementById("persEnergy").value = p.energy;
  document.getElementById("persAesthetic").value = p.aesthetic;

  document.querySelectorAll("#interestPills input").forEach(cb => {
    cb.checked = p.interests.includes(cb.value);
  });
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => toast.classList.remove("show"), 2800);
}

/* =========================================================
   6. INITIALIZATION & EVENT LISTENERS
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("autoColorToggle").checked = state.autoColor;
  renderSwatches();
  renderCategories();
  applyDynamicTheme();
  renderGrid();

  // Auto color toggle
  document.getElementById("autoColorToggle").addEventListener("change", e => {
    state.autoColor = e.target.checked;
    saveState();
    applyDynamicTheme();
    showToast(state.autoColor
      ? "Color Adaptativo Automático activado"
      : "Modo de color independiente activado");
  });

  // Search
  const searchInput = document.getElementById("searchInput");
  const clearSearchBtn = document.getElementById("clearSearchBtn");
  searchInput.addEventListener("input", e => {
    state.searchQuery = e.target.value;
    clearSearchBtn.classList.toggle("hidden", !state.searchQuery);
    renderGrid();
  });

  clearSearchBtn.addEventListener("click", () => {
    state.searchQuery = "";
    searchInput.value = "";
    clearSearchBtn.classList.add("hidden");
    renderGrid();
  });

  // Views
  document.querySelectorAll("[data-view]").forEach(btn => {
    btn.addEventListener("click", () => {
      state.activeView = btn.dataset.view;
      document.querySelectorAll("[data-view]").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderGrid();
    });
  });

  document.getElementById("btnHome").addEventListener("click", () => {
    state.activeView = "explore";
    state.activeCategory = "Todos";
    state.searchQuery = "";
    searchInput.value = "";
    document.querySelectorAll("[data-view]").forEach(b => b.classList.toggle("active", b.dataset.view === "explore"));
    renderCategories();
    renderGrid();
  });

  document.getElementById("btnResetFilters").addEventListener("click", () => {
    document.getElementById("btnHome").click();
  });

  // Profile modal triggers
  ["btnOpenProfile", "btnBannerProfile"].forEach(id => {
    document.getElementById(id).addEventListener("click", () => {
      syncProfileForm();
      openModal("profileModal");
    });
  });

  document.getElementById("profileForm").addEventListener("submit", e => {
    e.preventDefault();
    const interests = Array.from(document.querySelectorAll("#interestPills input:checked")).map(c => c.value);
    state.profile = {
      undertone: document.getElementById("physUndertone").value,
      contrast: document.getElementById("physContrast").value,
      build: document.getElementById("physBuild").value,
      energy: document.getElementById("persEnergy").value,
      aesthetic: document.getElementById("persAesthetic").value,
      interests: interests.length ? interests : ["Moda"]
    };
    saveState();
    applyDynamicTheme();
    renderGrid();
    closeModal("profileModal");
    showToast("Perfil físico y de personalidad actualizado ✦");
  });

  // Wrapped modal triggers
  ["btnOpenWrapped", "btnBannerWrapped"].forEach(id => {
    document.getElementById(id).addEventListener("click", () => {
      currentWrappedSlide = 0;
      renderWrappedModal();
      openModal("wrappedModal");
    });
  });

  document.getElementById("prevSlideBtn").addEventListener("click", () => {
    if (currentWrappedSlide > 0) {
      currentWrappedSlide--;
      renderWrappedModal();
    }
  });

  document.getElementById("nextSlideBtn").addEventListener("click", () => {
    if (currentWrappedSlide < 2) {
      currentWrappedSlide++;
      renderWrappedModal();
    } else {
      closeModal("wrappedModal");
    }
  });

  // Create Pin modal
  document.getElementById("btnOpenCreate").addEventListener("click", () => openModal("createModal"));

  document.getElementById("createPinForm").addEventListener("submit", e => {
    e.preventDefault();
    const title = document.getElementById("newPinTitle").value.trim();
    const category = document.getElementById("newPinCategory").value;
    const theme = document.getElementById("newPinTheme").value;
    const description = document.getElementById("newPinDesc").value.trim() || "Inspiración personal añadida a tu tablero.";

    const themeColors = {
      "minimal-sand": { bg1: "#d8c7b2", bg2: "#9e7f61", accent: "#5c3d24" },
      "botanical-sage": { bg1: "#8ab096", bg2: "#3b6349", accent: "#183322" },
      "cyber-neon": { bg1: "#1a2240", bg2: "#090c17", accent: "#00e5a8" },
      "editorial-noir": { bg1: "#36312c", bg2: "#141312", accent: "#d4a359" },
      "terracotta-art": { bg1: "#e38b6b", bg2: "#8f341e", accent: "#2c1810" },
      "pastel-dream": { bg1: "#cbb8eb", bg2: "#7c5fb5", accent: "#2c1e4a" }
    };

    const shapes = ["arch", "orbit", "editorial", "waves", "grid"];
    const randomShape = shapes[Math.floor(Math.random() * shapes.length)];
    const randomHeight = [310, 340, 370, 390][Math.floor(Math.random() * 4)];

    const newPin = {
      id: "pin-" + Date.now(),
      title,
      category,
      theme,
      undertoneMatch: [state.profile.undertone],
      contrastMatch: [state.profile.contrast],
      buildMatch: [state.profile.build],
      personalityMatch: [state.profile.energy],
      tags: ["Personalizado", category, THEMES[theme].name],
      description,
      art: {
        ...themeColors[theme],
        shape: randomShape,
        height: randomHeight
      }
    };

    state.pins.unshift(newPin);
    state.savedIds.push(newPin.id);
    registerTasteSignal(newPin, 3);
    saveState();
    renderGrid();
    e.target.reset();
    closeModal("createModal");
    showToast("Pin creado y adaptado a tu paleta ✦");
  });

  // Close modal buttons & backdrop click
  document.querySelectorAll("[data-close]").forEach(btn => {
    btn.addEventListener("click", () => closeModal(btn.dataset.close));
  });

  document.querySelectorAll(".modal-backdrop").forEach(backdrop => {
    backdrop.addEventListener("click", e => {
      if (e.target === backdrop) backdrop.classList.add("hidden");
    });
  });
});
