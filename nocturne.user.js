// ==UserScript==
// @name         Nocturne — GGAI Novel Reader Theme
// @namespace    https://nocturne.ggai.reader
// @version      6.2.0
// @description  Theme đọc tiểu thuyết darkmode cho Google AI Studio
// @match        https://aistudio.google.com/*
// @run-at       document-start
// @grant        none
// @updateURL    https://raw.githubusercontent.com/thuytrangvuong0806-dev/nocturne-ggai/main/nocturne.user.js
// @downloadURL  https://raw.githubusercontent.com/thuytrangvuong0806-dev/nocturne-ggai/main/nocturne.user.js
// ==/UserScript==

(() => {
  'use strict';

  if (window.__NOCTURNE_GGAI_LOADED__) return;
  window.__NOCTURNE_GGAI_LOADED__ = true;

  const STORAGE_KEY = 'nocturne_ggai_settings_v5';
  const CUSTOM_BG_KEY = 'nocturne_ggai_custom_bg_v3';

  /* =========================================================================
   * 1. PRESETS
   * ========================================================================= */
  const THEMES = {
    lunarInk: {
      name: 'Bạch Vụ',
      desc: 'Khói bạc & sao tâm',
      defaultBg: 'vortex',
      swatch: '#0E1014',
      accentDot: '#C8CFD8',
      vars: {
        bg: '#040507',
        surface: '#0C0E12',
        surfaceElevated: '#14171D',
        paperRgb: '8, 10, 14',
        userRgb: '15, 18, 24',
        composerRgb: '9, 11, 16',
        text: '#D8DCE3',
        textStrong: '#EFF2F6',
        textMuted: '#7E8694',
        accent: '#C8D0DC',
        accentSoft: 'rgba(200, 208, 220, 0.11)',
        border: 'rgba(206, 214, 226, 0.17)',
        borderSubtle: 'rgba(206, 214, 226, 0.08)',
        edgeGlow: 'rgba(224, 232, 244, 0.22)',
      },
      art: { base: [3, 4, 6], smokeA: [242, 246, 252], smokeB: [122, 134, 152], star: [252, 254, 255] },
    },
    moonlit: {
      name: 'Nguyệt Ảnh',
      desc: 'Mây trăng xanh xám',
      defaultBg: 'moonveil',
      swatch: '#111620',
      accentDot: '#A8B8CE',
      vars: {
        bg: '#06080E',
        surface: '#0E121B',
        surfaceElevated: '#151B27',
        paperRgb: '10, 14, 22',
        userRgb: '17, 23, 35',
        composerRgb: '11, 15, 24',
        text: '#D4DBE6',
        textStrong: '#ECEFF5',
        textMuted: '#7A8598',
        accent: '#AEC0D9',
        accentSoft: 'rgba(174, 192, 217, 0.11)',
        border: 'rgba(176, 192, 214, 0.17)',
        borderSubtle: 'rgba(176, 192, 214, 0.08)',
        edgeGlow: 'rgba(196, 214, 238, 0.22)',
      },
      art: { base: [5, 8, 15], smokeA: [194, 210, 232], smokeB: [74, 94, 128], star: [236, 242, 252] },
    },
    espresso: {
      name: 'Trầm Hương',
      desc: 'Khói trầm giấy cổ',
      defaultBg: 'incense',
      swatch: '#1B1612',
      accentDot: '#C5B197',
      vars: {
        bg: '#0A0807',
        surface: '#14110E',
        surfaceElevated: '#1D1915',
        paperRgb: '16, 13, 11',
        userRgb: '26, 22, 18',
        composerRgb: '18, 15, 12',
        text: '#DDD5C8',
        textStrong: '#EFE9DE',
        textMuted: '#8D8274',
        accent: '#CAB496',
        accentSoft: 'rgba(202, 180, 150, 0.11)',
        border: 'rgba(206, 188, 164, 0.17)',
        borderSubtle: 'rgba(206, 188, 164, 0.08)',
        edgeGlow: 'rgba(226, 206, 178, 0.22)',
      },
      art: { base: [9, 7, 6], smokeA: [224, 204, 178], smokeB: [116, 92, 68], star: [248, 238, 220] },
    },
    pine: {
      name: 'Sương Tùng',
      desc: 'Núi sương rừng đêm',
      defaultBg: 'mountainMist',
      swatch: '#121815',
      accentDot: '#9DB0A5',
      vars: {
        bg: '#070A09',
        surface: '#0F1412',
        surfaceElevated: '#161D1A',
        paperRgb: '11, 16, 14',
        userRgb: '19, 26, 23',
        composerRgb: '12, 17, 15',
        text: '#D2DAD5',
        textStrong: '#EAEFEA',
        textMuted: '#78857E',
        accent: '#A0B6AA',
        accentSoft: 'rgba(160, 182, 170, 0.11)',
        border: 'rgba(166, 186, 175, 0.16)',
        borderSubtle: 'rgba(166, 186, 175, 0.075)',
        edgeGlow: 'rgba(186, 208, 196, 0.20)',
      },
      art: { base: [6, 9, 8], smokeA: [188, 204, 196], smokeB: [66, 86, 78], star: [228, 238, 232] },
    },
    velvet: {
      name: 'Hồng Trần',
      desc: 'Nhung trầm khói hoa',
      defaultBg: 'silkVeil',
      swatch: '#1B1316',
      accentDot: '#C2A3AC',
      vars: {
        bg: '#0A0709',
        surface: '#140E11',
        surfaceElevated: '#1D1519',
        paperRgb: '17, 12, 15',
        userRgb: '28, 19, 24',
        composerRgb: '19, 13, 16',
        text: '#DED4D7',
        textStrong: '#F2EAEB',
        textMuted: '#8D7C82',
        accent: '#C8A8B2',
        accentSoft: 'rgba(200, 168, 178, 0.11)',
        border: 'rgba(204, 174, 184, 0.17)',
        borderSubtle: 'rgba(204, 174, 184, 0.08)',
        edgeGlow: 'rgba(224, 196, 205, 0.22)',
      },
      art: { base: [9, 6, 8], smokeA: [224, 194, 204], smokeB: [112, 72, 86], star: [248, 232, 238] },
    },
    twilight: {
      name: 'Dạ Vũ',
      desc: 'Đêm mưa xám mực',
      defaultBg: 'rainMist',
      swatch: '#14171C',
      accentDot: '#B2BCC8',
      vars: {
        bg: '#07080B',
        surface: '#101217',
        surfaceElevated: '#171A21',
        paperRgb: '12, 14, 19',
        userRgb: '21, 24, 31',
        composerRgb: '14, 16, 21',
        text: '#D6DBE2',
        textStrong: '#EDF0F4',
        textMuted: '#7F8896',
        accent: '#B4BECD',
        accentSoft: 'rgba(180, 190, 205, 0.11)',
        border: 'rgba(184, 194, 208, 0.17)',
        borderSubtle: 'rgba(184, 194, 208, 0.08)',
        edgeGlow: 'rgba(206, 216, 230, 0.22)',
      },
      art: { base: [6, 7, 10], smokeA: [204, 214, 228], smokeB: [82, 94, 114], star: [238, 244, 252] },
    },
  };

  const BACKGROUNDS = {
    vortex: { name: 'Tinh Khê', desc: 'Khói bạc & sao tâm' },
    moonveil: { name: 'Mây Trăng', desc: 'Ánh trăng xuyên mây' },
    incense: { name: 'Khói Trầm', desc: 'Làn khói loang mềm' },
    mountainMist: { name: 'Rừng Sương', desc: 'Núi mờ sương đêm' },
    silkVeil: { name: 'Nhung Khói', desc: 'Dải sương lụa uốn' },
    rainMist: { name: 'Đêm Mưa', desc: 'Màn mưa bụi mờ' },
    custom: { name: 'Ảnh riêng', desc: 'Từ máy / link ảnh' },
    none: { name: 'Thuần tối', desc: 'Không họa tiết nền' },
  };

  const FONTS = {
    lora: { name: 'Lora', sample: 'Tiểu thuyết thanh lịch', stack: "'Lora', Georgia, serif" },
    literata: { name: 'Literata', sample: 'Chữ sách điện tử', stack: "'Literata', 'Iowan Old Style', Georgia, serif" },
    cormorant: { name: 'Cormorant Garamond', sample: 'Cổ phong mềm mại', stack: "'Cormorant Garamond', Georgia, serif" },
    sourceSerif: { name: 'Source Serif 4', sample: 'In ấn sắc nét', stack: "'Source Serif 4', Georgia, serif" },
    ebGaramond: { name: 'EB Garamond', sample: 'Cổ điển trang nhã', stack: "'EB Garamond', Garamond, Georgia, serif" },
    merriweather: { name: 'Merriweather', sample: 'Dày dặn dễ đọc', stack: "'Merriweather', Georgia, serif" },
    beVietnam: { name: 'Be Vietnam Pro', sample: 'Không chân hiện đại', stack: "'Be Vietnam Pro', -apple-system, BlinkMacSystemFont, sans-serif" },
    system: { name: 'Hệ thống', sample: 'Không tải font mạng', stack: "'Iowan Old Style', 'Palatino Linotype', Georgia, serif" },
  };

  const TITLE_FONTS = {
    playfair: {
      name: 'Playfair',
      desc: 'Tiểu thuyết sang',
      stack: "'Playfair Display', Georgia, serif",
      style: 'italic',
      weight: '500',
      size: '22px',
      spacing: '0.02em',
    },
    cormorant: {
      name: 'Cormorant',
      desc: 'Mảnh cổ điển',
      stack: "'Cormorant Garamond', Georgia, serif",
      style: 'italic',
      weight: '600',
      size: '25px',
      spacing: '0.03em',
    },
    cinzel: {
      name: 'Cinzel',
      desc: 'Khắc chữ thiên văn',
      stack: "'Cinzel', Georgia, serif",
      style: 'normal',
      weight: '500',
      size: '18.5px',
      spacing: '0.10em',
    },
    ebGaramond: {
      name: 'Garamond',
      desc: 'Bìa sách cổ',
      stack: "'EB Garamond', Georgia, serif",
      style: 'italic',
      weight: '500',
      size: '24px',
      spacing: '0.02em',
    },
    lora: {
      name: 'Lora',
      desc: 'Đồng bộ truyện',
      stack: "'Lora', Georgia, serif",
      style: 'italic',
      weight: '500',
      size: '21px',
      spacing: '0.02em',
    },
  };

  const RUN_PRESETS = [
    { label: 'gửi sao', value: 'gửi sao' },
    { label: 'viết tiếp', value: 'viết tiếp' },
    { label: 'hồi âm', value: 'hồi âm' },
    { label: 'gửi trăng', value: 'gửi trăng' },
    { label: 'khai bút', value: 'khai bút' },
    { label: 'gửi đêm', value: 'gửi đêm' },
    { label: 'Gốc (Run)', value: '' },
  ];

  const RUNNING_PRESETS = [
    { label: 'đang hồi đáp…', value: 'đang hồi đáp…' },
    { label: 'đang viết…', value: 'đang viết…' },
    { label: 'đang dệt chương…', value: 'đang dệt chương…' },
    { label: 'đang suy nghĩ…', value: 'đang suy nghĩ…' },
    { label: 'đang gửi…', value: 'đang gửi…' },
  ];

  const PLACEHOLDER_PRESETS = [
    { label: 'đón trăng ☾', value: 'đón trăng ☾' },
    { label: 'viết tiếp chương mới...', value: 'viết tiếp chương mới...' },
    { label: 'gửi lời vào đêm...', value: 'gửi lời vào đêm...' },
    { label: 'chương tiếp theo...', value: 'chương tiếp theo...' },
    { label: 'kể tiếp câu chuyện...', value: 'kể tiếp câu chuyện...' },
    { label: 'Gốc', value: '' },
  ];

  const NUMBER_FORMATS = {
    'No.1': (n) => `No.${n}`,
    'no.1': (n) => `no.${n}`,
    '01': (n) => String(n).padStart(2, '0'),
    'Ch.1': (n) => `Chương ${n}`,
  };

  const DEFAULT_SETTINGS = {
    theme: 'lunarInk',
    background: 'vortex',
    bgOpacity: 0.94,
    paperOpacity: 0.46,
    customBgUrl: '',
    font: 'lora',
    titleFont: 'playfair',
    fontSize: 14,
    letterSpacing: 0.005,
    lineHeight: 1.6,
    paragraphGap: 0.95,
    maxWidth: 820,
    textAlign: 'left',
    textIndent: false,
    runText: 'hồi âm',
    runningText: 'đang hồi đáp…',
    placeholder: 'đón trăng ☾',
    showNumbers: true,
    showOutputStats: true,
    numberFormat: 'No.1',
    dotRail: true,
    deleteBatchSize: 10,
    perfMode: true,
    autoHideThinking: false,
    inlineThoughtDismiss: true,
    pinQuickSweep: false,
    dimChrome: false,
    topOffset: 10,
  };

  let settings = loadSettings();
  let customBgDataUrl = loadCustomBgData();
  let panelOpen = false;
  let activeTab = 'theme';
  let shadowRoot = null;
  let uiRefs = {};
  let toastTimer = null;
  let previewTimer = null;
  let scanTimer = null;
  let scrollRaf = null;
  let runningPollTimer = null;
  let runObserver = null;
  let observedRunHost = null;
  let turnIO = null;
  let observedTurns = new WeakSet();
  let visibleTurns = new Set();

  let lastCanvasKey = '';
  let lastCanvasWidth = 0;
  let lastThoughtStats = { visible: 0, hidden: 0, deletable: 0 };

  let isRealDeleting = false;
  let abortRealDelete = false;
  let confirmRealDeleteArmed = false;
  let confirmRealDeleteTimer = null;
  let realDeleteProgressText = '';

  let modelTurnsList = [];
  let activeDotIndex = 0;
  let dotButtons = [];
  let lastDotSignature = '';
  let isScrubbingDots = false;
  let scrubJumpTimer = null;
  let boundScrollEl = null;
  let activeTappedTurn = null;
  let floatedActionsSet = new Set();
  let wasGenerating = false;

  function loadSettings() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...DEFAULT_SETTINGS };
      const parsed = JSON.parse(raw);
      return {
        ...DEFAULT_SETTINGS,
        ...parsed,
        titleFont: TITLE_FONTS[parsed.titleFont] ? parsed.titleFont : DEFAULT_SETTINGS.titleFont,
        runningText:
          typeof parsed.runningText === 'string' && parsed.runningText.trim()
            ? parsed.runningText
            : DEFAULT_SETTINGS.runningText,
      };
    } catch {
      return { ...DEFAULT_SETTINGS };
    }
  }

  function saveSettings() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(settings)); } catch {}
  }

  function loadCustomBgData() {
    try { return localStorage.getItem(CUSTOM_BG_KEY) || ''; } catch { return ''; }
  }

  function saveCustomBgData(dataUrl) {
    customBgDataUrl = dataUrl || '';
    try {
      if (dataUrl) localStorage.setItem(CUSTOM_BG_KEY, dataUrl);
      else localStorage.removeItem(CUSTOM_BG_KEY);
      return true;
    } catch {
      showToast('Ảnh hơi nặng, hãy chọn ảnh dung lượng nhỏ hơn');
      return false;
    }
  }

  /* =========================================================================
   * 2. iOS SAFARI ANTI-AUTO-ZOOM VIEWPORT SHIELD + SAFE DOM HELPERS
   * ========================================================================= */
  function lockIOSInputAutoZoom() {
    if (!/iPhone|iPad|iPod/i.test(navigator.userAgent)) return;
    const head = document.head || document.documentElement;
    if (!head) return;
    let meta = document.querySelector('meta[name="viewport"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'viewport';
      meta.content = 'width=device-width, initial-scale=1, maximum-scale=1';
      head.appendChild(meta);
    } else if (!/maximum-scale\s*=\s*1(\.0)?\b/i.test(meta.content || '')) {
      const base = (meta.content || 'width=device-width, initial-scale=1')
        .replace(/,?\s*maximum-scale\s*=\s*[^,]*/gi, '')
        .trim();
      meta.content = `${base}, maximum-scale=1`;
    }
  }

  const SVG_NS = 'http://www.w3.org/2000/svg';
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  function el(tag, attrs = {}, children = []) {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v === undefined || v === null || v === false) continue;
      if (k === 'className') node.className = v;
      else if (k === 'text') node.textContent = v;
      else if (k === 'style' && typeof v === 'object') Object.assign(node.style, v);
      else if (k.startsWith('on') && typeof v === 'function') node.addEventListener(k.slice(2).toLowerCase(), v);
      else node.setAttribute(k, v === true ? '' : String(v));
    }
    for (const child of Array.isArray(children) ? children : [children]) {
      if (child === null || child === undefined || child === false) continue;
      node.appendChild(typeof child === 'string' ? document.createTextNode(child) : child);
    }
    return node;
  }

  function svgEl(tag, attrs = {}, children = []) {
    const node = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v !== undefined && v !== null && v !== false) node.setAttribute(k, String(v));
    }
    for (const child of Array.isArray(children) ? children : [children]) {
      if (child) node.appendChild(child);
    }
    return node;
  }

  function svgIcon(paths, size = 15, strokeWidth = 1.6) {
    return svgEl(
      'svg',
      {
        width: size,
        height: size,
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        'stroke-width': strokeWidth,
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
        'aria-hidden': 'true',
      },
      paths.map((item) => {
        const attrs = {};
        for (const [k, v] of Object.entries(item)) if (k !== 'tag') attrs[k] = v;
        return svgEl(item.tag || 'path', attrs);
      })
    );
  }

  const ICONS = {
    star: () =>
      svgIcon(
        [{ d: 'M12 3.2c.5 4.7 3.9 8.1 8.8 8.8-4.9.7-8.3 4.1-8.8 8.8-.5-4.7-3.9-8.1-8.8-8.8 4.9-.7 8.3-4.1 8.8-8.8Z', fill: 'currentColor', 'fill-opacity': '0.16' }],
        15,
        1.5
      ),
    eyeOff: () =>
      svgIcon(
        [
          { d: 'M17.94 17.94A10.1 10.1 0 0 1 12 20c-7 0-11-8-11-8a18.5 18.5 0 0 1 5.06-5.94' },
          { d: 'M9.9 4.24A9.1 9.1 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19' },
          { d: 'M1 1l22 22' },
        ],
        13.5,
        1.6
      ),
    trash: () => svgIcon([{ d: 'M3 6h18' }, { d: 'M8 6V4h8v2' }, { d: 'M6 6l1 14h10l1-14' }, { d: 'M10 11v5' }, { d: 'M14 11v5' }], 13.5, 1.6),
    close: () => svgIcon([{ d: 'M6 6l12 12' }, { d: 'M18 6L6 18' }], 15, 1.6),
    restore: () => svgIcon([{ d: 'M3 12a9 9 0 1 0 3-6.7L3 8' }, { d: 'M3 3v5h5' }], 13.5, 1.6),
    upload: () => svgIcon([{ d: 'M12 16V4' }, { d: 'M7 9l5-5 5 5' }, { d: 'M4 20h16' }], 13.5, 1.6),
    stop: () => svgIcon([{ tag: 'rect', x: '6', y: '6', width: '12', height: '12', rx: '2' }], 13, 1.7),
  };

  /* =========================================================================
   * 3. FRAMELESS CELESTIAL NOCTURNE COMPOSER ORNAMENT
   * ========================================================================= */
  function buildStarPath(cx, cy, r) {
    const ir = r * 0.24;
    return `M${cx} ${cy - r} Q${cx + ir} ${cy - ir} ${cx + r * 0.88} ${cy} Q${cx + ir} ${cy + ir} ${cx} ${cy + r} Q${cx - ir} ${cy + ir} ${cx - r * 0.88} ${cy} Q${cx - ir} ${cy - ir} ${cx} ${cy - r} Z`;
  }

  function buildComposerOrnament() {
    const topArch = svgEl(
      'svg',
      { class: 'nv-co-arch', viewBox: '0 0 400 28', preserveAspectRatio: 'none', fill: 'none', 'aria-hidden': 'true' },
      [
        svgEl('path', { d: 'M8 15 C65 3, 130 2, 178 10 M222 10 C270 2, 335 3, 392 15', stroke: 'currentColor', 'stroke-width': '0.85', 'stroke-opacity': '0.38', 'vector-effect': 'non-scaling-stroke' }),
        svgEl('path', { d: 'M22 20 C85 9, 138 8, 174 13 M226 13 C262 8, 315 9, 378 20', stroke: 'currentColor', 'stroke-width': '0.6', 'stroke-opacity': '0.20', 'stroke-dasharray': '2 3', 'vector-effect': 'non-scaling-stroke' }),
      ]
    );

    const centerCrown = svgEl(
      'svg',
      { class: 'nv-co-crown', viewBox: '0 0 220 42', fill: 'none', 'aria-hidden': 'true' },
      [
        svgEl('circle', { cx: '110', cy: '13', r: '10.5', stroke: 'currentColor', 'stroke-width': '0.65', 'stroke-opacity': '0.34', 'stroke-dasharray': '1.8 2.4' }),
        svgEl('circle', { cx: '110', cy: '13', r: '7.2', stroke: 'currentColor', 'stroke-width': '0.8', 'stroke-opacity': '0.52' }),
        svgEl('path', { d: 'M112.1 9.0 A4.3 4.3 0 1 0 112.1 17.0 A3.3 3.3 0 1 1 112.1 9.0 Z', fill: 'currentColor', 'fill-opacity': '0.92' }),
        svgEl('path', { d: 'M98 13 C88 6, 74 6, 62 12 C52 17, 38 14, 24 8', stroke: 'currentColor', 'stroke-width': '0.8', 'stroke-opacity': '0.46' }),
        svgEl('path', { d: 'M122 13 C132 6, 146 6, 158 12 C168 17, 182 14, 196 8', stroke: 'currentColor', 'stroke-width': '0.8', 'stroke-opacity': '0.46' }),
        svgEl('line', { x1: '110', y1: '23.5', x2: '110', y2: '32', stroke: 'currentColor', 'stroke-width': '0.65', 'stroke-opacity': '0.46' }),
        svgEl('path', { d: buildStarPath(110, 35.5, 4.2), fill: 'currentColor', class: 'nv-twinkle nv-tw-1' }),
        svgEl('line', { x1: '78', y1: '9.5', x2: '78', y2: '22', stroke: 'currentColor', 'stroke-width': '0.55', 'stroke-opacity': '0.38' }),
        svgEl('path', { d: 'M78 23.5 L80 26.2 L78 29 L76 26.2 Z', stroke: 'currentColor', 'stroke-width': '0.75', fill: 'currentColor', 'fill-opacity': '0.32', class: 'nv-twinkle nv-tw-2' }),
        svgEl('line', { x1: '142', y1: '9.5', x2: '142', y2: '22', stroke: 'currentColor', 'stroke-width': '0.55', 'stroke-opacity': '0.38' }),
        svgEl('path', { d: 'M142 23.5 L144 26.2 L142 29 L140 26.2 Z', stroke: 'currentColor', 'stroke-width': '0.75', fill: 'currentColor', 'fill-opacity': '0.32', class: 'nv-twinkle nv-tw-3' }),
        svgEl('line', { x1: '46', y1: '13.5', x2: '46', y2: '20', stroke: 'currentColor', 'stroke-width': '0.5', 'stroke-opacity': '0.32' }),
        svgEl('path', { d: buildStarPath(46, 22.8, 3.1), fill: 'currentColor', class: 'nv-twinkle nv-tw-4' }),
        svgEl('line', { x1: '174', y1: '13.5', x2: '174', y2: '20', stroke: 'currentColor', 'stroke-width': '0.5', 'stroke-opacity': '0.32' }),
        svgEl('path', { d: buildStarPath(174, 22.8, 3.1), fill: 'currentColor', class: 'nv-twinkle nv-tw-5' }),
        svgEl('circle', { cx: '94', cy: '19', r: '0.9', fill: 'currentColor', 'fill-opacity': '0.58' }),
        svgEl('circle', { cx: '126', cy: '19', r: '0.9', fill: 'currentColor', 'fill-opacity': '0.58' }),
      ]
    );

    const cornerTL = svgEl(
      'svg',
      { class: 'nv-co-corner nv-co-tl', viewBox: '0 0 60 60', fill: 'none', 'aria-hidden': 'true' },
      [
        svgEl('circle', { cx: '12', cy: '14', r: '21', stroke: 'currentColor', 'stroke-width': '0.6', 'stroke-opacity': '0.24' }),
        svgEl('circle', { cx: '12', cy: '14', r: '13.5', stroke: 'currentColor', 'stroke-width': '0.55', 'stroke-opacity': '0.30', 'stroke-dasharray': '1.5 2.5' }),
        svgEl('line', { x1: '12', y1: '14', x2: '36', y2: '14', stroke: 'currentColor', 'stroke-width': '0.55', 'stroke-opacity': '0.26' }),
        svgEl('line', { x1: '12', y1: '14', x2: '12', y2: '38', stroke: 'currentColor', 'stroke-width': '0.55', 'stroke-opacity': '0.26' }),
        svgEl('path', { d: buildStarPath(12, 14, 4.4), fill: 'currentColor', class: 'nv-twinkle nv-tw-2' }),
      ]
    );

    const cornerTR = svgEl(
      'svg',
      { class: 'nv-co-corner nv-co-tr', viewBox: '0 0 60 60', fill: 'none', 'aria-hidden': 'true' },
      [
        svgEl('circle', { cx: '48', cy: '14', r: '21', stroke: 'currentColor', 'stroke-width': '0.6', 'stroke-opacity': '0.24' }),
        svgEl('circle', { cx: '48', cy: '14', r: '13.5', stroke: 'currentColor', 'stroke-width': '0.55', 'stroke-opacity': '0.30', 'stroke-dasharray': '1.5 2.5' }),
        svgEl('line', { x1: '48', y1: '14', x2: '24', y2: '14', stroke: 'currentColor', 'stroke-width': '0.55', 'stroke-opacity': '0.26' }),
        svgEl('line', { x1: '48', y1: '14', x2: '48', y2: '38', stroke: 'currentColor', 'stroke-width': '0.55', 'stroke-opacity': '0.26' }),
        svgEl('path', { d: buildStarPath(48, 14, 4.4), fill: 'currentColor', class: 'nv-twinkle nv-tw-4' }),
      ]
    );

    const cornerBL = svgEl(
      'svg',
      { class: 'nv-co-corner nv-co-bl', viewBox: '0 0 64 64', fill: 'none', 'aria-hidden': 'true' },
      [
        svgEl('circle', { cx: '14', cy: '50', r: '24', stroke: 'currentColor', 'stroke-width': '0.6', 'stroke-opacity': '0.18' }),
        svgEl('circle', { cx: '14', cy: '50', r: '16', stroke: 'currentColor', 'stroke-width': '0.55', 'stroke-opacity': '0.24' }),
        svgEl('line', { x1: '14', y1: '14', x2: '14', y2: '50', stroke: 'currentColor', 'stroke-width': '0.5', 'stroke-opacity': '0.20' }),
        svgEl('path', { d: buildStarPath(14, 12, 3.0), fill: 'currentColor', class: 'nv-twinkle nv-tw-6' }),
      ]
    );

    return el('div', { className: 'nv-composer-ornament', 'aria-hidden': 'true' }, [
      topArch,
      centerCrown,
      cornerTL,
      cornerTR,
      cornerBL,
    ]);
  }

  /* =========================================================================
   * 4. 6 CURATED PAINTERLY CANVAS ARTWORKS + CSP-SAFE PHOTO UPLOAD
   * ========================================================================= */
  function mulberry32(seed) {
    let a = seed >>> 0;
    return () => {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function createNoise2D(seed) {
    const rand = mulberry32(seed);
    const size = 64;
    const grid = new Float32Array(size * size);
    for (let i = 0; i < grid.length; i++) grid[i] = rand();
    const sample = (x, y) => {
      const xi = Math.floor(x);
      const yi = Math.floor(y);
      const xf = x - xi;
      const yf = y - yi;
      const u = xf * xf * (3 - 2 * xf);
      const v = yf * yf * (3 - 2 * yf);
      const x0 = ((xi % size) + size) % size;
      const y0 = ((yi % size) + size) % size;
      const x1 = (x0 + 1) % size;
      const y1 = (y0 + 1) % size;
      const a = grid[y0 * size + x0];
      const b = grid[y0 * size + x1];
      const c = grid[y1 * size + x0];
      const d = grid[y1 * size + x1];
      return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
    };
    return (x, y) => {
      let val = 0;
      let amp = 0.52;
      let freq = 1;
      for (let o = 0; o < 4; o++) {
        val += sample(x * freq, y * freq) * amp;
        freq *= 2.04;
        amp *= 0.48;
      }
      return val;
    };
  }

  function drawFourPointStar(ctx, cx, cy, outerR, innerR, colorRgba, glowRgba) {
    ctx.save();
    const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, outerR * 1.7);
    glow.addColorStop(0, glowRgba);
    glow.addColorStop(0.32, glowRgba.replace(/[\d.]+\)$/, '0.24)'));
    glow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(cx, cy, outerR * 1.7, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = colorRgba;
    ctx.beginPath();
    ctx.moveTo(cx, cy - outerR);
    ctx.quadraticCurveTo(cx + innerR * 0.45, cy - innerR * 0.45, cx + outerR * 0.85, cy);
    ctx.quadraticCurveTo(cx + innerR * 0.45, cy + innerR * 0.45, cx, cy + outerR);
    ctx.quadraticCurveTo(cx - innerR * 0.45, cy + innerR * 0.45, cx - outerR * 0.85, cy);
    ctx.quadraticCurveTo(cx - innerR * 0.45, cy - innerR * 0.45, cx, cy - outerR);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.arc(cx, cy, Math.max(1.3, innerR * 0.55), 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawCoverBitmap(ctx, src, w, h) {
    const sw = src.width || src.naturalWidth;
    const sh = src.height || src.naturalHeight;
    if (!sw || !sh) return;
    const scale = Math.max(w / sw, h / sh);
    const dw = sw * scale;
    const dh = sh * scale;
    ctx.clearRect(0, 0, w, h);
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(src, (w - dw) / 2, (h - dh) / 2, dw, dh);
  }

  function dataUrlToBlob(dataUrl) {
    const parts = dataUrl.split(',');
    if (parts.length < 2) return null;
    const mimeMatch = parts[0].match(/:(.*?);/);
    const bin = atob(parts[1]);
    const arr = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
    return new Blob([arr], { type: mimeMatch ? mimeMatch[1] : 'image/jpeg' });
  }

  function renderCustomImageToCanvas(canvas, dataUrl, targetW, targetH) {
    canvas.width = targetW;
    canvas.height = targetH;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const blob = dataUrlToBlob(dataUrl);
    if (blob && typeof createImageBitmap === 'function') {
      createImageBitmap(blob)
        .then((bmp) => {
          drawCoverBitmap(ctx, bmp, targetW, targetH);
          if (typeof bmp.close === 'function') bmp.close();
        })
        .catch(() => {
          const img = new Image();
          img.onload = () => drawCoverBitmap(ctx, img, targetW, targetH);
          img.src = dataUrl;
        });
    } else {
      const img = new Image();
      img.onload = () => drawCoverBitmap(ctx, img, targetW, targetH);
      img.src = dataUrl;
    }
  }

  function renderBackground(force = false) {
    const bgLayer = document.getElementById('nv-bg-layer');
    const canvas = document.getElementById('nv-bg-canvas');
    const urlImg = document.getElementById('nv-bg-url-img');
    if (!bgLayer || !canvas || !urlImg) return;

    const theme = THEMES[settings.theme] || THEMES.lunarInk;
    const bgMode = settings.background || theme.defaultBg || 'vortex';
    const vw = Math.max(window.innerWidth || 390, 320);
    const vh = Math.max(window.innerHeight || 844, 500);
    const dpr = Math.min(window.devicePixelRatio || 1, 1.35);
    const targetW = Math.min(Math.round(vw * dpr), 960);
    const targetH = Math.min(Math.round(vh * dpr), 1320);

    bgLayer.style.setProperty('--nv-bg-opacity', String(settings.bgOpacity));

    if (bgMode === 'custom') {
      const url = (settings.customBgUrl || '').trim();
      if (url) {
        canvas.style.display = 'none';
        urlImg.style.display = 'block';
        if (urlImg.getAttribute('src') !== url) urlImg.setAttribute('src', url);
        lastCanvasKey = `url:${url}`;
        return;
      }
      if (customBgDataUrl) {
        urlImg.style.display = 'none';
        canvas.style.display = 'block';
        const key = `file:${customBgDataUrl.length}:${Math.round(targetW / 40)}`;
        if (!force && key === lastCanvasKey && Math.abs(vw - lastCanvasWidth) < 40) return;
        lastCanvasKey = key;
        lastCanvasWidth = vw;
        renderCustomImageToCanvas(canvas, customBgDataUrl, targetW, targetH);
        return;
      }
    }

    urlImg.style.display = 'none';
    if (bgMode === 'none') {
      canvas.style.display = 'none';
      lastCanvasKey = 'none';
      return;
    }

    canvas.style.display = 'block';
    const renderKey = `${settings.theme}|${bgMode}|${Math.round(targetW / 40)}`;
    if (!force && renderKey === lastCanvasKey && Math.abs(vw - lastCanvasWidth) < 40) return;
    lastCanvasKey = renderKey;
    lastCanvasWidth = vw;

    canvas.width = targetW;
    canvas.height = targetH;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const { base, smokeA, smokeB, star } = theme.art;
    const seedMap = { vortex: 4109, moonveil: 8821, incense: 6517, mountainMist: 2903, silkVeil: 7433, rainMist: 5189 };
    const seed = (seedMap[bgMode] || 4109) + settings.theme.length * 73;
    const fbm = createNoise2D(seed);
    const rand = mulberry32(seed + 911);

    const nw = 156;
    const nh = Math.max(156, Math.round((nw * targetH) / targetW));
    const off = document.createElement('canvas');
    off.width = nw;
    off.height = nh;
    const octx = off.getContext('2d');
    const imgData = octx.createImageData(nw, nh);
    const data = imgData.data;

    for (let y = 0; y < nh; y++) {
      const ny = y / nh;
      const dy = (ny - 0.57) * 1.52;
      for (let x = 0; x < nw; x++) {
        const nx = x / nw;
        const dx = (nx - 0.5) * (nw / nh) * 1.35;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const wx = fbm(nx * 2.5 + 1.3, ny * 2.5 + 0.7);
        const wy = fbm(nx * 2.5 + 5.7, ny * 2.5 + 3.1);
        const swirl = fbm(nx * 3.1 + (wx - 0.5) * 2.6, ny * 3.1 + (wy - 0.5) * 2.6);
        const detail = fbm(nx * 6.8 + wy * 1.7, ny * 6.8 + wx * 1.7);

        let cloud = 0;
        let highlight = 0;
        if (bgMode === 'vortex') {
          const ring = Math.exp(-Math.pow((dist - 0.42) / 0.25, 2));
          const voidEye = Math.min(1, Math.max(0, (dist - 0.13) / 0.20));
          const outerFade = Math.max(0, 1 - Math.max(0, dist - 0.52) * 1.05);
          const wisp = Math.pow(Math.max(0, swirl * 0.78 + detail * 0.32 - 0.23), 1.3) * 3.6;
          cloud = wisp * (0.28 + ring * 1.5) * voidEye * (0.35 + outerFade * 0.65);
          const wingL = Math.exp(-((nx - 0.06) ** 2 / 0.09 + (ny - 0.24) ** 2 / 0.06));
          const wingR = Math.exp(-((nx - 0.94) ** 2 / 0.10 + (ny - 0.42) ** 2 / 0.07));
          const lowerArc = Math.exp(-((nx - 0.52) ** 2 / 0.14 + (ny - 0.76) ** 2 / 0.035));
          cloud += (wingL + wingR) * Math.max(0, swirl - 0.26) * 2.2 + lowerArc * Math.max(0, detail - 0.28) * 1.6;
          highlight = Math.pow(Math.min(1, cloud), 1.55);
        } else if (bgMode === 'moonveil') {
          const moonDist = Math.hypot((nx - 0.5) * 1.02, (ny - 0.22) * 1.48);
          const moonDisc = Math.exp(-moonDist * moonDist * 26.0);
          const moonHalo = Math.exp(-moonDist * moonDist * 3.8);
          const veil = Math.pow(Math.max(0, swirl * 0.84 + detail * 0.26 - 0.22), 1.28) * 2.5;
          cloud = moonHalo * 0.95 + veil * (0.68 - Math.abs(ny - 0.36) * 0.62);
          highlight = Math.min(1, moonDisc * 0.9 + Math.pow(Math.min(1, cloud), 1.7));
        } else if (bgMode === 'incense') {
          const curve = 0.5 + Math.sin(ny * 5.2 + 0.6) * 0.18 + (wx - 0.5) * 0.36;
          const ribbon = Math.exp(-Math.pow((nx - curve) / 0.26, 2));
          const vertical = Math.sin(Math.min(1, ny * 1.05) * Math.PI);
          const smoke = Math.pow(Math.max(0, swirl * 0.8 + detail * 0.28 - 0.23), 1.32) * 3.2;
          cloud = smoke * (0.18 + ribbon * 1.25) * (0.25 + vertical * 0.75);
          highlight = Math.pow(Math.min(1, cloud), 1.7);
        } else if (bgMode === 'mountainMist') {
          const fogBand = Math.exp(-Math.pow((ny - 0.62) / 0.24, 2));
          const upperMist = Math.exp(-Math.pow((ny - 0.26) / 0.22, 2)) * 0.45;
          const mist = Math.pow(Math.max(0, swirl * 0.82 + detail * 0.26 - 0.22), 1.25) * 2.6;
          cloud = mist * (0.15 + fogBand * 1.1 + upperMist);
          highlight = Math.pow(Math.min(1, cloud), 1.75);
        } else if (bgMode === 'silkVeil') {
          const diag = Math.abs((nx - 0.5) * 0.85 + (ny - 0.52) * 0.58 + (wx - 0.5) * 0.3);
          const ribbon = Math.exp(-diag * diag * 10.5);
          const wisp = Math.pow(Math.max(0, swirl * 0.78 + detail * 0.3 - 0.23), 1.3) * 3.1;
          cloud = wisp * (0.16 + ribbon * 1.35);
          highlight = Math.pow(Math.min(1, cloud), 1.65);
        } else {
          const strata = Math.exp(-Math.pow((ny - 0.34) / 0.26, 2)) + 0.55 * Math.exp(-Math.pow((ny - 0.72) / 0.22, 2));
          const mist = Math.pow(Math.max(0, swirl * 0.84 + detail * 0.24 - 0.24), 1.3) * 2.4;
          cloud = mist * (0.15 + strata * 0.9);
          highlight = Math.pow(Math.min(1, cloud), 1.8);
        }

        cloud = Math.min(1, Math.max(0, cloud));
        highlight = Math.min(1, Math.max(0, highlight));
        const grain = (rand() - 0.5) * (9 + cloud * 28);
        const idx = (y * nw + x) * 4;
        data[idx] = Math.min(255, Math.max(0, base[0] + (smokeB[0] - base[0]) * cloud * 0.9 + (smokeA[0] - smokeB[0]) * highlight + grain));
        data[idx + 1] = Math.min(255, Math.max(0, base[1] + (smokeB[1] - base[1]) * cloud * 0.9 + (smokeA[1] - smokeB[1]) * highlight + grain));
        data[idx + 2] = Math.min(255, Math.max(0, base[2] + (smokeB[2] - base[2]) * cloud * 0.9 + (smokeA[2] - smokeB[2]) * highlight + grain));
        data[idx + 3] = 255;
      }
    }

    octx.putImageData(imgData, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(off, 0, 0, targetW, targetH);

    const cx = targetW * 0.5;
    if (bgMode === 'vortex') {
      const cy = targetH * 0.57;
      const threadGrad = ctx.createLinearGradient(cx, targetH * 0.14, cx, cy);
      threadGrad.addColorStop(0, 'rgba(255,255,255,0)');
      threadGrad.addColorStop(0.55, `rgba(${star[0]}, ${star[1]}, ${star[2]}, 0.22)`);
      threadGrad.addColorStop(1, `rgba(${star[0]}, ${star[1]}, ${star[2]}, 0.65)`);
      ctx.save();
      ctx.strokeStyle = threadGrad;
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(cx - 2, targetH * 0.14);
      ctx.quadraticCurveTo(cx + 6, targetH * 0.35, cx, cy);
      ctx.stroke();
      ctx.restore();
      drawFourPointStar(ctx, cx, cy, Math.max(22, targetW * 0.05), Math.max(3.2, targetW * 0.008), `rgba(${star[0]}, ${star[1]}, ${star[2]}, 0.96)`, `rgba(${star[0]}, ${star[1]}, ${star[2]}, 0.62)`);
    } else if (bgMode === 'mountainMist') {
      for (let layer = 0; layer < 3; layer++) {
        const baseY = targetH * (0.68 + layer * 0.085);
        const amp = targetH * (0.075 - layer * 0.015);
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(0, targetH);
        for (let px = 0; px <= targetW; px += 16) {
          const t = px / targetW;
          const h = Math.sin(t * (3.6 + layer * 1.5) + layer * 2.1) * amp * 0.6 + Math.sin(t * (9.2 + layer * 3.1) + layer) * amp * 0.28 + (fbm(t * 5 + layer * 3, layer + 1.5) - 0.5) * amp;
          ctx.lineTo(px, baseY - h);
        }
        ctx.lineTo(targetW, targetH);
        ctx.closePath();
        const shade = 14 - layer * 4;
        ctx.fillStyle = `rgba(${base[0] + shade}, ${base[1] + shade + 2}, ${base[2] + shade + 1}, ${0.58 + layer * 0.16})`;
        ctx.fill();
        ctx.restore();
      }
    } else if (bgMode === 'rainMist') {
      ctx.save();
      ctx.lineWidth = 0.7;
      for (let i = 0; i < 75; i++) {
        const rx = rand() * targetW * 1.1;
        const ry = rand() * targetH;
        const len = 28 + rand() * 52;
        const rg = ctx.createLinearGradient(rx, ry, rx - len * 0.22, ry + len);
        rg.addColorStop(0, 'rgba(255,255,255,0)');
        rg.addColorStop(0.5, `rgba(${star[0]}, ${star[1]}, ${star[2]}, ${(0.06 + rand() * 0.13).toFixed(2)})`);
        rg.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.strokeStyle = rg;
        ctx.beginPath();
        ctx.moveTo(rx, ry);
        ctx.lineTo(rx - len * 0.22, ry + len);
        ctx.stroke();
      }
      ctx.restore();
    } else {
      drawFourPointStar(ctx, cx, bgMode === 'moonveil' ? targetH * 0.22 : targetH * 0.48, Math.max(15, targetW * 0.032), 2.5, `rgba(${star[0]}, ${star[1]}, ${star[2]}, 0.85)`, `rgba(${star[0]}, ${star[1]}, ${star[2]}, 0.40)`);
    }

    const starCount = bgMode === 'rainMist' ? 50 : 120;
    for (let i = 0; i < starCount; i++) {
      const sx = rand() * targetW;
      const sy = rand() * targetH;
      const r = rand() < 0.8 ? 0.65 + rand() * 0.8 : 1.15 + rand() * 0.95;
      ctx.fillStyle = `rgba(${star[0]}, ${star[1]}, ${star[2]}, ${(0.2 + rand() * 0.65).toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(sx, sy, r, 0, Math.PI * 2);
      ctx.fill();
    }

    const vig = ctx.createRadialGradient(targetW * 0.5, targetH * 0.5, Math.min(targetW, targetH) * 0.34, targetW * 0.5, targetH * 0.5, Math.max(targetW, targetH) * 0.85);
    vig.addColorStop(0, 'rgba(0,0,0,0)');
    vig.addColorStop(1, `rgba(${base[0]}, ${base[1]}, ${base[2]}, 0.50)`);
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, targetW, targetH);
  }

  /* =========================================================================
   * 5. TARGETED SHELL SYNC & HEADER "PLAYGROUND" BRANDING (EXCLUDES LEFT MENU!)
   * ========================================================================= */
  function forceTransparentInline(node) {
    if (!node || node === document.documentElement) return;
    if (node.getAttribute('data-nv-clear-bg') !== '1') {
      node.setAttribute('data-nv-clear-bg', '1');
      node.style.setProperty('background', 'transparent', 'important');
      node.style.setProperty('background-color', 'transparent', 'important');
      node.style.setProperty('background-image', 'none', 'important');
    }
  }

  function stripNativeBorderInline(node) {
    if (!node) return;
    node.style.setProperty('border', 'none', 'important');
    node.style.setProperty('border-radius', '0', 'important');
    node.style.setProperty('box-shadow', 'none', 'important');
    node.style.setProperty('outline', 'none', 'important');
  }

  function restoreOpaque(node) {
    if (!node || node.getAttribute('data-nv-clear-bg') !== '1') return;
    node.removeAttribute('data-nv-clear-bg');
    node.style.removeProperty('background');
    node.style.removeProperty('background-color');
    node.style.removeProperty('background-image');
  }

  function syncLeftMenuDrawer() {
    const drawers = document.querySelectorAll('ms-navbar, ms-left-nav, nav, mat-sidenav, mat-drawer, .mat-drawer');
    for (const d of drawers) {
      if (d.closest('#nocturne-ui-root, ms-chat-turn, [data-nv-composer="1"]')) continue;
      if (d.querySelector('ms-chat-turn, ms-playground, ms-chat-session')) continue;
      restoreOpaque(d);
      if (d.getAttribute('data-nv-nav-drawer') !== '1') d.setAttribute('data-nv-nav-drawer', '1');
    }
  }

  function syncHistoryPage() {
    if (!/\/(library|history|prompts\/?$)/i.test(location.pathname)) return;
    const h1s = document.querySelectorAll('h1, h2, .page-title, .library-title');
    for (const h of h1s) {
      if (h.closest('#nocturne-ui-root, [data-nv-nav-drawer="1"], nav, ms-navbar, mat-drawer, mat-sidenav')) continue;
      if (/^(history|my library)$/i.test((h.textContent || '').trim())) {
        h.setAttribute('data-nv-brand-title', '1');
      }
    }
    const cards = document.querySelectorAll('main mat-card, main [role="listitem"], main tr.mat-mdc-row, .prompt-card, .library-card');
    for (const c of cards) {
      if (c.getAttribute('data-nv-history-card') !== '1') {
        restoreOpaque(c);
        c.setAttribute('data-nv-history-card', '1');
      }
    }
    const inputs = document.querySelectorAll('main input[type="search"], main input[placeholder*="Search" i]');
    for (const inp of inputs) {
      const box = inp.closest('.search-bar, .search-container, mat-form-field, div') || inp.parentElement;
      if (box && box.getAttribute('data-nv-history-search') !== '1') {
        restoreOpaque(box);
        box.setAttribute('data-nv-history-search', '1');
      }
    }
  }

  const LEFT_MENU_EXCLUDE =
    '#nocturne-ui-root, ms-chat-turn, [data-nv-composer="1"], [data-nv-nav-drawer="1"], nav, aside, ms-navbar, ms-left-nav, mat-sidenav, mat-drawer, .mat-drawer, [role="navigation"], a';

  function tagHeaderBranding() {
    const candidates = document.querySelectorAll(
      'h1, h2, h3, [class*="header"] span, [class*="header"] div, [class*="toolbar"] span, [class*="toolbar"] div, [class*="title"], ms-header-root *, ms-toolbar *, header *'
    );
    for (const node of candidates) {
      if (node.children.length > 0) continue;
      if (node.closest(LEFT_MENU_EXCLUDE)) {
        if (node.hasAttribute('data-nv-brand-title')) node.removeAttribute('data-nv-brand-title');
        continue;
      }
      const txt = (node.textContent || '').trim();
      if (!txt || txt.length > 28) continue;

      if (/^playground$/i.test(txt)) {
        const r = node.getBoundingClientRect();
        if (r.top >= 0 && r.top < 110 && r.width > 0) {
          if (node.getAttribute('data-nv-brand-title') !== '1') node.setAttribute('data-nv-brand-title', '1');
        }
      } else if (/^\d[\d,.]*\s*tokens?$/i.test(txt)) {
        const r = node.getBoundingClientRect();
        if (r.top >= 0 && r.top < 120 && r.width > 0) {
          if (node.getAttribute('data-nv-token-label') !== '1') node.setAttribute('data-nv-token-label', '1');
        }
      }
    }
  }

  function findComposerTextarea() {
    const candidates = document.querySelectorAll('ms-prompt-box textarea, footer textarea, ms-autosize-textarea textarea');
    for (const ta of candidates) {
      if (!ta.closest('ms-chat-turn, ms-system-instructions, .cdk-overlay-container, #nocturne-ui-root, [data-nv-nav-drawer="1"]')) {
        return ta;
      }
    }
    return null;
  }

  function tagPromptComposer() {
    const textarea = findComposerTextarea();
    if (!textarea) return;
    const runBtn = findRunButton();

    let composer = null;
    if (runBtn) {
      const ancestors = new Set();
      let cur = textarea.parentElement;
      while (cur && cur !== document.body) {
        ancestors.add(cur);
        cur = cur.parentElement;
      }
      cur = runBtn.parentElement;
      while (cur && cur !== document.body) {
        if (ancestors.has(cur)) {
          const rect = cur.getBoundingClientRect();
          if (rect.height > 40 && rect.height < window.innerHeight * 0.45) composer = cur;
          break;
        }
        cur = cur.parentElement;
      }
    }
    if (!composer) {
      composer = textarea.closest('.prompt-input-wrapper-container, .prompt-input-wrapper, .input-wrapper, ms-prompt-box') || textarea.parentElement;
    }
    if (!composer || composer === document.body || composer.closest('ms-chat-turn')) return;

    if (composer.getAttribute('data-nv-composer') !== '1') {
      document.querySelectorAll('[data-nv-composer="1"]').forEach((old) => {
        if (old !== composer) old.removeAttribute('data-nv-composer');
      });
      composer.setAttribute('data-nv-composer', '1');
      restoreOpaque(composer);
      stripNativeBorderInline(composer);
    }

    let outer = composer.parentElement;
    for (let i = 0; i < 3 && outer && outer !== document.body; i++) {
      if (outer.matches('ms-chat-session, ms-playground, main, ms-autoscroll-container')) break;
      if (outer.getAttribute('data-nv-composer-outer') !== '1') {
        const r = outer.getBoundingClientRect();
        if (r.height > window.innerHeight * 0.5) break;
        outer.setAttribute('data-nv-composer-outer', '1');
        forceTransparentInline(outer);
        stripNativeBorderInline(outer);
      }
      outer = outer.parentElement;
    }

    if (!composer.querySelector(':scope > .nv-composer-ornament')) {
      composer.prepend(buildComposerOrnament());
    }

    let inner = textarea.parentElement;
    while (inner && inner !== composer && inner !== document.body) {
      if (inner.getAttribute('data-nv-composer-inner') !== '1') {
        inner.setAttribute('data-nv-composer-inner', '1');
        stripNativeBorderInline(inner);
      }
      inner = inner.parentElement;
    }
  }

  function clearOpaqueShellContainers() {
    if (!document.body) return;
    forceTransparentInline(document.body);

    const anchors = document.querySelectorAll(
      'ms-autoscroll-container, ms-chat-session, [data-nv-composer="1"], ms-prompt-box, ms-playground, main'
    );
    for (const anchor of anchors) {
      let cur = anchor.matches('[data-nv-composer="1"]') ? anchor.parentElement : anchor;
      while (cur && cur !== document.body && cur !== document.documentElement) {
        if (!cur.matches('ms-chat-turn, [data-nv-composer="1"], [data-nv-nav-drawer="1"], header, ms-header-root, ms-toolbar')) {
          forceTransparentInline(cur);
        }
        cur = cur.parentElement;
      }
    }

    const scroller = document.querySelector('ms-autoscroll-container');
    if (scroller) {
      if (scroller.scrollLeft !== 0) scroller.scrollLeft = 0;
      bindScrollTracking(scroller);
    }
  }

  /* =========================================================================
   * 6. EDIT TEXTAREA AUTO-FIT & STICKY TURN TOOLBAR
   * ========================================================================= */
  function resizeEditTextarea(ta) {
    if (!ta || !ta.isConnected) return;
    ta.style.setProperty('height', 'auto', 'important');
    const maxH = Math.round(window.innerHeight * 0.54);
    const desired = Math.min(Math.max(ta.scrollHeight + 8, 120), maxH);
    ta.style.setProperty('height', `${desired}px`, 'important');
  }

  function syncEditTextareas() {
    const activeTas = document.querySelectorAll('ms-chat-turn textarea');
    const editingTurns = new Set();

    for (const ta of activeTas) {
      const turn = ta.closest('ms-chat-turn');
      if (!turn) continue;
      editingTurns.add(turn);
      if (turn.getAttribute('data-nv-editing') !== '1') turn.setAttribute('data-nv-editing', '1');

      const host = ta.closest('ms-autosize-textarea');
      if (host && host.getAttribute('data-nv-edit-host') !== '1') host.setAttribute('data-nv-edit-host', '1');

      if (ta.getAttribute('data-nv-edit-ta') !== '1') {
        ta.setAttribute('data-nv-edit-ta', '1');
        ta.removeAttribute('rows');
        ta.addEventListener('input', () => resizeEditTextarea(ta));
        requestAnimationFrame(() => resizeEditTextarea(ta));
        setTimeout(() => resizeEditTextarea(ta), 100);
      }
    }

    document.querySelectorAll('ms-chat-turn[data-nv-editing="1"]').forEach((t) => {
      if (!editingTurns.has(t)) t.removeAttribute('data-nv-editing');
    });
  }

  function ensureTurnIntersectionObserver() {
    if (turnIO || typeof IntersectionObserver !== 'function') return;
    turnIO = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const t = entry.target;
          if (entry.isIntersecting) {
            visibleTurns.add(t);
            t.setAttribute('data-nv-inview', '1');
          } else {
            visibleTurns.delete(t);
            if (t !== activeTappedTurn && !t.hasAttribute('data-nv-editing')) t.removeAttribute('data-nv-inview');
          }
        }
        updateFloatingTurnActions();
      },
      { rootMargin: '120px 0px' }
    );
  }

  function findTurnActionBar(turnEl) {
    if (!turnEl) return null;
    const direct = turnEl.querySelector('ms-chat-turn-options, .actions-hover-wrapper, .turn-options, .turn-actions');
    if (direct) return direct;

    const btn = turnEl.querySelector(
      'button[aria-label*="Edit" i], button[aria-label*="Rerun" i], button[aria-label*="Open options" i], button[aria-label*="More options" i], button[aria-haspopup="menu"]'
    );
    if (!btn || btn.classList.contains('nv-thought-dismiss')) return null;

    let bar = btn.parentElement;
    for (let i = 0; i < 4 && bar && bar !== turnEl; i++) {
      if (bar.querySelectorAll('button').length >= 2) {
        const r = bar.getBoundingClientRect();
        if (r.height > 20 && r.height < 64 && r.width < 260) return bar;
      }
      bar = bar.parentElement;
    }
    return btn.parentElement && btn.parentElement !== turnEl ? btn.parentElement : null;
  }

  function resetFloatedActionBar(bar) {
    if (!bar) return;
    bar.dataset.nvShiftY = '0';
    bar.style.removeProperty('transform');
    bar.removeAttribute('data-nv-floated-bar');
    floatedActionsSet.delete(bar);
  }

  function updateFloatingTurnActions() {
    if (isRealDeleting) return;
    const header = document.querySelector('ms-header-root, header, ms-toolbar');
    const desiredTop = header ? Math.min(Math.max(Math.round(header.getBoundingClientRect().bottom + 8), 54), 108) : 68;
    const keepFloated = new Set();

    for (const turn of visibleTurns) {
      if (!turn.isConnected) { visibleTurns.delete(turn); continue; }
      const role = turn.getAttribute('data-nv-role');
      if (role !== 'model' && role !== 'user') continue;

      const rect = turn.getBoundingClientRect();
      if (rect.top >= desiredTop - 16 || rect.bottom <= desiredTop + 72) continue;

      const bar = findTurnActionBar(turn);
      if (!bar) continue;

      const curShift = parseFloat(bar.dataset.nvShiftY || '0') || 0;
      const barRect = bar.getBoundingClientRect();
      if (barRect.height === 0) continue;

      const naturalTop = barRect.top - curShift;
      const maxShift = Math.round(rect.bottom - barRect.height - 24 - naturalTop);
      const neededShift = Math.max(0, Math.min(Math.round(desiredTop - naturalTop), maxShift));

      if (neededShift > 6) {
        bar.dataset.nvShiftY = String(neededShift);
        bar.setAttribute('data-nv-floated-bar', '1');
        bar.style.setProperty('transform', `translate3d(0, ${neededShift}px, 0)`, 'important');
        floatedActionsSet.add(bar);
        keepFloated.add(bar);
      }
    }

    for (const bar of Array.from(floatedActionsSet)) {
      if (!keepFloated.has(bar) || !bar.isConnected) resetFloatedActionBar(bar);
    }
  }

  /* =========================================================================
   * 7. GOOGLE FONTS & PAGE STYLESHEET (FIXED 16px SPECIFICITY ANTI-ZOOM!)
   * ========================================================================= */
  function ensureFontsLoaded() {
    if (document.getElementById('nv-google-fonts')) return;
    const head = document.head || document.documentElement;
    if (!head) return;

    const pre1 = document.createElement('link');
    pre1.rel = 'preconnect';
    pre1.href = 'https://fonts.googleapis.com';
    const pre2 = document.createElement('link');
    pre2.rel = 'preconnect';
    pre2.href = 'https://fonts.gstatic.com';
    pre2.crossOrigin = 'anonymous';
    const link = document.createElement('link');
    link.id = 'nv-google-fonts';
    link.rel = 'stylesheet';
    link.href =
      'https://fonts.googleapis.com/css2?' +
      'family=Be+Vietnam+Pro:ital,wght@0,400;0,500;0,600;1,400&' +
      'family=Cinzel:wght@500;600&' +
      'family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500;1,600&' +
      'family=EB+Garamond:ital,wght@0,400;0,500;0,600;1,400&' +
      'family=Literata:ital,opsz,wght@0,7..72,400;0,7..72,500;0,7..72,600;1,7..72,400&' +
      'family=Lora:ital,wght@0,400;0,500;0,600;1,400&' +
      'family=Merriweather:ital,wght@0,400;0,700;1,400&' +
      'family=Playfair+Display:ital,wght@0,500;0,600;1,500;1,600&' +
      'family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,500;0,8..60,600;1,8..60,400&' +
      'display=swap';
    head.appendChild(pre1);
    head.appendChild(pre2);
    head.appendChild(link);
  }

  const PAGE_CSS = `
:root {
  --nv-ui-font: 'Be Vietnam Pro', -apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI', sans-serif;
}

@keyframes nvStarTwinkle {
  0%, 100% { opacity: 0.28; transform: scale(0.8); }
  50% { opacity: 0.95; transform: scale(1.12); }
}

@keyframes nvRunPulse {
  0%, 100% { opacity: 0.35; transform: scale(0.85); }
  50% { opacity: 1; transform: scale(1.15); }
}

html {
  background-color: var(--nv-bg) !important;
  color: var(--nv-text) !important;
  color-scheme: dark !important;
  overflow-x: clip !important;
  max-width: 100vw !important;
}

body {
  background: transparent !important;
  background-color: transparent !important;
  color: var(--nv-text) !important;
  overflow-x: clip !important;
  max-width: 100vw !important;
}

ms-chat-session,
ms-autoscroll-container,
.chat-session-content,
.turn-list,
ms-chunk-editor {
  overflow-x: clip !important;
  max-width: 100% !important;
  box-sizing: border-box !important;
}

ms-autoscroll-container {
  touch-action: pan-y !important;
  overscroll-behavior-x: none !important;
}

html.nv-dot-rail-on ms-autoscroll-container,
html.nv-dot-rail-on .chat-session-content {
  scrollbar-width: none !important;
}
html.nv-dot-rail-on ms-autoscroll-container::-webkit-scrollbar,
html.nv-dot-rail-on .chat-session-content::-webkit-scrollbar {
  width: 0 !important;
  height: 0 !important;
  display: none !important;
}

#nv-bg-layer {
  position: fixed !important;
  inset: 0 !important;
  width: 100vw !important;
  height: 100vh !important;
  height: 100dvh !important;
  z-index: 0 !important;
  pointer-events: none !important;
  background-color: var(--nv-bg) !important;
  overflow: hidden !important;
}

#nv-bg-canvas,
#nv-bg-url-img {
  position: absolute !important;
  inset: 0 !important;
  width: 100% !important;
  height: 100% !important;
  object-fit: cover !important;
  opacity: var(--nv-bg-opacity, 0.94) !important;
  display: block;
}

body > *:not(#nv-bg-layer):not(#nocturne-ui-root):not(.cdk-overlay-container) {
  position: relative;
  z-index: 1;
}

html body [data-nv-clear-bg="1"],
html body app-root,
html body ms-app,
html body .mat-app-background,
html body .mat-drawer-container,
html body .mat-drawer-content,
html body mat-sidenav-container,
html body mat-sidenav-content,
html body ms-playground,
html body ms-chat-session,
html body ms-autoscroll-container,
html body main {
  background: transparent !important;
  background-color: transparent !important;
  background-image: none !important;
}

ms-header-root,
ms-toolbar,
header,
.toolbar-container,
.page-header {
  background-color: rgba(var(--nv-paper-rgb), 0.40) !important;
  border-bottom: 1px solid var(--nv-border-subtle) !important;
}

[data-nv-brand-title="1"] {
  font-family: var(--nv-title-font, 'Playfair Display', Georgia, serif) !important;
  font-style: var(--nv-title-style, italic) !important;
  font-weight: var(--nv-title-weight, 500) !important;
  font-size: var(--nv-title-size, 22px) !important;
  letter-spacing: var(--nv-title-spacing, 0.02em) !important;
  line-height: 1.08 !important;
  color: var(--nv-text-strong) !important;
  text-shadow: 0 1px 12px rgba(0, 0, 0, 0.4);
}

[data-nv-token-label="1"] {
  font-family: var(--nv-ui-font) !important;
  font-size: 10.5px !important;
  letter-spacing: 0.04em !important;
  color: var(--nv-text-muted) !important;
  opacity: 0.84 !important;
}

/* Solid Left Menu & Settings Drawer */
[data-nv-nav-drawer="1"],
ms-navbar,
ms-left-nav,
ms-right-side-panel,
ms-run-settings,
mat-sidenav,
mat-drawer,
.mat-drawer {
  background-color: var(--nv-surface) !important;
  background-image: linear-gradient(180deg, rgba(var(--nv-paper-rgb), 0.98) 0%, var(--nv-surface) 100%) !important;
  border-right: 1px solid var(--nv-border) !important;
  border-color: var(--nv-border) !important;
  box-shadow: 12px 0 36px rgba(0, 0, 0, 0.65) !important;
  color: var(--nv-text) !important;
}

[data-nv-nav-drawer="1"] a,
[data-nv-nav-drawer="1"] button,
ms-navbar a,
ms-navbar button {
  color: var(--nv-text) !important;
  border-radius: 10px !important;
}

[data-nv-nav-drawer="1"] a.active,
[data-nv-nav-drawer="1"] .active,
[data-nv-nav-drawer="1"] [aria-current="page"],
ms-navbar a.active,
ms-navbar [aria-current="page"] {
  background-color: var(--nv-accent-soft) !important;
  border: 1px solid var(--nv-border) !important;
  color: var(--nv-text-strong) !important;
}

.mat-mdc-menu-panel,
.mat-mdc-dialog-surface,
.mat-mdc-select-panel,
.mat-mdc-autocomplete-panel,
.cdk-overlay-pane .mat-mdc-card,
ms-model-selector-panel {
  background-color: var(--nv-surface-elevated) !important;
  border: 1px solid var(--nv-border) !important;
  color: var(--nv-text) !important;
}

/* History Page */
[data-nv-history-card="1"] {
  background-color: rgba(var(--nv-paper-rgb), calc(var(--nv-paper-alpha) + 0.14)) !important;
  border: 1px solid var(--nv-border) !important;
  border-radius: 12px !important;
  box-shadow: inset 0 1px 0 0 var(--nv-edge-glow), 0 8px 24px rgba(0, 0, 0, 0.30) !important;
}
[data-nv-history-search="1"] {
  background-color: rgba(var(--nv-composer-rgb), 0.72) !important;
  border: 1px solid var(--nv-border) !important;
  border-radius: 12px !important;
}
[data-nv-history-search="1"] input {
  color: var(--nv-text-strong) !important;
  background: transparent !important;
  font-size: 16px !important;
}

::-webkit-scrollbar { width: 4px; height: 4px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: var(--nv-border); border-radius: 999px; }
::selection { background: var(--nv-accent-soft); color: var(--nv-text-strong); }
.disclaimer, ms-disclaimer { opacity: 0.42 !important; font-size: 11px !important; }

/* =========================================================================
 * WIDER CENTER-LOCKED CELESTIAL READING FRAME
 * ========================================================================= */
ms-chat-turn {
  display: block !important;
  position: relative !important;
  width: calc(100% - 28px) !important;
  max-width: var(--nv-max-width) !important;
  margin-left: auto !important;
  margin-right: auto !important;
  box-sizing: border-box !important;
  overflow-x: clip !important;
  overflow-y: visible !important;
}

@media (max-width: 640px) {
  ms-chat-turn {
    width: calc(100% - 14px) !important;
    max-width: calc(100vw - 14px) !important;
  }
  html.nv-dot-rail-on ms-chat-turn {
    width: calc(100% - 22px) !important;
    max-width: calc(100vw - 22px) !important;
    margin-left: 6px !important;
    margin-right: 16px !important;
  }
}

ms-chat-turn .chat-turn-container,
ms-chat-turn .model-prompt-container,
ms-chat-turn .user-prompt-container,
ms-chat-turn .turn-content,
ms-chat-turn .turn-wrapper,
ms-chat-turn .virtual-scroll-container,
ms-chat-turn[data-nv-role="user"] .user-prompt-container > div {
  background: transparent !important;
  background-color: transparent !important;
  border: none !important;
  box-shadow: none !important;
  padding-left: 0 !important;
  padding-right: 0 !important;
  margin-left: 0 !important;
  margin-right: 0 !important;
  max-width: 100% !important;
  min-width: 0 !important;
  width: 100% !important;
  box-sizing: border-box !important;
  overflow: visible !important;
}

[data-nv-floated-bar="1"] {
  position: relative !important;
  z-index: 40 !important;
  opacity: 1 !important;
  pointer-events: auto !important;
}

ms-chat-turn[data-nv-tapped="1"] ms-chat-turn-options,
ms-chat-turn[data-nv-tapped="1"] .actions-hover-wrapper,
ms-chat-turn[data-nv-tapped="1"] [data-nv-floated-bar="1"] {
  opacity: 1 !important;
  visibility: visible !important;
  pointer-events: auto !important;
}

ms-chat-turn ms-cmark-node,
ms-chat-turn p {
  max-width: 100% !important;
  min-width: 0 !important;
  overflow-wrap: anywhere !important;
  word-break: break-word !important;
  box-sizing: border-box !important;
}

ms-chat-turn[data-nv-role="model"] {
  background-color: rgba(var(--nv-paper-rgb), var(--nv-paper-alpha)) !important;
  border: 1px solid var(--nv-border) !important;
  border-radius: 13px !important;
  padding: 50px 22px 24px !important;
  margin-top: 12px !important;
  margin-bottom: 12px !important;
  box-shadow:
    inset 0 0 0 4px rgba(var(--nv-paper-rgb), 0.22),
    inset 0 0 0 5px var(--nv-border-subtle),
    inset 0 1px 0 0 var(--nv-edge-glow),
    0 10px 28px rgba(0, 0, 0, 0.34) !important;
}

html:not(.nv-show-stats):not(.nv-show-numbers) ms-chat-turn[data-nv-role="model"] {
  padding-top: 16px !important;
}

ms-chat-turn[data-nv-role="model"]::after {
  content: '✦';
  position: absolute;
  bottom: 6px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 9px;
  line-height: 1;
  color: var(--nv-accent);
  opacity: 0.50;
  pointer-events: none;
  user-select: none;
}

@media (max-width: 640px) {
  ms-chat-turn[data-nv-role="model"] { padding: 48px 15px 22px !important; }
  html:not(.nv-show-stats):not(.nv-show-numbers) ms-chat-turn[data-nv-role="model"] { padding-top: 14px !important; }
}

.nv-output-meta {
  position: absolute;
  top: 12px;
  left: 22px;
  right: 22px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 0 0 8px 0;
  border-bottom: 1px solid var(--nv-border-subtle);
  pointer-events: none;
  user-select: none;
  -webkit-user-select: none;
  z-index: 2;
}
@media (max-width: 640px) { .nv-output-meta { left: 15px; right: 15px; } }

.nv-meta-stats {
  display: inline-flex;
  align-items: center;
  padding: 3px 9px;
  border-radius: 999px;
  border: 1px dashed var(--nv-border);
  background: rgba(var(--nv-composer-rgb), 0.42);
  font-family: var(--nv-ui-font);
  font-size: 10.5px;
  letter-spacing: 0.02em;
  color: var(--nv-text-muted);
  line-height: 1.2;
}
.nv-meta-stats::before { content: attr(data-stats); }

.nv-meta-num {
  display: inline-flex;
  align-items: center;
  padding: 3px 10px;
  border-radius: 999px;
  border: 1px solid var(--nv-border);
  background: var(--nv-accent-soft);
  font-family: var(--nv-font-family);
  font-style: italic;
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.08em;
  color: var(--nv-accent);
  line-height: 1.2;
  margin-left: auto;
}
.nv-meta-num::before { content: '✦ ' attr(data-num); }

html:not(.nv-show-stats) .nv-meta-stats { display: none !important; }
html:not(.nv-show-numbers) .nv-meta-num { display: none !important; }
html:not(.nv-show-stats):not(.nv-show-numbers) .nv-output-meta { display: none !important; }
html:not(.nv-show-stats).nv-show-numbers .nv-output-meta { justify-content: center; }
html:not(.nv-show-stats).nv-show-numbers .nv-meta-num { margin-left: 0; }

/* User Input Turn */
ms-chat-turn[data-nv-role="user"] {
  background-color: rgba(var(--nv-user-rgb), calc(var(--nv-paper-alpha) + 0.12)) !important;
  border: 1px solid var(--nv-border) !important;
  border-left: 2px solid var(--nv-accent) !important;
  border-radius: 10px !important;
  padding: 10px 14px 12px !important;
  margin-top: 10px !important;
  margin-bottom: 10px !important;
  box-shadow: inset 0 1px 0 0 var(--nv-edge-glow) !important;
}
ms-chat-turn[data-nv-role="user"]::before {
  content: '✦  LỜI DẪN';
  display: block;
  font-family: var(--nv-ui-font);
  font-size: 9px;
  font-weight: 500;
  letter-spacing: 0.16em;
  color: var(--nv-accent);
  opacity: 0.65;
  margin-bottom: 5px;
  pointer-events: none;
  user-select: none;
}
ms-chat-turn[data-nv-role="user"] p,
ms-chat-turn[data-nv-role="user"] ms-cmark-node {
  font-family: var(--nv-ui-font) !important;
  font-size: calc(var(--nv-font-size) * 0.92) !important;
  line-height: 1.55 !important;
  color: var(--nv-text) !important;
  text-indent: 0 !important;
  text-align: left !important;
}

ms-chat-turn[data-nv-role="thought"] {
  background-color: rgba(var(--nv-paper-rgb), calc(var(--nv-paper-alpha) * 0.72)) !important;
  border: 1px dashed var(--nv-border) !important;
  border-radius: 10px !important;
  padding: 6px 14px !important;
  margin-top: 8px !important;
  margin-bottom: 6px !important;
}

/* Tight Multi-line Edit Fix + High-Specificity iOS 16px Anti-Zoom Lock */
ms-chat-turn[data-nv-editing="1"],
ms-chat-turn[data-nv-deleting="1"],
ms-chat-turn[data-nv-inview="1"],
ms-chat-turn[data-nv-tapped="1"],
html.nv-perf-mode ms-chat-turn[data-nv-editing="1"],
html.nv-perf-mode ms-chat-turn[data-nv-deleting="1"],
html.nv-perf-mode ms-chat-turn[data-nv-inview="1"],
html.nv-perf-mode ms-chat-turn[data-nv-tapped="1"],
html.nv-perf-mode ms-chat-turn:last-of-type,
html.nv-perf-mode ms-chat-turn:has(textarea) {
  content-visibility: visible !important;
  contain: none !important;
}

ms-chat-turn ms-autosize-textarea::before,
ms-chat-turn ms-autosize-textarea::after,
ms-chat-turn [data-nv-edit-host="1"]::before,
ms-chat-turn [data-nv-edit-host="1"]::after,
ms-chat-turn ms-autosize-textarea .mirror,
ms-chat-turn ms-autosize-textarea [aria-hidden="true"] {
  content: none !important;
  display: none !important;
  height: 0 !important;
}

ms-chat-turn [data-nv-edit-host="1"],
ms-chat-turn ms-autosize-textarea {
  display: block !important;
  width: 100% !important;
  height: auto !important;
  min-height: 0 !important;
  max-height: none !important;
  overflow: visible !important;
}

ms-chat-turn textarea[data-nv-edit-ta="1"],
ms-chat-turn textarea {
  display: block !important;
  width: 100% !important;
  min-height: 120px !important;
  max-height: 54vh !important;
  padding: 12px 13px 14px !important;
  margin-top: 38px !important;
  margin-bottom: 4px !important;
  box-sizing: border-box !important;
  white-space: pre-wrap !important;
  word-break: break-word !important;
  overflow-y: auto !important;
  resize: vertical !important;
  background-color: rgba(var(--nv-composer-rgb), 0.88) !important;
  border: 1px solid var(--nv-border) !important;
  border-radius: 10px !important;
  font-family: var(--nv-font-family) !important;
  font-size: var(--nv-font-size) !important;
  line-height: var(--nv-line-height) !important;
  letter-spacing: var(--nv-letter-spacing) !important;
  color: var(--nv-text-strong) !important;
  caret-color: var(--nv-accent) !important;
  outline: none !important;
}
ms-chat-turn textarea:focus { border-color: var(--nv-accent) !important; }

/* STRICT HIGH-SPECIFICITY 16px ON MOBILE INPUTS/TEXTAREAS (BEATS [data-nv-edit-ta="1"]!) */
@media (max-width: 768px) {
  html body ms-chat-turn textarea[data-nv-edit-ta="1"],
  html body ms-chat-turn textarea,
  html body [data-nv-composer="1"] textarea,
  html body textarea,
  html body input[type="text"],
  html body input[type="search"],
  html body input[type="url"] {
    font-size: 16px !important;
  }
}

/* Novel Prose Typography (Icon-Safe) */
ms-chat-turn[data-nv-role="model"] ms-cmark-node,
ms-chat-turn[data-nv-role="model"] ms-cmark-node p,
ms-chat-turn[data-nv-role="model"] ms-cmark-node li,
ms-chat-turn[data-nv-role="model"] ms-cmark-node blockquote,
ms-chat-turn[data-nv-role="model"] .model-prompt-container p,
ms-chat-turn[data-nv-role="model"] .turn-content p {
  font-family: var(--nv-font-family) !important;
  font-size: var(--nv-font-size) !important;
  line-height: var(--nv-line-height) !important;
  letter-spacing: var(--nv-letter-spacing) !important;
  color: var(--nv-text) !important;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
}
ms-chat-turn[data-nv-role="model"] p {
  text-align: var(--nv-text-align) !important;
  margin-top: 0 !important;
  margin-bottom: var(--nv-para-gap) !important;
  hyphens: auto;
}
html.nv-text-indent ms-chat-turn[data-nv-role="model"] p { text-indent: 1.65em !important; }
ms-chat-turn[data-nv-role="model"] p:last-child { margin-bottom: 0.2em !important; }
ms-chat-turn[data-nv-role="model"] strong { color: var(--nv-text-strong) !important; font-weight: 600 !important; }
ms-chat-turn[data-nv-role="model"] em {
  color: color-mix(in srgb, var(--nv-text) 84%, var(--nv-accent) 16%) !important;
  font-style: italic !important;
}
ms-chat-turn[data-nv-role="model"] blockquote {
  margin: 1.1em 0 !important;
  padding: 0.6em 1.05em !important;
  border-left: 2px solid var(--nv-accent) !important;
  background: var(--nv-accent-soft) !important;
  border-radius: 0 8px 8px 0 !important;
}
ms-chat-turn[data-nv-role="model"] blockquote p { text-indent: 0 !important; }
ms-chat-turn[data-nv-role="model"] hr {
  border: none !important;
  height: 1px !important;
  width: 44% !important;
  margin: 1.5em auto !important;
  background: linear-gradient(90deg, transparent, var(--nv-accent), transparent) !important;
  opacity: 0.35 !important;
}

pre, code, kbd {
  font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace !important;
  letter-spacing: normal !important;
  text-indent: 0 !important;
}

[data-nv-thought-block="1"] { position: relative !important; border-radius: 8px !important; }
[data-nv-thought-hidden="1"] { display: none !important; content-visibility: hidden !important; contain: strict !important; }
.nv-thought-dismiss {
  position: absolute;
  top: 7px;
  right: 12px;
  z-index: 12;
  width: 24px;
  height: 24px;
  padding: 0;
  border: 1px solid var(--nv-border);
  border-radius: 6px;
  background: rgba(var(--nv-composer-rgb), 0.85);
  color: var(--nv-text-muted);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  opacity: 0.72;
}
.nv-thought-dismiss:hover { opacity: 1; color: var(--nv-text-strong); border-color: var(--nv-accent); }
html:not(.nv-inline-thought-btn) .nv-thought-dismiss { display: none !important; }

/* =========================================================================
 * FRAMELESS CELESTIAL NOCTURNE COMPOSER & SMART RUNNING-STATE RUN BUTTON
 * ========================================================================= */
ms-prompt-box,
.prompt-box-container,
.prompt-input-wrapper-container,
.prompt-input-wrapper,
.bottom-input-container,
[data-nv-composer-outer="1"],
[data-nv-composer-inner="1"] {
  background: transparent !important;
  background-color: transparent !important;
  border: none !important;
  outline: none !important;
  box-shadow: none !important;
  border-radius: 0 !important;
}

[data-nv-composer="1"] {
  position: relative !important;
  padding-top: 28px !important;
  background: linear-gradient(
    180deg,
    transparent 0%,
    rgba(var(--nv-paper-rgb), 0.24) 36%,
    rgba(var(--nv-paper-rgb), 0.54) 100%
  ) !important;
  border: none !important;
  outline: none !important;
  border-radius: 0 !important;
  box-shadow: none !important;
  overflow: hidden !important;
}

[data-nv-composer="1"]::before {
  content: '';
  position: absolute;
  top: 4px;
  left: 4%;
  right: 4%;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--nv-accent), transparent);
  opacity: 0.45;
  pointer-events: none;
  z-index: 3;
  transition: opacity 180ms ease;
}
[data-nv-composer="1"]::after { content: none !important; }
[data-nv-composer="1"]:focus-within { border: none !important; box-shadow: none !important; }
[data-nv-composer="1"]:focus-within::before { opacity: 0.85; }
[data-nv-composer="1"] > :not(.nv-composer-ornament) { position: relative; z-index: 2; }

.nv-composer-ornament {
  position: absolute;
  inset: 0;
  pointer-events: none;
  user-select: none;
  z-index: 1;
  color: var(--nv-accent);
  overflow: hidden;
}

.nv-co-arch { position: absolute; top: 5px; left: 0; width: 100%; height: 28px; }
.nv-co-crown { position: absolute; top: 5px; left: 50%; transform: translateX(-50%); width: 214px; height: 42px; }
.nv-co-corner { position: absolute; width: 56px; height: 56px; }
.nv-co-tl { top: 4px; left: 0; }
.nv-co-tr { top: 4px; right: 0; }
.nv-co-bl { bottom: 0; left: 0; width: 58px; height: 58px; }

.nv-twinkle {
  transform-box: fill-box;
  transform-origin: center;
  animation: nvStarTwinkle 3.8s ease-in-out infinite;
}
.nv-tw-1 { animation-duration: 3.4s; animation-delay: 0s; }
.nv-tw-2 { animation-duration: 4.3s; animation-delay: 0.7s; }
.nv-tw-3 { animation-duration: 3.9s; animation-delay: 1.5s; }
.nv-tw-4 { animation-duration: 4.8s; animation-delay: 0.3s; }
.nv-tw-5 { animation-duration: 4.1s; animation-delay: 2.1s; }
.nv-tw-6 { animation-duration: 5.2s; animation-delay: 1.1s; }

[data-nv-composer="1"] textarea {
  font-family: var(--nv-font-family) !important;
  font-size: 16px !important;
  line-height: 1.5 !important;
  color: var(--nv-text-strong) !important;
  caret-color: var(--nv-accent) !important;
  background: transparent !important;
  border: none !important;
  text-shadow: 0 1px 6px rgba(0, 0, 0, 0.45);
}

[data-nv-composer="1"] textarea::placeholder {
  font-style: italic !important;
  color: var(--nv-text-muted) !important;
  opacity: 0.84 !important;
}

[data-nv-composer="1"] button:not(.run-button):not([aria-label*="Run"]):not([aria-label*="Stop"]) {
  border-color: var(--nv-border) !important;
  color: var(--nv-text-muted) !important;
  background-color: rgba(var(--nv-composer-rgb), 0.56) !important;
}

ms-run-button button,
button.run-button {
  border-radius: 999px !important;
  min-height: 36px !important;
  letter-spacing: 0.02em !important;
  transition: background-color 160ms ease, border-color 160ms ease, color 160ms ease, transform 120ms ease !important;
}

ms-run-button button:not([data-nv-run-running="1"]),
button.run-button:not([data-nv-run-running="1"]) {
  background-color: rgba(var(--nv-composer-rgb), 0.62) !important;
  color: var(--nv-accent) !important;
  border: 1px solid color-mix(in srgb, var(--nv-accent) 36%, var(--nv-border)) !important;
  box-shadow: inset 0 1px 0 var(--nv-edge-glow), 0 2px 12px rgba(0, 0, 0, 0.28) !important;
}

ms-run-button button:active,
button.run-button:active {
  transform: scale(0.97) !important;
}

ms-run-button button[disabled]:not([data-nv-run-running="1"]),
ms-run-button button[aria-disabled="true"]:not([data-nv-run-running="1"]),
button.run-button[disabled]:not([data-nv-run-running="1"]),
button.run-button[aria-disabled="true"]:not([data-nv-run-running="1"]) {
  opacity: 0.60 !important;
}

button[data-nv-run-custom="1"]:not([data-nv-run-running="1"]) {
  font-size: 0 !important;
  padding-left: 18px !important;
  padding-right: 18px !important;
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
}
button[data-nv-run-custom="1"]:not([data-nv-run-running="1"]) > *:not(.mat-mdc-button-touch-target) {
  display: none !important;
}
button[data-nv-run-custom="1"]:not([data-nv-run-running="1"])::after {
  content: attr(data-nv-run-text);
  font-family: var(--nv-font-family);
  font-size: 13.5px;
  font-weight: 500;
  font-style: italic;
  letter-spacing: 0.025em;
  line-height: 1;
  white-space: nowrap;
}

/* Run Button — Active Generating State */
button[data-nv-run-running="1"] {
  font-size: 0 !important;
  padding-left: 14px !important;
  padding-right: 16px !important;
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  gap: 7px !important;
  background-color: rgba(188, 128, 120, 0.16) !important;
  border: 1px solid rgba(214, 152, 144, 0.44) !important;
  color: #E7C3BE !important;
  box-shadow: inset 0 1px 0 rgba(242, 200, 194, 0.22), 0 2px 12px rgba(0, 0, 0, 0.30) !important;
  opacity: 1 !important;
}
button[data-nv-run-running="1"] > *:not(.mat-mdc-button-touch-target) {
  display: none !important;
}
button[data-nv-run-running="1"]::before {
  content: '';
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #E2AAA2;
  flex-shrink: 0;
  animation: nvRunPulse 1.4s ease-in-out infinite;
}
button[data-nv-run-running="1"]::after {
  content: attr(data-nv-running-text);
  font-family: var(--nv-font-family);
  font-size: 13px;
  font-weight: 500;
  font-style: italic;
  letter-spacing: 0.02em;
  line-height: 1;
  white-space: nowrap;
}

html.nv-dim-chrome ms-chat-turn:not([data-nv-tapped="1"]) ms-chat-turn-options,
html.nv-dim-chrome ms-chat-turn:not([data-nv-tapped="1"]) .turn-footer,
html.nv-dim-chrome ms-chat-turn:not([data-nv-tapped="1"]) .actions-hover-wrapper {
  opacity: 0.22 !important;
  transition: opacity 150ms ease !important;
}
html.nv-dim-chrome ms-chat-turn:hover ms-chat-turn-options,
html.nv-dim-chrome ms-chat-turn:hover .turn-footer,
html.nv-dim-chrome ms-chat-turn:hover .actions-hover-wrapper {
  opacity: 1 !important;
}

html.nv-perf-mode ms-chat-turn:not([data-nv-inview="1"]):not([data-nv-editing="1"]):not([data-nv-tapped="1"]):not(:last-of-type) {
  content-visibility: auto;
  contain-intrinsic-size: auto 420px;
  contain: layout style;
}
html.nv-perf-mode ms-chat-turn .mat-ripple,
html.nv-perf-mode ms-chat-turn .mat-mdc-button-ripple {
  display: none !important;
}
html.nv-perf-mode * {
  backdrop-filter: none !important;
  -webkit-backdrop-filter: none !important;
}
`;

  function injectBaseStyle() {
    if (document.getElementById('nv-page-style')) return;
    const styleEl = document.createElement('style');
    styleEl.id = 'nv-page-style';
    styleEl.textContent = PAGE_CSS;
    (document.head || document.documentElement).appendChild(styleEl);
  }

  function ensureBgLayer() {
    if (!document.body || document.getElementById('nv-bg-layer')) return;
    const canvas = document.createElement('canvas');
    canvas.id = 'nv-bg-canvas';
    const urlImg = document.createElement('img');
    urlImg.id = 'nv-bg-url-img';
    urlImg.alt = '';
    urlImg.style.display = 'none';
    urlImg.addEventListener('error', () => showToast('Link ảnh bị chặn, hãy tải ảnh từ máy'));
    const bg = document.createElement('div');
    bg.id = 'nv-bg-layer';
    bg.appendChild(canvas);
    bg.appendChild(urlImg);
    document.body.prepend(bg);
    renderBackground(true);
  }

  function applySettingsToPage(forceRedrawBg = false) {
    const theme = THEMES[settings.theme] || THEMES.lunarInk;
    const font = FONTS[settings.font] || FONTS.lora;
    const titleFont = TITLE_FONTS[settings.titleFont] || TITLE_FONTS.playfair;
    const root = document.documentElement;

    root.style.setProperty('--nv-bg', theme.vars.bg);
    root.style.setProperty('--nv-surface', theme.vars.surface);
    root.style.setProperty('--nv-surface-elevated', theme.vars.surfaceElevated);
    root.style.setProperty('--nv-paper-rgb', theme.vars.paperRgb);
    root.style.setProperty('--nv-user-rgb', theme.vars.userRgb);
    root.style.setProperty('--nv-composer-rgb', theme.vars.composerRgb);
    root.style.setProperty('--nv-paper-alpha', String(settings.paperOpacity));
    root.style.setProperty('--nv-text', theme.vars.text);
    root.style.setProperty('--nv-text-strong', theme.vars.textStrong);
    root.style.setProperty('--nv-text-muted', theme.vars.textMuted);
    root.style.setProperty('--nv-accent', theme.vars.accent);
    root.style.setProperty('--nv-accent-soft', theme.vars.accentSoft);
    root.style.setProperty('--nv-border', theme.vars.border);
    root.style.setProperty('--nv-border-subtle', theme.vars.borderSubtle);
    root.style.setProperty('--nv-edge-glow', theme.vars.edgeGlow);

    root.style.setProperty('--nv-font-family', font.stack);
    root.style.setProperty('--nv-title-font', titleFont.stack);
    root.style.setProperty('--nv-title-style', titleFont.style);
    root.style.setProperty('--nv-title-weight', titleFont.weight);
    root.style.setProperty('--nv-title-size', titleFont.size);
    root.style.setProperty('--nv-title-spacing', titleFont.spacing);

    root.style.setProperty('--nv-font-size', `${settings.fontSize}px`);
    root.style.setProperty('--nv-letter-spacing', `${settings.letterSpacing}em`);
    root.style.setProperty('--nv-line-height', String(settings.lineHeight));
    root.style.setProperty('--nv-para-gap', `${settings.paragraphGap}em`);
    root.style.setProperty('--nv-max-width', `${settings.maxWidth}px`);
    root.style.setProperty('--nv-text-align', settings.textAlign);
    root.style.setProperty('--nv-top-offset', `${settings.topOffset}px`);

    root.classList.toggle('nv-text-indent', !!settings.textIndent);
    root.classList.toggle('nv-show-numbers', !!settings.showNumbers);
    root.classList.toggle('nv-show-stats', !!settings.showOutputStats);
    root.classList.toggle('nv-dot-rail-on', !!settings.dotRail);
    root.classList.toggle('nv-perf-mode', !!settings.perfMode);
    root.classList.toggle('nv-inline-thought-btn', !!settings.inlineThoughtDismiss);
    root.classList.toggle('nv-dim-chrome', !!settings.dimChrome);

    lockIOSInputAutoZoom();
    syncLeftMenuDrawer();
    syncHistoryPage();
    tagHeaderBranding();
    tagPromptComposer();
    syncEditTextareas();
    clearOpaqueShellContainers();
    renderBackground(forceRedrawBg);
    updateRunButton();
    updatePlaceholder();
    updateOutputNumbersAndStats();
    updateFloatingTurnActions();
    syncThinkingBlocks();
    updateTriggerUI();
  }

  /* =========================================================================
   * 8. OUTPUT NUMBERING, CACHED TOKEN/WORD COUNTER, DOT RAIL & THINKING DELETE
   * ========================================================================= */
  function findThoughtElementInTurn(turnEl) {
    if (!turnEl) return null;
    const direct = turnEl.querySelector('ms-thought-chunk, .thought-container, .thoughts-container, [class*="thought-chunk"]');
    if (direct) return direct;

    const panels = turnEl.querySelectorAll('mat-expansion-panel');
    for (const panel of panels) {
      const header = panel.querySelector('mat-expansion-panel-header, .mat-expansion-panel-header');
      if (/(thoughts?|thinking|thought process|suy nghĩ|expand to view model thoughts)/i.test((header ? header.textContent : '').trim())) {
        return panel;
      }
    }

    const buttons = turnEl.querySelectorAll('button, .thought-header, span');
    for (const node of buttons) {
      if (node.children.length > 0 && node.tagName === 'SPAN') continue;
      const txt = (node.textContent || '').replace(/auto_awesome|keyboard_arrow_\w+|expand_\w+/gi, '').trim();
      if (/^(thoughts?|thinking(\.\.\.|…)?|suy nghĩ)$/i.test(txt)) {
        return node.closest('ms-thought-chunk, mat-expansion-panel, .turn-content, .chat-turn-container') || node;
      }
    }
    return null;
  }

  function isThoughtOnlyTurn(turnEl) {
    if (!turnEl) return false;
    if (turnEl.querySelector('[data-turn-role="User"], .chat-turn-container.user, .user-prompt-container, .role-user')) return false;
    const thoughtEl = findThoughtElementInTurn(turnEl);
    if (!thoughtEl) return false;
    const proseNodes = turnEl.querySelectorAll('ms-cmark-node, ms-text-chunk, p, textarea');
    for (const node of proseNodes) {
      if (thoughtEl.contains(node) || node.closest('ms-thought-chunk, .thought-container, .thoughts-container')) continue;
      if (node.tagName === 'TEXTAREA' || (node.textContent || '').trim().length > 0) return false;
    }
    return true;
  }

  function detectTurnRole(turnEl) {
    if (!turnEl || turnEl.closest('.cdk-overlay-container')) return null;
    if (turnEl.querySelector('[data-turn-role="User"], .chat-turn-container.user, .user-prompt-container, .role-user')) return 'user';
    if (isThoughtOnlyTurn(turnEl)) return 'thought';
    if (turnEl.querySelector('[data-turn-role="Model"], .chat-turn-container.model, .model-prompt-container, .role-model')) return 'model';
    const author = turnEl.querySelector('.author-label, .turn-role, .role-label');
    if (author) {
      const txt = (author.textContent || '').trim().toLowerCase();
      if (txt === 'user') return 'user';
      if (txt === 'model' || txt.includes('gemini')) return 'model';
    }
    if (turnEl.querySelector('.model-run-time-pill, button[aria-label*="Good response"], button[aria-label*="Rerun"]')) return 'model';
    return null;
  }

  function extractModelProseText(turnEl) {
    if (!turnEl) return '';
    const editTa = turnEl.querySelector('textarea');
    if (editTa) return editTa.value || '';
    const nodes = turnEl.querySelectorAll('ms-cmark-node, ms-text-chunk');
    if (nodes.length > 0) {
      let buf = '';
      for (const n of nodes) {
        if (n.closest('ms-thought-chunk, .thought-container, .thoughts-container, [data-nv-thought-block="1"]')) continue;
        if (n.tagName === 'MS-CMARK-NODE' && n.closest('ms-text-chunk')) continue;
        buf += ` ${n.textContent || ''}`;
      }
      return buf.trim();
    }
    const container = turnEl.querySelector('.model-prompt-container, .turn-content');
    return container ? (container.textContent || '').trim() : '';
  }

  function countWordsAndTokens(text) {
    const clean = (text || '').trim();
    if (!clean) return { words: 0, tokens: 0 };
    const words = clean.split(/\s+/).filter(Boolean).length;
    let nonAscii = 0;
    const sampleLen = Math.min(clean.length, 400);
    for (let i = 0; i < sampleLen; i++) if (clean.charCodeAt(i) > 127) nonAscii += 1;
    const isVi = nonAscii / sampleLen > 0.08;
    const byChars = Math.round(clean.length / (isVi ? 3.25 : 3.9));
    const byWords = Math.round(words * (isVi ? 1.38 : 1.30));
    return { words, tokens: Math.max(words, Math.round((byChars + byWords) / 2)) };
  }

  function syncOutputMetaHeader(turnEl, numberLabel, isLastModel) {
    let meta = turnEl.querySelector(':scope > .nv-output-meta');
    if (!meta) {
      const statsSpan = el('span', { className: 'nv-meta-stats', 'data-stats': '✦ ~0 tok · 0 words' });
      const numSpan = el('span', { className: 'nv-meta-num', 'data-num': numberLabel });
      meta = el('div', { className: 'nv-output-meta', 'aria-hidden': 'true' }, [statsSpan, numSpan]);
      turnEl.appendChild(meta);
    }

    const numSpan = meta.querySelector('.nv-meta-num');
    if (numSpan && numSpan.getAttribute('data-num') !== numberLabel) numSpan.setAttribute('data-num', numberLabel);

    const statsSpan = meta.querySelector('.nv-meta-stats');
    const needsCount =
      statsSpan &&
      settings.showOutputStats &&
      (isLastModel || !turnEl._nvCounted || turnEl.hasAttribute('data-nv-editing'));

    if (needsCount) {
      const prose = extractModelProseText(turnEl);
      const len = prose.length;
      if (turnEl._nvLastProseLen !== len) {
        turnEl._nvLastProseLen = len;
        const { words, tokens } = countWordsAndTokens(prose);
        const label = `✦ ~${tokens.toLocaleString('en-US')} tok · ${words.toLocaleString('en-US')} words`;
        if (statsSpan.getAttribute('data-stats') !== label) statsSpan.setAttribute('data-stats', label);
      }
      if (!isLastModel && len > 0) turnEl._nvCounted = true;
    }
  }

  function getTurnSnippet(turnEl) {
    if (!turnEl) return '';
    const p = turnEl.querySelector('ms-cmark-node p, .model-prompt-container p, ms-cmark-node');
    const raw = (p ? p.textContent : '').replace(/\s+/g, ' ').trim();
    return raw.length > 34 ? `${raw.slice(0, 34)}…` : raw;
  }

  function updateOutputNumbersAndStats() {
    ensureTurnIntersectionObserver();
    const turns = document.querySelectorAll('ms-chat-turn');
    const formatter = NUMBER_FORMATS[settings.numberFormat] || NUMBER_FORMATS['No.1'];
    const foundModelTurns = [];

    for (const turn of turns) {
      if (turnIO && !observedTurns.has(turn)) {
        observedTurns.add(turn);
        turnIO.observe(turn);
      }
      const role = detectTurnRole(turn);
      if (role && turn.getAttribute('data-nv-role') !== role) turn.setAttribute('data-nv-role', role);
      if (role === 'model') foundModelTurns.push(turn);
      else {
        if (turn.hasAttribute('data-nv-num')) turn.removeAttribute('data-nv-num');
        const strayMeta = turn.querySelector(':scope > .nv-output-meta');
        if (strayMeta) strayMeta.remove();
      }
    }

    const lastIdx = foundModelTurns.length - 1;
    for (let i = 0; i < foundModelTurns.length; i++) {
      const turn = foundModelTurns[i];
      const label = formatter(i + 1);
      if (turn.getAttribute('data-nv-num') !== label) turn.setAttribute('data-nv-num', label);
      syncOutputMetaHeader(turn, label, i === lastIdx);
    }

    modelTurnsList = foundModelTurns;
    if (uiRefs.turnStat) uiRefs.turnStat.textContent = `${foundModelTurns.length} phản hồi`;
    syncDotRail();
  }

  function showDotPreview(idx, pinOpen = false) {
    if (!uiRefs.dotPreview || idx < 0 || idx >= modelTurnsList.length) return;
    const formatter = NUMBER_FORMATS[settings.numberFormat] || NUMBER_FORMATS['No.1'];
    uiRefs.dotPreviewTitle.textContent = `${formatter(idx + 1)} / ${modelTurnsList.length}`;
    uiRefs.dotPreviewSnippet.textContent = getTurnSnippet(modelTurnsList[idx]) || 'Phản hồi của AI';

    const dotEl = dotButtons[idx];
    if (dotEl && uiRefs.dotRail) {
      const dRect = dotEl.getBoundingClientRect();
      uiRefs.dotPreview.style.top = `${Math.min(Math.max(dRect.top + dRect.height / 2, 90), window.innerHeight - 130)}px`;
    }
    uiRefs.dotPreview.classList.add('show');
    clearTimeout(previewTimer);
    if (!pinOpen) {
      previewTimer = setTimeout(() => {
        if (!isScrubbingDots && uiRefs.dotPreview) uiRefs.dotPreview.classList.remove('show');
      }, 1100);
    }
  }

  function hideDotPreviewSoon() {
    clearTimeout(previewTimer);
    previewTimer = setTimeout(() => {
      if (uiRefs.dotPreview) uiRefs.dotPreview.classList.remove('show');
    }, 650);
  }

  function highlightActiveDot(idx) {
    if (idx < 0 || idx >= dotButtons.length) return;
    activeDotIndex = idx;
    for (let i = 0; i < dotButtons.length; i++) dotButtons[i].classList.toggle('active', i === idx);
    const activeBtn = dotButtons[idx];
    if (activeBtn && uiRefs.dotTrack && uiRefs.dotTrack.scrollHeight > uiRefs.dotTrack.clientHeight + 4) {
      uiRefs.dotTrack.scrollTop = Math.max(0, activeBtn.offsetTop - uiRefs.dotTrack.clientHeight / 2 + activeBtn.offsetHeight / 2);
    }
  }

  function jumpToModelTurn(idx, behavior = 'smooth') {
    if (idx < 0 || idx >= modelTurnsList.length) return;
    const target = modelTurnsList[idx];
    if (!target || !target.isConnected) return;
    highlightActiveDot(idx);
    showDotPreview(idx, isScrubbingDots);
    try { target.scrollIntoView({ behavior, block: 'start' }); } catch { target.scrollIntoView(); }
  }

  function updateActiveDotFromScroll() {
    if (isScrubbingDots || isRealDeleting || !settings.dotRail || modelTurnsList.length === 0) return;
    const focalY = window.innerHeight * 0.34;
    let bestIdx = activeDotIndex;
    let bestDist = Infinity;
    const pool = visibleTurns.size > 0 ? Array.from(visibleTurns) : modelTurnsList;
    for (const t of pool) {
      if (t.getAttribute('data-nv-role') !== 'model') continue;
      const idx = modelTurnsList.indexOf(t);
      if (idx === -1) continue;
      const rect = t.getBoundingClientRect();
      if (rect.top <= focalY && rect.bottom >= focalY) { bestIdx = idx; bestDist = 0; break; }
      const dist = Math.abs(rect.top - focalY);
      if (dist < bestDist) { bestDist = dist; bestIdx = idx; }
    }
    if (bestIdx !== activeDotIndex) highlightActiveDot(bestIdx);
  }

  function onScrollTick() {
    if (scrollRaf) return;
    scrollRaf = requestAnimationFrame(() => {
      scrollRaf = null;
      if (boundScrollEl && boundScrollEl.scrollLeft !== 0) boundScrollEl.scrollLeft = 0;
      updateActiveDotFromScroll();
      updateFloatingTurnActions();
    });
  }

  function bindScrollTracking(scroller) {
    if (!scroller || scroller === boundScrollEl) return;
    if (boundScrollEl) boundScrollEl.removeEventListener('scroll', onScrollTick);
    boundScrollEl = scroller;
    boundScrollEl.addEventListener('scroll', onScrollTick, { passive: true });
  }

  function syncDotRail() {
    if (!uiRefs.dotRail || !uiRefs.dotTrack) return;
    const shouldShow = !!settings.dotRail && modelTurnsList.length > 0;
    uiRefs.dotRail.style.display = shouldShow ? 'flex' : 'none';
    if (!shouldShow) return;

    const sig = `${modelTurnsList.length}|${settings.numberFormat}`;
    if (sig !== lastDotSignature) {
      lastDotSignature = sig;
      while (uiRefs.dotTrack.firstChild) uiRefs.dotTrack.removeChild(uiRefs.dotTrack.firstChild);
      dotButtons = [];
      const formatter = NUMBER_FORMATS[settings.numberFormat] || NUMBER_FORMATS['No.1'];
      for (let i = 0; i < modelTurnsList.length; i++) {
        const idx = i;
        const btn = el(
          'button',
          {
            type: 'button',
            className: 'nv-dot-item',
            'aria-label': `Chuyển tới ${formatter(idx + 1)}`,
            onClick: () => jumpToModelTurn(idx, 'smooth'),
            onMouseenter: () => showDotPreview(idx, true),
            onMouseleave: () => hideDotPreviewSoon(),
          },
          [el('span', { className: 'nv-dot-pip' })]
        );
        dotButtons.push(btn);
        uiRefs.dotTrack.appendChild(btn);
      }
    }
    if (activeDotIndex >= modelTurnsList.length) highlightActiveDot(Math.max(0, modelTurnsList.length - 1));
    else highlightActiveDot(activeDotIndex);
  }

  /* --- THINKING: VISUAL HIDE + SAFE REAL NATIVE BATCH DELETE --- */
  function findThinkingTargets() {
    const targets = [];
    const seen = new Set();
    const turns = document.querySelectorAll('ms-chat-turn');
    for (const turn of turns) {
      if (turn.closest('.cdk-overlay-container')) continue;
      if (turn.getAttribute('data-nv-role') === 'thought' || isThoughtOnlyTurn(turn)) {
        if (!seen.has(turn)) { seen.add(turn); targets.push(turn); }
        continue;
      }
      const innerThought = findThoughtElementInTurn(turn);
      if (innerThought && innerThought !== turn && !seen.has(innerThought)) {
        seen.add(innerThought);
        targets.push(innerThought);
      }
    }
    return targets;
  }

  function findRealDeletableThinkingTurns() {
    const deletable = [];
    const turns = document.querySelectorAll('ms-chat-turn');
    for (const turn of turns) {
      if (!turn.closest('.cdk-overlay-container') && isThoughtOnlyTurn(turn) && !isTargetStreaming(turn)) {
        deletable.push(turn);
      }
    }
    return deletable;
  }

  function isTargetStreaming(target) {
    if (!target) return false;
    if (target.querySelector('mat-spinner, mat-progress-spinner, .thinking-spinner, .streaming, .loading')) return true;
    const txt = (target.textContent || '').trim();
    if (/thinking(\.\.\.|…)/i.test(txt)) return true;
    const runBtn = findRunButton();
    if (runBtn && isAIStudioGenerating(runBtn)) {
      const turn = target.closest('ms-chat-turn') || target;
      const allTurns = document.querySelectorAll('ms-chat-turn');
      if (turn === allTurns[allTurns.length - 1]) return true;
    }
    return false;
  }

  function hideThinkingTarget(target) {
    if (!target || target.getAttribute('data-nv-thought-hidden') === '1') return false;
    const header = target.querySelector('mat-expansion-panel-header[aria-expanded="true"]');
    if (header) { try { header.click(); } catch {} }
    target.setAttribute('data-nv-thought-hidden', '1');
    return true;
  }

  function ensureInlineDismissButton(target) {
    if (target.querySelector(':scope > .nv-thought-dismiss')) return;
    target.appendChild(
      el(
        'button',
        {
          type: 'button',
          className: 'nv-thought-dismiss',
          title: 'Ẩn khối Thinking này',
          'aria-label': 'Ẩn khối Thinking',
          onClick: (e) => {
            e.stopPropagation();
            e.preventDefault();
            if (hideThinkingTarget(target)) {
              refreshThinkingStats();
              showToast('Đã ẩn 1 khối Thinking', () => {
                target.removeAttribute('data-nv-thought-hidden');
                refreshThinkingStats();
              });
            }
          },
        },
        [svgIcon([{ d: 'M7 7l10 10' }, { d: 'M17 7L7 17' }], 12, 1.8)]
      )
    );
  }

  function syncThinkingBlocks() {
    if (isRealDeleting) return;
    const runBtn = findRunButton();
    const isRunning = runBtn && isAIStudioGenerating(runBtn);
    const targets = findThinkingTargets();
    for (const target of targets) {
      if (target.getAttribute('data-nv-thought-block') !== '1') target.setAttribute('data-nv-thought-block', '1');
      ensureInlineDismissButton(target);
      if (settings.autoHideThinking && !isRunning && target.getAttribute('data-nv-thought-hidden') !== '1') {
        hideThinkingTarget(target);
      }
    }
    refreshThinkingStats(targets);
  }

  function getRealDeleteButtonLabel() {
    if (isRealDeleting) return realDeleteProgressText || 'Đang xóa...';
    const total = lastThoughtStats.deletable;
    if (total === 0) return 'Không có Thinking để xóa';
    const batch = settings.deleteBatchSize === 0 ? total : Math.min(settings.deleteBatchSize, total);
    if (confirmRealDeleteArmed) return `Bấm lại để xóa vĩnh viễn ${batch} khối`;
    return settings.deleteBatchSize === 0 ? `Xóa tất cả Thinking (${total})` : `Xóa ${batch} Thinking đầu tiên`;
  }

  function updateRealDeleteUI() {
    if (!uiRefs.realDeleteBtn || !uiRefs.realDeleteLabel) return;
    const total = lastThoughtStats.deletable;
    uiRefs.realDeleteLabel.textContent = getRealDeleteButtonLabel();
    uiRefs.realDeleteBtn.disabled = isRealDeleting || total === 0;
    uiRefs.realDeleteBtn.classList.toggle('is-confirm', confirmRealDeleteArmed && !isRealDeleting);
    if (uiRefs.realDeleteStopBtn) uiRefs.realDeleteStopBtn.style.display = isRealDeleting ? 'inline-flex' : 'none';
    if (uiRefs.deletableStat) uiRefs.deletableStat.textContent = total > 0 ? `Còn ${total} khối` : 'Đã sạch';
  }

  function refreshThinkingStats(preFetched) {
    const targets = preFetched || findThinkingTargets();
    let visible = 0;
    let hidden = 0;
    for (const t of targets) {
      if (t.getAttribute('data-nv-thought-hidden') === '1') hidden += 1;
      else visible += 1;
    }
    lastThoughtStats = { visible, hidden, deletable: findRealDeletableThinkingTurns().length };

    if (uiRefs.sweepBtnLabel) uiRefs.sweepBtnLabel.textContent = visible > 0 ? `Ẩn nhanh (${visible})` : 'Không có Thinking hiển thị';
    if (uiRefs.sweepBtn) uiRefs.sweepBtn.disabled = visible === 0 || isRealDeleting;
    if (uiRefs.restoreBtn) {
      uiRefs.restoreBtn.disabled = hidden === 0 || isRealDeleting;
      uiRefs.restoreBtnLabel.textContent = hidden > 0 ? `Hiện lại (${hidden})` : 'Hiện lại';
    }
    if (uiRefs.quickSweepBadge) {
      uiRefs.quickSweepBadge.textContent = visible > 0 ? String(visible) : '';
      uiRefs.quickSweepBadge.style.display = visible > 0 ? 'inline-flex' : 'none';
    }
    updateRealDeleteUI();
  }

  function quickSweepAllThinking() {
    const targets = findThinkingTargets();
    const newlyHidden = [];
    for (const t of targets) if (hideThinkingTarget(t)) newlyHidden.push(t);
    refreshThinkingStats(targets);
    if (newlyHidden.length > 0) {
      showToast(`Đã ẩn ${newlyHidden.length} khối Thinking`, () => {
        for (const t of newlyHidden) t.removeAttribute('data-nv-thought-hidden');
        refreshThinkingStats();
      });
    } else showToast('Không còn khối Thinking nào cần ẩn');
  }

  function restoreAllThinking() {
    const targets = findThinkingTargets();
    let restored = 0;
    for (const t of targets) {
      if (t.getAttribute('data-nv-thought-hidden') === '1') {
        t.removeAttribute('data-nv-thought-hidden');
        restored += 1;
      }
    }
    refreshThinkingStats(targets);
    if (restored > 0) showToast(`Đã hiện lại ${restored} khối Thinking`);
  }

  function findTurnMoreButton(turnEl) {
    const byAttr = turnEl.querySelector(
      'ms-chat-turn-options button, button[aria-label*="Open options" i], button[aria-label*="More options" i], button[aria-label*="More actions" i], button[aria-label*="Turn options" i], button[aria-haspopup="menu"]'
    );
    if (byAttr && !byAttr.classList.contains('nv-thought-dismiss')) return byAttr;
    for (const btn of turnEl.querySelectorAll('button')) {
      if (btn.classList.contains('nv-thought-dismiss')) continue;
      const txt = (btn.textContent || '').trim().toLowerCase();
      if (txt === 'more_vert' || txt === 'more_horiz') return btn;
    }
    return null;
  }

  function findNativeDeleteMenuItem() {
    const items = document.querySelectorAll('.cdk-overlay-container [role="menuitem"], .cdk-overlay-container button.mat-mdc-menu-item');
    for (const item of items) {
      const clone = item.cloneNode(true);
      clone.querySelectorAll('mat-icon, .material-symbols-outlined, .material-symbols-rounded, .material-icons, .google-symbols, svg').forEach((n) => n.remove());
      const label = (clone.textContent || '').replace(/\s+/g, ' ').trim().toLowerCase();
      const aria = (item.getAttribute('aria-label') || '').trim().toLowerCase();
      if (label.includes('all') || label.includes('chat') || label.includes('prompt') || label.includes('file')) continue;
      if (label === 'delete' || label === 'delete turn' || label === 'xóa' || aria === 'delete' || aria === 'delete turn') return item;
    }
    return null;
  }

  async function deleteSingleThoughtTurn(turnEl) {
    if (!turnEl || !turnEl.isConnected || !isThoughtOnlyTurn(turnEl) || isTargetStreaming(turnEl)) return false;
    const wasHidden = turnEl.getAttribute('data-nv-thought-hidden') === '1';
    if (wasHidden) turnEl.removeAttribute('data-nv-thought-hidden');
    turnEl.setAttribute('data-nv-deleting', '1');

    const closeBackdrop = () => {
      const bd = document.querySelector('.cdk-overlay-container .cdk-overlay-backdrop');
      if (bd) { try { bd.click(); } catch {} }
    };

    try {
      try { turnEl.scrollIntoView({ behavior: 'instant', block: 'center' }); } catch { turnEl.scrollIntoView(); }
      await sleep(40);
      const hoverTarget = turnEl.querySelector('.chat-turn-container') || turnEl;
      for (const ev of ['pointerenter', 'mouseenter', 'mouseover']) hoverTarget.dispatchEvent(new MouseEvent(ev, { bubbles: true }));
      await sleep(45);

      const moreBtn = findTurnMoreButton(turnEl);
      if (!moreBtn) throw new Error('no-more');
      moreBtn.click();

      let deleteItem = null;
      for (let t = 0; t < 20; t++) {
        await sleep(35);
        deleteItem = findNativeDeleteMenuItem();
        if (deleteItem) break;
      }
      if (!deleteItem) throw new Error('no-del');
      deleteItem.click();

      for (let t = 0; t < 22; t++) {
        await sleep(40);
        if (!turnEl.isConnected) return true;
      }
      throw new Error('still-connected');
    } catch {
      closeBackdrop();
      if (wasHidden && turnEl.isConnected) turnEl.setAttribute('data-nv-thought-hidden', '1');
      if (turnEl.isConnected) turnEl.removeAttribute('data-nv-deleting');
      return !turnEl.isConnected;
    }
  }

  function handleRealDeleteButtonClick() {
    if (isRealDeleting) return;
    if (findRealDeletableThinkingTurns().length === 0) return;
    if (!confirmRealDeleteArmed) {
      confirmRealDeleteArmed = true;
      updateRealDeleteUI();
      clearTimeout(confirmRealDeleteTimer);
      confirmRealDeleteTimer = setTimeout(() => {
        confirmRealDeleteArmed = false;
        updateRealDeleteUI();
      }, 3600);
      return;
    }
    clearTimeout(confirmRealDeleteTimer);
    confirmRealDeleteArmed = false;
    runRealDeleteBatch();
  }

  async function runRealDeleteBatch() {
    const initialList = findRealDeletableThinkingTurns();
    if (initialList.length === 0) return showToast('Không có khối Thinking độc lập để xóa');

    const limit = settings.deleteBatchSize === 0 ? initialList.length : Math.min(settings.deleteBatchSize, initialList.length);
    const readingAnchor = modelTurnsList[activeDotIndex] || null;
    for (const bar of Array.from(floatedActionsSet)) resetFloatedActionBar(bar);

    isRealDeleting = true;
    abortRealDelete = false;
    const failedSet = new WeakSet();
    let deleted = 0;

    realDeleteProgressText = `Đang xóa 0/${limit}...`;
    updateRealDeleteUI();
    refreshThinkingStats();

    while (deleted < limit && !abortRealDelete) {
      const remaining = findRealDeletableThinkingTurns().filter((t) => !failedSet.has(t));
      if (remaining.length === 0) break;
      realDeleteProgressText = `Đang xóa ${deleted + 1}/${limit}...`;
      updateRealDeleteUI();

      if (await deleteSingleThoughtTurn(remaining[0])) {
        deleted += 1;
        await sleep(95);
      } else {
        failedSet.add(remaining[0]);
        await sleep(60);
      }
    }

    const stoppedEarly = abortRealDelete;
    isRealDeleting = false;
    abortRealDelete = false;
    realDeleteProgressText = '';

    if (readingAnchor && readingAnchor.isConnected) {
      try { readingAnchor.scrollIntoView({ behavior: 'instant', block: 'start' }); } catch {}
    }

    updateOutputNumbersAndStats();
    updateFloatingTurnActions();
    syncThinkingBlocks();
    refreshThinkingStats();

    showToast(
      deleted > 0
        ? stoppedEarly
          ? `Đã dừng — xóa xong ${deleted} khối Thinking`
          : `Đã xóa vĩnh viễn ${deleted} Thinking đầu tiên`
        : 'Không gọi được nút Delete gốc trên khung Thinking này'
    );
  }

  /* =========================================================================
   * 9. BULLETPROOF RUN / GENERATING STATE DETECTION
   * ========================================================================= */
  function findRunButton() {
    return (
      document.querySelector('ms-run-button button') ||
      document.querySelector('button.run-button') ||
      document.querySelector('ms-prompt-box button[aria-label*="Run"]') ||
      document.querySelector('ms-prompt-box button[aria-label*="Stop"]') ||
      document.querySelector('ms-prompt-box button[aria-label*="Cancel"]') ||
      document.querySelector('footer button[aria-label*="Run"]') ||
      document.querySelector('footer button[aria-label*="Stop"]')
    );
  }

  function isAIStudioGenerating(btn) {
    if (btn) {
      const host = btn.closest('ms-run-button');
      if (
        btn.classList.contains('stoppable') ||
        btn.classList.contains('stop') ||
        btn.classList.contains('running') ||
        (host && (host.classList.contains('stoppable') || host.hasAttribute('running')))
      ) {
        return true;
      }

      const aria = (btn.getAttribute('aria-label') || '').toLowerCase();
      if (/stop|cancel|abort|interrupt|dừng/i.test(aria)) return true;

      if (btn.querySelector('mat-spinner, mat-progress-spinner, .spinner, .stop-icon, .stoppable-icon')) return true;

      for (const ic of btn.querySelectorAll('mat-icon, .material-symbols-outlined, .material-icons, .google-symbols')) {
        const name = (ic.textContent || '').trim().toLowerCase();
        if (name === 'stop' || name === 'stop_circle' || name === 'square' || name === 'cancel' || name === 'progress_activity') {
          return true;
        }
      }

      const rawText = (btn.textContent || '').trim().toLowerCase();
      if (/\b(stop|cancel)\b/i.test(rawText)) return true;
      if (btn.querySelector('svg rect') && !/\brun\b/i.test(rawText)) return true;
    }

    const allTurns = document.querySelectorAll('ms-chat-turn');
    const lastTurn = allTurns.length > 0 ? allTurns[allTurns.length - 1] : null;
    if (lastTurn) {
      if (lastTurn.querySelector('mat-spinner, mat-progress-spinner, .thinking-spinner, .streaming, [aria-busy="true"]')) {
        return true;
      }
      const snippet = (lastTurn.textContent || '').slice(0, 140);
      if (/\bthinking(\.\.\.|…)/i.test(snippet) && !lastTurn.querySelector('button[aria-label*="Good response"]')) {
        return true;
      }
    }

    return false;
  }

  function startRunningPollIfNeeded(isRunning) {
    if (isRunning) {
      if (!runningPollTimer) {
        runningPollTimer = setInterval(() => {
          updateRunButton();
          if (modelTurnsList.length > 0) {
            const last = modelTurnsList[modelTurnsList.length - 1];
            const fmt = NUMBER_FORMATS[settings.numberFormat] || NUMBER_FORMATS['No.1'];
            syncOutputMetaHeader(last, fmt(modelTurnsList.length), true);
          }
        }, 650);
      }
    } else if (runningPollTimer) {
      clearInterval(runningPollTimer);
      runningPollTimer = null;
    }
  }

  function updateRunButton() {
    const btn = findRunButton();
    if (!btn) return;
    const host = document.querySelector('ms-run-button') || btn;
    if (host !== observedRunHost) {
      if (runObserver) runObserver.disconnect();
      observedRunHost = host;
      runObserver = new MutationObserver(() => updateRunButton());
      runObserver.observe(host, { attributes: true, childList: true, subtree: true });
    }

    const running = isAIStudioGenerating(btn);
    const runningLabel = (settings.runningText || '').trim() || 'đang hồi đáp…';

    if (running) {
      if (btn.getAttribute('data-nv-run-running') !== '1') btn.setAttribute('data-nv-run-running', '1');
      if (btn.getAttribute('data-nv-running-text') !== runningLabel) btn.setAttribute('data-nv-running-text', runningLabel);
      startRunningPollIfNeeded(true);
    } else {
      if (btn.hasAttribute('data-nv-run-running')) btn.removeAttribute('data-nv-run-running');
      if (btn.hasAttribute('data-nv-running-text')) btn.removeAttribute('data-nv-running-text');
      startRunningPollIfNeeded(false);

      if (wasGenerating) {
        setTimeout(() => {
          updateOutputNumbersAndStats();
          syncThinkingBlocks();
        }, 280);
      }
    }
    wasGenerating = running;

    const customText = (settings.runText || '').trim();
    if (customText) {
      if (btn.getAttribute('data-nv-run-custom') !== '1') btn.setAttribute('data-nv-run-custom', '1');
      if (btn.getAttribute('data-nv-run-text') !== customText) btn.setAttribute('data-nv-run-text', customText);
    } else {
      btn.removeAttribute('data-nv-run-custom');
      btn.removeAttribute('data-nv-run-text');
    }
  }

  function updatePlaceholder() {
    const textarea = findComposerTextarea();
    if (!textarea) return;
    if (!textarea.dataset.nvOrigPlaceholder && textarea.getAttribute('placeholder')) {
      textarea.dataset.nvOrigPlaceholder = textarea.getAttribute('placeholder');
    }
    const custom = (settings.placeholder || '').trim();
    if (custom) {
      if (textarea.getAttribute('placeholder') !== custom) textarea.setAttribute('placeholder', custom);
    } else if (textarea.dataset.nvOrigPlaceholder && textarea.getAttribute('placeholder') !== textarea.dataset.nvOrigPlaceholder) {
      textarea.setAttribute('placeholder', textarea.dataset.nvOrigPlaceholder);
    }
  }

  function compressAndSaveBitmap(bmp) {
    const maxDim = 1080;
    let w = bmp.width || bmp.naturalWidth;
    let h = bmp.height || bmp.naturalHeight;
    if (w > maxDim || h > maxDim) {
      const ratio = Math.min(maxDim / w, maxDim / h);
      w = Math.round(w * ratio);
      h = Math.round(h * ratio);
    }
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    c.getContext('2d').drawImage(bmp, 0, 0, w, h);
    if (saveCustomBgData(c.toDataURL('image/jpeg', 0.80))) {
      settings.customBgUrl = '';
      settings.background = 'custom';
      saveSettings();
      applySettingsToPage(true);
      renderTabContent();
      showToast('Đã đặt ảnh nền từ máy');
    }
  }

  function handleImageFileUpload(file) {
    if (!file) return;
    if (typeof createImageBitmap === 'function') {
      createImageBitmap(file)
        .then((bmp) => {
          compressAndSaveBitmap(bmp);
          if (typeof bmp.close === 'function') bmp.close();
        })
        .catch(() => {
          const reader = new FileReader();
          reader.onload = () => {
            const img = new Image();
            img.onload = () => compressAndSaveBitmap(img);
            img.src = String(reader.result);
          };
          reader.readAsDataURL(file);
        });
    } else {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => compressAndSaveBitmap(img);
        img.src = String(reader.result);
      };
      reader.readAsDataURL(file);
    }
  }

  /* =========================================================================
   * 10. SHADOW DOM UI
   * ========================================================================= */
  const UI_CSS = `
:host {
  all: initial;
  font-family: var(--nv-ui-font, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif);
  color: var(--nv-text, #D8DCE3);
  -webkit-font-smoothing: antialiased;
}
*, *::before, *::after { box-sizing: border-box; }

.nv-trigger-wrap {
  position: fixed;
  top: calc(env(safe-area-inset-top, 0px) + var(--nv-top-offset, 10px));
  left: 50%;
  transform: translateX(-50%);
  z-index: 99990;
  display: inline-flex;
  align-items: center;
  background: var(--nv-surface, #0C0E12);
  border: 1px solid var(--nv-border);
  border-radius: 999px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.45);
  padding: 2px;
}
.nv-trigger-wrap:hover { border-color: var(--nv-accent); }

.nv-trigger-btn {
  appearance: none;
  border: none;
  background: transparent;
  color: var(--nv-accent);
  width: 28px;
  height: 28px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  padding: 0;
}
.nv-trigger-btn:hover, .nv-trigger-btn.is-open { background: var(--nv-accent-soft); }
.nv-trigger-sep { width: 1px; height: 14px; background: var(--nv-border); margin: 0 2px; }

.nv-quick-sweep-btn {
  appearance: none;
  border: none;
  background: transparent;
  color: var(--nv-text-muted);
  height: 28px;
  padding: 0 8px 0 6px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  cursor: pointer;
  font-family: inherit;
  font-size: 11px;
  font-weight: 500;
}
.nv-badge-count { font-size: 10px; color: var(--nv-accent); font-variant-numeric: tabular-nums; }

.nv-dot-rail {
  position: fixed;
  right: 1px;
  top: 50%;
  transform: translateY(-50%);
  z-index: 99985;
  display: none;
  flex-direction: column;
  align-items: center;
  padding: 6px 1px;
  opacity: 0.62;
  transition: opacity 160ms ease;
  touch-action: none;
  user-select: none;
}
.nv-dot-rail:hover, .nv-dot-rail.scrubbing { opacity: 1; }
.nv-dot-track { display: flex; flex-direction: column; align-items: center; gap: 3px; max-height: 54dvh; overflow-y: auto; scrollbar-width: none; padding: 4px 0; }
.nv-dot-track::-webkit-scrollbar { display: none; }
.nv-dot-item { appearance: none; border: none; background: transparent; width: 14px; min-height: 12px; padding: 3px 0; display: flex; align-items: center; justify-content: center; cursor: pointer; flex-shrink: 0; }
.nv-dot-pip { width: 4px; height: 4px; border-radius: 999px; background: var(--nv-text-muted); opacity: 0.55; transition: height 150ms ease, background-color 150ms ease, opacity 150ms ease; }
.nv-dot-item.active .nv-dot-pip { width: 4px; height: 14px; background: var(--nv-accent); opacity: 1; }

.nv-dot-preview {
  position: fixed;
  right: 22px;
  top: 50%;
  transform: translate(6px, -50%);
  z-index: 99986;
  max-width: 210px;
  background: var(--nv-surface-elevated);
  border: 1px solid var(--nv-border);
  border-radius: 10px;
  padding: 7px 11px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.52);
  pointer-events: none;
  opacity: 0;
  transition: opacity 130ms ease, transform 140ms ease;
}
.nv-dot-preview.show { opacity: 1; transform: translate(0, -50%); }
.nv-dot-preview-title { font-family: var(--nv-font-family, Georgia, serif); font-style: italic; font-size: 11.5px; font-weight: 500; color: var(--nv-accent); letter-spacing: 0.04em; }
.nv-dot-preview-snippet { font-size: 11px; color: var(--nv-text-muted); margin-top: 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

.nv-backdrop { position: fixed; inset: 0; z-index: 99991; background: rgba(0, 0, 0, 0.52); opacity: 0; pointer-events: none; transition: opacity 150ms ease; }
.nv-backdrop.open { opacity: 1; pointer-events: auto; }

.nv-panel {
  position: fixed;
  top: calc(env(safe-area-inset-top, 0px) + var(--nv-top-offset, 10px) + 42px);
  left: 50%;
  transform: translate(-50%, -6px);
  width: 360px;
  max-width: calc(100vw - 24px);
  max-height: min(76vh, 610px);
  z-index: 99992;
  background: var(--nv-surface);
  border: 1px solid var(--nv-border);
  border-radius: 14px;
  box-shadow: 0 20px 52px rgba(0, 0, 0, 0.65);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  opacity: 0;
  pointer-events: none;
  transition: opacity 150ms ease, transform 160ms cubic-bezier(0.16, 1, 0.3, 1);
}
.nv-panel.open { opacity: 1; transform: translate(-50%, 0); pointer-events: auto; }
.nv-sheet-handle { display: none; }

@media (max-width: 640px) {
  .nv-panel {
    top: auto; bottom: 0; left: 0; right: 0;
    width: 100%; max-width: 100%; max-height: 82dvh;
    border-radius: 18px 18px 0 0; border-left: none; border-right: none; border-bottom: none;
    transform: translateY(18px);
    padding-bottom: env(safe-area-inset-bottom, 0px);
  }
  .nv-panel.open { transform: translateY(0); }
  .nv-sheet-handle { display: block; width: 34px; height: 3.5px; border-radius: 999px; background: var(--nv-border); margin: 9px auto 2px; flex-shrink: 0; }
}

.nv-header { display: flex; align-items: center; justify-content: space-between; padding: 12px 14px 10px 16px; border-bottom: 1px solid var(--nv-border-subtle); flex-shrink: 0; }
.nv-brand { display: flex; align-items: baseline; gap: 8px; }
.nv-title { font-family: 'Cormorant Garamond', var(--nv-font-family, Georgia, serif); font-style: italic; font-size: 19px; font-weight: 600; letter-spacing: 0.03em; color: var(--nv-text-strong); }
.nv-stat { font-size: 11px; color: var(--nv-text-muted); font-variant-numeric: tabular-nums; }
.nv-close { appearance: none; border: none; background: transparent; color: var(--nv-text-muted); width: 28px; height: 28px; border-radius: 7px; display: inline-flex; align-items: center; justify-content: center; cursor: pointer; }

.nv-tabs { display: grid; grid-template-columns: repeat(4, 1fr); padding: 0 12px; border-bottom: 1px solid var(--nv-border-subtle); flex-shrink: 0; }
.nv-tab { appearance: none; border: none; background: transparent; color: var(--nv-text-muted); font-family: inherit; font-size: 12px; font-weight: 500; padding: 10px 4px; cursor: pointer; position: relative; }
.nv-tab.active { color: var(--nv-text-strong); }
.nv-tab.active::after { content: ''; position: absolute; left: 12px; right: 12px; bottom: 0; height: 1.5px; background: var(--nv-accent); border-radius: 2px 2px 0 0; }

.nv-body { padding: 14px 16px 16px; overflow-y: auto; overscroll-behavior: contain; flex: 1; }
.nv-section { margin-bottom: 16px; }
.nv-section:last-child { margin-bottom: 0; }
.nv-label-row { display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px; }
.nv-label { font-size: 10.5px; font-weight: 600; letter-spacing: 0.07em; text-transform: uppercase; color: var(--nv-text-muted); }
.nv-val { font-size: 11.5px; color: var(--nv-text); font-variant-numeric: tabular-nums; }
.nv-sub-note { font-size: 11px; color: var(--nv-text-muted); line-height: 1.45; margin-top: 4px; }
.nv-grid-2 { display: grid; grid-template-columns: repeat(2, 1fr); gap: 7px; }

.nv-theme-card { appearance: none; border: 1px solid var(--nv-border-subtle); background: var(--nv-surface-elevated); border-radius: 9px; padding: 8px 10px; display: flex; align-items: center; gap: 9px; cursor: pointer; text-align: left; font-family: inherit; }
.nv-theme-card.active { border-color: var(--nv-accent); background: var(--nv-accent-soft); }
.nv-swatch { width: 22px; height: 22px; border-radius: 6px; border: 1px solid rgba(255, 255, 255, 0.14); flex-shrink: 0; display: flex; align-items: center; justify-content: center; }
.nv-swatch-dot { width: 6px; height: 6px; border-radius: 999px; }
.nv-card-meta { min-width: 0; }
.nv-card-name { font-size: 12.5px; font-weight: 500; color: var(--nv-text-strong); line-height: 1.25; }
.nv-card-desc { font-size: 10.5px; color: var(--nv-text-muted); margin-top: 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

.nv-pill-btn { appearance: none; border: 1px solid var(--nv-border-subtle); background: var(--nv-surface-elevated); border-radius: 8px; padding: 8px 10px; text-align: left; cursor: pointer; font-family: inherit; }
.nv-pill-btn.active { border-color: var(--nv-accent); background: var(--nv-accent-soft); }
.nv-font-name { font-size: 13.5px; color: var(--nv-text-strong); line-height: 1.3; }

.nv-chips { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }
.nv-chip { appearance: none; border: 1px solid var(--nv-border-subtle); background: var(--nv-surface-elevated); color: var(--nv-text-muted); border-radius: 999px; padding: 4px 10px; font-family: var(--nv-font-family, Georgia, serif); font-style: italic; font-size: 11.5px; cursor: pointer; }
.nv-chip.active { border-color: var(--nv-accent); background: var(--nv-accent-soft); color: var(--nv-text-strong); }

.nv-seg { display: flex; background: var(--nv-bg); border: 1px solid var(--nv-border-subtle); border-radius: 8px; padding: 2px; gap: 2px; }
.nv-seg-btn { flex: 1; appearance: none; border: none; background: transparent; color: var(--nv-text-muted); font-family: inherit; font-size: 12px; font-weight: 500; padding: 6px 8px; border-radius: 6px; cursor: pointer; }
.nv-seg-btn.active { background: var(--nv-surface-elevated); color: var(--nv-text-strong); }

.nv-slider-group { display: flex; flex-direction: column; gap: 12px; }
.nv-slider-row { display: flex; flex-direction: column; gap: 6px; }
.nv-range { -webkit-appearance: none; appearance: none; width: 100%; height: 3px; border-radius: 999px; background: var(--nv-border); outline: none; cursor: pointer; }
.nv-range::-webkit-slider-thumb { -webkit-appearance: none; appearance: none; width: 13px; height: 13px; border-radius: 50%; background: var(--nv-accent); border: 2px solid var(--nv-surface); cursor: pointer; }

.nv-input { width: 100%; height: 38px; padding: 0 11px; border-radius: 8px; border: 1px solid var(--nv-border); background: var(--nv-bg); color: var(--nv-text-strong); font-family: inherit; font-size: 16px; outline: none; }
.nv-input::placeholder { color: var(--nv-text-muted); opacity: 0.72; font-size: 13px; }
.nv-input:focus { border-color: var(--nv-accent); }

.nv-box { padding: 10px; border-radius: 10px; border: 1px solid var(--nv-border-subtle); background: var(--nv-surface-elevated); display: flex; flex-direction: column; gap: 8px; }
.nv-toggle-list { display: flex; flex-direction: column; border: 1px solid var(--nv-border-subtle); border-radius: 10px; background: var(--nv-surface-elevated); overflow: hidden; }
.nv-toggle-row { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 10px 12px; cursor: pointer; user-select: none; border-bottom: 1px solid var(--nv-border-subtle); }
.nv-toggle-row:last-child { border-bottom: none; }
.nv-toggle-title { font-size: 12.5px; font-weight: 500; color: var(--nv-text-strong); line-height: 1.3; }
.nv-toggle-sub { font-size: 11px; color: var(--nv-text-muted); margin-top: 2px; line-height: 1.35; }

.nv-switch { position: relative; width: 34px; height: 19px; border-radius: 999px; background: var(--nv-border); flex-shrink: 0; transition: background-color 150ms ease; }
.nv-switch::after { content: ''; position: absolute; top: 2px; left: 2px; width: 15px; height: 15px; border-radius: 50%; background: var(--nv-text-strong); transition: transform 150ms ease; }
.nv-switch.on { background: var(--nv-accent); }
.nv-switch.on::after { transform: translateX(15px); background: var(--nv-bg); }

.nv-action-stack { display: flex; gap: 8px; }
.nv-btn-primary, .nv-btn-secondary, .nv-btn-danger {
  appearance: none; height: 36px; padding: 0 12px; border-radius: 8px; font-family: inherit; font-size: 12px; font-weight: 500;
  display: inline-flex; align-items: center; justify-content: center; gap: 6px; cursor: pointer;
}
.nv-btn-primary { flex: 1.4; border: 1px solid var(--nv-border); background: var(--nv-accent-soft); color: var(--nv-accent); }
.nv-btn-secondary { flex: 1; border: 1px solid var(--nv-border-subtle); background: var(--nv-bg); color: var(--nv-text); }
.nv-btn-danger { flex: 1; border: 1px solid rgba(206, 128, 134, 0.30); background: rgba(188, 102, 110, 0.12); color: #DFB0B4; }
.nv-btn-danger.is-confirm { border-color: rgba(226, 132, 138, 0.65); background: rgba(186, 86, 94, 0.24); color: #F4D2D5; }
.nv-btn-stop { flex: 0 0 auto; padding: 0 12px; }
.nv-btn-primary:disabled, .nv-btn-secondary:disabled, .nv-btn-danger:disabled { opacity: 0.4; cursor: not-allowed; }

.nv-footer { display: flex; align-items: center; justify-content: space-between; padding: 9px 16px; border-top: 1px solid var(--nv-border-subtle); background: color-mix(in srgb, var(--nv-bg) 55%, var(--nv-surface)); flex-shrink: 0; }
.nv-hint { font-size: 10.5px; color: var(--nv-text-muted); }
.nv-reset-btn { appearance: none; border: none; background: transparent; color: var(--nv-text-muted); font-family: inherit; font-size: 11.5px; cursor: pointer; padding: 3px 6px; border-radius: 5px; }

.nv-toast {
  position: fixed; bottom: calc(env(safe-area-inset-bottom, 0px) + 22px); left: 50%; transform: translate(-50%, 10px);
  z-index: 99995; background: var(--nv-surface-elevated); border: 1px solid var(--nv-border); color: var(--nv-text-strong);
  border-radius: 999px; padding: 7px 14px; font-size: 12px; display: inline-flex; align-items: center; gap: 10px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.55); opacity: 0; pointer-events: none; transition: opacity 150ms ease, transform 160ms ease;
}
.nv-toast.show { opacity: 1; transform: translate(-50%, 0); pointer-events: auto; }
.nv-toast-undo { appearance: none; border: none; background: transparent; color: var(--nv-accent); font-family: inherit; font-size: 12px; font-weight: 500; padding: 0; cursor: pointer; }
`;

  function setSetting(key, value, forceRedrawBg = false) {
    settings[key] = value;
    saveSettings();
    applySettingsToPage(forceRedrawBg);
  }

  function makeToggleRow(title, sub, key) {
    const sw = el('span', { className: `nv-switch${settings[key] ? ' on' : ''}` });
    const row = el(
      'div',
      {
        className: 'nv-toggle-row',
        role: 'switch',
        'aria-checked': String(!!settings[key]),
        tabindex: '0',
        onClick: () => {
          const next = !settings[key];
          setSetting(key, next);
          sw.classList.toggle('on', next);
          row.setAttribute('aria-checked', String(next));
        },
      },
      [el('div', {}, [el('div', { className: 'nv-toggle-title', text: title }), sub ? el('div', { className: 'nv-toggle-sub', text: sub }) : null]), sw]
    );
    return row;
  }

  function makeSliderRow(label, key, min, max, step, format, redrawBg = false) {
    const valNode = el('span', { className: 'nv-val', text: format(settings[key]) });
    const input = el('input', {
      type: 'range',
      className: 'nv-range',
      min: String(min),
      max: String(max),
      step: String(step),
      value: String(settings[key]),
      onInput: (e) => {
        const num = parseFloat(e.target.value);
        valNode.textContent = format(num);
        setSetting(key, num, redrawBg);
      },
    });
    return el('div', { className: 'nv-slider-row' }, [
      el('div', { className: 'nv-label-row' }, [el('span', { className: 'nv-label', text: label }), valNode]),
      input,
    ]);
  }

  function makeSegmented(options, key, onSelect) {
    const wrap = el('div', { className: 'nv-seg' });
    const buttons = [];
    for (const opt of options) {
      const btn = el('button', {
        type: 'button',
        className: `nv-seg-btn${settings[key] === opt.value ? ' active' : ''}`,
        text: opt.label,
        onClick: () => {
          setSetting(key, opt.value);
          for (const b of buttons) b.classList.toggle('active', b === btn);
          if (typeof onSelect === 'function') onSelect(opt.value);
        },
      });
      buttons.push(btn);
      wrap.appendChild(btn);
    }
    return wrap;
  }

  function makePresetChips(presets, key, inputEl) {
    const wrap = el('div', { className: 'nv-chips' });
    const chips = [];
    const syncActive = () => {
      const cur = (settings[key] || '').trim();
      for (const item of chips) item.btn.classList.toggle('active', cur === item.value);
    };
    for (const p of presets) {
      const btn = el('button', {
        type: 'button',
        className: 'nv-chip',
        text: p.label,
        onClick: () => {
          inputEl.value = p.value;
          setSetting(key, p.value);
          syncActive();
        },
      });
      chips.push({ btn, value: p.value });
      wrap.appendChild(btn);
    }
    inputEl.addEventListener('input', syncActive);
    syncActive();
    return wrap;
  }

  function renderTabContent() {
    const container = uiRefs.body;
    if (!container) return;
    while (container.firstChild) container.removeChild(container.firstChild);

    if (activeTab === 'theme') {
      const themeGrid = el('div', { className: 'nv-grid-2' });
      for (const [id, t] of Object.entries(THEMES)) {
        themeGrid.appendChild(
          el(
            'button',
            {
              type: 'button',
              className: `nv-theme-card${settings.theme === id ? ' active' : ''}`,
              onClick: () => {
                settings.theme = id;
                settings.background = t.defaultBg;
                saveSettings();
                applySettingsToPage(true);
                renderTabContent();
              },
            },
            [
              el('span', { className: 'nv-swatch', style: { background: t.swatch } }, [el('span', { className: 'nv-swatch-dot', style: { background: t.accentDot } })]),
              el('div', { className: 'nv-card-meta' }, [el('div', { className: 'nv-card-name', text: t.name }), el('div', { className: 'nv-card-desc', text: t.desc })]),
            ]
          )
        );
      }

      const bgGrid = el('div', { className: 'nv-grid-2' });
      for (const [id, b] of Object.entries(BACKGROUNDS)) {
        bgGrid.appendChild(
          el(
            'button',
            {
              type: 'button',
              className: `nv-pill-btn${settings.background === id ? ' active' : ''}`,
              onClick: () => {
                setSetting('background', id, true);
                renderTabContent();
              },
            },
            [el('div', { className: 'nv-card-name', text: b.name }), el('div', { className: 'nv-card-desc', text: b.desc })]
          )
        );
      }

      const fileInput = el('input', {
        type: 'file',
        accept: 'image/*',
        style: { display: 'none' },
        onChange: (e) => {
          const f = e.target.files && e.target.files[0];
          if (f) handleImageFileUpload(f);
        },
      });

      const customBox = el('div', { className: 'nv-box', style: { marginTop: '8px' } }, [
        fileInput,
        el('div', { className: 'nv-action-stack' }, [
          el('button', { type: 'button', className: 'nv-btn-primary', onClick: () => fileInput.click() }, [ICONS.upload(), el('span', { text: customBgDataUrl ? 'Đổi ảnh từ máy' : 'Chọn ảnh từ máy' })]),
          customBgDataUrl || settings.customBgUrl
            ? el('button', {
                type: 'button',
                className: 'nv-btn-secondary',
                text: 'Xóa ảnh',
                onClick: () => {
                  saveCustomBgData('');
                  settings.customBgUrl = '';
                  settings.background = (THEMES[settings.theme] || THEMES.lunarInk).defaultBg;
                  saveSettings();
                  applySettingsToPage(true);
                  renderTabContent();
                  showToast('Đã quay về nền theo bảng màu');
                },
              })
            : null,
        ]),
        settings.background === 'custom'
          ? el('input', {
              type: 'url',
              className: 'nv-input',
              value: settings.customBgUrl,
              placeholder: 'Hoặc dán link ảnh trực tiếp (https://...)',
              onChange: (e) => {
                const url = e.target.value.trim();
                settings.customBgUrl = url;
                if (url) settings.background = 'custom';
                saveSettings();
                applySettingsToPage(true);
              },
            })
          : null,
      ]);

      container.appendChild(el('div', { className: 'nv-section' }, [el('div', { className: 'nv-label-row' }, [el('span', { className: 'nv-label', text: 'Bảng màu (Kèm nền sẵn)' })]), themeGrid]));
      container.appendChild(
        el('div', { className: 'nv-section nv-slider-group' }, [
          makeSliderRow('Độ sáng hình nền', 'bgOpacity', 0.25, 1.0, 0.04, (v) => `${Math.round(v * 100)}%`),
          makeSliderRow('Độ tối khung chữ', 'paperOpacity', 0.16, 0.88, 0.04, (v) => `${Math.round(v * 100)}%`),
        ])
      );
      container.appendChild(el('div', { className: 'nv-section' }, [el('div', { className: 'nv-label-row' }, [el('span', { className: 'nv-label', text: 'Đổi riêng hình nền' })]), bgGrid, customBox]));
    } else if (activeTab === 'type') {
      const fontGrid = el('div', { className: 'nv-grid-2' });
      const fontCards = [];
      for (const [id, f] of Object.entries(FONTS)) {
        const card = el(
          'button',
          {
            type: 'button',
            className: `nv-pill-btn${settings.font === id ? ' active' : ''}`,
            onClick: () => {
              setSetting('font', id);
              for (const c of fontCards) c.classList.toggle('active', c === card);
            },
          },
          [el('div', { className: 'nv-font-name', style: { fontFamily: f.stack }, text: f.name }), el('div', { className: 'nv-card-desc', text: f.sample })]
        );
        fontCards.push(card);
        fontGrid.appendChild(card);
      }

      const titleGrid = el('div', { className: 'nv-grid-2' });
      const titleCards = [];
      for (const [id, tf] of Object.entries(TITLE_FONTS)) {
        const card = el(
          'button',
          {
            type: 'button',
            className: `nv-pill-btn${settings.titleFont === id ? ' active' : ''}`,
            onClick: () => {
              setSetting('titleFont', id);
              for (const c of titleCards) c.classList.toggle('active', c === card);
            },
          },
          [
            el('div', { className: 'nv-font-name', style: { fontFamily: tf.stack, fontStyle: tf.style, letterSpacing: tf.spacing }, text: 'Playground' }),
            el('div', { className: 'nv-card-desc', text: `${tf.name} · ${tf.desc}` }),
          ]
        );
        titleCards.push(card);
        titleGrid.appendChild(card);
      }

      container.appendChild(el('div', { className: 'nv-section' }, [el('div', { className: 'nv-label-row' }, [el('span', { className: 'nv-label', text: 'Phông chữ đọc tiểu thuyết' })]), fontGrid]));
      container.appendChild(el('div', { className: 'nv-section' }, [el('div', { className: 'nv-label-row' }, [el('span', { className: 'nv-label', text: 'Phông tiêu đề Playground' })]), titleGrid]));
      container.appendChild(
        el('div', { className: 'nv-section nv-slider-group' }, [
          makeSliderRow('Cỡ chữ', 'fontSize', 12, 22, 0.5, (v) => `${v}px`),
          makeSliderRow('Giãn dòng', 'lineHeight', 1.35, 2.2, 0.05, (v) => v.toFixed(2)),
          makeSliderRow('Giãn cách chữ', 'letterSpacing', -0.02, 0.10, 0.005, (v) => `${v >= 0 ? '+' : ''}${v.toFixed(3)}em`),
          makeSliderRow('Khoảng cách đoạn', 'paragraphGap', 0.5, 1.9, 0.05, (v) => `${v.toFixed(2)}em`),
          makeSliderRow('Độ rộng khung đọc (PC)', 'maxWidth', 600, 1040, 20, (v) => `${v}px`),
        ])
      );
      container.appendChild(el('div', { className: 'nv-section' }, [el('div', { className: 'nv-label-row' }, [el('span', { className: 'nv-label', text: 'Căn lề văn bản' })]), makeSegmented([{ value: 'left', label: 'Căn trái' }, { value: 'justify', label: 'Căn đều 2 bên' }], 'textAlign')]));
      container.appendChild(el('div', { className: 'nv-section' }, [el('div', { className: 'nv-toggle-list' }, [makeToggleRow('Thụt đầu dòng', 'Kiểu dàn trang tiểu thuyết in giấy', 'textIndent')])]));
    } else if (activeTab === 'custom') {
      const runInput = el('input', { type: 'text', className: 'nv-input', value: settings.runText, maxlength: '32', placeholder: 'Tự gõ chữ nút Run hoặc chọn gợi ý...', onInput: (e) => setSetting('runText', e.target.value) });
      const runningInput = el('input', { type: 'text', className: 'nv-input', value: settings.runningText, maxlength: '32', placeholder: 'Chữ hiện khi AI đang chạy (VD: đang hồi đáp…)', onInput: (e) => setSetting('runningText', e.target.value) });
      const placeholderInput = el('input', { type: 'text', className: 'nv-input', value: settings.placeholder, maxlength: '60', placeholder: 'Tự gõ chữ ô nhập hoặc chọn gợi ý...', onInput: (e) => setSetting('placeholder', e.target.value) });

      container.appendChild(el('div', { className: 'nv-section' }, [el('div', { className: 'nv-label-row' }, [el('span', { className: 'nv-label', text: 'Chữ nút Run tùy chỉnh' })]), runInput, makePresetChips(RUN_PRESETS, 'runText', runInput)]));
      container.appendChild(el('div', { className: 'nv-section' }, [el('div', { className: 'nv-label-row' }, [el('span', { className: 'nv-label', text: 'Chữ khi AI đang trả lời (Tránh bấm nhầm Stop)' })]), runningInput, makePresetChips(RUNNING_PRESETS, 'runningText', runningInput)]));
      container.appendChild(el('div', { className: 'nv-section' }, [el('div', { className: 'nv-label-row' }, [el('span', { className: 'nv-label', text: 'Chữ gợi ý ô nhập (Placeholder)' })]), placeholderInput, makePresetChips(PLACEHOLDER_PRESETS, 'placeholder', placeholderInput)]));
      container.appendChild(
        el('div', { className: 'nv-section' }, [
          el('div', { className: 'nv-toggle-list' }, [
            makeToggleRow('Đếm token & words mỗi output', 'Hiện ~tok · words ở đầu mỗi phản hồi AI', 'showOutputStats'),
            makeToggleRow('Hiện thứ tự phản hồi', 'Chỉ đếm output AI (bỏ qua Thinking & prompt)', 'showNumbers'),
            makeToggleRow('Thanh chấm phản hồi bên phải', 'Mỗi chấm = 1 phản hồi AI, chạm/vuốt để nhảy nhanh', 'dotRail'),
            makeToggleRow('Làm dịu thanh công cụ', 'Giảm rối mắt ở các nút phụ trên khung chat', 'dimChrome'),
          ]),
        ])
      );
      container.appendChild(el('div', { className: 'nv-section' }, [el('div', { className: 'nv-label-row' }, [el('span', { className: 'nv-label', text: 'Định dạng số thứ tự' })]), makeSegmented([{ value: 'No.1', label: 'No.1' }, { value: 'no.1', label: 'no.1' }, { value: '01', label: '01' }, { value: 'Ch.1', label: 'Chương 1' }], 'numberFormat')]));
      container.appendChild(el('div', { className: 'nv-section' }, [makeSliderRow('Vị trí nút trên cùng (Độ cao)', 'topOffset', 4, 56, 1, (v) => `${v}px`)]));
    } else if (activeTab === 'perf') {
      const deletableStat = el('span', { className: 'nv-val', text: lastThoughtStats.deletable > 0 ? `Còn ${lastThoughtStats.deletable} khối` : 'Đã sạch' });
      const batchSeg = makeSegmented([{ value: 5, label: '5 khối' }, { value: 10, label: '10 khối' }, { value: 20, label: '20 khối' }, { value: 0, label: 'Tất cả' }], 'deleteBatchSize', () => {
        confirmRealDeleteArmed = false;
        updateRealDeleteUI();
      });
      const realDeleteLabel = el('span', { text: getRealDeleteButtonLabel() });
      const realDeleteBtn = el('button', { type: 'button', className: `nv-btn-danger${confirmRealDeleteArmed ? ' is-confirm' : ''}`, disabled: isRealDeleting || lastThoughtStats.deletable === 0, onClick: () => handleRealDeleteButtonClick() }, [ICONS.trash(), realDeleteLabel]);
      const realDeleteStopBtn = el('button', { type: 'button', className: 'nv-btn-secondary nv-btn-stop', style: { display: isRealDeleting ? 'inline-flex' : 'none' }, onClick: () => { abortRealDelete = true; realDeleteProgressText = 'Đang dừng...'; updateRealDeleteUI(); } }, [ICONS.stop(), el('span', { text: 'Dừng' })]);

      uiRefs.deletableStat = deletableStat;
      uiRefs.realDeleteBtn = realDeleteBtn;
      uiRefs.realDeleteLabel = realDeleteLabel;
      uiRefs.realDeleteStopBtn = realDeleteStopBtn;

      container.appendChild(
        el('div', { className: 'nv-section' }, [
          el('div', { className: 'nv-label-row' }, [el('span', { className: 'nv-label', text: 'Xóa thật Thinking (Từ đầu chat)' }), deletableStat]),
          el('div', { className: 'nv-box' }, [
            batchSeg,
            el('div', { className: 'nv-action-stack' }, [realDeleteBtn, realDeleteStopBtn]),
            el('div', { className: 'nv-sub-note', text: 'Gọi lệnh xóa gốc từ turn Thinking cũ nhất trở xuống để giảm lag thật sự (không chạm vào truyện hay prompt).' }),
          ]),
        ])
      );

      const sweepLabel = el('span', { text: lastThoughtStats.visible > 0 ? `Ẩn nhanh (${lastThoughtStats.visible})` : 'Không có Thinking hiển thị' });
      const sweepBtn = el('button', { type: 'button', className: 'nv-btn-primary', disabled: lastThoughtStats.visible === 0 || isRealDeleting, onClick: () => quickSweepAllThinking() }, [ICONS.eyeOff(), sweepLabel]);
      const restoreLabel = el('span', { text: lastThoughtStats.hidden > 0 ? `Hiện lại (${lastThoughtStats.hidden})` : 'Hiện lại' });
      const restoreBtn = el('button', { type: 'button', className: 'nv-btn-secondary', disabled: lastThoughtStats.hidden === 0 || isRealDeleting, onClick: () => restoreAllThinking() }, [ICONS.restore(), restoreLabel]);

      uiRefs.sweepBtn = sweepBtn;
      uiRefs.sweepBtnLabel = sweepLabel;
      uiRefs.restoreBtn = restoreBtn;
      uiRefs.restoreBtnLabel = restoreLabel;

      container.appendChild(el('div', { className: 'nv-section' }, [el('div', { className: 'nv-label-row' }, [el('span', { className: 'nv-label', text: 'Ẩn tạm Thinking (Khôi phục được)' })]), el('div', { className: 'nv-action-stack' }, [sweepBtn, restoreBtn])]));
      container.appendChild(
        el('div', { className: 'nv-section' }, [
          el('div', { className: 'nv-toggle-list' }, [
            makeToggleRow('Nút × trực tiếp trên từng Thinking', 'Ẩn tạm từng khối suy nghĩ chỉ với 1 chạm', 'inlineThoughtDismiss'),
            makeToggleRow('Tự động ẩn Thinking khi viết xong', 'Tự thu gọn & ẩn suy nghĩ để đọc liền mạch', 'autoHideThinking'),
            makeToggleRow('Ghim nút ẩn nhanh ở thanh trên', 'Đặt biểu tượng ẩn nhanh cạnh nút theme trên cùng', 'pinQuickSweep'),
            makeToggleRow('Tối ưu chống giật lag (Khuyên bật)', 'Bật content-visibility cho các chương ngoài màn hình', 'perfMode'),
          ]),
        ])
      );
    }
  }

  function updateTriggerUI() {
    if (!uiRefs.triggerSep || !uiRefs.quickSweepBtn) return;
    const pinned = !!settings.pinQuickSweep;
    uiRefs.triggerSep.style.display = pinned ? 'block' : 'none';
    uiRefs.quickSweepBtn.style.display = pinned ? 'inline-flex' : 'none';
  }

  function setPanelOpen(open) {
    panelOpen = open;
    if (!open) {
      confirmRealDeleteArmed = false;
      clearTimeout(confirmRealDeleteTimer);
    }
    if (!uiRefs.panel) return;
    uiRefs.panel.classList.toggle('open', open);
    uiRefs.backdrop.classList.toggle('open', open);
    uiRefs.triggerBtn.classList.toggle('is-open', open);
    if (open) {
      updateOutputNumbersAndStats();
      syncThinkingBlocks();
      renderTabContent();
    }
  }

  function showToast(message, undoCallback) {
    if (!uiRefs.toast) return;
    clearTimeout(toastTimer);
    while (uiRefs.toast.firstChild) uiRefs.toast.removeChild(uiRefs.toast.firstChild);
    uiRefs.toast.appendChild(el('span', { text: message }));
    if (typeof undoCallback === 'function') {
      uiRefs.toast.appendChild(el('button', { type: 'button', className: 'nv-toast-undo', text: 'Hoàn tác', onClick: () => { undoCallback(); uiRefs.toast.classList.remove('show'); } }));
    }
    uiRefs.toast.classList.add('show');
    toastTimer = setTimeout(() => uiRefs.toast.classList.remove('show'), 4200);
  }

  function mountUI() {
    if (!document.body || document.getElementById('nocturne-ui-root')) return;
    const host = document.createElement('div');
    host.id = 'nocturne-ui-root';
    shadowRoot = host.attachShadow({ mode: 'open' });

    const style = document.createElement('style');
    style.textContent = UI_CSS;
    shadowRoot.appendChild(style);

    const triggerBtn = el('button', { type: 'button', className: 'nv-trigger-btn', title: 'Nocturne Theme (Alt+Shift+N)', 'aria-label': 'Mở cài đặt giao diện Nocturne', onClick: () => setPanelOpen(!panelOpen) }, [ICONS.star()]);
    const triggerSep = el('span', { className: 'nv-trigger-sep', style: { display: 'none' } });
    const quickSweepBadge = el('span', { className: 'nv-badge-count', style: { display: 'none' } });
    const quickSweepBtn = el('button', { type: 'button', className: 'nv-quick-sweep-btn', title: 'Ẩn nhanh Thinking (Alt+Shift+T)', 'aria-label': 'Ẩn nhanh Thinking', style: { display: 'none' }, onClick: () => quickSweepAllThinking() }, [ICONS.eyeOff(), quickSweepBadge]);
    const triggerWrap = el('div', { className: 'nv-trigger-wrap' }, [triggerBtn, triggerSep, quickSweepBtn]);

    const dotTrack = el('div', { className: 'nv-dot-track' });
    const dotRail = el('div', { className: 'nv-dot-rail', role: 'navigation', 'aria-label': 'Mục lục phản hồi' }, [dotTrack]);
    const dotPreviewTitle = el('div', { className: 'nv-dot-preview-title' });
    const dotPreviewSnippet = el('div', { className: 'nv-dot-preview-snippet' });
    const dotPreview = el('div', { className: 'nv-dot-preview' }, [dotPreviewTitle, dotPreviewSnippet]);

    const scrubFromClientY = (clientY) => {
      if (modelTurnsList.length === 0) return;
      const rect = dotTrack.getBoundingClientRect();
      if (rect.height <= 0) return;
      const idx = Math.floor(Math.min(0.9999, Math.max(0, (clientY - rect.top) / rect.height)) * modelTurnsList.length);
      highlightActiveDot(idx);
      showDotPreview(idx, true);
      if (!scrubJumpTimer) {
        scrubJumpTimer = setTimeout(() => {
          scrubJumpTimer = null;
          if (modelTurnsList[activeDotIndex]) { try { modelTurnsList[activeDotIndex].scrollIntoView({ behavior: 'auto', block: 'start' }); } catch {} }
        }, 70);
      }
    };

    dotRail.addEventListener('touchstart', (e) => { if (!e.touches || !e.touches[0]) return; e.preventDefault(); isScrubbingDots = true; dotRail.classList.add('scrubbing'); scrubFromClientY(e.touches[0].clientY); }, { passive: false });
    dotRail.addEventListener('touchmove', (e) => { if (!isScrubbingDots || !e.touches || !e.touches[0]) return; e.preventDefault(); scrubFromClientY(e.touches[0].clientY); }, { passive: false });
    const endScrub = () => {
      if (!isScrubbingDots) return;
      isScrubbingDots = false;
      dotRail.classList.remove('scrubbing');
      clearTimeout(scrubJumpTimer);
      scrubJumpTimer = null;
      if (modelTurnsList[activeDotIndex]) jumpToModelTurn(activeDotIndex, 'smooth');
      hideDotPreviewSoon();
    };
    dotRail.addEventListener('touchend', endScrub);
    dotRail.addEventListener('touchcancel', endScrub);

    const backdrop = el('div', { className: 'nv-backdrop', onClick: () => setPanelOpen(false) });
    const turnStat = el('span', { className: 'nv-stat', text: '0 phản hồi' });
    const header = el('div', { className: 'nv-header' }, [
      el('div', { className: 'nv-brand' }, [el('span', { className: 'nv-title', text: 'Nocturne' }), turnStat]),
      el('button', { type: 'button', className: 'nv-close', 'aria-label': 'Đóng', onClick: () => setPanelOpen(false) }, [ICONS.close()]),
    ]);

    const tabButtons = [];
    const tabsBar = el('div', { className: 'nv-tabs' });
    for (const t of [{ id: 'theme', label: 'Giao diện' }, { id: 'type', label: 'Văn bản' }, { id: 'custom', label: 'Tùy biến' }, { id: 'perf', label: 'Hiệu năng' }]) {
      const btn = el('button', {
        type: 'button',
        className: `nv-tab${activeTab === t.id ? ' active' : ''}`,
        text: t.label,
        onClick: () => {
          activeTab = t.id;
          for (const b of tabButtons) b.classList.toggle('active', b === btn);
          renderTabContent();
        },
      });
      tabButtons.push(btn);
      tabsBar.appendChild(btn);
    }

    const body = el('div', { className: 'nv-body' });
    const footer = el('div', { className: 'nv-footer' }, [
      el('span', { className: 'nv-hint', text: 'Alt+Shift+T: Ẩn Thinking' }),
      el('button', {
        type: 'button',
        className: 'nv-reset-btn',
        text: 'Mặc định',
        onClick: () => {
          settings = { ...DEFAULT_SETTINGS };
          saveSettings();
          applySettingsToPage(true);
          renderTabContent();
          showToast('Đã khôi phục cài đặt mặc định');
        },
      }),
    ]);

    const panel = el('div', { className: 'nv-panel', role: 'dialog', 'aria-label': 'Nocturne Settings' }, [el('div', { className: 'nv-sheet-handle' }), header, tabsBar, body, footer]);
    const toast = el('div', { className: 'nv-toast', role: 'status', 'aria-live': 'polite' });

    shadowRoot.append(triggerWrap, dotRail, dotPreview, backdrop, panel, toast);
    document.body.appendChild(host);

    uiRefs = { triggerBtn, triggerSep, quickSweepBtn, quickSweepBadge, dotRail, dotTrack, dotPreview, dotPreviewTitle, dotPreviewSnippet, backdrop, panel, body, turnStat, toast };
    updateTriggerUI();
    renderTabContent();
  }

  /* =========================================================================
   * 11. LEAN OBSERVER, INSTANT RUN/RERUN DETECTION & BOOTSTRAP
   * ========================================================================= */
  function scheduleScan() {
    if (scanTimer || isRealDeleting) return;
    scanTimer = setTimeout(() => {
      scanTimer = null;
      if (isRealDeleting) return;
      requestAnimationFrame(() => {
        lockIOSInputAutoZoom();
        ensureBgLayer();
        syncLeftMenuDrawer();
        syncHistoryPage();
        tagHeaderBranding();
        tagPromptComposer();
        syncEditTextareas();
        clearOpaqueShellContainers();
        updateOutputNumbersAndStats();
        updateFloatingTurnActions();
        syncThinkingBlocks();
        updateRunButton();
        updatePlaceholder();
      });
    }, 420);
  }

  function nudgeRunStateCheck() {
    setTimeout(updateRunButton, 80);
    setTimeout(updateRunButton, 300);
    setTimeout(updateRunButton, 750);
  }

  function startObserver() {
    if (!document.body) return;

    const observer = new MutationObserver((mutations) => {
      if (isRealDeleting) return;
      for (const m of mutations) {
        if (m.addedNodes.length === 0 && m.removedNodes.length === 0) continue;
        const tgt = m.target;
        if (tgt && (tgt.id === 'nocturne-ui-root' || tgt.id === 'nv-bg-layer')) continue;
        if (tgt && tgt.classList && (tgt.classList.contains('nv-output-meta') || tgt.classList.contains('nv-composer-ornament'))) continue;
        scheduleScan();
        return;
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });

    document.addEventListener(
      'click',
      (e) => {
        const btn = e.target && e.target.closest ? e.target.closest('button') : null;
        if (!btn) return;
        if (
          btn.closest('ms-run-button, [data-nv-composer="1"]') ||
          /rerun|run|stop|cancel/i.test(btn.getAttribute('aria-label') || '')
        ) {
          nudgeRunStateCheck();
        }
      },
      { passive: true, capture: true }
    );

    document.addEventListener(
      'pointerdown',
      (e) => {
        if (isRealDeleting) return;
        const target = e.target;
        if (target && target.closest && target.closest('button, a, input, textarea, [role="menuitem"]')) return;
        const turn = target && target.closest ? target.closest('ms-chat-turn') : null;
        if (activeTappedTurn && activeTappedTurn !== turn) activeTappedTurn.removeAttribute('data-nv-tapped');
        activeTappedTurn = turn;
        if (turn) {
          turn.setAttribute('data-nv-tapped', '1');
          turn.setAttribute('data-nv-inview', '1');
          visibleTurns.add(turn);
        }
        requestAnimationFrame(() => updateFloatingTurnActions());
      },
      { passive: true }
    );

    const origPush = history.pushState;
    const origReplace = history.replaceState;
    history.pushState = function (...args) { const r = origPush.apply(this, args); scheduleScan(); return r; };
    history.replaceState = function (...args) { const r = origReplace.apply(this, args); scheduleScan(); return r; };
    window.addEventListener('popstate', scheduleScan);
    window.addEventListener('scroll', onScrollTick, { passive: true, capture: true });
    window.addEventListener('resize', () => {
      clearOpaqueShellContainers();
      renderBackground(false);
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) nudgeRunStateCheck();
      if (e.key === 'Escape' && panelOpen) return setPanelOpen(false);
      if (e.altKey && e.shiftKey) {
        const k = e.key.toLowerCase();
        if (k === 't') { e.preventDefault(); quickSweepAllThinking(); }
        else if (k === 'n') { e.preventDefault(); setPanelOpen(!panelOpen); }
      }
    });
  }

  lockIOSInputAutoZoom();
  injectBaseStyle();
  ensureFontsLoaded();
  applySettingsToPage(false);

  function onReady() {
    lockIOSInputAutoZoom();
    ensureBgLayer();
    mountUI();
    applySettingsToPage(true);
    startObserver();
    setTimeout(scheduleScan, 450);
    setTimeout(scheduleScan, 1500);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', onReady, { once: true });
  else onReady();
})();
