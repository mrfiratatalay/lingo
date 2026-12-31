// Yırtılma sesi çekişin hızına uyar; kâğıt sesleri uygulamanın kendi dosyalarıdır.
const Ses = {
  acik: true, ctx: null,
  cal(ad, v = .8) { if (!this.acik) return; const a = new Audio(`../kaynak/ses/${ad}.wav`); a.volume = v; a.play().catch(() => {}); },
  /** `yol`: son andan beri yırtılan nokta. Her birkaç noktada plastik bir kez çıtlar. */
  yirt(yol) {
    if (!this.acik || yol <= 0) return;
    const c = this.ctx ||= new AudioContext(), n = Math.min(7, 1 + yol / 3 | 0);
    if (c.state === 'suspended') c.resume();
    for (let i = 0; i < n; i++) {
      const t = c.currentTime + Math.random() * .03, d = .008 + Math.random() * .022, b = c.createBuffer(1, c.sampleRate * d | 0, c.sampleRate), v = b.getChannelData(0);
      for (let k = 0; k < v.length; k++) v[k] = (Math.random() * 2 - 1) * (1 - k / v.length) ** 2;
      const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
      s.buffer = b; f.type = 'bandpass'; f.frequency.value = 2600 + Math.random() * 4200; f.Q.value = .8; g.gain.value = .1 + Math.random() * .16;
      s.connect(f).connect(g).connect(c.destination); s.start(t);
    }
  },
};
