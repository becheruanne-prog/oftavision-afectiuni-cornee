// Anatomical SVG illustration library — clinical, line-art style
// Each function returns an SVG string. Color: var(--accent) #1E56A0, var(--ink-3) #5a5f75
window.OV_ILLU = {

// === HUB / general anatomy
"eye-anatomy": () => `
<svg viewBox="0 0 480 360" xmlns="http://www.w3.org/2000/svg" aria-label="Anatomia ochiului">
  <defs>
    <linearGradient id="eg-iris" x1="0" x2="1">
      <stop offset="0" stop-color="#1E56A0"/><stop offset="1" stop-color="#0f2f5c"/>
    </linearGradient>
  </defs>
  <ellipse cx="240" cy="180" rx="170" ry="130" fill="#fff" stroke="#1E56A0" stroke-width="2"/>
  <circle cx="240" cy="180" r="78" fill="url(#eg-iris)"/>
  <circle cx="240" cy="180" r="26" fill="#0a1a30"/>
  <circle cx="226" cy="166" r="10" fill="#fff" opacity="0.4"/>
  <!-- cornea curve -->
  <path d="M 70 180 Q 80 110 240 100 Q 400 110 410 180" fill="none" stroke="#1E56A0" stroke-width="2" stroke-dasharray="4 4" opacity="0.5"/>
  <!-- labels -->
  <g font-family="JetBrains Mono, monospace" font-size="10" fill="#5a5f75" font-weight="500">
    <line x1="240" y1="100" x2="240" y2="50" stroke="#5a5f75" stroke-width="1"/>
    <text x="240" y="42" text-anchor="middle">CORNEE</text>
    <line x1="180" y1="180" x2="100" y2="180" stroke="#5a5f75" stroke-width="1"/>
    <text x="92" y="184" text-anchor="end">IRIS</text>
    <line x1="240" y1="206" x2="240" y2="270" stroke="#5a5f75" stroke-width="1"/>
    <text x="240" y="284" text-anchor="middle">PUPILĂ</text>
    <line x1="320" y1="200" x2="400" y2="240" stroke="#5a5f75" stroke-width="1"/>
    <text x="404" y="244">CRISTALIN</text>
  </g>
</svg>`,

// === Cornea — 5 layers cross-section
"cornea-layers": () => `
<svg viewBox="0 0 480 360" xmlns="http://www.w3.org/2000/svg" aria-label="Cele cinci straturi ale corneei">
  <g transform="translate(40,30)">
    <!-- 5 layered curves -->
    <path d="M 20 20 Q 200 -10 380 20" fill="none" stroke="#1E56A0" stroke-width="3"/>
    <path d="M 20 35 Q 200 5 380 35" fill="none" stroke="#1E56A0" stroke-width="2" opacity="0.85"/>
    <path d="M 20 80 Q 200 50 380 80" fill="none" stroke="#1E56A0" stroke-width="6" opacity="0.5"/>
    <path d="M 20 200 Q 200 170 380 200" fill="none" stroke="#1E56A0" stroke-width="2" opacity="0.85"/>
    <path d="M 20 220 Q 200 190 380 220" fill="none" stroke="#1E56A0" stroke-width="3"/>
    <!-- labels -->
    <g font-family="JetBrains Mono, monospace" font-size="10" fill="#5a5f75" font-weight="500">
      <text x="395" y="22">EPITELIU</text>
      <text x="395" y="40">B. BOWMAN</text>
      <text x="395" y="84">STROMA</text>
      <text x="395" y="204">DESCEMET</text>
      <text x="395" y="224">ENDOTELIU</text>
    </g>
    <!-- thickness arrow -->
    <line x1="0" y1="20" x2="0" y2="220" stroke="#1E56A0" stroke-width="1"/>
    <line x1="-4" y1="20" x2="4" y2="20" stroke="#1E56A0" stroke-width="1"/>
    <line x1="-4" y1="220" x2="4" y2="220" stroke="#1E56A0" stroke-width="1"/>
    <text x="-12" y="125" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="10" fill="#1E56A0" font-weight="700" transform="rotate(-90 -12 125)">~550 μm</text>
  </g>
</svg>`,

// === Keratoconus cone shape
"keratoconus-cone": () => `
<svg viewBox="0 0 480 360" xmlns="http://www.w3.org/2000/svg" aria-label="Keratoconus — formă de con">
  <g transform="translate(0,40)">
    <!-- Normal cornea (dashed) -->
    <path d="M 60 200 Q 240 60 420 200" fill="none" stroke="#5a5f75" stroke-width="2" stroke-dasharray="5 5" opacity="0.5"/>
    <!-- Keratoconus -->
    <path d="M 60 200 Q 180 100 240 30 Q 300 100 420 200" fill="none" stroke="#1E56A0" stroke-width="3"/>
    <!-- baseline -->
    <line x1="60" y1="200" x2="420" y2="200" stroke="#1E56A0" stroke-width="2"/>
    <!-- apex marker -->
    <circle cx="240" cy="30" r="5" fill="#c64b1e"/>
    <line x1="240" y1="35" x2="240" y2="200" stroke="#c64b1e" stroke-width="1" stroke-dasharray="3 3"/>
    <!-- labels -->
    <g font-family="JetBrains Mono, monospace" font-size="10" fill="#5a5f75" font-weight="500">
      <text x="240" y="20" text-anchor="middle" fill="#c64b1e" font-weight="700">APEX</text>
      <text x="80" y="220">NORMAL ↗</text>
      <text x="240" y="240" text-anchor="middle" fill="#1E56A0" font-weight="700">KERATOCONUS</text>
    </g>
  </g>
</svg>`,

// === Topography — colored map
"keratoconus-topography": () => `
<svg viewBox="0 0 360 360" xmlns="http://www.w3.org/2000/svg" aria-label="Topografie keratoconus">
  <defs>
    <radialGradient id="topo" cx="50%" cy="60%">
      <stop offset="0" stop-color="#c64b1e"/>
      <stop offset="0.25" stop-color="#e89a3a"/>
      <stop offset="0.5" stop-color="#d4c93a"/>
      <stop offset="0.7" stop-color="#5fa37e"/>
      <stop offset="0.9" stop-color="#2a64a8"/>
      <stop offset="1" stop-color="#1E56A0"/>
    </radialGradient>
  </defs>
  <circle cx="180" cy="180" r="160" fill="url(#topo)" stroke="#1E56A0" stroke-width="2"/>
  <!-- isokeratic rings -->
  <g fill="none" stroke="#fff" stroke-width="0.6" opacity="0.4">
    <circle cx="180" cy="200" r="20"/>
    <circle cx="180" cy="195" r="40"/>
    <circle cx="180" cy="190" r="65"/>
    <circle cx="180" cy="185" r="95"/>
    <circle cx="180" cy="180" r="125"/>
  </g>
  <!-- crosshair -->
  <line x1="20" y1="180" x2="340" y2="180" stroke="#fff" stroke-width="0.6" opacity="0.4"/>
  <line x1="180" y1="20" x2="180" y2="340" stroke="#fff" stroke-width="0.6" opacity="0.4"/>
  <text x="180" y="356" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" fill="#5a5f75" font-weight="700">MS-39 · TOMOGRAFIE</text>
</svg>`,

// === Vision blur sequence
"vision-blur": () => `
<svg viewBox="0 0 480 200" xmlns="http://www.w3.org/2000/svg" aria-label="Vedere normală vs. încețoșată">
  <g>
    <rect x="20" y="40" width="130" height="120" rx="8" fill="#fff" stroke="#1E56A0" stroke-width="1.5"/>
    <text x="85" y="106" text-anchor="middle" font-family="Plus Jakarta Sans" font-size="48" font-weight="700" fill="#1E56A0">A</text>
    <text x="85" y="180" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" fill="#5a5f75" font-weight="600">NORMAL</text>
  </g>
  <g transform="translate(165,0)">
    <rect x="20" y="40" width="130" height="120" rx="8" fill="#fff" stroke="#1E56A0" stroke-width="1.5"/>
    <text x="85" y="106" text-anchor="middle" font-family="Plus Jakarta Sans" font-size="48" font-weight="700" fill="#1E56A0" filter="blur(2px)" opacity="0.7">A</text>
    <text x="85" y="180" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" fill="#5a5f75" font-weight="600">CEAȚĂ</text>
  </g>
  <g transform="translate(310,0)">
    <rect x="20" y="40" width="130" height="120" rx="8" fill="#fff" stroke="#1E56A0" stroke-width="1.5"/>
    <text x="65" y="106" font-family="Plus Jakarta Sans" font-size="48" font-weight="700" fill="#1E56A0" opacity="0.85">A</text>
    <text x="105" y="120" font-family="Plus Jakarta Sans" font-size="40" font-weight="700" fill="#1E56A0" opacity="0.55">A</text>
    <text x="85" y="180" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" fill="#5a5f75" font-weight="600">DUBLĂ · ASTIGM.</text>
  </g>
</svg>`,

// === Fuchs endothelium guttata
"fuchs-endothelium": () => `
<svg viewBox="0 0 480 360" xmlns="http://www.w3.org/2000/svg" aria-label="Endoteliu cornean — distrofia Fuchs">
  <g transform="translate(40,30)">
    <text x="0" y="-8" font-family="JetBrains Mono, monospace" font-size="10" fill="#1E56A0" font-weight="700">ENDOTELIU NORMAL</text>
    <g transform="translate(0,0)">
      ${Array.from({length: 30}, (_, i) => {
        const x = (i % 10) * 40 + 20;
        const y = Math.floor(i / 10) * 40 + 20;
        return `<polygon points="${x-18},${y} ${x-9},${y-15} ${x+9},${y-15} ${x+18},${y} ${x+9},${y+15} ${x-9},${y+15}" fill="none" stroke="#1E56A0" stroke-width="1.4"/>`;
      }).join('')}
    </g>
    <text x="0" y="170" font-family="JetBrains Mono, monospace" font-size="10" fill="#c64b1e" font-weight="700">DISTROFIA FUCHS — CORNEA GUTTATA</text>
    <g transform="translate(0,180)">
      ${Array.from({length: 30}, (_, i) => {
        const x = (i % 10) * 40 + 20;
        const y = Math.floor(i / 10) * 40 + 20;
        const drop = [3, 7, 12, 16, 22, 26].includes(i);
        return `<polygon points="${x-18},${y} ${x-9},${y-15} ${x+9},${y-15} ${x+18},${y} ${x+9},${y+15} ${x-9},${y+15}" fill="${drop ? '#1E56A0' : 'none'}" stroke="#1E56A0" stroke-width="${drop ? 0 : 1.4}" opacity="${drop ? 1 : 0.6}"/>`;
      }).join('')}
    </g>
  </g>
</svg>`,

// === Fuchs mechanism — pump failure
"fuchs-mechanism": () => `
<svg viewBox="0 0 480 280" xmlns="http://www.w3.org/2000/svg" aria-label="Mecanism distrofie Fuchs">
  <g transform="translate(40,30)">
    <!-- normal pump -->
    <rect x="0" y="0" width="180" height="120" rx="8" fill="#fff" stroke="#1E56A0" stroke-width="1.5"/>
    <text x="90" y="20" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" fill="#1E56A0" font-weight="700">NORMAL</text>
    <line x1="20" y1="100" x2="160" y2="100" stroke="#1E56A0" stroke-width="2"/>
    <g fill="#1E56A0">
      <circle cx="40" cy="55" r="3"/><circle cx="70" cy="50" r="3"/><circle cx="100" cy="58" r="3"/>
      <circle cx="130" cy="52" r="3"/>
    </g>
    <g stroke="#1E56A0" stroke-width="1" fill="none">
      <path d="M 40 55 L 40 95" marker-end="url(#arr1)"/>
      <path d="M 70 50 L 70 95" marker-end="url(#arr1)"/>
      <path d="M 100 58 L 100 95" marker-end="url(#arr1)"/>
      <path d="M 130 52 L 130 95" marker-end="url(#arr1)"/>
    </g>
    <defs>
      <marker id="arr1" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto"><path d="M 0 0 L 6 3 L 0 6 z" fill="#1E56A0"/></marker>
    </defs>
    <!-- failed pump -->
    <g transform="translate(220,0)">
      <rect x="0" y="0" width="180" height="120" rx="8" fill="#eef2fa" stroke="#c64b1e" stroke-width="1.5"/>
      <text x="90" y="20" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" fill="#c64b1e" font-weight="700">FUCHS — EDEM</text>
      <line x1="20" y1="100" x2="160" y2="100" stroke="#c64b1e" stroke-width="2" stroke-dasharray="4 3"/>
      <g fill="#1E56A0" opacity="0.4">
        <circle cx="30" cy="50" r="4"/><circle cx="55" cy="60" r="5"/><circle cx="80" cy="45" r="4"/>
        <circle cx="105" cy="65" r="5"/><circle cx="130" cy="50" r="4"/><circle cx="155" cy="60" r="5"/>
        <circle cx="40" cy="80" r="4"/><circle cx="90" cy="80" r="5"/><circle cx="140" cy="80" r="4"/>
      </g>
    </g>
  </g>
</svg>`,

// === Morning vision pattern
"morning-vision": () => `
<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" aria-label="Vedere matinală încețoșată">
  <g>
    <text x="60" y="30" font-family="JetBrains Mono, monospace" font-size="10" fill="#5a5f75" font-weight="700">DIMINEAȚA</text>
    <text x="220" y="30" font-family="JetBrains Mono, monospace" font-size="10" fill="#5a5f75" font-weight="700">PRÂNZ</text>
    <text x="380" y="30" font-family="JetBrains Mono, monospace" font-size="10" fill="#5a5f75" font-weight="700">SEARA</text>
    <!-- arrow timeline -->
    <line x1="40" y1="50" x2="440" y2="50" stroke="#1E56A0" stroke-width="2"/>
    <polygon points="440,46 448,50 440,54" fill="#1E56A0"/>
    <!-- circles showing clarity -->
    <circle cx="80" cy="130" r="50" fill="#fff" stroke="#1E56A0" stroke-width="1.5"/>
    <circle cx="80" cy="130" r="50" fill="#1E56A0" opacity="0.35"/>
    <text x="80" y="135" text-anchor="middle" font-family="Plus Jakarta Sans" font-size="32" font-weight="700" fill="#0a1a30" opacity="0.4">A</text>

    <circle cx="240" cy="130" r="50" fill="#fff" stroke="#1E56A0" stroke-width="1.5"/>
    <circle cx="240" cy="130" r="50" fill="#1E56A0" opacity="0.18"/>
    <text x="240" y="138" text-anchor="middle" font-family="Plus Jakarta Sans" font-size="32" font-weight="700" fill="#0a1a30" opacity="0.7">A</text>

    <circle cx="400" cy="130" r="50" fill="#fff" stroke="#1E56A0" stroke-width="1.5"/>
    <text x="400" y="138" text-anchor="middle" font-family="Plus Jakarta Sans" font-size="32" font-weight="700" fill="#0a1a30">A</text>
    <!-- caption -->
    <text x="240" y="218" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" fill="#1E56A0" font-weight="700">CORNEEA SE DESHIDRATEAZĂ PE PARCURSUL ZILEI</text>
  </g>
</svg>`,

// === Edema swelling layers
"edema-swelling": () => `
<svg viewBox="0 0 480 280" xmlns="http://www.w3.org/2000/svg" aria-label="Edem cornean">
  <g transform="translate(40,40)">
    <text x="0" y="0" font-family="JetBrains Mono, monospace" font-size="10" fill="#1E56A0" font-weight="700">CORNEE NORMALĂ — 550 μm</text>
    <rect x="0" y="10" width="380" height="40" fill="#fff" stroke="#1E56A0" stroke-width="1.5" rx="2"/>
    <line x1="0" y1="20" x2="380" y2="20" stroke="#1E56A0" stroke-width="0.8" opacity="0.5"/>
    <line x1="0" y1="40" x2="380" y2="40" stroke="#1E56A0" stroke-width="0.8" opacity="0.5"/>

    <text x="0" y="100" font-family="JetBrains Mono, monospace" font-size="10" fill="#c64b1e" font-weight="700">EDEM — 720+ μm — STROMA CRESCUTĂ</text>
    <rect x="0" y="110" width="380" height="80" fill="#cdd9eb" stroke="#c64b1e" stroke-width="1.5" rx="2"/>
    <line x1="0" y1="120" x2="380" y2="120" stroke="#c64b1e" stroke-width="0.8"/>
    <line x1="0" y1="180" x2="380" y2="180" stroke="#c64b1e" stroke-width="0.8"/>
    <!-- water dots -->
    <g fill="#1E56A0" opacity="0.4">
      <circle cx="40" cy="135" r="3"/><circle cx="80" cy="145" r="4"/><circle cx="120" cy="138" r="3"/>
      <circle cx="160" cy="155" r="4"/><circle cx="200" cy="142" r="3"/><circle cx="240" cy="160" r="4"/>
      <circle cx="280" cy="148" r="3"/><circle cx="320" cy="155" r="4"/><circle cx="360" cy="140" r="3"/>
      <circle cx="60" cy="170" r="3"/><circle cx="140" cy="170" r="4"/><circle cx="220" cy="170" r="3"/><circle cx="300" cy="170" r="4"/>
    </g>
  </g>
</svg>`,

"edema-mechanism": () => window.OV_ILLU["fuchs-mechanism"](),
"vision-foggy": () => window.OV_ILLU["vision-blur"](),

// === Keratitis infiltrate
"keratitis-infiltrate": () => `
<svg viewBox="0 0 480 360" xmlns="http://www.w3.org/2000/svg" aria-label="Keratită — infiltrat cornean">
  <circle cx="240" cy="180" r="160" fill="#fff" stroke="#1E56A0" stroke-width="2"/>
  <circle cx="240" cy="180" r="80" fill="#0a1a30"/>
  <circle cx="240" cy="180" r="55" fill="#1E56A0"/>
  <circle cx="240" cy="180" r="20" fill="#0a1a30"/>
  <!-- infiltrate -->
  <ellipse cx="200" cy="160" rx="35" ry="28" fill="#f4e4d4" stroke="#c64b1e" stroke-width="1.5" opacity="0.95"/>
  <ellipse cx="200" cy="160" rx="22" ry="18" fill="#fff5e8" opacity="0.95"/>
  <!-- ulcer -->
  <ellipse cx="195" cy="158" rx="10" ry="8" fill="#c64b1e" opacity="0.4"/>
  <!-- redness around -->
  <g stroke="#c64b1e" stroke-width="1" fill="none" opacity="0.6">
    <path d="M 90 160 Q 100 155 110 162"/>
    <path d="M 92 175 Q 102 172 112 178"/>
    <path d="M 100 145 Q 108 142 116 148"/>
  </g>
  <!-- label -->
  <line x1="200" y1="125" x2="200" y2="60" stroke="#c64b1e" stroke-width="1"/>
  <text x="200" y="50" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" fill="#c64b1e" font-weight="700">INFILTRAT</text>
</svg>`,

"keratitis-types": () => `
<svg viewBox="0 0 480 280" xmlns="http://www.w3.org/2000/svg" aria-label="Tipuri de keratită">
  <g font-family="JetBrains Mono, monospace" font-size="9" fill="#5a5f75" font-weight="600">
    <g transform="translate(50,30)">
      <circle cx="0" cy="0" r="50" fill="#fff" stroke="#1E56A0" stroke-width="1.5"/>
      <ellipse cx="-15" cy="-10" rx="14" ry="10" fill="#f4e4d4" stroke="#c64b1e"/>
      <text x="0" y="80" text-anchor="middle">BACTERIANĂ</text>
    </g>
    <g transform="translate(180,30)">
      <circle cx="0" cy="0" r="50" fill="#fff" stroke="#1E56A0" stroke-width="1.5"/>
      <path d="M -20 -10 Q -10 -20 0 -10 T 20 -5 M -10 0 L 0 10 M 10 -5 L 5 5" stroke="#c64b1e" stroke-width="2" fill="none"/>
      <text x="0" y="80" text-anchor="middle">VIRALĂ (HSV)</text>
    </g>
    <g transform="translate(310,30)">
      <circle cx="0" cy="0" r="50" fill="#fff" stroke="#1E56A0" stroke-width="1.5"/>
      <g fill="#5fa37e" opacity="0.7">
        <path d="M -15 -5 Q -12 -12 -8 -10 Q -10 -3 -15 -5 z"/>
        <path d="M 5 -8 Q 12 -12 14 -6 Q 10 -2 5 -8 z"/>
        <path d="M -5 8 Q 0 4 4 10 Q -2 12 -5 8 z"/>
      </g>
      <text x="0" y="80" text-anchor="middle">FUNGICĂ</text>
    </g>
    <g transform="translate(440,30)" opacity="0.5">
      <text x="-10" y="80" text-anchor="middle" font-size="8">…</text>
    </g>
  </g>
</svg>`,

"red-eye": () => `
<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" aria-label="Ochi roșu">
  <ellipse cx="240" cy="120" rx="180" ry="80" fill="#fff" stroke="#1E56A0" stroke-width="2"/>
  <circle cx="240" cy="120" r="60" fill="#1E56A0"/>
  <circle cx="240" cy="120" r="22" fill="#0a1a30"/>
  <!-- red vessels -->
  <g stroke="#c64b1e" stroke-width="1.4" fill="none" opacity="0.85">
    <path d="M 70 110 Q 110 105 150 115"/>
    <path d="M 75 130 Q 115 125 155 135"/>
    <path d="M 65 90 Q 110 92 155 100"/>
    <path d="M 330 110 Q 370 105 410 115"/>
    <path d="M 325 130 Q 365 125 405 135"/>
    <path d="M 335 90 Q 370 92 415 100"/>
  </g>
  <text x="240" y="220" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" fill="#c64b1e" font-weight="700">CONGESTIE CILIO-CONJUNCTIVALĂ</text>
</svg>`,

// === Herpes — dendritic pattern
"herpes-dendritic": () => `
<svg viewBox="0 0 480 360" xmlns="http://www.w3.org/2000/svg" aria-label="Keratită herpetică — leziune dendritică">
  <circle cx="240" cy="180" r="160" fill="#fff" stroke="#1E56A0" stroke-width="2"/>
  <!-- dendritic lesion (fluorescein green) -->
  <g stroke="#3a8a5a" stroke-width="3" fill="none" stroke-linecap="round">
    <path d="M 180 130 Q 200 140 220 160 Q 240 180 260 200"/>
    <path d="M 200 140 L 215 130"/>
    <path d="M 220 160 L 240 150"/>
    <path d="M 240 180 L 260 170 L 270 175"/>
    <path d="M 220 160 L 215 175"/>
    <path d="M 240 180 L 235 200"/>
    <path d="M 260 200 L 270 215"/>
    <path d="M 260 200 L 280 195"/>
  </g>
  <!-- terminal bulbs -->
  <g fill="#3a8a5a">
    <circle cx="180" cy="130" r="3.5"/>
    <circle cx="215" cy="130" r="3"/>
    <circle cx="240" cy="150" r="3"/>
    <circle cx="270" cy="175" r="3"/>
    <circle cx="215" cy="175" r="3"/>
    <circle cx="235" cy="200" r="3"/>
    <circle cx="270" cy="215" r="3.5"/>
    <circle cx="280" cy="195" r="3"/>
  </g>
  <text x="240" y="340" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" fill="#1E56A0" font-weight="700">LEZIUNE DENDRITICĂ · COLORAȚIE FLUORESCEINĂ</text>
</svg>`,

"herpes-trigeminal": () => `
<svg viewBox="0 0 480 320" xmlns="http://www.w3.org/2000/svg" aria-label="Nerv trigeminal — reactivare HSV">
  <!-- face profile -->
  <path d="M 100 60 Q 130 30 200 30 Q 290 30 320 70 Q 340 130 320 200 Q 280 270 200 290 Q 130 280 100 230 Q 80 160 100 60 z" fill="#fff" stroke="#1E56A0" stroke-width="2"/>
  <!-- eye -->
  <ellipse cx="220" cy="140" rx="22" ry="12" fill="#fff" stroke="#1E56A0" stroke-width="1.5"/>
  <circle cx="220" cy="140" r="6" fill="#1E56A0"/>
  <!-- ganglion -->
  <circle cx="170" cy="100" r="10" fill="#c64b1e"/>
  <text x="135" y="80" font-family="JetBrains Mono, monospace" font-size="9" fill="#c64b1e" font-weight="700">GANGLION</text>
  <!-- nerve path -->
  <path d="M 178 105 Q 200 120 215 138" stroke="#c64b1e" stroke-width="2" fill="none" stroke-dasharray="4 3"/>
  <!-- arrow + label -->
  <text x="240" y="115" font-family="JetBrains Mono, monospace" font-size="9" fill="#c64b1e" font-weight="700">→ REACTIVARE</text>
</svg>`,

"dendritic-pattern": () => window.OV_ILLU["herpes-dendritic"](),

// === Scar + neovascularization
"scar-vessels": () => `
<svg viewBox="0 0 480 360" xmlns="http://www.w3.org/2000/svg" aria-label="Cicatrice și neovascularizație">
  <circle cx="240" cy="180" r="160" fill="#fff" stroke="#1E56A0" stroke-width="2"/>
  <!-- iris -->
  <circle cx="240" cy="180" r="80" fill="#1E56A0" opacity="0.85"/>
  <circle cx="240" cy="180" r="22" fill="#0a1a30"/>
  <!-- scar -->
  <path d="M 200 130 Q 220 120 250 130 Q 270 150 260 180 Q 240 200 220 190 Q 195 170 200 130 z" fill="#f4f0e4" stroke="#1E56A0" stroke-width="1.5" opacity="0.9"/>
  <!-- vessels -->
  <g stroke="#c64b1e" stroke-width="1.6" fill="none" stroke-linecap="round">
    <path d="M 95 175 Q 130 168 165 175 Q 180 178 195 182"/>
    <path d="M 165 175 L 175 165"/>
    <path d="M 175 165 L 185 158"/>
    <path d="M 100 195 Q 140 192 175 198"/>
    <path d="M 175 198 L 188 205"/>
  </g>
  <text x="240" y="340" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" fill="#1E56A0" font-weight="700">CICATRICE STROMALĂ + VASE PATOLOGICE</text>
</svg>`,

"scar-neovasc": () => window.OV_ILLU["scar-vessels"](),
"central-opacity": () => `
<svg viewBox="0 0 480 280" xmlns="http://www.w3.org/2000/svg" aria-label="Opacitate centrală">
  <g>
    <circle cx="120" cy="140" r="100" fill="#fff" stroke="#1E56A0" stroke-width="1.5"/>
    <circle cx="120" cy="140" r="55" fill="#1E56A0"/>
    <circle cx="120" cy="140" r="16" fill="#0a1a30"/>
    <text x="120" y="262" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" fill="#5a5f75" font-weight="700">PERIFERICĂ — VEDERE OK</text>
    <ellipse cx="80" cy="120" rx="14" ry="10" fill="#f4e4d4" stroke="#1E56A0" stroke-width="0.8"/>

    <circle cx="360" cy="140" r="100" fill="#fff" stroke="#1E56A0" stroke-width="1.5"/>
    <circle cx="360" cy="140" r="55" fill="#1E56A0"/>
    <circle cx="360" cy="140" r="16" fill="#0a1a30"/>
    <ellipse cx="360" cy="140" rx="32" ry="26" fill="#f4f0e4" stroke="#c64b1e" stroke-width="1.2" opacity="0.92"/>
    <text x="360" y="262" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" fill="#c64b1e" font-weight="700">CENTRALĂ — VEDERE AFECTATĂ</text>
  </g>
</svg>`,

// === Dystrophy deposits
"dystrophy-deposits": () => `
<svg viewBox="0 0 480 320" xmlns="http://www.w3.org/2000/svg" aria-label="Distrofii corneene — depozite">
  <g font-family="JetBrains Mono, monospace" font-size="9" fill="#5a5f75" font-weight="600">
    <g transform="translate(80,70)">
      <circle cx="0" cy="0" r="55" fill="#fff" stroke="#1E56A0" stroke-width="1.5"/>
      <g fill="#1E56A0" opacity="0.7">
        <circle cx="-10" cy="-15" r="3"/><circle cx="8" cy="-12" r="3"/><circle cx="0" cy="0" r="3"/>
        <circle cx="-15" cy="10" r="3"/><circle cx="12" cy="15" r="3"/>
      </g>
      <text x="0" y="80" text-anchor="middle" font-weight="700" fill="#1E56A0">GRANULARĂ</text>
    </g>
    <g transform="translate(240,70)">
      <circle cx="0" cy="0" r="55" fill="#fff" stroke="#1E56A0" stroke-width="1.5"/>
      <g stroke="#1E56A0" stroke-width="1.5" fill="none" opacity="0.7">
        <line x1="-25" y1="-10" x2="-5" y2="20"/>
        <line x1="-15" y1="-20" x2="20" y2="10"/>
        <line x1="0" y1="-15" x2="25" y2="15"/>
        <line x1="-20" y1="0" x2="10" y2="-10"/>
      </g>
      <text x="0" y="80" text-anchor="middle" font-weight="700" fill="#1E56A0">REȚEA (LATTICE)</text>
    </g>
    <g transform="translate(400,70)">
      <circle cx="0" cy="0" r="55" fill="#fff" stroke="#1E56A0" stroke-width="1.5"/>
      <ellipse cx="0" cy="0" rx="28" ry="20" fill="#1E56A0" opacity="0.25"/>
      <ellipse cx="0" cy="0" rx="14" ry="10" fill="#1E56A0" opacity="0.5"/>
      <text x="0" y="80" text-anchor="middle" font-weight="700" fill="#1E56A0">MACULARĂ</text>
    </g>
    <text x="240" y="240" text-anchor="middle" font-weight="700" fill="#5a5f75">DISTROFII STROMALE — IC3D</text>
  </g>
</svg>`,

"dystrophy-layers": () => window.OV_ILLU["cornea-layers"](),
"deposits-pattern": () => window.OV_ILLU["dystrophy-deposits"](),
};
