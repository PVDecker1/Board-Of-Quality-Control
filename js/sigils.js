/* =========================================================================
   14 Unique Lore-Inspired Geometric SVG Sigils (viewBox="0 0 64 64")
   ========================================================================= */

(function (global) {
  'use strict';

  const BQC = (global.BQC = global.BQC || {});

  function getSigilMarkup(colorObj) {
    const stroke = colorObj.textHex;
    const fill = colorObj.glowRgba;

    switch (colorObj.id) {
      case 'gold':
        // Sovereign winged pyramid & crown apex
        return `
          <polygon points="32,8 50,48 14,48" fill="${fill}" stroke="${stroke}" stroke-width="2.2" stroke-linejoin="round" />
          <path d="M18,30 L6,22 L12,37 M46,30 L58,22 L52,37" stroke="${stroke}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none" />
          <line x1="22" y1="32" x2="42" y2="32" stroke="${stroke}" stroke-width="1.8" />
          <polygon points="32,20 36,26 32,30 28,26" fill="${stroke}" />
          <line x1="16" y1="53" x2="48" y2="53" stroke="${stroke}" stroke-width="2" stroke-linecap="round" />
        `;

      case 'silver':
        // Faceted diamond & twin orbital commerce rings
        return `
          <ellipse cx="32" cy="32" rx="25" ry="11" transform="rotate(-24 32 32)" fill="none" stroke="${stroke}" stroke-width="1.6" opacity="0.7" />
          <ellipse cx="32" cy="32" rx="25" ry="11" transform="rotate(24 32 32)" fill="none" stroke="${stroke}" stroke-width="1.6" opacity="0.7" />
          <polygon points="32,10 46,32 32,54 18,32" fill="${fill}" stroke="${stroke}" stroke-width="2.2" stroke-linejoin="round" />
          <polyline points="18,32 32,24 46,32 32,40 18,32" fill="none" stroke="${stroke}" stroke-width="1.5" />
          <circle cx="32" cy="32" r="3" fill="${stroke}" />
        `;

      case 'white':
        // Ceremonial judicial scales & radiant star pillar
        return `
          <line x1="32" y1="12" x2="32" y2="52" stroke="${stroke}" stroke-width="2.2" stroke-linecap="round" />
          <line x1="14" y1="22" x2="50" y2="22" stroke="${stroke}" stroke-width="2.2" stroke-linecap="round" />
          <path d="M14,22 L9,36 Q14,41 19,36 Z" fill="${fill}" stroke="${stroke}" stroke-width="1.8" stroke-linejoin="round" />
          <path d="M50,22 L45,36 Q50,41 55,36 Z" fill="${fill}" stroke="${stroke}" stroke-width="1.8" stroke-linejoin="round" />
          <polygon points="32,7 35,12 32,17 29,12" fill="${stroke}" />
          <line x1="21" y1="52" x2="43" y2="52" stroke="${stroke}" stroke-width="2.4" stroke-linecap="round" />
        `;

      case 'copper':
        // Administrative keystone & interlocking precision gear
        return `
          <circle cx="32" cy="32" r="18" fill="${fill}" stroke="${stroke}" stroke-width="2.2" stroke-dasharray="6 4" />
          <polygon points="22,18 42,18 37,48 27,48" fill="none" stroke="${stroke}" stroke-width="2.2" stroke-linejoin="round" />
          <line x1="20" y1="27" x2="44" y2="27" stroke="${stroke}" stroke-width="1.8" />
          <circle cx="32" cy="36" r="3.5" fill="${stroke}" />
        `;

      case 'blue':
        // Void astrolabe & 4-point navigational star
        return `
          <circle cx="32" cy="32" r="22" fill="${fill}" stroke="${stroke}" stroke-width="1.8" />
          <circle cx="32" cy="32" r="13" fill="none" stroke="${stroke}" stroke-width="1.4" stroke-dasharray="3 3" />
          <polygon points="32,7 36,28 57,32 36,36 32,57 28,36 7,32 28,28" fill="${stroke}" opacity="0.92" />
          <circle cx="32" cy="32" r="3" fill="#0B0D12" />
        `;

      case 'yellow':
        // Empirical atomic orbital & radiant nucleus
        return `
          <ellipse cx="32" cy="32" rx="24" ry="10" fill="${fill}" stroke="${stroke}" stroke-width="1.8" />
          <ellipse cx="32" cy="32" rx="24" ry="10" transform="rotate(60 32 32)" fill="none" stroke="${stroke}" stroke-width="1.8" />
          <ellipse cx="32" cy="32" rx="24" ry="10" transform="rotate(120 32 32)" fill="none" stroke="${stroke}" stroke-width="1.8" />
          <circle cx="32" cy="32" r="5" fill="${stroke}" />
          <circle cx="52" cy="32" r="2.2" fill="${stroke}" />
          <circle cx="22" cy="14.5" r="2.2" fill="${stroke}" />
          <circle cx="22" cy="49.5" r="2.2" fill="${stroke}" />
        `;

      case 'green':
        // Hexagonal circuit matrix & linked data nodes
        return `
          <polygon points="32,8 53,20 53,44 32,56 11,44 11,20" fill="${fill}" stroke="${stroke}" stroke-width="2.2" stroke-linejoin="round" />
          <polyline points="20,25 27,25 32,32 37,25 44,25" fill="none" stroke="${stroke}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
          <polyline points="20,39 27,39 32,32 37,39 44,39" fill="none" stroke="${stroke}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
          <circle cx="20" cy="25" r="2.6" fill="${stroke}" />
          <circle cx="44" cy="25" r="2.6" fill="${stroke}" />
          <circle cx="20" cy="39" r="2.6" fill="${stroke}" />
          <circle cx="44" cy="39" r="2.6" fill="${stroke}" />
          <circle cx="32" cy="32" r="3.4" fill="${stroke}" />
        `;

      case 'violet':
        // Refractive prism & visionary artistic eye
        return `
          <polygon points="32,9 56,49 8,49" fill="${fill}" stroke="${stroke}" stroke-width="2.2" stroke-linejoin="round" />
          <path d="M18,37 Q32,23 46,37 Q32,48 18,37 Z" fill="none" stroke="${stroke}" stroke-width="2" stroke-linejoin="round" />
          <circle cx="32" cy="36.5" r="4.2" fill="${stroke}" />
          <line x1="32" y1="15" x2="32" y2="23" stroke="${stroke}" stroke-width="1.6" stroke-linecap="round" />
        `;

      case 'orange':
        // Forged hex-bolt crest & structural precision truss
        return `
          <polygon points="32,7 54,19.5 54,44.5 32,57 10,44.5 10,19.5" fill="${fill}" stroke="${stroke}" stroke-width="2.4" stroke-linejoin="round" />
          <polygon points="32,17 45,24.5 45,39.5 32,47 19,39.5 19,24.5" fill="none" stroke="${stroke}" stroke-width="1.8" />
          <line x1="19" y1="24.5" x2="45" y2="39.5" stroke="${stroke}" stroke-width="1.8" />
          <line x1="45" y1="24.5" x2="19" y2="39.5" stroke="${stroke}" stroke-width="1.8" />
          <circle cx="32" cy="32" r="4" fill="${stroke}" />
        `;

      case 'gray':
        // Tactical kite shield & precision double chevron
        return `
          <path d="M32,8 L52,16 V32 C52,44 43,52 32,57 C21,52 12,44 12,32 V16 Z" fill="${fill}" stroke="${stroke}" stroke-width="2.2" stroke-linejoin="round" />
          <polyline points="21,28 32,37 43,28" fill="none" stroke="${stroke}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
          <polyline points="21,37 32,46 43,37" fill="none" stroke="${stroke}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
          <circle cx="32" cy="21" r="2.6" fill="${stroke}" />
        `;

      case 'brown':
        // Stewardship sanctuary arch & symmetrical leaf stalk
        return `
          <path d="M14,52 V28 A18,18 0 0 1 50,28 V52 Z" fill="${fill}" stroke="${stroke}" stroke-width="2.2" stroke-linejoin="round" />
          <line x1="32" y1="18" x2="32" y2="48" stroke="${stroke}" stroke-width="2" stroke-linecap="round" />
          <path d="M32,26 C24,23 21,28 24,33 C27,36 32,34 32,34" fill="none" stroke="${stroke}" stroke-width="1.9" stroke-linecap="round" />
          <path d="M32,26 C40,23 43,28 40,33 C37,36 32,34 32,34" fill="none" stroke="${stroke}" stroke-width="1.9" stroke-linecap="round" />
          <path d="M32,37 C25,36 22,40 25,44 C28,46 32,44 32,44" fill="none" stroke="${stroke}" stroke-width="1.9" stroke-linecap="round" />
          <path d="M32,37 C39,36 42,40 39,44 C36,46 32,44 32,44" fill="none" stroke="${stroke}" stroke-width="1.9" stroke-linecap="round" />
        `;

      case 'obsidian':
        // Vanguard horned crescent & central spearhead
        return `
          <path d="M14,16 C11,30 16,44 32,52 C48,44 53,30 50,16 C47,26 42,35 32,40 C22,35 17,26 14,16 Z" fill="${fill}" stroke="${stroke}" stroke-width="2.2" stroke-linejoin="round" />
          <polygon points="32,8 39,28 32,44 25,28" fill="${stroke}" opacity="0.92" />
          <line x1="32" y1="44" x2="32" y2="56" stroke="${stroke}" stroke-width="2.4" stroke-linecap="round" />
        `;

      case 'pink':
        // Diplomatic mirrored lotus & faceted core
        return `
          <path d="M32,12 C39,22 39,35 32,44 C25,35 25,22 32,12 Z" fill="${fill}" stroke="${stroke}" stroke-width="2.2" stroke-linejoin="round" />
          <path d="M13,25 C22,25 28,32 30,43 C20,42 14,35 13,25 Z" fill="${fill}" stroke="${stroke}" stroke-width="2" stroke-linejoin="round" />
          <path d="M51,25 C42,25 36,32 34,43 C44,42 50,35 51,25 Z" fill="${fill}" stroke="${stroke}" stroke-width="2" stroke-linejoin="round" />
          <polygon points="32,44 38,50 32,55 26,50" fill="${stroke}" />
          <circle cx="32" cy="28" r="2.8" fill="${stroke}" />
        `;

      case 'red':
        // Rising sickle-arc encircling a bold helldiver flame/drill
        return `
          <path d="M46,16 A20,20 0 1 0 46,48" fill="none" stroke="${stroke}" stroke-width="2.6" stroke-linecap="round" />
          <path d="M33,13 C41,22 44,30 39,40 C36,45 31,48 27,45 C23,41 24,33 29,27 C29,31 31,33 33,31 C35,27 33,20 33,13 Z" fill="${fill}" stroke="${stroke}" stroke-width="2" stroke-linejoin="round" />
          <line x1="42" y1="44" x2="53" y2="54" stroke="${stroke}" stroke-width="2.6" stroke-linecap="round" />
          <circle cx="32" cy="37" r="2.5" fill="${stroke}" />
        `;

      default:
        return `
          <polygon points="32,6 56,20 56,44 32,58 8,44 8,20" stroke="${stroke}" stroke-width="2.4" fill="${fill}" />
          <polygon points="32,14 48,42 16,42" stroke="${stroke}" stroke-width="2" fill="none" />
          <circle cx="32" cy="33" r="4" fill="${stroke}" />
        `;
    }
  }

  function renderSigilSvg(svgElOrId, colorObj) {
    const svg = typeof svgElOrId === 'string'
      ? document.getElementById(svgElOrId)
      : svgElOrId;
    if (!svg || !colorObj) return;
    svg.innerHTML = getSigilMarkup(colorObj);
  }

  BQC.SIGILS = {
    getSigilMarkup,
    renderSigilSvg
  };
})(window);
