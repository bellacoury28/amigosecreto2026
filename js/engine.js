/* Motor: palco escalado, diálogos, HUD, utilidades */
window.E = (function () {
  const $ = (s, r = document) => r.querySelector(s);
  const stage = $("#stage"), screen = $("#screen");

  // palco fixo 1920x1080 escalado para caber na tela
  function fit() {
    const s = Math.min(innerWidth / 1920, innerHeight / 1080);
    stage.style.transform = `translate(-50%, -50%) scale(${s})`;
  }
  addEventListener("resize", fit); fit();
  addEventListener("pointerdown", () => SFX.unlock(), true);

  addEventListener("keydown", (e) => {
    if (e.key === "f" || e.key === "F") {
      if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
      else document.exitFullscreen?.();
    }
    // atalho de emergência: Shift + P pula o desafio atual
    if (e.shiftKey && (e.key === "P" || e.key === "p") && E.atalhoVencer) {
      const f = E.atalhoVencer; E.atalhoVencer = null; f();
    }
  });

  function el(tag, cls, html) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const rand = (a, b) => a + Math.random() * (b - a);
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

  // imagem com desenho provisório se o arquivo não existir
  function img(src, fallbackHtml, cls = "") {
    const box = el("div", "img-box " + cls);
    const i = new Image();
    i.onload = () => { box.innerHTML = ""; box.appendChild(i); };
    i.onerror = () => { box.innerHTML = fallbackHtml; };
    i.src = src;
    box.innerHTML = fallbackHtml;
    return box;
  }

  /* ---------- diálogo estilo videogame ---------- */
  const dlg = $("#dialogo"), dlgTexto = $("#dialogo-texto"), dlgNome = $("#dialogo-nome"), dlgRet = $("#dialogo-retrato");
  const retratos = {
    gnomo: () => ART.gnomo(),
    mike: () => `<img src="${CONFIG.pessoas.mike}" alt="">`,
    narrador: () => `<div class="retrato-narrador">★</div>`
  };
  const nomes = { gnomo: "Gnomo", mike: "Mike", narrador: "" };

  function say(falas) {
    if (!Array.isArray(falas)) falas = [falas];
    return new Promise(async (resolve) => {
      dlg.classList.remove("hidden");
      for (const f of falas) {
        const quem = f.quem || "narrador";
        dlg.dataset.quem = quem;
        dlgRet.innerHTML = retratos[quem] ? retratos[quem]() : "";
        dlgNome.textContent = f.nome || nomes[quem] || "";
        await typeLine(f.texto, f.pausa);
      }
      dlg.classList.add("hidden");
      resolve();
    });
  }

  function typeLine(texto, pausaExtra) {
    return new Promise((resolve) => {
      let i = 0, done = false, ready = false;
      dlgTexto.textContent = "";
      dlg.classList.remove("pronto");
      const timer = setInterval(() => {
        i++;
        dlgTexto.textContent = texto.slice(0, i);
        if (i % 2 === 0 && texto[i - 1] !== " ") SFX.blip();
        if (i >= texto.length) finish();
      }, 28);
      function finish() {
        clearInterval(timer);
        dlgTexto.textContent = texto;
        done = true;
        setTimeout(() => { ready = true; dlg.classList.add("pronto"); }, pausaExtra || 150);
      }
      function advance(e) {
        if (e.type === "keydown" && !["Enter", " ", "ArrowRight"].includes(e.key)) return;
        e.preventDefault?.();
        if (!done) return finish();
        if (!ready) return;
        cleanup(); SFX.click(); resolve();
      }
      function cleanup() {
        removeEventListener("keydown", advance, true);
        stage.removeEventListener("pointerdown", advance, true);
      }
      addEventListener("keydown", advance, true);
      stage.addEventListener("pointerdown", advance, true);
    });
  }

  /* ---------- transições ---------- */
  const fade = $("#fade");
  async function fadeOut(ms = 500, cor = "#000") {
    fade.style.background = cor;
    fade.style.transition = `opacity ${ms}ms`;
    fade.style.opacity = 1; await wait(ms);
  }
  async function fadeIn(ms = 500) {
    fade.style.transition = `opacity ${ms}ms`;
    fade.style.opacity = 0; await wait(ms);
  }

  function toast(texto, ms = 1800) {
    const t = $("#toast");
    t.textContent = texto; t.classList.add("show");
    clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), ms);
  }

  /* ---------- HUD ---------- */
  const estado = { kit: [], malditinhas: 0, inicio: Date.now() };
  function hud(salaTexto) {
    $("#hud").classList.remove("hidden");
    $("#hud-sala").textContent = salaTexto;
    renderKit();
  }
  function hideHud() { $("#hud").classList.add("hidden"); }
  function renderKit() {
    const box = $("#hud-kit"); box.innerHTML = "";
    CONFIG.kit.forEach((p) => {
      const tem = estado.kit.includes(p.id);
      const s = el("div", "slot" + (tem ? " cheio" : ""), tem ? `<img src="${p.img}" alt="${p.nome}">` : "?");
      s.dataset.id = p.id;
      box.appendChild(s);
    });
  }

  // produto recuperado: card grande que voa até o inventário
  async function ganharItem(id) {
    const p = CONFIG.kit.find((k) => k.id === id);
    const ov = el("div", "item-overlay", `
      <div class="item-brilho"></div>
      <div class="item-card"><img src="${p.img}" alt="${p.nome}"></div>
      <div class="item-titulo">VOCÊ RECUPEROU!</div>`);
    stage.appendChild(ov);
    SFX.item();
    await wait(2400);
    // voa até o centro do quadrado certo, encolhendo até caber inteiro nele
    const img = ov.querySelector(".item-card img");
    const slotAlvo = document.querySelector(`.slot[data-id="${id}"]`);
    if (img && slotAlvo) {
      const k = stage.getBoundingClientRect().width / 1920;
      const a = img.getBoundingClientRect(), b = slotAlvo.getBoundingClientRect();
      const esc = Math.min((b.width - 16) / a.width, (b.height - 16) / a.height);
      const dx = (b.left + b.width / 2 - (a.left + a.width / 2)) / k;
      const dy = (b.top + b.height / 2 - (a.top + a.height / 2)) / k;
      img.style.animation = "none";
      img.style.transition = "transform .7s ease-in";
      img.style.transformOrigin = "50% 50%";
      requestAnimationFrame(() => { img.style.transform = `translate(${dx}px, ${dy}px) scale(${esc})`; });
    }
    ov.classList.add("voar");
    await wait(750);
    ov.remove();
    estado.kit.push(id);
    renderKit();
    const slot = document.querySelector(`.slot[data-id="${id}"]`);
    slot?.classList.add("pop");
  }

  // espera um clique num botão
  function botao(parent, texto, cls = "") {
    return new Promise((resolve) => {
      const b = el("button", "btn " + cls, texto);
      parent.appendChild(b);
      const go = () => { SFX.select(); b.remove(); removeEventListener("keydown", key); resolve(); };
      const key = (e) => { if (e.key === "Enter") go(); };
      b.addEventListener("click", go);
      setTimeout(() => addEventListener("keydown", key), 300);
    });
  }

  // Malditinha escondida no cenário (easter egg)
  function esconderMalditinha(parent, x, y, escala = 0.5, rot = 0) {
    const b = el("div", "malditinha-egg", ART.barata());
    b.style.left = x + "px"; b.style.top = y + "px";
    b.style.transform = `scale(${escala}) rotate(${rot}deg)`;
    b.addEventListener("click", (e) => {
      e.stopPropagation();
      if (b.classList.contains("achada")) return;
      b.classList.add("achada");
      estado.malditinhas++;
      SFX.scare();
      stage.classList.add("tremer");
      setTimeout(() => stage.classList.remove("tremer"), 500);
      toast(`MALDITINHA! (${estado.malditinhas}/3 escondidas achadas)`, 2600);
    });
    parent.appendChild(b);
    return b;
  }

  // notas musicais saindo do ukulele de um gnomo parado
  function notasUkulele(gnomoEl, intervalo = 380) {
    const h = setInterval(() => {
      if (!gnomoEl.isConnected) return clearInterval(h);
      const n = el("div", "nota-uku", pick(["♪", "♫", "♬", "♩"]));
      n.style.left = rand(52, 66) + "%";
      n.style.top = rand(60, 68) + "%";
      n.style.setProperty("--dx", rand(40, 140) + "px");
      n.style.setProperty("--rot", rand(-25, 35) + "deg");
      n.style.color = pick(["#fff", "#ffd54f", "#ff8ad8", "#4dd0e1"]);
      gnomoEl.appendChild(n);
      setTimeout(() => n.remove(), 1600);
    }, intervalo);
    return () => clearInterval(h);
  }

  const params = new URLSearchParams(location.search);

  return { $, el, wait, rand, pick, img, say, fadeOut, fadeIn, toast, hud, hideHud, ganharItem, botao,
           esconderMalditinha, notasUkulele, estado, stage, screen, params, atalhoVencer: null };
})();
