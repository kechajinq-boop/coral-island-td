// 开源 CC0 实采音效与三级动态混音音频总线（Web Audio API + 优先级闪避 + 变体轮播 + 并发防糊门控）
const AUDIO_VER = "1.5.0";

const SFX_MANIFEST = {
  // UI 与基础操作（中/低并发优先级）
  slot_tick: { file: "assets/audio/slot_tick.mp3", vol: 0.28, gapMs: 45, jitter: 0.08, tier: "mid" },
  summon_pull: { file: "assets/audio/summon_pull.mp3", vol: 0.62, gapMs: 120, jitter: 0.04, tier: "mid" },
  unit_place: { file: "assets/audio/unit_place.mp3", vol: 0.72, gapMs: 70, jitter: 0.06, tier: "mid" },
  unit_merge: { file: "assets/audio/unit_merge.mp3", vol: 0.82, gapMs: 120, jitter: 0.03, tier: "high" },
  coin_gain: { file: "assets/audio/coin_gain.mp3", vol: 0.36, gapMs: 130, jitter: 0.07, tier: "low" },
  perk_pick: { file: "assets/audio/perk_pick.mp3", vol: 0.72, gapMs: 120, jitter: 0.02, tier: "high" },
  level_up: { file: "assets/audio/level_up.mp3", vol: 0.76, gapMs: 160, jitter: 0.02, tier: "high" },

  // 第 2 步：局外大厅仪式感音效
  chest_open: { file: "assets/audio/chest_open.mp3", vol: 0.86, gapMs: 220, jitter: 0.02, tier: "high" },
  gear_forge: { file: "assets/audio/gear_forge.mp3", vol: 0.78, gapMs: 140, jitter: 0.03, tier: "high" },
  totem_merge: { file: "assets/audio/totem_merge.mp3", vol: 0.74, gapMs: 140, jitter: 0.03, tier: "high" },
  gacha_fanfare: { file: "assets/audio/gacha_fanfare.mp3", vol: 0.86, gapMs: 320, jitter: 0.01, tier: "high" },

  // 高频普攻（low 优先级 + 多变体轮播 + 并发声部上限防糊）
  shoot_arrow: { file: "assets/audio/shoot_arrow.mp3", vol: 0.34, gapMs: 95, jitter: 0.09, tier: "low" },
  shoot_arrow_2: { file: "assets/audio/shoot_arrow_2.mp3", vol: 0.36, gapMs: 95, jitter: 0.09, tier: "low" },
  shoot_blade: { file: "assets/audio/shoot_blade.mp3", vol: 0.34, gapMs: 100, jitter: 0.09, tier: "low" },
  shoot_blade_2: { file: "assets/audio/shoot_blade_2.mp3", vol: 0.24, gapMs: 100, jitter: 0.09, tier: "low" },
  shoot_shield: { file: "assets/audio/shoot_shield.mp3", vol: 0.42, gapMs: 130, jitter: 0.06, tier: "low" },
  shoot_cannon: { file: "assets/audio/shoot_cannon.mp3", vol: 0.22, gapMs: 150, jitter: 0.06, tier: "low" },
  shoot_frost: { file: "assets/audio/shoot_frost.mp3", vol: 0.16, gapMs: 130, jitter: 0.07, tier: "low" },
  shoot_lightning_1: { file: "assets/audio/shoot_lightning_1.mp3", vol: 0.24, gapMs: 125, jitter: 0.08, tier: "low" },
  shoot_lightning_2: { file: "assets/audio/shoot_lightning_2.mp3", vol: 0.46, gapMs: 125, jitter: 0.08, tier: "low" },
  shoot_poison: { file: "assets/audio/shoot_poison.mp3", vol: 0.36, gapMs: 130, jitter: 0.08, tier: "low" },

  // 第 1 步核心战斗：重炮 3 变体 / 冰冻与蒸汽 / 双城墙 / 英雄独立大招 / 精英
  cannon_hit_1: { file: "assets/audio/cannon_hit_1.mp3", vol: 0.86, gapMs: 95, jitter: 0.05, tier: "mid" },
  cannon_hit_2: { file: "assets/audio/cannon_hit_2.mp3", vol: 0.86, gapMs: 95, jitter: 0.05, tier: "mid" },
  cannon_hit_3: { file: "assets/audio/cannon_hit_3.mp3", vol: 0.86, gapMs: 95, jitter: 0.05, tier: "mid" },
  freeze_crack: { file: "assets/audio/freeze_crack.mp3", vol: 0.9, gapMs: 160, jitter: 0.04, tier: "mid" },
  melt_steam: { file: "assets/audio/melt_steam.mp3", vol: 0.64, gapMs: 140, jitter: 0.06, tier: "mid" },
  frost_shatter: { file: "assets/audio/frost_shatter.mp3", vol: 0.72, gapMs: 240, jitter: 0.05, tier: "mid" },
  wall_frost_link: { file: "assets/audio/wall_frost_link.mp3", vol: 0.84, gapMs: 260, jitter: 0.02, tier: "high" },
  wall_ice_volley: { file: "assets/audio/wall_ice_volley.mp3", vol: 0.36, gapMs: 420, jitter: 0.06, tier: "mid" },
  reef_shockwave: { file: "assets/audio/reef_shockwave.mp3", vol: 0.84, gapMs: 260, jitter: 0.04, tier: "high" },
  wall_shield_block: { file: "assets/audio/wall_shield_block.mp3", vol: 0.74, gapMs: 220, jitter: 0.04, tier: "mid" },
  elite_spawn: { file: "assets/audio/elite_spawn.mp3", vol: 0.76, gapMs: 600, jitter: 0.03, tier: "mid" },

  ult_arrow: { file: "assets/audio/ult_arrow.mp3", vol: 0.72, gapMs: 200, jitter: 0.04, tier: "high" },
  ult_blade: { file: "assets/audio/ult_blade.mp3", vol: 0.68, gapMs: 220, jitter: 0.04, tier: "high" },
  ult_lightning: { file: "assets/audio/ult_lightning.mp3", vol: 0.88, gapMs: 260, jitter: 0.03, tier: "high" },
  ult_poison_break: { file: "assets/audio/ult_poison_break.mp3", vol: 0.76, gapMs: 220, jitter: 0.03, tier: "high" },
  ult_cast: { file: "assets/audio/ult_cast.mp3", vol: 0.66, gapMs: 180, jitter: 0.05, tier: "high" },

  wave_horn: { file: "assets/audio/wave_horn.mp3", vol: 0.68, gapMs: 400, jitter: 0, tier: "mid" },
  boss_alarm: { file: "assets/audio/boss_alarm.mp3", vol: 0.78, gapMs: 600, jitter: 0, tier: "high" },
  wall_alert: { file: "assets/audio/wall_alert.mp3", vol: 0.65, gapMs: 260, jitter: 0.04, tier: "mid" },
  victory: { file: "assets/audio/victory.mp3", vol: 0.82, gapMs: 600, jitter: 0, tier: "high" },
  defeat: { file: "assets/audio/defeat.mp3", vol: 0.78, gapMs: 600, jitter: 0, tier: "high" },

  // 第 1 关蟹王与第 3 步第 2~8 关首领主题音效（按关按需加载）
  boss_splash: { file: "assets/audio/boss_splash.mp3", vol: 0.92, gapMs: 500, jitter: 0.02, tier: "high", lazy: true },
  boss_charge_scrape: { file: "assets/audio/boss_charge_scrape.mp3", vol: 0.72, gapMs: 100, jitter: 0, tier: "high", lazy: true },
  boss_interrupt_clunk: { file: "assets/audio/boss_interrupt_clunk.mp3", vol: 0.9, gapMs: 240, jitter: 0.03, tier: "high", lazy: true },
  boss_tidal_spawn: { file: "assets/audio/boss_tidal_spawn.mp3", vol: 0.82, gapMs: 500, jitter: 0.02, tier: "high", lazy: true },
  boss_tidal_charge: { file: "assets/audio/boss_tidal_charge.mp3", vol: 0.46, gapMs: 120, jitter: 0, tier: "high", lazy: true },
  boss_volcano_spawn: { file: "assets/audio/boss_volcano_spawn.mp3", vol: 0.88, gapMs: 500, jitter: 0.02, tier: "high", lazy: true },
  boss_volcano_charge: { file: "assets/audio/boss_volcano_charge.mp3", vol: 0.78, gapMs: 120, jitter: 0, tier: "high", lazy: true },
  boss_abyss_spawn: { file: "assets/audio/boss_abyss_spawn.mp3", vol: 0.82, gapMs: 500, jitter: 0.02, tier: "high", lazy: true },
  boss_abyss_charge: { file: "assets/audio/boss_abyss_charge.mp3", vol: 0.36, gapMs: 120, jitter: 0, tier: "high", lazy: true },
  boss_leviathan_spawn: { file: "assets/audio/boss_leviathan_spawn.mp3", vol: 0.86, gapMs: 500, jitter: 0.02, tier: "high", lazy: true },
  boss_leviathan_charge: { file: "assets/audio/boss_leviathan_charge.mp3", vol: 0.82, gapMs: 120, jitter: 0, tier: "high", lazy: true },
  boss_frost_spawn: { file: "assets/audio/boss_frost_spawn.mp3", vol: 0.68, gapMs: 500, jitter: 0.02, tier: "high", lazy: true },
  boss_frost_charge: { file: "assets/audio/boss_frost_charge.mp3", vol: 0.88, gapMs: 120, jitter: 0, tier: "high", lazy: true },
  boss_clockwork_spawn: { file: "assets/audio/boss_clockwork_spawn.mp3", vol: 0.76, gapMs: 500, jitter: 0.02, tier: "high", lazy: true },
  boss_clockwork_charge: { file: "assets/audio/boss_clockwork_charge.mp3", vol: 0.56, gapMs: 120, jitter: 0, tier: "high", lazy: true },
  boss_clockwork_interrupt: { file: "assets/audio/boss_clockwork_interrupt.mp3", vol: 0.84, gapMs: 240, jitter: 0.03, tier: "high", lazy: true },
  boss_astral_spawn: { file: "assets/audio/boss_astral_spawn.mp3", vol: 0.82, gapMs: 500, jitter: 0.02, tier: "high", lazy: true },
  boss_astral_charge: { file: "assets/audio/boss_astral_charge.mp3", vol: 0.38, gapMs: 120, jitter: 0, tier: "high", lazy: true },
};

