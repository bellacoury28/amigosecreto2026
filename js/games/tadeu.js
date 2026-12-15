/* SALA 2 — Onde está o Tadeu (jogo dos copos) */
window.GAMES = window.GAMES || {};

GAMES.tadeu = function (panel) {
  const C = CONFIG.tadeu;
  const SLOTS_X = [250, 650, 1050]; // posição esquerda de cada copo no painel
  const COPO_Y = 300;

  return new Promise((resolve) => {
    panel.innerHTML = `
      <div class="td-wrap">
        <div class="td-instrucao" id="td-instrucao">Fique de olho no <b>TADEU</b>!</div>
        <div class="td-rodada" id="td-rodada"></div>
        <div class="td-mesa"></div>
        <div id="td-copos"></div>
        <div id="td-btn" class="td-btn"></div>
      </div>`;
    const $ = (s) => panel.querySelector(s);
    const box = $("#td-copos");
    let audioTadeu = null;
    if (CONFIG.pessoas.tadeuAudio) {
      audioTadeu = new Audio(CONFIG.pessoas.tadeuAudio);
      audioTadeu.onerror = () => { audioTadeu = null; };
    }

    // 3 copos: índice 0 = Tadeu, 1 e 2 = Pedro
    const copos = [0, 1, 2].map((i) => {
      const tipo = i === 0 ? "tadeu" : "pedro";
      const w = E.el("div", "td-copo-wrap");
      const item = E.img(CONFIG.pessoas[tipo], ART.rosto(tipo), "td-item " + tipo);
      const copo = E.el("div", "td-copo", ART.copo());
      const fala = E.el("div", "td-fala");
      w.append(item, copo, fala);
      box.appendChild(w);
      return { tipo, w, copo, fala, slot: i, x: SLOTS_X[i] };
    });

    function posicionar(c, x, y = 0) {
      c.x = x;
      c.w.style.transform = `translate(${x}px, ${COPO_Y + y}px)`;
      c.w.style.zIndex = y < 0 ? 5 : y > 0 ? 7 : 6;
    }

    function embaralharPosicoes() {
      const ordem = [0, 1, 2].sort(() => Math.random() - 0.5);
      copos.forEach((c, i) => { c.slot = ordem[i]; posicionar(c, SLOTS_X[c.slot]); });
    }

    function levantar(c, sim) { c.copo.classList.toggle("levantado", sim); if (sim) SFX.cup(); }

    function trocar(a, b, ms) {
      return new Promise((res) => {
        const xa = a.x, xb = b.x, t0 = performance.now();
        SFX.cup();
        function step(now) {
          const p = Math.min(1, (now - t0) / ms);
          const e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
          const arco = Math.sin(p * Math.PI);
          posicionar(a, xa + (xb - xa) * e, -70 * arco);
          posicionar(b, xb + (xa - xb) * e, 50 * arco);
          if (p < 1) requestAnimationFrame(step);
          else { const s = a.slot; a.slot = b.slot; b.slot = s; res(); }
        }
        requestAnimationFrame(step);
      });
    }

    function falar(c, texto, ms = 2200) {
      c.fala.textContent = texto; c.fala.classList.add("show");
      setTimeout(() => c.fala.classList.remove("show"), ms);
    }

    function escolher() {
      return new Promise((res) => {
        box.classList.add("escolhendo");
        $("#td-instrucao").innerHTML = "Qual copo tem o <b>TADEU</b>? Clique nele!";
        const handlers = copos.map((c) => {
          const h = () => { box.classList.remove("escolhendo"); copos.forEach((k, i) => k.copo.removeEventListener("click", handlers[i])); res(c); };
          c.copo.addEventListener("click", h);
          return h;
        });
      });
    }

    let cancelado = false;
    E.atalhoVencer = () => { cancelado = true; copos.forEach((c) => levantar(c, true)); setTimeout(() => resolve(true), 600); };

    (async function jogar() {
      embaralharPosicoes();
      await E.botao($("#td-btn"), "VALENDO!");
      for (let r = 0; r < C.rodadas.length; r++) {
        const rod = C.rodadas[r];
        let acertou = false;
        while (!acertou) {
          if (cancelado) return;
          $("#td-rodada").textContent = `RODADA ${r + 1} DE ${C.rodadas.length}`;
          $("#td-instrucao").innerHTML = "Fique de olho no <b>TADEU</b>!";
          copos.forEach((c) => levantar(c, true));
          falar(copos[0], E.pick(C.falasTadeu), 1800);
          await E.wait(2200);
          copos.forEach((c) => levantar(c, false));
          await E.wait(700);
          $("#td-instrucao").textContent = "Embaralhando...";
          for (let k = 0; k < rod.trocas; k++) {
            if (cancelado) return;
            const a = E.pick(copos);
            let b = E.pick(copos); while (b === a) b = E.pick(copos);
            await trocar(a, b, rod.velocidade);
          }
          if (cancelado) return;
          const escolhido = await escolher();
          levantar(escolhido, true);
          if (escolhido.tipo === "tadeu") {
            SFX.success();
            if (audioTadeu) { try { audioTadeu.currentTime = 0; audioTadeu.play(); } catch (_) {} }
            falar(escolhido, E.pick(C.falasTadeu), 2400);
            $("#td-instrucao").innerHTML = "<b>ACHOU O TADEU!</b>";
            acertou = true;
            await E.wait(2600);
          } else {
            SFX.fail();
            falar(escolhido, E.pick(C.falasPedro), 2400);
            $("#td-instrucao").innerHTML = "Esse é o Pedro! O Tadeu estava aqui...";
            await E.wait(1300);
            levantar(copos[0], true);
            falar(copos[0], "Aqui, parceiro!", 1800);
            await E.wait(2200);
            $("#td-instrucao").textContent = "Bora de novo!";
          }
          copos.forEach((c) => levantar(c, false));
          await E.wait(600);
        }
      }
      if (cancelado) return;
      E.atalhoVencer = null;
      resolve(true);
    })();
  });
};
