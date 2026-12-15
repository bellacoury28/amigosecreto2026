/* Desenhos em SVG (originais) */
window.ART = {
  gnomo(opts = {}) {
    const saco = opts.saco === true;
    const tonto = !!opts.tonto;
    const ukulele = opts.ukulele !== false;
    return `<svg class="gnomo-svg" viewBox="0 0 220 320" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="105" cy="312" rx="66" ry="8" fill="rgba(0,0,0,.25)"/>
      ${saco ? `<g class="saco"><path d="M28 170 q-30 14 -26 58 q4 38 36 38 q30 0 30 -38 q0 -46 -40 -58z" fill="#f48fb1" stroke="#c2185b" stroke-width="4"/>
        <path d="M22 172 q8 -12 20 0" stroke="#c2185b" stroke-width="5" fill="none"/>
        <text x="36" y="232" font-size="22" text-anchor="middle" fill="#fff" font-family="Nunito" font-weight="900">BR</text></g>` : ""}
      <g class="pernas"><rect x="76" y="258" width="24" height="38" rx="8" fill="#1a237e"/>
        <rect x="112" y="258" width="24" height="38" rx="8" fill="#1a237e"/>
        <ellipse cx="86" cy="300" rx="22" ry="11" fill="#c62828"/><ellipse cx="126" cy="300" rx="22" ry="11" fill="#c62828"/></g>
      <path d="M50 268 q-6 -96 56 -104 q62 8 56 104z" fill="#1e63d6" stroke="#0d3b8f" stroke-width="4"/>
      <path d="M58 150 q-4 70 48 96 q52 -26 48 -96 q-22 18 -48 16 q-26 2 -48 -16z" fill="#e8742a" stroke="#b5501a" stroke-width="4"/>
      <path d="M78 186 q10 30 28 40 M134 186 q-10 30 -28 40 M106 170 v60" stroke="#c2581d" stroke-width="3" fill="none" opacity=".7"/>
      <ellipse cx="106" cy="150" rx="18" ry="15" fill="#f6b8a0" stroke="#d98c72" stroke-width="3"/>
      ${tonto ? `<g font-size="26" class="estrelas"><text x="40" y="60">⭐</text><text x="150" y="50">💫</text><text x="96" y="20">⭐</text></g>` : ""}
      <path d="M44 146 q20 -8 62 -8 q42 0 62 8 q-6 -40 -30 -70 q-14 -40 -10 -72 q-40 20 -56 70 q-24 30 -28 72z" fill="#e02626" stroke="#9e1010" stroke-width="4" stroke-linejoin="round"/>
      <path d="M44 146 q62 -16 124 0" stroke="#9e1010" stroke-width="5" fill="none"/>
      ${ukulele ? `<g class="ukulele" transform="rotate(-38 110 220)">
        <rect x="150" y="212" width="96" height="14" rx="4" fill="#6d3f1d"/>
        <rect x="238" y="208" width="26" height="22" rx="5" fill="#4e2a10"/>
        <circle cx="244" cy="206" r="3" fill="#eee"/><circle cx="256" cy="206" r="3" fill="#eee"/><circle cx="244" cy="232" r="3" fill="#eee"/><circle cx="256" cy="232" r="3" fill="#eee"/>
        <path d="M70 219 q0 -34 34 -32 q18 0 26 12 q8 -12 26 -12 q0 0 0 0 l0 64 q-18 0 -26 -12 q-8 12 -26 12 q-34 2 -34 -32z" fill="#f2a93b" stroke="#a5651a" stroke-width="4"/>
        <circle cx="122" cy="219" r="12" fill="#3e2310"/>
        <rect x="88" y="212" width="8" height="14" fill="#6d3f1d"/>
        <path d="M92 214 H246 M92 218 H246 M92 222 H246 M92 226 H246" stroke="#f5f5f5" stroke-width="1"/>
      </g>` : ""}
      <circle cx="58" cy="214" r="14" fill="#f6b8a0" stroke="#d98c72" stroke-width="3"/>
      <circle cx="160" cy="202" r="14" fill="#f6b8a0" stroke="#d98c72" stroke-width="3"/>
    </svg>`;
  },

  barata(cls = "") {
    return `<svg class="barata-svg ${cls}" viewBox="0 0 120 160" xmlns="http://www.w3.org/2000/svg">
      <g stroke="#2b1a0e" stroke-width="5" stroke-linecap="round" fill="none">
        <path d="M44 70 q-22 -6 -36 -28"/><path d="M76 70 q22 -6 36 -28"/>
        <path d="M40 90 q-24 4 -36 0"/><path d="M80 90 q24 4 36 0"/>
        <path d="M44 112 q-22 12 -30 34"/><path d="M76 112 q22 12 30 34"/>
        <path d="M52 30 q-20 -20 -30 -28"/><path d="M68 30 q20 -20 30 -28"/>
      </g>
      <ellipse cx="60" cy="96" rx="30" ry="50" fill="#6d3b16"/>
      <path d="M60 50 v92" stroke="#3e1f08" stroke-width="3"/>
      <ellipse cx="50" cy="90" rx="10" ry="30" fill="#8a4d1f" opacity=".7"/>
      <ellipse cx="60" cy="44" rx="18" ry="14" fill="#4a250c"/>
      <circle cx="52" cy="40" r="4" fill="#fff"/><circle cx="68" cy="40" r="4" fill="#fff"/>
    </svg>`;
  },

  pandeiro(size = 120) {
    let jingles = "";
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const x = 60 + Math.cos(a) * 50, y = 60 + Math.sin(a) * 50;
      jingles += `<rect x="${x - 8}" y="${y - 5}" width="16" height="10" rx="3" fill="#ffd54f" stroke="#a07800" stroke-width="2" transform="rotate(${a * 57.3 + 90} ${x} ${y})"/>`;
    }
    return `<svg width="${size}" height="${size}" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <circle cx="60" cy="60" r="54" fill="#8d6e63" stroke="#4e342e" stroke-width="5"/>
      <circle cx="60" cy="60" r="42" fill="#fff3e0" stroke="#d7ccc8" stroke-width="3"/>
      ${jingles}
    </svg>`;
  },

  copo() {
    return `<svg viewBox="0 0 200 230" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 220 L44 14 L156 14 L180 220 Z" fill="#e53935" stroke="#9a1b17" stroke-width="6" stroke-linejoin="round"/>
      <path d="M44 14 L156 14 L159 40 L41 40 Z" fill="#ef5350"/>
      <path d="M38 70 L162 70" stroke="#c62828" stroke-width="5"/>
      <path d="M32 120 L168 120" stroke="#c62828" stroke-width="5"/>
      <path d="M64 30 L52 200" stroke="rgba(255,255,255,.35)" stroke-width="12" stroke-linecap="round"/>
      <rect x="12" y="208" width="176" height="18" rx="6" fill="#b71c1c"/>
    </svg>`;
  },

  // rosto provisório quando a foto não existe
  rosto(tipo) {
    const tadeu = tipo === "tadeu";
    return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <circle cx="100" cy="108" r="74" fill="#f1c27d" stroke="#a87b4f" stroke-width="5"/>
      <path d="M40 110 q60 70 120 0 q-6 60 -60 66 q-54 -6 -60 -66z" fill="#3e2723" opacity="${tadeu ? 0.8 : 0.5}"/>
      ${tadeu
        ? `<path d="M30 80 q70 -70 140 0 z" fill="#1565c0"/><rect x="100" y="72" width="88" height="14" rx="7" fill="#0d47a1"/>
           <rect x="50" y="92" width="44" height="26" rx="8" fill="#111"/><rect x="106" y="92" width="44" height="26" rx="8" fill="#111"/><rect x="92" y="100" width="16" height="6" fill="#111"/>
           <path d="M72 150 q28 -8 56 0" stroke="#3e2723" stroke-width="6" fill="none"/>`
        : `<path d="M34 86 q66 -86 132 0 q-20 -30 -66 -30 q-46 0 -66 30z" fill="#3e2723"/>
           <circle cx="74" cy="104" r="8" fill="#222"/><circle cx="126" cy="104" r="8" fill="#222"/>
           <path d="M72 140 q28 22 56 0" stroke="#5d2e1a" stroke-width="6" fill="none" stroke-linecap="round"/>`}
      <text x="100" y="196" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="22" fill="#fff" stroke="#000" stroke-width="4" paint-order="stroke">${tadeu ? "TADEU" : "PEDRO"}</text>
    </svg>`;
  },

  // fundo de sala em primeira pessoa
  sala(tema) {
    const T = {
      pagode:     { parede: "#3b1d5e", lateral: "#2a1245", teto: "#1a0b2e", chao1: "#5a3420", chao2: "#4a2a19", luz: "#ff4fd8" },
      boteco:     { parede: "#7a3e12", lateral: "#5c2c0b", teto: "#2b1405", chao1: "#c9b79c", chao2: "#b5a083", luz: "#ffb300" },
      escritorio: { parede: "#2f4a5e", lateral: "#22384a", teto: "#16242f", chao1: "#5f6b73", chao2: "#525d64", luz: "#b3e5fc" }
    }[tema];
    // ponto de fuga e parede do fundo
    const L = 360, R = 1560, TOP = 170, BOT = 770;
    let ladrilhos = "";
    for (let i = -10; i <= 10; i++) {
      const xb = 960 + i * 190;
      ladrilhos += `<line x1="${960 + i * 60}" y1="${BOT}" x2="${xb * 1 + i * 130}" y2="1080" stroke="rgba(0,0,0,.25)" stroke-width="3"/>`;
    }
    for (let j = 0; j < 6; j++) {
      const y = BOT + Math.pow(j / 6, 1.8) * 310 + 8;
      ladrilhos += `<line x1="0" y1="${y}" x2="1920" y2="${y}" stroke="rgba(0,0,0,.2)" stroke-width="3"/>`;
    }
    let deco = "";
    if (tema === "pagode") {
      for (let i = 0; i < 24; i++) {
        const x = L + 20 + i * 50, y = TOP + 20 + Math.sin(i / 2.2) * 14;
        const cores = ["#ff4fd8", "#ffd54f", "#4dd0e1", "#b388ff"];
        deco += `<circle cx="${x}" cy="${y}" r="9" fill="${cores[i % 4]}" class="pisca" style="animation-delay:${(i % 5) * 0.2}s"/>`;
      }
      deco += `<path d="M${L} ${TOP + 10} Q 960 ${TOP + 60} ${R} ${TOP + 10}" stroke="#222" stroke-width="3" fill="none"/>`;
      deco += `<g transform="translate(120 360) skewY(12)"><rect width="170" height="230" fill="#ffd54f" rx="6"/>
        <text x="85" y="40" text-anchor="middle" font-family="Press Start 2P" font-size="16" fill="#3b1d5e">HOJE</text>
        <text x="85" y="82" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="30" fill="#d81b60">MAIS</text>
        <text x="85" y="114" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="30" fill="#d81b60">QUE</text>
        <text x="85" y="146" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="30" fill="#d81b60">NOSSO</text>
        <text x="85" y="200" text-anchor="middle" font-size="44">🪇</text></g>`;
      deco += `<g transform="translate(1630 380) skewY(-12)"><rect width="170" height="200" fill="#ff4fd8" rx="6"/>
        <text x="85" y="120" text-anchor="middle" font-size="90">🎶</text></g>`;
    } else if (tema === "boteco") {
      deco += `<g transform="translate(110 330) skewY(12)"><rect width="190" height="250" fill="#fff8e1" rx="6" stroke="#5c2c0b" stroke-width="6"/>
        <text x="95" y="50" text-anchor="middle" font-family="Press Start 2P" font-size="16" fill="#b71c1c">CARDÁPIO</text>
        <text x="95" y="100" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="22" fill="#333">Pastel .. 8</text>
        <text x="95" y="140" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="22" fill="#333">Coxinha .. 7</text>
        <text x="95" y="180" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="22" fill="#333">Tadeu .. ???</text></g>`;
      deco += `<g transform="translate(1620 340) skewY(-12)"><rect width="180" height="180" fill="#2e7d32" rx="90"/>
        <text x="90" y="118" text-anchor="middle" font-size="90">🍺</text></g>`;
      for (let i = 0; i < 5; i++) deco += `<line x1="${L + 150 + i * 230}" y1="${TOP - 60}" x2="${L + 150 + i * 230}" y2="${TOP + 40}" stroke="#222" stroke-width="3"/><circle cx="${L + 150 + i * 230}" cy="${TOP + 52}" r="16" fill="#ffe082" class="lampada"/>`;
    } else {
      deco += `<g transform="translate(120 340) skewY(12)"><rect width="180" height="240" fill="#eceff1" rx="4" stroke="#90a4ae" stroke-width="6"/>
        <text x="90" y="60" text-anchor="middle" font-family="Press Start 2P" font-size="14" fill="#37474f">AVISO</text>
        <text x="90" y="110" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="20" fill="#37474f">Proibido</text>
        <text x="90" y="140" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="20" fill="#37474f">esconder</text>
        <text x="90" y="170" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="20" fill="#37474f">baratas</text>
        <text x="90" y="215" text-anchor="middle" font-size="34">🚫</text></g>`;
      deco += `<g transform="translate(1630 360) skewY(-12)"><rect width="160" height="200" fill="#263238" rx="4"/><rect x="12" y="12" width="136" height="110" fill="#4fc3f7"/>
        <text x="80" y="170" text-anchor="middle" font-family="Press Start 2P" font-size="12" fill="#fff">FRAGGLE</text></g>`;
      for (let i = 0; i < 3; i++) deco += `<rect x="${L + 160 + i * 340}" y="${TOP - 70}" width="200" height="24" fill="#e1f5fe" class="fluor"/>`;
    }
    return `<svg class="sala-svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="luzTeto" cx="50%" cy="0%" r="70%"><stop offset="0" stop-color="${T.luz}" stop-opacity=".45"/><stop offset="1" stop-color="${T.luz}" stop-opacity="0"/></radialGradient>
        <linearGradient id="chaoG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${T.chao2}"/><stop offset="1" stop-color="${T.chao1}"/></linearGradient>
        <radialGradient id="vinheta" cx="50%" cy="50%" r="75%"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></radialGradient>
      </defs>
      <polygon points="0,0 1920,0 ${R},${TOP} ${L},${TOP}" fill="${T.teto}"/>
      <polygon points="0,0 ${L},${TOP} ${L},${BOT} 0,1080" fill="${T.lateral}"/>
      <polygon points="1920,0 ${R},${TOP} ${R},${BOT} 1920,1080" fill="${T.lateral}"/>
      <rect x="${L}" y="${TOP}" width="${R - L}" height="${BOT - TOP}" fill="${T.parede}"/>
      <polygon points="0,1080 ${L},${BOT} ${R},${BOT} 1920,1080" fill="url(#chaoG)"/>
      <g clip-path="none">${ladrilhos}</g>
      <polygon points="0,1080 ${L},${BOT} ${R},${BOT} 1920,1080" fill="none" stroke="rgba(0,0,0,.3)" stroke-width="4"/>
      <line x1="${L}" y1="${BOT}" x2="${R}" y2="${BOT}" stroke="rgba(0,0,0,.45)" stroke-width="8"/>
      ${deco}
      <rect width="1920" height="1080" fill="url(#luzTeto)"/>
      <rect width="1920" height="1080" fill="url(#vinheta)"/>
    </svg>`;
  },

  // cenário ao ar livre da sala 4 (com a montanha, claro)
  campo() {
    let arvores = "";
    return `<svg class="sala-svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="ceu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4fc3f7"/><stop offset="1" stop-color="#e1f5fe"/></linearGradient>
        <linearGradient id="grama" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7cb342"/><stop offset="1" stop-color="#33691e"/></linearGradient>
      </defs>
      <rect width="1920" height="1080" fill="url(#ceu)"/>
      <circle cx="1650" cy="170" r="90" fill="#fff176"/>
      <g fill="#fff" opacity=".9"><ellipse cx="300" cy="160" rx="120" ry="40"/><ellipse cx="380" cy="140" rx="90" ry="45"/>
      <ellipse cx="1100" cy="120" rx="140" ry="40"/><ellipse cx="1180" cy="100" rx="80" ry="40"/></g>
      <polygon points="560,620 960,140 1360,620" fill="#8d6e63"/>
      <polygon points="840,283 960,140 1080,283 1040,300 1000,270 960,300 920,270 880,300" fill="#fff"/>
      <polygon points="-100,640 300,330 700,640" fill="#a1887f"/>
      <polygon points="1200,640 1600,360 2050,640" fill="#a1887f"/>
      <g transform="translate(1130 520) rotate(-4)"><rect x="-6" y="30" width="14" height="110" fill="#5d3a1a"/>
        <rect x="-90" y="0" width="190" height="56" rx="8" fill="#a0652e" stroke="#5d3a1a" stroke-width="5"/>
        <text x="5" y="38" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="26" fill="#fff3d6">MONTANHA ↑</text></g>
      <path d="M0 600 Q 480 540 960 590 T 1920 580 L1920 1080 L0 1080 Z" fill="url(#grama)"/>
      <path d="M760 1080 Q 900 800 960 600 Q 1020 800 1160 1080 Z" fill="#d7b98a" opacity=".85"/>
      ${arvores}
    </svg>`;
  }
};