const BGM_MANIFEST = {
  lobby: "assets/audio/bgm_lobby.mp3",
  battle: "assets/audio/bgm_battle.mp3",
};

const AMBIENCE_FILE = "assets/audio/amb_ocean.mp3";

const BOSS_AUDIO_PROFILES = {
  enemy_boss: { spawn: "boss_splash", charge: "boss_charge_scrape", interrupt: "boss_interrupt_clunk" },
  enemy_boss_tidal: { spawn: "boss_tidal_spawn", charge: "boss_tidal_charge", interrupt: "boss_interrupt_clunk" },
  enemy_boss_volcano: { spawn: "boss_volcano_spawn", charge: "boss_volcano_charge", interrupt: "boss_interrupt_clunk" },
  enemy_boss_abyss: { spawn: "boss_abyss_spawn", charge: "boss_abyss_charge", interrupt: "boss_interrupt_clunk" },
  enemy_boss_leviathan: { spawn: "boss_leviathan_spawn", charge: "boss_leviathan_charge", interrupt: "boss_interrupt_clunk" },
  enemy_boss_frost: { spawn: "boss_frost_spawn", charge: "boss_frost_charge", interrupt: "freeze_crack" },
  enemy_boss_clockwork: { spawn: "boss_clockwork_spawn", charge: "boss_clockwork_charge", interrupt: "boss_clockwork_interrupt" },
  enemy_boss_astral: { spawn: "boss_astral_spawn", charge: "boss_astral_charge", interrupt: "boss_interrupt_clunk" },
};

