/* SALA 1 — Guitar Hero de Pandeiro */
window.GAMES = window.GAMES || {};

GAMES.pandeiro = function (panel) {
  const C = CONFIG.pandeiro;
  const gravando = E.params.has("gravar");
  const SETAS = ["←", "↓", "↑", "→"];
  const TECLAS = { ArrowLeft: 0, ArrowDown: 1, ArrowUp: 2, ArrowRight: 3 };
  const HIT_Y = 690, VEL = 460; // px por segundo
  const JANELA = 0.2;

  return new Promise((resolve) => {
    panel.innerHTML = `
      <div class="pd-wrap">
        <div class="pd-esq">
          <div class="pd-video"><div id="pd-player"></div><div class="pd-video-fallback">🎶 P do Pecado 🎶</div><div class="pd-aovivo">● AO VIVO</div></div>
          <div class="pd-placar">
            <div><span class="pd-label">PONTOS</span><span id="pd-pontos">0</span></div>
            <div><span class="pd-label">COMBO</span><span id="pd-combo">0</span></div>
          </div>
          <div class="pd-barra"><div id="pd-barra-in"></div><div class="pd-meta" style="left:${C.acertoMinimo * 100}%"></div></div>
          <div class="pd-pandeiro" id="pd-pandeiro">${ART.pandeiro(170)}</div>
        </div>
        <div class="pd-pista" id="pd-pista">
          ${SETAS.map((s, i) => `<div class="pd-lane lane${i}"><div class="pd-receptor" id="pd-rec${i}">${s}</div></div>`).join("")}
          <div id="pd-notas"></div>
          <div id="pd-feedback"></div>
        </div>
        <div class="pd-intro" id="pd-intro">
          <h2>GUITAR HERO DE PANDEIRO</h2>
          <p>Toque <b>P do Pecado</b> com as setas do teclado<br>quando as notas chegarem na linha.</p>
          <div class="pd-teclas">${SETAS.map((s, i) => `<span class="tecla lane${i}">${s}</span>`).join("")}</div>
          ${gravando ? `<p class="pd-aviso">MODO GRAVAÇÃO: toque junto com a música e copie o resultado no final.</p>` : ""}
          <div id="pd-intro-btn"></div>
        </div>
      </div>`;

    const $ = (s) => panel.querySelector(s);
    let player = null, ytOk = false, rodando = false, acabou = false, raf = 0, metroTimer = 0;
    let base = 0, baseAt = 0, relogioAndando = false;
    let notas = [], gravadas = [], pontos = 0, combo = 0, acertos = 0;

    function relogio() { return relogioAndando ? base + (performance.now() - baseAt) / 1000 : base; }
    function setRelogio(t, andando) { base = t; baseAt = performance.now(); relogioAndando = andando; }

    function gerarNotas() {
      if (C.notas && C.notas.length) return C.notas.map(([t, l]) => ({ t, l }));
      const beat = 60 / C.bpm, out = [];
      let seed = 7;
      const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
      let ultima = 1;
      for (let t = C.primeiraNota, i = 0; t < C.duracao - 2; t += beat, i++) {
        let l = Math.floor(rnd() * 4);
        if (l === ultima && rnd() < 0.6) l = (l + 1 + Math.floor(rnd() * 3)) % 4;
        out.push({ t, l }); ultima = l;
        // contratempo de pagode
        if (i % 4 === 3 || (i > 16 && rnd() < 0.3)) out.push({ t: t + beat / 2, l: (l + 2) % 4 });
      }
      return out;
    }

    function carregarYT() {
      return new Promise((res, rej) => {
        if (window.YT && YT.Player) return res();
        const prev = window.onYouTubeIframeAPIReady;
        window.onYouTubeIframeAPIReady = () => { prev && prev(); res(); };
        const s = document.createElement("script");
        s.src = "https://www.youtube.com/iframe_api";
        s.onerror = rej;
        document.head.appendChild(s);
        setTimeout(() => rej(new Error("timeout")), 7000);
      });
    }

    let semYT = false;
    function modoMetronomo() {
      setRelogio(-1.5, true);
      const beat = 60 / C.bpm; let n = Math.ceil(relogio() / beat);
      clearInterval(metroTimer);
      metroTimer = setInterval(() => {
        const t = relogio();
        if (t >= n * beat) { SFX.metronomo(n % 4 === 0); n++; }
      }, 10);
    }

    async function iniciarMusica() {
      if (semYT) return modoMetronomo();
      try {
        await carregarYT();
        await new Promise((res, rej) => {
          const timeout = setTimeout(() => rej(new Error("sem play")), 9000);
          player = new YT.Player("pd-player", {
            width: 600, height: 338, videoId: C.youtubeId,
            playerVars: { start: Math.floor(C.inicio), controls: 0, disablekb: 1, modestbranding: 1, rel: 0, playsinline: 1, fs: 0, iv_load_policy: 3 },
            events: {
              onReady: (e) => { e.target.setVolume(100); e.target.seekTo(C.inicio, true); e.target.playVideo(); },
              onStateChange: (e) => {
                if (e.data === YT.PlayerState.PLAYING) {
                  clearTimeout(timeout); ytOk = true;
                  setRelogio(player.getCurrentTime() - C.inicio, true);
                  res();
                } else if (ytOk) {
                  setRelogio(relogio(), false); // pausou/buffer: congela o relógio
                }
              },
              onError: () => { clearTimeout(timeout); rej(new Error("erro yt")); }
            }
          });
        });
        $(".pd-video").classList.add("ok");
      } catch (err) {
        // sem internet ou vídeo bloqueado: segue com metrônomo
        ytOk = false;
        try { player && player.destroy(); } catch (_) {}
        player = null;
        semYT = true;
        E.toast("Sem a música do YouTube: siga o ritmo do pandeiro!", 3500);
        modoMetronomo();
      }
    }

    function feedback(txt, cls) {
      const f = $("#pd-feedback");
      f.textContent = txt; f.className = "show " + cls;
      void f.offsetWidth;
    }

    function atualizarPlacar() {
      $("#pd-pontos").textContent = pontos;
      $("#pd-combo").textContent = combo;
      const prog = notas.length ? acertos / notas.length : 0;
      $("#pd-barra-in").style.width = Math.min(100, (prog / C.acertoMinimo) * C.acertoMinimo * 100) + "%";
      $("#pd-barra-in").classList.toggle("passou", prog >= C.acertoMinimo);
    }

    function onKey(e) {
      if (!(e.key in TECLAS)) return;
      e.preventDefault();
      if (!rodando || e.repeat) return;
      const lane = TECLAS[e.key], t = relogio();
      const rec = $("#pd-rec" + lane);
      rec.classList.remove("bate"); void rec.offsetWidth; rec.classList.add("bate");
      SFX.pandeiro(lane);
      const pd = $("#pd-pandeiro"); pd.classList.remove("bate"); void pd.offsetWidth; pd.classList.add("bate");
      if (gravando) { gravadas.push([+t.toFixed(2), lane]); return; }
      let alvo = null;
      for (const n of notas) {
        if (n.feita || n.l !== lane) continue;
        if (Math.abs(n.t - t) <= JANELA) { alvo = n; break; }
        if (n.t - t > JANELA) break;
      }
      if (!alvo) return;
      alvo.feita = true; alvo.el && alvo.el.classList.add("acertou");
      const d = Math.abs(alvo.t - t);
      acertos++; combo++;
      const mult = 1 + Math.floor(combo / 10);
      if (d <= 0.07) { pontos += 100 * mult; feedback("PERFEITO!", "perfeito"); }
      else if (d <= 0.14) { pontos += 70 * mult; feedback("BOA!", "boa"); }
      else { pontos += 40 * mult; feedback("OK", "ok"); }
      atualizarPlacar();
    }

    function loop() {
      raf = requestAnimationFrame(loop);
      if (ytOk && player && player.getCurrentTime) {
        const yt = player.getCurrentTime() - C.inicio;
        if (relogioAndando && Math.abs(yt - relogio()) > 0.12) setRelogio(yt, true);
      }
      const t = relogio();
      const box = $("#pd-notas");
      for (const n of notas) {
        const y = HIT_Y - (n.t - t) * VEL;
        if (!n.el && !n.feita && y > -120 && y < HIT_Y + 200) {
          n.el = E.el("div", `pd-nota lane${n.l}`, SETAS[n.l]);
          n.el.style.left = n.l * 150 + 15 + "px";
          box.appendChild(n.el);
        }
        if (n.el) {
          n.el.style.transform = `translateY(${y - 60}px)`;
          if (!n.feita && t - n.t > JANELA) {
            n.feita = true; n.perdeu = true; n.el.classList.add("perdeu");
            combo = 0; feedback("ERROU", "errou"); atualizarPlacar(); SFX.miss();
          }
          if ((n.feita && !n.perdeu && n.el.dataset.sumindo !== "1")) {
            n.el.dataset.sumindo = "1"; const elx = n.el; setTimeout(() => elx.remove(), 250);
          }
          if (y > HIT_Y + 220) { n.el.remove(); n.el = null; }
        }
      }
      if (!acabou && t > C.duracao) terminar();
    }

    async function terminar() {
      acabou = true; rodando = false;
      cancelAnimationFrame(raf); clearInterval(metroTimer);
      try { player && player.pauseVideo(); } catch (_) {}
      const intro = $("#pd-intro");
      intro.classList.remove("hidden");
      if (gravando) {
        intro.innerHTML = `<h2>GRAVADO!</h2><p>Copie e cole em <b>js/config.js</b> → pandeiro.notas</p>
          <textarea class="pd-json" readonly>${JSON.stringify(gravadas)}</textarea><div id="pd-intro-btn"></div>`;
        await E.botao($("#pd-intro-btn"), "SEGUIR");
        return fim(true);
      }
      const pct = notas.length ? acertos / notas.length : 1;
      if (pct >= C.acertoMinimo) {
        SFX.bigWin();
        intro.innerHTML = `<h2 class="verde">TOCOU DEMAIS!</h2><p class="pd-grande">${Math.round(pct * 100)}% de acerto · ${pontos} pontos</p><p>O Mais que Nosso aprovou. Tá contratada pro próximo evento!</p><div id="pd-intro-btn"></div>`;
        await E.botao($("#pd-intro-btn"), "CONTINUAR");
        fim(true);
      } else {
        SFX.fail();
        intro.innerHTML = `<h2 class="rosa">QUASE!</h2><p class="pd-grande">${Math.round(pct * 100)}% de acerto</p><p>Precisa de ${Math.round(C.acertoMinimo * 100)}%. O cavaco desafinou, bora de novo!</p><div id="pd-intro-btn"></div>`;
        await E.botao($("#pd-intro-btn"), "TENTAR DE NOVO");
        comecar();
      }
    }

    function fim(venceu) {
      removeEventListener("keydown", onKey, true);
      cancelAnimationFrame(raf); clearInterval(metroTimer);
      try { player && player.destroy(); } catch (_) {}
      E.atalhoVencer = null;
      resolve(venceu);
    }

    async function comecar() {
      $("#pd-notas").innerHTML = "";
      notas = gravando ? [] : gerarNotas();
      gravadas = []; pontos = 0; combo = 0; acertos = 0; acabou = false;
      atualizarPlacar();
      $("#pd-intro").classList.add("hidden");
      if (player && ytOk) {
        player.seekTo(C.inicio, true); player.playVideo();
        setRelogio(0, false);
      } else {
        await iniciarMusica();
      }
      rodando = true;
      cancelAnimationFrame(raf); loop();
    }

    addEventListener("keydown", onKey, true);
    E.atalhoVencer = () => fim(true);
    E.botao($("#pd-intro-btn"), "TOCAR!").then(comecar);
  });
};
