/* SALA 3 — Malditinha (procure a barata) */
window.GAMES = window.GAMES || {};

GAMES.malditinha = function (panel) {
  const C = CONFIG.malditinha;
  return new Promise((resolve) => {
    panel.innerHTML = `
      <div class="ml-wrap">
        <div class="ml-instrucao">A <b>Malditinha</b> está escondida em algum lugar deste escritório.<br>Procure clicando nas coisas!</div>
        <div class="ml-mesa"></div>
        <div class="ml-grade" id="ml-grade"></div>
      </div>`;
    const grade = panel.querySelector("#ml-grade");
    // a barata aparece entre o 3º e o 5º objeto aberto (suspense garantido)
    const revelaNo = 3 + Math.floor(Math.random() * 3);
    let abertos = 0, acabou = false;
    const frases = [...C.nadaAqui].sort(() => Math.random() - 0.5);

    C.objetos.forEach((o, i) => {
      const b = E.el("button", "ml-obj", `<span class="ml-emoji">${o.emoji}</span><span class="ml-nome">${o.nome}</span><span class="ml-bolha"></span>`);
      b.style.animationDelay = (i * 0.07) + "s";
      b.addEventListener("click", () => {
        if (acabou || b.classList.contains("vazio")) return;
        abertos++;
        if (abertos >= revelaNo) return susto(b);
        SFX.click();
        b.classList.add("mexe", "vazio");
        b.querySelector(".ml-bolha").textContent = frases[(abertos - 1) % frases.length];
      });
      grade.appendChild(b);
    });

    async function susto(b) {
      acabou = true;
      E.atalhoVencer = null;
      b.classList.add("mexe");
      await E.wait(350);
      const ov = E.el("div", "susto", `<div class="susto-barata">${ART.barata()}</div><div class="susto-texto">MALDITINHA!!!</div>`);
      E.stage.appendChild(ov);
      SFX.scare();
      E.stage.classList.add("tremer-forte");
      await E.wait(1800);
      E.stage.classList.remove("tremer-forte");
      ov.classList.add("foge");
      await E.wait(900);
      ov.remove();
      b.classList.add("achou");
      b.querySelector(".ml-bolha").textContent = "Era aqui! 😱";
      await E.wait(900);
      resolve(true);
    }

    E.atalhoVencer = () => { const b = grade.querySelector(".ml-obj:not(.vazio)"); if (b) susto(b); };
  });
};
