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

  // «¿Vendes piñatas?» — the seven-point star piñata, foil cones and tassels
  pinata: () => {
    const cones = [[300, 70], [470, 150], [470, 330], [300, 410], [130, 330], [130, 150], [300, 240]].slice(0, 6);
    const col = ['#FF2E88', '#FFD400', '#2EC4C9', '#7C5CFF', '#FF7A00', '#1C7F47'];
    const tips = [[300, 20], [500, 120], [500, 360], [300, 460], [100, 360], [100, 120]];
    let b = `<ellipse cx="300" cy="470" rx="190" ry="16" fill="rgba(14,11,20,.22)" stroke="none"/>`;
    tips.forEach(([x, y], i) => { const a = Math.atan2(y - 240, x - 300), w = 58;
      const bx = 300 + Math.cos(a) * 80, by = 240 + Math.sin(a) * 80, px = -Math.sin(a) * w, py = Math.cos(a) * w;
      b += `<path d="M${bx + px} ${by + py} L${x} ${y} L${bx - px} ${by - py} Z" fill="${col[i]}"/>
        <path d="M${x} ${y} q${(i % 2 ? 14 : -14)} 40 ${(i % 2 ? -6 : 6)} 70" fill="none" stroke="${col[(i + 2) % 6]}" stroke-width="10"/>`; });
    b += `<circle cx="300" cy="240" r="96" fill="#F5EBD8"/><path d="M220 210 Q300 180 380 210 M212 250 Q300 222 388 250 M220 290 Q300 262 380 290" fill="none" stroke="#FF2E88" stroke-width="10"/>`;
    return svg('0 0 600 490', b);
  },
  // «¿Haces tamales?» — the tamalera steaming, and tamales in their leaves
  tamales: () => {
    const tamal = (x, y, r) => `<g transform="rotate(${r} ${x} ${y})"><path d="M${x - 70} ${y} Q${x - 60} ${y - 40} ${x} ${y - 46} Q${x + 60} ${y - 40} ${x + 70} ${y} Q${x + 60} ${y + 34} ${x} ${y + 36} Q${x - 60} ${y + 34} ${x - 70} ${y} Z" fill="#E9D79A"/><path d="M${x - 40} ${y - 30} Q${x} ${y - 4} ${x + 40} ${y - 30}" fill="none" stroke-width="6"/><path d="M${x - 70} ${y} L${x - 96} ${y - 12} M${x + 70} ${y} L${x + 96} ${y - 14}" fill="none" stroke-width="7"/></g>`;
    const b = `<ellipse cx="300" cy="440" rx="270" ry="20" fill="rgba(14,11,20,.22)" stroke="none"/>
      <path d="M150 30 q-20 -30 10 -50 M210 40 q-24 -40 12 -66 M270 30 q-20 -30 10 -50" fill="none" stroke="#FFFFFF" stroke-width="10" opacity=".85"/>
      <rect x="96" y="70" width="240" height="40" rx="14" fill="#C9CDD6"/><rect x="190" y="44" width="52" height="30" rx="10" fill="#C9CDD6"/>
      <path d="M90 110 H342 L330 420 H102 Z" fill="#AEB4C0"/><path d="M96 170 H336 M98 250 H334" fill="none" stroke-width="6" opacity=".6"/>
      <path d="M70 150 q-30 10 -2 40 M362 150 q30 10 2 40" fill="none" stroke-width="10"/>
      ${tamal(450, 330, -8)}${tamal(470, 400, 6)}${tamal(430, 250, -16)}`;
    return svg('0 -40 600 500', b);
  },
  // «¿Vendes juguetes?» — a balero, a carrito and a trompo, for Reyes
  juguetes: () => {
    const b = `<ellipse cx="300" cy="420" rx="270" ry="20" fill="rgba(14,11,20,.22)" stroke="none"/>
      <rect x="60" y="300" width="220" height="80" rx="18" fill="#E63B2E"/><path d="M90 300 L120 240 H220 L250 300 Z" fill="#2EC4C9"/>
      <circle cx="110" cy="390" r="30" fill="#1B2A6B"/><circle cx="230" cy="390" r="30" fill="#1B2A6B"/><circle cx="110" cy="390" r="10" fill="#FFD400" stroke="none"/><circle cx="230" cy="390" r="10" fill="#FFD400" stroke="none"/>
      <path d="M350 170 h120 l-60 200 Z" fill="#FFD400"/><path d="M360 200 h100 M372 240 h76 M386 280 h48" fill="none" stroke="#E63B2E" stroke-width="10"/><path d="M410 170 v-40" fill="none" stroke-width="10"/>
      <path d="M520 90 v120" fill="none" stroke-width="10"/><ellipse cx="520" cy="250" rx="48" ry="40" fill="#7C5CFF"/><path d="M520 210 q60 -60 40 -150" fill="none" stroke-width="4" stroke-dasharray="6 6"/>`;
    return svg('0 60 620 380', b);
  },
  // wave 3 (8 Dec 2026) ─ the Nochebuena dinner, Reyes, and the cuarto de tiliches
  // «¿Haces bacalao?» — a clay cazuela of bacalao a la vizcaína: red sauce, flakes, olives, chiles güeros
  bacalao: () => {
    const flake = (x, y, r) => `<path d="M${x - 26} ${y} q10 -16 26 -12 q18 4 24 14 q-14 12 -26 10 q-16 -2 -24 -12 Z" fill="#F7EFE0" stroke-width="5" transform="rotate(${r} ${x} ${y})"/>`;
    const olive = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="15" ry="11" fill="#5D7A2A" stroke-width="5"/><circle cx="${x + 3}" cy="${y - 1}" r="4" fill="#E63B2E" stroke="none"/>`;
    const guero = (x, y, r) => `<g transform="rotate(${r} ${x} ${y})"><path d="M${x - 48} ${y} q20 -26 70 -14 q22 8 24 18 q-30 12 -70 10 q-20 -2 -24 -14 Z" fill="#F2D640" stroke-width="5"/><path d="M${x + 46} ${y + 2} q12 -2 18 -14" fill="none" stroke="#1C7F47" stroke-width="8"/></g>`;
    const b = `<ellipse cx="300" cy="420" rx="270" ry="22" fill="rgba(14,11,20,.22)" stroke="none"/>
      <path d="M58 200 Q50 380 300 400 Q550 380 542 200 Z" fill="#B5562B"/>
      <path d="M90 300 Q300 330 510 300" fill="none" stroke="#F2C14E" stroke-width="10" opacity=".85"/><path d="M110 340 Q300 366 490 340" fill="none" stroke="#F5EBD8" stroke-width="6" stroke-dasharray="14 12" opacity=".8"/>
      <path d="M36 196 q-30 -6 -24 20 q10 18 40 10 M564 196 q30 -6 24 20 q-10 18 -40 10" fill="#B5562B"/>
      <ellipse cx="300" cy="200" rx="250" ry="54" fill="#C8371F"/>
      <ellipse cx="300" cy="196" rx="250" ry="54" fill="none"/>
      ${flake(200, 196, -10)}${flake(300, 178, 8)}${flake(390, 206, -4)}${flake(250, 220, 14)}${flake(350, 226, -12)}
      ${olive(160, 216)}${olive(430, 180)}${olive(320, 214)}${olive(232, 176)}
      ${guero(150, 172, -18)}${guero(440, 222, 12)}
      <path d="M250 150 q-14 -30 8 -52 M330 146 q-16 -34 10 -58" fill="none" stroke="#FFFFFF" stroke-width="9" opacity=".8"/>`;
    return svg('0 70 600 370', b);
  },
  // «¿Haces romeritos?» — a plate of romeritos in mole, with two tortitas de camarón and potatoes
  romeritos: () => {
    let sprigs = '';
    const rnd = (i, k) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;
    for (let i = 0; i < 34; i++) { const x = 140 + rnd(i, 1) * 320, y = 230 + rnd(i, 2) * 110, r = rnd(i, 3) * 180;
      sprigs += `<path d="M${x - 14} ${y} q14 -10 28 0" fill="none" stroke="#3E7A2A" stroke-width="7" transform="rotate(${r} ${x} ${y})"/>`; }
    const tortita = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="52" ry="30" fill="#D9932E" stroke-width="6"/><path d="M${x - 24} ${y - 6} q10 -10 22 -2 q12 -8 22 2" fill="none" stroke="#FF7A6B" stroke-width="7"/>`;
    const papa = (x, y) => `<rect x="${x - 20}" y="${y - 18}" width="40" height="36" rx="10" fill="#F2D27A" stroke-width="5"/>`;
    const b = `<ellipse cx="300" cy="412" rx="270" ry="20" fill="rgba(14,11,20,.22)" stroke="none"/>
      <ellipse cx="300" cy="300" rx="280" ry="100" fill="#FFFFFF"/><ellipse cx="300" cy="300" rx="226" ry="76" fill="none" stroke-width="5" opacity=".45"/>
      <path d="M90 300 q-4 -44 64 -60 q80 -26 150 -20 q120 -6 186 30 q40 30 18 60 q-60 40 -200 40 q-160 4 -218 -50 Z" fill="#5A2414"/>
      ${sprigs}${papa(190, 300)}${papa(420, 312)}${tortita(250, 272)}${tortita(372, 262)}
      <path d="M150 268 q12 -10 30 -4 M440 278 q10 8 24 2" fill="none" stroke="#8A3A1E" stroke-width="6"/>`;
    return svg('0 160 600 280', b);
  },
  // «¿Vendes ponche?» — the clay olla of ponche: canes, tejocotes, guayabas, a ladle and two jarritos
  ponche: () => {
    const jarro = (x, y) => `<path d="M${x - 40} ${y - 50} h80 l-8 70 q-32 16 -64 0 Z" fill="#B5562B"/><path d="M${x + 38} ${y - 36} q30 4 22 30 q-8 16 -26 12" fill="none" stroke-width="8"/><path d="M${x - 34} ${y - 30} h68" stroke="#F2C14E" stroke-width="6"/><ellipse cx="${x}" cy="${y - 50}" rx="40" ry="10" fill="#E9852A"/>`;
    const fruit = (x, y, c, r = 22) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke-width="6"/><path d="M${x - 6} ${y - r + 6} q6 -8 12 0" fill="none" stroke-width="4"/>`;
    const b = `<ellipse cx="300" cy="430" rx="280" ry="22" fill="rgba(14,11,20,.22)" stroke="none"/>
      <path d="M220 92 L250 -20 M300 94 L318 -36 M382 96 L358 -12" fill="none" stroke="#A0642E" stroke-width="18"/>
      <path d="M220 92 L250 -20 M300 94 L318 -36 M382 96 L358 -12" fill="none" stroke="#1B2A6B" stroke-width="4" stroke-dasharray="2 22"/>
      <path d="M150 110 Q110 240 160 360 Q300 430 440 360 Q490 240 450 110 Z" fill="#B5562B"/>
      <path d="M160 180 Q300 210 440 180" fill="none" stroke="#F2C14E" stroke-width="10"/><path d="M168 240 Q300 268 432 240" fill="none" stroke="#F5EBD8" stroke-width="8" stroke-dasharray="4 18"/>
      <path d="M150 110 q-40 0 -40 30 q0 26 40 26 M450 110 q40 0 40 30 q0 26 -40 26" fill="none" stroke-width="12"/>
      <ellipse cx="300" cy="110" rx="160" ry="34" fill="#C9541E"/>
      ${fruit(240, 106, '#F2A01E')}${fruit(290, 116, '#FF7A00')}${fruit(350, 104, '#F2A01E', 20)}${fruit(392, 118, '#D8E26A', 24)}
      <path d="M396 108 Q470 0 520 -10" fill="none" stroke="#A0642E" stroke-width="14"/>
      ${jarro(90, 420)}${jarro(520, 420)}
      <path d="M262 60 q-14 -30 8 -52 M332 58 q-16 -34 10 -58" fill="none" stroke="#FFFFFF" stroke-width="9" opacity=".75"/>`;
    return svg('0 -60 620 500', b);
  },
  // «¿Haces roscas?» — the rosca de Reyes: sugar crust, ate strips, cherries, and the muñeco peeking out
  rosca: () => {
    let top = '';
    const ate = [[150, 210, '#E63B2E', -30], [230, 170, '#1C7F47', -12], [330, 162, '#F2A01E', 6], [430, 182, '#E63B2E', 24], [480, 240, '#1C7F47', 50], [400, 300, '#F2A01E', -18], [290, 312, '#E63B2E', 4], [180, 292, '#1C7F47', 22], [118, 250, '#F2A01E', 70]];
    ate.forEach(([x, y, c, r]) => { top += `<rect x="${x - 34}" y="${y - 10}" width="68" height="20" rx="6" fill="${c}" stroke-width="5" transform="rotate(${r} ${x} ${y})"/>`; });
    const sugar = [[190, 190], [280, 166], [380, 170], [460, 212], [450, 282], [340, 308], [230, 304], [140, 270], [300, 322], [170, 230]];
    sugar.forEach(([x, y]) => { top += `<path d="M${x - 22} ${y + 18} q22 -26 44 0" fill="#FFF3E2" stroke-width="5"/>`; });
    const b = `<ellipse cx="300" cy="372" rx="280" ry="24" fill="rgba(14,11,20,.22)" stroke="none"/>
      <ellipse cx="300" cy="260" rx="262" ry="110" fill="#C9781E"/>
      <ellipse cx="300" cy="240" rx="252" ry="102" fill="#E3A042"/>
      <ellipse cx="300" cy="250" rx="130" ry="46" fill="#7A4A1E"/>
      <ellipse cx="300" cy="244" rx="130" ry="46" fill="none"/>
      ${top}
      <circle cx="254" cy="194" r="12" fill="#E63B2E" stroke-width="5"/><circle cx="420" cy="250" r="12" fill="#E63B2E" stroke-width="5"/>
      <g transform="translate(468,282) rotate(-18) scale(1.6)"><circle cx="0" cy="-26" r="17" fill="#FFFFFF" stroke-width="5"/><path d="M-16 -8 h32 l4 34 h-40 Z" fill="#FFFFFF" stroke-width="5"/><circle cx="-6" cy="-28" r="3" fill="#1B2A6B" stroke="none"/><circle cx="6" cy="-28" r="3" fill="#1B2A6B" stroke="none"/></g>`;
    return svg('0 110 600 290', b);
  },
  // «¿Haces chocolate y tamales?» — a jarro of chocolate with its molinillo, and tamales
  chocolate: () => {
    const tamal = (x, y, r) => `<g transform="rotate(${r} ${x} ${y})"><path d="M${x - 70} ${y} Q${x - 60} ${y - 40} ${x} ${y - 46} Q${x + 60} ${y - 40} ${x + 70} ${y} Q${x + 60} ${y + 34} ${x} ${y + 36} Q${x - 60} ${y + 34} ${x - 70} ${y} Z" fill="#E9D79A"/><path d="M${x - 40} ${y - 30} Q${x} ${y - 4} ${x + 40} ${y - 30}" fill="none" stroke-width="6"/><path d="M${x - 70} ${y} L${x - 96} ${y - 12} M${x + 70} ${y} L${x + 96} ${y - 14}" fill="none" stroke-width="7"/></g>`;
    const b = `<ellipse cx="300" cy="430" rx="270" ry="20" fill="rgba(14,11,20,.22)" stroke="none"/>
      <path d="M230 -10 L250 170" fill="none" stroke="#A0642E" stroke-width="16"/>
      <ellipse cx="242" cy="52" rx="22" ry="12" fill="#C98A4A" stroke-width="6"/><ellipse cx="245" cy="84" rx="26" ry="14" fill="#C98A4A" stroke-width="6"/>
      <path d="M110 110 h220 l-20 280 q-90 40 -180 0 Z" fill="#B5562B"/>
      <path d="M330 140 q70 0 62 90 q-8 70 -74 66" fill="none" stroke-width="14"/>
      <path d="M124 200 h192 M130 270 h180" stroke="#F2C14E" stroke-width="10"/><path d="M134 236 h172" stroke="#F5EBD8" stroke-width="6" stroke-dasharray="4 16"/>
      <ellipse cx="220" cy="110" rx="110" ry="24" fill="#5A2E14"/><ellipse cx="200" cy="104" rx="40" ry="8" fill="#C9A07A" stroke="none" opacity=".8"/>
      <path d="M170 70 q-16 -30 8 -54 M270 66 q-18 -34 10 -60" fill="none" stroke="#FFFFFF" stroke-width="9" opacity=".75"/>
      ${tamal(470, 380, -6)}${tamal(480, 300, 10)}`;
    return svg('0 -30 620 480', b);
  },
  // the cuarto de tiliches, for «¡Gran remate!»
  carriola: () => svg('0 0 560 460', `<ellipse cx="280" cy="440" rx="230" ry="16" fill="rgba(14,11,20,.22)" stroke="none"/>
      <path d="M120 120 Q120 300 300 300 H420 V200 Q420 120 300 120 Z" fill="#2EC4C9"/><path d="M120 120 Q130 60 230 50 L300 120 Z" fill="#FF2E88"/>
      <path d="M150 170 Q200 280 300 280" fill="none" stroke="#FFFFFF" stroke-width="8" opacity=".7"/>
      <path d="M420 200 L470 90 h30" fill="none" stroke-width="12"/>
      <path d="M190 300 L150 390 M380 300 L420 390 M200 330 H370" fill="none" stroke-width="10"/>
      <circle cx="150" cy="392" r="40" fill="#1B2A6B"/><circle cx="420" cy="392" r="40" fill="#1B2A6B"/><circle cx="150" cy="392" r="12" fill="#FFD400" stroke="none"/><circle cx="420" cy="392" r="12" fill="#FFD400" stroke="none"/>`),
  microondas: () => svg('0 0 560 400', `<ellipse cx="280" cy="380" rx="240" ry="14" fill="rgba(14,11,20,.22)" stroke="none"/>
      <rect x="40" y="70" width="480" height="290" rx="22" fill="#E8EBF0"/><rect x="80" y="110" width="300" height="210" rx="14" fill="#2B3A55"/>
      <path d="M110 140 L200 140 M110 170 L160 170" stroke="#FFFFFF" stroke-width="10" opacity=".35"/>
      <rect x="400" y="110" width="88" height="54" rx="8" fill="#1B2A6B"/><text x="444" y="148" font-family="Bungee, Impact, sans-serif" font-size="30" text-anchor="middle" fill="#4CFF7A" stroke="none">0:30</text>
      ${[0, 1, 2].map(r => [0, 1].map(c => `<rect x="${410 + c * 40}" y="${186 + r * 40}" width="28" height="26" rx="6" fill="#C9CDD6" stroke-width="5"/>`).join('')).join('')}
      <path d="M90 360 v20 M470 360 v20" stroke-width="14"/>`),
  consola: () => svg('0 0 600 420', `<ellipse cx="300" cy="400" rx="250" ry="16" fill="rgba(14,11,20,.22)" stroke="none"/>
      <rect x="60" y="80" width="300" height="150" rx="20" fill="#2B2F3A"/><rect x="80" y="100" width="260" height="20" rx="8" fill="#4A5060" stroke="none"/><circle cx="320" cy="200" r="10" fill="#4CFF7A" stroke-width="4"/>
      <path d="M240 260 Q190 240 150 260 Q90 290 110 360 Q126 400 170 380 L210 340 H390 L430 380 Q474 400 490 360 Q510 290 450 260 Q410 240 360 260 Z" fill="#E8EBF0"/>
      <path d="M170 290 v50 M145 315 h50" stroke-width="14"/>
      <circle cx="420" cy="296" r="14" fill="#E63B2E" stroke-width="5"/><circle cx="452" cy="322" r="14" fill="#2EC4C9" stroke-width="5"/><circle cx="388" cy="322" r="14" fill="#FFD400" stroke-width="5"/><circle cx="420" cy="348" r="14" fill="#7C5CFF" stroke-width="5"/>
      <path d="M300 260 Q320 200 330 230" fill="none" stroke-width="6"/>`),
  patines: () => {
    const skate = (x, c) => `<path d="M${x} 80 h90 v150 q70 10 90 60 v40 h-200 Z" fill="${c}"/><path d="M${x + 20} 110 h50 M${x + 20} 140 h50 M${x + 20} 170 h50" stroke="#FFFFFF" stroke-width="8"/>
      <rect x="${x - 10}" y="330" width="220" height="22" rx="10" fill="#1B2A6B" stroke="none"/>
      ${[30, 80, 130, 180].map(dx => `<circle cx="${x + dx}" cy="372" r="22" fill="#FFD400"/>`).join('')}<path d="M${x + 180} 280 q30 -30 40 -10" fill="none" stroke-width="6"/>`;
    return svg('0 50 600 360', `<ellipse cx="300" cy="400" rx="260" ry="14" fill="rgba(14,11,20,.22)" stroke="none"/>${skate(40, '#FF2E88')}${skate(320, '#7C5CFF')}`);
  },
  // things in the house, for «¡Pásele, pásele!»
  bici: () => svg('0 0 600 400', `<circle cx="140" cy="280" r="96" fill="none" stroke-width="14"/><circle cx="460" cy="280" r="96" fill="none" stroke-width="14"/>
      <path d="M140 280 L250 140 L420 140 L460 280 M250 140 L300 280 L420 140 M300 280 L140 280" fill="none" stroke="#E63B2E" stroke-width="16"/>
      <path d="M250 140 L232 100 H200 M420 140 L410 92 Q440 80 470 96" fill="none" stroke-width="12"/><circle cx="300" cy="280" r="20" fill="#FFD400"/>`),
  licuadora: () => svg('0 0 400 520', `<path d="M110 60 H290 L270 330 H130 Z" fill="#CDEFF3"/><path d="M120 60 H280" stroke-width="14"/><rect x="150" y="20" width="100" height="40" rx="10" fill="#1B2A6B" stroke="none"/>
      <path d="M140 140 H258 M144 200 H254 M148 260 H250" fill="none" stroke-width="5" opacity=".5"/><path d="M290 110 q60 20 0 140" fill="none" stroke-width="14"/>
      <path d="M100 330 H300 L320 480 H80 Z" fill="#E63B2E"/><circle cx="200" cy="405" r="26" fill="#FFD400"/>`),
  chamarra: () => svg('0 0 520 440', `<path d="M180 40 L120 70 L40 300 L100 320 L130 220 L130 420 H390 V220 L420 320 L480 300 L400 70 L340 40 Q260 90 180 40 Z" fill="#2E86DE"/>
      <path d="M260 66 V420" fill="none" stroke-width="7"/><path d="M190 46 L260 130 L330 46" fill="none" stroke-width="7"/><rect x="160" y="250" width="70" height="56" rx="8" fill="none" stroke-width="6"/><rect x="290" y="250" width="70" height="56" rx="8" fill="none" stroke-width="6"/>`),
  caminadora: () => svg('0 0 600 440', `<path d="M60 380 L480 380 L540 300 L120 300 Z" fill="#555B66"/><path d="M90 360 L500 360" stroke="#333" stroke-width="10"/>
      <path d="M470 300 L430 80 M520 300 L470 80" fill="none" stroke-width="12"/><rect x="400" y="60" width="110" height="40" rx="10" fill="#1B2A6B" stroke="none"/>
      <path d="M440 120 H150 M440 120 Q420 160 380 150" fill="none" stroke-width="10"/>
      <path d="M180 120 L160 150 L150 260 L230 260 L220 150 L200 120 Z" fill="#FF2E88"/><path d="M300 120 L270 160 L262 250 L342 250 L330 160 Z" fill="#FFD400"/><path d="M380 120 v90" stroke="#1C7F47" stroke-width="30"/>`),
  // the gift for «el regalo de tu tía»
  regalo: () => svg('0 0 500 500', `<rect x="60" y="190" width="380" height="270" rx="10" fill="#E63B2E"/><rect x="40" y="140" width="420" height="70" rx="10" fill="#FF2E88"/>
      <rect x="220" y="140" width="60" height="320" fill="#FFD400"/><path d="M250 140 Q170 40 140 90 Q120 140 250 140 Q330 40 360 90 Q380 140 250 140" fill="#FFD400"/>
      <path d="M60 300 H440" stroke="#F5EBD8" stroke-width="6" stroke-dasharray="4 18" opacity=".8"/>`),
  // a pointing label (sticker callout) and a camera, small pieces
  megaphone: (c = '#FFD400') => svg('0 0 64 64', `<path d="M8 26 H18 L46 10 V54 L18 38 H8 Z" fill="${c}" stroke-width="5"/><path d="M18 38 L22 54 H30 L28 40" fill="${c}" stroke-width="4"/>`, 'width="44" height="44"'),
  // small icons for chips (replace the speaker and brush emojis)
  speaker: (c = '#FFD400') => svg('0 0 64 64', `<path d="M8 24 H20 L34 12 V52 L20 40 H8 Z" fill="${c}" stroke-width="5"/><path d="M42 22 Q50 32 42 42 M48 14 Q62 32 48 50" fill="none" stroke="${c}" stroke-width="5"/>`, 'width="44" height="44"'),
  brush: (c = '#FFFFFF') => svg('0 0 64 64', `<g transform="rotate(35 32 32)"><rect x="27" y="2" width="10" height="30" rx="4" fill="#d39a58" stroke-width="4"/><rect x="25" y="30" width="14" height="8" fill="#ccc" stroke-width="4"/><path d="M24 38 H40 L38 56 Q32 62 26 56 Z" fill="${c}" stroke-width="4"/></g>`, 'width="44" height="44"'),
};
window.ART = ART;
