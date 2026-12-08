// Drawn assets for the reels, in the barrio sign-painter style: thick navy outline, flat street colours, a hard offset
// shadow. No emojis (owner, 8 Dec 2026): everything on screen is drawn here or comes from our own art.
'use strict';
const NAVY = '#1B2A6B', SH = 'rgba(14,11,20,.35)';
const svg = (vb, body, extra = '') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" ${extra}><g stroke="${NAVY}" stroke-width="9" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`;

// a folding chair (party rental: plegable), facing right; x is the left edge
const chair = (x, flip = false) => {
  const g = `<rect x="${x + 8}" y="150" width="70" height="92" rx="14" fill="#2EC4C9"/>
    <rect x="${x + 22}" y="168" width="42" height="14" rx="6" fill="#1E9DA1" stroke="none"/>
    <path d="M${x + 12} 242 L${x + 2} 392 M${x + 74} 242 L${x + 92} 392 M${x + 10} 318 L${x + 86} 318" fill="none"/>
    <rect x="${x - 6}" y="250" width="104" height="22" rx="8" fill="#FFD400"/>`;
  return flip ? `<g transform="translate(${2 * x + 92},0) scale(-1,1)">${g}</g>` : g;
};

const ART = {
  // «¿Rentas mesas, sillas y tablones?» — a long party table with its cloth, a chair each side, a stack of chairs
  rentas: () => {
    const body = `
      <ellipse cx="300" cy="402" rx="280" ry="22" fill="rgba(14,11,20,.22)" stroke="none"/>
      <path d="M160 268 L150 392 M440 268 L450 392" fill="none"/>
      <path d="M112 176 H488 V262 Q474 286 460 262 Q446 286 432 262 Q418 286 404 262 Q390 286 376 262 Q362 286 348 262 Q334 286 320 262 Q306 286 292 262 Q278 286 264 262 Q250 286 236 262 Q222 286 208 262 Q194 286 180 262 Q166 286 152 262 Q138 286 124 262 Q118 274 112 262 Z" fill="#FFFFFF"/>
      <path d="M112 176 H488 V198 H112 Z" fill="#FF2E88"/>
      <path d="M150 215 h300" stroke="#FF2E88" stroke-width="6" stroke-dasharray="16 14"/>
      ${chair(12)}${chair(496, true)}
`;
    return svg('0 120 620 310', body);   // cropped to the table and chairs, so the awning lands on them
  },
  // «¿Vendes ropa?» — a rack with a shirt, a dress and a jean jacket, and a price tag
  ropa: () => {
    const hanger = cx => `<path d="M${cx} 92 q0 -26 18 -26 q16 0 16 14" fill="none" stroke-width="7"/><path d="M${cx - 62} 132 L${cx} 100 L${cx + 62} 132 Z" fill="none" stroke-width="7"/>`;
    const shirt = (cx, fill) => `<path d="M${cx - 62} 132 L${cx - 26} 116 Q${cx} 140 ${cx + 26} 116 L${cx + 62} 132 L${cx + 92} 182 L${cx + 58} 200 L${cx + 52} 186 L${cx + 52} 322 L${cx - 52} 322 L${cx - 52} 186 L${cx - 58} 200 L${cx - 92} 182 Z" fill="${fill}"/><path d="M${cx - 26} 116 Q${cx} 150 ${cx + 26} 116" fill="none" stroke-width="6"/>`;
    const dress = (cx, fill) => `<path d="M${cx - 30} 120 L${cx + 30} 120 L${cx + 40} 178 L${cx + 96} 342 Q${cx} 362 ${cx - 96} 342 L${cx - 40} 178 Z" fill="${fill}"/><path d="M${cx - 40} 178 Q${cx} 192 ${cx + 40} 178" fill="none" stroke-width="6"/><circle cx="${cx - 30}" cy="250" r="9" fill="#fff" stroke-width="4"/><circle cx="${cx + 28}" cy="292" r="9" fill="#fff" stroke-width="4"/><circle cx="${cx + 4}" cy="226" r="9" fill="#fff" stroke-width="4"/>`;
    const jacket = (cx, fill) => `<path d="M${cx - 64} 132 L${cx - 22} 116 L${cx} 150 L${cx + 22} 116 L${cx + 64} 132 L${cx + 84} 330 L${cx + 50} 334 L${cx + 50} 340 L${cx - 50} 340 L${cx - 50} 334 L${cx - 84} 330 Z" fill="${fill}"/><path d="M${cx} 150 V340" fill="none" stroke-width="6"/><circle cx="${cx + 14}" cy="200" r="6" fill="#FFD400" stroke-width="3"/><circle cx="${cx + 14}" cy="250" r="6" fill="#FFD400" stroke-width="3"/><circle cx="${cx + 14}" cy="300" r="6" fill="#FFD400" stroke-width="3"/><rect x="${cx - 46}" y="196" width="30" height="24" rx="4" fill="none" stroke-width="5"/>`;
    const body = `
      <ellipse cx="300" cy="408" rx="260" ry="20" fill="rgba(14,11,20,.22)" stroke="none"/>
      <path d="M96 66 V396 M504 66 V396 M70 396 H130 M478 396 H538 M80 66 H520" fill="none" stroke-width="12"/>
      ${hanger(410)}${jacket(410, '#2E86DE')}
      ${hanger(190)}${dress(190, '#FFD400')}
      ${hanger(300)}${shirt(300, '#FF2E88')}
      <path d="M352 180 L372 222" fill="none" stroke-width="4"/>
      <g transform="rotate(14 392 248)"><path d="M366 222 h70 l18 26 l-18 26 h-70 Z" fill="#F5EBD8" stroke-width="6"/><circle cx="378" cy="248" r="6" fill="#1B2A6B" stroke="none"/><text x="414" y="260" font-family="Bungee, Impact, sans-serif" font-size="30" text-anchor="middle" fill="#E63B2E" stroke="none">$</text></g>`;
    return svg('0 0 600 430', body);
  },
  // «¿Haces postres?» — a gelatina de mosaico, a flan with caramel, a slice of cake, on one plate
  postres: () => {
    const cubes = [[150, 300, '#E63B2E', 12], [200, 250, '#1C7F47', -10], [250, 300, '#7C5CFF', 20], [185, 335, '#FFD400', -18], [235, 220, '#FF7A00', 8], [272, 345, '#E63B2E', -6], [140, 350, '#7C5CFF', 25], [298, 270, '#1C7F47', 16]];
    const body = `
      <defs><clipPath id="dome"><path d="M118 372 Q118 196 214 186 Q310 196 310 372 Z"/></clipPath></defs>
      <ellipse cx="300" cy="384" rx="282" ry="34" fill="#FFFFFF"/>
      <ellipse cx="300" cy="380" rx="236" ry="20" fill="none" stroke-width="5" opacity=".5"/>
      <path d="M118 372 Q118 196 214 186 Q310 196 310 372 Z" fill="#FFF3E2"/>
      <g clip-path="url(#dome)" stroke-width="5">${cubes.map(([x, y, c, r]) => `<rect x="${x - 20}" y="${y - 20}" width="40" height="40" rx="5" fill="${c}" transform="rotate(${r} ${x} ${y})"/>`).join('')}</g>
      <path d="M118 372 Q118 196 214 186 Q310 196 310 372 Z" fill="none"/>
      <path d="M170 220 Q190 205 214 204" fill="none" stroke="#FFFFFF" stroke-width="10" opacity=".9"/>
      <path d="M352 372 L372 268 L488 268 L508 372 Z" fill="#F2C14E"/>
      <ellipse cx="430" cy="268" rx="58" ry="15" fill="#8B4A1C"/>
      <path d="M380 274 q6 26 14 0 M456 278 q7 30 15 2" fill="#8B4A1C" stroke-width="6"/>
      <g transform="translate(470,170) rotate(8)"><path d="M0 70 L96 40 L110 120 L10 140 Z" fill="#FFFFFF"/><path d="M0 70 L96 40 L110 120" fill="none"/><path d="M4 100 L104 82" stroke="#FF2E88" stroke-width="12"/><circle cx="48" cy="44" r="14" fill="#E63B2E"/></g>
      <circle cx="214" cy="180" r="16" fill="#E63B2E"/><path d="M214 166 q8 -22 22 -26" fill="none" stroke-width="5"/>`;
    return svg('0 0 620 430', body);
  },
  // the puesto's awning: pink and cream stripes, scalloped edge — it drops over the product on «¡Abre tu Puesto!»
  awning: () => {
    let s = '';
    for (let i = 0; i < 10; i++) { const c = i % 2 ? '#F5EBD8' : '#FF2E88'; s += `<rect x="${i * 66}" y="0" width="66" height="96" fill="${c}" stroke="none"/><circle cx="${i * 66 + 33}" cy="96" r="33" fill="${c}" stroke="none"/>`; }
    let edge = 'M0 96'; for (let i = 0; i < 10; i++) edge += ` A33 33 0 0 0 ${(i + 1) * 66} 96`;
    return svg('-10 -10 680 150', `<rect x="-6" y="-6" width="672" height="20" rx="6" fill="#1B2A6B" stroke="none"/>${s}<path d="${edge}" fill="none"/><path d="M0 4 V96 M660 4 V96" fill="none"/>`);
  },
  // small icons for chips (replace the speaker and brush emojis)
  speaker: (c = '#FFD400') => svg('0 0 64 64', `<path d="M8 24 H20 L34 12 V52 L20 40 H8 Z" fill="${c}" stroke-width="5"/><path d="M42 22 Q50 32 42 42 M48 14 Q62 32 48 50" fill="none" stroke="${c}" stroke-width="5"/>`, 'width="44" height="44"'),
  brush: (c = '#FFFFFF') => svg('0 0 64 64', `<g transform="rotate(35 32 32)"><rect x="27" y="2" width="10" height="30" rx="4" fill="#d39a58" stroke-width="4"/><rect x="25" y="30" width="14" height="8" fill="#ccc" stroke-width="4"/><path d="M24 38 H40 L38 56 Q32 62 26 56 Z" fill="${c}" stroke-width="4"/></g>`, 'width="44" height="44"'),
};
window.ART = ART;