export class SoundBus {
  constructor() {
    this.ctx = null;
    this.sfxHighGain = null;
    this.sfxMidGain = null;
    this.sfxLowGain = null;
    this.bgmGain = null;
    this.ambGain = null;
    this.muted = false;
    this.unlocked = false;
    this.buffers = new Map();
    this.loading = new Map();
    this.lastPlayedAt = new Map();
    this.lastVariantByGroup = new Map();
    this.activeLowVoices = 0;
    this.desiredBgm = null;
    this.currentBgmKey = null;
    this.bgmSource = null;
    this.ambSource = null;
    this.ambTargetVol = 0.08;
    this.bossChargeActive = false;
    this.bossChargeSource = null;
    this.bossChargeGain = null;
    this.activeBossEnemyId = null;
    this.highDuckUntil = 0;
    this._preloadStarted = false;
    this._visibilityBound = false;
  }

  _bindVisibility() {
    if (this._visibilityBound || typeof document === "undefined") return;
    this._visibilityBound = true;
    document.addEventListener("visibilitychange", () => {
      this._syncBusVolumes();
    });
  }

  _syncBusVolumes() {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const silent = this.muted || (typeof document !== "undefined" && document.hidden);
    if (this.sfxHighGain) this.sfxHighGain.gain.setValueAtTime(silent ? 0 : 0.88, now);
    if (this.sfxMidGain) this.sfxMidGain.gain.setValueAtTime(silent ? 0 : 0.84, now);
    if (this.sfxLowGain) this.sfxLowGain.gain.setValueAtTime(silent ? 0 : 0.80, now);
    if (this.bgmGain) this.bgmGain.gain.setValueAtTime(silent ? 0 : 0.36, now);
    if (this.ambGain) this.ambGain.gain.setValueAtTime(silent ? 0 : this.ambTargetVol, now);
  }

