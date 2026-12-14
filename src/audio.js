// Web Audio 合成音效总线（必须由 pointerup / touchend / click 解锁）
export class SoundBus {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.unlocked = false;
  }

  setMuted(muted) {
    this.muted = Boolean(muted);
  }

  unlock() {
    if (this.unlocked && this.ctx && this.ctx.state === "running") return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!this.ctx) this.ctx = new AudioCtx();
      if (this.ctx.state === "suspended") this.ctx.resume().catch(() => {});
      const buf = this.ctx.createBuffer(1, 1, 22050);
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      src.connect(this.ctx.destination);
      src.start(0);
      this.unlocked = true;
    } catch (_) {}
  }

  _tone(freq, duration, type = "sine", gainVal = 0.12, slideTo = null) {
    if (this.muted || !this.ctx || this.ctx.state !== "running") return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(40, slideTo), now + duration);
    gain.gain.setValueAtTime(gainVal, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playSummon() {
    this._tone(440, 0.08, "triangle", 0.12, 660);
    setTimeout(() => this._tone(660, 0.09, "triangle", 0.1, 880), 45);
  }

  playPlace() {
    this._tone(210, 0.09, "triangle", 0.14, 120);
  }

  playMerge() {
    this._tone(523, 0.09, "sine", 0.14, 659);
    setTimeout(() => this._tone(659, 0.1, "sine", 0.14, 784), 60);
    setTimeout(() => this._tone(784, 0.15, "triangle", 0.15, 1046), 120);
  }

  playShoot(towerId) {
    const jitter = 0.92 + Math.random() * 0.16;
    if (towerId === "tower_arrow") this._tone(740 * jitter, 0.05, "triangle", 0.055, 480 * jitter);
    else if (towerId === "tower_cannon") this._tone(160 * jitter, 0.13, "sawtooth", 0.1, 55);
    else this._tone(920 * jitter, 0.08, "sine", 0.065, 1240 * jitter);
  }

  playUltimate() {
    this._tone(620, 0.12, "triangle", 0.14, 980);
    setTimeout(() => this._tone(880, 0.18, "sine", 0.13, 1320), 70);
  }

  playCoin() {
    this._tone(988, 0.065, "sine", 0.075, 1318);
  }

  playPerk() {
    this._tone(587, 0.09, "triangle", 0.12, 880);
  }

  playLevelUp() {
    this._tone(523, 0.08, "triangle", 0.13, 659);
    setTimeout(() => this._tone(659, 0.09, "triangle", 0.13, 784), 65);
    setTimeout(() => this._tone(784, 0.16, "triangle", 0.14, 1046), 130);
  }

  playWaveHorn() {
    this._tone(294, 0.16, "triangle", 0.12, 392);
    setTimeout(() => this._tone(392, 0.22, "triangle", 0.12, 440), 120);
  }

  playBossAlarm() {
    this._tone(440, 0.14, "sawtooth", 0.12, 220);
    setTimeout(() => this._tone(440, 0.16, "sawtooth", 0.13, 180), 170);
    setTimeout(() => this._tone(520, 0.24, "sawtooth", 0.14, 150), 360);
  }

  playAlert() {
    this._tone(320, 0.12, "square", 0.09, 240);
  }

  playVictory() {
    [523, 659, 784, 1046].forEach((f, idx) => {
      setTimeout(() => this._tone(f, 0.18, "triangle", 0.13), idx * 90);
    });
  }

  playDefeat() {
    [360, 290, 220].forEach((f, idx) => {
      setTimeout(() => this._tone(f, 0.2, "sawtooth", 0.1), idx * 120);
    });
  }
}
