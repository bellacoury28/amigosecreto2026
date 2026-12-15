/* SALA 4 — Onde está o gnomo? Ele corre e se esconde; clique nele. */
window.GAMES = window.GAMES || {};

GAMES.gnomo = function (cena) {
  const META = CONFIG.gnomo.acertosParaVencer;
  const ESCONDERIJOS = [
    { x: 260, y: 760, tipo: "arbusto" },
    { x: 640, y: 680, tipo: "pedra" },
    { x: 1010, y: 740, tipo: "arbusto" },
    { x: 1370, y: 680, tipo: "pedra" },
    { x: 1690, y: 790, tipo: "arbusto" },
    { x: 470, y: 950, tipo: "arbusto" },
    { x: 1460, y: 960, tipo: "pedra" }
  ];
  const ARBUSTO = `<svg viewBox="0 0 300 200"><g fill="#2e7d32" stroke="#1b5e20" stroke-width="6">
      <circle cx="80" cy="120" r="70"/><circle cx="220" cy="120" r="70"/><circle cx="150" cy="80" r="80"/>
      <rect x="20" y="120" width="260" height="80" rx="30"/></g>
      <g fill="#e53935"><circle cx="100" cy="70" r="8"/><circle cx="200" cy="100" r="8"/><circle cx="150" cy="140" r="8"/></g></svg>`;
  const PEDRA = `<svg viewBox="0 0 300 200"><path d="M10 200 Q 0 90 80 50 Q 150 0 230 40 Q 300 80 290 200 Z" fill="#9e9e9e" stroke="#616161" stroke-width="6"/>
      <path d="M70 110 q40 -30 90 -20 M180 70 q30 10 50 40" stroke="#bdbdbd" stroke-width="8" fill="none" stroke-linecap="round"/></svg>`;

  const escala = (y) => 0.65 + ((y - 650) / 330) * 0.55;

  return new Promise((resolve) => {
    const camada = E.el("div", "gn-camada");
    cena.appendChild(camada);
    const placar = E.el("div", "gn-placar");
    camada.appendChild(placar);

    const spots = ESCONDERIJOS.map((s) => {
      const k = escala(s.y);
      const el = E.el("div", "gn-spot", s.tipo === "arbusto" ? ARBUSTO : PEDRA);
      const w = 300 * k, h = 200 * k;
      el.style.cssText = `left:${s.x - w / 2}px; top:${s.y - h}px; width:${w}px; height:${h}px; z-index:${Math.round(s.y)};`;
      camada.appendChild(el);
      return { ...s, k, h, el };
    });

    const gn = E.el("div", "gn-gnomo", ART.gnomo({ saco: true }));
    camada.appendChild(gn);

    let acertos = 0, acabou = false, raf = 0;
    // estado do gnomo
    let st = { fase: "escondido", spot: 2, t0: performance.now(), dur: 600, de: null, para: null, x: 0, y: 0, afunda: 1 };
    let ultimaNota = 0, ultimoUku = 0;

    function dificuldade() { return Math.min(1, acertos / (META - 1)); }

    function aplicar() {
      const k = escala(st.y);
      const W = 220 * k * 0.9, H = 320 * k * 0.9;
      gn.style.width = W + "px"; gn.style.height = H + "px";
      const dy = st.afunda * H;
      gn.style.transform = `translate(${st.x - W / 2}px, ${st.y - H + dy}px)`;
      gn.style.clipPath = `inset(0 0 ${st.afunda * 100}% 0)`;
      gn.style.zIndex = st.fase === "correndo" ? Math.round(st.y) + 1 : Math.round(st.y) - 1;
      gn.classList.toggle("visivel", st.afunda < 0.75);
      gn.classList.toggle("correndo", st.fase === "correndo");
    }

    function irPara(fase, extra = {}) {
      st = { ...st, fase, t0: performance.now(), ...extra };
    }

    function proximoSpot() {
      let n; do { n = Math.floor(Math.random() * spots.length); } while (n === st.spot);
      return n;
    }

    function notaMusical() {
      const n = E.el("div", "gn-nota", E.pick(["♪", "♫", "♬", "♩"]));
      n.style.left = st.x + E.rand(-30, 30) + "px";
      n.style.top = st.y - 260 * escala(st.y) + "px";
      n.style.zIndex = 2000;
      camada.appendChild(n);
      setTimeout(() => n.remove(), 1300);
    }

    function loop(now) {
      raf = requestAnimationFrame(loop);
      const d = dificuldade();
      const p = Math.min(1, (now - st.t0) / st.dur);
      const s = spots[st.spot];
      if (st.fase === "escondido") {
        st.x = s.x; st.y = s.y; st.afunda = 1;
        if (p >= 1) {
          if (Math.random() < 0.55) irPara("espiando", { dur: 1300 - 600 * d });
          else comecarCorrida();
        }
      } else if (st.fase === "espiando") {
        // sobe, olha, desce
        const sobe = p < 0.25 ? p / 0.25 : p > 0.75 ? (1 - p) / 0.25 : 1;
        st.afunda = 1 - sobe * 0.55;
        if (p >= 1) comecarCorrida();
      } else if (st.fase === "correndo") {
        const a = spots[st.de], b = spots[st.para];
        st.x = a.x + (b.x - a.x) * p;
        st.y = a.y + (b.y - a.y) * p;
        st.afunda = p < 0.12 ? 1 - p / 0.12 : p > 0.88 ? (p - 0.88) / 0.12 : 0;
        if (now - ultimaNota > 170) { ultimaNota = now; notaMusical(); }
        if (now - ultimoUku > 650) { ultimoUku = now; SFX.ukulele(); }
        if (p >= 1) { st.spot = st.para; irPara("escondido", { dur: E.rand(500, 1100) - 300 * d }); }
      }
      aplicar();
    }

    function comecarCorrida() {
      const para = proximoSpot();
      const dist = Math.abs(spots[para].x - spots[st.spot].x) + Math.abs(spots[para].y - spots[st.spot].y);
      const d = dificuldade();
      irPara("correndo", { de: st.spot, para, dur: (900 + dist * 1.1) * (1 - 0.45 * d) });
      ultimoUku = 0;
    }

    function atualizarPlacar() {
      placar.innerHTML = `PEGOU O GNOMO: <span>${"★".repeat(acertos)}<i>${"★".repeat(META - acertos)}</i></span>`;
    }

    function estrela(x, y, txt) {
      const s = E.el("div", "gn-ai", txt);
      s.style.left = x + "px"; s.style.top = y + "px";
      camada.appendChild(s);
      setTimeout(() => s.remove(), 900);
    }

    gn.addEventListener("pointerdown", (e) => {
      e.stopPropagation();
      if (acabou || !gn.classList.contains("visivel")) return;
      acertos++;
      SFX.hit();
      estrela(st.x, st.y - 280 * escala(st.y), E.pick(["AI!", "UI!", "EI!", "OPA!"]));
      atualizarPlacar();
      gn.classList.add("levou");
      setTimeout(() => gn.classList.remove("levou"), 300);
      if (acertos >= META) return pegou();
      // foge pra outro esconderijo
      st.spot = proximoSpot();
      irPara("escondido", { dur: 500 });
    });

    camada.addEventListener("pointerdown", (e) => {
      if (acabou || e.target.closest(".gn-gnomo")) return;
      const r = E.stage.getBoundingClientRect(), k = r.width / 1920;
      estrela((e.clientX - r.left) / k, (e.clientY - r.top) / k - 40, "errou!");
      SFX.miss();
    });

    async function pegou() {
      acabou = true;
      E.atalhoVencer = null;
      cancelAnimationFrame(raf);
      SFX.bigWin();
      gn.innerHTML = ART.gnomo({ saco: true, tonto: true });
      st.fase = "pego"; st.afunda = 0; st.x = 960; st.y = 740;
      gn.classList.add("pego");
      aplicar();
      await E.wait(1600);
      resolve(true);
    }

    E.atalhoVencer = () => { if (!acabou) pegou(); };
    atualizarPlacar();
    raf = requestAnimationFrame(loop);
  });
};
