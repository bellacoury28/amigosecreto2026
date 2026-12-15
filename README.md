# Cadê meu kit? — Escape Room da Rafa

Jogo de navegador (sem instalação) para a TV via HDMI. 4 salas, 3 portas cada, gnomo ladrão de kit Boca Rosa.

## Como abrir
O jogo precisa ser aberto por um endereço `http(s)://` (não por duplo clique no arquivo), senão a música do YouTube não toca.
- Hospedado: GitHub Pages, Netlify etc.
- Local: `python3 -m http.server` na pasta e abrir `http://localhost:8000`

`F` = tela cheia.

## Atalhos de ensaio / emergência
- `?sala=2` (1 a 4) começa direto numa sala. `?sala=fim` vai para o final.
- `Shift + P` vence o desafio atual na hora (se algo travar na festa).
- `?gravar=1` na sala 1: toque junto com a música e o jogo gera as notas para colar em `js/config.js`.

## Onde editar
Tudo de texto, imagens, música e respostas das portas fica em `js/config.js`.
- Áudio opcional do Tadeu: `assets/audio/tadeu.mp3`
