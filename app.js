/* ==========================================================================
   NUTELLA & GLOBALIZATION — INTERACTIVE SLIDESHOW ENGINE
   - Scroll-snap navigation, keyboard shortcuts, slide dots, fullscreen
   - Slide 02: Interactive Jar Composition SVG Donut
   - Slides 03–06: Live FAOSTAT CSV Charts (Bar / Donut / Searchable Table)
   - Slide 08: Interactive World Map of Flows & Hubs (accurate lon/lat proj)
   - Slide 10: Interactive Global Value Chain Smile Curve
   ========================================================================== */

(function () {
  'use strict';

  const deck = document.getElementById('deck');
  const slides = Array.from(document.querySelectorAll('.slide'));
  const slideCounter = document.getElementById('slideCounter');
  const progressBar = document.getElementById('progressBar');
  const slideDotsContainer = document.getElementById('slideDots');
  const partButtons = Array.from(document.querySelectorAll('.hud-part-btn'));
  const prevBtn = document.getElementById('prevSlideBtn');
  const nextBtn = document.getElementById('nextSlideBtn');
  const fullscreenBtn = document.getElementById('fullscreenBtn');
  const tooltip = document.getElementById('chartTooltip');

  let currentSlideIdx = 0;

  /* ------------------------------------------------------------------------
     1. SLIDESHOW NAVIGATION (Scroll-Snap + Dots + Keyboard + Fullscreen)
     ------------------------------------------------------------------------ */
  function buildSlideDots() {
    slideDotsContainer.innerHTML = '';
    slides.forEach((slide, idx) => {
      const btn = document.createElement('button');
      btn.className = 'slide-dot' + (idx === 0 ? ' is-active' : '');
      btn.setAttribute('data-label', slide.dataset.title || `Slide ${idx + 1}`);
      btn.setAttribute('aria-label', `Go to ${slide.dataset.title || `Slide ${idx + 1}`}`);
      btn.addEventListener('click', () => goToSlide(idx));
      slideDotsContainer.appendChild(btn);
    });
  }

  function goToSlide(idx) {
    const clamped = Math.max(0, Math.min(slides.length - 1, idx));
    slides[clamped].scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function updateHud(idx) {
    currentSlideIdx = idx;
    const total = slides.length;
    slideCounter.textContent = `${String(idx + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
    progressBar.style.width = `${((idx + 1) / total) * 100}%`;

    const dots = slideDotsContainer.querySelectorAll('.slide-dot');
    dots.forEach((d, i) => d.classList.toggle('is-active', i === idx));

    const activePart = slides[idx].dataset.part;
    partButtons.forEach((b) => b.classList.toggle('is-active', b.dataset.part === activePart));

    prevBtn.disabled = idx === 0;
    nextBtn.disabled = idx === total - 1;
  }

  function initSlideshowObserver() {
    slides[0]?.classList.add('is-in-view');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.45) {
            entry.target.classList.add('is-in-view');
            const idx = slides.indexOf(entry.target);
            if (idx !== -1) updateHud(idx);
          }
        });
      },
      { root: deck, threshold: [0.45, 0.6] }
    );
    slides.forEach((s) => observer.observe(s));
  }

  document.querySelectorAll('[data-goto]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      goToSlide(parseInt(el.dataset.goto, 10));
    });
  });

  prevBtn.addEventListener('click', () => goToSlide(currentSlideIdx - 1));
  nextBtn.addEventListener('click', () => goToSlide(currentSlideIdx + 1));

  fullscreenBtn.addEventListener('click', () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  });

  window.addEventListener('keydown', (e) => {
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;

    if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ') {
      e.preventDefault();
      goToSlide(currentSlideIdx + 1);
    } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
      e.preventDefault();
      goToSlide(currentSlideIdx - 1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      goToSlide(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      goToSlide(slides.length - 1);
    } else if (e.key.toLowerCase() === 'f') {
      fullscreenBtn.click();
    }
  });

  /* ------------------------------------------------------------------------
     TOOLTIP HELPER
     ------------------------------------------------------------------------ */
  function showTooltip(evt, html) {
    tooltip.innerHTML = html;
    tooltip.classList.add('is-visible');
    tooltip.setAttribute('aria-hidden', 'false');
    moveTooltip(evt);
  }

  function moveTooltip(evt) {
    const pad = 14;
    const w = tooltip.offsetWidth || 200;
    const h = tooltip.offsetHeight || 80;
    let x = evt.clientX + pad;
    let y = evt.clientY - h / 2;
    let flipped = false;
    if (x + w > window.innerWidth - 12) {
      x = evt.clientX - w - pad;
      flipped = true;
    }
    if (y < 12) y = 12;
    if (y + h > window.innerHeight - 12) y = window.innerHeight - h - 12;
    tooltip.style.transformOrigin = flipped ? 'right center' : 'left center';
    tooltip.style.left = `${x}px`;
    tooltip.style.top = `${y}px`;
  }

  function hideTooltip() {
    tooltip.classList.remove('is-visible');
    tooltip.setAttribute('aria-hidden', 'true');
  }

  function fmtTonnes(val) {
    if (val >= 1e6) return `${(val / 1e6).toFixed(2)}M t`;
    if (val >= 1e3) return `${(val / 1e3).toFixed(1)}k t`;
    return `${Math.round(val).toLocaleString('en-US')} t`;
  }

  function fmtFullTonnes(val) {
    return `${Math.round(val).toLocaleString('en-US')} t`;
  }

  /* ------------------------------------------------------------------------
     2. SLIDE 02 — INTERACTIVE JAR ANATOMY DONUT
     ------------------------------------------------------------------------ */
  const JAR_INGREDIENTS = [
    { name: 'Sugar', pct: 55.9, color: '#D97706', origin: 'Europe (France/beet) & Brazil (cane)' },
    { name: 'Palm Oil', pct: 18.0, color: '#15803D', origin: 'Malaysia & Indonesia (~85%+), PNG, LatAm' },
    { name: 'Hazelnuts', pct: 13.0, color: '#9A3412', origin: 'Türkiye, Italy, USA & Chile' },
    { name: 'Skimmed Milk Powder', pct: 8.7, color: '#0284C7', origin: 'Europe (France, Germany, Belgium, Italy)' },
    { name: 'Fat-Reduced Cocoa', pct: 7.4, color: '#4A1D1F', origin: 'Côte d’Ivoire & Ghana (West Africa), Ecuador' },
    { name: 'Lecithin & Vanillin', pct: 0.9, color: '#E11D48', origin: 'Soy (Brazil/USA/Italy) · Vanillin (France/China)' }
  ];

  function initJarAnatomy() {
    const svg = document.getElementById('jarDonutSvg');
    const list = document.getElementById('jarIngredientList');
    const center = document.getElementById('jarDonutCenter');
    if (!svg || !list) return;

    const total = JAR_INGREDIENTS.reduce((s, x) => s + x.pct, 0);
    const r = 74;
    const circ = 2 * Math.PI * r;
    let offset = 0;

    svg.innerHTML = '';
    list.innerHTML = '';

    JAR_INGREDIENTS.forEach((item, idx) => {
      const segLen = (item.pct / total) * circ;
      const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      circle.setAttribute('cx', '100');
      circle.setAttribute('cy', '100');
      circle.setAttribute('r', String(r));
      circle.setAttribute('fill', 'none');
      circle.setAttribute('stroke', item.color);
      circle.setAttribute('stroke-width', '28');
      circle.setAttribute('stroke-dasharray', `${Math.max(1, segLen - 1.5)} ${circ}`);
      circle.setAttribute('stroke-dashoffset', String(-offset));
      circle.setAttribute('transform', 'rotate(-90 100 100)');
      circle.style.cursor = 'pointer';
      circle.style.transition = 'stroke-width 0.2s ease, opacity 0.2s ease';
      circle.dataset.idx = idx;
      svg.appendChild(circle);
      offset += segLen;

      const row = document.createElement('div');
      row.className = 'ingredient-row';
      row.innerHTML = `
        <div>
          <span class="ingredient-name">${item.name}</span>
          <span class="ingredient-origin">${item.origin}</span>
        </div>
        <span class="ingredient-pct" style="background:${item.color};">${item.pct === 0.9 ? '<1%' : item.pct.toFixed(1) + '%'}</span>
      `;
      list.appendChild(row);

      const activate = () => {
        list.querySelectorAll('.ingredient-row').forEach((rEl, i) => rEl.classList.toggle('is-active', i === idx));
        svg.querySelectorAll('circle').forEach((cEl, i) => {
          cEl.setAttribute('stroke-width', i === idx ? '35' : '27');
          cEl.style.opacity = i === idx ? '1' : '0.78';
        });
        center.innerHTML = `<strong>${item.pct === 0.9 ? '<1%' : item.pct.toFixed(1) + '%'}</strong><span>${item.name}</span>`;
      };

      row.addEventListener('click', activate);
      row.addEventListener('mouseenter', activate);
      circle.addEventListener('click', activate);
      circle.addEventListener('mouseenter', activate);
    });
  }

  /* ------------------------------------------------------------------------
     3. SLIDES 03–06 — FAOSTAT CSV CHOROPLETH MAPS & CHARTS ENGINE
     ------------------------------------------------------------------------ */
  const FAO_TO_ISO_NUMERIC = {
    '159': '156', // China -> ISO 156
    'F90': '324', // Guinea
    'F91': '328', // Guyana
    'F93': '332', // Haiti
    'F95': '340', // Honduras
    'F97': '348', // Hungary
    'F98': '191'  // Croatia
  };

  function getWorldFeatures() {
    if (!window.WORLD_ATLAS_110M || !window.topojson) return [];
    const fc = window.topojson.feature(
      window.WORLD_ATLAS_110M,
      window.WORLD_ATLAS_110M.objects.countries
    );
    // Exclude Antarctica (010) so inhabited continents fill the flat rectangular map cleanly
    return fc.features.filter((f) => String(f.id) !== '010');
  }

  const COMMODITY_CONFIG = {
    palmOil: {
      title: 'Palm Oil',
      year: '2023',
      color: '#157A3B',
      colorSoft: '#599E7D',
      ferreroColor: '#C9261C',
      ferreroSecColor: '#C27803',
      topNHighlight: 2,
      cardClass: 'concentration-card--palm',
      gotoSlide: 3,
      ferreroSummary: 'Malaysia & Indonesia',
      bins: [
        { max: 0, color: '#FAFBFD', label: '0 t' },
        { max: 500000, color: '#D9F9E6', label: '<500k' },
        { max: 2000000, color: '#9BEBC2', label: '0.5–2M' },
        { max: 10000000, color: '#34C77B', label: '2–10M' },
        { max: 30000000, color: '#15803D', label: '10–30M' },
        { max: Infinity, color: '#053B2B', label: '>30M t' }
      ]
    },
    cocoa: {
      title: 'Cocoa Beans',
      year: '2024',
      color: '#7A3E20',
      colorSoft: '#B37352',
      ferreroColor: '#C9261C',
      ferreroSecColor: '#EA580C',
      topNHighlight: 4,
      cardClass: 'concentration-card--cocoa',
      gotoSlide: 3,
      ferreroSummary: 'Côte d’Ivoire & Ghana',
      bins: [
        { max: 0, color: '#FAFBFD', label: '0 t' },
        { max: 50000, color: '#FEF1E2', label: '<50k' },
        { max: 200000, color: '#F6CCA0', label: '50–200k' },
        { max: 500000, color: '#DB8647', label: '200–500k' },
        { max: 1000000, color: '#9A3B12', label: '0.5–1M' },
        { max: Infinity, color: '#471605', label: '>1M t' }
      ]
    },
    hazelnuts: {
      title: 'Hazelnuts (in shell)',
      year: '2024',
      color: '#B87924',
      colorSoft: '#D7A85C',
      ferreroColor: '#C9261C',
      ferreroSecColor: '#EA580C',
      topNHighlight: 5,
      cardClass: 'concentration-card--hazel',
      gotoSlide: 4,
      ferreroSummary: 'Türkiye, Italy, USA & Chile',
      bins: [
        { max: 0, color: '#FAFBFD', label: '0 t' },
        { max: 10000, color: '#FEF9C3', label: '<10k' },
        { max: 50000, color: '#FDE047', label: '10–50k' },
        { max: 100000, color: '#F59E0B', label: '50–100k' },
        { max: 300000, color: '#C2590A', label: '100–300k' },
        { max: Infinity, color: '#73200B', label: '>300k t' }
      ]
    }
  };

  function getBinColor(value, bins) {
    if (!value || value <= 0) return bins[0].color;
    for (let i = 1; i < bins.length; i++) {
      if (value <= bins[i].max) return bins[i].color;
    }
    return bins[bins.length - 1].color;
  }

  function renderOverviewCards(datasets) {
    const container = document.getElementById('overviewCards');
    if (!container) return;
    container.innerHTML = '';

    ['palmOil', 'cocoa', 'hazelnuts'].forEach((key) => {
      const cfg = COMMODITY_CONFIG[key];
      const ds = datasets[key];
      const topList = ds.rows.slice(0, cfg.topNHighlight);
      const topShare = topList.reduce((acc, r) => acc + r.share, 0);
      const restShare = Math.max(0, 100 - topShare);

      const card = document.createElement('article');
      card.className = `card concentration-card ${cfg.cardClass}`;
      card.innerHTML = `
        <div>
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
            <span style="font-family:var(--font-mono); font-size:0.72rem; font-weight:700; text-transform:uppercase; color:var(--ink-muted);">
              FAOSTAT ${cfg.year} · ${ds.producerCount} producers
            </span>
            <span style="font-family:var(--font-mono); font-size:0.74rem; font-weight:700; color:${cfg.color};">
              ${fmtTonnes(ds.total)}
            </span>
          </div>
          <h3 class="card-title" style="font-size:1.3rem;">${cfg.title}</h3>
          <div class="conc-stat" style="color:${cfg.color};">${topShare.toFixed(1)}%</div>
          <p style="margin:4px 0 10px 0; font-size:0.82rem; color:var(--ink-muted);">
            produced by just the <strong>Top ${cfg.topNHighlight} countries</strong> in the world.
          </p>
          <div class="conc-bar" title="Top ${cfg.topNHighlight}: ${topShare.toFixed(1)}% vs Rest of World: ${restShare.toFixed(1)}%">
            <div class="conc-bar-seg" style="width:${topShare}%; background:${cfg.color};"></div>
            <div class="conc-bar-seg" style="width:${restShare}%; background:rgba(31,20,14,0.14);"></div>
          </div>
        </div>

        <ul class="conc-leaders">
          ${ds.rows.slice(0, 4).map((r) => `
            <li>
              <span>#${r.rank} ${r.country}</span>
              <strong>${r.share.toFixed(1)}% (${fmtTonnes(r.value)})</strong>
            </li>
          `).join('')}
        </ul>

        <button class="pill-btn is-active" style="align-self:flex-start; margin-top:4px;" data-goto-chart="${cfg.gotoSlide}">
          Open Interactive Chart →
        </button>
      `;

      card.querySelector('[data-goto-chart]').addEventListener('click', () => goToSlide(cfg.gotoSlide));
      container.appendChild(card);
    });
  }

  function initCommodityChart(key, dataset) {
    const panel = document.querySelector(`[data-chart-commodity="${key}"]`);
    const stage = document.getElementById(`chartStage-${key}`);
    const meta = document.getElementById(`meta-${key}`);
    const matchMetric = document.getElementById(`matchMetric-${key}`);
    if (!panel || !stage) return;

    const cfg = COMMODITY_CONFIG[key];
    const state = {
      view: 'map',
      region: 'all',
      highlightFerrero: true,
      search: ''
    };

    // Index CSV rows by ISO-3166 numeric code (matching Natural Earth 110m IDs)
    const byIso = new Map();
    dataset.rows.forEach((r) => {
      const iso = FAO_TO_ISO_NUMERIC[r.m49] || String(r.m49).padStart(3, '0');
      byIso.set(iso, r);
    });

    if (meta) {
      meta.textContent = `World Total: ${fmtTonnes(dataset.total)} · ${dataset.producerCount} producing nations`;
    }

    // Compute Ferrero primary sourcing combined world share directly from CSV
    const primaryShare = dataset.rows
      .filter((r) => r.ferreroTier === 'primary')
      .reduce((acc, r) => acc + r.share, 0);
    if (matchMetric) {
      matchMetric.textContent = `${primaryShare.toFixed(1)}%`;
    }

    function getFilteredRows() {
      let rows = dataset.rows.filter((r) => r.value > 0);
      if (state.region !== 'all') {
        rows = rows.filter((r) => r.region === state.region);
      }
      if (state.search.trim() !== '') {
        const q = state.search.toLowerCase();
        rows = rows.filter(
          (r) => r.country.toLowerCase().includes(q) || r.region.toLowerCase().includes(q)
        );
      }
      return rows;
    }

    function getBarColor(row) {
      if (!state.highlightFerrero) return cfg.color;
      if (row.ferreroTier === 'primary') return cfg.ferreroColor;
      if (row.ferreroTier === 'secondary') return cfg.ferreroSecColor;
      return 'rgba(95, 77, 66, 0.34)';
    }

    function render() {
      const rows = getFilteredRows();

      if (state.view === 'map') {
        const features = getWorldFeatures();
        const svgNS = 'http://www.w3.org/2000/svg';
        const mapW = 840;
        const mapH = 370;

        // Flat rectangular equirectangular projection (no curved globe edges)
        const projection = window.d3
          .geoEquirectangular()
          .scale(133)
          .translate([mapW / 2, mapH / 2 + 24]);
        const pathGen = window.d3.geoPath(projection);

        const wrap = document.createElement('div');
        wrap.className = 'choropleth-wrap';

        const frame = document.createElement('div');
        frame.className = 'choropleth-frame';

        const svg = document.createElementNS(svgNS, 'svg');
        svg.setAttribute('viewBox', `0 0 ${mapW} ${mapH}`);
        svg.setAttribute('class', 'choropleth-svg');
        svg.setAttribute('aria-label', `${cfg.title} global production world map (${cfg.year} FAOSTAT)`);

        // Subtle flat graticule lines
        const gratPath = document.createElementNS(svgNS, 'path');
        gratPath.setAttribute('d', pathGen(window.d3.geoGraticule10()));
        gratPath.setAttribute('fill', 'none');
        gratPath.setAttribute('stroke', 'rgba(29, 29, 31, 0.06)');
        gratPath.setAttribute('stroke-width', '0.6');
        svg.appendChild(gratPath);

        // Draw countries in three passes so orange (secondary) & red (primary) borders sit cleanly on top
        const baseGroup = document.createElementNS(svgNS, 'g');
        const ferreroSecGroup = document.createElementNS(svgNS, 'g');
        const ferreroTopGroup = document.createElementNS(svgNS, 'g');

        features.forEach((feat) => {
          const id = String(feat.id).padStart(3, '0');
          const dStr = pathGen(feat);
          if (!dStr) return;

          const row = byIso.get(id);
          const val = row ? row.value : 0;
          const isMatchRegion = state.region === 'all' || (row && row.region === state.region);
          const isFerreroCore = state.highlightFerrero && row && row.ferreroTier === 'primary';
          const isFerreroSec = state.highlightFerrero && row && row.ferreroTier === 'secondary';

          const path = document.createElementNS(svgNS, 'path');
          path.setAttribute('d', dStr);
          path.setAttribute('fill', getBinColor(val, cfg.bins));
          let cls = 'choropleth-country';
          if (isFerreroCore) cls += ' is-ferrero-core';
          else if (isFerreroSec) cls += ' is-ferrero-sec';
          if (state.region !== 'all' && !isMatchRegion) cls += ' is-dim';
          path.setAttribute('class', cls);

          const countryName = row ? row.country : (feat.properties && feat.properties.name) || 'Territory';

          path.addEventListener('mouseenter', (e) => {
            if (row && row.value > 0) {
              const tierTxt =
                row.ferreroTier === 'primary'
                  ? '<div style="color:#DC2626; font-weight:700; margin-top:4px;">Primary Ferrero sourcing country</div>'
                  : row.ferreroTier === 'secondary'
                  ? '<div style="color:#EA580C; font-weight:700; margin-top:4px;">Secondary Ferrero sourcing origin</div>'
                  : '';
              showTooltip(
                e,
                `<strong>#${row.rank} ${row.country}</strong>
                 Production (${cfg.year}): <b>${fmtFullTonnes(row.value)}</b><br/>
                 Global share: <b>${row.share.toFixed(2)}%</b><br/>
                 FAOSTAT: ${row.status}
                 ${tierTxt}`
              );
            } else {
              showTooltip(
                e,
                `<strong>${countryName}</strong>
                 Production (${cfg.year}): <b>0 t</b><br/>
                 Not reported as a producer in FAOSTAT`
              );
            }
          });
          path.addEventListener('mousemove', moveTooltip);
          path.addEventListener('mouseleave', hideTooltip);

          if (isFerreroCore) ferreroTopGroup.appendChild(path);
          else if (isFerreroSec) ferreroSecGroup.appendChild(path);
          else baseGroup.appendChild(path);
        });

        svg.appendChild(baseGroup);
        svg.appendChild(ferreroSecGroup);
        svg.appendChild(ferreroTopGroup);
        frame.appendChild(svg);

        // Stepped color scale legend + Primary (Red) & Secondary (Orange) Ferrero borders
        const legend = document.createElement('div');
        legend.className = 'choropleth-legend';
        legend.innerHTML = `
          <div class="legend-scale">
            <span class="legend-title">Production (${cfg.year}, tonnes):</span>
            ${cfg.bins
              .map(
                (b) =>
                  `<span class="legend-stop"><span class="legend-swatch" style="background:${b.color};"></span>${b.label}</span>`
              )
              .join('')}
          </div>
          ${
            state.highlightFerrero
              ? `<div class="legend-ferrero-group">
                   <span class="legend-ferrero-note"><span class="legend-ferrero-box"></span>Primary Ferrero</span>
                   <span class="legend-ferrero-note legend-ferrero-note--sec"><span class="legend-ferrero-box legend-ferrero-box--sec"></span>Secondary Ferrero</span>
                 </div>`
              : ''
          }
        `;

        wrap.appendChild(frame);
        wrap.appendChild(legend);
        stage.innerHTML = '';
        stage.appendChild(wrap);
      } else if (state.view === 'bar') {
        const top = rows.slice(0, 10);
        const maxVal = top.length > 0 ? top[0].value : 1;

        if (top.length === 0) {
          stage.innerHTML = '<p style="text-align:center; color:var(--ink-muted);">No producing countries in this region filter.</p>';
          return;
        }

        const list = document.createElement('div');
        list.className = 'bar-list';

        top.forEach((r) => {
          const widthPct = Math.max(1.5, (r.value / maxVal) * 100);
          const color = getBarColor(r);
          const badge =
            state.highlightFerrero && r.ferreroTier === 'primary'
              ? '<span class="ferrero-tag">FERRERO</span>'
              : state.highlightFerrero && r.ferreroTier === 'secondary'
              ? '<span class="ferrero-tag ferrero-tag--sec">ALT</span>'
              : '';

          const rowEl = document.createElement('div');
          rowEl.className = 'bar-row';
          rowEl.innerHTML = `
            <span class="bar-rank">#${r.rank}</span>
            <span class="bar-country" title="${r.country}"><span class="bar-country-name">${r.country}</span> ${badge}</span>
            <div class="bar-track">
              <div class="bar-fill" style="width:${widthPct}%; background:${color};"></div>
            </div>
            <span class="bar-val">${r.share.toFixed(1)}%</span>
          `;

          rowEl.addEventListener('mouseenter', (e) => {
            const tierTxt =
              r.ferreroTier === 'primary'
                ? '<div style="color:#DC2626; font-weight:700; margin-top:4px;">Primary Ferrero sourcing country</div>'
                : r.ferreroTier === 'secondary'
                ? '<div style="color:#EA580C; font-weight:700; margin-top:4px;">Secondary Ferrero sourcing origin</div>'
                : '';
            showTooltip(
              e,
              `<strong>#${r.rank} ${r.country} (${r.region})</strong>
               Production: <b>${fmtFullTonnes(r.value)}</b><br/>
               Global share: <b>${r.share.toFixed(2)}%</b><br/>
               FAOSTAT status: ${r.status}
               ${tierTxt}`
            );
          });
          rowEl.addEventListener('mousemove', moveTooltip);
          rowEl.addEventListener('mouseleave', hideTooltip);
          list.appendChild(rowEl);
        });

        stage.innerHTML = '';
        stage.appendChild(list);
      } else if (state.view === 'donut') {
        const filteredTotal = rows.reduce((s, r) => s + r.value, 0) || 1;
        const top6 = rows.slice(0, 6);
        const restVal = rows.slice(6).reduce((s, r) => s + r.value, 0);
        const slices = top6.map((r, i) => ({
          label: r.country,
          value: r.value,
          share: (r.value / filteredTotal) * 100,
          ferreroTier: r.ferreroTier,
          color:
            state.highlightFerrero && r.ferreroTier === 'primary'
              ? ['#C62828', '#E04848', '#A61C1C', '#D84315'][i % 4]
              : ['#1B6B46', '#C88A32', '#6E351A', '#2F6F8F', '#8B5A2B', '#5C6F68'][i % 6]
        }));
        if (restVal > 0) {
          slices.push({
            label: `Other (${Math.max(0, rows.length - 6)} countries)`,
            value: restVal,
            share: (restVal / filteredTotal) * 100,
            ferreroTier: 'none',
            color: '#C9BFB3'
          });
        }

        const r = 76;
        const circ = 2 * Math.PI * r;
        let offset = 0;

        const wrap = document.createElement('div');
        wrap.className = 'donut-view';

        const svgNS = 'http://www.w3.org/2000/svg';
        const svgBox = document.createElement('div');
        svgBox.style.position = 'relative';
        svgBox.style.width = '220px';
        svgBox.style.height = '220px';
        svgBox.style.margin = '0 auto';

        const svg = document.createElementNS(svgNS, 'svg');
        svg.setAttribute('viewBox', '0 0 200 200');
        svg.setAttribute('width', '220');
        svg.setAttribute('height', '220');

        slices.forEach((s) => {
          const len = (s.share / 100) * circ;
          const c = document.createElementNS(svgNS, 'circle');
          c.setAttribute('cx', '100');
          c.setAttribute('cy', '100');
          c.setAttribute('r', String(r));
          c.setAttribute('fill', 'none');
          c.setAttribute('stroke', s.color);
          c.setAttribute('stroke-width', '30');
          c.setAttribute('stroke-dasharray', `${Math.max(1, len - 1.2)} ${circ}`);
          c.setAttribute('stroke-dashoffset', String(-offset));
          c.setAttribute('transform', 'rotate(-90 100 100)');
          c.style.cursor = 'pointer';

          c.addEventListener('mouseenter', (e) => {
            showTooltip(
              e,
              `<strong>${s.label}</strong>
               Production: <b>${fmtFullTonnes(s.value)}</b><br/>
               Share of selection: <b>${s.share.toFixed(1)}%</b>`
            );
          });
          c.addEventListener('mousemove', moveTooltip);
          c.addEventListener('mouseleave', hideTooltip);

          svg.appendChild(c);
          offset += len;
        });

        const centerLabel = document.createElement('div');
        centerLabel.className = 'jar-donut-center';
        centerLabel.innerHTML = `<strong>${fmtTonnes(filteredTotal)}</strong><span>${state.region === 'all' ? 'Global Total' : state.region}</span>`;

        svgBox.appendChild(svg);
        svgBox.appendChild(centerLabel);

        const legend = document.createElement('div');
        legend.className = 'donut-legend';
        slices.forEach((s) => {
          const item = document.createElement('div');
          item.className = 'donut-legend-item';
          item.innerHTML = `
            <span class="swatch" style="background:${s.color};"></span>
            <div style="min-width:0;">
              <div style="font-weight:700; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${s.label}</div>
              <div style="font-family:var(--font-mono); font-size:0.72rem; color:var(--ink-muted);">${s.share.toFixed(1)}% · ${fmtTonnes(s.value)}</div>
            </div>
          `;
          legend.appendChild(item);
        });

        wrap.appendChild(svgBox);
        wrap.appendChild(legend);
        stage.innerHTML = '';
        stage.appendChild(wrap);
      } else if (state.view === 'table') {
        const wrap = document.createElement('div');
        wrap.className = 'csv-table-wrap';

        const input = document.createElement('input');
        input.type = 'search';
        input.className = 'csv-search';
        input.placeholder = `Search any country in ${cfg.title} CSV (${rows.length} shown)...`;
        input.value = state.search;
        input.addEventListener('input', (e) => {
          state.search = e.target.value;
          updateTableBody();
        });

        const scroll = document.createElement('div');
        scroll.className = 'csv-scroll';
        scroll.innerHTML = `
          <table class="csv-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Country</th>
                <th>Region</th>
                <th style="text-align:right;">Tonnes</th>
                <th style="text-align:right;">Share</th>
                <th>Ferrero</th>
              </tr>
            </thead>
            <tbody></tbody>
          </table>
        `;

        const tbody = scroll.querySelector('tbody');
        function updateTableBody() {
          const currentRows = getFilteredRows();
          tbody.innerHTML = currentRows
            .map(
              (r) => `
              <tr>
                <td style="font-family:var(--font-mono);">${r.rank}</td>
                <td style="font-weight:600;">${r.country}</td>
                <td style="color:var(--ink-muted);">${r.region}</td>
                <td style="text-align:right; font-family:var(--font-mono);">${Math.round(r.value).toLocaleString('en-US')}</td>
                <td style="text-align:right; font-family:var(--font-mono); font-weight:700;">${r.share.toFixed(2)}%</td>
                <td>${
                  r.ferreroTier === 'primary'
                    ? '<span class="ferrero-tag">CORE</span>'
                    : r.ferreroTier === 'secondary'
                    ? '<span class="ferrero-tag ferrero-tag--sec">ALT</span>'
                    : '—'
                }</td>
              </tr>`
            )
            .join('');
        }

        updateTableBody();
        wrap.appendChild(input);
        wrap.appendChild(scroll);
        stage.innerHTML = '';
        stage.appendChild(wrap);
      }
    }

    // Bind toolbar controls
    panel.querySelectorAll('[data-view]').forEach((btn) => {
      btn.addEventListener('click', () => {
        panel.querySelectorAll('[data-view]').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        state.view = btn.dataset.view;
        render();
      });
    });

    const select = panel.querySelector('.region-select');
    if (select) {
      select.addEventListener('change', (e) => {
        state.region = e.target.value;
        render();
      });
    }

    const ferreroToggle = panel.querySelector('[data-toggle-ferrero]');
    if (ferreroToggle) {
      ferreroToggle.addEventListener('click', () => {
        state.highlightFerrero = !state.highlightFerrero;
        ferreroToggle.classList.toggle('is-on', state.highlightFerrero);
        render();
      });
    }

    render();
  }

  /* ------------------------------------------------------------------------
     4. SLIDE 08 — INTERACTIVE WORLD MAP OF FLOWS & HUBS (Realistic Flat D3-Geo)
     ------------------------------------------------------------------------ */
  let flowProjection = null;
  function project(lon, lat) {
    if (flowProjection) return flowProjection([lon, lat]);
    const x = ((lon + 180) / 360) * 1000;
    const y = ((82 - lat) / 142) * 470;
    return [x, y];
  }

  // Simplified accurate Natural-Earth-style continent polygons [lon, lat]
  const WORLD_POLYGONS = [
    // North America
    [[-168,66],[-162,70],[-140,70],[-125,70],[-110,68],[-95,68],[-82,64],[-78,52],[-64,58],[-55,52],[-60,46],[-67,44],[-70,41],[-75,35],[-81,25],[-83,29],[-90,29],[-97,26],[-96,19],[-87,21],[-83,10],[-78,8],[-84,9],[-92,15],[-105,20],[-110,24],[-117,32],[-124,40],[-124,48],[-135,57],[-152,60],[-165,61]],
    // Greenland
    [[-52,60],[-42,60],[-20,70],[-18,81],[-42,83],[-60,76],[-54,67]],
    // South America
    [[-78,9],[-72,11],[-62,10],[-50,2],[-35,-6],[-38,-14],[-42,-23],[-50,-29],[-58,-38],[-66,-44],[-68,-54],[-74,-52],[-73,-40],[-71,-30],[-71,-18],[-81,-5],[-79,2]],
    // Europe (Mainland)
    [[-9,37],[-9,43],[-2,43],[-5,48],[2,51],[8,54],[12,56],[10,58],[5,61],[14,68],[28,71],[32,69],[40,66],[42,58],[38,47],[29,41],[24,38],[19,40],[16,38],[12,42],[9,44],[4,43],[-1,38],[-5,36]],
    // UK & Ireland
    [[-6,50],[1,51],[2,53],[-2,58],[-6,57],[-5,53]],
    [[-10,51.5],[-6,52],[-6,55],[-10,54.5]],
    // Africa
    [[-17,15],[-13,28],[-6,36],[10,37],[11,33],[25,31],[33,31],[39,21],[43,12],[51,11],[41,-2],[40,-14],[35,-25],[28,-33],[18,-34],[14,-22],[12,-6],[9,4],[2,6],[-8,5],[-15,11]],
    // Madagascar
    [[44,-25],[47,-25],[50,-13],[48,-13],[44,-20]],
    // Asia & Middle East
    [[27,41],[36,41],[42,42],[48,40],[54,40],[62,55],[75,72],[105,76],[140,72],[170,66],[162,55],[142,53],[135,44],[129,35],[122,31],[120,23],[109,20],[108,12],[103,1],[100,6],[98,16],[90,22],[80,14],[77,8],[72,20],[67,25],[57,26],[50,29],[59,22],[52,16],[44,13],[36,28],[35,36]],
    // Sumatra & Java
    [[95,5],[99,3],[105,-6],[102,-5],[97,1]],
    [[106,-6],[114,-8],[114,-7],[106,-5.5]],
    // Borneo
    [[109,2],[117,6],[119,1],[116,-4],[110,-3]],
    // Papua New Guinea
    [[131,-2],[141,-3],[150,-10],[146,-10],[135,-5]],
    // Japan
    [[130,31],[136,34],[141,38],[145,44],[140,42],[136,37],[131,34]],
    // Australia
    [[114,-22],[122,-17],[130,-12],[136,-12],[142,-11],[146,-18],[153,-28],[150,-37],[141,-38],[135,-34],[122,-34],[115,-34],[113,-26]],
    // New Zealand
    [[167,-46],[172,-43],[178,-37],[174,-35],[170,-42]]
  ];

  const MAP_HUBS = [
    {
      id: 'malaysia',
      name: 'Malaysia & Indonesia',
      role: 'Raw Material Pole · Palm Oil',
      layer: 'raw',
      lon: 103.5,
      lat: 2.2,
      color: '#34A46F',
      metric: '84.2% of World Palm Oil (FAOSTAT 2023)',
      desc: 'Core palm oil sourcing zone (~85%+ of Ferrero’s supply). Exported through the Strait of Malacca toward European & global refineries.'
    },
    {
      id: 'ivorycoast',
      name: 'Côte d’Ivoire & Ghana',
      role: 'Raw Material Pole · Cocoa Beans',
      layer: 'raw',
      lon: -4.2,
      lat: 6.2,
      color: '#34A46F',
      metric: '49.3% of World Cocoa Beans (FAOSTAT 2024)',
      desc: 'Heart of the West African cocoa belt. Shipped from ports like Abidjan and Tema directly to European transformation plants.'
    },
    {
      id: 'turkiye',
      name: 'Black Sea Coast, Türkiye',
      role: 'Raw Material Pole · Hazelnuts',
      layer: 'raw',
      lon: 37.8,
      lat: 41.0,
      color: '#34A46F',
      metric: '60.2% of World Hazelnuts (717,000 t)',
      desc: 'The world’s undisputed hazelnut leader and Ferrero’s #1 supplier, linked to Italy and France via Mediterranean maritime & overland routes.'
    },
    {
      id: 'chile',
      name: 'Central Chile',
      role: 'Raw Material Pole · Counter-Season Hazelnuts',
      layer: 'raw',
      lon: -71.5,
      lat: -35.5,
      color: '#34A46F',
      metric: '6.2% of World Hazelnuts (#5 globally)',
      desc: 'Southern Hemisphere production allows Ferrero to harvest fresh hazelnuts while the Northern Hemisphere is in winter.'
    },
    {
      id: 'usa',
      name: 'Oregon, United States',
      role: 'Raw Material Pole · Hazelnuts',
      layer: 'raw',
      lon: -122.8,
      lat: 44.5,
      color: '#34A46F',
      metric: '7.4% of World Hazelnuts (#3 globally)',
      desc: 'North American hazelnut sourcing hub supplying regional plants and diversifying Ferrero’s climate risk.'
    },
    {
      id: 'brazil-raw',
      name: 'Brazil (Sugar & Cocoa)',
      role: 'Raw Material & Factory Pole',
      layer: 'factory',
      lon: -46.5,
      lat: -21.8,
      color: '#E5A94C',
      metric: 'Poços de Caldas Factory · South America Hub',
      desc: 'Major cane sugar & cocoa producer, also hosting a Ferrero factory serving South American markets.'
    },
    {
      id: 'villers',
      name: 'Villers-Écalles, France',
      role: 'Transformation Pole · #1 Global Plant',
      layer: 'factory',
      lon: 0.9,
      lat: 49.5,
      color: '#E5A94C',
      metric: '~25% of Global Nutella (~600,000 jars/day)',
      desc: 'World’s largest Nutella plant. Strategically placed near Le Havre port, French dairy/sugar farms, and Europe’s biggest consumer market.'
    },
    {
      id: 'stadtallendorf',
      name: 'Stadtallendorf, Germany',
      role: 'Transformation Pole · Central Europe',
      layer: 'factory',
      lon: 9.0,
      lat: 50.8,
      color: '#E5A94C',
      metric: 'Major European Processing Hub',
      desc: 'Linked to Rotterdam/Hamburg ports; supplies Central and Northern Europe.'
    },
    {
      id: 'canada',
      name: 'Brantford, Canada',
      role: 'Transformation Pole · North America',
      layer: 'factory',
      lon: -80.2,
      lat: 43.1,
      color: '#E5A94C',
      metric: 'North American Manufacturing Hub',
      desc: 'Assembles imported raw inputs close to US & Canadian consumers to avoid shipping heavy glass jars across the Atlantic.'
    },
    {
      id: 'australia',
      name: 'Lithgow, Australia',
      role: 'Transformation Pole · Asia-Pacific',
      layer: 'factory',
      lon: 150.1,
      lat: -33.5,
      color: '#E5A94C',
      metric: 'Oceania & Pacific Regional Plant',
      desc: 'Serves Australia and New Zealand using regional milk/sugar combined with Southeast Asian palm oil and imported hazelnuts.'
    },
    {
      id: 'alba',
      name: 'Alba, Italy & Luxembourg',
      role: 'HQ & R&D · Decision Core',
      layer: 'power',
      lon: 8.0,
      lat: 44.7,
      color: '#DC2626',
      metric: 'Global Command Center · 160+ Markets',
      desc: 'Birthplace of Nutella (1964) and R&D core in Alba; Ferrero International S.A. financial holding in Luxembourg. Controls strategy, branding, and profits.'
    },
    {
      id: 'market-eu',
      name: 'Western Europe Market',
      role: 'Commercialization · #1 Consumer Region',
      layer: 'market',
      lon: 4.5,
      lat: 47.4,
      color: '#2563EB',
      metric: 'France, Germany & Italy = Core Retail Sales',
      desc: 'Europe accounts for the majority of global Nutella consumption, supplied directly from nearby factories like Villers-Écalles, Alba, and Stadtallendorf.'
    },
    {
      id: 'market-na',
      name: 'North America Market',
      role: 'Commercialization · Major Growth Hub',
      layer: 'market',
      lon: -74.0,
      lat: 40.7,
      color: '#2563EB',
      metric: 'US & Canada Mass Retail Distribution',
      desc: 'Major high-purchasing-power retail market served regionally by the Brantford plant in Ontario to minimize long-distance glass jar transport.'
    },
    {
      id: 'market-apac',
      name: 'Asia-Pacific Market',
      role: 'Commercialization · Expanding Market',
      layer: 'market',
      lon: 139.7,
      lat: 35.7,
      color: '#2563EB',
      metric: 'Growing Urban Consumer Demand',
      desc: 'Fast-growing distribution network across East Asia and Oceania, connecting global retail chains with regional plants and maritime hubs.'
    }
  ];

  // Ferrero sourcing countries colored directly on Slide 7 map (matching Slides 3–5)
  const FLOW_MAP_SOURCING = {
    // Palm Oil (Green — Primary / Secondary)
    '360': { commodity: 'Palm Oil', tier: 'primary', fill: '#15803D', hubId: 'malaysia', name: 'Indonesia' },
    '458': { commodity: 'Palm Oil', tier: 'primary', fill: '#15803D', hubId: 'malaysia', name: 'Malaysia' },
    '598': { commodity: 'Palm Oil', tier: 'secondary', fill: '#86EFAC', hubId: 'malaysia', name: 'Papua New Guinea' },
    '170': { commodity: 'Palm Oil', tier: 'secondary', fill: '#86EFAC', hubId: 'malaysia', name: 'Colombia' },
    '320': { commodity: 'Palm Oil', tier: 'secondary', fill: '#86EFAC', hubId: 'malaysia', name: 'Guatemala' },
    '340': { commodity: 'Palm Oil', tier: 'secondary', fill: '#86EFAC', hubId: 'malaysia', name: 'Honduras' },
    // Cocoa Beans (Brown — Primary / Secondary)
    '384': { commodity: 'Cocoa Beans', tier: 'primary', fill: '#7A3E20', hubId: 'ivorycoast', name: "Côte d'Ivoire" },
    '288': { commodity: 'Cocoa Beans', tier: 'primary', fill: '#7A3E20', hubId: 'ivorycoast', name: 'Ghana' },
    '218': { commodity: 'Cocoa Beans', tier: 'secondary', fill: '#DDA16F', hubId: 'ivorycoast', name: 'Ecuador' },
    '566': { commodity: 'Cocoa Beans', tier: 'secondary', fill: '#DDA16F', hubId: 'ivorycoast', name: 'Nigeria' },
    '120': { commodity: 'Cocoa Beans', tier: 'secondary', fill: '#DDA16F', hubId: 'ivorycoast', name: 'Cameroon' },
    '076': { commodity: 'Cocoa & Palm Oil', tier: 'secondary', fill: '#DDA16F', hubId: 'brazil-raw', name: 'Brazil' },
    // Hazelnuts (Gold/Amber — Primary / Secondary)
    '792': { commodity: 'Hazelnuts', tier: 'primary', fill: '#D97706', hubId: 'turkiye', name: 'Türkiye' },
    '380': { commodity: 'Hazelnuts', tier: 'primary', fill: '#D97706', hubId: 'alba', name: 'Italy' },
    '840': { commodity: 'Hazelnuts', tier: 'primary', fill: '#D97706', hubId: 'usa', name: 'United States' },
    '152': { commodity: 'Hazelnuts', tier: 'primary', fill: '#D97706', hubId: 'chile', name: 'Chile' },
    '268': { commodity: 'Hazelnuts', tier: 'secondary', fill: '#FDE047', hubId: 'turkiye', name: 'Georgia' },
    '031': { commodity: 'Hazelnuts', tier: 'secondary', fill: '#FDE047', hubId: 'turkiye', name: 'Azerbaijan' },
    '250': { commodity: 'Hazelnuts', tier: 'secondary', fill: '#FDE047', hubId: 'villers', name: 'France' }
  };

  // Multi-waypoint real maritime shipping corridors (staying over oceans & chokepoints!)
  const MAP_FLOWS = [
    {
      layer: 'raw',
      color: '#15803D',
      label: 'Palm Oil: Malaysia/Indonesia → Malacca → Suez → Gibraltar → Le Havre',
      waypoints: [
        [103.5, 1.3], [96.0, 6.0], [80.0, 4.5], [58.0, 12.0],
        [43.4, 12.6], [38.0, 20.5], [32.6, 30.2], [20.0, 35.2],
        [6.0, 37.5], [-5.6, 36.0], [-10.5, 42.5], [-5.2, 48.8], [0.9, 49.5]
      ]
    },
    {
      layer: 'raw',
      color: '#15803D',
      label: 'Palm Oil: Malaysia/Indonesia → Timor Sea → Coral Sea → Sydney/Lithgow',
      waypoints: [
        [103.5, 1.3], [115.0, -8.5], [131.0, -9.5], [144.5, -10.5],
        [154.5, -23.0], [150.8, -33.6]
      ]
    },
    {
      layer: 'raw',
      color: '#7A3E20',
      label: 'Cocoa: Abidjan → West African Atlantic → English Channel → Le Havre',
      waypoints: [
        [-4.0, 5.2], [-15.5, 7.5], [-19.2, 16.5], [-15.5, 29.0],
        [-11.2, 40.5], [-5.8, 48.5], [0.9, 49.5]
      ]
    },
    {
      layer: 'raw',
      color: '#7A3E20',
      label: 'Cocoa: Abidjan → Mid-Atlantic → US East Coast → Brantford',
      waypoints: [
        [-4.0, 5.2], [-20.0, 8.5], [-46.0, 21.5], [-68.0, 35.5],
        [-74.0, 40.7], [-80.2, 43.1]
      ]
    },
    {
      layer: 'raw',
      color: '#D97706',
      label: 'Hazelnuts: Black Sea → Bosphorus → Mediterranean → Genoa/Alba',
      waypoints: [
        [37.8, 41.3], [29.0, 41.1], [24.8, 37.8], [16.5, 37.2],
        [10.2, 42.4], [8.2, 44.6]
      ]
    },
    {
      layer: 'raw',
      color: '#D97706',
      label: 'Hazelnuts: Alba / Northern Italy → European Rail Corridor → Villers-Écalles',
      waypoints: [
        [8.0, 44.7], [4.5, 47.4], [0.9, 49.5]
      ]
    },
    {
      layer: 'raw',
      color: '#D97706',
      label: 'Counter-Season Hazelnuts: Valparaíso → Panama Canal → Gibraltar → Genoa/Alba',
      waypoints: [
        [-71.6, -33.0], [-78.5, -16.0], [-82.0, -1.0], [-79.8, 9.1],
        [-67.0, 17.5], [-40.0, 29.5], [-5.6, 36.0], [5.5, 40.5], [8.0, 44.7]
      ]
    },
    {
      layer: 'raw',
      color: '#D97706',
      label: 'US Hazelnuts: Oregon → North American Corridor → Brantford',
      waypoints: [
        [-122.8, 44.5], [-102.0, 45.2], [-80.2, 43.1]
      ]
    },
    {
      layer: 'power',
      color: '#DC2626',
      label: 'HQ & Trade Corridor: Europe → North Atlantic → North America',
      waypoints: [
        [8.0, 44.7], [-5.6, 36.0], [-24.0, 39.5], [-48.0, 41.0],
        [-71.0, 41.0], [-80.2, 43.1]
      ]
    },
    {
      layer: 'power',
      color: '#DC2626',
      label: 'HQ & Trade Corridor: Europe → Gibraltar → South Atlantic → Brazil (Santos)',
      waypoints: [
        [8.0, 44.7], [-5.6, 36.0], [-18.5, 21.0], [-28.5, 2.0],
        [-38.5, -16.0], [-46.5, -22.5]
      ]
    },
    {
      layer: 'market',
      color: '#2563EB',
      label: 'North America Distribution: Brantford → US East Coast Market',
      waypoints: [
        [-80.2, 43.1], [-74.0, 40.7]
      ]
    },
    {
      layer: 'market',
      color: '#2563EB',
      label: 'European Distribution: Villers-Écalles → Western Europe Market',
      waypoints: [
        [0.9, 49.5], [4.5, 47.4]
      ]
    },
    {
      layer: 'market',
      color: '#2563EB',
      label: 'Asia-Pacific Maritime Route: Sydney/Lithgow → Western Pacific → Tokyo',
      waypoints: [
        [150.8, -33.6], [156.5, -18.0], [151.5, 4.0], [144.0, 22.0], [139.7, 35.7]
      ]
    }
  ];

  const MARITIME_CHOKEPOINTS = [
    { name: 'Panama Canal', lon: -79.8, lat: 9.1, dx: -8, dy: 14, anchor: 'end' },
    { name: 'Gibraltar', lon: -5.6, lat: 36.0, dx: -10, dy: 12, anchor: 'end' },
    { name: 'Suez Canal', lon: 32.6, lat: 30.2, dx: 9, dy: -6, anchor: 'start' },
    { name: 'Malacca Strait', lon: 100.5, lat: 3.5, dx: -10, dy: -8, anchor: 'end' }
  ];

  // Smooth Catmull-Rom spline converted to SVG cubic Bezier commands
  function pointsToSmoothPath(pts) {
    if (pts.length < 2) return '';
    if (pts.length === 2) {
      return `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)} L ${pts[1][0].toFixed(1)} ${pts[1][1].toFixed(1)}`;
    }
    let d = `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[Math.max(0, i - 1)];
      const p1 = pts[i];
      const p2 = pts[i + 1];
      const p3 = pts[Math.min(pts.length - 1, i + 2)];
      const cp1x = p1[0] + (p2[0] - p0[0]) / 6;
      const cp1y = p1[1] + (p2[1] - p0[1]) / 6;
      const cp2x = p2[0] - (p3[0] - p1[0]) / 6;
      const cp2y = p2[1] - (p3[1] - p1[1]) / 6;
      d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
    }
    return d;
  }

  function initWorldFlowMap() {
    const svg = document.getElementById('worldFlowMap');
    const quickList = document.getElementById('mapQuickList');
    const filters = document.getElementById('mapFilters');
    if (!svg) return;

    const svgNS = 'http://www.w3.org/2000/svg';
    svg.innerHTML = '';

    // Realistic flat rectangular equirectangular projection zoomed onto active hubs
    // (crops Alaska, Pacific islands east of Australia, and excess southern ocean)
    if (window.d3 && window.WORLD_ATLAS_110M && window.topojson) {
      flowProjection = window.d3
        .geoEquirectangular()
        .scale(188)
        .center([11, 17])
        .translate([500, 198]);
    }

    // Subtle ocean graticule
    const gratGroup = document.createElementNS(svgNS, 'g');
    [-30, 0, 30, 60].forEach((lat) => {
      const [, y] = project(0, lat);
      const line = document.createElementNS(svgNS, 'line');
      line.setAttribute('x1', '0');
      line.setAttribute('x2', '1000');
      line.setAttribute('y1', y);
      line.setAttribute('y2', y);
      line.setAttribute('class', 'map-graticule');
      if (lat === 0) {
        line.setAttribute('stroke', 'rgba(194, 120, 3, 0.35)');
        line.setAttribute('stroke-dasharray', '4 4');
      }
      gratGroup.appendChild(line);
    });
    svg.appendChild(gratGroup);

    // Equator label
    const [, eqY] = project(0, 0);
    const eqTxt = document.createElementNS(svgNS, 'text');
    eqTxt.setAttribute('x', '12');
    eqTxt.setAttribute('y', String(eqY - 5));
    eqTxt.setAttribute('fill', 'rgba(138, 84, 16, 0.78)');
    eqTxt.setAttribute('font-family', 'JetBrains Mono, monospace');
    eqTxt.setAttribute('font-size', '9');
    eqTxt.setAttribute('font-weight', '600');
    eqTxt.textContent = 'EQUATOR (TROPICAL EXTRACTION BELT)';
    svg.appendChild(eqTxt);

    // Realistic Natural Earth country borders — colored for Ferrero sourcing zones
    const landGroup = document.createElementNS(svgNS, 'g');
    const secSourcingGroup = document.createElementNS(svgNS, 'g');
    const priSourcingGroup = document.createElementNS(svgNS, 'g');
    if (flowProjection) {
      const pathGen = window.d3.geoPath(flowProjection);
      getWorldFeatures().forEach((feat) => {
        const dStr = pathGen(feat);
        if (!dStr) return;
        const id = String(feat.id).padStart(3, '0');
        const src = FLOW_MAP_SOURCING[id];
        const el = document.createElementNS(svgNS, 'path');
        el.setAttribute('d', dStr);

        if (src) {
          el.style.setProperty('--sourcing-fill', src.fill);
          el.style.fill = src.fill;
          el.setAttribute('class', `map-land map-land--sourcing map-land--${src.tier}`);
          el.dataset.sourcing = 'true';
          el.addEventListener('click', () => selectHub(src.hubId));
          el.addEventListener('mouseenter', (e) => {
            const tierLabel = src.tier === 'primary'
              ? '<div style="color:#DC2626; font-weight:700; margin-top:3px;">Primary Ferrero sourcing</div>'
              : '<div style="color:#EA580C; font-weight:700; margin-top:3px;">Secondary Ferrero sourcing</div>';
            showTooltip(e, `<strong>${src.name}</strong>Raw Material: <b>${src.commodity}</b>${tierLabel}`);
          });
          el.addEventListener('mousemove', moveTooltip);
          el.addEventListener('mouseleave', hideTooltip);
          if (src.tier === 'primary') priSourcingGroup.appendChild(el);
          else secSourcingGroup.appendChild(el);
        } else {
          el.setAttribute('class', 'map-land');
          landGroup.appendChild(el);
        }
      });
    } else {
      WORLD_POLYGONS.forEach((poly) => {
        const pts = poly.map(([lon, lat]) => project(lon, lat).map((v) => v.toFixed(1)).join(',')).join(' ');
        const el = document.createElementNS(svgNS, 'polygon');
        el.setAttribute('points', pts);
        el.setAttribute('class', 'map-land');
        landGroup.appendChild(el);
      });
    }
    svg.appendChild(landGroup);
    svg.appendChild(secSourcingGroup);
    svg.appendChild(priSourcingGroup);

    // Flow routes along real maritime shipping corridors
    const hubById = Object.fromEntries(MAP_HUBS.map((h) => [h.id, h]));
    const flowGroup = document.createElementNS(svgNS, 'g');
    MAP_FLOWS.forEach((f) => {
      if (!f.waypoints || f.waypoints.length < 2) return;
      const projectedPts = f.waypoints.map(([lon, lat]) => project(lon, lat));
      const d = pointsToSmoothPath(projectedPts);

      const path = document.createElementNS(svgNS, 'path');
      path.setAttribute('d', d);
      path.setAttribute('class', 'map-arc');
      path.setAttribute('stroke', f.color);
      path.setAttribute('stroke-width', f.layer === 'power' ? '1.8' : '2.2');
      path.dataset.layer = f.layer;
      flowGroup.appendChild(path);
    });
    svg.appendChild(flowGroup);

    // Subtle labels for major maritime chokepoints (Panama, Gibraltar, Suez, Malacca)
    const chokeGroup = document.createElementNS(svgNS, 'g');
    MARITIME_CHOKEPOINTS.forEach((cp) => {
      const [cx, cy] = project(cp.lon, cp.lat);
      const dot = document.createElementNS(svgNS, 'circle');
      dot.setAttribute('cx', cx.toFixed(1));
      dot.setAttribute('cy', cy.toFixed(1));
      dot.setAttribute('r', '2.6');
      dot.setAttribute('fill', '#0F4C81');
      dot.setAttribute('stroke', '#FFFFFF');
      dot.setAttribute('stroke-width', '1');
      chokeGroup.appendChild(dot);

      const txt = document.createElementNS(svgNS, 'text');
      txt.setAttribute('x', (cx + cp.dx).toFixed(1));
      txt.setAttribute('y', (cy + cp.dy).toFixed(1));
      txt.setAttribute('text-anchor', cp.anchor);
      txt.setAttribute('fill', '#0F4C81');
      txt.setAttribute('stroke', 'rgba(255,255,255,0.88)');
      txt.setAttribute('stroke-width', '2.5');
      txt.setAttribute('paint-order', 'stroke');
      txt.setAttribute('font-size', '7.8');
      txt.setAttribute('font-weight', '700');
      txt.setAttribute('font-family', 'JetBrains Mono, monospace');
      txt.textContent = cp.name;
      chokeGroup.appendChild(txt);
    });
    svg.appendChild(chokeGroup);

    // Activity Symbol Badges for Transformation (factory), HQ/R&D (power), Commercialization (market)
    // Raw material zones are shown directly via colored countries above (no symbols on production!)
    const nodeGroup = document.createElementNS(svgNS, 'g');
    MAP_HUBS.filter((h) => h.layer !== 'raw').forEach((h) => {
      const [x, y] = project(h.lon, h.lat);
      const g = document.createElementNS(svgNS, 'g');
      g.setAttribute('class', 'map-node');
      g.dataset.id = h.id;
      g.dataset.layer = h.layer;

      const badgeColor = h.layer === 'factory' ? '#D97706' : h.layer === 'power' ? '#DC2626' : '#2563EB';
      const r = h.id === 'villers' || h.layer === 'power' ? 10 : 8.8;

      // Medallion background circle
      const core = document.createElementNS(svgNS, 'circle');
      core.setAttribute('cx', x.toFixed(1));
      core.setAttribute('cy', y.toFixed(1));
      core.setAttribute('r', String(r));
      core.setAttribute('fill', badgeColor);
      core.setAttribute('stroke', '#FFFFFF');
      core.setAttribute('stroke-width', '2');
      core.setAttribute('class', 'node-core');
      g.appendChild(core);

      // Activity Vector Icon inside medallion
      const iconG = document.createElementNS(svgNS, 'g');
      const s = r / 10;
      iconG.setAttribute('transform', `translate(${(x - 10 * s).toFixed(1)}, ${(y - 10 * s).toFixed(1)}) scale(${s.toFixed(3)})`);
      const iconPath = document.createElementNS(svgNS, 'path');
      if (h.layer === 'factory') {
        iconPath.setAttribute('d', 'M4.5 14.5V9.5L8.2 11.4V9.5L11.8 11.4V6.5H14.5V14.5H4.5Z');
        iconPath.setAttribute('fill', '#FFFFFF');
      } else if (h.layer === 'power') {
        iconPath.setAttribute('d', 'M10 4.6L11.55 8.1L15.3 8.45L12.45 10.95L13.3 14.65L10 12.7L6.7 14.65L7.55 10.95L4.7 8.45L8.45 8.1L10 4.6Z');
        iconPath.setAttribute('fill', '#FFFFFF');
      } else {
        iconPath.setAttribute('d', 'M6 8.2H14L14.6 14.8H5.4L6 8.2ZM8 8.2V7.2C8 6.1 8.9 5.2 10 5.2C11.1 5.2 12 6.1 12 7.2V8.2');
        iconPath.setAttribute('fill', 'none');
        iconPath.setAttribute('stroke', '#FFFFFF');
        iconPath.setAttribute('stroke-width', '1.6');
        iconPath.setAttribute('stroke-linejoin', 'round');
      }
      iconG.appendChild(iconPath);
      g.appendChild(iconG);

      // Crisp non-overlapping label
      const label = document.createElementNS(svgNS, 'text');
      let dx = 0;
      let dy = -13;
      let anchor = 'middle';
      if (h.id === 'villers') {
        dx = -13;
        dy = -4;
        anchor = 'end';
      } else if (h.id === 'stadtallendorf') {
        dx = 12;
        dy = -9;
        anchor = 'start';
      } else if (h.id === 'alba') {
        dx = 12;
        dy = 15;
        anchor = 'start';
      } else if (h.id === 'market-eu') {
        dx = -12;
        dy = 15;
        anchor = 'end';
      } else if (h.id === 'market-na') {
        dx = 12;
        dy = 12;
        anchor = 'start';
      } else if (h.id === 'canada') {
        dx = -10;
        dy = -11;
        anchor = 'end';
      }
      label.setAttribute('x', (x + dx).toFixed(1));
      label.setAttribute('y', (y + dy).toFixed(1));
      label.setAttribute('text-anchor', anchor);
      label.setAttribute('fill', '#1D1D1F');
      label.setAttribute('stroke', 'rgba(255, 255, 255, 0.94)');
      label.setAttribute('stroke-width', '3.2');
      label.setAttribute('paint-order', 'stroke');
      label.setAttribute('font-size', '9.5');
      label.setAttribute('font-weight', '700');
      label.setAttribute('font-family', 'Inter, -apple-system, sans-serif');
      label.textContent = h.name.split(',')[0].split(' (')[0];
      g.appendChild(label);

      g.addEventListener('click', () => selectHub(h.id));
      g.addEventListener('mouseenter', (e) => {
        showTooltip(e, `<strong>${h.name}</strong>${h.role}<br/><b>${h.metric}</b>`);
      });
      g.addEventListener('mousemove', moveTooltip);
      g.addEventListener('mouseleave', hideTooltip);

      nodeGroup.appendChild(g);
    });
    svg.appendChild(nodeGroup);

    // Quick list in inspector
    const featuredIds = ['villers', 'alba', 'market-eu', 'malaysia', 'ivorycoast', 'turkiye'];
    quickList.innerHTML = '';
    featuredIds.forEach((id) => {
      const h = hubById[id];
      if (!h) return;
      const btn = document.createElement('button');
      btn.className = 'inspector-chip';
      btn.dataset.id = id;
      btn.innerHTML = `
        <span><span class="map-dot-legend" style="background:${h.color}; margin-right:6px;"></span>${h.name}</span>
        <span style="opacity:0.55;">→</span>
      `;
      btn.addEventListener('click', () => selectHub(id));
      quickList.appendChild(btn);
    });

    function selectHub(id) {
      const h = hubById[id];
      if (!h) return;
      document.getElementById('inspRole').textContent = h.role;
      document.getElementById('inspRole').style.background = `${h.color}1F`;
      document.getElementById('inspRole').style.color =
        h.layer === 'factory' ? '#9A5B00' : h.layer === 'raw' ? '#15803D' : h.layer === 'market' ? '#1D4ED8' : '#DC2626';
      document.getElementById('inspTitle').textContent = h.name;
      document.getElementById('inspDesc').textContent = h.desc;
      document.getElementById('inspMetric').textContent = h.metric;
      quickList.querySelectorAll('.inspector-chip').forEach((c) => c.classList.toggle('is-active', c.dataset.id === id));
    }

    // Layer filtering (including colored sourcing countries + activity symbol nodes)
    filters.querySelectorAll('.map-filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        filters.querySelectorAll('.map-filter-btn').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        const layer = btn.dataset.layer;

        svg.querySelectorAll('.map-node').forEach((n) => {
          n.classList.toggle('is-dim', layer !== 'all' && n.dataset.layer !== layer);
        });
        svg.querySelectorAll('.map-land--sourcing').forEach((c) => {
          c.classList.toggle('is-dim', layer !== 'all' && layer !== 'raw');
        });
        svg.querySelectorAll('.map-arc').forEach((a) => {
          const match = layer === 'all' || a.dataset.layer === layer || (layer === 'factory' && a.dataset.layer === 'raw');
          a.classList.toggle('is-dim', !match);
        });
      });
    });

    selectHub('villers');
  }

  /* ------------------------------------------------------------------------
     5. SLIDE 10 — INTERACTIVE GLOBAL VALUE CHAIN ("SMILE CURVE")
     ------------------------------------------------------------------------ */
  const VALUE_STAGES = [
    {
      step: '01',
      title: 'R&D & Recipe',
      zone: 'Global North (Alba, Italy)',
      valueLevel: 85,
      shareJar: '~15%',
      color: '#1B6B46',
      detail: '<strong>Alba HQ (Global North):</strong> Patenting processes, recipe formulas, quality standards, and long-term corporate strategy generate high added value and high-skilled jobs.'
    },
    {
      step: '02',
      title: 'Raw Farming',
      zone: 'Global South (Tropics / Black Sea)',
      valueLevel: 16,
      shareJar: '~6–10%',
      color: '#C62828',
      detail: '<strong>Global South Producers:</strong> Cocoa smallholders, palm oil estates, and hazelnut farms perform labor-intensive agriculture yet capture the smallest share of final retail price (e.g., ~6% for cocoa farmers).'
    },
    {
      step: '03',
      title: 'Processing',
      zone: 'Ports & Regional Plants (France, Italy, Germany)',
      valueLevel: 44,
      shareJar: '~25%',
      color: '#C88A32',
      detail: '<strong>Automated Factories (e.g. Villers-Écalles):</strong> Grinding, roasting, mixing, and jarring happen mostly in industrialized hubs near deep-water ports and wealthy markets.'
    },
    {
      step: '04',
      title: 'Brand & Marketing',
      zone: 'Global North (Luxembourg / Europe)',
      valueLevel: 88,
      shareJar: '~28%',
      color: '#1B6B46',
      detail: '<strong>Brand Power & Finance:</strong> Global advertising, iconic packaging, and corporate governance capture massive margins—far exceeding the cost of the raw ingredients inside the jar.'
    },
    {
      step: '05',
      title: 'Retail & Sales',
      zone: 'Mainly Europe & North America',
      valueLevel: 76,
      shareJar: '~22–26%',
      color: '#2F6F8F',
      detail: '<strong>Supermarkets & Distribution:</strong> Large retail chains in consumer markets capture a substantial share of the €4.00 shelf price, keeping profits circulating in Northern economies.'
    }
  ];

  function initSmileCurve() {
    const btnWrap = document.getElementById('valueStageBtns');
    const svg = document.getElementById('smileCurveSvg');
    const detail = document.getElementById('valueStageDetail');
    if (!btnWrap || !svg || !detail) return;

    const svgNS = 'http://www.w3.org/2000/svg';
    const xs = [64, 192, 320, 448, 576];
    const ys = VALUE_STAGES.map((s) => 155 - s.valueLevel * 1.25);

    btnWrap.innerHTML = '';
    VALUE_STAGES.forEach((st, idx) => {
      const btn = document.createElement('button');
      btn.className = 'stage-btn' + (idx === 1 ? ' is-active' : '');
      btn.innerHTML = `<small>${st.step} · ${st.shareJar}</small><strong>${st.title}</strong>`;
      btn.addEventListener('click', () => renderCurve(idx));
      btnWrap.appendChild(btn);
    });

    function renderCurve(activeIdx) {
      btnWrap.querySelectorAll('.stage-btn').forEach((b, i) => b.classList.toggle('is-active', i === activeIdx));

      svg.innerHTML = '';

      // Background South vs North band
      const bandSouth = document.createElementNS(svgNS, 'rect');
      bandSouth.setAttribute('x', '128');
      bandSouth.setAttribute('y', '16');
      bandSouth.setAttribute('width', '128');
      bandSouth.setAttribute('height', '145');
      bandSouth.setAttribute('rx', '10');
      bandSouth.setAttribute('fill', 'rgba(198,40,40,0.08)');
      svg.appendChild(bandSouth);

      const bandTxt = document.createElementNS(svgNS, 'text');
      bandTxt.setAttribute('x', '192');
      bandTxt.setAttribute('y', '32');
      bandTxt.setAttribute('text-anchor', 'middle');
      bandTxt.setAttribute('font-size', '9.5');
      bandTxt.setAttribute('font-weight', '700');
      bandTxt.setAttribute('font-family', 'JetBrains Mono, monospace');
      bandTxt.setAttribute('fill', '#C62828');
      bandTxt.textContent = 'GLOBAL SOUTH';
      svg.appendChild(bandTxt);

      // Horizontal axis label
      const axis = document.createElementNS(svgNS, 'line');
      axis.setAttribute('x1', '30');
      axis.setAttribute('x2', '610');
      axis.setAttribute('y1', '162');
      axis.setAttribute('y2', '162');
      axis.setAttribute('stroke', 'rgba(31,20,14,0.18)');
      svg.appendChild(axis);

      const yAxisTxt = document.createElementNS(svgNS, 'text');
      yAxisTxt.setAttribute('x', '14');
      yAxisTxt.setAttribute('y', '24');
      yAxisTxt.setAttribute('font-size', '9');
      yAxisTxt.setAttribute('font-family', 'JetBrains Mono, monospace');
      yAxisTxt.setAttribute('fill', '#5F4D42');
      yAxisTxt.textContent = 'HIGH VALUE CAPTURED ↑';
      svg.appendChild(yAxisTxt);

      // Smooth curve through points
      let d = `M ${xs[0]} ${ys[0]}`;
      for (let i = 0; i < xs.length - 1; i++) {
        const mx = (xs[i] + xs[i + 1]) / 2;
        d += ` C ${mx} ${ys[i]}, ${mx} ${ys[i + 1]}, ${xs[i + 1]} ${ys[i + 1]}`;
      }

      const path = document.createElementNS(svgNS, 'path');
      path.setAttribute('d', d);
      path.setAttribute('fill', 'none');
      path.setAttribute('stroke', '#1F140E');
      path.setAttribute('stroke-width', '3');
      svg.appendChild(path);

      // Points
      VALUE_STAGES.forEach((st, idx) => {
        const isAct = idx === activeIdx;
        const g = document.createElementNS(svgNS, 'g');
        g.style.cursor = 'pointer';

        const dot = document.createElementNS(svgNS, 'circle');
        dot.setAttribute('cx', String(xs[idx]));
        dot.setAttribute('cy', String(ys[idx]));
        dot.setAttribute('r', isAct ? '10' : '6.5');
        dot.setAttribute('fill', st.color);
        dot.setAttribute('stroke', '#FFFFFF');
        dot.setAttribute('stroke-width', isAct ? '3' : '2');
        g.appendChild(dot);

        const lbl = document.createElementNS(svgNS, 'text');
        lbl.setAttribute('x', String(xs[idx]));
        lbl.setAttribute('y', '179');
        lbl.setAttribute('text-anchor', 'middle');
        lbl.setAttribute('font-size', '10');
        lbl.setAttribute('font-weight', isAct ? '800' : '600');
        lbl.setAttribute('font-family', 'Plus Jakarta Sans, sans-serif');
        lbl.setAttribute('fill', isAct ? '#1F140E' : '#5F4D42');
        lbl.textContent = st.title;
        g.appendChild(lbl);

        const pctLbl = document.createElementNS(svgNS, 'text');
        pctLbl.setAttribute('x', String(xs[idx]));
        pctLbl.setAttribute('y', String(ys[idx] - 14));
        pctLbl.setAttribute('text-anchor', 'middle');
        pctLbl.setAttribute('font-size', '10');
        pctLbl.setAttribute('font-weight', '700');
        pctLbl.setAttribute('font-family', 'JetBrains Mono, monospace');
        pctLbl.setAttribute('fill', st.color);
        pctLbl.textContent = st.shareJar;
        g.appendChild(pctLbl);

        g.addEventListener('click', () => renderCurve(idx));
        svg.appendChild(g);
      });

      const current = VALUE_STAGES[activeIdx];
      detail.innerHTML = `
        <div style="display:flex; justify-content:space-between; gap:10px; margin-bottom:4px; flex-wrap:wrap;">
          <span style="font-family:var(--font-mono); font-size:0.72rem; font-weight:700; color:${current.color}; text-transform:uppercase;">
            ${current.zone}
          </span>
          <span style="font-family:var(--font-mono); font-size:0.74rem; font-weight:700;">
            Estimated Share of €4.00 Jar: ${current.shareJar}
          </span>
        </div>
        <div>${current.detail}</div>
      `;
    }

    renderCurve(1); // Start highlighted on Raw Farming to emphasize the North-South asymmetry
  }

  /* ------------------------------------------------------------------------
     6. SLIDE 12 — INTERACTIVE ENVIRONMENTAL IMPACT INSPECTOR (PART III)
     ------------------------------------------------------------------------ */
  const ENV_DETAILS = {
    transport: {
      title: 'Transport & Logistics — Maritime + Road CO₂ Footprint',
      badge: 'Global Flows Externalities',
      badgeBg: 'rgba(2,132,199,0.11)',
      badgeColor: '#0369A1',
      body: 'Bulk ocean freight is cheap per jar, which encourages long-distance sourcing across five continents—yet maritime bunker fuels and regional diesel trucking still generate continuous carbon dioxide emissions along every link of the supply chain.'
    },
    deforestation: {
      title: 'Deforestation & Land Use — Limits of Certification',
      badge: 'Tropical Ecosystem Pressure',
      badgeBg: 'rgba(201,38,28,0.10)',
      badgeColor: '#C9261C',
      body: 'Even though Ferrero uses 100% RSPO Segregated palm oil, satellite monitoring, and ~99% certified cocoa, surging global demand for palm oil and cocoa still fuels forest clearance, habitat loss, and carbon-rich peatland drainage across Southeast Asia and West Africa.'
    },
    packaging: {
      title: 'Packaging Lifecycle — Glass, Plastic & Foil Waste',
      badge: 'Resource & Waste Burden',
      badgeBg: 'rgba(194,120,3,0.12)',
      badgeColor: '#A86400',
      body: 'Every single jar combines heavy glass (requiring high-temperature furnaces and extra fuel during shipping), a polypropylene plastic lid, and a multi-layer foil seal. Multiplied by hundreds of millions of jars annually, packaging adds significantly to energy demand and waste.'
    }
  };

  function initEnvInspector() {
    const cards = Array.from(document.querySelectorAll('#envPillars .env-card'));
    const titleEl = document.getElementById('envDetailTitle');
    const badgeEl = document.getElementById('envDetailBadge');
    const bodyEl = document.getElementById('envDetailBody');
    if (cards.length && titleEl) {
      cards.forEach((card) => {
        card.addEventListener('click', (e) => {
          e.stopPropagation();
          const key = card.dataset.env;
          const info = ENV_DETAILS[key];
          if (!info) return;
          cards.forEach((c) => c.classList.toggle('is-active', c === card));
          titleEl.textContent = info.title;
          badgeEl.textContent = info.badge;
          badgeEl.style.background = info.badgeBg;
          badgeEl.style.color = info.badgeColor;
          bodyEl.textContent = info.body;
        });
      });
    }

    // Clone the exact Slide 7 Global Flows Map SVG into Slide 11 clickable backdrop
    const envSlide = document.getElementById('slide-12');
    const sourceMap = document.getElementById('worldFlowMap');
    const targetBgMap = document.getElementById('envFlowMapBg');
    const backdrop = document.getElementById('envMapBackdrop');
    const openBtn = document.getElementById('envMapOpenBtn');
    const closeBtn = document.getElementById('envMapCloseBtn');

    if (sourceMap && targetBgMap) {
      targetBgMap.innerHTML = sourceMap.innerHTML;
      // Ensure all cloned elements are full-opacity (not dimmed by Slide 7 filter)
      targetBgMap.querySelectorAll('.is-dim').forEach((el) => el.classList.remove('is-dim'));
    }

    if (envSlide && backdrop) {
      const openForeground = () => envSlide.classList.add('is-map-foreground');
      const closeForeground = () => envSlide.classList.remove('is-map-foreground');

      backdrop.addEventListener('click', (e) => {
        if (!envSlide.classList.contains('is-map-foreground')) {
          openForeground();
        } else if (e.target === backdrop) {
          closeForeground();
        }
      });

      if (openBtn) {
        openBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          openForeground();
        });
      }

      if (closeBtn) {
        closeBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          closeForeground();
        });
      }

      window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && envSlide.classList.contains('is-map-foreground')) {
          closeForeground();
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     7. SLIDE 14 — BONUS 3D NUTÔLOIRE CAROUSEL (THREE.JS + GLTFLOADER)
     ------------------------------------------------------------------------ */
  const BONUS_JARS = [
    {
      name: 'Klasik',
      file: 'images/nutoloire_klasik.glb',
      caption: '<strong>Klasik</strong> — Smooth palm-oil-free chocolate-hazelnut spread made in Auvergne-Rhône-Alpes.'
    },
    {
      name: 'Nutôloire 42',
      file: 'images/nutoloire_42.glb',
      caption: '<strong>Nutôloire 42</strong> — Signature Loire recipe with 42% roasted hazelnuts, Forez caramel & 0% palm oil.'
    },
    {
      name: 'Kicrousty',
      file: 'images/kicrousty.glb',
      caption: '<strong>Kicrousty</strong> — Crunchy artisanal hazelnut-chocolate spread crafted locally in Civens (Loire 42).'
    }
  ];

  function initBonus3DShowcase() {
    const shell = document.getElementById('nutoloire3dShell');
    const canvas = document.getElementById('nutoloire3dCanvas');
    const fallback = document.getElementById('nutoloire3dFallback');
    const tabs = Array.from(document.querySelectorAll('#bonusJarTabs .bonus-jar-tab'));
    const captionEl = document.getElementById('bonusJarCaption');
    if (!shell || !canvas || !window.THREE || !window.THREE.GLTFLoader) {
      if (fallback) fallback.hidden = false;
      return;
    }

    const THREE = window.THREE;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
    } catch (_) {
      if (fallback) fallback.hidden = false;
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
    camera.position.set(0, 0.2, 6.8);
    camera.lookAt(0, 0, 0);

    // Studio lighting tailored for rich deep chocolate spread & crisp printed labels
    const ambient = new THREE.AmbientLight(0xffffff, 0.78);
    scene.add(ambient);

    const hemi = new THREE.HemisphereLight(0xfffdf8, 0x5c3622, 0.62);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.25);
    keyLight.position.set(4, 6, 7);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xffe6c2, 0.75);
    rimLight.position.set(-5, 3, -4);
    scene.add(rimLight);

    const jarSlots = BONUS_JARS.map(() => {
      const slot = new THREE.Group();
      slot.position.set(0, 7.5, 0);
      slot.visible = false;
      scene.add(slot);
      return slot;
    });

    const loader = new THREE.GLTFLoader();
    let failedCount = 0;

    BONUS_JARS.forEach((jar, idx) => {
      loader.load(
        jar.file,
        (gltf) => {
          const root = gltf.scene;

          // Fix PBR glass transmission washout so the chocolate spread reads rich deep brown!
          root.traverse((obj) => {
            if (!obj.isMesh || !obj.material) return;
            const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
            mats.forEach((mat) => {
              // Outer glass shell (subtle crystal sheen, zero milky wash over dark chocolate)
              if (mat.transmission && mat.transmission > 0) {
                mat.transmission = 0;
                mat.transparent = true;
                mat.opacity = 0.08;
                mat.color = new THREE.Color(0xffffff);
                mat.roughness = 0.04;
                mat.metalness = 0.0;
                mat.clearcoat = 1.0;
                mat.clearcoatRoughness = 0.03;
                mat.depthWrite = false;
                mat.needsUpdate = true;
              } else if (!mat.map && mat.color) {
                // Inner chocolate spread material: convert true deep sRGB chocolate brown to linear!
                const { r, g, b } = mat.color;
                if (r > b * 1.4 && r < 0.35) {
                  mat.color.setHex(0x36160a).convertSRGBToLinear();
                  mat.roughness = 0.32;
                  mat.metalness = 0.0;
                  mat.clearcoat = 0.25;
                  mat.needsUpdate = true;
                }
              }
            });
          });

          const box = new THREE.Box3().setFromObject(root);
          const size = new THREE.Vector3();
          const center = new THREE.Vector3();
          box.getSize(size);
          box.getCenter(center);

          const maxDim = Math.max(size.x, size.y, size.z) || 1;
          const targetHeight = 2.58;
          const scaleFactor = targetHeight / maxDim;

          root.scale.setScalar(scaleFactor);
          root.position.set(-center.x * scaleFactor, -center.y * scaleFactor, -center.z * scaleFactor);

          const wrapper = new THREE.Group();
          wrapper.add(root);
          jarSlots[idx].add(wrapper);
          jarSlots[idx].userData.spinTarget = wrapper;
        },
        undefined,
        () => {
          failedCount++;
          if (failedCount === BONUS_JARS.length && fallback) {
            fallback.hidden = false;
          }
        }
      );
    });

    // Vertical top-to-bottom parade state: one jar at a time!
    // Variable-speed turntable spin: slow showcase across the front label, brisk pirouette past the back!
    let activeIdx = 0;
    let exitingIdx = -1;
    let enterProgress = 0; // 0 -> 1 (top to center)
    let exitProgress = 1;  // 0 -> 1 (center to bottom)
    let spinAngle = -0.34; // Start label-first facing camera (+Z)
    let exitingSpinAngle = 0;
    let dragOffsetY = 0;
    let dragOffsetX = 0;
    let isDragging = false;
    let lastPointerX = 0;
    let lastPointerY = 0;
    let autoTimer = null;

    function easeOutCubic(x) {
      return 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);
    }

    function easeInCubic(x) {
      const c = Math.min(1, Math.max(0, x));
      return c * c * c;
    }

    function selectJar(idx, immediate) {
      const n = BONUS_JARS.length;
      const next = ((idx % n) + n) % n;
      if (next === activeIdx && !immediate) return;

      if (!immediate) {
        exitingIdx = activeIdx;
        exitingSpinAngle = spinAngle + dragOffsetY;
        exitProgress = 0;
      }
      activeIdx = next;
      enterProgress = immediate ? 1 : 0;
      // Each arriving jar enters with its printed label prominently facing the viewer
      spinAngle = -0.36;
      dragOffsetY = 0;

      tabs.forEach((t, i) => t.classList.toggle('is-active', i === activeIdx));
      if (captionEl) captionEl.innerHTML = BONUS_JARS[activeIdx].caption;
    }

    function resetAutoAdvance() {
      if (autoTimer) clearInterval(autoTimer);
      autoTimer = setInterval(() => {
        if (!isDragging) selectJar(activeIdx + 1, false);
      }, 5600);
    }

    tabs.forEach((t) => {
      t.addEventListener('click', () => {
        selectJar(parseInt(t.dataset.jarIdx, 10), false);
        resetAutoAdvance();
      });
    });

    shell.addEventListener('pointerdown', (e) => {
      isDragging = true;
      lastPointerX = e.clientX;
      lastPointerY = e.clientY;
    });

    window.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      const dx = e.clientX - lastPointerX;
      const dy = e.clientY - lastPointerY;
      lastPointerX = e.clientX;
      lastPointerY = e.clientY;
      dragOffsetY += dx * 0.012;
      dragOffsetX = Math.max(-0.4, Math.min(0.4, dragOffsetX + dy * 0.008));
    });

    window.addEventListener('pointerup', () => {
      isDragging = false;
    });

    function resize() {
      const rect = shell.getBoundingClientRect();
      const w = Math.max(300, rect.width);
      const h = Math.max(320, rect.height);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }

    resize();
    window.addEventListener('resize', resize);
    selectJar(0, true);
    resetAutoAdvance();

    const clock = new THREE.Clock();
    function animate() {
      requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.getElapsedTime();

      if (enterProgress < 1) enterProgress = Math.min(1, enterProgress + dt * 1.15);
      if (exitingIdx !== -1 && exitProgress < 1) {
        exitProgress = Math.min(1, exitProgress + dt * 1.25);
        exitingSpinAngle += dt * 1.3;
        if (exitProgress >= 1) {
          jarSlots[exitingIdx].visible = false;
          exitingIdx = -1;
        }
      }

      if (!isDragging) {
        dragOffsetX *= 0.94;
        // Variable-speed 360° spin: slow & legible when label faces front (cos > 0),
        // accelerates smoothly to zip rapidly past the back side (cos < 0).
        const currentAngle = spinAngle + dragOffsetY;
        const backFactor = (1 - Math.cos(currentAngle)) * 0.5; // 0 = dead front, 1 = dead back
        const angularSpeed = 0.34 + Math.pow(backFactor, 2.0) * 6.8;
        spinAngle += dt * angularSpeed;
      }

      const travelY = 6.2;

      jarSlots.forEach((slot, i) => {
        const spinObj = slot.userData.spinTarget;
        if (i === activeIdx) {
          slot.visible = true;
          const e = easeOutCubic(enterProgress);
          const bob = Math.sin(t * 2.0) * 0.08 * e;
          slot.position.set(0, (1 - e) * travelY + bob, 0);
          slot.scale.setScalar(0.86 + 0.14 * e);
          if (spinObj) {
            spinObj.rotation.y = spinAngle + dragOffsetY;
            spinObj.rotation.x = dragOffsetX;
          }
        } else if (i === exitingIdx) {
          slot.visible = true;
          const e = easeInCubic(exitProgress);
          slot.position.set(0, -e * travelY, 0);
          slot.scale.setScalar(1 - 0.14 * e);
          if (spinObj) {
            spinObj.rotation.y = exitingSpinAngle;
            spinObj.rotation.x = 0;
          }
        } else {
          slot.visible = false;
        }
      });

      renderer.render(scene, camera);
    }

    animate();
  }

  /* ------------------------------------------------------------------------
     BOOTSTRAP
     ------------------------------------------------------------------------ */
  async function init() {
    buildSlideDots();
    initSlideshowObserver();
    initJarAnatomy();
    initSmileCurve();
    initBonus3DShowcase();

    const datasets = await window.loadAllNutellaDatasets();

    // Sync world map hub metrics directly with live parsed CSV shares
    const findShare = (ds, name) => (ds.rows.find((r) => r.country === name)?.share || 0);
    const palmTop2 = findShare(datasets.palmOil, 'Indonesia') + findShare(datasets.palmOil, 'Malaysia');
    const cocoaTop2 = findShare(datasets.cocoa, "Côte d'Ivoire") + findShare(datasets.cocoa, 'Ghana');
    const trHaz = findShare(datasets.hazelnuts, 'Türkiye');
    const usHaz = findShare(datasets.hazelnuts, 'United States');
    const clHaz = findShare(datasets.hazelnuts, 'Chile');

    const updateHubMetric = (id, text) => {
      const h = MAP_HUBS.find((item) => item.id === id);
      if (h) h.metric = text;
    };
    updateHubMetric('malaysia', `${palmTop2.toFixed(1)}% of World Palm Oil (FAOSTAT 2023 CSV)`);
    updateHubMetric('ivorycoast', `${cocoaTop2.toFixed(1)}% of World Cocoa Beans (FAOSTAT 2024 CSV)`);
    updateHubMetric('turkiye', `${trHaz.toFixed(1)}% of World Hazelnuts (717,000 t, FAOSTAT 2024)`);
    updateHubMetric('usa', `${usHaz.toFixed(1)}% of World Hazelnuts (#3 globally, 87,820 t)`);
    updateHubMetric('chile', `${clHaz.toFixed(1)}% of World Hazelnuts (#5 globally, 73,274 t)`);

    initWorldFlowMap();
    initEnvInspector();
    renderOverviewCards(datasets);
    initCommodityChart('palmOil', datasets.palmOil);
    initCommodityChart('cocoa', datasets.cocoa);
    initCommodityChart('hazelnuts', datasets.hazelnuts);
  }

  init();
})();
