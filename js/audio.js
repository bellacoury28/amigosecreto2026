/* Sons sintetizados (sem arquivos) */
window.SFX = (function () {
  let ctx = null, master = null, musicTimer = null;

  function ac() {
    if (!ctx) {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      master = ctx.createGain();
      master.gain.value = 0.5;
      master.connect(ctx.destination);
    }
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  }

  function tone(freq, dur, type = "square", vol = 0.2, when = 0, slideTo = null) {
    const c = ac(), t = c.currentTime + when;
    const o = c.createOscillator(), g = c.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(master);
    o.start(t); o.stop(t + dur + 0.02);
  }

  function noise(dur, vol = 0.3, filterType = "highpass", freq = 4000, when = 0) {
    const c = ac(), t = c.currentTime + when;
    const len = Math.floor(c.sampleRate * dur);
    const buf = c.createBuffer(1, len, c.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    const src = c.createBufferSource(); src.buffer = buf;
    const f = c.createBiquadFilter(); f.type = filterType; f.frequency.value = freq;
    const g = c.createGain();
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f); f.connect(g); g.connect(master);
    src.start(t);
  }

  return {
    unlock: ac,
    blip() { tone(880 + Math.random() * 120, 0.03, "square", 0.04); },
    click() { tone(660, 0.06, "square", 0.12); },
    select() { tone(523, 0.08, "square", 0.15); tone(784, 0.1, "square", 0.15, 0.07); },
    success() {
      [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.18, "square", 0.15, i * 0.09));
    },
    bigWin() {
      [523, 659, 784, 1046, 784, 1046, 1318].forEach((f, i) => tone(f, 0.22, "square", 0.15, i * 0.11));
      [262, 330, 392].forEach((f, i) => tone(f, 0.8, "triangle", 0.12, 0.66 + i * 0.01));
    },
    fail() { tone(220, 0.25, "sawtooth", 0.15); tone(160, 0.35, "sawtooth", 0.15, 0.2); },
    item() { [784, 988, 1175, 1568].forEach((f, i) => tone(f, 0.12, "triangle", 0.18, i * 0.06)); },
    door() { tone(110, 0.6, "sawtooth", 0.08, 0, 70); noise(0.5, 0.08, "lowpass", 600); },
    whoosh() { noise(0.5, 0.25, "bandpass", 900); },
    pandeiro(lane) {
      noise(0.12, 0.35, "highpass", 6000 + lane * 600);
      tone(180 - lane * 15, 0.12, "sine", 0.35, 0, 80);
    },
    metronomo(forte) { noise(0.05, forte ? 0.25 : 0.12, "highpass", 7000); },
    miss() { tone(140, 0.12, "square", 0.08); },
    giggle() {
      [1200, 1400, 1250, 1500, 1300, 1650].forEach((f, i) => tone(f, 0.06, "square", 0.08, i * 0.07));
    },
    hit() { tone(300, 0.15, "square", 0.2, 0, 900); noise(0.12, 0.2, "bandpass", 2000); },
    scare() {
      noise(1.2, 0.6, "bandpass", 2500);
      tone(900, 1.1, "sawtooth", 0.35, 0, 2400);
      tone(1300, 1.1, "sawtooth", 0.25, 0.05, 3200);
    },
    // corda dedilhada (Karplus-Strong) para o ukulele do gnomo
    pluck(freq, when = 0, vol = 0.35) {
      const c = ac(), t = c.currentTime + when;
      const dur = 1.1, len = Math.floor(c.sampleRate * dur);
      const buf = c.createBuffer(1, len, c.sampleRate), d = buf.getChannelData(0);
      const period = Math.floor(c.sampleRate / freq);
      for (let i = 0; i < period; i++) d[i] = Math.random() * 2 - 1;
      for (let i = period; i < len; i++) d[i] = 0.497 * (d[i - period] + d[i - period + 1]);
      const src = c.createBufferSource(); src.buffer = buf;
      const g = c.createGain(); g.gain.value = vol;
      src.connect(g); g.connect(master); src.start(t);
    },
    ukulele() {
      const acordes = [[392, 262, 330, 440], [392, 294, 349, 440], [392, 247, 294, 392], [440, 262, 330, 392]];
      const a = acordes[Math.floor(Math.random() * acordes.length)];
      a.forEach((f, i) => this.pluck(f, i * 0.025));
      a.forEach((f, i) => this.pluck(f, 0.22 + (3 - i) * 0.02, 0.25));
    },
    cup() { tone(400, 0.05, "triangle", 0.12); },
    // musiquinha da tela inicial
    startMusic() {
      this.stopMusic();
      const notes = [523, 659, 784, 659, 587, 698, 880, 698, 523, 659, 784, 1046, 988, 784, 659, 587];
      const bass = [131, 131, 147, 147, 165, 165, 147, 147];
      let i = 0;
      const step = () => {
        tone(notes[i % notes.length], 0.14, "square", 0.05);
        if (i % 2 === 0) tone(bass[(i / 2) % bass.length], 0.25, "triangle", 0.09);
        i++;
      };
      step();
      musicTimer = setInterval(step, 180);
    },
    stopMusic() { if (musicTimer) clearInterval(musicTimer); musicTimer = null; }
  };
})();
