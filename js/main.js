/* Fluxo do jogo */
(function () {
  const { el, wait, say, screen } = E;
  const NOME = CONFIG.jogadora;

  const SALAS = [
    { n: 1, titulo: "Guitar Hero de Pandeiro", tema: "pagode", jogo: "pandeiro", item: "batom",
      ovo: [1700, 930, 0.45, 25],
      intro: [
        { quem: "gnomo", texto: "Hihihi! Bem-vinda à minha primeira sala!" },
        { quem: "gnomo", texto: "Hoje tem show do MAIS QUE NOSSO e o pandeirista sumiu..." },
        { quem: "gnomo", texto: "Aqui só passa quem sabe tocar pagode de verdade." },
        { quem: "gnomo", texto: "Pega o pandeiro e toca P do Pecado. Se errar, o Mais que Nosso não te chama pro próximo evento!" }
      ] },
    { n: 2, titulo: "Onde está o Tadeu?", tema: "boteco", jogo: "tadeu", item: "esponja",
      ovo: [260, 960, 0.4, -30],
      intro: [
        { quem: "gnomo", texto: "Sala 2! Escondi um amigo seu embaixo de um desses copos." },
        { quem: "gnomo", texto: "Embaixo de dois tem o Pedro. Embaixo de um tem... o TADEU." },
        { quem: "gnomo", texto: "Mesma cara, outra persona. Quero ver você achar o hétero certo!" }
      ] },
    { n: 3, titulo: "Malditinha", tema: "escritorio", jogo: "malditinha", item: "mascara",
      ovo: null,
      intro: [
        { quem: "gnomo", texto: "Sala 3... o escritório." },
        { quem: "gnomo", texto: "Dizem que tem uma barata de plástico que aparece nos lugares mais inesperados..." },
        { quem: "gnomo", texto: "Acha ela e eu te devolvo mais um pedaço do kit. Boa sorte. Hihihi." }
      ] }
  ];

  /* ---------- painel de desafio ---------- */
  function abrirPainel(titulo) {
    const ov = el("div", "painel-overlay", `<div class="painel"><div class="painel-titulo">${titulo}</div><div class="painel-corpo"></div></div>`);
    E.stage.appendChild(ov);
    requestAnimationFrame(() => ov.classList.add("aberto"));
    return { ov, corpo: ov.querySelector(".painel-corpo") };
  }
  async function fecharPainel(p) { p.ov.classList.remove("aberto"); await wait(400); p.ov.remove(); }

  /* ---------- portas ---------- */
  function simbolo(s) {
    if (s === "PANDEIRO") return ART.pandeiro(78);
    if (s === "BARATA") return `<div class="placa-barata">${ART.barata()}</div>`;
    return `<span class="placa-emoji">${s}</span>`;
  }

  function montarPortas(cena, cfg) {
    const xs = [560, 960, 1360];
    return xs.map((cx, i) => {
      const p = el("div", "porta", `
        <div class="porta-placa">${simbolo(cfg.simbolos[i])}</div>
        <div class="porta-vao"><div class="porta-atras"></div>
          <div class="porta-folha"><div class="almofada a1"></div><div class="almofada a2"></div><div class="macaneta"></div></div>
        </div>`);
      p.style.left = cx - 120 + "px";
      cena.appendChild(p);
      return p;
    });
  }

  function escolherPorta(portas, cfg) {
    return new Promise((resolve) => {
      portas.forEach((p) => p.classList.add("ativa"));
      let ocupado = false;
      portas.forEach((p, i) => {
        p.addEventListener("click", async () => {
          if (ocupado) return;
          ocupado = true;
          const atras = p.querySelector(".porta-atras");
          SFX.door();
          if (i === cfg.certa) {
            atras.className = "porta-atras luz";
            p.classList.add("aberta");
            portas.forEach((q) => q.classList.remove("ativa"));
            await wait(700);
            resolve(p);
          } else {
            atras.className = "porta-atras parede";
            atras.innerHTML = `<div class="mini-gnomo">${ART.gnomo()}</div>`;
            p.classList.add("aberta");
            await wait(400);
            SFX.giggle();
            E.toast(E.pick(CONFIG.portaErrada), 2200);
            await wait(1700);
            p.classList.remove("aberta");
            await wait(500);
            ocupado = false;
          }
        });
      });
    });
  }

  async function entrarNaPorta(porta) {
    const r = porta.getBoundingClientRect(), s = E.stage.getBoundingClientRect(), k = s.width / 1920;
    const cx = (r.left + r.width / 2 - s.left) / k, cy = (r.top + r.height / 2 - s.top) / k;
    screen.style.transformOrigin = `${cx}px ${cy}px`;
    screen.classList.add("entrando");
    SFX.whoosh();
    await wait(650);
    await E.fadeOut(350, "#fff");
    screen.classList.remove("entrando");
    screen.style.transformOrigin = "";
  }

  function limparCena() {
    screen.innerHTML = "";
    screen.className = "";
    document.querySelectorAll(".painel-overlay, .pista-banner").forEach((n) => n.remove());
  }

  /* ---------- TELA INICIAL ---------- */
  async function titulo() {
    limparCena();
    E.hideHud();
    screen.innerHTML = `
      <div class="titulo-tela">
        <div class="estrelas-fundo"></div>
        <div class="titulo-logo">
          <div class="titulo-sub">UM ESCAPE ROOM PARA ${NOME.toUpperCase()}</div>
          <h1>CADÊ MEU KIT?</h1>
        </div>
        <div class="titulo-gnomo">${ART.gnomo()}</div>
        <div class="titulo-press" id="press">CLIQUE PARA COMEÇAR</div>
        <div class="titulo-rodape">© 2026 GNOMO ENTERTAINMENT · 1 JOGADORA</div>
      </div>`;
    E.notasUkulele(screen.querySelector(".titulo-gnomo"));
    await E.fadeIn(600);
    await new Promise((res) => {
      const go = () => { removeEventListener("keydown", go); E.stage.removeEventListener("click", go); res(); };
      addEventListener("keydown", go); E.stage.addEventListener("click", go);
    });
    SFX.unlock(); SFX.startMusic(); SFX.select();
    const press = screen.querySelector("#press");
    press.textContent = "▶ NOVO JOGO";
    press.classList.add("menu");
    await wait(300);
    await new Promise((res) => {
      const go = (e) => { if (e.type === "keydown" && e.key !== "Enter" && e.key !== " ") return; removeEventListener("keydown", go); E.stage.removeEventListener("click", go); res(); };
      addEventListener("keydown", go); E.stage.addEventListener("click", go);
    });
    SFX.select();
    SFX.stopMusic();
    await E.fadeOut(500);
  }

  /* ---------- HISTÓRIA ---------- */
  async function historia() {
    limparCena();
    screen.innerHTML = `
      <div class="historia">
        <div class="holofote"></div>
        <div class="pedestal">
          ${CONFIG.kit.map((p, i) => `<div class="kit-item" style="animation-delay:${0.3 + i * 0.25}s"><img src="${p.img}" alt="${p.nome}" style="height:${(p.escala || 1) * 100}%; animation-delay:${i * 0.4}s"></div>`).join("")}
        </div>
        <div class="historia-gnomo">${ART.gnomo()}</div>
      </div>`;
    await E.fadeIn(600);
    await say([
      { texto: `Bem-vinda, ${NOME}!` },
      { texto: "Você acabou de ganhar um KIT DA BOCA ROSA! ✨" },
      { texto: "Batom líquido, esponja e máscara de cílios. Tudo seu!" }
    ]);
    // o gnomo entra correndo e rouba
    const g = screen.querySelector(".historia-gnomo");
    g.classList.add("entra");
    SFX.ukulele();
    await wait(1100);
    SFX.giggle();
    screen.querySelectorAll(".kit-item").forEach((c, i) => setTimeout(() => c.classList.add("roubado"), i * 150));
    await wait(900);
    const pararNotas = E.notasUkulele(g, 300);
    await say([
      { quem: "gnomo", texto: "HIHIHI! Esse kit agora é MEU!" },
      { quem: "gnomo", texto: "Se quiser de volta, vai ter que atravessar as minhas 4 salas." },
      { quem: "gnomo", texto: "Cada sala tem um desafio e três portas. Só uma é a certa. Boa sorte, Rafinha!" }
    ]);
    pararNotas();
    g.classList.add("sai");
    SFX.ukulele();
    await wait(900);
    await say([{ texto: "Vença cada desafio para recuperar um produto e descobrir qual é a porta certa." }]);
    await E.fadeOut(500);
  }

  /* ---------- SALAS 1 a 3 ---------- */
  async function sala(cfg) {
    limparCena();
    const cena = el("div", "cena", ART.sala(cfg.tema));
    screen.appendChild(cena);
    const portaCfg = CONFIG.portas[cfg.n - 1];
    const portas = montarPortas(cena, portaCfg);
    if (cfg.ovo) E.esconderMalditinha(cena, ...cfg.ovo);
    E.hud(`SALA ${cfg.n}/4 · ${cfg.titulo}`);
    screen.classList.add("chegando");
    await E.fadeIn(500);
    await wait(700);
    screen.classList.remove("chegando");

    await say(cfg.intro);
    const painel = abrirPainel(cfg.titulo.toUpperCase());
    await wait(350);
    await GAMES[cfg.jogo](painel.corpo);
    await fecharPainel(painel);
    await E.ganharItem(cfg.item);

    await say([{ texto: "As portas destrancaram! Mas só uma leva pra próxima sala..." }, { texto: "PISTA: " + portaCfg.pista }]);
    const banner = el("div", "pista-banner", "🔎 " + portaCfg.pista);
    E.stage.appendChild(banner);
    const porta = await escolherPorta(portas, portaCfg);
    banner.remove();
    SFX.success();
    await entrarNaPorta(porta);
  }

  /* ---------- SALA 4: Onde está o gnomo ---------- */
  async function sala4() {
    limparCena();
    const cena = el("div", "cena", ART.campo());
    screen.appendChild(cena);
    E.esconderMalditinha(cena, 1830, 610, 0.35, 70);
    E.hud("SALA 4/4 · Onde está o gnomo?");
    const dora = el("div", "dora", `<img src="${CONFIG.pessoas.rafaDora}" alt="">`);
    cena.appendChild(dora);
    await E.fadeIn(600);
    await wait(300);
    dora.classList.add("entra");
    await wait(900);
    await say([
      { quem: "mike", texto: `Oi! Sou eu, o Mike! Tô aqui no ombro da ${NOME}, como sempre.` },
      { quem: "mike", texto: "O gnomo fugiu pra perto da montanha com o resto do seu kit!" },
      { quem: "mike", nome: `${NOME}, a Aventureira`, texto: "Você consegue me ajudar?" },
      { quem: "mike", nome: `${NOME}, a Aventureira`, texto: "Onde está o gnomo?" }
    ]);
    // a pausa constrangedora
    dora.classList.add("encara");
    await wait(600);
    await say([{ quem: "mike", nome: `${NOME}, a Aventureira`, texto: ". . . . . . . .", pausa: 1800 }]);
    dora.classList.remove("encara");
    await say([{ quem: "mike", texto: "Isso! Ele tá correndo e se escondendo! Clica nele quando ele aparecer!" }]);
    dora.classList.add("sai");
    await wait(600);
    await GAMES.gnomo(cena);
    await say([
      { quem: "gnomo", texto: "AI AI AI! Tá bom, tá bom! Eu me rendo!" },
      { quem: "gnomo", texto: "Eu só queria ficar bonito pro luau... Toma seu kit de volta." }
    ]);
    await E.fadeOut(600, "#fff");
  }

  /* ---------- FINAL ---------- */
  async function final() {
    limparCena();
    E.hideHud();
    const min = Math.max(1, Math.round((Date.now() - E.estado.inicio) / 60000));
    screen.innerHTML = `
      <div class="final">
        <canvas id="confete" width="1920" height="1080"></canvas>
        <div class="final-titulo">VOCÊ ESCAPOU!</div>
        <div class="final-kit">
          ${CONFIG.kit.map((p, i) => `<div class="kit-item no-fim" style="animation-delay:${0.4 + i * 0.35}s"><img src="${p.img}" alt="${p.nome}" style="height:${(p.escala || 1) * 100}%; animation-delay:${i * 0.4}s"></div>`).join("")}
        </div>
        <div class="final-texto">Feliz Natal, ${NOME}! 🎄<br>Seu kit Boca Rosa de verdade está esperando por você.</div>
        <div class="final-stats">⏱ ${min} min · 🪳 Malditinhas escondidas achadas: ${E.estado.malditinhas}/3</div>
        <div class="final-ass">${CONFIG.assinatura}</div>
        <div class="final-gnomo">${ART.gnomo()}</div>
      </div>`;
    await E.fadeIn(800);
    SFX.bigWin();
    E.notasUkulele(screen.querySelector(".final-gnomo"));
    confete(screen.querySelector("#confete"));
  }

  function confete(cv) {
    const ctx = cv.getContext("2d");
    const cores = ["#ff4fd8", "#ffd54f", "#4dd0e1", "#b388ff", "#ff8a80", "#fff"];
    const ps = Array.from({ length: 220 }, () => ({
      x: Math.random() * 1920, y: Math.random() * -1080, vy: 2 + Math.random() * 4, vx: -1 + Math.random() * 2,
      r: Math.random() * Math.PI, vr: -0.1 + Math.random() * 0.2, w: 10 + Math.random() * 14, c: cores[Math.floor(Math.random() * cores.length)]
    }));
    (function f() {
      if (!cv.isConnected) return;
      ctx.clearRect(0, 0, 1920, 1080);
      for (const p of ps) {
        p.y += p.vy; p.x += p.vx; p.r += p.vr;
        if (p.y > 1100) { p.y = -20; p.x = Math.random() * 1920; }
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r);
        ctx.fillStyle = p.c; ctx.fillRect(-p.w / 2, -p.w / 4, p.w, p.w / 2); ctx.restore();
      }
      requestAnimationFrame(f);
    })();
  }

  /* ---------- roteiro ---------- */
  async function jogo() {
    // ?sala=2 começa direto na sala 2 (pra ensaiar). ?sala=fim vai pro final.
    const inicio = E.params.get("sala");
    if (inicio) SFX.unlock();
    let n = 1;
    if (!inicio) { await titulo(); await historia(); }
    else if (inicio === "fim") n = 5;
    else n = Math.max(1, Math.min(4, parseInt(inicio, 10) || 1));
    for (; n <= 3; n++) await sala(SALAS[n - 1]);
    if (n === 4) { await sala4(); n++; }
    await final();
  }

  // Ensaios: pular para uma sala já com os itens anteriores
  const s = parseInt(E.params.get("sala"), 10);
  if (s > 1) E.estado.kit = CONFIG.kit.slice(0, Math.min(3, s - 1)).map((k) => k.id);
  if (E.params.get("sala") === "fim") E.estado.kit = CONFIG.kit.map((k) => k.id);

  jogo();
})();
