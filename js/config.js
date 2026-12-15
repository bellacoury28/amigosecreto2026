/* ============================================================
   CONFIGURAÇÃO DO JOGO
   Tudo que é texto, nome, imagem ou música fica aqui.
   Dá pra editar sem mexer no resto do código.
   ============================================================ */
window.CONFIG = {
  jogadora: "Rafa",
  // Aparece na tela final. Ex.: "Com carinho, Bella"
  assinatura: "Com carinho, seu amigo secreto",

  // Produtos do kit. Cada sala (1 a 3) devolve um.
  kit: [
    { id: "batom",   nome: "Batom Líquido",   img: "assets/kit/batom.webp" },
    { id: "esponja", nome: "Esponja Boca Rosa", img: "assets/kit/esponja.webp" },
    { id: "mascara", nome: "Máscara de Cílios", img: "assets/kit/mascara.webp" }
  ],

  pessoas: {
    // Se a imagem não existir, o jogo desenha um rosto provisório.
    pedro: "assets/pessoas/pedro.webp",
    tadeu: "assets/pessoas/tadeu.webp",
    tadeuAudio: "assets/audio/tadeu.mp3",   // opcional
    mike: "assets/pessoas/mike.webp",
    rafaDora: "assets/pessoas/rafa-dora.webp"
  },

  // ---------- SALA 1: Guitar Hero de Pandeiro ----------
  pandeiro: {
    youtubeId: "V1w9PAHH5_0",
    inicio: 0,          // segundo do vídeo onde o jogo começa (ex.: o refrão)
    duracao: 40,        // quantos segundos de música
    bpm: 96,            // usado para gerar as notas se "notas" estiver vazio
    primeiraNota: 2.5,  // segundos até a primeira nota cair
    // Use ?gravar=1 na URL pra gravar as notas tocando junto com a música
    // e cole o resultado aqui. Formato: [[tempo, pista], ...] pista 0..3 = ← ↓ ↑ →
    notas: [],
    acertoMinimo: 0.55  // % de notas pra vencer
  },

  // ---------- SALA 2: Onde está o Tadeu ----------
  tadeu: {
    rodadas: [
      { trocas: 6,  velocidade: 520 },
      { trocas: 10, velocidade: 360 }
    ],
    falasPedro: ["Oii! Eu sou só o Pedro 🙂", "Não sou eu não, viu?", "Pedro aqui, voz normal!"],
    falasTadeu: ["E AÍ, PARCEIRO! Tadeu na área!", "Fala tu, mano! Bora um churras?", "Coé, fera! Achou o pai!"]
  },

  // ---------- SALA 3: Malditinha ----------
  malditinha: {
    objetos: [
      { emoji: "👛", nome: "carteira" },
      { emoji: "☕", nome: "caneca" },
      { emoji: "🎒", nome: "mochila" },
      { emoji: "🗑️", nome: "lixeira" },
      { emoji: "🪴", nome: "planta" },
      { emoji: "⌨️", nome: "teclado" },
      { emoji: "📦", nome: "caixa" },
      { emoji: "👟", nome: "tênis" }
    ],
    nadaAqui: [
      "Só um boleto vencido.",
      "Um ticket VR com R$ 2,37.",
      "Migalha de pão de queijo.",
      "Nada... por enquanto.",
      "Um crachá esquecido.",
      "Um post-it escrito 'reunião 14h'.",
      "Hmm... parece seguro."
    ]
  },

  // ---------- SALA 4: Onde está o gnomo ----------
  gnomo: {
    acertosParaVencer: 5
  },

  // Portas. "certa" é o índice (0, 1 ou 2) da porta correta.
  portas: [
    { simbolos: ["🎤", "PANDEIRO", "🎸"], certa: 1,
      pista: "A porta certa é a do instrumento que você acabou de tocar." },
    { simbolos: ["🥤", "🕶️", "🧢"], certa: 2,
      pista: "O Tadeu nunca sai de casa sem o boné." },
    { simbolos: ["🕷️", "🐭", "BARATA"], certa: 2,
      pista: "Siga a Malditinha. Ela sempre sabe o caminho." }
  ],

  portaErrada: [
    "ERROU! O gnomo deixou só um bilhete: 'hihihi'.",
    "Parede de tijolo. O gnomo mandou um beijo.",
    "Nada aqui além de um cheiro de pão de queijo.",
    "Porta errada! Volta e tenta de novo."
  ]
};