  setMuted(muted) {
    this.muted = Boolean(muted);
    this._syncBusVolumes();
    if (!this.muted && this.desiredBgm && !this.bgmSource) {
      this._startBgmLoop(this.desiredBgm);
    }
    if (!this.muted && !this.ambSource) {
      this._startAmbLoop();
    }
  }

  unlock() {
    this._bindVisibility();
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!this.ctx) {
        this.ctx = new AudioCtx();
        this.sfxHighGain = this.ctx.createGain();
        this.sfxMidGain = this.ctx.createGain();
        this.sfxLowGain = this.ctx.createGain();
        this.bgmGain = this.ctx.createGain();
        this.ambGain = this.ctx.createGain();
        this.sfxHighGain.connect(this.ctx.destination);
        this.sfxMidGain.connect(this.ctx.destination);
        this.sfxLowGain.connect(this.ctx.destination);
        this.bgmGain.connect(this.ctx.destination);
        this.ambGain.connect(this.ctx.destination);
        this._syncBusVolumes();
      }
      if (this.ctx.state === "suspended") {
        this.ctx.resume().then(() => {
          if (this.desiredBgm && !this.bgmSource) this._startBgmLoop(this.desiredBgm);
          if (!this.ambSource) this._startAmbLoop();
        }).catch(() => {});
      }
      if (!this.unlocked) {
        const buf = this.ctx.createBuffer(1, 1, 22050);
        const src = this.ctx.createBufferSource();
        src.buffer = buf;
        src.connect(this.ctx.destination);
        src.start(0);
        this.unlocked = true;
      }
      this._preloadAll();
      if (this.desiredBgm && !this.bgmSource) this._startBgmLoop(this.desiredBgm);
      if (!this.ambSource) this._startAmbLoop();
    } catch (_) {}
  }

  _preloadAll() {
    if (this._preloadStarted) return;
    this._preloadStarted = true;
    for (const [k, cfg] of Object.entries(SFX_MANIFEST)) {
      if (!cfg.lazy) this._loadBuffer(`sfx:${k}`, cfg.file);
    }
    for (const [k, file] of Object.entries(BGM_MANIFEST)) {
      this._loadBuffer(`bgm:${k}`, file);
    }
    this._loadBuffer("amb:ocean", AMBIENCE_FILE);
  }

  preloadBossAudio(enemyId) {
    const prof = BOSS_AUDIO_PROFILES[enemyId];
    if (!prof || !this.ctx) return;
    for (const k of [prof.spawn, prof.charge, prof.interrupt]) {
      const cfg = SFX_MANIFEST[k];
      if (cfg) this._loadBuffer(`sfx:${k}`, cfg.file);
    }
  }

  async _loadBuffer(cacheKey, url) {
    if (this.buffers.has(cacheKey)) return this.buffers.get(cacheKey);
    if (this.loading.has(cacheKey)) return this.loading.get(cacheKey);
    if (!this.ctx) return null;
    const p = (async () => {
      try {
        const fetchUrl = url.includes("?") ? url : `${url}?v=${AUDIO_VER}`;
        const resp = await fetch(fetchUrl);
        if (!resp.ok) return null;
        const arr = await resp.arrayBuffer();
        const decoded = await this.ctx.decodeAudioData(arr);
        this.buffers.set(cacheKey, decoded);
        return decoded;
      } catch (_) {
        return null;
      } finally {
        this.loading.delete(cacheKey);
      }
    })();
    this.loading.set(cacheKey, p);
    return p;
  }

  _triggerHighDuck(durSec = 0.28) {
    if (!this.ctx || this.muted) return;
    const nowMs = performance.now();
    this.highDuckUntil = Math.max(this.highDuckUntil, nowMs + durSec * 1000);
    const now = this.ctx.currentTime;
    try {
      if (this.sfxLowGain) {
        this.sfxLowGain.gain.cancelScheduledValues(now);
        this.sfxLowGain.gain.setTargetAtTime(0.46, now, 0.02);
        this.sfxLowGain.gain.setTargetAtTime(0.80, now + durSec, 0.08);
      }
      if (this.bgmGain) {
        this.bgmGain.gain.cancelScheduledValues(now);
        this.bgmGain.gain.setTargetAtTime(0.26, now, 0.03);
        this.bgmGain.gain.setTargetAtTime(0.36, now + durSec, 0.12);
      }
    } catch (_) {}
  }

  _playSfx(key, rateOverride = null, delaySec = 0, cooldownKey = null) {
    if (this.muted || !this.ctx || this.ctx.state !== "running") return false;
    const spec = SFX_MANIFEST[key];
    if (!spec) return false;
    const cdKey = cooldownKey || key;
    const nowMs = performance.now();
    const last = this.lastPlayedAt.get(cdKey) || 0;
    if (nowMs - last < spec.gapMs) return true;

    const tier = spec.tier || "mid";
    if (tier === "low") {
      // 高优声效或大招爆发窗口限制并发低优散射声，保证手机外放不糊
      const cap = nowMs < this.highDuckUntil ? 2 : 4;
      if (this.activeLowVoices >= cap) return true;
    }

    const buf = this.buffers.get(`sfx:${key}`);
    if (!buf) {
      this._loadBuffer(`sfx:${key}`, spec.file);
      return false;
    }
    this.lastPlayedAt.set(cdKey, nowMs);

    const src = this.ctx.createBufferSource();
    const g = this.ctx.createGain();
    src.buffer = buf;
    const jit = spec.jitter ? 1 + (Math.random() * 2 - 1) * spec.jitter : 1;
    src.playbackRate.value = (rateOverride || 1) * jit;
    g.gain.value = spec.vol;

    const bus =
      tier === "high" ? this.sfxHighGain : tier === "low" ? this.sfxLowGain : this.sfxMidGain;
    src.connect(g);
    g.connect(bus || this.ctx.destination);

    if (tier === "low") {
      this.activeLowVoices += 1;
      src.onended = () => {
        this.activeLowVoices = Math.max(0, this.activeLowVoices - 1);
      };
    } else if (tier === "high") {
      this._triggerHighDuck(0.28);
    }

    src.start(delaySec > 0 ? this.ctx.currentTime + delaySec : 0);
    return true;
  }

  _playVariantGroup(keys, groupKey, rateOverride = null) {
    if (!Array.isArray(keys) || keys.length === 0) return false;
    const prevIdx = this.lastVariantByGroup.get(groupKey) ?? -1;
    let idx = Math.floor(Math.random() * keys.length);
    if (keys.length > 1 && idx === prevIdx) {
      idx = (idx + 1 + Math.floor(Math.random() * (keys.length - 1))) % keys.length;
    }
    this.lastVariantByGroup.set(groupKey, idx);
    return this._playSfx(keys[idx], rateOverride, 0, `${groupKey}_group`);
  }

  async _startAmbLoop() {
    if (!this.ctx || this.ambSource) return;
    const buf = await this._loadBuffer("amb:ocean", AMBIENCE_FILE);
    if (!buf || this.ambSource || !this.ctx || this.ctx.state !== "running") return;
    try {
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      src.loop = true;
      src.connect(this.ambGain);
      src.start(0);
      this.ambSource = src;
    } catch (_) {}
  }

  setAmbienceLevel(inCombatActive) {
    this.ambTargetVol = inCombatActive ? 0.032 : 0.085;
    if (!this.ctx || !this.ambGain || this.muted || (typeof document !== "undefined" && document.hidden)) return;
    try {
      this.ambGain.gain.setTargetAtTime(this.ambTargetVol, this.ctx.currentTime, 0.35);
    } catch (_) {}
  }

  async _startBgmLoop(mode) {
    if (!mode || !BGM_MANIFEST[mode] || !this.ctx) return;
    if (this.currentBgmKey === mode && this.bgmSource) return;
    this.stopBgm();
    this.currentBgmKey = mode;
    const buf = await this._loadBuffer(`bgm:${mode}`, BGM_MANIFEST[mode]);
    if (!buf || this.desiredBgm !== mode || !this.ctx) return;
    try {
      if (this.ctx.state === "suspended") await this.ctx.resume().catch(() => {});
      if (this.ctx.state !== "running") return;
      this.stopBgm();
      this.currentBgmKey = mode;
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      src.loop = true;
      src.connect(this.bgmGain);
      src.start(0);
      this.bgmSource = src;
    } catch (_) {}
  }

  playBgm(mode) {
    this.desiredBgm = mode || null;
    this.setAmbienceLevel(mode === "battle");
    if (!mode) {
      this.stopBgm();
      return;
    }
    if (!this.ctx) return;
    this._startBgmLoop(mode);
  }

  stopBgm() {
    this.stopBossChargeScrape();
    if (this.bgmSource) {
      try {
        this.bgmSource.stop(0);
        this.bgmSource.disconnect();
      } catch (_) {}
      this.bgmSource = null;
    }
    this.currentBgmKey = null;
  }

  _tone(freq, duration, type = "sine", gainVal = 0.08, slideTo = null) {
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
    gain.connect(this.sfxMidGain || this.ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playSlotTick() {
    if (!this._playSfx("slot_tick")) this._tone(780, 0.025, "triangle", 0.04, 620);
  }

  playSummon() {
    if (!this._playSfx("summon_pull")) this._tone(440, 0.08, "triangle", 0.1, 660);
  }

  playPlace() {
    if (!this._playSfx("unit_place")) this._tone(210, 0.08, "triangle", 0.1, 130);
  }

  playMerge() {
    if (!this._playSfx("unit_merge")) this._tone(587, 0.12, "triangle", 0.11, 880);
  }

  playChestOpen() {
    this._playSfx("chest_open");
  }

  playGearForge() {
    this._playSfx("gear_forge");
  }

  playTotemMerge() {
    this._playSfx("totem_merge");
  }

  playGachaReveal(isHighlight = false) {
    this._playSfx(isHighlight ? "gacha_fanfare" : "totem_merge");
  }

  playShoot(towerId) {
    if (towerId === "tower_arrow") {
      this._playVariantGroup(["shoot_arrow", "shoot_arrow_2"], "arrow_shoot");
      return;
    }
    if (towerId === "tower_blade") {
      this._playVariantGroup(["shoot_blade", "shoot_blade_2"], "blade_shoot");
      return;
    }
    if (towerId === "tower_lightning") {
      this._playVariantGroup(["shoot_lightning_1", "shoot_lightning_2"], "lightning_shoot");
      return;
    }
    if (towerId === "tower_shield") {
      this._playSfx("shoot_shield");
      return;
    }
    if (towerId === "tower_cannon" || towerId === "tower_frost" || towerId === "wall_ice") {
      this._playSfx(towerId === "tower_cannon" ? "shoot_cannon" : "shoot_frost");
      return;
    }
    if (towerId === "tower_poison") {
      this._playSfx("shoot_poison");
      return;
    }
    this._playVariantGroup(["shoot_arrow", "shoot_arrow_2"], "arrow_shoot");
  }

  playCannonHit() {
    this._playVariantGroup(["cannon_hit_1", "cannon_hit_2", "cannon_hit_3"], "cannon_hit");
  }

  playFreezeCrack() {
    this._playSfx("freeze_crack");
  }

  playMeltSteam(delaySec = 0.065) {
    this._playSfx("melt_steam", null, delaySec, "melt_steam_group");
  }

  playFrostShatter() {
    this._playSfx("frost_shatter");
  }

  playWallFrostLink() {
    this._playSfx("wall_frost_link");
  }

  playWallIceVolley() {
    this._playSfx("wall_ice_volley");
  }

  playReefShockwave() {
    this._playSfx("reef_shockwave");
  }

  playWallShieldBlock() {
    this._playSfx("wall_shield_block");
  }

  playEliteSpawn() {
    this._playSfx("elite_spawn");
  }

  playHeroUlt(towerId) {
    if (towerId === "tower_arrow") {
      this._playSfx("ult_arrow");
    } else if (towerId === "tower_blade") {
      this._playSfx("ult_blade");
    } else if (towerId === "tower_lightning") {
      this._playSfx("ult_lightning");
    } else {
      this._playSfx("ult_cast");
    }
  }

  playPoisonUltBreak() {
    this._playSfx("ult_poison_break");
  }

  playBossSpawn(enemyId = "enemy_boss") {
    const prof = BOSS_AUDIO_PROFILES[enemyId];
    if (prof?.spawn) {
      this._playSfx(prof.spawn);
    } else {
      this.playBossAlarm();
    }
  }

  playBossSplash() {
    this.playBossSpawn("enemy_boss");
  }

  async startBossChargeScrape(enemyId = "enemy_boss") {
    const prof = BOSS_AUDIO_PROFILES[enemyId] || BOSS_AUDIO_PROFILES.enemy_boss;
    const chargeKey = prof.charge || "boss_charge_scrape";
    const spec = SFX_MANIFEST[chargeKey];
    if (!spec) return;
    this.activeBossEnemyId = enemyId;
    this.bossChargeActive = true;
    if (!this.ctx || this.bossChargeSource) return;
    const buf = await this._loadBuffer(`sfx:${chargeKey}`, spec.file);
    if (!buf || !this.bossChargeActive || !this.ctx || this.ctx.state !== "running") return;
    this.stopBossChargeScrape(true);
    this.bossChargeActive = true;
    this.activeBossEnemyId = enemyId;
    try {
      const now = this.ctx.currentTime;
      const src = this.ctx.createBufferSource();
      const g = this.ctx.createGain();
      src.buffer = buf;
      src.loop = true;
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(spec.vol, now + 0.035);
      src.connect(g);
      g.connect(this.sfxHighGain);
      src.start(now);
      this.bossChargeSource = src;
      this.bossChargeGain = g;
      this._triggerHighDuck(0.35);
    } catch (_) {}
  }

  stopBossChargeScrape(immediate = false) {
    this.bossChargeActive = false;
    const src = this.bossChargeSource;
    const g = this.bossChargeGain;
    this.bossChargeSource = null;
    this.bossChargeGain = null;
    if (!src) return;
    try {
      if (!immediate && this.ctx && g) {
        const now = this.ctx.currentTime;
        g.gain.cancelScheduledValues(now);
        g.gain.setValueAtTime(Math.max(0.001, g.gain.value), now);
        g.gain.linearRampToValueAtTime(0.0001, now + 0.025);
        src.stop(now + 0.03);
      } else {
        src.stop(0);
        if (g) g.disconnect();
      }
    } catch (_) {}
  }

  playBossInterruptClunk(enemyId = null) {
    const prof = BOSS_AUDIO_PROFILES[enemyId || this.activeBossEnemyId || "enemy_boss"] || BOSS_AUDIO_PROFILES.enemy_boss;
    this._playSfx(prof.interrupt || "boss_interrupt_clunk");
  }

  playUltimate() {
    if (!this._playSfx("ult_cast")) this._tone(660, 0.16, "triangle", 0.11, 1046);
  }

  playCoin() {
    if (!this._playSfx("coin_gain")) this._tone(988, 0.06, "sine", 0.06, 1318);
  }

  playPerk() {
    if (!this._playSfx("perk_pick")) this._tone(587, 0.09, "triangle", 0.09, 880);
  }

  playLevelUp() {
    if (!this._playSfx("level_up")) this._tone(659, 0.14, "triangle", 0.1, 1046);
  }

  playWaveHorn() {
    if (!this._playSfx("wave_horn")) this._tone(294, 0.16, "triangle", 0.1, 392);
  }

  playBossAlarm() {
    if (!this._playSfx("boss_alarm")) this._tone(220, 0.22, "sawtooth", 0.1, 140);
  }

  playAlert() {
    if (!this._playSfx("wall_alert")) this._tone(280, 0.11, "square", 0.07, 210);
  }

  playVictory() {
    if (!this._playSfx("victory")) this._tone(784, 0.2, "triangle", 0.1, 1046);
  }

  playDefeat() {
    if (!this._playSfx("defeat")) this._tone(260, 0.2, "sawtooth", 0.08, 170);
  }
}
