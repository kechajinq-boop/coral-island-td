import { SoundBus } from "./audio.js";

const SAVE_KEY = "game_coral_island_td_save_v10";
const ASSET_VER = Date.now();

const sound = new SoundBus();

const DOM = {
  canvas: document.getElementById("game-canvas"),
  stageWrap: document.getElementById("stage-wrap"),
  livesVal: document.getElementById("lives-val"),
  wallShieldBadge: document.getElementById("wall-shield-badge"),
  goldVal: document.getElementById("gold-val"),
  stageTag: document.getElementById("stage-tag"),
  waveVal: document.getElementById("wave-val"),
  waveTotalVal: document.getElementById("wave-total-val"),
  stageTimerVal: document.getElementById("stage-timer-val"),
  btnSpeed: document.getElementById("btn-speed"),
  btnPause: document.getElementById("btn-pause"),
  btnMute: document.getElementById("btn-mute"),
  btnHelp: document.getElementById("btn-help"),
  pauseMiniBar: document.getElementById("pause-mini-bar"),
  btnResume: document.getElementById("btn-resume"),
  btnRestartPause: document.getElementById("btn-restart-pause"),
  btnLobbyPause: document.getElementById("btn-lobby-pause"),
  waveBanner: document.getElementById("wave-banner"),
  prepText: document.getElementById("prep-text"),
  btnEarlyWave: document.getElementById("btn-early-wave"),
  earlyBonusVal: document.getElementById("early-bonus-val"),
  waveSurgeBanner: document.getElementById("wave-surge-banner"),
  surgeAlertIcon: document.getElementById("surge-alert-icon"),
  surgeText: document.getElementById("surge-text"),
  bossHpWrap: document.getElementById("boss-hp-wrap"),
  bossTitleText: document.getElementById("boss-title-text"),
  bossCastChip: document.getElementById("boss-cast-chip"),
  bossHpNum: document.getElementById("boss-hp-num"),
  bossHpFill: document.getElementById("boss-hp-fill"),
  bossCastTrack: document.getElementById("boss-cast-track"),
  bossCastFill: document.getElementById("boss-cast-fill"),
  toastStack: document.getElementById("toast-stack"),
  spotPopover: document.getElementById("spot-popover"),
  lordPickModal: document.getElementById("lord-pick-modal"),
  lordPickStageBadge: document.getElementById("lord-pick-stage-badge"),
  btnRerollBuffs: document.getElementById("btn-reroll-buffs"),
  lordPickList: document.getElementById("lord-pick-list"),
  helpModal: document.getElementById("help-modal"),
  btnHelpClose: document.getElementById("btn-help-close"),
  victoryModal: document.getElementById("victory-modal"),
  victoryStars: document.getElementById("victory-stars"),
  victoryTitle: document.getElementById("victory-title"),
  victorySummary: document.getElementById("victory-summary"),
  victoryShellReward: document.getElementById("victory-shell-reward"),
  victoryAdviceBox: document.getElementById("victory-advice-box"),
  mvpBanner: document.getElementById("mvp-banner"),
  bestiaryGrid: document.getElementById("bestiary-grid"),
  btnVictoryNext: document.getElementById("btn-victory-next"),
  btnVictoryReplay: document.getElementById("btn-victory-replay"),
  btnVictoryLobby: document.getElementById("btn-victory-lobby"),
  defeatModal: document.getElementById("defeat-modal"),
  defeatSummary: document.getElementById("defeat-summary"),
  defeatShellReward: document.getElementById("defeat-shell-reward"),
  defeatAdviceBox: document.getElementById("defeat-advice-box"),
  btnDefeatReplay: document.getElementById("btn-defeat-replay"),
  btnDefeatLobby: document.getElementById("btn-defeat-lobby"),
  figuresOverlay: document.getElementById("figures-overlay"),
  figuresGrid: document.getElementById("figures-grid"),
  btnFiguresPlay: document.getElementById("btn-figures-play"),
  lordStrip: document.getElementById("lord-strip"),
  lordLvBadge: document.getElementById("lord-lv-badge"),
  twoStarBadge: document.getElementById("two-star-badge"),
  lordBuffLive: document.getElementById("lord-buff-live"),
  xpFill: document.getElementById("xp-fill"),
  boardCountText: document.getElementById("board-count-text"),
  synergyBar: document.getElementById("synergy-bar"),
  slotReels: [
    document.getElementById("slot-reel-0"),
    document.getElementById("slot-reel-1"),
    document.getElementById("slot-reel-2"),
  ],
  btnSummon: document.getElementById("btn-summon"),
  summonCostVal: document.getElementById("summon-cost-val"),
  pityPips: document.getElementById("pity-pips"),
  drawSlots: document.getElementById("draw-slots"),
  dragGhost: document.getElementById("drag-ghost"),
  lobbyScreen: document.getElementById("lobby-screen"),
  lobbyRankSub: document.getElementById("lobby-rank-sub"),
  lobbyStarsVal: document.getElementById("lobby-stars-val"),
  lobbyShellsVal: document.getElementById("lobby-shells-val"),
  lobbyReefsVal: document.getElementById("lobby-reefs-val"),
  btnTopAddShells: document.getElementById("btn-top-add-shells"),
  lobbyViewCampaign: document.getElementById("lobby-view-campaign"),
  lobbyViewHeroes: document.getElementById("lobby-view-heroes"),
  lobbyViewLord: document.getElementById("lobby-view-lord"),
  lobbyViewTerritory: document.getElementById("lobby-view-territory"),
  lobbyViewSupply: document.getElementById("lobby-view-supply"),
  dioramaIslandImg: document.getElementById("diorama-island-img"),
  dioramaBossImg: document.getElementById("diorama-boss-img"),
  btnStagePrev: document.getElementById("btn-stage-prev"),
  btnStageNext: document.getElementById("btn-stage-next"),
  campaignStageTitle: document.getElementById("campaign-stage-title"),
  campaignStageBoss: document.getElementById("campaign-stage-boss"),
  campaignPowerVal: document.getElementById("campaign-power-val"),
  campaignMilestoneChests: document.getElementById("campaign-milestone-chests"),
  btnCampaignWall: document.getElementById("btn-campaign-wall"),
  btnCampaignStart: document.getElementById("btn-campaign-start"),
  heroesTopPedestals: document.getElementById("heroes-top-pedestals"),
  heroPresetPills: document.getElementById("hero-preset-pills"),
  btnHeroEditLineup: document.getElementById("btn-hero-edit-lineup"),
  heroesPowerVal: document.getElementById("heroes-power-val"),
  heroesBuffBar: document.getElementById("heroes-buff-bar"),
  heroesGrid: document.getElementById("heroes-grid"),
  lordPowerVal: document.getElementById("lord-power-val"),
  lordPresetPills: document.getElementById("lord-preset-pills"),
  lordGearGrid: document.getElementById("lord-gear-grid"),
  btnGearUpgradeAll: document.getElementById("btn-gear-upgrade-all"),
  btnBagTotems: document.getElementById("btn-bag-totems"),
  btnBagGear: document.getElementById("btn-bag-gear"),
  btnTotemMerge: document.getElementById("btn-totem-merge"),
  lordBagGrid: document.getElementById("lord-bag-grid"),
  pinWall: document.getElementById("pin-wall"),
  pinWallSub: document.getElementById("pin-wall-sub"),
  pinMine: document.getElementById("pin-mine"),
  pinMineSub: document.getElementById("pin-mine-sub"),
  pinMineDot: document.getElementById("pin-mine-dot"),
  pinRecords: document.getElementById("pin-records"),
  pinRecordsSub: document.getElementById("pin-records-sub"),
  pinCodex: document.getElementById("pin-codex"),
  pinCodexSub: document.getElementById("pin-codex-sub"),
  pinCodexDot: document.getElementById("pin-codex-dot"),
  heroDetailModal: document.getElementById("hero-detail-modal"),
  heroDetailBody: document.getElementById("hero-detail-body"),
  idleTimerPill: document.getElementById("idle-timer-pill"),
  idleRewardSub: document.getElementById("idle-reward-sub"),
  btnIdleClaim: document.getElementById("btn-idle-claim"),
  packValueRibbon: document.getElementById("pack-value-ribbon"),
  btnPackPrev: document.getElementById("btn-pack-prev"),
  btnPackNext: document.getElementById("btn-pack-next"),
  packTitle: document.getElementById("pack-title"),
  packBossImg: document.getElementById("pack-boss-img"),
  packItemsRow: document.getElementById("pack-items-row"),
  packCondText: document.getElementById("pack-cond-text"),
  btnPackBuy: document.getElementById("btn-pack-buy"),
  gachaPityFill: document.getElementById("gacha-pity-fill"),
  gachaPityText: document.getElementById("gacha-pity-text"),
  shopTicketsVal: document.getElementById("shop-tickets-val"),
  upHeroesGrid: document.getElementById("up-heroes-grid"),
  btnGachaOne: document.getElementById("btn-gacha-one"),
  btnGachaTen: document.getElementById("btn-gacha-ten"),
  shopResultModal: document.getElementById("shop-result-modal"),
  shopResultTitle: document.getElementById("shop-result-title"),
  shopResultSub: document.getElementById("shop-result-sub"),
  shopResultGrid: document.getElementById("shop-result-grid"),
  btnShopResultClose: document.getElementById("btn-shop-result-close"),
  dailyShopGrid: document.getElementById("daily-shop-grid"),
  dailyShopTimer: document.getElementById("daily-shop-timer"),
  btnDailyRefresh: document.getElementById("btn-daily-refresh"),
  idleRewardModal: document.getElementById("idle-reward-modal"),
  idleModalStage: document.getElementById("idle-modal-stage"),
  idleModalElapsed: document.getElementById("idle-modal-elapsed"),
  idleLootGrid: document.getElementById("idle-loot-grid"),
  idleSweepBadge: document.getElementById("idle-sweep-badge"),
  btnIdleSweep: document.getElementById("btn-idle-sweep"),
  btnIdleCollect: document.getElementById("btn-idle-collect"),
  btnIdleClose: document.getElementById("btn-idle-close"),
  gachaRevealModal: document.getElementById("gacha-reveal-modal"),
  revealLootStage: document.getElementById("reveal-loot-stage"),
  revealStatusLine: document.getElementById("reveal-status-line"),
  btnRevealAgain: document.getElementById("btn-reveal-again"),
  territoryDrawer: document.getElementById("territory-drawer"),
  territoryDrawerBody: document.getElementById("territory-drawer-body"),
  btnTerritoryClose: document.getElementById("btn-territory-close"),
  lobbyTabCampaign: document.getElementById("lobby-tab-campaign"),
  lobbyTabHeroes: document.getElementById("lobby-tab-heroes"),
  lobbyTabLord: document.getElementById("lobby-tab-lord"),
  lobbyTabTerritory: document.getElementById("lobby-tab-territory"),
  lobbyTabSupply: document.getElementById("lobby-tab-supply"),
  navDotCampaign: document.getElementById("nav-dot-campaign"),
  navDotHeroes: document.getElementById("nav-dot-heroes"),
  navDotLord: document.getElementById("nav-dot-lord"),
  navDotTerritory: document.getElementById("nav-dot-territory"),
  navDotSupply: document.getElementById("nav-dot-supply"),
};

const ctx = DOM.canvas.getContext("2d");

let config = null;
let tuning = {};
let saveData = loadSave();

const FACTION_META = {
  arrow: { label: "箭", color: "#16a34a", bg: "#dcfce7" },
  fire: { label: "火", color: "#dc2626", bg: "#fee2e2" },
  frost: { label: "冰", color: "#0891b2", bg: "#cffafe" },
  shield: { label: "盾", color: "#d97706", bg: "#fef3c7" },
  lightning: { label: "电", color: "#4f46e5", bg: "#e0e7ff" },
  blade: { label: "刃", color: "#0d9488", bg: "#ccfbf1" },
};
const ALL_TOWER_IDS = ["tower_arrow", "tower_cannon", "tower_frost", "tower_shield", "tower_lightning", "tower_blade"];
const RARITY_ORDER = ["green", "blue", "purple", "orange"];
const RARITY_NAMES = { green: "精良", blue: "稀有", purple: "史诗", orange: "传说" };

function getActiveHeroPool() {
  const presetIdx = saveData?.active_hero_preset || 0;
  const preset = saveData?.hero_presets?.[presetIdx];
  if (Array.isArray(preset) && preset.length === 4) return preset;
  return ["tower_arrow", "tower_cannon", "tower_frost", "tower_shield"];
}

const sprites = {};
const state = {
  scene: "gameplay",
  currentLevelId: 1,
  phase: "LORD_PICK",
  paused: false,
  helpOpen: false,
  speedScale: 1,
  isFastForward: false,
  gold: 100,
  lives: 20,
  maxLives: 20,
  wallShield: 0,
  lordLevel: 1,
  xp: 0,
  lordBuffId: "buff_arrow_wind",
  offeredBuffIds: [],
  buffRerollLeft: 1,
  lobbyTab: "campaign",
  heroLineupEditing: false,
  heroEditSlot: 0,
  lordBagMode: "totems",
  selectedGearSlot: "amulet",
  shopPackIndex: 0,
  idleClockAccum: 0,
  mineSelectedSlot: 0,
  frostStripTimer: 1.5,
  frostStripActive: 1.5,
  waveIndex: 0,
  stageElapsedSec: 0,
  prepTimer: 1.6,
  clearingTimer: 0,
  waveElapsed: 0,
  spawnCursor: [],
  summonCount: 0,
  pityCount: 0,
  slotSpin: null, // { elapsed, duration, reels, finalTowerId, finalLevel, matchType, cost, drawIdx, tickClock }
  lastReelShown: [null, null, null],
  drawTray: [null, null, null, null],
  selectedDrawIdx: null,
  spots: [], // 18 cells (3x6): { spot_id, r, c, x, y, row, unlocked, unlockLevel, unitUid }
  placedUnits: [], // backpack pieces: { uid, tower_id, level, w, h, anchorR, anchorC, invested, cd, recoil, attackCount, damageDealt, kills }
  selectedUnitUid: null,
  enemies: [],
  projectiles: [],
  magmaZones: [],
  fxRings: [],
  fxArcs: [],
  fxFlashes: [],
  fxSlashes: [],
  particles: [],
  flyCoins: [],
  popTexts: [],
  surgeBannerTimer: 0,
  bossWarningFired: false,
  killsTotal: 0,
  killsByEnemy: {},
  dangerActive: false,
  shakeTimer: 0,
  animClock: 0,
  onboardingDone: false,
  nextUid: 1,
  seed: 2026,
  layout: { width: 390, height: 640, dpr: 1, bgX: 0, bgY: 0, bgW: 390, bgH: 640 },
  drag: null,
  toasts: [],
};

function rand() {
  if (window.__GAME_TEST__ && typeof window.__GAME_TEST__.random === "function") {
    return window.__GAME_TEST__.random();
  }
  return Math.random();
}

function loadSave() {
  const defaultPresets = [
    ["tower_arrow", "tower_cannon", "tower_frost", "tower_shield"],
    ["tower_lightning", "tower_frost", "tower_blade", "tower_shield"],
    ["tower_arrow", "tower_cannon", "tower_lightning", "tower_blade"],
  ];
  const emptySocketPreset = () => ({ amulet: null, ring: null, crown: null, horn: null, boots: null, armor: null });
  const defaults = {
    schema_version: 12,
    shells: 60,
    reefs: 15,
    active_wall_id: "frost",
    wall_common_lv: 0,
    mine_route: "shells",
    mine_garrison: ["tower_arrow", "tower_frost"],
    best_stars: 0,
    stars_by_level: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
    best_time_by_level: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
    milestone_claimed: {},
    highest_wave: 0,
    total_wins: 0,
    sound_muted: false,
    meta_upgrades: { wall_hp: 0, start_gold: 0, two_star_luck: 0, lord_might: 0 },
    active_hero_preset: 0,
    hero_presets: defaultPresets,
    hero_levels: { tower_arrow: 1, tower_cannon: 1, tower_frost: 1, tower_shield: 1, tower_lightning: 1, tower_blade: 1 },
    hero_shards: { tower_arrow: 6, tower_cannon: 4, tower_frost: 4, tower_shield: 4, tower_lightning: 5, tower_blade: 5 },
    active_lord_preset: 0,
    gear_levels: { amulet: 1, ring: 1, crown: 1, horn: 1, boots: 1, armor: 1 },
    totem_bag: [
      { uid: 1, kind: "wind", rarity: "green" },
      { uid: 2, kind: "magma", rarity: "green" },
      { uid: 3, kind: "frost", rarity: "blue" },
    ],
    totem_presets: [emptySocketPreset(), emptySocketPreset(), emptySocketPreset()],
    next_totem_uid: 10,
    mine_last_ts: Date.now() - 10 * 60 * 1000,
    supply_free_day: "",
    gacha_tickets: 0,
    gacha_pity: 0,
    packs_bought: {},
    daily_shop_day: "",
    daily_shop_slots: [],
    sweep_day: "",
    sweep_used: 0,
    bestiary_kills: {},
    bestiary_claimed: {},
  };
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw);
    const merged = Object.assign({}, defaults, parsed, {
      stars_by_level: Object.assign({ 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 }, parsed.stars_by_level || {}),
      best_time_by_level: Object.assign({ 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 }, parsed.best_time_by_level || {}),
      milestone_claimed: Object.assign({}, parsed.milestone_claimed || {}),
      packs_bought: Object.assign({}, parsed.packs_bought || {}),
      daily_shop_slots: Array.isArray(parsed.daily_shop_slots) ? parsed.daily_shop_slots : [],
      meta_upgrades: Object.assign({ wall_hp: 0, start_gold: 0, two_star_luck: 0, lord_might: 0 }, parsed.meta_upgrades || {}),
      hero_levels: Object.assign({}, defaults.hero_levels, parsed.hero_levels || {}),
      hero_shards: Object.assign({}, defaults.hero_shards, parsed.hero_shards || {}),
      gear_levels: Object.assign({}, defaults.gear_levels, parsed.gear_levels || {}),
      hero_presets: Array.isArray(parsed.hero_presets) && parsed.hero_presets.length === 3 ? parsed.hero_presets : defaultPresets,
      totem_presets: Array.isArray(parsed.totem_presets) && parsed.totem_presets.length === 3 ? parsed.totem_presets : defaults.totem_presets,
      totem_bag: Array.isArray(parsed.totem_bag) ? parsed.totem_bag : defaults.totem_bag,
      mine_garrison: Array.isArray(parsed.mine_garrison) && parsed.mine_garrison.length > 0 ? parsed.mine_garrison.slice(0, 2) : defaults.mine_garrison,
      bestiary_kills: Object.assign({}, parsed.bestiary_kills || {}),
      bestiary_claimed: Object.assign({}, parsed.bestiary_claimed || {}),
    });
    // V2 存档迁移：保留历史星级与最快纪录，独立重做后的新身份首领与新精英重置图鉴收录
    if ((parsed.schema_version || 10) < 11) {
      const resetIds = ["enemy_boss_tidal", "enemy_boss_volcano", "enemy_boss_abyss", "enemy_boss_leviathan", "enemy_siren_guard", "enemy_leviathan_eel"];
      for (const rid of resetIds) {
        delete merged.bestiary_kills[rid];
        delete merged.bestiary_claimed[rid];
      }
    }
    if ((parsed.schema_version || 10) < 12) {
      merged.wall_common_lv = Math.max(0, Number(parsed.wall_common_lv ?? (parsed.meta_upgrades?.wall_hp || 0)));
      if (parsed.reefs === undefined) {
        const prevStarsSum = Object.values(merged.stars_by_level || {}).reduce((a, b) => a + (Number(b) || 0), 0);
        merged.reefs = 12 + prevStarsSum * 4;
      }
      merged.active_wall_id = parsed.active_wall_id === "reef" ? "reef" : "frost";
      merged.mine_route = parsed.mine_route === "reefs" ? "reefs" : "shells";
      merged.schema_version = 12;
      try {
        localStorage.setItem(SAVE_KEY, JSON.stringify(merged));
      } catch (_) {}
    }
    return merged;
  } catch (_) {
    return defaults;
  }
}

function getActiveLevelDef() {
  const lvls = config?.levels || [];
  return lvls.find((l) => l.level_id === state.currentLevelId) || {
    level_id: 1,
    name: "珊瑚海湾",
    subtitle: "第 1 关 · 晴空浅滩",
    bg_key: "bg_island",
    start_gold: config.economy.start_gold,
    hp_growth: 1.0,
    speed_scale: 1.0,
    flank_lanes: false,
    initial_unlocked_spots: config.map.initial_unlocked_spots,
    boss_name: "巨螯蟹王",
    boss_aura: "normal",
    waves: config.waves,
  };
}

function getActiveWaves() {
  const lvl = getActiveLevelDef();
  return lvl.waves && lvl.waves.length > 0 ? lvl.waves : config.waves;
}

function persistSave() {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(saveData));
  } catch (_) {}
}

function getTuningVal(id, fallback) {
  return id in tuning ? tuning[id] : fallback;
}

function showToast(text) {
  const now = performance.now();
  const existing = state.toasts.find((t) => t.text === text && now - t.ts < 500);
  if (existing) {
    existing.ts = now;
    return;
  }
  state.toasts.push({ text, ts: now });
  if (state.toasts.length > 3) state.toasts.shift();
  renderToasts();
}

function renderToasts() {
  const now = performance.now();
  state.toasts = state.toasts.filter((t) => now - t.ts < 2200);
  DOM.toastStack.innerHTML = "";
  for (const t of state.toasts) {
    const div = document.createElement("div");
    div.className = "toast-item";
    div.textContent = t.text;
    DOM.toastStack.appendChild(div);
  }
}

function showSurgeBanner(text, isBoss = false, duration = 2.0) {
  DOM.surgeText.textContent = text;
  DOM.waveSurgeBanner.classList.toggle("boss-alert", isBoss);
  DOM.surgeAlertIcon.classList.toggle("hidden", !isBoss);
  DOM.waveSurgeBanner.classList.remove("hidden");
  state.surgeBannerTimer = duration;
}

// --- 资产加载 ---
function loadImage(relPath) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = `${relPath}?v=${ASSET_VER}`;
  });
}

async function preloadAllAssets() {
  const entries = [
    ["bg_island", "assets/scenes/island_bg.jpg"],
    ["bg_shipwreck", "assets/scenes/shipwreck_bg.jpg"],
    ["bg_volcano", "assets/scenes/volcano_bg.jpg"],
    ["bg_abyss", "assets/scenes/abyss_bg.jpg"],
    ["bg_leviathan", "assets/scenes/leviathan_bg.jpg"],
    ["home_ocean_bg", "assets/scenes/home_ocean_bg.jpg"],
    ["sanctuary_stage_bg", "assets/scenes/sanctuary_stage_bg.jpg"],
    ["gacha_stage", "assets/scenes/gacha_stage.jpg"],
    ["nav_heroes", "assets/ui/nav_heroes.png"],
    ["nav_lord", "assets/ui/nav_lord.png"],
    ["nav_battle", "assets/ui/nav_battle.png"],
    ["nav_territory", "assets/ui/nav_territory.png"],
    ["nav_shop", "assets/ui/nav_shop.png"],
    ["shell_coin", "assets/ui/shell_coin.png"],
    ["mini_island_1", "assets/scenes/mini_island_1.png"],
    ["mini_island_2", "assets/scenes/mini_island_2.png"],
    ["mini_island_3", "assets/scenes/mini_island_3.png"],
    ["mini_island_4", "assets/scenes/mini_island_4.png"],
    ["mini_island_5", "assets/scenes/mini_island_5.png"],
    ["chest_purple", "assets/shared/chest_purple.png"],
    ["chest_orange", "assets/shared/chest_orange.png"],
    ["chest_red", "assets/shared/chest_red.png"],
    ["chest_purple_closed", "assets/shared/chest_purple_closed.png"],
    ["chest_orange_closed", "assets/shared/chest_orange_closed.png"],
    ["chest_red_closed", "assets/shared/chest_red_closed.png"],
    ["icon_key", "assets/shared-kit/icons/key.png"],
    ["icon_gift", "assets/shared-kit/icons/gift.png"],
    ["tower_arrow", "assets/items/tower_arrow.png"],
    ["tower_cannon", "assets/items/tower_cannon.png"],
    ["tower_frost", "assets/items/tower_frost.png"],
    ["tower_shield", "assets/items/tower_shield.png"],
    ["tower_lightning", "assets/items/tower_lightning.png"],
    ["tower_blade", "assets/items/tower_blade.png"],
    ["landmark_lighthouse", "assets/items/landmark_lighthouse.png"],
    ["lord_guardian", "assets/items/lord_guardian.png"],
    ["enemy_slime", "assets/items/enemy_slime.png"],
    ["enemy_runner", "assets/items/enemy_runner.png"],
    ["enemy_armored", "assets/items/enemy_armored.png"],
    ["enemy_squid", "assets/items/enemy_squid.png"],
    ["enemy_lava", "assets/items/enemy_lava.png"],
    ["enemy_elite", "assets/items/enemy_elite.png"],
    ["enemy_siren_guard", "assets/items/enemy_siren_guard.png"],
    ["enemy_leviathan_eel", "assets/items/enemy_leviathan_eel.png"],
    ["enemy_boss", "assets/items/enemy_boss.png"],
    ["enemy_boss_tidal", "assets/items/enemy_boss_tidal.png"],
    ["enemy_boss_volcano", "assets/items/enemy_boss_volcano.png"],
    ["enemy_boss_abyss", "assets/items/enemy_boss_abyss.png"],
    ["enemy_boss_leviathan", "assets/items/enemy_boss_leviathan.png"],
    ["coin", "assets/shared/coin.png"],
    ["heart", "assets/shared/heart.png"],
    ["star", "assets/shared/star.png"],
    ["sparkle_star", "assets/shared/sparkle_star.png"],
    ["max_crown", "assets/shared/max_crown.png"],
    ["alert_sign", "assets/shared/alert_sign.png"],
    ["lock", "assets/shared/lock.png"],
  ];
  const results = await Promise.all(entries.map(([, src]) => loadImage(src)));
  entries.forEach(([key], idx) => {
    sprites[key] = results[idx];
  });
}

// --- 坐标与 6x3 背包格索引 ---
function gridToScreen(gx, gy) {
  const { bgX, bgY, bgW, bgH } = state.layout;
  return {
    x: bgX + (gx / config.map.cols) * bgW,
    y: bgY + (gy / config.map.rows) * bgH,
  };
}

function rangeToPx(rangeUnits) {
  return (rangeUnits / config.map.cols) * state.layout.bgW;
}

function getCell(r, c) {
  return state.spots.find((s) => s.r === r && s.c === c) || null;
}

function getUnitCells(unit) {
  const out = [];
  for (let dr = 0; dr < unit.h; dr++) {
    for (let dc = 0; dc < unit.w; dc++) {
      const cell = getCell(unit.anchorR + dr, unit.anchorC + dc);
      if (cell) out.push(cell);
    }
  }
  return out;
}

function getUnitCenterGrid(unit) {
  const cells = getUnitCells(unit);
  if (cells.length === 0) return { x: 5, y: 11.5 };
  let sx = 0;
  let sy = 0;
  for (const c of cells) {
    sx += c.x;
    sy += c.y;
  }
  return { x: sx / cells.length, y: sy / cells.length };
}

function findPlacedUnitByUid(uid) {
  return state.placedUnits.find((u) => u.uid === uid) || null;
}

function findPlacedUnitAtRC(r, c) {
  const cell = getCell(r, c);
  if (!cell || !cell.unitUid) return null;
  return findPlacedUnitByUid(cell.unitUid);
}

function canPlaceFootprint(w, h, anchorR, anchorC, ignoreUid = null) {
  const rows = config.map.grid_rows || 3;
  const cols = config.map.grid_cols || 6;
  if (anchorR < 0 || anchorC < 0 || anchorR + h > rows || anchorC + w > cols) return false;
  for (let dr = 0; dr < h; dr++) {
    for (let dc = 0; dc < w; dc++) {
      const cell = getCell(anchorR + dr, anchorC + dc);
      if (!cell || !cell.unlocked) return false;
      if (cell.unitUid && cell.unitUid !== ignoreUid) return false;
    }
  }
  return true;
}

function smartAnchorForDrop(w, h, hitR, hitC, ignoreUid = null) {
  const candidates = [[hitR, hitC]];
  if (w > 1) candidates.push([hitR, hitC - 1]);
  if (h > 1) candidates.push([hitR - 1, hitC]);
  if (w > 1 && h > 1) candidates.push([hitR - 1, hitC - 1]);
  for (const [r, c] of candidates) {
    if (canPlaceFootprint(w, h, r, c, ignoreUid)) return { r, c, valid: true };
  }
  const cols = config.map.grid_cols || 6;
  const rows = config.map.grid_rows || 3;
  return {
    r: Math.max(0, Math.min(rows - h, hitR)),
    c: Math.max(0, Math.min(cols - w, hitC)),
    valid: false,
  };
}

function syncCellOccupancy() {
  for (const s of state.spots) s.unitUid = null;
  for (const u of state.placedUnits) {
    for (let dr = 0; dr < u.h; dr++) {
      for (let dc = 0; dc < u.w; dc++) {
        const cell = getCell(u.anchorR + dr, u.anchorC + dc);
        if (cell) cell.unitUid = u.uid;
      }
    }
  }
}

// --- 背包星标联动 + 流派共鸣 + 领主升级 ---
function getTowerDef(towerId) {
  return config.towers.find((t) => t.tower_id === towerId);
}

function getEnemyDef(enemyId) {
  return config.enemies.find((e) => e.enemy_id === enemyId);
}

function getXpNeededForLevel(lvl) {
  const thresholds = config.economy.xp_thresholds || [140, 220, 310, 400, 500, 620, 750];
  const base = thresholds[Math.min(lvl - 1, thresholds.length - 1)];
  return state.lordBuffId === "buff_war_academy" ? Math.round(base * 0.82) : base;
}

function computeMetaBonuses() {
  const out = { wallHp: 0, startGold: 0, twoStarPct: 0, allDmgPct: 0, spdPct: 0, critPct: 0 };
  const mu = saveData?.meta_upgrades || {};
  const wallLv = saveData?.wall_common_lv ?? (mu.wall_hp || 0);
  out.wallHp += wallLv * 2;
  out.startGold += (mu.start_gold || 0) * 10;
  out.twoStarPct += (mu.two_star_luck || 0) * 3;
  out.allDmgPct += (mu.lord_might || 0) * 6;

  const gearSlots = config?.meta?.gear_slots || [];
  const glv = saveData?.gear_levels || {};
  for (const gs of gearSlots) {
    const extraLv = Math.max(0, (glv[gs.slot_id] || 1) - 1);
    if (extraLv > 0 && gs.stat in out) out[gs.stat] += extraLv * gs.per_lv;
  }

  const sockets = saveData?.totem_presets?.[saveData?.active_lord_preset || 0] || {};
  const bag = saveData?.totem_bag || [];
  const tpls = config?.meta?.totem_templates || [];
  for (const tid of Object.values(sockets)) {
    if (!tid) continue;
    const t = bag.find((x) => x.uid === tid);
    if (!t) continue;
    const tpl = tpls.find((x) => x.kind === t.kind);
    if (tpl && tpl.stat in out) {
      out[tpl.stat] += tpl.values?.[t.rarity] || 0;
    }
  }
  return out;
}

function computeTotalPower() {
  const m = computeMetaBonuses();
  const squad = getActiveHeroPool();
  const heroSum = squad.reduce((acc, id) => acc + (saveData?.hero_levels?.[id] || 1) * 42, 0);
  const gearSum = Object.values(saveData?.gear_levels || {}).reduce((a, b) => a + b * 18, 0);
  return Math.round(heroSum + gearSum + m.allDmgPct * 4 + m.spdPct * 3 + m.critPct * 4 + m.wallHp * 6);
}

function getTwoStarChance() {
  const table = config.economy.two_star_chances || [0, 0.12, 0.2, 0.28, 0.36, 0.44, 0.52, 0.6];
  const base = table[Math.min(state.lordLevel - 1, table.length - 1)];
  const metaBonus = computeMetaBonuses().twoStarPct / 100;
  const buffBonus = state.lordBuffId === "buff_star_master" ? 0.06 + (state.lordLevel - 1) * 0.01 : 0;
  return Math.min(0.85, base + metaBonus + buffBonus);
}

const WALL_UPGRADE_COSTS = [8, 12, 18, 26, 36];
const WALL_DEFS = {
  frost: {
    id: "frost",
    name: "冰墙",
    tag: "控场 / 冰火",
    baseDesc: "每3.5秒墙前铺设霜带，减速逼近海怪",
    linkDesc: "寒霜祭司进前排连墙位：霜带加宽且大招冷却-12%",
    heroName: "寒霜祭司 (1x1)",
    targetTowerId: "tower_frost",
  },
  reef: {
    id: "reef",
    name: "礁岩墙",
    tag: "护盾 / 盾箭",
    baseDesc: "每波自动提供 +1 护盾，稳扛突发漏怪",
    linkDesc: "潮汐铁卫进前排连墙位：破盾触发礁岩反震击退",
    heroName: "潮汐铁卫 (1x2)",
    targetTowerId: "tower_shield",
  },
};

function getActiveWallId() {
  return saveData?.active_wall_id === "reef" ? "reef" : "frost";
}

function getWallCommonLv() {
  return Math.max(0, Number(saveData?.wall_common_lv ?? (saveData?.meta_upgrades?.wall_hp || 0)));
}

function getWallUpgradeCost(lv) {
  if (lv >= WALL_UPGRADE_COSTS.length) return 0;
  return WALL_UPGRADE_COSTS[lv];
}

function isWallLinkCell(r, c) {
  return r === 0 && (c === 1 || c === 4);
}

function isUnitLinkedToWall(unit, wallId = getActiveWallId()) {
  if (!unit) return false;
  const targetId = WALL_DEFS[wallId]?.targetTowerId;
  if (!targetId || unit.tower_id !== targetId) return false;
  return unit.anchorR === 0 && (unit.anchorC === 1 || unit.anchorC === 4);
}

const MINE_SHELL_SPECS = new Set(["tower_arrow", "tower_lightning", "tower_blade"]);
const MINE_REEF_SPECS = new Set(["tower_frost", "tower_shield", "tower_cannon"]);

function isMineHeroSpecialty(heroId, route) {
  return route === "reefs" ? MINE_REEF_SPECS.has(heroId) : MINE_SHELL_SPECS.has(heroId);
}

function getMineHeroHourly(heroId, route) {
  const lv = saveData?.hero_levels?.[heroId] || 1;
  const spec = isMineHeroSpecialty(heroId, route);
  if (route === "reefs") {
    return Math.round((3 + (lv - 1) * 0.8 + (spec ? 2.5 : 0)) * 10) / 10;
  }
  return Math.round(14 + (lv - 1) * 3 + (spec ? 8 : 0));
}

function getMineStats(routeOverride = null, garrisonOverride = null) {
  const route = routeOverride || (saveData?.mine_route === "reefs" ? "reefs" : "shells");
  const garrison = (garrisonOverride || saveData?.mine_garrison || ["tower_arrow", "tower_frost"]).filter(Boolean).slice(0, 2);
  const baseRate = route === "reefs" ? 8 : 90;
  const cap = route === "reefs" ? 48 : 220;
  let heroBonus = 0;
  const heroRates = garrison.map((hid) => {
    const hr = getMineHeroHourly(hid, route);
    heroBonus += hr;
    return { heroId: hid, rate: hr, isSpec: isMineHeroSpecialty(hid, route) };
  });
  const hourlyRate = Math.round((baseRate + heroBonus) * 10) / 10;
  const elapsedSec = Math.max(0, Math.floor((Date.now() - (saveData?.mine_last_ts || Date.now())) / 1000));
  const elapsedHours = elapsedSec / 3600;
  const rawAmt = Math.floor(elapsedHours * hourlyRate);
  const pendingAmt = Math.min(cap, Math.max(0, rawAmt));
  const shardPacks = Math.min(3, Math.floor(elapsedSec / 600));
  const remSec = pendingAmt >= cap ? 0 : Math.ceil(((cap - pendingAmt) / Math.max(1, hourlyRate)) * 3600);
  const fullH = Math.floor(remSec / 3600);
  const fullM = Math.ceil((remSec % 3600) / 60);
  const timeToFullText = pendingAmt >= cap ? "已满仓" : fullH > 0 ? `约 ${fullH}小时${fullM}分` : `约 ${fullM}分钟`;
  return { route, garrison, cap, hourlyRate, elapsedSec, pendingAmt, shardPacks, timeToFullText, heroRates };
}

function getLordBuffNumbers() {
  const lv = state.lordLevel;
  const id = state.lordBuffId;
  if (id === "buff_arrow_wind") {
    const spdPct = 8 + (lv - 1) * 2;
    const arrowCritPct = 10 + (lv - 1) * 2;
    return {
      name: "疾风猎手",
      shortTag: `疾风+${spdPct}%速`,
      detailText: `速+${spdPct}% · 箭暴+${arrowCritPct}%`,
      spdPct,
      arrowCritPct,
      allDmgPct: Math.min(36, Math.round((lv - 1) * 2.5)),
    };
  }
  if (id === "buff_element_melt") {
    const elemDmgPct = 12 + (lv - 1) * 3;
    const meltMult = Number((1.35 + (lv - 1) * 0.03).toFixed(2));
    return {
      name: "冰火元素",
      shortTag: `冰火+${elemDmgPct}%伤`,
      detailText: `元素伤+${elemDmgPct}% · 融化${meltMult}x`,
      elemDmgPct,
      meltMult,
    };
  }
  if (id === "buff_tide_bastion") {
    const shieldCdrPct = 10 + (lv - 1) * 2.5;
    const thornDmg = 55 + (lv - 1) * 22;
    return {
      name: "珊瑚铁壁",
      shortTag: `铁壁-${shieldCdrPct}%冷`,
      detailText: `盾冷却-${shieldCdrPct}% · 反伤${thornDmg}`,
      shieldCdrPct,
      thornDmg,
    };
  }
  if (id === "buff_gold_merchant") {
    const clearGoldBonus = 15 + (lv - 1) * 3;
    return {
      name: "珊瑚海商",
      shortTag: `海商+${clearGoldBonus}币`,
      detailText: `抽签-12% · 过波+${clearGoldBonus}币`,
      summonDiscountPct: 0.12,
      clearGoldBonus,
      allDmgPct: (lv - 1) * 2,
    };
  }
  if (id === "buff_rapid_volley") {
    const arrowCritPct = 8 + (lv - 1) * 2;
    const critMultBonus = Number((0.25 + (lv - 1) * 0.05).toFixed(2));
    return {
      name: "飓风连弦",
      shortTag: `连弦+${Math.round(critMultBonus * 100)}%暴伤`,
      detailText: `箭暴伤+${Math.round(critMultBonus * 100)}% · 经验+18%`,
      arrowCritPct,
      critMultBonus,
      xpGainMult: 1.18,
    };
  }
  if (id === "buff_frost_tide") {
    const slowVulnPct = 18 + (lv - 1) * 2;
    return {
      name: "深海寒流",
      shortTag: `寒流+${slowVulnPct}%易伤`,
      detailText: `减速易伤+${slowVulnPct}% · 冰缓加长`,
      slowVulnBonus: slowVulnPct / 100,
      slowDurBonus: 0.7,
    };
  }
  if (id === "buff_star_master") {
    const starBoostPct = 35 + (lv - 1) * 4;
    return {
      name: "星标匠师",
      shortTag: `星标+${starBoostPct}%`,
      detailText: `相邻星标+${starBoostPct}% · 2星率提升`,
      starBoostMult: 1 + starBoostPct / 100,
    };
  }
  if (id === "buff_lava_pierce") {
    const heavyBonusPct = 22 + (lv - 1) * 4;
    return {
      name: "熔岩碎甲",
      shortTag: `碎甲+${heavyBonusPct}%`,
      detailText: `双倍破甲 · 重甲与首领+${heavyBonusPct}%伤`,
      superPierce: true,
      heavyBonusMult: 1 + heavyBonusPct / 100,
    };
  }
  const allDmgPct = 6 + (lv - 1) * 2.5;
  return {
    name: "海岛军校",
    shortTag: `军校+${Math.round(allDmgPct)}%伤`,
    detailText: `升级经验-18% · 全伤+${Math.round(allDmgPct)}%`,
    allDmgPct,
    flatSummonDiscount: 6,
  };
}

function computeBackpackContext(unitsOverride = null) {
  const unitList = unitsOverride || state.placedUnits;
  const counts = { arrow: 0, fire: 0, frost: 0, shield: 0, lightning: 0, blade: 0 };
  const starModsByUid = new Map();
  const starPins = [];
  const linkDetails = [];
  const wallId = getActiveWallId();
  const wallLinkedUids = new Set();
  const wallLinks = [];
  const unitByUid = new Map(unitList.map((u) => [u.uid, u]));
  const cellOcc = new Map();

  for (const u of unitList) {
    const def = getTowerDef(u.tower_id);
    if (def) counts[def.faction] = (counts[def.faction] || 0) + 1;
    for (const c of getUnitCells(u)) {
      cellOcc.set(`${c.r}_${c.c}`, u.uid);
    }
    starModsByUid.set(u.uid, {
      dmgBonus: 0,
      spdBonus: 0,
      critBonus: 0,
      splashBonus: 0,
      ricochet: false,
      fastShield: false,
      labels: [],
    });
  }

  // 稀有策略相邻加成：冰+火 / 盾+箭 / 电+冰 / 火+刃
  const seenPairs = new Set();
  let meltLinkCount = 0;
  let shieldArrowLinkCount = 0;
  let shockLinkCount = 0;
  let blazeLinkCount = 0;
  const linkTitleMap = {
    melt: "冰火淬炼",
    shieldArrow: "铁壁护射",
    shock: "感电超导",
    blaze: "炽刃破甲",
  };

  for (const u of unitList) {
    const defA = getTowerDef(u.tower_id);
    const cellsA = getUnitCells(u);
    const neighbors = new Map();
    const centerA = getUnitCenterGrid(u);

    for (const ca of cellsA) {
      const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
      for (const [dr, dc] of dirs) {
        const nr = ca.r + dr;
        const nc = ca.c + dc;
        const nbUid = cellOcc.get(`${nr}_${nc}`);
        const nbCell = getCell(nr, nc);
        if (!nbCell || !nbUid || nbUid === u.uid) continue;
        if (!neighbors.has(nbUid)) {
          neighbors.set(nbUid, { x: (ca.x + nbCell.x) * 0.5, y: (ca.y + nbCell.y) * 0.5 });
        }
      }
    }

    const modA = starModsByUid.get(u.uid);
    let hasFrostNb = false;
    let hasFireNb = false;
    let hasShieldNb = false;
    let hasArrowNb = false;
    let hasLightningNb = false;
    let hasBladeNb = false;
    let hasLv4ShieldNb = false;

    for (const [nbUid, midPt] of neighbors.entries()) {
      const nb = unitByUid.get(nbUid);
      if (!nb) continue;
      const defB = getTowerDef(nb.tower_id);
      if (!defB) continue;

      let specialPair = null;
      if ((defA.faction === "fire" && defB.faction === "frost") || (defA.faction === "frost" && defB.faction === "fire")) {
        specialPair = "melt";
        if (defB.faction === "frost") hasFrostNb = true;
        if (defB.faction === "fire") hasFireNb = true;
      } else if ((defA.faction === "arrow" && defB.faction === "shield") || (defA.faction === "shield" && defB.faction === "arrow")) {
        specialPair = "shieldArrow";
        if (defB.faction === "shield") hasShieldNb = true;
        if (defB.faction === "arrow") hasArrowNb = true;
      } else if ((defA.faction === "lightning" && defB.faction === "frost") || (defA.faction === "frost" && defB.faction === "lightning")) {
        specialPair = "shock";
        if (defB.faction === "frost") hasFrostNb = true;
        if (defB.faction === "lightning") hasLightningNb = true;
      } else if ((defA.faction === "blade" && defB.faction === "fire") || (defA.faction === "fire" && defB.faction === "blade")) {
        specialPair = "blaze";
        if (defB.faction === "fire") hasFireNb = true;
        if (defB.faction === "blade") hasBladeNb = true;
      }
      if (defB.faction === "shield" && nb.level >= 4) {
        hasLv4ShieldNb = true;
      }

      if (specialPair) {
        const pairKey = u.uid < nb.uid ? `${u.uid}_${nb.uid}` : `${nb.uid}_${u.uid}`;
        if (!seenPairs.has(pairKey)) {
          seenPairs.add(pairKey);
          starPins.push({ x: midPt.x, y: midPt.y, kind: specialPair });
          const centerB = getUnitCenterGrid(nb);
          linkDetails.push({
            pairKey: `${specialPair}:${pairKey}`,
            uidA: u.uid,
            uidB: nb.uid,
            kind: specialPair,
            label: linkTitleMap[specialPair] || specialPair,
            x1: centerA.x,
            y1: centerA.y,
            x2: centerB.x,
            y2: centerB.y,
          });
          if (specialPair === "melt") meltLinkCount += 1;
          else if (specialPair === "shieldArrow") shieldArrowLinkCount += 1;
          else if (specialPair === "shock") shockLinkCount += 1;
          else blazeLinkCount += 1;
        }
      }
    }

    if (defA.faction === "fire" && hasFrostNb) {
      modA.dmgBonus += 0.25;
      modA.splashBonus += 0.25;
      modA.labels.push("冰火淬炼:+25%伤/+25%爆破圈");
    }
    if (defA.faction === "frost" && (hasFireNb || hasLightningNb)) {
      modA.spdBonus += 0.18;
      modA.labels.push("元素共鸣:冷却-18%");
    }
    if (defA.faction === "arrow" && hasShieldNb) {
      modA.spdBonus += 0.18;
      modA.critBonus += 0.12;
      modA.ricochet = true;
      modA.labels.push("铁壁护射:+18%速/+12%暴/风刃弹射");
    }
    if (defA.faction === "shield" && hasArrowNb) {
      modA.fastShield = true;
      modA.labels.push("铁壁护射:击退加强/每3击叠盾");
    }
    if (defA.faction === "lightning" && hasFrostNb) {
      modA.dmgBonus += 0.22;
      modA.labels.push("感电超导:+22%电伤/冻结麻痹");
    }
    if (defA.faction === "blade" && hasFireNb) {
      modA.dmgBonus += 0.24;
      modA.critBonus += 0.14;
      modA.labels.push("炽刃破甲:+24%伤/+14%暴");
    }
    if (defA.faction === "fire" && hasBladeNb) {
      modA.spdBonus += 0.14;
      modA.labels.push("炽刃协同:+14%攻速");
    }
    if (hasLv4ShieldNb && defA.faction !== "shield") {
      modA.spdBonus += 0.2;
      modA.labels.push("海皇圣盾:+20%攻速");
    }
    if (isUnitLinkedToWall(u, wallId)) {
      wallLinkedUids.add(u.uid);
      wallLinks.push({ uid: u.uid, x: centerA.x, y: centerA.y, wallY: (config?.map?.seawall_y || 9.65) - 0.1 });
      linkDetails.push({
        pairKey: `wall:${wallId}:${u.uid}`,
        uidA: u.uid,
        uidB: 0,
        kind: wallId === "frost" ? "wallFrost" : "wallReef",
        label: wallId === "frost" ? "冰墙霜带" : "礁岩反震",
        x1: centerA.x,
        y1: centerA.y,
        x2: centerA.x,
        y2: (config?.map?.seawall_y || 9.65) - 0.08,
      });
      if (wallId === "frost") {
        modA.spdBonus += 0.12;
        modA.labels.push("冰墙共鸣:广域霜带/冷却-12%");
      } else {
        modA.fastShield = true;
        modA.labels.push("礁岩共鸣:破盾触发礁岩反震");
      }
    }
  }

  const chips = [];
  chips.push({
    cls: wallId === "frost" ? "frost" : "shield",
    text: wallId === "frost"
      ? (wallLinkedUids.size > 0 ? "冰墙·广域霜带" : "冰墙·基础霜带")
      : (wallLinkedUids.size > 0 ? "礁岩·反震就绪" : "礁岩·每波+1盾"),
  });
  if (meltLinkCount > 0) chips.push({ cls: "combo", text: `冰火淬炼 x${meltLinkCount}` });
  if (shieldArrowLinkCount > 0) chips.push({ cls: "shield", text: `铁壁护射 x${shieldArrowLinkCount}` });
  if (shockLinkCount > 0) chips.push({ cls: "frost", text: `感电超导 x${shockLinkCount}` });
  if (blazeLinkCount > 0) chips.push({ cls: "fire", text: `炽刃破甲 x${blazeLinkCount}` });
  if (counts.arrow >= 2) chips.push({ cls: "arrow", text: `${counts.arrow}箭·疾风` });
  if (counts.fire >= 2) chips.push({ cls: "fire", text: `${counts.fire}火·燎原` });
  if (counts.frost >= 2) chips.push({ cls: "frost", text: `${counts.frost}冰·极寒` });
  if (counts.shield >= 2) chips.push({ cls: "shield", text: `${counts.shield}盾·铁壁` });
  if (counts.lightning >= 2) chips.push({ cls: "frost", text: `${counts.lightning}电·雷暴` });
  if (counts.blade >= 2) chips.push({ cls: "arrow", text: `${counts.blade}刃·连斩` });

  return {
    counts,
    chips,
    starModsByUid,
    starPins,
    linkDetails,
    wallId,
    wallLinkedUids,
    wallLinkCount: wallLinkedUids.size,
    wallLinks,
    arrowPair: counts.arrow >= 2,
    arrowTri: counts.arrow >= 3,
    firePair: counts.fire >= 2,
    fireTri: counts.fire >= 3,
    frostPair: counts.frost >= 2,
    shieldPair: counts.shield >= 2,
    shockPair: shockLinkCount > 0,
    blazePair: blazeLinkCount > 0,
    shieldArrowCombo: shieldArrowLinkCount > 0 || (counts.shield >= 1 && counts.arrow >= 1),
  };
}

function getTowerStats(unit, bpCtx = null) {
  const def = getTowerDef(unit.tower_id);
  const lvlDef = def.levels[Math.min(unit.level - 1, def.levels.length - 1)];
  const b = getLordBuffNumbers();
  const starScale = b.starBoostMult || 1.0;
  const s = bpCtx || computeBackpackContext();
  const starMod = s.starModsByUid.get(unit.uid) || {
    dmgBonus: 0,
    spdBonus: 0,
    critBonus: 0,
    splashBonus: 0,
    ricochet: false,
    fastShield: false,
    labels: [],
  };

  const meta = computeMetaBonuses();
  const heroTierBonus = Math.max(0, (saveData.hero_levels?.[unit.tower_id] || 1) - 1) * 0.1;
  let dmgMult = 1 + meta.allDmgPct / 100 + heroTierBonus + (b.allDmgPct || 0) / 100 + starMod.dmgBonus * starScale;
  let spdMult = 1 + meta.spdPct / 100 + (b.spdPct || 0) / 100 + starMod.spdBonus * starScale;
  let critChance = (def.faction === "arrow" ? 0.12 : 0.05) + meta.critPct / 100 + starMod.critBonus * starScale;
  let splashRadius = lvlDef.splash_radius * (1 + (starMod.splashBonus || 0) * starScale);

  if (def.faction === "arrow") {
    if (b.arrowCritPct) critChance += b.arrowCritPct / 100;
    if (s.arrowTri) critChance += 0.16;
    else if (s.arrowPair) critChance += 0.08;
  }
  if (def.faction === "fire" || def.faction === "frost") {
    if (b.elemDmgPct) dmgMult += b.elemDmgPct / 100;
  }
  if (def.faction === "fire" && s.firePair) {
    splashRadius *= s.fireTri ? 1.25 : 1.15;
  }
  if (def.faction === "shield" && b.shieldCdrPct) {
    spdMult += b.shieldCdrPct / 100;
  }

  const cdArr = def.ultimate_cd_levels || [8.5, 7.8, 7.0, 6.2];
  let ultMaxCd = cdArr[Math.min(unit.level - 1, cdArr.length - 1)] || 8.0;
  const cdrFactor = Math.max(0.65, 1 - starMod.spdBonus * 0.5 - ((def.faction === "shield" && b.shieldCdrPct) ? b.shieldCdrPct / 200 : 0));
  ultMaxCd = Math.max(3.5, Math.round(ultMaxCd * cdrFactor * 10) / 10);

  return {
    faction: def.faction,
    factionLabel: def.faction_label,
    shapeLabel: def.shape_label,
    name: def.name,
    role: def.role,
    rangeTag: def.range_tag || "",
    starBuffDesc: def.star_buff_desc || "",
    ultimateName: def.ultimate_name || "",
    ultimateDesc: def.ultimate_desc || "",
    ultMaxCd,
    armorPierce: Boolean(def.armor_pierce) || Boolean(b.superPierce),
    damage: Math.round(lvlDef.damage * dmgMult),
    fireRate: lvlDef.fire_rate * spdMult,
    range: lvlDef.range,
    splashRadius,
    slowPct: lvlDef.slow_pct,
    slowSec: lvlDef.slow_sec + (b.slowDurBonus || 0),
    multishot: lvlDef.multishot || 1,
    critChance: Math.min(0.65, critChance),
    critMult: (s.arrowPair && def.faction === "arrow" ? 1.7 : 1.5) + (def.faction === "arrow" ? b.critMultBonus || 0 : 0),
    ricochet: Boolean(starMod.ricochet),
    fastShield: Boolean(starMod.fastShield),
    starLabels: starMod.labels,
  };
}

function getSummonCost() {
  const ec = config.economy;
  let raw = Math.min(ec.summon_max_cost || 145, (ec.summon_base_cost || 40) + state.summonCount * (ec.summon_cost_step || 7));
  const b = getLordBuffNumbers();
  if (b.summonDiscountPct) raw = Math.round(raw * (1 - b.summonDiscountPct));
  if (b.flatSummonDiscount) raw = Math.max(24, raw - b.flatSummonDiscount);
  return raw;
}

// --- 游戏重置与开局流派 Buff ---
function resetGame(opts = {}) {
  if (opts.seed !== undefined && window.__GAME_TEST__?.setSeed) {
    window.__GAME_TEST__.setSeed(opts.seed);
  }
  if (opts.levelId !== undefined) {
    state.currentLevelId = Math.max(1, Math.min(config?.levels?.length || 1, Number(opts.levelId) || 1));
  }
  const lvl = getActiveLevelDef();
  state.scene = "gameplay";
  state.phase = "LORD_PICK";
  state.paused = false;
  state.helpOpen = false;
  state.isFastForward = false;
  state.speedScale = 1;
  const meta = computeMetaBonuses();
  state.gold = getTuningVal("start_gold", config.economy.start_gold) + meta.startGold;
  state.maxLives = getTuningVal("base_lives", config.lord.fixed_wall_hp) + meta.wallHp;
  state.lives = state.maxLives;
  state.wallShield = getActiveWallId() === "reef" ? 1 : 0;
  state.frostStripTimer = 1.6;
  state.frostStripActive = 1.6;
  state.lordLevel = 1;
  state.xp = 0;
  state.buffRerollLeft = 1;
  state.offeredBuffIds = [];
  state.lordBuffId = "buff_arrow_wind";
  state.waveIndex = 0;
  state.stageElapsedSec = 0;
  state.waitingFirstUnit = state.currentLevelId === 1;
  state.bossStatusText = "";
  state.bossStatusKind = "";
  state.bossStatusTimer = 0;
  state.prepTimer = getTuningVal("wave_prep_sec", config.economy.wave_prep_sec);
  state.clearingTimer = 0;
  state.waveElapsed = 0;
  state.spawnCursor = [];
  state.summonCount = 0;
  state.pityCount = 0;
  state.slotSpin = null;
  state.lastReelShown = [null, null, null];
  state.drawTray = [null, null, null, null];
  state.selectedDrawIdx = null;
  state.hoverCell = null;
  state.placedUnits = [];
  state.selectedUnitUid = null;

  const initialList = lvl.initial_unlocked_spots || config.map.initial_unlocked_spots || ["sp_0_2", "sp_0_3", "sp_1_2", "sp_1_3"];
  const initialUnlocked = new Set(initialList);
  const fullOrder = config.map.unlock_order || [];
  const filteredUnlockOrder = fullOrder.filter((id) => !initialUnlocked.has(id));
  state.spots = config.map.build_spots.map((sp) => {
    const orderIdx = filteredUnlockOrder.indexOf(sp.spot_id);
    return {
      spot_id: sp.spot_id,
      r: sp.r,
      c: sp.c,
      x: sp.x,
      y: sp.y,
      row: sp.row || "front",
      unlocked: initialUnlocked.has(sp.spot_id),
      unlockLevel: orderIdx >= 0 ? orderIdx + 2 : 1,
      unitUid: null,
    };
  });

  state.enemies = [];
  state.projectiles = [];
  state.magmaZones = [];
  state.fxRings = [];
  state.fxArcs = [];
  state.fxFlashes = [];
  state.fxSlashes = [];
  state.particles = [];
  state.flyCoins = [];
  state.popTexts = [];
  state.surgeBannerTimer = 0;
  state.bossWarningFired = false;
  state.eliteWaveWarned = {};
  state.killsTotal = 0;
  state.killsByEnemy = {};
  state.dangerActive = false;
  state.shakeTimer = 0;
  state.onboardingDone = false;
  state.toasts = [];

  closeAllModals();
  closeSpotPopover();
  DOM.pauseMiniBar.classList.add("hidden");
  DOM.waveSurgeBanner.classList.add("hidden");
  DOM.bossHpWrap.classList.add("hidden");
  resetSlotReelsVisual();

  if (opts.scene) {
    gotoScene(opts.scene);
  } else {
    openOpeningLordPicker();
  }
  syncHud();
  renderDrawTray();
}

function closeAllModals() {
  DOM.lordPickModal.classList.add("hidden");
  DOM.helpModal.classList.add("hidden");
  DOM.victoryModal.classList.add("hidden");
  DOM.defeatModal.classList.add("hidden");
  DOM.figuresOverlay.classList.add("hidden");
  if (DOM.heroDetailModal) DOM.heroDetailModal.classList.add("hidden");
  if (DOM.shopResultModal) DOM.shopResultModal.classList.add("hidden");
  if (DOM.idleRewardModal) DOM.idleRewardModal.classList.add("hidden");
  if (DOM.gachaRevealModal) DOM.gachaRevealModal.classList.add("hidden");
  if (DOM.territoryDrawer) DOM.territoryDrawer.classList.add("hidden");
  if (DOM.lobbyScreen) DOM.lobbyScreen.classList.add("hidden");
}

function rollOpeningBuffChoices(levelId, excludeIds = []) {
  const all = config.lord.buffs || [];
  let stagePool = all.filter((b) => !Array.isArray(b.stages) || b.stages.includes(levelId));
  if (stagePool.length < 3) stagePool = all.slice();

  const freshPool = stagePool.filter((b) => !excludeIds.includes(b.buff_id));
  const src = freshPool.length >= 3 ? freshPool.slice() : stagePool.slice();
  for (let i = src.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [src[i], src[j]] = [src[j], src[i]];
  }
  return src.slice(0, 3);
}

function renderLordPickCards(choices) {
  state.offeredBuffIds = choices.map((c) => c.buff_id);
  DOM.lordPickList.innerHTML = "";
  choices.forEach((b, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `perk-card rarity-${b.rarity}`;
    btn.dataset.testid = `lord-pick-${idx}`;
    btn.innerHTML = `<div class="perk-head"><span class="perk-name">${b.name}</span><span class="perk-badge">${b.rarity_label}</span></div><div class="perk-desc">${b.base_desc}</div>`;
    btn.addEventListener("click", () => {
      sound.unlock();
      pickOpeningLordBuff(idx);
    });
    DOM.lordPickList.appendChild(btn);
  });
  if (DOM.btnRerollBuffs) {
    DOM.btnRerollBuffs.disabled = state.buffRerollLeft <= 0;
    DOM.btnRerollBuffs.textContent = state.buffRerollLeft > 0 ? "换一批" : "已刷新";
  }
}

function openOpeningLordPicker() {
  DOM.lobbyScreen.classList.add("hidden");
  const lvl = getActiveLevelDef();
  const waveCnt = (lvl.waves && lvl.waves.length) || config.waves.length;
  if (DOM.lordPickStageBadge) {
    DOM.lordPickStageBadge.textContent = `第 ${lvl.level_id} 关 · ${lvl.name}（${waveCnt}波）`;
  }

  renderLordPickCards(rollOpeningBuffChoices(state.currentLevelId));
  DOM.lordPickModal.classList.remove("hidden");
}

function pickOpeningLordBuff(idx) {
  const chosenId = state.offeredBuffIds?.[idx];
  const b = (chosenId && config.lord.buffs.find((it) => it.buff_id === chosenId)) || config.lord.buffs[idx];
  if (!b) return false;
  state.lordBuffId = b.buff_id;
  if (b.buff_id === "buff_tide_bastion") {
    state.wallShield = 2;
  }
  DOM.lordPickModal.classList.add("hidden");
  state.phase = "PREP";
  state.waitingFirstUnit = state.currentLevelId === 1;
  state.prepTimer = getTuningVal("wave_prep_sec", config.economy.wave_prep_sec);
  sound.playPerk();
  syncHud();
  return true;
}

function openLobby() {
  state.scene = "lobby";
  state.paused = true;
  closeAllModals();
  closeSpotPopover();
  DOM.pauseMiniBar.classList.add("hidden");
  DOM.waveSurgeBanner.classList.add("hidden");
  DOM.bossHpWrap.classList.add("hidden");
  renderLobby();
  DOM.lobbyScreen.classList.remove("hidden");
}

function getUnclaimedBestiaryCount() {
  let cnt = 0;
  for (const e of config?.enemies || []) {
    if ((saveData.bestiary_kills?.[e.enemy_id] || 0) > 0 && !saveData.bestiary_claimed?.[e.enemy_id]) {
      cnt += 1;
    }
  }
  return cnt;
}

function getIdleRewardInfo() {
  const cleared4 = (saveData?.stars_by_level?.[4] || 0) > 0 || state.currentLevelId >= 5;
  const cleared3 = (saveData?.stars_by_level?.[3] || 0) > 0 || state.currentLevelId >= 4;
  const baseRate = config?.meta?.idle_shells_per_min || config?.meta?.mine_rate_per_min || 3;
  const rate = cleared4 ? Math.max(baseRate, 4.83) : cleared3 ? Math.max(baseRate, 4.0) : baseRate;
  const cap = cleared4 ? 220 : cleared3 ? 170 : (config?.meta?.idle_max_cap || config?.meta?.mine_max_cap || 120);
  const shardEvery = config?.meta?.idle_shard_every_min || 10;
  const totemEvery = config?.meta?.idle_totem_every_min || 30;
  const elapsedSec = Math.max(0, Math.floor((Date.now() - (saveData.mine_last_ts || Date.now())) / 1000));
  const elapsedMin = elapsedSec / 60;
  const shells = Math.min(cap, Math.floor(elapsedMin * rate));
  const shardPacks = Math.min(3, Math.floor(elapsedMin / shardEvery));
  const totemCount = Math.min(1, Math.floor(elapsedMin / totemEvery));
  const mins = Math.min(99, Math.floor(elapsedSec / 60));
  const secs = elapsedSec % 60;
  return {
    elapsedSec,
    elapsedText: `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`,
    shells,
    shardPacks,
    totemCount,
  };
}

function getMinePendingShells() {
  return getIdleRewardInfo().shells;
}

function isChapterPackUnlocked(pack) {
  if (!pack || pack.chapter <= 1) return true;
  return (saveData.stars_by_level?.[pack.chapter - 1] || 0) >= 1;
}

function openShopResultModal(title, subtitle, drops) {
  if (!DOM.shopResultModal) return;
  DOM.shopResultTitle.textContent = title;
  DOM.shopResultSub.textContent = subtitle || "";
  DOM.shopResultGrid.innerHTML = "";
  for (const d of drops) {
    const tile = document.createElement("div");
    tile.className = `shop-drop-tile ${d.isUp ? "is-up" : ""}`;
    tile.innerHTML = `<img src="${d.sprite}?v=${ASSET_VER}" alt="" /><span>${d.label}</span>`;
    DOM.shopResultGrid.appendChild(tile);
  }
  DOM.shopResultModal.classList.remove("hidden");
}

function openGachaRevealModal(statusText, drops, againCount = 0) {
  if (!DOM.gachaRevealModal || !DOM.revealLootStage) {
    openShopResultModal("获得奖励", statusText, drops.map((d) => ({
      sprite: d.sprite,
      label: `${d.label} ${d.qtyText || ""}`.trim(),
      isUp: d.isUp,
    })));
    return;
  }
  DOM.revealLootStage.innerHTML = "";
  const isSingle = drops.length === 1;
  for (const d of drops) {
    const card = document.createElement("div");
    card.className = `reveal-card rarity-${d.rarity || "blue"} ${isSingle ? "is-single" : ""}`;
    card.innerHTML = `
      ${d.isUp ? `<span class="reveal-up-tag">UP</span>` : ""}
      ${d.qtyText ? `<span class="reveal-qty-pill">${d.qtyText}</span>` : ""}
      <img src="${d.sprite}?v=${ASSET_VER}" alt="${d.label || ""}" />
      <span class="reveal-name">${d.label || ""}</span>
    `;
    DOM.revealLootStage.appendChild(card);
  }
  if (DOM.revealStatusLine) DOM.revealStatusLine.textContent = statusText || "获得奖励";

  if (DOM.btnRevealAgain) {
    if (againCount === 1 || againCount === 10) {
      const todayStr = new Date().toISOString().slice(0, 10);
      const hasFree = saveData.supply_free_day !== todayStr;
      const tickets = saveData.gacha_tickets || 0;
      const singleCost = config.meta?.gacha_single_cost || 35;
      const tenCost = config.meta?.gacha_ten_cost || 315;
      DOM.btnRevealAgain.dataset.againCount = String(againCount);
      if (againCount === 1) {
        DOM.btnRevealAgain.textContent = hasFree ? "再抽一次 · 免费" : tickets >= 1 ? "再抽一次 · 1券" : `再抽一次 · ${singleCost}贝`;
        DOM.btnRevealAgain.disabled = !hasFree && tickets < 1 && (saveData.shells || 0) < singleCost;
      } else {
        DOM.btnRevealAgain.textContent = tickets >= 10 ? "再抽十次 · 10券" : `再抽十次 · ${tenCost}贝`;
        DOM.btnRevealAgain.disabled = tickets < 10 && (saveData.shells || 0) < tenCost;
      }
      DOM.btnRevealAgain.classList.remove("hidden");
    } else {
      DOM.btnRevealAgain.classList.add("hidden");
    }
  }
  DOM.gachaRevealModal.classList.remove("hidden");
}

function getDailySweepRemaining() {
  const todayStr = new Date().toISOString().slice(0, 10);
  const maxDaily = config?.meta?.idle_quick_sweep_daily || 3;
  const used = saveData.sweep_day === todayStr ? (saveData.sweep_used || 0) : 0;
  return Math.max(0, maxDaily - used);
}

function renderIdleRewardModalContent() {
  if (!DOM.idleRewardModal) return;
  const info = getIdleRewardInfo();
  const lvl = getActiveLevelDef();
  if (DOM.idleModalStage) DOM.idleModalStage.textContent = `第 ${lvl.level_id} 关 · ${lvl.name}`;
  if (DOM.idleModalElapsed) {
    const cap = config?.meta?.idle_max_cap || 120;
    DOM.idleModalElapsed.textContent = info.shells >= cap ? "挂机时间：已达到最长时间" : `挂机时间：已累计 ${info.elapsedText}`;
  }
  if (DOM.idleLootGrid) {
    const tiles = [];
    tiles.push({ sprite: "assets/shared/coin.png", qty: info.shells, cls: "rarity-gold" });
    if (info.shardPacks > 0) {
      tiles.push({ sprite: "assets/shared/sparkle_star.png", qty: `x${info.shardPacks}`, cls: "rarity-purple" });
    }
    if (info.totemCount > 0) {
      tiles.push({ sprite: "assets/shared/totem_blue.png", qty: info.totemCount, cls: "" });
    }
    DOM.idleLootGrid.innerHTML = tiles
      .map((t) => `<div class="idle-loot-tile ${t.cls}"><img src="${t.sprite}?v=${ASSET_VER}" alt="" /><span class="idle-loot-qty">${t.qty}</span></div>`)
      .join("");
  }
  const sweepLeft = getDailySweepRemaining();
  const sweepCost = config?.meta?.idle_quick_sweep_cost || 25;
  if (DOM.idleSweepBadge) DOM.idleSweepBadge.textContent = `x${sweepLeft}`;
  if (DOM.btnIdleSweep) DOM.btnIdleSweep.disabled = sweepLeft <= 0 || (saveData.shells || 0) < sweepCost;
  if (DOM.btnIdleCollect) {
    DOM.btnIdleCollect.disabled = info.shells <= 0 && info.shardPacks <= 0 && info.totemCount <= 0;
  }
}

function openIdleRewardModal() {
  if (!DOM.idleRewardModal) return;
  renderIdleRewardModalContent();
  DOM.idleRewardModal.classList.remove("hidden");
}

function claimIdleRewards() {
  const info = getIdleRewardInfo();
  if (info.shells <= 0 && info.shardPacks <= 0 && info.totemCount <= 0) return false;
  const drops = [];
  if (info.shells > 0) {
    saveData.shells = (saveData.shells || 0) + info.shells;
    drops.push({ sprite: "assets/shared/coin.png", qtyText: `+${info.shells}`, label: "珊瑚贝壳", rarity: "orange" });
  }
  for (let i = 0; i < info.shardPacks; i++) {
    const hid = ALL_TOWER_IDS[Math.floor(rand() * ALL_TOWER_IDS.length)];
    const def = getTowerDef(hid);
    const amt = 5 + Math.floor(rand() * 3);
    saveData.hero_shards[hid] = (saveData.hero_shards[hid] || 0) + amt;
    drops.push({ sprite: def.sprite, qtyText: `+${amt}`, label: def.name, rarity: def.rarity || "blue" });
  }
  if (info.totemCount > 0) {
    const tpls = config?.meta?.totem_templates || [];
    const tpl = tpls[Math.floor(rand() * tpls.length)];
    const rar = rand() < 0.35 ? "blue" : "green";
    saveData.totem_bag.push({ uid: saveData.next_totem_uid++, kind: tpl.kind, rarity: rar });
    drops.push({ sprite: tpl.sprite, qtyText: "x1", label: tpl.name, rarity: rar });
  }
  saveData.mine_last_ts = Date.now();
  persistSave();
  sound.playCoin();
  if (DOM.idleRewardModal) DOM.idleRewardModal.classList.add("hidden");
  openGachaRevealModal(`挂机巡逻收获（累计 ${info.elapsedText}）`, drops, 0);
  renderLobby();
  return true;
}

function performQuickSweep() {
  const todayStr = new Date().toISOString().slice(0, 10);
  const sweepCost = config?.meta?.idle_quick_sweep_cost || 25;
  if (getDailySweepRemaining() <= 0 || (saveData.shells || 0) < sweepCost) return;
  saveData.shells -= sweepCost;
  if (saveData.sweep_day !== todayStr) {
    saveData.sweep_day = todayStr;
    saveData.sweep_used = 0;
  }
  saveData.sweep_used += 1;

  const bonusShells = 45;
  saveData.shells += bonusShells;
  const h1 = ALL_TOWER_IDS[Math.floor(rand() * ALL_TOWER_IDS.length)];
  const h2 = ALL_TOWER_IDS[Math.floor(rand() * ALL_TOWER_IDS.length)];
  const d1 = getTowerDef(h1);
  const d2 = getTowerDef(h2);
  saveData.hero_shards[h1] = (saveData.hero_shards[h1] || 0) + 5;
  saveData.hero_shards[h2] = (saveData.hero_shards[h2] || 0) + 5;
  persistSave();
  sound.playUltimate();
  if (DOM.idleRewardModal) DOM.idleRewardModal.classList.add("hidden");
  openGachaRevealModal("快速巡逻收获！", [
    { sprite: "assets/shared/coin.png", qtyText: `+${bonusShells}`, label: "珊瑚贝壳", rarity: "orange" },
    { sprite: d1.sprite, qtyText: "+5", label: d1.name, rarity: d1.rarity || "blue" },
    { sprite: d2.sprite, qtyText: "+5", label: d2.name, rarity: d2.rarity || "blue" },
  ], 0);
  renderLobby();
}

function ensureDailyShopSlots(forceRefresh = false) {
  const todayStr = new Date().toISOString().slice(0, 10);
  const pool = config?.meta?.daily_shop_items || [];
  if (!forceRefresh && saveData.daily_shop_day === todayStr && Array.isArray(saveData.daily_shop_slots) && saveData.daily_shop_slots.length === 6) {
    return saveData.daily_shop_slots;
  }
  const slots = [];
  if (forceRefresh) {
    const ticketDeal = pool.find((p) => p.item_id === "ds_ticket_deal") || pool[0];
    if (ticketDeal) slots.push({ item_id: ticketDeal.item_id, bought: false });
    const rest = pool.filter((p) => p.item_id !== "ds_free_tickets" && p.item_id !== ticketDeal?.item_id);
    for (let i = rest.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [rest[i], rest[j]] = [rest[j], rest[i]];
    }
    for (let k = 0; k < 5 && k < rest.length; k++) {
      slots.push({ item_id: rest[k].item_id, bought: false });
    }
  } else {
    const freeSlot = pool.find((p) => p.item_id === "ds_free_tickets") || pool[0];
    if (freeSlot) slots.push({ item_id: freeSlot.item_id, bought: false });
    const rest = pool.filter((p) => p.item_id !== freeSlot?.item_id);
    for (let k = 0; k < 5 && k < rest.length; k++) {
      slots.push({ item_id: rest[k].item_id, bought: false });
    }
  }
  saveData.daily_shop_day = todayStr;
  saveData.daily_shop_slots = slots;
  persistSave();
  return slots;
}

function syncIdleTimerDisplay() {
  if (!DOM.idleTimerPill || !DOM.btnIdleClaim) return;
  const info = getIdleRewardInfo();
  DOM.idleTimerPill.textContent = `已累计 ${info.elapsedText}`;
  const bonusParts = [`待领 +${info.shells} 贝壳`];
  if (info.shardPacks > 0) bonusParts.push(`碎片x${info.shardPacks}`);
  if (info.totemCount > 0) bonusParts.push(`图腾x${info.totemCount}`);
  else bonusParts.push("每10分赠碎片");
  if (DOM.idleRewardSub) DOM.idleRewardSub.textContent = bonusParts.join(" · ");
  DOM.btnIdleClaim.textContent = "领取";
  DOM.btnIdleClaim.disabled = false;
  if (DOM.idleRewardModal && !DOM.idleRewardModal.classList.contains("hidden")) {
    renderIdleRewardModalContent();
  }
}

function performHeroGacha(pullCount) {
  const todayStr = new Date().toISOString().slice(0, 10);
  const singleCost = config.meta?.gacha_single_cost || 35;
  const tenCost = config.meta?.gacha_ten_cost || 315;
  const pityMax = config.meta?.gacha_pity_max || 30;
  const upIds = config.meta?.gacha_up_heroes || ["tower_lightning", "tower_blade"];
  const isFree = pullCount === 1 && saveData.supply_free_day !== todayStr;

  if (pullCount === 1) {
    if (isFree) {
      saveData.supply_free_day = todayStr;
    } else if ((saveData.gacha_tickets || 0) >= 1) {
      saveData.gacha_tickets -= 1;
    } else if ((saveData.shells || 0) >= singleCost) {
      saveData.shells -= singleCost;
    } else {
      return;
    }
  } else {
    if ((saveData.gacha_tickets || 0) >= 10) {
      saveData.gacha_tickets -= 10;
    } else if ((saveData.shells || 0) >= tenCost) {
      saveData.shells -= tenCost;
    } else {
      return;
    }
  }

  const drops = [];
  let hasHighRarity = false;
  let hasTotem = false;

  for (let i = 0; i < pullCount; i++) {
    saveData.gacha_pity = (saveData.gacha_pity || 0) + 1;
    const hitPity = saveData.gacha_pity >= pityMax;
    let heroId;
    let shardAmt;
    let isUp = false;

    if (hitPity) {
      saveData.gacha_pity = 0;
      heroId = upIds[Math.floor(rand() * upIds.length)];
      shardAmt = 25;
      isUp = true;
      hasHighRarity = true;
    } else {
      const forceHigh = pullCount === 10 && i === pullCount - 1 && !hasHighRarity;
      const rollUp = rand() < 0.36 || forceHigh;
      if (rollUp) {
        const hiPool = (config.towers || []).filter((t) => t.rarity === "orange" || t.rarity === "purple").map((t) => t.tower_id);
        heroId = rand() < 0.6 ? upIds[Math.floor(rand() * upIds.length)] : hiPool[Math.floor(rand() * hiPool.length)];
        shardAmt = forceHigh ? 12 + Math.floor(rand() * 4) : 8 + Math.floor(rand() * 5);
        isUp = upIds.includes(heroId);
        hasHighRarity = true;
      } else {
        heroId = ALL_TOWER_IDS[Math.floor(rand() * ALL_TOWER_IDS.length)];
        shardAmt = 5 + Math.floor(rand() * 4);
        isUp = upIds.includes(heroId);
      }
    }

    saveData.hero_shards[heroId] = (saveData.hero_shards[heroId] || 0) + shardAmt;
    const def = getTowerDef(heroId);
    drops.push({
      sprite: def.sprite,
      qtyText: hitPity ? `整卡+${shardAmt}` : `+${shardAmt}`,
      label: def.name,
      rarity: def.rarity || "blue",
      isUp,
    });

    const forceTotem = pullCount === 10 && i === pullCount - 1 && !hasTotem;
    if (forceTotem || rand() < (pullCount === 1 ? 0.45 : 0.25)) {
      const tpls = config.meta?.totem_templates || [];
      const tpl = tpls[Math.floor(rand() * tpls.length)];
      const rRoll = rand();
      const rar = rRoll < 0.12 ? "purple" : rRoll < 0.45 ? "blue" : "green";
      saveData.totem_bag.push({ uid: saveData.next_totem_uid++, kind: tpl.kind, rarity: rar });
      drops.push({
        sprite: tpl.sprite,
        qtyText: "x1",
        label: tpl.name,
        rarity: rar,
        isUp: rar === "purple",
      });
      hasTotem = true;
    }
  }

  persistSave();
  sound.playUltimate();
  openGachaRevealModal(
    `珊瑚秘藏开启！ · 距本期 UP 保底还差 ${pityMax - (saveData.gacha_pity || 0)} 抽`,
    drops,
    pullCount
  );
  renderLobby();
}

function getHeroUpgradeReq(towerId) {
  const lv = saveData.hero_levels?.[towerId] || 1;
  const shardReqs = config?.meta?.hero_shard_reqs || [10, 15, 22, 30, 40, 55, 75, 100, 130];
  const shellCosts = config?.meta?.hero_shell_costs || [20, 35, 55, 80, 110, 145, 185, 230, 280];
  return {
    lv,
    isMax: lv >= 10,
    shardsNeed: shardReqs[Math.min(lv - 1, shardReqs.length - 1)],
    shellsNeed: shellCosts[Math.min(lv - 1, shellCosts.length - 1)],
  };
}

function getEquippedTotemSlot(totemUid) {
  const sockets = saveData?.totem_presets?.[saveData?.active_lord_preset || 0] || {};
  for (const [slotId, uid] of Object.entries(sockets)) {
    if (uid === totemUid) return slotId;
  }
  return null;
}

function countAnyUpgradeableHeroes() {
  let n = 0;
  for (const tw of config?.towers || []) {
    const r = getHeroUpgradeReq(tw.tower_id);
    if (!r.isMax && (saveData.hero_shards?.[tw.tower_id] || 0) >= r.shardsNeed && (saveData.shells || 0) >= r.shellsNeed) n++;
  }
  return n;
}

function canMergeAnyTotems() {
  const counts = {};
  for (const t of saveData?.totem_bag || []) {
    if (getEquippedTotemSlot(t.uid) || t.rarity === "orange") continue;
    counts[t.rarity] = (counts[t.rarity] || 0) + 1;
    if (counts[t.rarity] >= 3) return t.rarity;
  }
  return null;
}

function getMilestoneStatus(lvlId, starReq) {
  const key = `${lvlId}_${starReq}`;
  const earned = saveData.stars_by_level?.[lvlId] || 0;
  const claimed = Boolean(saveData.milestone_claimed?.[key]);
  return { key, earned, ready: earned >= starReq && !claimed, claimed };
}

function openHeroDetailModal(towerId) {
  const def = getTowerDef(towerId);
  if (!def) return;
  const req = getHeroUpgradeReq(towerId);
  const shards = saveData.hero_shards?.[towerId] || 0;
  const pool = getActiveHeroPool();
  const isDeployed = pool.includes(towerId);
  const canUp = !req.isMax && shards >= req.shardsNeed && (saveData.shells || 0) >= req.shellsNeed;

  let swapHtml = "";
  if (!isDeployed) {
    swapHtml = `<div style="margin:8px 0 4px;font-size:11px;font-weight:900;">选择替换出战位：</div><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:5px;">`;
    pool.forEach((curId, sIdx) => {
      const curDef = getTowerDef(curId);
      swapHtml += `<button class="secondary-btn" data-swap-slot="${sIdx}" style="min-height:34px;font-size:10px;padding:3px;" type="button">换${curDef.name.slice(0, 2)}</button>`;
    });
    swapHtml += `</div>`;
  }

  DOM.heroDetailBody.innerHTML = `
    <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;">
      <img src="${def.sprite}?v=${ASSET_VER}" alt="${def.name}" style="width:54px;height:54px;object-fit:contain;background:#f5ead2;border:2px solid #3b2818;border-radius:12px;padding:3px;" />
      <div>
        <div style="font-size:15px;font-weight:900;">${def.name} (${def.shape_label}) · Lv.${req.lv}</div>
        <div style="font-size:11px;font-weight:800;color:#135a60;">${def.faction_label} · 碎片 ${shards}/${req.shardsNeed} · 攻击+${(req.lv - 1) * 10}%</div>
      </div>
    </div>
    <p class="modal-tip" style="margin-bottom:6px;">${def.star_buff_desc}<br/>${def.ultimate_name}：${def.ultimate_desc}</p>
    ${swapHtml}
    <div class="modal-actions">
      <button id="btn-hero-do-up" class="primary-btn" type="button" ${canUp ? "" : "disabled"}>${req.isMax ? "已满级" : `升阶 (${req.shardsNeed}片+${req.shellsNeed}贝)`}</button>
      <button id="btn-hero-detail-close" class="secondary-btn" type="button">关闭</button>
    </div>
  `;
  DOM.heroDetailModal.classList.remove("hidden");

  DOM.heroDetailBody.querySelector("#btn-hero-detail-close").addEventListener("click", () => {
    DOM.heroDetailModal.classList.add("hidden");
  });
  DOM.heroDetailBody.querySelector("#btn-hero-do-up").addEventListener("click", () => {
    sound.unlock();
    if (!canUp) return;
    saveData.hero_shards[towerId] -= req.shardsNeed;
    saveData.shells -= req.shellsNeed;
    saveData.hero_levels[towerId] = req.lv + 1;
    persistSave();
    sound.playLevelUp();
    openHeroDetailModal(towerId);
    renderLobby();
  });
  DOM.heroDetailBody.querySelectorAll("[data-swap-slot]").forEach((btn) => {
    btn.addEventListener("click", () => {
      sound.unlock();
      const sIdx = Number(btn.dataset.swapSlot);
      const pIdx = saveData.active_hero_preset || 0;
      saveData.hero_presets[pIdx][sIdx] = towerId;
      persistSave();
      sound.playPlace();
      DOM.heroDetailModal.classList.add("hidden");
      renderLobby();
    });
  });
}

function openTerritoryDrawer(kind) {
  const m = computeMetaBonuses();
  if (kind === "wall") {
    const lv = getWallCommonLv();
    const maxLv = WALL_UPGRADE_COSTS.length;
    const isMax = lv >= maxLv;
    const cost = getWallUpgradeCost(lv);
    const activeWall = getActiveWallId();
    const curReefs = saveData.reefs || 0;
    const renderWallCard = (wKey) => {
      const wd = WALL_DEFS[wKey];
      const isActive = activeWall === wKey;
      const isFrost = wKey === "frost";
      return `
        <div class="wall-card ${isActive ? "active" : ""} ${isFrost ? "is-frost" : "is-reef"}" data-testid="wall-card-${wKey}">
          <div class="wall-card-head">
            <span class="wall-card-name">${wd.name}</span>
            <span class="wall-card-tag">${wd.tag}</span>
          </div>
          <div class="wall-card-row"><strong>基础：</strong>${wd.baseDesc}</div>
          <div class="wall-card-row"><strong>连墙：</strong>${wd.linkDesc}</div>
          <div class="wall-card-row"><strong>支持兵种：</strong>${wd.heroName}</div>
          <button class="wall-card-switch ${isActive ? "is-using" : ""}" data-select-wall="${wKey}" data-testid="btn-select-wall-${wKey}" type="button" ${isActive ? "disabled" : ""}>${isActive ? "出战中" : `切换${wd.name}`}</button>
        </div>`;
    };
    DOM.territoryDrawerBody.innerHTML = `
      <h2 class="modal-title">海防城墙</h2>
      <div class="wall-upgrade-bar">
        <span>通用耐久 <strong>${(config.lord.fixed_wall_hp || 20) + m.wallHp}</strong>（Lv.${lv}/${maxLv} · 礁石 ${curReefs}）</span>
        <button id="btn-terr-wall-up" class="wall-up-btn" data-testid="btn-terr-wall-up" type="button" ${isMax || curReefs < cost ? "disabled" : ""}>${isMax ? "已满级" : `+2耐久 (${cost}礁石)`}</button>
      </div>
      <div class="wall-compare-grid">
        ${renderWallCard("frost")}
        ${renderWallCard("reef")}
      </div>
    `;
    DOM.territoryDrawer.classList.remove("hidden");
    DOM.territoryDrawerBody.querySelector("#btn-terr-wall-up").addEventListener("click", () => {
      if (isMax || (saveData.reefs || 0) < cost) return;
      saveData.reefs -= cost;
      saveData.wall_common_lv = lv + 1;
      persistSave();
      sound.playLevelUp();
      openTerritoryDrawer("wall");
      renderLobby();
    });
    DOM.territoryDrawerBody.querySelectorAll("[data-select-wall]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const wKey = btn.dataset.selectWall;
        if (!WALL_DEFS[wKey] || getActiveWallId() === wKey) return;
        saveData.active_wall_id = wKey;
        persistSave();
        sound.playPlace();
        openTerritoryDrawer("wall");
        renderLobby();
      });
    });
  } else if (kind === "mine") {
    const ms = getMineStats();
    const unitLabel = ms.route === "reefs" ? "礁石" : "贝壳";
    const activeSlot = Math.max(0, Math.min(1, state.mineSelectedSlot || 0));
    const slotIds = [ms.garrison[0] || null, ms.garrison[1] || null];
    const renderSlotHtml = (idx) => {
      const hid = slotIds[idx];
      const def = hid ? getTowerDef(hid) : null;
      const hr = def ? getMineHeroHourly(hid, ms.route) : 0;
      const isSpec = def ? isMineHeroSpecialty(hid, ms.route) : false;
      return `
        <button class="mine-slot-box ${activeSlot === idx ? "selected" : ""}" data-mine-slot="${idx}" data-testid="mine-slot-${idx}" type="button">
          ${def ? `<img src="${def.sprite}?v=${ASSET_VER}" alt="${def.name}" />` : ""}
          <div>
            <div style="font-size:11px;font-weight:900;color:#2b1a0e;">${def ? def.name : `驻守位 ${idx + 1}`}</div>
            <div style="font-size:9.5px;font-weight:800;color:${isSpec ? "#0891b2" : "#6b7280"};">${def ? `+${hr}${unitLabel}/时${isSpec ? " · 专精" : ""}` : "点选小兵驻守"}</div>
          </div>
        </button>`;
    };
    const slotCurrHero = slotIds[activeSlot];
    const slotCurrRate = slotCurrHero ? getMineHeroHourly(slotCurrHero, ms.route) : 0;
    const heroChipsHtml = ALL_TOWER_IDS.map((hid) => {
      const def = getTowerDef(hid);
      const isAssigned = slotIds.includes(hid);
      const hr = getMineHeroHourly(hid, ms.route);
      const isSpec = isMineHeroSpecialty(hid, ms.route);
      const delta = Math.round((hr - slotCurrRate) * 10) / 10;
      const deltaStr = isAssigned ? (isSpec ? "已驻守·专精" : "已驻守") : `${delta >= 0 ? "+" : ""}${delta}/时`;
      const deltaCls = !isAssigned && delta > 0 ? "mine-delta-pos" : !isAssigned && delta < 0 ? "mine-delta-neg" : "";
      return `
        <button class="mine-hero-chip ${isAssigned ? "is-assigned" : ""}" data-mine-hero="${hid}" data-testid="mine-hero-${hid}" type="button">
          <img src="${def.sprite}?v=${ASSET_VER}" alt="${def.name}" />
          <span>${def.name}</span>
          <span class="${deltaCls}">${deltaStr}</span>
        </button>`;
    }).join("");

    DOM.territoryDrawerBody.innerHTML = `
      <h2 class="modal-title">贝壳矿洞</h2>
      <div class="mine-route-tabs">
        <button class="mine-route-tab is-shells ${ms.route === "shells" ? "active" : ""}" data-mine-route="shells" data-testid="mine-route-shells" type="button">捞贝壳线路</button>
        <button class="mine-route-tab is-reefs ${ms.route === "reefs" ? "active" : ""}" data-mine-route="reefs" data-testid="mine-route-reefs" type="button">采礁石线路</button>
      </div>
      <div class="mine-stat-strip">
        <div class="mine-stat-cell"><strong>+${ms.hourlyRate}/时</strong><span>当前产量</span></div>
        <div class="mine-stat-cell"><strong>${ms.timeToFullText}</strong><span>仓满时间</span></div>
        <div class="mine-stat-cell"><strong>+${ms.pendingAmt} ${unitLabel}</strong><span>待领取 (满${ms.cap})</span></div>
      </div>
      <div class="mine-garrison-slots">${renderSlotHtml(0)}${renderSlotHtml(1)}</div>
      <div style="font-size:10px;font-weight:800;color:#6b7280;margin-bottom:4px;">点击小兵替换「驻守位 ${activeSlot + 1}」（不占用出战阵容）</div>
      <div class="mine-hero-grid">${heroChipsHtml}</div>
      <button id="btn-mine-collect" class="primary-btn" style="width:100%;" data-testid="btn-mine-collect" type="button" ${ms.pendingAmt <= 0 ? "disabled" : ""}>${ms.pendingAmt > 0 ? `收取 +${ms.pendingAmt} ${unitLabel}` : "开采中，暂无可领产出"}</button>
    `;
    DOM.territoryDrawer.classList.remove("hidden");
    DOM.territoryDrawerBody.querySelectorAll("[data-mine-route]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const r = btn.dataset.mineRoute === "reefs" ? "reefs" : "shells";
        if (saveData.mine_route === r) return;
        saveData.mine_route = r;
        persistSave();
        sound.playPlace();
        openTerritoryDrawer("mine");
        renderLobby();
      });
    });
    DOM.territoryDrawerBody.querySelectorAll("[data-mine-slot]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.mineSelectedSlot = Number(btn.dataset.mineSlot) || 0;
        openTerritoryDrawer("mine");
      });
    });
    DOM.territoryDrawerBody.querySelectorAll("[data-mine-hero]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const hid = btn.dataset.mineHero;
        const g = (saveData.mine_garrison || []).slice(0, 2);
        while (g.length < 2) g.push(null);
        const existingIdx = g.indexOf(hid);
        if (existingIdx !== -1 && existingIdx !== activeSlot) {
          g[existingIdx] = g[activeSlot];
        }
        g[activeSlot] = hid;
        saveData.mine_garrison = g.filter(Boolean);
        persistSave();
        sound.playPlace();
        openTerritoryDrawer("mine");
        renderLobby();
      });
    });
    DOM.territoryDrawerBody.querySelector("#btn-mine-collect").addEventListener("click", () => {
      if (ms.pendingAmt <= 0) return;
      if (ms.route === "reefs") saveData.reefs = (saveData.reefs || 0) + ms.pendingAmt;
      else saveData.shells = (saveData.shells || 0) + ms.pendingAmt;
      saveData.mine_last_ts = Date.now();
      persistSave();
      sound.playCoin();
      DOM.territoryDrawer.classList.add("hidden");
      openGachaRevealModal("矿洞收获", [{
        sprite: ms.route === "reefs" ? "assets/shared-kit/icons/diamond.png" : "assets/shared/coin.png",
        qtyText: `+${ms.pendingAmt}`,
        label: unitLabel,
        rarity: ms.route === "reefs" ? "blue" : "orange",
      }], 0);
      renderLobby();
    });
  } else if (kind === "records") {
    const totalKills = Object.values(saveData.bestiary_kills || {}).reduce((a, b) => a + b, 0);
    let rowsHtml = `<h2 class="modal-title">海岛战绩殿堂</h2><p class="modal-subtitle">累计击退海怪 ${totalKills} 只 · 总胜场 ${saveData.total_wins || 0}</p><div style="display:flex;flex-direction:column;gap:6px;">`;
    (config.levels || []).forEach((lv) => {
      const s = saveData.stars_by_level?.[lv.level_id] || 0;
      const t = saveData.best_time_by_level?.[lv.level_id] || 0;
      rowsHtml += `<div class="codex-card"><div class="codex-card-info"><div class="codex-card-title">第 ${lv.level_id} 关 · ${lv.name}</div><div class="codex-card-sub">最高 ${s} 星 · 最快 ${t > 0 ? formatDuration(t) : "--:--"}</div></div></div>`;
    });
    rowsHtml += `</div>`;
    DOM.territoryDrawerBody.innerHTML = rowsHtml;
    DOM.territoryDrawer.classList.remove("hidden");
  } else if (kind === "codex") {
    const claimAmt = config.meta?.bestiary_claim_shells || 20;
    let html = `<h2 class="modal-title">海域海怪图鉴 (${Object.keys(saveData.bestiary_kills || {}).length}/${(config.enemies || []).length})</h2><div style="max-height:330px;overflow-y:auto;display:flex;flex-direction:column;gap:6px;">`;
    (config.enemies || []).forEach((en) => {
      const kills = saveData.bestiary_kills?.[en.enemy_id] || 0;
      const claimed = Boolean(saveData.bestiary_claimed?.[en.enemy_id]);
      const canClaim = kills > 0 && !claimed;
      html += `
        <div class="codex-card">
          <img src="${en.sprite}?v=${ASSET_VER}" alt="${en.name}" />
          <div class="codex-card-info">
            <div class="codex-card-title">${en.name}</div>
            <div class="codex-card-sub">击退 ${kills} · ${en.desc || "海域海怪"}</div>
          </div>
          <button class="codex-action-btn ${claimed ? "claimed" : ""}" data-claim-en="${en.enemy_id}" type="button" ${!canClaim ? "disabled" : ""}>${claimed ? "已领" : canClaim ? `领 ${claimAmt}贝` : "未遭遇"}</button>
        </div>`;
    });
    html += `</div>`;
    DOM.territoryDrawerBody.innerHTML = html;
    DOM.territoryDrawer.classList.remove("hidden");
    DOM.territoryDrawerBody.querySelectorAll("[data-claim-en]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const eid = btn.dataset.claimEn;
        if (!eid || saveData.bestiary_claimed?.[eid] || !(saveData.bestiary_kills?.[eid] > 0)) return;
        saveData.bestiary_claimed[eid] = true;
        saveData.shells += claimAmt;
        persistSave();
        sound.playCoin();
        openTerritoryDrawer("codex");
        renderLobby();
      });
    });
  }
}

function renderLobby() {
  if (!config) return;
  const levelIds = (config.levels || []).map((l) => l.level_id);
  const maxStageId = Math.max(5, levelIds.length || 5);
  const maxTotalStars = maxStageId * 3;
  const totalStars = levelIds.reduce((acc, id) => acc + (saveData.stars_by_level?.[id] || 0), 0);
  const power = computeTotalPower();
  DOM.lobbyStarsVal.textContent = `${totalStars}/${maxTotalStars}`;
  DOM.lobbyShellsVal.textContent = String(saveData.shells || 0);
  if (DOM.lobbyReefsVal) DOM.lobbyReefsVal.textContent = String(saveData.reefs || 0);
  DOM.lobbyRankSub.textContent = `总战力 ${power}`;

  const unclaimedEnemies = getUnclaimedBestiaryCount();
  const mineReady = getMinePendingShells() >= 5;
  const heroReady = countAnyUpgradeableHeroes() > 0;
  const mergeReady = Boolean(canMergeAnyTotems());
  const msReady = levelIds.some((lid) => [1, 2, 3].some((sr) => getMilestoneStatus(lid, sr).ready));

  const todayStr = new Date().toISOString().slice(0, 10);
  const hasFreeSupply = saveData.supply_free_day !== todayStr;
  const singleCost = config.meta?.gacha_single_cost || 35;
  const tenCost = config.meta?.gacha_ten_cost || 315;
  const idleInfo = getIdleRewardInfo();
  const packs = config.meta?.chapter_packs || [];
  const hasBuyablePack = packs.some((pk) => !saveData.packs_bought?.[pk.pack_id] && isChapterPackUnlocked(pk) && (saveData.shells || 0) >= pk.cost_shells);
  const supplyReady =
    hasFreeSupply ||
    (saveData.gacha_tickets || 0) >= 1 ||
    idleInfo.shells >= 5 ||
    hasBuyablePack ||
    (saveData.shells || 0) >= singleCost;

  DOM.navDotCampaign.classList.toggle("hidden", !msReady);
  DOM.navDotHeroes.classList.toggle("hidden", !heroReady);
  DOM.navDotLord.classList.toggle("hidden", !mergeReady);
  DOM.navDotTerritory.classList.toggle("hidden", unclaimedEnemies === 0 && !mineReady);
  if (DOM.navDotSupply) DOM.navDotSupply.classList.toggle("hidden", !supplyReady);

  DOM.lobbyTabCampaign.classList.toggle("active", state.lobbyTab === "campaign");
  DOM.lobbyTabHeroes.classList.toggle("active", state.lobbyTab === "heroes");
  DOM.lobbyTabLord.classList.toggle("active", state.lobbyTab === "lord");
  DOM.lobbyTabTerritory.classList.toggle("active", state.lobbyTab === "territory");
  if (DOM.lobbyTabSupply) DOM.lobbyTabSupply.classList.toggle("active", state.lobbyTab === "supply");

  DOM.lobbyViewCampaign.classList.toggle("hidden", state.lobbyTab !== "campaign");
  DOM.lobbyViewHeroes.classList.toggle("hidden", state.lobbyTab !== "heroes");
  DOM.lobbyViewLord.classList.toggle("hidden", state.lobbyTab !== "lord");
  DOM.lobbyViewTerritory.classList.toggle("hidden", state.lobbyTab !== "territory");
  if (DOM.lobbyViewSupply) DOM.lobbyViewSupply.classList.toggle("hidden", state.lobbyTab !== "supply");

  const squad = getActiveHeroPool();

  if (state.lobbyTab === "campaign") {
    const lvl = getActiveLevelDef();
    const wavesCnt = (lvl.waves && lvl.waves.length) || config.waves.length;
    const miniIslandMap = {
      1: "assets/scenes/mini_island_1.png",
      2: "assets/scenes/mini_island_2.png",
      3: "assets/scenes/mini_island_3.png",
      4: "assets/scenes/mini_island_4.png",
      5: "assets/scenes/mini_island_5.png",
    };
    const bossSpriteMap = {
      1: "assets/items/enemy_boss.png",
      2: "assets/items/enemy_boss_tidal.png",
      3: "assets/items/enemy_boss_volcano.png",
      4: "assets/items/enemy_boss_abyss.png",
      5: "assets/items/enemy_boss_leviathan.png",
    };
    if (DOM.dioramaIslandImg) {
      DOM.dioramaIslandImg.src = `${miniIslandMap[lvl.level_id] || miniIslandMap[1]}?v=${ASSET_VER}`;
    }
    if (DOM.dioramaBossImg) {
      DOM.dioramaBossImg.src = `${bossSpriteMap[lvl.level_id] || bossSpriteMap[1]}?v=${ASSET_VER}`;
    }
    DOM.campaignStageTitle.textContent = `第 ${lvl.level_id} 关 · ${lvl.name}`;
    DOM.campaignStageBoss.textContent = `${wavesCnt}波 · 首领 ${lvl.boss_name}`;
    if (DOM.campaignPowerVal) DOM.campaignPowerVal.textContent = String(power);
    if (DOM.btnCampaignWall) {
      const wId = getActiveWallId();
      const wLv = getWallCommonLv();
      DOM.btnCampaignWall.textContent = `当前城墙：${WALL_DEFS[wId].name} Lv.${wLv} · 切换`;
      DOM.btnCampaignWall.classList.toggle("is-frost", wId === "frost");
      DOM.btnCampaignWall.classList.toggle("is-reef", wId === "reef");
    }

    const chestStyleMap = {
      1: { cls: "ms-purple", closedImg: "assets/shared/chest_purple_closed.png", openImg: "assets/shared/chest_purple.png", label: "1星紫宝箱" },
      2: { cls: "ms-orange", closedImg: "assets/shared/chest_orange_closed.png", openImg: "assets/shared/chest_orange.png", label: "2星橙宝箱" },
      3: { cls: "ms-red", closedImg: "assets/shared/chest_red_closed.png", openImg: "assets/shared/chest_red.png", label: "3星红宝箱" },
    };
    DOM.campaignMilestoneChests.innerHTML = "";
    [1, 2, 3].forEach((starReq) => {
      const ms = getMilestoneStatus(lvl.level_id, starReq);
      const cm = chestStyleMap[starReq];
      const chestImg = ms.claimed ? cm.openImg : cm.closedImg;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `ms-chest-btn ${cm.cls} ${ms.ready ? "ready" : ms.claimed ? "claimed" : ""}`;
      btn.dataset.testid = `ms-chest-${lvl.level_id}-${starReq}`;
      btn.setAttribute("aria-label", `${cm.label}${ms.claimed ? " 已领取" : ms.ready ? " 可领取" : ""}`);
      const starsHtml = Array.from(
        { length: starReq },
        () => `<img class="ms-star-ico" src="assets/shared/star.png?v=${ASSET_VER}" alt="星" />`
      ).join("");
      const badgeHtml = ms.ready
        ? `<span class="ms-ready-dot"></span>`
        : ms.claimed
        ? `<span class="ms-claimed-mark"></span>`
        : "";
      btn.innerHTML = `<img class="ms-chest-ico" src="${chestImg}?v=${ASSET_VER}" alt="${cm.label}" /><div class="ms-chest-stars">${starsHtml}</div>${badgeHtml}`;
      btn.addEventListener("click", () => {
        if (!ms.ready) return;
        sound.unlock();
        saveData.milestone_claimed[ms.key] = true;
        const shReward = 25 + starReq * 15;
        saveData.shells += shReward;
        const randHero = ALL_TOWER_IDS[Math.floor(rand() * ALL_TOWER_IDS.length)];
        const heroDef = getTowerDef(randHero);
        saveData.hero_shards[randHero] = (saveData.hero_shards[randHero] || 0) + 6;
        const drops = [
          { sprite: "assets/shared/coin.png", qtyText: `+${shReward}`, label: "珊瑚贝壳", rarity: "orange" },
          { sprite: heroDef.sprite, qtyText: "+6", label: heroDef.name, rarity: heroDef.rarity || "blue" },
        ];
        if (starReq >= 3) {
          saveData.gacha_tickets = (saveData.gacha_tickets || 0) + 1;
          drops.push({ sprite: "assets/shared-kit/icons/key.png", qtyText: "+1", label: "招募券", rarity: "purple", isUp: true });
        }
        persistSave();
        sound.playCoin();
        openGachaRevealModal(`第 ${lvl.level_id} 关 · ${starReq} 星里程碑宝箱开启！`, drops, 0);
        renderLobby();
      });
      DOM.campaignMilestoneChests.appendChild(btn);
    });
  } else if (state.lobbyTab === "heroes") {
    DOM.heroesPowerVal.textContent = String(power);
    const meta = computeMetaBonuses();
    const editing = Boolean(state.heroLineupEditing);
    const editSlot = Math.max(0, Math.min(3, state.heroEditSlot || 0));
    const slotHeroDef = getTowerDef(squad[editSlot]);
    if (DOM.btnHeroEditLineup) {
      DOM.btnHeroEditLineup.classList.toggle("active", editing);
      DOM.btnHeroEditLineup.textContent = editing ? "完成" : "上阵编辑";
    }
    DOM.heroesBuffBar.classList.toggle("is-editing", editing);
    DOM.heroesBuffBar.textContent = editing
      ? `正在替换 ${editSlot + 1}号位【${slotHeroDef?.name || ""}】，点下方备战英雄即可上阵`
      : `全军伤害 +${meta.allDmgPct}% · 暴击 +${meta.critPct}% · 攻速 +${meta.spdPct}%`;

    DOM.heroesTopPedestals.innerHTML = "";
    squad.forEach((tid, sIdx) => {
      const def = getTowerDef(tid);
      const lv = saveData.hero_levels?.[tid] || 1;
      const card = document.createElement("div");
      card.className = `pedestal-card${editing ? " is-editing" : ""}${editing && sIdx === editSlot ? " is-target" : ""}`;
      card.dataset.testid = `hero-pedestal-${sIdx}`;
      card.innerHTML = `
        ${editing ? `<span class="pedestal-slot-tag">${sIdx === editSlot ? "替换中" : `${sIdx + 1}号位`}</span>` : ""}
        <div class="pedestal-stage"><div class="pedestal-ring"></div><img src="${def.sprite}?v=${ASSET_VER}" alt="${def.name}" /></div>
        <span class="pedestal-name">${def.name} Lv.${lv}</span>
      `;
      card.addEventListener("click", () => {
        sound.unlock();
        if (editing) {
          state.heroEditSlot = sIdx;
          sound.playPlace();
          renderLobby();
        } else {
          openHeroDetailModal(tid);
        }
      });
      DOM.heroesTopPedestals.appendChild(card);
    });

    DOM.heroPresetPills.innerHTML = "";
    [0, 1, 2].forEach((pIdx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `preset-pill ${(saveData.active_hero_preset || 0) === pIdx ? "active" : ""}`;
      btn.textContent = String(pIdx + 1);
      btn.addEventListener("click", () => {
        saveData.active_hero_preset = pIdx;
        persistSave();
        sound.playPlace();
        renderLobby();
      });
      DOM.heroPresetPills.appendChild(btn);
    });

    DOM.heroesGrid.innerHTML = "";
    (config.towers || []).forEach((tw) => {
      const req = getHeroUpgradeReq(tw.tower_id);
      const shards = saveData.hero_shards?.[tw.tower_id] || 0;
      const pct = Math.min(100, Math.round((shards / Math.max(1, req.shardsNeed)) * 100));
      const canUp = shards >= req.shardsNeed && (saveData.shells || 0) >= req.shellsNeed;
      const deployedIdx = squad.indexOf(tw.tower_id);
      const deployed = deployedIdx >= 0;
      const card = document.createElement("div");
      card.className = `hero-card rarity-${tw.rarity || "blue"}${canUp ? " can-upgrade" : ""}${editing && !deployed ? " can-swap-in" : ""}`;
      card.dataset.testid = `hero-card-${tw.tower_id}`;
      const badgeHtml = editing
        ? deployed
          ? `<span class="hero-deploy-tag">${deployedIdx + 1}号位</span>`
          : `<span class="hero-swap-tag">点击上阵</span>`
        : deployed
        ? `<span class="hero-deploy-tag">出战中</span>`
        : "";
      card.innerHTML = `
        <span class="hero-shape-tag">${tw.shape_label}</span>
        ${badgeHtml}
        <img src="${tw.sprite}?v=${ASSET_VER}" alt="${tw.name}" />
        <div class="hero-card-name">${tw.name} Lv.${req.lv}</div>
        <div class="hero-shard-track">
          <div class="hero-shard-fill" style="width:${pct}%"></div>
          <span class="hero-shard-text">${shards}/${req.shardsNeed}</span>
        </div>
      `;
      card.addEventListener("click", () => {
        sound.unlock();
        if (editing) {
          const pIdx = saveData.active_hero_preset || 0;
          if (!Array.isArray(saveData.hero_presets?.[pIdx])) return;
          if (deployed) {
            if (deployedIdx !== editSlot) {
              const tmp = saveData.hero_presets[pIdx][editSlot];
              saveData.hero_presets[pIdx][editSlot] = tw.tower_id;
              saveData.hero_presets[pIdx][deployedIdx] = tmp;
              persistSave();
              sound.playPlace();
              renderLobby();
            } else {
              state.heroEditSlot = deployedIdx;
              renderLobby();
            }
          } else {
            saveData.hero_presets[pIdx][editSlot] = tw.tower_id;
            persistSave();
            sound.playPlace();
            renderLobby();
          }
        } else {
          openHeroDetailModal(tw.tower_id);
        }
      });
      DOM.heroesGrid.appendChild(card);
    });
  } else if (state.lobbyTab === "lord") {
    DOM.lordPowerVal.textContent = String(power);
    DOM.lordPresetPills.innerHTML = "";
    [0, 1, 2].forEach((pIdx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `preset-pill ${(saveData.active_lord_preset || 0) === pIdx ? "active" : ""}`;
      btn.textContent = `方案${pIdx + 1}`;
      btn.addEventListener("click", () => {
        saveData.active_lord_preset = pIdx;
        persistSave();
        sound.playPlace();
        renderLobby();
      });
      DOM.lordPresetPills.appendChild(btn);
    });

    const sockets = saveData.totem_presets?.[saveData.active_lord_preset || 0] || {};
    DOM.lordGearGrid.innerHTML = "";
    (config.meta?.gear_slots || []).forEach((gs) => {
      const lv = saveData.gear_levels?.[gs.slot_id] || 1;
      const sockUid = sockets[gs.slot_id];
      const sockTotem = sockUid ? saveData.totem_bag.find((x) => x.uid === sockUid) : null;
      const card = document.createElement("div");
      card.className = `gear-slot-card ${state.selectedGearSlot === gs.slot_id ? "selected" : ""}`;
      card.dataset.testid = `gear-slot-${gs.slot_id}`;
      card.innerHTML = `
        <img src="${gs.sprite}?v=${ASSET_VER}" alt="${gs.name}" />
        <span class="gear-lv-txt">${gs.name.slice(0, 2)} +${lv}</span>
        <div class="gear-sockets">
          <span class="socket-dot ${sockTotem ? sockTotem.rarity : ""}"></span>
        </div>
      `;
      card.addEventListener("click", () => {
        state.selectedGearSlot = gs.slot_id;
        renderLobby();
      });
      DOM.lordGearGrid.appendChild(card);
    });

    const minSlot = (config.meta?.gear_slots || []).reduce((best, gs) => {
      const cost = gs.base_cost + ((saveData.gear_levels?.[gs.slot_id] || 1) - 1) * 14;
      return !best || cost < best.cost ? { gs, cost } : best;
    }, null);
    if (minSlot) {
      DOM.btnGearUpgradeAll.textContent = `一键强化 (${minSlot.cost}贝)`;
      DOM.btnGearUpgradeAll.disabled = (saveData.shells || 0) < minSlot.cost;
    }

    DOM.btnBagTotems.classList.toggle("active", state.lordBagMode === "totems");
    DOM.btnBagGear.classList.toggle("active", state.lordBagMode === "gear");
    DOM.btnTotemMerge.disabled = !mergeReady;
    DOM.lordBagGrid.innerHTML = "";
    if (state.lordBagMode === "totems") {
      const tpls = config.meta?.totem_templates || [];
      (saveData.totem_bag || []).forEach((t) => {
        const tpl = tpls.find((x) => x.kind === t.kind) || tpls[0];
        const eqSlot = getEquippedTotemSlot(t.uid);
        const val = tpl.values?.[t.rarity] || 0;
        const cell = document.createElement("div");
        cell.className = `totem-cell rarity-${t.rarity}`;
        cell.dataset.testid = `totem-cell-${t.uid}`;
        cell.innerHTML = `
          <img src="${tpl.sprite}?v=${ASSET_VER}" alt="${tpl.name}" />
          <span class="totem-cell-lbl">${tpl.desc_tpl.replace("{v}", val)}</span>
          <span class="totem-status-badge ${eqSlot ? "is-eq" : "is-idle"}">${eqSlot ? "已镶嵌" : "点按镶嵌"}</span>
        `;
        cell.addEventListener("click", () => {
          sound.unlock();
          const pIdx = saveData.active_lord_preset || 0;
          if (eqSlot) {
            saveData.totem_presets[pIdx][eqSlot] = null;
          } else {
            saveData.totem_presets[pIdx][state.selectedGearSlot] = t.uid;
          }
          persistSave();
          sound.playPlace();
          renderLobby();
        });
        DOM.lordBagGrid.appendChild(cell);
      });
    } else {
      (config.meta?.gear_slots || []).forEach((gs) => {
        const lv = saveData.gear_levels?.[gs.slot_id] || 1;
        const cell = document.createElement("div");
        cell.className = "totem-cell rarity-blue";
        cell.innerHTML = `
          <img src="${gs.sprite}?v=${ASSET_VER}" alt="${gs.name}" />
          <span class="totem-cell-lbl">${gs.name} Lv.${lv}</span>
          <span class="totem-status-badge is-idle">+${(lv - 1) * gs.per_lv} 词条</span>
        `;
        DOM.lordBagGrid.appendChild(cell);
      });
    }
  } else if (state.lobbyTab === "territory") {
    const wId = getActiveWallId();
    const wLv = getWallCommonLv();
    const wCost = getWallUpgradeCost(wLv);
    const ms = getMineStats();
    const seenCnt = Object.keys(saveData.bestiary_kills || {}).length;
    const totalMaxStars = ((config.levels || []).length || 5) * 3;
    const missingStars = Math.max(0, totalMaxStars - totalStars);
    DOM.pinWallSub.textContent = wCost > 0 && (saveData.reefs || 0) >= wCost ? "可升级" : `${WALL_DEFS[wId].name} Lv.${wLv}`;
    DOM.pinMineSub.textContent = ms.pendingAmt >= 3 ? "可领取" : ms.garrison.length < 2 ? "可派驻" : (ms.route === "reefs" ? "采礁中" : "采贝中");
    DOM.pinMineDot.classList.toggle("hidden", ms.pendingAmt < 3);
    DOM.pinRecordsSub.textContent = missingStars > 0 ? `缺 ${missingStars} 星` : "全满星";
    DOM.pinCodexSub.textContent = unclaimedEnemies > 0 ? `发现 ${unclaimedEnemies} 张` : `${seenCnt}/${(config.enemies || []).length} 已收`;
    DOM.pinCodexDot.classList.toggle("hidden", unclaimedEnemies === 0);
  } else if (state.lobbyTab === "supply") {
    syncIdleTimerDisplay();

    if (packs.length > 0) {
      if (state.shopPackIndex < 0 || state.shopPackIndex >= packs.length) {
        state.shopPackIndex = 0;
      }
      const pk = packs[state.shopPackIndex];
      const bought = Boolean(saveData.packs_bought?.[pk.pack_id]);
      const unlocked = isChapterPackUnlocked(pk);
      const canBuy = !bought && unlocked && (saveData.shells || 0) >= pk.cost_shells;

      if (DOM.packValueRibbon) DOM.packValueRibbon.textContent = pk.value_tag || "超值";
      if (DOM.packTitle) DOM.packTitle.textContent = pk.title;
      if (DOM.packBossImg) DOM.packBossImg.src = `${pk.boss_sprite}?v=${ASSET_VER}`;

      if (DOM.packItemsRow) {
        const heroDef = getTowerDef(pk.hero_id);
        const totemTpl = (config.meta?.totem_templates || []).find((t) => t.kind === pk.totem_kind) || config.meta?.totem_templates?.[0];
        const slots = [
          { cls: "", img: "assets/shared-kit/icons/key.png", qty: `券x${pk.tickets}` },
          { cls: "purple", img: heroDef.sprite, qty: `碎片x${pk.hero_shards}` },
          { cls: "blue", img: totemTpl?.sprite || "assets/shared/totem_blue.png", qty: `${RARITY_NAMES[pk.totem_rarity] || "蓝"}图腾` },
          { cls: "", img: "assets/shared/coin.png", qty: `返${pk.bonus_shells}贝` },
        ];
        DOM.packItemsRow.innerHTML = slots
          .map((s) => `<div class="pack-slot ${s.cls}"><img src="${s.img}?v=${ASSET_VER}" alt="" /><span class="pack-qty">${s.qty}</span></div>`)
          .join("");
      }

      if (DOM.packCondText) {
        DOM.packCondText.textContent = bought
          ? `第 ${pk.chapter} 章已购`
          : !unlocked
          ? `通关第 ${pk.chapter - 1} 关解锁`
          : `第 ${pk.chapter} 章特惠 · 限购 1 次`;
      }
      if (DOM.btnPackBuy) {
        DOM.btnPackBuy.textContent = bought ? "已售罄" : !unlocked ? "未解锁" : `${pk.cost_shells} 贝壳购`;
        DOM.btnPackBuy.disabled = !canBuy;
      }
    }

    const pityMax = config.meta?.gacha_pity_max || 30;
    const pityCur = Math.min(pityMax, saveData.gacha_pity || 0);
    if (DOM.gachaPityFill) DOM.gachaPityFill.style.width = `${Math.round((pityCur / pityMax) * 100)}%`;
    if (DOM.gachaPityText) DOM.gachaPityText.textContent = `${pityCur} / ${pityMax}`;
    if (DOM.shopTicketsVal) DOM.shopTicketsVal.textContent = String(saveData.gacha_tickets || 0);

    if (DOM.upHeroesGrid) {
      const upIds = config.meta?.gacha_up_heroes || ["tower_lightning", "tower_blade"];
      const ordered = [...(config.towers || [])].sort((a, b) => {
        const aUp = upIds.includes(a.tower_id) ? 0 : 1;
        const bUp = upIds.includes(b.tower_id) ? 0 : 1;
        return aUp - bUp;
      });
      DOM.upHeroesGrid.innerHTML = "";
      for (const tw of ordered) {
        const isUp = upIds.includes(tw.tower_id);
        const card = document.createElement("div");
        card.className = `up-hero-card rarity-${tw.rarity || "blue"}`;
        card.innerHTML = `${isUp ? `<span class="up-badge">UP</span>` : ""}<img src="${tw.sprite}?v=${ASSET_VER}" alt="${tw.name}" /><span class="up-hero-name">${tw.name}</span>`;
        card.addEventListener("click", () => {
          sound.unlock();
          openHeroDetailModal(tw.tower_id);
        });
        DOM.upHeroesGrid.appendChild(card);
      }
    }

    const tickets = saveData.gacha_tickets || 0;
    if (DOM.btnGachaOne) {
      DOM.btnGachaOne.textContent = hasFreeSupply ? "单抽 · 每日免费" : tickets >= 1 ? "单抽 · 消耗1券" : `单抽 · ${singleCost}贝`;
      DOM.btnGachaOne.disabled = !hasFreeSupply && tickets < 1 && (saveData.shells || 0) < singleCost;
    }
    if (DOM.btnGachaTen) {
      DOM.btnGachaTen.textContent = tickets >= 10 ? "十连抽 · 10券" : `十连抽 · ${tenCost}贝`;
      DOM.btnGachaTen.disabled = tickets < 10 && (saveData.shells || 0) < tenCost;
    }

    if (DOM.dailyShopGrid) {
      const slots = ensureDailyShopSlots(false);
      const pool = config.meta?.daily_shop_items || [];
      DOM.dailyShopGrid.innerHTML = "";
      slots.forEach((sl, idx) => {
        const defItem = pool.find((p) => p.item_id === sl.item_id);
        if (!defItem) return;
        let iconSprite = defItem.sprite || "assets/shared/coin.png";
        if (defItem.kind === "shards") {
          iconSprite = getTowerDef(defItem.hero_id).sprite;
        } else if (defItem.kind === "totem") {
          const tTpl = (config.meta?.totem_templates || []).find((t) => t.kind === defItem.totem_kind);
          if (tTpl) iconSprite = tTpl.sprite;
        }
        const isFreeItem = defItem.cost_shells <= 0;
        const card = document.createElement("button");
        card.type = "button";
        card.className = `daily-item-card rarity-${defItem.rarity || "blue"} ${sl.bought ? "sold" : ""}`;
        card.dataset.testid = `daily-item-${idx}`;
        card.disabled = Boolean(sl.bought);
        card.innerHTML = `
          ${defItem.discount && !sl.bought ? `<span class="daily-item-discount">${defItem.discount}</span>` : ""}
          ${isFreeItem && !sl.bought ? `<span class="daily-item-dot"></span>` : ""}
          <div class="daily-item-name">${defItem.name}</div>
          <div class="daily-item-icon-box">
            <img src="${iconSprite}?v=${ASSET_VER}" alt="${defItem.name}" />
            <span class="daily-item-qty">${defItem.amount}</span>
          </div>
          <div class="daily-item-price ${isFreeItem && !sl.bought ? "is-free" : ""}">
            ${sl.bought ? "已售罄" : isFreeItem ? "免费" : `<img src="assets/shared/coin.png?v=${ASSET_VER}" alt="" /><span>${defItem.cost_shells}</span>`}
          </div>
        `;
        card.addEventListener("click", () => {
          if (sl.bought) return;
          if ((saveData.shells || 0) < defItem.cost_shells) {
            showToast(`贝壳不足，需要 ${defItem.cost_shells} 贝壳`);
            return;
          }
          sound.unlock();
          saveData.shells -= defItem.cost_shells;
          sl.bought = true;
          const drops = [];
          if (defItem.kind === "tickets") {
            saveData.gacha_tickets = (saveData.gacha_tickets || 0) + defItem.amount;
            drops.push({ sprite: iconSprite, qtyText: `+${defItem.amount}`, label: "招募券", rarity: "purple" });
          } else if (defItem.kind === "shards") {
            saveData.hero_shards[defItem.hero_id] = (saveData.hero_shards[defItem.hero_id] || 0) + defItem.amount;
            drops.push({ sprite: iconSprite, qtyText: `+${defItem.amount}`, label: getTowerDef(defItem.hero_id).name, rarity: defItem.rarity || "blue" });
          } else if (defItem.kind === "totem") {
            const rar = defItem.totem_rarity || "green";
            saveData.totem_bag.push({ uid: saveData.next_totem_uid++, kind: defItem.totem_kind, rarity: rar });
            drops.push({ sprite: iconSprite, qtyText: "x1", label: defItem.name, rarity: rar });
          }
          persistSave();
          sound.playCoin();
          openGachaRevealModal("每日商店购买成功！", drops, 0);
          renderLobby();
        });
        DOM.dailyShopGrid.appendChild(card);
      });
    }
    const refCost = config.meta?.daily_shop_refresh_cost || 25;
    if (DOM.btnDailyRefresh) {
      DOM.btnDailyRefresh.textContent = `${refCost}贝 刷新`;
      DOM.btnDailyRefresh.disabled = (saveData.shells || 0) < refCost;
    }
  }
}

function gotoScene(name) {
  closeAllModals();
  closeSpotPopover();
  DOM.pauseMiniBar.classList.add("hidden");
  DOM.lobbyScreen.classList.add("hidden");
  if (name === "lobby") {
    openLobby();
  } else if (name === "win") {
    state.waveIndex = getActiveWaves().length - 1;
    state.killsTotal = Math.max(state.killsTotal, 75);
    for (const e of config.enemies) {
      state.killsByEnemy[e.enemy_id] = (state.killsByEnemy[e.enemy_id] || 0) + 1;
    }
    triggerVictory();
  } else if (name === "fail") {
    state.lives = 0;
    triggerDefeat();
  } else if (name === "figures") {
    state.scene = "figures";
    state.paused = true;
    renderFiguresOverlay();
  } else if (/^level_[1-5]$/.test(name)) {
    const lid = Number(name.split("_")[1]) || 1;
    resetGame({ levelId: lid });
    pickOpeningLordBuff(0);
    state.paused = false;
  } else if (name === "level") {
    state.scene = "gameplay";
    if (state.phase === "LORD_PICK") pickOpeningLordBuff(0);
    state.paused = false;
  } else {
    state.scene = "gameplay";
    if (state.phase === "VICTORY" || state.phase === "DEFEAT") resetGame();
    else state.paused = false;
  }
}

function renderFiguresOverlay() {
  const items = [
    { name: "珊瑚岛守卫领主", src: "assets/items/lord_guardian.png" },
    { name: "箭系 · 疾风游侠 (1x1)", src: "assets/items/tower_arrow.png" },
    { name: "火系 · 熔岩火炮 (2x1)", src: "assets/items/tower_cannon.png" },
    { name: "冰系 · 寒霜祭司 (1x1)", src: "assets/items/tower_frost.png" },
    { name: "盾系 · 潮汐铁卫 (1x2)", src: "assets/items/tower_shield.png" },
    { name: "电系 · 电鳗术士 (1x1)", src: "assets/items/tower_lightning.png" },
    { name: "刃系 · 珊瑚剑卫 (1x1)", src: "assets/items/tower_blade.png" },
    { name: "软泥水母", src: "assets/items/enemy_slime.png" },
    { name: "疾跑寄居蟹", src: "assets/items/enemy_runner.png" },
    { name: "铁壳大海龟", src: "assets/items/enemy_armored.png" },
    { name: "暗潮毒章", src: "assets/items/enemy_squid.png" },
    { name: "熔岩晶兽", src: "assets/items/enemy_lava.png" },
    { name: "精英·深海棘刺蟹将", src: "assets/items/enemy_elite.png" },
    { name: "1关首领·巨螯蟹王", src: "assets/items/enemy_boss.png" },
    { name: "2关首领·潮汐沉船蟹皇", src: "assets/items/enemy_boss_tidal.png" },
    { name: "3关首领·熔火深渊蟹皇", src: "assets/items/enemy_boss_volcano.png" },
  ];
  DOM.figuresGrid.innerHTML = "";
  for (const it of items) {
    const card = document.createElement("div");
    card.className = "figure-card";
    card.innerHTML = `<img src="${it.src}?v=${ASSET_VER}" alt="${it.name}" /><span>${it.name}</span>`;
    DOM.figuresGrid.appendChild(card);
  }
  DOM.figuresOverlay.classList.remove("hidden");
}

// --- 慢速扩格升级 ---
function gainXp(amount) {
  const b = getLordBuffNumbers();
  state.xp += Math.round(amount * (b.xpGainMult || 1));
  let need = getXpNeededForLevel(state.lordLevel);
  while (state.xp >= need) {
    state.xp -= need;
    state.lordLevel += 1;
    need = getXpNeededForLevel(state.lordLevel);

    const chancePct = Math.round(getTwoStarChance() * 100);
    const nextUnlockSpot =
      state.spots.find((s) => !s.unlocked && s.unlockLevel === state.lordLevel) ||
      state.spots.find((s) => !s.unlocked);
    const unlockedCount = state.spots.filter((s) => s.unlocked).length;

    if (nextUnlockSpot) {
      nextUnlockSpot.unlocked = true;
      state.fxRings.push({ x: nextUnlockSpot.x, y: nextUnlockSpot.y, maxR: 1.4, color: "#34d399", life: 0.65, maxLife: 0.65 });
      pushPopText(nextUnlockSpot.x, nextUnlockSpot.y - 0.35, "扩包+1格", "#10b981");
      showSurgeBanner(`领主 Lv.${state.lordLevel} · 背包扩至 ${unlockedCount + 1}/18格 · 2星率 ${chancePct}%`, false, 2.2);
    } else {
      state.gold += 20;
      showSurgeBanner(`领主 Lv.${state.lordLevel} · 2星率 ${chancePct}% · +20币`, false, 2.0);
    }
    sound.playLevelUp();
  }
}

// --- 3 联滚动老虎机抽签 ---
function pickEqualRandomTowerId(onlyDpsFallback = false) {
  const pool = getActiveHeroPool();
  const dpsPool = pool.filter((id) => id !== "tower_frost");
  if (onlyDpsFallback && dpsPool.length > 0) return dpsPool[Math.floor(rand() * dpsPool.length)];
  return pool[Math.floor(rand() * pool.length)];
}

function createDrawUnitData(towerId, level, invested) {
  const def = getTowerDef(towerId);
  return {
    uid: state.nextUid++,
    tower_id: towerId,
    level: level || 1,
    w: def.shape_w || 1,
    h: def.shape_h || 1,
    invested: invested || 40,
  };
}

function resetSlotReelsVisual() {
  DOM.slotReels.forEach((el) => {
    el.className = "slot-reel";
    el.innerHTML = `<span class="reel-q">?</span>`;
  });
}

function renderReelCell(reelIdx, towerId, mode = "idle") {
  const el = DOM.slotReels[reelIdx];
  if (!el) return;
  const def = getTowerDef(towerId);
  if (!def) return;
  el.className = `slot-reel ${mode === "spin" ? "spinning" : mode === "winner" ? "winner" : ""}`;
  el.innerHTML = `<img src="${def.sprite}?v=${ASSET_VER}" alt="${def.name}" /><span class="reel-shape">${def.shape_label}</span>`;
}

function startSlotMachineSpin(instant = false) {
  if (state.phase === "LORD_PICK" || state.phase === "VICTORY" || state.phase === "DEFEAT" || state.paused) {
    return false;
  }
  if (state.slotSpin) return false;

  const emptyIdx = state.drawTray.findIndex((s) => s === null);
  if (emptyIdx === -1) {
    showToast("暂存槽 4 格已满，先拖入背包或 2 合 1 升星");
    return false;
  }
  const cost = getSummonCost();
  if (state.gold < cost) {
    showToast(`银币还差 ${cost - state.gold}，击杀海怪积累`);
    return false;
  }

  state.gold -= cost;
  state.summonCount += 1;

  const pityLimit = config.economy.dps_pity_threshold || 3;
  const forceDps = state.pityCount >= pityLimit;
  const r0 = pickEqualRandomTowerId(false);
  const r1 = pickEqualRandomTowerId(forceDps);
  const r2 = pickEqualRandomTowerId(false);

  let finalTowerId = r1;
  let matchType = "single"; // single | pair | jackpot
  let winIdx = 1;
  if (r0 === r1 && r1 === r2) {
    finalTowerId = r1;
    matchType = "jackpot";
  } else if (r0 === r1 || r0 === r2) {
    finalTowerId = r0;
    matchType = "pair";
    winIdx = r0 === r1 ? 0 : 2;
  } else if (r1 === r2) {
    finalTowerId = r1;
    matchType = "pair";
    winIdx = 1;
  }

  if (finalTowerId === "tower_frost") state.pityCount += 1;
  else state.pityCount = 0;

  const twoStarChance = getTwoStarChance();
  let level = twoStarChance > 0 && rand() < twoStarChance ? 2 : 1;
  if (matchType === "jackpot") {
    level = Math.min(3, level + 1);
  }

  state.slotSpin = {
    elapsed: 0,
    duration: 0.66,
    reels: [r0, r1, r2],
    stopTimes: [0.24, 0.45, 0.66],
    stopped: [false, false, false],
    finalTowerId,
    finalLevel: level,
    matchType,
    winIdx,
    cost,
    drawIdx: emptyIdx,
    tickClock: 0,
  };

  sound.playSummon();
  DOM.btnSummon.classList.add("pulled");
  setTimeout(() => DOM.btnSummon.classList.remove("pulled"), 240);
  if (state.summonCount >= 2) markOnboardingProgress();
  if (instant) {
    advanceSlotSpin(1.0);
  } else {
    syncHud();
  }
  return true;
}

function advanceSlotSpin(dt) {
  const sp = state.slotSpin;
  if (!sp) return;
  sp.elapsed += dt;
  sp.tickClock += dt;

  const shouldStep = sp.tickClock >= 0.06;
  if (shouldStep) sp.tickClock = 0;

  for (let i = 0; i < 3; i++) {
    if (sp.elapsed >= sp.stopTimes[i]) {
      if (!sp.stopped[i]) {
        sp.stopped[i] = true;
        renderReelCell(i, sp.reels[i], "stopped");
      }
    } else if (shouldStep) {
      const pool = getActiveHeroPool();
      const randId = pool[Math.floor(rand() * pool.length)];
      renderReelCell(i, randId, "spin");
    }
  }

  if (sp.elapsed >= sp.duration) {
    for (let i = 0; i < 3; i++) {
      const isWin = sp.matchType === "jackpot" || (sp.matchType === "pair" && sp.reels[i] === sp.finalTowerId) || (sp.matchType === "single" && i === 1);
      renderReelCell(i, sp.reels[i], isWin ? "winner" : "stopped");
    }
    state.drawTray[sp.drawIdx] = createDrawUnitData(sp.finalTowerId, sp.finalLevel, sp.cost);
    if (sp.matchType === "jackpot") {
      sound.playUltimate();
    } else if (sp.finalLevel >= 2) {
      sound.playMerge();
    } else if (sp.matchType === "pair") {
      sound.playPlace();
    }
    state.slotSpin = null;
    syncHud();
    renderDrawTray();
  }
}

// --- 6x3 背包上阵、搬移、暂存替换与同种同星随机 2 合 1 ---
function findAnySpotForShape(w, h) {
  const rows = config.map.grid_rows || 3;
  const cols = config.map.grid_cols || 6;
  for (let r = 0; r <= rows - h; r++) {
    for (let c = 0; c <= cols - w; c++) {
      if (canPlaceFootprint(w, h, r, c)) return { r, c, valid: true };
    }
  }
  return { r: 0, c: 0, valid: false };
}

function resolveRandomEvolveOnBoard(targetUnit, consumedUnit, anchorR, anchorC, freedDrawIdx = null) {
  const newLevel = targetUnit.level + 1;
  state.placedUnits = state.placedUnits.filter(
    (u) => u.uid !== targetUnit.uid && (!consumedUnit || u.uid !== consumedUnit.uid)
  );
  syncCellOccupancy();
  if (freedDrawIdx !== null) state.drawTray[freedDrawIdx] = null;

  const hasFreeTray = state.drawTray.some((s) => s === null);
  const candidates = getActiveHeroPool().filter((tid) => {
    if (hasFreeTray) return true;
    const d = getTowerDef(tid);
    return findAnySpotForShape(d.shape_w || 1, d.shape_h || 1).valid;
  });
  const pool = candidates.length > 0 ? candidates : [targetUnit.tower_id];
  const evolvedId = pool[Math.floor(rand() * pool.length)];
  const def = getTowerDef(evolvedId);
  const ew = def.shape_w || 1;
  const eh = def.shape_h || 1;
  const investedSum = targetUnit.invested + (consumedUnit ? consumedUnit.invested : 0);

  let snap = smartAnchorForDrop(ew, eh, anchorR, anchorC);
  if (!snap.valid) snap = findAnySpotForShape(ew, eh);

  if (snap.valid) {
    const evolved = {
      uid: state.nextUid++,
      tower_id: evolvedId,
      level: newLevel,
      w: ew,
      h: eh,
      anchorR: snap.r,
      anchorC: snap.c,
      invested: investedSum,
      cd: 0,
      ultCd: Math.round(((getTowerDef(evolvedId)?.ultimate_cd_levels?.[newLevel - 1] || 8.0) * 0.45) * 10) / 10,
      ultFreezeTimer: 0,
      paralyzeTimer: 0,
      recoil: 1,
      attackCount: 0,
      damageDealt: (targetUnit.damageDealt || 0) + (consumedUnit?.damageDealt || 0),
      kills: (targetUnit.kills || 0) + (consumedUnit?.kills || 0),
    };
    state.placedUnits.push(evolved);
    syncCellOccupancy();
    const center = getUnitCenterGrid(evolved);
    onUnitMergedFx(center.x, center.y, evolved);
    return true;
  }

  const traySlot = freedDrawIdx !== null ? freedDrawIdx : state.drawTray.findIndex((s) => s === null);
  if (traySlot >= 0) {
    state.drawTray[traySlot] = createDrawUnitData(evolvedId, newLevel, investedSum);
    sound.playMerge();
    showToast(`随机进化出 ${newLevel}星 ${def.name} (${def.shape_label})，当前背包放不下已存入暂存位`);
    return true;
  }
  return false;
}

function deployDrawToCell(drawIdx, hitR, hitC) {
  const unit = state.drawTray[drawIdx];
  if (!unit) return false;

  // 1. 同种同星 2 合 1 -> 变成高 1 星的随机兵种
  const targetUnit = findPlacedUnitAtRC(hitR, hitC);
  if (targetUnit && targetUnit.tower_id === unit.tower_id && targetUnit.level === unit.level && targetUnit.level < 4) {
    resolveRandomEvolveOnBoard(targetUnit, unit, targetUnit.anchorR, targetUnit.anchorC, drawIdx);
    state.selectedDrawIdx = null;
    syncHud();
    renderDrawTray();
    return true;
  }

  // 2. 若落点在已上阵单位上且尺寸合适，直接替换上阵、原单位自动回暂存位
  if (targetUnit) {
    const swapSnap = smartAnchorForDrop(unit.w, unit.h, hitR, hitC, targetUnit.uid);
    if (swapSnap.valid) {
      const oldDef = getTowerDef(targetUnit.tower_id);
      state.drawTray[drawIdx] = {
        uid: targetUnit.uid,
        tower_id: targetUnit.tower_id,
        level: targetUnit.level,
        w: targetUnit.w,
        h: targetUnit.h,
        invested: targetUnit.invested,
      };
      state.placedUnits = state.placedUnits.filter((u) => u.uid !== targetUnit.uid);
      state.placedUnits.push({
        uid: unit.uid,
        tower_id: unit.tower_id,
        level: unit.level,
        w: unit.w,
        h: unit.h,
        anchorR: swapSnap.r,
        anchorC: swapSnap.c,
        invested: unit.invested,
        cd: 0,
        ultCd: Math.round(((getTowerDef(unit.tower_id)?.ultimate_cd_levels?.[unit.level - 1] || 8.0) * 0.45) * 10) / 10,
        ultFreezeTimer: 0,
        paralyzeTimer: 0,
        recoil: 1,
        attackCount: 0,
        damageDealt: 0,
        kills: 0,
      });
      syncCellOccupancy();
      state.selectedDrawIdx = null;
      sound.playPlace();
      showToast(`已替换上阵，原【${oldDef.name}】自动回到暂存位`);
      markOnboardingProgress();
      syncHud();
      renderDrawTray();
      return true;
    }
    showToast(`此处空间放不下 ${unit.w}x${unit.h} 替换【${getTowerDef(targetUnit.tower_id).name}】`);
    return false;
  }

  // 3. 放入空背包格
  const snap = smartAnchorForDrop(unit.w, unit.h, hitR, hitC);
  if (!snap.valid) {
    showToast(`此处放不下 ${unit.w}x${unit.h} 阵型（需相邻空闲已解锁格）`);
    return false;
  }

  const placed = {
    uid: unit.uid,
    tower_id: unit.tower_id,
    level: unit.level,
    w: unit.w,
    h: unit.h,
    anchorR: snap.r,
    anchorC: snap.c,
    invested: unit.invested,
    cd: 0,
    ultCd: Math.round(((getTowerDef(unit.tower_id)?.ultimate_cd_levels?.[unit.level - 1] || 8.0) * 0.45) * 10) / 10,
    ultFreezeTimer: 0,
    paralyzeTimer: 0,
    recoil: 1,
    attackCount: 0,
    damageDealt: 0,
    kills: 0,
  };
  state.placedUnits.push(placed);
  syncCellOccupancy();
  state.drawTray[drawIdx] = null;
  state.selectedDrawIdx = null;
  state.waitingFirstUnit = false;
  sound.playPlace();
  markOnboardingProgress();
  syncHud();
  renderDrawTray();
  return true;
}

function mergeDrawSlots(fromIdx, toIdx) {
  if (fromIdx === toIdx) return false;
  const a = state.drawTray[fromIdx];
  const b = state.drawTray[toIdx];
  if (!a || !b) return false;
  if (a.tower_id !== b.tower_id || a.level !== b.level || a.level >= 4) {
    showToast("暂存槽需同种同星才能 2 合 1");
    return false;
  }
  const newLevel = b.level + 1;
  const evolvedId = pickEqualRandomTowerId(false);
  const def = getTowerDef(evolvedId);
  state.drawTray[toIdx] = createDrawUnitData(evolvedId, newLevel, a.invested + b.invested);
  state.drawTray[fromIdx] = null;
  state.selectedDrawIdx = null;
  sound.playMerge();
  showToast(
    newLevel === 4
      ? `暂存槽满星随机觉醒：4星 ${def.name} (${def.shape_label})`
      : `2合1随机进化：${newLevel}星 ${def.faction_label}·${def.name} (${def.shape_label})`
  );
  renderDrawTray();
  return true;
}

function moveOrMergeBoardUnit(fromUid, hitR, hitC) {
  const src = findPlacedUnitByUid(fromUid);
  if (!src) return false;

  const targetUnit = findPlacedUnitAtRC(hitR, hitC);
  if (targetUnit && targetUnit.uid !== src.uid) {
    // 同种同星 2 合 1 -> 变成高 1 星随机兵种
    if (targetUnit.tower_id === src.tower_id && targetUnit.level === src.level && targetUnit.level < 4) {
      resolveRandomEvolveOnBoard(targetUnit, src, targetUnit.anchorR, targetUnit.anchorC, null);
      syncHud();
      renderDrawTray();
      return true;
    }

    // 同尺寸形状直接互换背包位置
    if (targetUnit.w === src.w && targetUnit.h === src.h) {
      const tr = targetUnit.anchorR;
      const tc = targetUnit.anchorC;
      targetUnit.anchorR = src.anchorR;
      targetUnit.anchorC = src.anchorC;
      src.anchorR = tr;
      src.anchorC = tc;
      syncCellOccupancy();
      sound.playPlace();
      syncHud();
      return true;
    }

    showToast("不同占地形状无法直接互换，可点「拿回暂存」重排");
    return false;
  }

  const snap = smartAnchorForDrop(src.w, src.h, hitR, hitC, src.uid);
  if (!snap.valid) {
    showToast(`该位置无法容纳 ${src.w}x${src.h} 兵种`);
    return false;
  }
  src.anchorR = snap.r;
  src.anchorC = snap.c;
  syncCellOccupancy();
  sound.playPlace();
  syncHud();
  return true;
}

function stashPlacedUnitToTray(uid) {
  const unit = findPlacedUnitByUid(uid);
  if (!unit) return false;
  const emptyIdx = state.drawTray.findIndex((s) => s === null);
  if (emptyIdx === -1) {
    showToast("暂存槽已满，先清理 1 格再来调整背包");
    return false;
  }
  state.drawTray[emptyIdx] = {
    uid: unit.uid,
    tower_id: unit.tower_id,
    level: unit.level,
    w: unit.w,
    h: unit.h,
    invested: unit.invested,
  };
  state.placedUnits = state.placedUnits.filter((u) => u.uid !== uid);
  syncCellOccupancy();
  closeSpotPopover();
  sound.playPlace();
  syncHud();
  renderDrawTray();
  return true;
}

function sellPlacedUnit(uid) {
  const unit = findPlacedUnitByUid(uid);
  if (!unit) return false;
  const ratio = getTuningVal("sell_refund_ratio", config.economy.sell_refund_ratio);
  const refund = Math.floor(unit.invested * ratio);
  state.gold += refund;
  state.placedUnits = state.placedUnits.filter((u) => u.uid !== uid);
  syncCellOccupancy();
  closeSpotPopover();
  sound.playCoin();
  showToast(`已回收腾出 ${unit.w}x${unit.h} 格位，返还 ${refund} 银币`);
  syncHud();
  return true;
}

function onUnitMergedFx(gx, gy, evolved) {
  const def = getTowerDef(evolved.tower_id);
  state.fxRings.push({ x: gx, y: gy, maxR: 1.5, color: "#ffd166", life: 0.45, maxLife: 0.45 });
  spawnBurstParticles(gx, gy, "#ffd166", 10);
  pushPopText(gx, gy - 0.45, `${evolved.level}星 ${def.name}`, "#f59e0b");
  if (evolved.level >= 4) {
    sound.playUltimate();
    showToast(`满星觉醒！4星 ${def.name} 解锁【${def.ultimate_name}】`);
  } else {
    sound.playMerge();
    showToast(`2合1升星：${evolved.level}星 ${def.name}（占地 ${evolved.w}x${evolved.h}）`);
  }
  markOnboardingProgress();
}

function markOnboardingProgress() {
  state.onboardingDone = true;
}

function pushPopText(gx, gy, text, color, priority = 1) {
  if (state.popTexts.length >= 12) {
    let evictIdx = -1;
    let lowestPrio = Infinity;
    for (let i = 0; i < state.popTexts.length; i++) {
      const pr = state.popTexts[i].priority || 1;
      if (pr < lowestPrio) {
        lowestPrio = pr;
        evictIdx = i;
      }
    }
    if (evictIdx >= 0 && priority >= lowestPrio) {
      state.popTexts.splice(evictIdx, 1);
    } else if (priority < lowestPrio) {
      return;
    }
  }
  const jitter = (rand() - 0.5) * 0.4;
  state.popTexts.push({ x: gx + jitter, y: gy, text, color, priority, life: 0.85, maxLife: 0.85 });
}

function spawnBurstParticles(gx, gy, color, count = 6, kind = "spark") {
  for (let i = 0; i < count; i++) {
    if (state.particles.length >= 100) state.particles.shift();
    const ang = rand() * Math.PI * 2;
    const spd = 0.8 + rand() * 2.1;
    state.particles.push({
      x: gx,
      y: gy,
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd,
      color,
      kind,
      size: 2 + rand() * 2.4,
      life: 0.25 + rand() * 0.25,
      maxLife: 0.5,
    });
  }
}

// --- 兵种详情、放回暂存与回收浮层 ---
function openUnitPopover(unit) {
  state.selectedUnitUid = unit.uid;
  const st = getTowerStats(unit);
  const ratio = getTuningVal("sell_refund_ratio", config.economy.sell_refund_ratio);
  const refund = Math.floor(unit.invested * ratio);
  const center = getUnitCenterGrid(unit);
  const pt = gridToScreen(center.x, center.y);

  DOM.spotPopover.innerHTML = "";
  const title = document.createElement("div");
  title.className = "popover-title";
  title.innerHTML = `<span>[${st.factionLabel}] ${st.name} (${unit.level}星 · ${st.shapeLabel})</span><span>伤 ${st.damage}</span>`;
  DOM.spotPopover.appendChild(title);

  const desc = document.createElement("div");
  desc.className = "popover-desc";
  const starInfo = st.starLabels.length > 0 ? `已亮星标：${st.starLabels.join("、")}` : `星标效果：${st.starBuffDesc}`;
  desc.textContent = starInfo;
  DOM.spotPopover.appendChild(desc);

  const ultBox = document.createElement("div");
  ultBox.className = `popover-ult ${unit.level >= 4 ? "awakened" : ""}`;
  ultBox.textContent = unit.level >= 4 ? `已觉醒 ${st.ultimateName}：${st.ultimateDesc}` : `升至 4星 解锁 ${st.ultimateName}`;
  DOM.spotPopover.appendChild(ultBox);

  const row = document.createElement("div");
  row.className = "tower-actions-row";

  const stashBtn = document.createElement("button");
  stashBtn.type = "button";
  stashBtn.className = "tower-act-btn stash";
  stashBtn.dataset.testid = "btn-stash-tower";
  stashBtn.textContent = "拿回暂存";
  stashBtn.addEventListener("click", (ev) => {
    ev.stopPropagation();
    sound.unlock();
    stashPlacedUnitToTray(unit.uid);
  });
  row.appendChild(stashBtn);

  const sellBtn = document.createElement("button");
  sellBtn.type = "button";
  sellBtn.className = "tower-act-btn sell";
  sellBtn.dataset.testid = "btn-sell-tower";
  sellBtn.textContent = `回收 (+${refund}币)`;
  sellBtn.addEventListener("click", (ev) => {
    ev.stopPropagation();
    sound.unlock();
    sellPlacedUnit(unit.uid);
  });
  row.appendChild(sellBtn);
  DOM.spotPopover.appendChild(row);

  DOM.spotPopover.classList.remove("hidden");
  const popW = DOM.spotPopover.offsetWidth || 235;
  const popH = DOM.spotPopover.offsetHeight || 150;
  const left = Math.max(8, Math.min(state.layout.width - popW - 8, pt.x - popW / 2));
  const top = Math.max(8, pt.y - popH - 28);
  DOM.spotPopover.style.left = `${left}px`;
  DOM.spotPopover.style.top = `${top}px`;
}

function closeSpotPopover() {
  state.selectedUnitUid = null;
  DOM.spotPopover.classList.add("hidden");
}

// --- 连续无停顿战斗逻辑 ---
function startWave(isEarlyCall = false) {
  if (state.phase !== "PREP") return false;
  if (isEarlyCall) {
    const bonus = getTuningVal("early_call_bonus_gold", config.economy.early_call_bonus_gold);
    state.gold += bonus;
    sound.playCoin();
    showToast(`提前开战 +${bonus} 银币`);
  }
  launchWaveIndex(state.waveIndex);
  return true;
}

function launchWaveIndex(idx) {
  const waves = getActiveWaves();
  const waveDef = waves[idx];
  if (!waveDef) return;
  state.phase = "SPAWNING";
  state.waveElapsed = 0;
  state.clearingTimer = 0;
  state.bossWarningFired = false;
  state.spawnCursor = waveDef.groups.map((g) => ({
    enemy_id: g.enemy_id,
    remaining: g.count,
    interval: g.spawn_interval,
    nextAt: g.delay_sec,
  }));

  if (idx > 0 && getActiveWallId() === "reef") {
    state.wallShield = Math.min(6, (state.wallShield || 0) + 1);
    pushPopText(5.0, (config.map.seawall_y || 9.65) - 0.55, "礁岩护盾 +1", "#fbbf24", 2);
  }

  if (waveDef.is_boss_wave) {
    showSurgeBanner(waveDef.title, true, 2.8);
    sound.playBossAlarm();
  } else {
    showSurgeBanner(waveDef.title || `第 ${idx + 1} 波海怪潮压境`, false, 1.8);
    sound.playWaveHorn();
  }
  syncHud();
}

function spawnEnemy(enemyId) {
  const def = getEnemyDef(enemyId);
  if (!def) return;
  const lvl = getActiveLevelDef();
  const lanes = lvl.flank_lanes
    ? [1.5, 2.7, 5.0, 7.3, 8.5]
    : (config.map.lanes_x || [2.0, 4.0, 6.0, 8.0]);
  const laneX =
    def.role === "boss"
      ? 5.0
      : lanes[Math.floor(rand() * lanes.length)] + (rand() - 0.5) * 0.65;

  const waveHpScale =
    def.role === "boss"
      ? (1 + state.waveIndex * 0.36) * (lvl.hp_growth || 1.0)
      : (1 + state.waveIndex * 0.36 + state.waveIndex * state.waveIndex * 0.08) * (lvl.hp_growth || 1.0);
  const roleMult =
    def.role === "boss"
      ? 1.25 + state.currentLevelId * 0.12
      : def.role === "elite"
      ? 1.25
      : 1.0;
  const maxHp = Math.round(def.hp * waveHpScale * roleMult);
  const displayName = def.role === "boss" ? (lvl.boss_name || def.name) : def.name;

  state.enemies.push({
    uid: state.nextUid++,
    enemy_id: def.enemy_id,
    name: displayName,
    role: def.role,
    x: Math.max(1.2, Math.min(8.8, laneX)),
    y: 0.7,
    hp: maxHp,
    maxHp,
    ghostHp: maxHp,
    ghostDelay: 0,
    speed: def.speed * (lvl.speed_scale || 1.0),
    armor: def.armor,
    armorDebuff: 0,
    reward: def.reward,
    xp: def.xp || 12,
    leakDamage: def.leak_damage,
    slowPct: 0,
    slowTimer: 0,
    freezeTimer: 0,
    stunTimer: 0,
    frostStacks: 0,
    burnTimer: 0,
    burnDps: 0,
    burnTick: 0,
    windMarks: 0,
    windTowerUid: 0,
    hitFlash: 0,
    wallThornHit: false,
    shellIntact: def.enemy_id === "enemy_runner",
    whiteShield: 0,
    ccImmuneTimer: 0,
    skillTimer: def.role === "boss" ? 5.2 : def.role === "elite" ? 5.8 : 0,
    castTimer: 0,
    castMax: 0,
    castSkillName: "",
    phaseShiftPct: 0.75,
    bossStepCount: 0,
    moltenArmorTimer: 0,
    hasteTimer: 0,
  });

  if (def.role === "boss" && !state.bossWarningFired) {
    state.bossWarningFired = true;
    showSurgeBanner(`Boss 压境：${displayName}！`, true, 3.0);
    sound.playBossAlarm();
    if (getTuningVal("screen_shake_enabled", true)) {
      state.shakeTimer = Math.max(state.shakeTimer, 0.3);
    }
  } else if (def.role === "elite" && !state.eliteWaveWarned?.[state.waveIndex]) {
    state.eliteWaveWarned = state.eliteWaveWarned || {};
    state.eliteWaveWarned[state.waveIndex] = true;
    showSurgeBanner(`精英登岸：${displayName}`, false, 2.0);
  }
}

function stepFixed(dt) {
  state.animClock += dt;
  const waitingPause = state.phase === "PREP" && state.waitingFirstUnit && state.placedUnits.length === 0;
  if ((state.phase === "PREP" && !waitingPause) || state.phase === "SPAWNING" || state.phase === "CLEARING") {
    state.stageElapsedSec += dt;
  }
  if (state.bossStatusTimer > 0) state.bossStatusTimer = Math.max(0, state.bossStatusTimer - dt);
  if (state.slotSpin) advanceSlotSpin(dt);
  if (state.shakeTimer > 0) state.shakeTimer = Math.max(0, state.shakeTimer - dt);
  if (state.surgeBannerTimer > 0) {
    state.surgeBannerTimer -= dt;
    if (state.surgeBannerTimer <= 0) DOM.waveSurgeBanner.classList.add("hidden");
  }

  for (let i = state.fxRings.length - 1; i >= 0; i--) {
    state.fxRings[i].life -= dt;
    if (state.fxRings[i].life <= 0) state.fxRings.splice(i, 1);
  }
  for (let i = state.fxArcs.length - 1; i >= 0; i--) {
    state.fxArcs[i].life -= dt;
    if (state.fxArcs[i].life <= 0) state.fxArcs.splice(i, 1);
  }
  for (let i = state.fxFlashes.length - 1; i >= 0; i--) {
    state.fxFlashes[i].life -= dt;
    if (state.fxFlashes[i].life <= 0) state.fxFlashes.splice(i, 1);
  }
  for (let i = state.fxSlashes.length - 1; i >= 0; i--) {
    state.fxSlashes[i].life -= dt;
    if (state.fxSlashes[i].life <= 0) state.fxSlashes.splice(i, 1);
  }
  for (let i = state.particles.length - 1; i >= 0; i--) {
    const pt = state.particles[i];
    pt.life -= dt;
    pt.x += pt.vx * dt;
    pt.y += pt.vy * dt;
    if (pt.life <= 0) state.particles.splice(i, 1);
  }
  for (let i = state.popTexts.length - 1; i >= 0; i--) {
    state.popTexts[i].life -= dt;
    state.popTexts[i].y -= dt * 0.65;
    if (state.popTexts[i].life <= 0) state.popTexts.splice(i, 1);
  }
  for (let i = state.flyCoins.length - 1; i >= 0; i--) {
    state.flyCoins[i].t += dt * 2.2;
    if (state.flyCoins[i].t >= 1) state.flyCoins.splice(i, 1);
  }

  const bpCtx = computeBackpackContext();
  const buffNums = getLordBuffNumbers();

  if (getActiveWallId() === "frost") {
    if (state.frostStripActive > 0) {
      state.frostStripActive = Math.max(0, state.frostStripActive - dt);
    } else {
      state.frostStripTimer -= dt;
      if (state.frostStripTimer <= 0) {
        state.frostStripTimer = 3.5;
        state.frostStripActive = 2.2;
      }
    }
  } else {
    state.frostStripActive = 0;
  }

  for (let i = state.magmaZones.length - 1; i >= 0; i--) {
    const mz = state.magmaZones[i];
    mz.life -= dt;
    mz.tick -= dt;
    if (mz.tick <= 0) {
      mz.tick = 0.42;
      spawnBurstParticles(mz.x, mz.y, "#fb923c", 3, "flame");
      for (let j = state.enemies.length - 1; j >= 0; j--) {
        const e = state.enemies[j];
        if (Math.hypot(e.x - mz.x, e.y - mz.y) <= mz.radius) {
          e.armorDebuff = Math.max(e.armorDebuff, 5);
          e.burnTimer = Math.max(e.burnTimer, 2.0);
          e.burnDps = Math.max(e.burnDps, mz.dpsTick * 1.4);
          applyDamageToEnemy(e, mz.dpsTick, true, 0, 0, mz.sourceUnit, false, { x: e.x, y: e.y }, bpCtx);
        }
      }
    }
    if (mz.life <= 0) state.magmaZones.splice(i, 1);
  }

  if (state.phase === "PREP") {
    if (state.waitingFirstUnit && state.placedUnits.length === 0) return;
    state.prepTimer -= dt;
    if (state.prepTimer <= 0) startWave(false);
    return;
  }

  if (state.phase === "SPAWNING" || state.phase === "CLEARING") {
    if (!state.onboardingDone && state.waveIndex === 0 && state.waveElapsed >= 3.5) {
      markOnboardingProgress();
    }
    if (state.phase === "SPAWNING") {
      state.waveElapsed += dt;
      let anyLeft = false;
      for (const grp of state.spawnCursor) {
        if (grp.remaining > 0) {
          anyLeft = true;
          if (state.waveElapsed >= grp.nextAt) {
            spawnEnemy(grp.enemy_id);
            grp.remaining -= 1;
            grp.nextAt += grp.interval;
          }
        }
      }
      if (!anyLeft) {
        state.phase = "CLEARING";
        state.clearingTimer = 0;
      }
    }

    const wallY = config.map.seawall_y;
    let danger = false;

    for (let i = state.enemies.length - 1; i >= 0; i--) {
      const e = state.enemies[i];
      if (e.hitFlash > 0) e.hitFlash = Math.max(0, e.hitFlash - dt);
      if (e.ghostDelay > 0) e.ghostDelay -= dt;
      else if (e.ghostHp > e.hp) e.ghostHp = Math.max(e.hp, e.ghostHp - e.maxHp * 0.9 * dt);

      if (e.moltenArmorTimer > 0) e.moltenArmorTimer = Math.max(0, e.moltenArmorTimer - dt);
      if (e.hasteTimer > 0) e.hasteTimer = Math.max(0, e.hasteTimer - dt);
      if (e.ccImmuneTimer > 0) e.ccImmuneTimer = Math.max(0, e.ccImmuneTimer - dt);

      // 普通小怪只有平A无主动大招；精英怪与首领具备专属蓄力大招 CD（可被电鳗大招打断）
      if ((e.role === "elite" || e.role === "boss") && e.y >= 2.0 && e.freezeTimer <= 0 && e.stunTimer <= 0) {
        if (e.castTimer > 0) {
          e.castTimer -= dt;
          if (e.castTimer <= 0) {
            e.castTimer = 0;
            if (e.enemy_id === "enemy_elite") {
              e.skillTimer = 8.0;
              for (const ally of state.enemies) {
                if (Math.hypot(ally.x - e.x, ally.y - e.y) <= 2.6) {
                  ally.whiteShield = Math.max(ally.whiteShield || 0, 80);
                  ally.hp = Math.min(ally.maxHp, ally.hp + Math.round(ally.maxHp * 0.06));
                }
              }
              state.fxRings.push({ x: e.x, y: e.y, maxR: 2.5, color: "#facc15", life: 0.45, maxLife: 0.45 });
              pushPopText(e.x, e.y - 0.55, "钳甲战吼!", "#eab308");
            } else if (e.enemy_id === "enemy_siren_guard") {
              e.skillTimer = 8.0;
              for (const ally of state.enemies) {
                if (Math.hypot(ally.x - e.x, ally.y - e.y) <= 2.5) {
                  ally.slowPct = 0;
                  ally.slowTimer = 0;
                  ally.freezeTimer = 0;
                  ally.hp = Math.min(ally.maxHp, ally.hp + Math.round(ally.maxHp * 0.12));
                }
              }
              state.fxRings.push({ x: e.x, y: e.y, maxR: 2.5, color: "#a855f7", life: 0.5, maxLife: 0.5 });
              pushPopText(e.x, e.y - 0.55, "净潮护幕!", "#c084fc");
            } else if (e.enemy_id === "enemy_leviathan_eel") {
              e.skillTimer = 7.5;
              e.y = Math.min(wallY - 0.85, e.y + 1.2);
              const hitUnit = state.placedUnits.find((u) => Math.abs(getUnitCenterGrid(u).x - e.x) <= 1.25);
              if (hitUnit) hitUnit.paralyzeTimer = Math.max(hitUnit.paralyzeTimer || 0, 0.8);
              state.fxRings.push({ x: e.x, y: e.y, maxR: 2.0, color: "#fde047", life: 0.4, maxLife: 0.4 });
              pushPopText(e.x, e.y - 0.55, "闪电疾闪!", "#facc15");
            } else if (e.enemy_id === "enemy_boss") {
              e.skillTimer = 7.5;
              e.moltenArmorTimer = 2.0;
              e.slowPct = 0;
              for (let k = 0; k < 3; k++) {
                spawnEnemy("enemy_slime");
                const spawned = state.enemies[state.enemies.length - 1];
                if (spawned) {
                  spawned.x = Math.max(1.5, Math.min(8.5, e.x + (k - 1) * 0.9));
                  spawned.y = Math.max(1.0, e.y - 0.45);
                }
              }
              state.fxRings.push({ x: e.x, y: e.y, maxR: 2.6, color: "#ef4444", life: 0.5, maxLife: 0.5 });
              pushPopText(e.x, e.y - 0.55, "巨螯砸地!", "#ef4444");
            } else if (e.enemy_id === "enemy_boss_tidal") {
              e.skillTimer = 7.2;
              const healsUsed = e.healCount || 0;
              if (healsUsed < 4 && e.hp < e.maxHp) {
                const healAmt = Math.max(120, Math.round(e.maxHp * 0.032 * Math.pow(0.7, healsUsed)));
                e.hp = Math.min(e.maxHp, e.hp + healAmt);
                e.healCount = healsUsed + 1;
                pushPopText(e.x, e.y - 0.55, `幽灵号角 回血+${healAmt}`, "#22d3ee", 3);
                state.bossStatusText = `回血 +${healAmt} (${4 - e.healCount}次)`;
                state.bossStatusKind = "heal";
                state.bossStatusTimer = 2.4;
              } else {
                pushPopText(e.x, e.y - 0.55, "幽灵冲锋号!", "#06b6d4", 3);
              }
              for (const ally of state.enemies) {
                if (ally.uid !== e.uid && Math.hypot(ally.x - e.x, ally.y - e.y) <= 3.5) {
                  ally.hasteTimer = 2.6;
                  ally.slowPct = 0;
                }
              }
              state.fxRings.push({ x: e.x, y: e.y, maxR: 3.0, color: "#22d3ee", life: 0.5, maxLife: 0.5 });
            } else if (e.enemy_id === "enemy_boss_volcano") {
              e.skillTimer = 7.0;
              e.moltenArmorTimer = 3.2;
              e.slowPct = 0;
              e.slowTimer = 0;
              e.freezeTimer = 0;
              e.frostStacks = 0;
              spawnEnemy("enemy_lava");
              const spawned = state.enemies[state.enemies.length - 1];
              if (spawned) spawned.y = Math.max(1.0, e.y - 0.5);
              state.fxRings.push({ x: e.x, y: e.y, maxR: 2.8, color: "#f97316", life: 0.5, maxLife: 0.5 });
              pushPopText(e.x, e.y - 0.55, "熔岩爆发!", "#ea580c");
            } else if (e.enemy_id === "enemy_boss_abyss") {
              e.skillTimer = 6.8;
              e.whiteShield = Math.max(e.whiteShield || 0, 1200);
              const frontUnits = [...state.placedUnits].sort((a, b) => a.anchorR - b.anchorR).slice(0, 2);
              for (const fu of frontUnits) fu.ultFreezeTimer = Math.max(fu.ultFreezeTimer || 0, 1.8);
              state.fxRings.push({ x: e.x, y: e.y, maxR: 3.0, color: "#c084fc", life: 0.55, maxLife: 0.55 });
              pushPopText(e.x, e.y - 0.55, "塞壬魔音!", "#a855f7");
            } else if (e.enemy_id === "enemy_boss_leviathan") {
              e.skillTimer = 6.0;
              e.bossStepCount = (e.bossStepCount || 0) + 1;
              if (e.bossStepCount % 2 === 1) {
                for (const ally of state.enemies) ally.hasteTimer = 2.4;
                for (let k = 0; k < 2; k++) {
                  spawnEnemy("enemy_runner");
                  const sp = state.enemies[state.enemies.length - 1];
                  if (sp) sp.y = Math.max(1.0, e.y - 0.4);
                }
                state.fxRings.push({ x: e.x, y: e.y, maxR: 3.4, color: "#38bdf8", life: 0.55, maxLife: 0.55 });
                pushPopText(e.x, e.y - 0.55, "怒海狂涛!", "#0284c7");
              } else if (state.placedUnits.length > 0) {
                const pick = state.placedUnits[Math.floor(rand() * state.placedUnits.length)];
                pick.paralyzeTimer = Math.max(pick.paralyzeTimer || 0, 1.5);
                const cPt = getUnitCenterGrid(pick);
                state.fxRings.push({ x: cPt.x, y: cPt.y, maxR: 1.8, color: "#facc15", life: 0.5, maxLife: 0.5 });
                pushPopText(cPt.x, cPt.y - 0.4, "海神落雷!", "#eab308");
              }
            }
          }
        } else {
          e.skillTimer -= dt;
          if (e.skillTimer <= 0) {
            const labelMap = {
              enemy_elite: "战吼蓄力",
              enemy_siren_guard: "净潮吟唱",
              enemy_leviathan_eel: "闪电跃迁",
              enemy_boss: "巨螯蓄力",
              enemy_boss_tidal: "号角蓄力",
              enemy_boss_volcano: "熔岩蓄力",
              enemy_boss_abyss: "魔音吟唱",
              enemy_boss_leviathan: "海皇威压",
            };
            e.castMax = e.role === "boss" ? 1.25 : 1.0;
            e.castTimer = e.castMax;
            e.castSkillName = labelMap[e.enemy_id] || "大招蓄力";
            pushPopText(e.x, e.y - 0.6, `${e.castSkillName}...`, "#fde047", 3);
          }
        }
      }

      if (e.burnTimer > 0) {
        e.burnTimer -= dt;
        e.burnTick -= dt;
        if (e.burnTick <= 0) {
          e.burnTick = 0.55;
          spawnBurstParticles(e.x, e.y - 0.1, "#fb923c", 2, "flame");
          const burnDmg = Math.max(2, Math.round(e.burnDps * 0.55 * (bpCtx.firePair ? 1.45 : 1.0)));
          applyDamageToEnemy(e, burnDmg, true, 0, 0, null, false, { x: e.x, y: e.y }, bpCtx);
          if (e.hp <= 0) continue;
        }
      }

      if (e.freezeTimer > 0) {
        e.freezeTimer = Math.max(0, e.freezeTimer - dt);
        if (e.freezeTimer <= 0) {
          e.frostStacks = 0;
          if (e.role === "elite" || e.role === "boss") e.ccImmuneTimer = Math.max(e.ccImmuneTimer || 0, 3.5);
        }
      } else if (e.stunTimer > 0) {
        e.stunTimer = Math.max(0, e.stunTimer - dt);
        if (e.stunTimer <= 0 && (e.role === "elite" || e.role === "boss")) {
          e.ccImmuneTimer = Math.max(e.ccImmuneTimer || 0, 3.5);
        }
      } else {
        if (e.slowTimer > 0) {
          e.slowTimer -= dt;
          if (e.slowTimer <= 0) {
            e.slowPct = 0;
            e.frostStacks = 0;
          }
        }
        const slowFactor = 1 - Math.min(0.62, e.slowPct);
        const rageFactor = e.enemy_id === "enemy_boss_tidal" && e.hp < e.maxHp * 0.5 ? 1.18 : 1.0;
        const hasteFactor = (e.hasteTimer > 0 ? 1.3 : 1.0) * rageFactor * (e.castTimer > 0 ? 0.25 : 1.0);
        e.y += e.speed * slowFactor * hasteFactor * dt;
      }

      if (getActiveWallId() === "frost" && state.frostStripActive > 0 && !(e.ccImmuneTimer > 0)) {
        const stripDepth = bpCtx.wallLinkCount > 0 ? 2.55 : 1.55;
        if (e.y >= wallY - stripDepth && e.y <= wallY + 0.1) {
          const stripSlow = bpCtx.wallLinkCount > 0 ? 0.36 : 0.24;
          e.slowPct = Math.max(e.slowPct || 0, stripSlow);
          e.slowTimer = Math.max(e.slowTimer || 0, 0.75);
        }
      }

      if (e.y >= wallY - 1.3) danger = true;

      if (e.y >= wallY) {
        if (state.wallShield > 0) {
          state.wallShield -= 1;
          e.wallShieldBounces = (e.wallShieldBounces || 0) + 1;
          if (e.role === "boss" && e.wallShieldBounces >= 3) {
            e.y = Math.max(1.2, wallY - 0.55);
            e.ccImmuneTimer = Math.max(e.ccImmuneTimer || 0, 4.0);
            state.fxRings.push({ x: e.x, y: wallY, maxR: 1.7, color: "#f97316", life: 0.35, maxLife: 0.35 });
            pushPopText(e.x, wallY - 0.4, "碎盾强冲!", "#fb923c", 3);
          } else {
            e.y = Math.max(1.2, wallY - 1.15);
            e.stunTimer = Math.max(e.stunTimer, 0.7);
            state.fxRings.push({ x: e.x, y: wallY, maxR: 1.5, color: "#38bdf8", life: 0.35, maxLife: 0.35 });
            pushPopText(e.x, wallY - 0.4, "护盾抵挡!", "#0ea5e9", 2);
          }
          if (getActiveWallId() === "reef" && bpCtx.wallLinkCount > 0) {
            const shockDmg = 110 + bpCtx.wallLinkCount * 55 + getWallCommonLv() * 20;
            state.fxRings.push({ x: e.x, y: wallY - 0.2, maxR: 2.8, color: "#fbbf24", life: 0.42, maxLife: 0.42 });
            pushPopText(e.x, wallY - 0.8, "礁岩反震!", "#fbbf24", 3);
            for (let j = state.enemies.length - 1; j >= 0; j--) {
              const other = state.enemies[j];
              if (Math.abs(other.x - e.x) <= 2.9 && Math.abs(other.y - wallY) <= 2.4) {
                if (other.uid !== e.uid && !(other.ccImmuneTimer > 0)) {
                  other.y = Math.max(1.2, other.y - (other.role === "boss" ? 0.3 : 0.95));
                }
                applyDamageToEnemy(other, shockDmg, true, 0, 0, null, false, { x: other.x, y: other.y }, bpCtx);
              }
            }
          }
          continue;
        }

        if ((state.lordBuffId === "buff_tide_bastion" || bpCtx.shieldPair) && !e.wallThornHit) {
          e.wallThornHit = true;
          e.y -= 0.55;
          const thornDmg = Math.round((buffNums.thornDmg || 45) * (bpCtx.shieldPair ? 1.5 : 1.0));
          spawnBurstParticles(e.x, wallY, "#fbbf24", 6);
          applyDamageToEnemy(e, thornDmg, true, 0.4, 1.5, null, false, { x: e.x, y: e.y }, bpCtx);
          if (e.hp <= 0) continue;
        }

        state.lives = Math.max(0, state.lives - e.leakDamage);
        state.fxRings.push({ x: e.x, y: wallY, maxR: 1.2, color: "#ef4444", life: 0.35, maxLife: 0.35 });
        state.enemies.splice(i, 1);
        sound.playAlert();
        if (getTuningVal("screen_shake_enabled", true)) {
          state.shakeTimer = Math.max(state.shakeTimer, 0.16);
        }
        if (state.lives <= 0) {
          triggerDefeat();
          return;
        }
      }
    }
    state.dangerActive = danger;

    for (const u of state.placedUnits) {
      if (u.recoil > 0) u.recoil = Math.max(0, u.recoil - dt * 4);
      if (u.paralyzeTimer > 0) {
        u.paralyzeTimer = Math.max(0, u.paralyzeTimer - dt);
        continue;
      }
      if (u.ultFreezeTimer > 0) {
        u.ultFreezeTimer = Math.max(0, u.ultFreezeTimer - dt);
      } else if ((u.ultCd || 0) > 0) {
        u.ultCd = Math.max(0, u.ultCd - dt);
      }
      u.cd -= dt;
      if (u.cd > 0) continue;

      const center = getUnitCenterGrid(u);
      const st = getTowerStats(u, bpCtx);
      const targets = findFrontTargets(center, st.range, st.multishot);
      if (targets.length > 0) {
        u.cd = 1 / Math.max(0.1, st.fireRate);
        u.recoil = 1;
        u.attackCount += 1;
        const ultReady = (u.ultCd || 0) <= 0;

        const flashColor =
          u.tower_id === "tower_cannon" ? "#fb923c" : u.tower_id === "tower_frost" ? "#67e8f9" : u.tower_id === "tower_lightning" ? "#a5b4fc" : u.tower_id === "tower_blade" ? "#2dd4bf" : u.tower_id === "tower_shield" ? "#38bdf8" : "#86efac";
        state.fxFlashes.push({ x: center.x, y: center.y - 0.35, color: flashColor, life: 0.16, maxLife: 0.16, r: u.tower_id === "tower_cannon" ? 0.52 : 0.4 });

        if (u.tower_id === "tower_shield") {
          if (ultReady) u.ultCd = st.ultMaxCd;
          executeShieldAttack(center, u, st, targets[0], bpCtx, ultReady);
        } else if (ultReady && u.tower_id === "tower_arrow") {
          u.ultCd = st.ultMaxCd;
          pushPopText(center.x, center.y - 0.5, "飓风连射!", "#0ea5e9");
          sound.playUltimate();
          const arrowCount = 5 + Math.min(2, Math.max(0, u.level - 1));
          for (let k = 0; k < arrowCount; k++) {
            const tgt = state.enemies[k % state.enemies.length];
            state.projectiles.push({
              towerUid: u.uid,
              towerId: "tower_arrow",
              isUltArrow: true,
              ricochet: st.ricochet,
              x: center.x + (k - (arrowCount - 1) / 2) * 0.16,
              y: center.y - 0.35,
              vx: 0,
              vy: -1,
              trail: [],
              targetUid: tgt.uid,
              lastX: tgt.x,
              lastY: tgt.y,
              speed: 17.5,
              damage: Math.round(st.damage * 1.18),
              armorPierce: true,
              splashRadius: 0,
              slowPct: 0,
              slowSec: 0,
              critChance: st.critChance,
              critMult: st.critMult,
            });
          }
        } else if (ultReady && u.tower_id === "tower_frost") {
          u.ultCd = st.ultMaxCd;
          const hitCenter = targets[0];
          const isAwakened = u.level >= 4;
          const ultR = st.splashRadius * (isAwakened ? 1.45 : 1.25);
          pushPopText(hitCenter.x, hitCenter.y - 0.5, isAwakened ? "绝对零度!" : "极寒新星!", "#06b6d4");
          sound.playUltimate();
          state.fxRings.push({ x: hitCenter.x, y: hitCenter.y, maxR: ultR, color: "#67e8f9", life: 0.55, maxLife: 0.55, kind: "frost" });
          spawnBurstParticles(hitCenter.x, hitCenter.y, "#a5f3fc", 16, "shard");
          for (let j = state.enemies.length - 1; j >= 0; j--) {
            const e = state.enemies[j];
            if (Math.hypot(e.x - hitCenter.x, e.y - hitCenter.y) <= ultR) {
              if ((e.ccImmuneTimer || 0) <= 0 && e.moltenArmorTimer <= 0) {
                let frDur = isAwakened ? 1.8 : 1.5;
                if (e.enemy_id === "enemy_lava") frDur *= 0.5;
                else if (e.enemy_id === "enemy_boss_leviathan") frDur = 0.5;
                else if (e.role === "boss") frDur = 0.7;
                else if (e.role === "elite") frDur *= 0.65;
                e.freezeTimer = Math.max(e.freezeTimer, frDur);
                e.frostStacks = 3;
              }
              applyDamageToEnemy(e, st.damage * 1.45, true, 0.42, 2.6, u, false, { x: e.x, y: e.y }, bpCtx);
            }
          }
        } else if (ultReady && u.tower_id === "tower_lightning") {
          u.ultCd = st.ultMaxCd;
          const hitCenter = targets[0];
          pushPopText(center.x, center.y - 0.5, "万雷潮汐!", "#818cf8");
          sound.playUltimate();
          const chainList = state.enemies
            .filter((e) => Math.hypot(e.x - hitCenter.x, e.y - hitCenter.y) <= st.splashRadius * 1.65)
            .sort((a, b) => Math.hypot(a.x - hitCenter.x, a.y - hitCenter.y) - Math.hypot(b.x - hitCenter.x, b.y - hitCenter.y));
          const maxChains = (bpCtx.shockPair ? 7 : 5) + (u.level >= 4 ? 2 : 0);
          state.fxRings.push({ x: hitCenter.x, y: hitCenter.y, maxR: st.splashRadius * 1.3, color: "#818cf8", life: 0.45, maxLife: 0.45 });
          for (const targetE of chainList.slice(0, maxChains)) {
            let bonusMult = 1.35;
            if ((targetE.castTimer || 0) > 0) {
              targetE.castTimer = 0;
              targetE.skillTimer = targetE.role === "boss" ? 10.5 : 8.5;
              bonusMult = 1.65;
              pushPopText(targetE.x, targetE.y - 0.65, "雷霆打断!", "#facc15", 3);
              if (targetE.role === "boss") {
                state.bossStatusText = "蓄力被打断!";
                state.bossStatusKind = "interrupted";
                state.bossStatusTimer = 2.2;
              }
            }
            if ((targetE.ccImmuneTimer || 0) <= 0) {
              const stunDur = targetE.role === "boss" ? 0.5 : 0.9;
              targetE.stunTimer = Math.max(targetE.stunTimer, stunDur);
            }
            state.fxSlashes.push({ x: targetE.x, y: targetE.y, color: "#fde047", angle: rand() * Math.PI, life: 0.24, maxLife: 0.24 });
            applyDamageToEnemy(targetE, st.damage * bonusMult, true, 0, 0, u, false, { x: targetE.x, y: targetE.y }, bpCtx);
          }
        } else if (ultReady && u.tower_id === "tower_blade") {
          u.ultCd = st.ultMaxCd;
          const hitCenter = targets[0];
          pushPopText(hitCenter.x, hitCenter.y - 0.5, "珊瑚旋风斩!", "#2dd4bf");
          sound.playUltimate();
          const spinR = st.splashRadius * 1.65;
          state.fxRings.push({ x: hitCenter.x, y: hitCenter.y, maxR: spinR, color: bpCtx.blazePair ? "#fb923c" : "#2dd4bf", life: 0.42, maxLife: 0.42 });
          spawnBurstParticles(hitCenter.x, hitCenter.y, bpCtx.blazePair ? "#fb923c" : "#5eead4", 12, "wind");
          for (let j = state.enemies.length - 1; j >= 0; j--) {
            const e = state.enemies[j];
            if (Math.hypot(e.x - hitCenter.x, e.y - hitCenter.y) <= spinR) {
              e.armorDebuff = Math.min(14, (e.armorDebuff || 0) + 6);
              state.fxSlashes.push({ x: e.x, y: e.y, color: "#5eead4", angle: rand() * Math.PI, life: 0.22, maxLife: 0.22 });
              applyDamageToEnemy(e, st.damage * 1.4, true, 0, 0, u, false, { x: e.x, y: e.y }, bpCtx);
            }
          }
        } else {
          const isCannonUlt = ultReady && u.tower_id === "tower_cannon";
          if (isCannonUlt) {
            u.ultCd = st.ultMaxCd;
            pushPopText(center.x, center.y - 0.5, "爆裂熔岩弹!", "#f97316");
            sound.playUltimate();
          }
          for (let m = 0; m < st.multishot; m++) {
            const tgt = targets[m % targets.length];
            const spreadX = (m - (st.multishot - 1) / 2) * 0.12;
            state.projectiles.push({
              towerUid: u.uid,
              towerId: u.tower_id,
              isUltMagma: isCannonUlt,
              isBasicFrost: u.tower_id === "tower_frost",
              isBasicLightning: u.tower_id === "tower_lightning",
              ricochet: st.ricochet,
              x: center.x + spreadX,
              y: center.y - 0.3,
              vx: 0,
              vy: -1,
              trail: [],
              targetUid: tgt.uid,
              lastX: tgt.x,
              lastY: tgt.y,
              speed: u.tower_id === "tower_cannon" ? 9.2 : 14.5,
              damage: isCannonUlt ? Math.round(st.damage * 1.3) : st.damage,
              armorPierce: isCannonUlt ? true : st.armorPierce,
              splashRadius: isCannonUlt ? st.splashRadius * 1.3 : st.splashRadius,
              slowPct: st.slowPct,
              slowSec: st.slowSec,
              critChance: st.critChance,
              critMult: st.critMult,
            });
          }
          sound.playShoot(u.tower_id);
        }
      }
    }

    for (let i = state.projectiles.length - 1; i >= 0; i--) {
      const p = state.projectiles[i];
      const target = state.enemies.find((e) => e.uid === p.targetUid);
      let tx = p.lastX;
      let ty = p.lastY;
      if (target) {
        tx = target.x;
        ty = target.y;
        p.lastX = tx;
        p.lastY = ty;
      }
      const dx = tx - p.x;
      const dy = ty - p.y;
      const dist = Math.hypot(dx, dy);
      if (dist > 0.001) {
        p.vx = dx / dist;
        p.vy = dy / dist;
      }
      p.trail.push({ x: p.x, y: p.y });
      if (p.trail.length > 6) p.trail.shift();

      if (p.towerId === "tower_cannon" && rand() < 0.55) {
        spawnBurstParticles(p.x, p.y, rand() < 0.5 ? "#fb923c" : "#fde047", 1, "flame");
      } else if (p.towerId === "tower_frost" && rand() < 0.45) {
        spawnBurstParticles(p.x, p.y, "#bae6fd", 1, "ice");
      }

      const move = p.speed * dt;
      if (dist <= move + 0.2) {
        resolveProjectileHit(p, tx, ty, target, bpCtx);
        state.projectiles.splice(i, 1);
      } else {
        p.x += p.vx * move;
        p.y += p.vy * move;
      }
    }

    if (state.phase === "CLEARING") {
      state.clearingTimer += dt;
      const waves = getActiveWaves();
      const isLastWave = state.waveIndex >= waves.length - 1;
      if (isLastWave) {
        if (state.enemies.length === 0) triggerVictory();
      } else if (state.enemies.length === 0 || state.clearingTimer >= 4.2) {
        const clearedWave = waves[state.waveIndex];
        const buffBonus = getLordBuffNumbers().clearGoldBonus || 0;
        state.gold += clearedWave.clear_bonus + buffBonus;
        saveData.highest_wave = Math.max(saveData.highest_wave, state.waveIndex + 1);
        persistSave();
        state.waveIndex += 1;
        launchWaveIndex(state.waveIndex);
      }
    }
  }
}

function executeShieldAttack(center, unit, st, primaryTarget, bpCtx, isUlt = false) {
  const radius = isUlt ? st.splashRadius * 1.48 : st.splashRadius * 0.88;
  const maxShieldCap = state.lordBuffId === "buff_tide_bastion" ? 3 : 2;
  const knockDist = isUlt ? (bpCtx.shieldPair || st.fastShield ? 0.85 : 0.72) : 0.22;
  const stunDur = isUlt ? 0.9 : 0.25;

  state.fxArcs.push({
    x: center.x,
    y: Math.min(config.map.seawall_y - 0.15, primaryTarget.y + 0.25),
    radius,
    isUlt,
    life: 0.38,
    maxLife: 0.38,
  });
  spawnBurstParticles(primaryTarget.x, primaryTarget.y, isUlt ? "#38bdf8" : "#bae6fd", isUlt ? 16 : 7, "spark");
  if (isUlt) spawnBurstParticles(primaryTarget.x, primaryTarget.y, "#fde047", 6, "spark");
  if (isUlt && getTuningVal("screen_shake_enabled", true)) {
    state.shakeTimer = Math.max(state.shakeTimer, 0.12);
  }
  sound.playShoot("tower_cannon");

  if (isUlt) {
    pushPopText(center.x, center.y - 0.5, "海皇圣盾!", "#0284c7");
    sound.playUltimate();
    if (state.wallShield < maxShieldCap) state.wallShield = Math.min(maxShieldCap, state.wallShield + 1);
  }

  const dmgBoost = isUlt ? 1.55 : 1.0;
  for (let i = state.enemies.length - 1; i >= 0; i--) {
    const e = state.enemies[i];
    if (Math.hypot(e.x - primaryTarget.x, e.y - primaryTarget.y) <= radius) {
      e.y = Math.max(1.1, e.y - knockDist);
      if (isUlt || e.role !== "boss") {
        if ((e.ccImmuneTimer || 0) <= 0) e.stunTimer = Math.max(e.stunTimer, stunDur);
      }
      state.fxSlashes.push({ x: e.x, y: e.y, color: "#fbbf24", angle: rand() * Math.PI, life: 0.22, maxLife: 0.22 });
      applyDamageToEnemy(e, st.damage * dmgBoost, true, isUlt ? 0.28 : 0, isUlt ? 1.5 : 0, unit, false, { x: e.x, y: e.y }, bpCtx);
    }
  }
}

function findFrontTargets(center, range, maxCount) {
  const inRange = [];
  for (const e of state.enemies) {
    // 怪走入浅海滩岸（y >= 2.2）再开始索敌，避免在最顶端屏外秒怪
    if (e.y < 2.2) continue;
    if (Math.hypot(e.x - center.x, e.y - center.y) <= range) inRange.push(e);
  }
  inRange.sort((a, b) => b.y - a.y);
  return inRange.slice(0, Math.max(1, maxCount));
}

function resolveProjectileHit(p, hx, hy, directTarget, bpCtx) {
  const sourceUnit = findPlacedUnitByUid(p.towerUid);
  const isCrit = p.critChance > 0 && rand() < p.critChance;
  const critMult = isCrit ? (p.critMult || 1.75) : 1.0;
  const buffNums = getLordBuffNumbers();

  if (p.isUltMagma) {
    state.magmaZones.push({
      x: hx,
      y: hy,
      radius: 1.95,
      life: 3.0,
      maxLife: 3.0,
      tick: 0.1,
      dpsTick: Math.round(p.damage * 0.34),
      sourceUnit,
    });
  }

  if (p.towerId === "tower_cannon") {
    spawnBurstParticles(hx, hy, "#fb923c", 11, "flame");
    spawnBurstParticles(hx, hy, "#fef08a", 5, "spark");
    spawnBurstParticles(hx, hy, "rgba(75, 52, 42, 0.72)", 4, "smoke");
    state.fxRings.push({ x: hx, y: hy, maxR: p.splashRadius, color: "#ef4444", life: 0.36, maxLife: 0.36, kind: "blast" });
    if (getTuningVal("screen_shake_enabled", true)) {
      state.shakeTimer = Math.max(state.shakeTimer, 0.08);
    }
    for (let i = state.enemies.length - 1; i >= 0; i--) {
      const e = state.enemies[i];
      if (Math.hypot(e.x - hx, e.y - hy) <= p.splashRadius) {
        let hitDmg = p.damage * critMult;
        if (e.freezeTimer > 0 || e.frostStacks > 0 || e.slowTimer > 0) {
          hitDmg *= buffNums.meltMult || 1.45;
          e.frostStacks = 0;
          state.fxRings.push({ x: e.x, y: e.y, maxR: 1.4, color: "#bae6fd", life: 0.32, maxLife: 0.32 });
          pushPopText(e.x, e.y - 0.35, "蒸汽融化!", "#f97316");
        }
        e.armorDebuff = Math.max(e.armorDebuff, 3);
        e.burnTimer = Math.max(e.burnTimer, 3.0);
        e.burnDps = Math.max(e.burnDps, Math.round(p.damage * 0.36));
        applyDamageToEnemy(e, hitDmg, p.armorPierce, p.slowPct, p.slowSec, sourceUnit, isCrit, { x: e.x, y: e.y }, bpCtx);
      }
    }
  } else if (p.towerId === "tower_frost" && directTarget && state.enemies.includes(directTarget)) {
    // 寒霜平A改为单体轻寒冰晶（仅15%微弱减速，不再无限群体冻结）
    spawnBurstParticles(hx, hy, "#67e8f9", 5, "shard");
    state.fxRings.push({ x: hx, y: hy, maxR: 0.65, color: "#5ce1e6", life: 0.22, maxLife: 0.22, kind: "frost" });
    applyDamageToEnemy(directTarget, p.damage * critMult, p.armorPierce, p.slowPct, p.slowSec, sourceUnit, isCrit, { x: directTarget.x, y: directTarget.y }, bpCtx);
  } else if (p.towerId === "tower_lightning") {
    // 电鳗平A仅短距2跳电弧，无麻痹控场（大招【万雷潮汐】负责麻痹打断）
    spawnBurstParticles(hx, hy, "#818cf8", 6, "spark");
    state.fxRings.push({ x: hx, y: hy, maxR: p.splashRadius * 0.55, color: "#6366f1", life: 0.22, maxLife: 0.22 });
    const chainList = [];
    for (const e of state.enemies) {
      if (Math.hypot(e.x - hx, e.y - hy) <= p.splashRadius) chainList.push(e);
    }
    chainList.sort((a, b) => Math.hypot(a.x - hx, a.y - hy) - Math.hypot(b.x - hx, b.y - hy));
    const maxBounces = bpCtx.shockPair ? 3 : 2;
    for (const targetE of chainList.slice(0, maxBounces)) {
      state.fxSlashes.push({ x: targetE.x, y: targetE.y, color: "#a5b4fc", angle: rand() * Math.PI, life: 0.14, maxLife: 0.14 });
      applyDamageToEnemy(targetE, p.damage * critMult, p.armorPierce, 0, 0, sourceUnit, isCrit, { x: targetE.x, y: targetE.y }, bpCtx);
    }
  } else if (p.towerId === "tower_blade" && directTarget && state.enemies.includes(directTarget)) {
    spawnBurstParticles(hx, hy, "#2dd4bf", 7, "wind");
    state.fxSlashes.push({ x: hx, y: hy, color: "#5eead4", angle: Math.atan2(p.vy, p.vx) + 0.4, life: 0.2, maxLife: 0.2 });
    directTarget.armorDebuff = Math.min(12, (directTarget.armorDebuff || 0) + (bpCtx.blazePair ? 4 : 2));
    applyDamageToEnemy(directTarget, p.damage * critMult, true, 0, 0, sourceUnit, isCrit, { x: directTarget.x, y: directTarget.y }, bpCtx);
    for (const cleaveE of state.enemies) {
      if (cleaveE !== directTarget && Math.hypot(cleaveE.x - hx, cleaveE.y - hy) <= p.splashRadius) {
        applyDamageToEnemy(cleaveE, Math.round(p.damage * 0.65 * critMult), true, 0, 0, sourceUnit, false, { x: cleaveE.x, y: cleaveE.y }, bpCtx);
        break;
      }
    }
  } else if (directTarget && state.enemies.includes(directTarget)) {
    spawnBurstParticles(hx, hy, p.isUltArrow ? "#38bdf8" : "#86efac", 6, "wind");
    state.fxSlashes.push({ x: hx, y: hy, color: p.isUltArrow ? "#38bdf8" : "#fef08a", angle: Math.atan2(p.vy, p.vx), life: 0.18, maxLife: 0.18 });
    if (p.isUltArrow) directTarget.y = Math.max(1.1, directTarget.y - 0.45);
    if (directTarget.windTowerUid === p.towerUid) {
      directTarget.windMarks = Math.min(4, (directTarget.windMarks || 0) + 1);
    } else {
      directTarget.windTowerUid = p.towerUid;
      directTarget.windMarks = 1;
    }
    let arrowDmg = p.damage * critMult * (1 + directTarget.windMarks * 0.06);
    if (bpCtx.shieldArrowCombo && directTarget.stunTimer > 0) arrowDmg *= 1.15;

    // 铁壁护射联动：风刃弹射旁边另 1 只海怪
    if (p.ricochet && state.enemies.length > 1) {
      const bounceTarget = state.enemies.find((other) => other.uid !== directTarget.uid && Math.hypot(other.x - hx, other.y - hy) <= 3.0);
      if (bounceTarget) {
        state.projectiles.push({
          towerUid: p.towerUid,
          towerId: "tower_arrow",
          isUltArrow: true,
          ricochet: false,
          x: hx,
          y: hy,
          vx: 0,
          vy: -1,
          trail: [],
          targetUid: bounceTarget.uid,
          lastX: bounceTarget.x,
          lastY: bounceTarget.y,
          speed: 17.5,
          damage: Math.round(p.damage * 0.42),
          armorPierce: true,
          splashRadius: 0,
          slowPct: 0,
          slowSec: 0,
          critChance: p.critChance,
          critMult: p.critMult,
        });
      }
    }

    applyDamageToEnemy(directTarget, arrowDmg, p.armorPierce, p.slowPct, p.slowSec, sourceUnit, isCrit, { x: directTarget.x, y: directTarget.y }, bpCtx);
  }
}

function applyDamageToEnemy(enemy, rawDmg, armorPierce, slowPct, slowSec, sourceUnit, isCrit, pos, bpCtx = null) {
  const buffNums = getLordBuffNumbers();
  if (enemy.enemy_id === "enemy_siren_guard" && !armorPierce && rand() < 0.15) {
    pushPopText(pos.x, pos.y - 0.25, "闪避", "#c084fc");
    return;
  }
  const baseArmor = Math.max(0, enemy.armor - (enemy.armorDebuff || 0));
  const effArmor = armorPierce ? baseArmor * 0.45 : baseArmor;

  let vulnMult = 1.0;
  if (enemy.freezeTimer > 0 || enemy.frostStacks > 0 || enemy.slowTimer > 0) {
    vulnMult += (bpCtx && bpCtx.frostPair ? 0.28 : 0.15) + (buffNums.slowVulnBonus || 0);
  }
  if ((enemy.role === "armored" || enemy.role === "juggernaut" || enemy.role === "boss" || enemy.role === "elite") && buffNums.heavyBonusMult) {
    vulnMult *= buffNums.heavyBonusMult;
  }
  if (enemy.moltenArmorTimer > 0) {
    vulnMult *= enemy.enemy_id === "enemy_boss_abyss" ? 0.8 : 0.6;
  }
  if (enemy.enemy_id === "enemy_runner" && enemy.shellIntact && !armorPierce) {
    enemy.shellIntact = false;
    vulnMult *= 0.7;
  }

  let actual = Math.max(1, Math.round(rawDmg * vulnMult - effArmor));
  if ((enemy.whiteShield || 0) > 0) {
    const absorbed = Math.min(enemy.whiteShield, actual);
    enemy.whiteShield -= absorbed;
    actual -= absorbed;
  }
  enemy.hp -= actual;
  if (enemy.enemy_id === "enemy_boss_abyss" && enemy.hp > 0 && enemy.hp / enemy.maxHp <= (enemy.phaseShiftPct || 0)) {
    enemy.phaseShiftPct = Math.max(0, (enemy.phaseShiftPct || 0.75) - 0.25);
    enemy.moltenArmorTimer = Math.max(enemy.moltenArmorTimer, 2.0);
    pushPopText(enemy.x, enemy.y - 0.5, "深海幻雾!", "#c084fc");
  }
  enemy.hitFlash = 0.14;
  enemy.ghostDelay = 0.5;
  if (slowPct > 0) {
    const immuneBasicSlow = (enemy.enemy_id === "enemy_lava" || enemy.enemy_id === "enemy_boss_volcano" || enemy.enemy_id === "enemy_leviathan_eel") && slowPct <= 0.22;
    if (!immuneBasicSlow) {
      const effSlow = enemy.enemy_id === "enemy_squid" ? Math.min(0.3, slowPct * 0.5) : slowPct;
      enemy.slowPct = Math.max(enemy.slowPct, Math.min(0.62, effSlow));
      enemy.slowTimer = Math.max(enemy.slowTimer, slowSec);
    }
  }
  if (sourceUnit) sourceUnit.damageDealt += actual;
  if (isCrit && actual > 0) pushPopText(pos.x, pos.y - 0.25, `暴击 ${actual}`, "#dc2626");

  if (enemy.hp <= 0) {
    const idx = state.enemies.indexOf(enemy);
    if (idx >= 0) state.enemies.splice(idx, 1);
    if (enemy.enemy_id === "enemy_slime" && rand() < 0.25) {
      for (const ally of state.enemies) {
        if (Math.hypot(ally.x - pos.x, ally.y - pos.y) <= 1.6) {
          ally.hp = Math.min(ally.maxHp, ally.hp + Math.round(ally.maxHp * 0.05));
        }
      }
    }
    spawnBurstParticles(pos.x, pos.y, "#fff8e8", 7, "spark");
    spawnBurstParticles(pos.x, pos.y, "#67e8f9", 5, "spark");
    state.fxRings.push({ x: pos.x, y: pos.y, maxR: 0.9, color: "#fef08a", life: 0.26, maxLife: 0.26 });
    state.gold += enemy.reward;
    state.killsTotal += 1;
    state.killsByEnemy[enemy.enemy_id] = (state.killsByEnemy[enemy.enemy_id] || 0) + 1;
    saveData.bestiary_kills = saveData.bestiary_kills || {};
    saveData.bestiary_kills[enemy.enemy_id] = (saveData.bestiary_kills[enemy.enemy_id] || 0) + 1;
    if (sourceUnit) sourceUnit.kills += 1;
    state.flyCoins.push({ sx: pos.x, sy: pos.y, t: 0 });
    pushPopText(pos.x, pos.y - 0.2, `+${enemy.reward}`, "#d97706");
    sound.playCoin();
    if (enemy.role === "boss" && getTuningVal("screen_shake_enabled", true)) {
      state.shakeTimer = 0.3;
    }
    gainXp(enemy.xp || 12);
  }
}

function formatDuration(sec) {
  const s = Math.max(0, Math.floor(sec || 0));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(m).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
}

function buildEndAdviceHtml(isVictory, stars, waves) {
  if (isVictory && stars >= 3) return "";
  const boss = state.enemies.find((e) => e.role === "boss");
  const wId = getActiveWallId();
  if (isVictory) {
    const gap = Math.max(1, state.maxLives - state.lives);
    const tip = wId === "frost"
      ? `失血 ${gap} 点：前排蓝框放寒霜祭司可加宽霜带防漏怪`
      : `失血 ${gap} 点：前排橙框竖放铁卫破盾击退，稳守满血三星`;
    return `<div class="advice-row"><span class="advice-tag is-tip">提示</span><span>${tip}</span></div>`;
  }
  const bossPct = boss ? Math.max(1, Math.ceil((boss.hp / Math.max(1, boss.maxHp)) * 100)) : 0;
  const tip = boss && boss.hp > boss.maxHp * 0.45
    ? `首领余血 ${bossPct}%：多凑「冰+火」「电+冰」，并留电鳗打断回血读条`
    : `止步第 ${state.waveIndex + 1}/${waves.length} 波：利用前排连墙位或在大厅强化城墙耐久`;
  return `<div class="advice-row"><span class="advice-tag is-tip">建议</span><span>${tip}</span></div>`;
}

// --- 胜负结算 ---
function triggerVictory() {
  state.phase = "VICTORY";
  state.scene = "win";
  state.dangerActive = false;
  closeSpotPopover();
  DOM.pauseMiniBar.classList.add("hidden");
  DOM.waveSurgeBanner.classList.add("hidden");
  DOM.bossHpWrap.classList.add("hidden");

  const lvl = getActiveLevelDef();
  const waves = getActiveWaves();
  const stars = state.lives >= state.maxLives ? 3 : state.lives >= 12 ? 2 : 1;
  const shellReward = 40 + state.currentLevelId * 25 + stars * 12 + Math.floor(state.killsTotal / 8);
  const clearSec = Math.max(1, Math.round(state.stageElapsedSec));
  saveData.shells = (saveData.shells || 0) + shellReward;
  saveData.stars_by_level = saveData.stars_by_level || { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  const prevStars = saveData.stars_by_level[state.currentLevelId] || 0;
  const reefReward = stars > prevStars
    ? (prevStars === 0 ? 10 + state.currentLevelId * 2 : 0) + (stars - prevStars) * 4
    : 0;
  if (reefReward > 0) saveData.reefs = (saveData.reefs || 0) + reefReward;
  saveData.stars_by_level[state.currentLevelId] = Math.max(prevStars, stars);
  saveData.best_time_by_level = saveData.best_time_by_level || { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  const prevBest = saveData.best_time_by_level[state.currentLevelId] || 0;
  if (prevBest === 0 || clearSec < prevBest) {
    saveData.best_time_by_level[state.currentLevelId] = clearSec;
  }
  saveData.best_stars = Math.max(saveData.best_stars, stars);
  saveData.highest_wave = Math.max(saveData.highest_wave || 0, waves.length);
  saveData.total_wins += 1;
  persistSave();

  DOM.victoryTitle.textContent = `第 ${state.currentLevelId} 关 · ${lvl.name}`;
  DOM.victoryStars.innerHTML = "";
  for (let i = 0; i < 3; i++) {
    const img = document.createElement("img");
    img.src = `assets/shared/star.png?v=${ASSET_VER}`;
    img.alt = "星级";
    img.className = `victory-star ${i < stars ? "" : "dimmed"}`;
    DOM.victoryStars.appendChild(img);
  }
  DOM.victorySummary.textContent = `城墙 ${state.lives}/${state.maxLives} · 领主 Lv.${state.lordLevel} · 击退 ${state.killsTotal} · 耗时 ${formatDuration(state.stageElapsedSec)}`;
  if (DOM.victoryShellReward) {
    DOM.victoryShellReward.textContent = `+${shellReward} 珊瑚贝壳${reefReward > 0 ? ` · +${reefReward} 礁石` : ""}`;
  }
  if (DOM.victoryAdviceBox) {
    const advHtml = buildEndAdviceHtml(true, stars, waves);
    DOM.victoryAdviceBox.innerHTML = advHtml;
    DOM.victoryAdviceBox.classList.toggle("hidden", !advHtml);
  }

  let mvp = null;
  for (const u of state.placedUnits) {
    if (!mvp || u.damageDealt > mvp.damageDealt) mvp = u;
  }
  if (mvp) {
    const def = getTowerDef(mvp.tower_id);
    DOM.mvpBanner.classList.remove("hidden");
    DOM.mvpBanner.innerHTML = `<img src="${def.sprite}?v=${ASSET_VER}" alt="${def.name}" /><div><strong>王牌 · ${def.name} (${mvp.level}星)</strong><br/>输出 ${mvp.damageDealt} · 击退 ${mvp.kills}</div>`;
  } else {
    DOM.mvpBanner.classList.add("hidden");
  }

  const stageEnemyIds = new Set();
  for (const w of waves) {
    for (const g of w.groups || []) stageEnemyIds.add(g.enemy_id);
  }
  DOM.bestiaryGrid.innerHTML = "";
  for (const e of config.enemies) {
    if (!stageEnemyIds.has(e.enemy_id)) continue;
    const card = document.createElement("div");
    card.className = "bestiary-card";
    const count = state.killsByEnemy[e.enemy_id] || 0;
    card.innerHTML = `<img src="${e.sprite}?v=${ASSET_VER}" alt="${e.name}" /><div><div class="bestiary-name">${e.name}</div><div style="font-size:10px;color:#73593f;">x${count}</div></div>`;
    DOM.bestiaryGrid.appendChild(card);
  }

  const maxStage = (config.levels || []).length || 5;
  DOM.btnVictoryNext.textContent = state.currentLevelId < maxStage ? `挑战第 ${state.currentLevelId + 1} 关` : "重温第 1 关";

  DOM.victoryModal.classList.remove("hidden");
  sound.playVictory();
  syncHud();
}

function triggerDefeat() {
  state.phase = "DEFEAT";
  state.scene = "fail";
  closeSpotPopover();
  DOM.pauseMiniBar.classList.add("hidden");
  DOM.waveSurgeBanner.classList.add("hidden");
  DOM.bossHpWrap.classList.add("hidden");
  const waves = getActiveWaves();
  const shellReward = 12 + state.waveIndex * 6 + Math.floor(state.killsTotal / 10);
  saveData.shells = (saveData.shells || 0) + shellReward;
  persistSave();
  DOM.defeatSummary.textContent = `第 ${state.currentLevelId} 关 · 第 ${state.waveIndex + 1}/${waves.length} 波 · 耗时 ${formatDuration(state.stageElapsedSec)} · 击退 ${state.killsTotal}`;
  if (DOM.defeatShellReward) DOM.defeatShellReward.textContent = `+${shellReward} 珊瑚贝壳`;
  if (DOM.defeatAdviceBox) DOM.defeatAdviceBox.innerHTML = buildEndAdviceHtml(false, 0, waves);
  DOM.defeatModal.classList.remove("hidden");
  sound.playDefeat();
  syncHud();
}

// --- HUD 与 4 格暂存槽同步 ---
function syncHud() {
  DOM.livesVal.textContent = `${state.lives}/${state.maxLives}`;
  if (state.wallShield > 0) {
    DOM.wallShieldBadge.textContent = `+${state.wallShield}盾`;
    DOM.wallShieldBadge.classList.remove("hidden");
  } else {
    DOM.wallShieldBadge.classList.add("hidden");
  }
  const lvl = getActiveLevelDef();
  const waves = getActiveWaves();
  DOM.goldVal.textContent = String(state.gold);
  DOM.stageTag.textContent = `${state.currentLevelId}关`;
  DOM.waveTotalVal.textContent = String(waves.length);
  DOM.waveVal.textContent = String(Math.min(waves.length, state.waveIndex + 1));
  if (DOM.stageTimerVal) DOM.stageTimerVal.textContent = formatDuration(state.stageElapsedSec);

  DOM.btnSpeed.textContent = state.isFastForward ? "2x" : "1x";
  DOM.btnSpeed.classList.toggle("active-speed", state.isFastForward);
  DOM.btnPause.textContent = state.paused ? "继续" : "暂停";
  DOM.btnPause.classList.toggle("active-speed", state.paused);
  DOM.btnMute.classList.toggle("muted", sound.muted);

  const b = getLordBuffNumbers();
  DOM.lordLvBadge.textContent = `Lv.${state.lordLevel}`;
  DOM.twoStarBadge.textContent = `2星 ${Math.round(getTwoStarChance() * 100)}%`;
  DOM.lordBuffLive.textContent = b.shortTag || b.name;

  const unlockedCount = state.spots.filter((s) => s.unlocked).length;
  const xpNeed = getXpNeededForLevel(state.lordLevel);
  DOM.xpFill.style.width = `${Math.min(100, (state.xp / Math.max(1, xpNeed)) * 100)}%`;
  DOM.boardCountText.textContent = `已解锁 ${unlockedCount}/18`;

  const bpCtx = computeBackpackContext();
  DOM.synergyBar.innerHTML = "";
  if (bpCtx.chips.length === 0) {
    DOM.synergyBar.innerHTML = `<span class="syn-hint-pill">星标：冰+火</span><span class="syn-hint-pill">星标：盾+箭</span>`;
  } else {
    for (const ch of bpCtx.chips) {
      const span = document.createElement("span");
      span.className = `syn-chip ${ch.cls === "star" ? "shield" : ch.cls}`;
      span.textContent = ch.text;
      DOM.synergyBar.appendChild(span);
    }
  }

  const cost = getSummonCost();
  DOM.summonCostVal.textContent = String(cost);
  const trayFull = state.drawTray.every((s) => s !== null);
  DOM.btnSummon.disabled =
    Boolean(state.slotSpin) ||
    state.gold < cost ||
    trayFull ||
    state.phase === "LORD_PICK" ||
    state.phase === "VICTORY" ||
    state.phase === "DEFEAT";

  const pityLimit = config.economy.dps_pity_threshold || 3;
  DOM.pityPips.innerHTML = "";
  for (let i = 0; i < pityLimit; i++) {
    const pip = document.createElement("span");
    pip.className = `pity-pip ${i < state.pityCount ? "filled" : ""}`;
    DOM.pityPips.appendChild(pip);
  }

  if (state.phase === "PREP") {
    DOM.waveBanner.classList.remove("hidden");
    DOM.prepText.textContent = state.waitingFirstUnit && state.placedUnits.length === 0
      ? "上阵1兵开战"
      : `${Math.max(0, state.prepTimer).toFixed(1)}s`;
    DOM.earlyBonusVal.textContent = String(getTuningVal("early_call_bonus_gold", config.economy.early_call_bonus_gold));
  } else {
    DOM.waveBanner.classList.add("hidden");
  }

  const boss = state.enemies.find((e) => e.role === "boss");
  if (boss && state.scene === "gameplay") {
    DOM.bossHpWrap.classList.remove("hidden");
    DOM.bossTitleText.textContent = boss.name || lvl.boss_name || "巨螯蟹王";
    DOM.bossHpNum.textContent = `${Math.max(0, Math.round(boss.hp))}/${boss.maxHp}`;
    DOM.bossHpFill.style.width = `${Math.max(0, (boss.hp / boss.maxHp) * 100)}%`;
    if (DOM.bossCastChip && DOM.bossCastTrack && DOM.bossCastFill) {
      if ((boss.castTimer || 0) > 0 && (boss.castMax || 0) > 0) {
        const castPct = Math.max(0, Math.min(100, (1 - boss.castTimer / boss.castMax) * 100));
        DOM.bossCastChip.textContent = `蓄力【${boss.castSkillName || "大招"}】· 可打断`;
        DOM.bossCastChip.className = "boss-cast-chip";
        DOM.bossCastTrack.classList.remove("hidden");
        DOM.bossCastFill.style.width = `${castPct}%`;
      } else if (state.bossStatusTimer > 0 && state.bossStatusText) {
        DOM.bossCastChip.textContent = state.bossStatusText;
        DOM.bossCastChip.className = `boss-cast-chip ${state.bossStatusKind === "heal" ? "is-heal" : "is-interrupted"}`;
        DOM.bossCastTrack.classList.add("hidden");
      } else {
        DOM.bossCastChip.classList.add("hidden");
        DOM.bossCastTrack.classList.add("hidden");
      }
    }
  } else {
    DOM.bossHpWrap.classList.add("hidden");
  }
}

function renderDrawTray() {
  DOM.drawSlots.innerHTML = "";
  const selUnit = state.selectedDrawIdx !== null ? state.drawTray[state.selectedDrawIdx] : null;
  state.drawTray.forEach((unit, idx) => {
    const el = document.createElement("div");
    el.className = "draw-slot";
    el.dataset.drawIndex = String(idx);
    el.dataset.testid = `draw-slot-${idx}`;

    if (unit) {
      el.classList.add("filled");
      if (state.selectedDrawIdx === idx) el.classList.add("selected");
      if (
        selUnit &&
        idx !== state.selectedDrawIdx &&
        selUnit.tower_id === unit.tower_id &&
        selUnit.level === unit.level &&
        unit.level < 4
      ) {
        el.classList.add("merge-highlight");
      }
      const def = getTowerDef(unit.tower_id);
      const tag = document.createElement("span");
      tag.className = `draw-faction-tag ${def.faction}`;
      tag.textContent = FACTION_META[def.faction]?.label || "";
      el.appendChild(tag);

      const shp = document.createElement("span");
      shp.className = "draw-shape-tag";
      shp.textContent = def.shape_label;
      el.appendChild(shp);

      const img = document.createElement("img");
      img.className = "draw-sprite";
      img.src = `${def.sprite}?v=${ASSET_VER}`;
      img.alt = def.name;
      el.appendChild(img);

      const stars = document.createElement("div");
      stars.className = "draw-stars";
      for (let s = 0; s < unit.level; s++) {
        const stImg = document.createElement("img");
        stImg.src = `assets/shared/star.png?v=${ASSET_VER}`;
        stImg.alt = "星";
        stImg.className = "draw-star-img";
        stars.appendChild(stImg);
      }
      el.appendChild(stars);
    } else {
      const span = document.createElement("span");
      span.className = "draw-empty-hint";
      span.textContent = "+";
      el.appendChild(span);
    }
    DOM.drawSlots.appendChild(el);
  });
}

// --- Canvas 渲染（6x3 背包多格方阵 + 相邻星标 + 四大流派特效） ---
function drawSpriteCentered(img, cx, cy, size, flipX = false, scaleY = 1) {
  if (!img || !img.naturalWidth) return;
  const aspect = img.naturalWidth / img.naturalHeight;
  let w = size;
  let h = size;
  if (aspect >= 1) h = size / aspect;
  else w = size * aspect;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(flipX ? -1 : 1, scaleY);
  ctx.drawImage(img, -w / 2, -h / 2, w, h);
  ctx.restore();
}

function drawSnowflakeRing(cx, cy, radius, color, alpha) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.globalAlpha = alpha;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.stroke();
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * radius * 0.4, cy + Math.sin(a) * radius * 0.4);
    ctx.lineTo(cx + Math.cos(a) * radius, cy + Math.sin(a) * radius);
    ctx.stroke();
  }
  ctx.restore();
}

function getBackpackMetrics() {
  const { bgW, bgH } = state.layout;
  const stepX = (1.44 / config.map.cols) * bgW;
  const stepY = (1.06 / config.map.rows) * bgH;
  const cellW = Math.min(54, stepX - 5);
  const cellH = Math.min(41, stepY - 5);
  return { stepX, stepY, cellW, cellH };
}

function render() {
  const { width, height, dpr, bgX, bgY, bgW, bgH } = state.layout;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, width, height);

  ctx.save();
  if (state.shakeTimer > 0) {
    const mag = 4.0;
    ctx.translate((Math.random() - 0.5) * mag, (Math.random() - 0.5) * mag);
  }

  const activeLvl = getActiveLevelDef();
  const bg = sprites[activeLvl.bg_key] || sprites.bg_island;
  if (bg && bg.naturalWidth) ctx.drawImage(bg, bgX, bgY, bgW, bgH);
  else {
    ctx.fillStyle = "#268295";
    ctx.fillRect(0, 0, width, height);
  }

  // 海面动态海浪亮线与浪花反光
  const waveRgb = activeLvl.boss_aura === "magma" ? "253, 186, 116" : activeLvl.boss_aura === "abyss" ? "216, 180, 254" : activeLvl.boss_aura === "leviathan" ? "254, 240, 138" : activeLvl.boss_aura === "tidal" ? "165, 243, 252" : "255, 255, 255";
  for (let w = 0; w < 3; w++) {
    const wy = 2.6 + w * 0.48 + Math.sin(state.animClock * 1.8 + w * 1.4) * 0.12;
    const wPt = gridToScreen(1.2, wy);
    const wEnd = gridToScreen(8.8, wy);
    ctx.save();
    ctx.strokeStyle = `rgba(${waveRgb}, ${0.22 - w * 0.04})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let x = wPt.x; x <= wEnd.x; x += 18) {
      const oy = Math.sin((x * 0.05) + state.animClock * 2.5 + w) * 3;
      if (x === wPt.x) ctx.moveTo(x, wPt.y + oy);
      else ctx.lineTo(x, wPt.y + oy);
    }
    ctx.stroke();
    ctx.restore();
  }

  for (const mz of state.magmaZones) {
    const pt = gridToScreen(mz.x, mz.y);
    const rPx = rangeToPx(mz.radius);
    const pulse = 0.92 + Math.sin(state.animClock * 12) * 0.08;
    const alpha = Math.min(0.45, (mz.life / mz.maxLife) * 0.55);
    ctx.save();
    ctx.fillStyle = `rgba(249, 115, 22, ${alpha})`;
    ctx.strokeStyle = `rgba(239, 68, 68, ${alpha * 1.5})`;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, rPx * pulse, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  if (state.wallShield > 0) {
    const wallLeft = gridToScreen(0.8, config.map.seawall_y);
    const wallRight = gridToScreen(9.2, config.map.seawall_y);
    const shimmer = 0.45 + 0.2 * Math.sin(state.animClock * 5);
    ctx.save();
    ctx.strokeStyle = `rgba(56, 189, 248, ${shimmer})`;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(wallLeft.x, wallLeft.y);
    ctx.lineTo(wallRight.x, wallRight.y);
    ctx.stroke();
    ctx.restore();
  }
  if (state.dangerActive) {
    const wallLeft = gridToScreen(0.7, config.map.seawall_y);
    const wallRight = gridToScreen(9.3, config.map.seawall_y);
    const alpha = 0.3 + 0.35 * Math.sin(state.animClock * 8);
    ctx.save();
    ctx.strokeStyle = `rgba(239, 68, 68, ${alpha})`;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(wallLeft.x, wallLeft.y);
    ctx.lineTo(wallRight.x, wallRight.y);
    ctx.stroke();
    ctx.restore();
  }

  // 珊瑚城墙实机大血条（直接嵌在城墙正中上方，城墙耐久与潮汐护盾一眼可见）
  {
    const wallBarPt = gridToScreen(5.0, config.map.seawall_y - 0.14);
    const wbW = Math.min(148, bgW * 0.36);
    const wbH = 12;
    const bx = wallBarPt.x - wbW / 2;
    const by = wallBarPt.y - wbH / 2;
    const hpRatio = Math.max(0, Math.min(1, state.lives / Math.max(1, state.maxLives)));

    ctx.save();
    ctx.fillStyle = "rgba(42, 26, 15, 0.88)";
    ctx.strokeStyle = "#fff8e8";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.roundRect(bx - 2, by - 2, wbW + 4, wbH + 4, 6);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = hpRatio <= 0.35 ? "#f59e0b" : "#ef4444";
    ctx.beginPath();
    ctx.roundRect(bx, by, wbW * hpRatio, wbH, 4);
    ctx.fill();

    ctx.font = "900 9px 'PingFang SC', sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#ffffff";
    const shieldStr = state.wallShield > 0 ? ` +${state.wallShield}盾` : "";
    ctx.fillText(`城墙 ${state.lives}/${state.maxLives}${shieldStr}`, wallBarPt.x, wallBarPt.y + 0.5);
    ctx.restore();
  }

  const bpCtx = computeBackpackContext();
  if (bpCtx.wallId === "frost" && state.frostStripActive > 0) {
    const depth = bpCtx.wallLinkCount > 0 ? 2.55 : 1.55;
    const pTop = gridToScreen(0.8, config.map.seawall_y - depth);
    const pBot = gridToScreen(9.2, config.map.seawall_y);
    ctx.save();
    ctx.fillStyle = bpCtx.wallLinkCount > 0 ? "rgba(56, 189, 248, 0.28)" : "rgba(103, 232, 249, 0.2)";
    ctx.strokeStyle = bpCtx.wallLinkCount > 0 ? "rgba(14, 165, 233, 0.72)" : "rgba(34, 211, 238, 0.52)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(pTop.x, pTop.y, pBot.x - pTop.x, pBot.y - pTop.y, 10);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
  for (const wl of bpCtx.wallLinks) {
    const uPt = gridToScreen(wl.x, wl.y);
    const wPt = gridToScreen(wl.x, wl.wallY);
    ctx.save();
    ctx.strokeStyle = bpCtx.wallId === "frost" ? "#06b6d4" : "#f59e0b";
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(wPt.x, wPt.y);
    ctx.lineTo(uPt.x, uPt.y);
    ctx.stroke();
    ctx.fillStyle = bpCtx.wallId === "frost" ? "#22d3ee" : "#fbbf24";
    ctx.beginPath();
    ctx.arc(wPt.x, wPt.y, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // 1) 渲染 6x3 背包底层单元格
  const { stepX, stepY, cellW, cellH } = getBackpackMetrics();
  for (const sp of state.spots) {
    const pt = gridToScreen(sp.x, sp.y);
    const x0 = pt.x - cellW / 2;
    const y0 = pt.y - cellH / 2;
    const isWLink = isWallLinkCell(sp.r, sp.c);
    const wAccent = bpCtx.wallId === "frost" ? "#06b6d4" : "#f59e0b";

    if (!sp.unlocked) {
      ctx.save();
      ctx.fillStyle = "rgba(18, 30, 34, 0.34)";
      ctx.strokeStyle = isWLink ? wAccent : "rgba(255, 248, 228, 0.34)";
      ctx.setLineDash([4, 3]);
      ctx.lineWidth = isWLink ? 1.8 : 1.3;
      ctx.beginPath();
      ctx.roundRect(x0, y0, cellW, cellH, 7);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
      drawSpriteCentered(sprites.lock, pt.x - 10, pt.y, 12);
      ctx.save();
      ctx.font = "900 8px 'PingFang SC', sans-serif";
      ctx.textAlign = "left";
      ctx.fillStyle = "#fff8e8";
      ctx.fillText(`Lv.${sp.unlockLevel}`, pt.x - 1, pt.y + 3);
      ctx.restore();
    } else {
      ctx.save();
      ctx.fillStyle = isWLink
        ? (bpCtx.wallId === "frost" ? "rgba(207, 250, 254, 0.88)" : "rgba(254, 243, 199, 0.88)")
        : "rgba(252, 245, 224, 0.78)";
      ctx.strokeStyle = isWLink ? wAccent : "rgba(59, 40, 24, 0.55)";
      ctx.lineWidth = isWLink ? 2.2 : 1.4;
      ctx.beginPath();
      ctx.roundRect(x0, y0, cellW, cellH, 7);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = "rgba(255, 255, 255, 0.68)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x0 + 6, y0 + 2);
      ctx.lineTo(x0 + cellW - 6, y0 + 2);
      ctx.stroke();
      ctx.restore();
    }
    if (isWLink) {
      ctx.save();
      ctx.fillStyle = wAccent;
      ctx.beginPath();
      ctx.roundRect(x0 + cellW - 22, y0 - 5, 22, 10, 4);
      ctx.fill();
      ctx.font = "900 7px 'PingFang SC', sans-serif";
      ctx.fillStyle = "#ffffff";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(bpCtx.wallId === "frost" ? "冰连" : "盾连", x0 + cellW - 11, y0);
      ctx.restore();
    }
  }

  // 2) 渲染背包多格占位单位（1x1, 2x1, 1x2 合并卡片）
  for (const u of state.placedUnits) {
    if (state.drag && state.drag.active && state.drag.source === "board" && state.drag.unitUid === u.uid) continue;
    const center = getUnitCenterGrid(u);
    const pt = gridToScreen(center.x, center.y);
    const boxW = cellW + (u.w - 1) * stepX;
    const boxH = cellH + (u.h - 1) * stepY;
    const x0 = pt.x - boxW / 2;
    const y0 = pt.y - boxH / 2;

    const def = getTowerDef(u.tower_id);
    const fMeta = FACTION_META[def.faction];

    ctx.save();
    ctx.fillStyle = fMeta.bg;
    ctx.strokeStyle = state.selectedUnitUid === u.uid ? "#2563eb" : fMeta.color;
    ctx.lineWidth = state.selectedUnitUid === u.uid ? 3 : 2;
    ctx.beginPath();
    ctx.roundRect(x0, y0, boxW, boxH, 9);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    if (u.level >= 4) {
      const pulse = 1 + Math.sin(state.animClock * 5) * 0.05;
      ctx.save();
      ctx.strokeStyle = "rgba(245, 158, 11, 0.9)";
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.roundRect(pt.x - (boxW * pulse) / 2, pt.y - (boxH * pulse) / 2, boxW * pulse, boxH * pulse, 10);
      ctx.stroke();
      ctx.restore();
    }

    const scaleBounce = 1 - u.recoil * 0.12;
    const baseSz = u.w > 1 || u.h > 1 ? 44 : 33;
    drawSpriteCentered(sprites[u.tower_id], pt.x, pt.y - 4, baseSz + u.level * 1.5, false, scaleBounce);

    // 左上角流派标
    ctx.save();
    ctx.fillStyle = fMeta.color;
    ctx.beginPath();
    ctx.roundRect(x0 + 2, y0 + 2, 13, 11, 3);
    ctx.fill();
    ctx.font = "900 8px 'PingFang SC', sans-serif";
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.fillText(fMeta.label, x0 + 8.5, y0 + 10);
    ctx.restore();

    // 星级展示与底部金色大招 CD 充能条
    if (u.level >= 4) {
      drawSpriteCentered(sprites.max_crown, pt.x, y0 + 8, 15);
      drawSpriteCentered(sprites.sparkle_star, pt.x + 12, y0 + 10, 10);
    } else {
      const starW = 9;
      const sx = pt.x - ((u.level - 1) * starW) / 2;
      for (let s = 0; s < u.level; s++) {
        drawSpriteCentered(sprites.star, sx + s * starW, y0 + boxH - 8, 9);
      }
    }
    const maxCd = getTowerStats(u, bpCtx).ultMaxCd || 8.0;
    const chargeRatio = Math.max(0, Math.min(1, 1 - (u.ultCd || 0) / maxCd));
    ctx.save();
    ctx.fillStyle = "rgba(18, 28, 38, 0.72)";
    ctx.fillRect(x0 + 4, y0 + boxH - 4.5, boxW - 8, 3);
    ctx.fillStyle = chargeRatio >= 0.99 ? "#fde047" : u.ultFreezeTimer > 0 ? "#a855f7" : "#f59e0b";
    ctx.fillRect(x0 + 4, y0 + boxH - 4.5, (boxW - 8) * chargeRatio, 3);
    ctx.restore();
    if (u.paralyzeTimer > 0) {
      ctx.save();
      ctx.strokeStyle = "#fde047";
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.roundRect(x0 + 1, y0 + 1, boxW - 2, boxH - 2, 8);
      ctx.stroke();
      ctx.restore();
    }

    if (state.selectedUnitUid === u.uid) {
      const rPx = rangeToPx(getTowerStats(u, bpCtx).range);
      ctx.save();
      ctx.fillStyle = "rgba(92, 225, 230, 0.13)";
      ctx.strokeStyle = "rgba(255, 255, 255, 0.88)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, rPx, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
  }

  // 3) 相邻背包星标连接图标
  for (const pin of bpCtx.starPins) {
    const pt = gridToScreen(pin.x, pin.y);
    drawSpriteCentered(sprites.sparkle_star, pt.x, pt.y, 14);
  }

  // 4) 手持/拖拽：同星2合1金框 + 可替换上阵蓝框 + 多格预览
  const selDrawUnit = state.selectedDrawIdx !== null ? state.drawTray[state.selectedDrawIdx] : null;
  const activeHand = state.drag && state.drag.active ? state.drag.unit : selDrawUnit;
  if (activeHand) {
    const isFromDraw = (state.drag && state.drag.source === "draw") || (!state.drag && selDrawUnit !== null);
    for (const u of state.placedUnits) {
      if (state.drag && state.drag.unitUid === u.uid) continue;
      const canMerge = u.tower_id === activeHand.tower_id && u.level === activeHand.level && u.level < 4;
      const canSwap = isFromDraw && !canMerge && smartAnchorForDrop(activeHand.w, activeHand.h, u.anchorR, u.anchorC, u.uid).valid;
      if (canMerge || canSwap) {
        const cPt = gridToScreen(getUnitCenterGrid(u).x, getUnitCenterGrid(u).y);
        const bw = cellW + (u.w - 1) * stepX;
        const bh = cellH + (u.h - 1) * stepY;
        const pulse = 1 + Math.sin(state.animClock * 8) * 0.06;
        ctx.save();
        ctx.strokeStyle = canMerge ? "#f59e0b" : "#0ea5e9";
        if (canSwap) ctx.setLineDash([5, 3]);
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.roundRect(cPt.x - (bw * pulse) / 2, cPt.y - (bh * pulse) / 2, bw * pulse, bh * pulse, 10);
        ctx.stroke();
        ctx.restore();
      }
    }
  }

  const previewHover = (state.drag && state.drag.active && state.drag.hoverCell)
    ? { unit: state.drag.unit, source: state.drag.source, unitUid: state.drag.unitUid, hoverCell: state.drag.hoverCell }
    : (selDrawUnit && state.hoverCell ? { unit: selDrawUnit, source: "draw", unitUid: null, hoverCell: state.hoverCell } : null);

  if (previewHover) {
    const hoverCell = previewHover.hoverCell;
    const u = previewHover.unit;
    const ignoreUid = previewHover.source === "board" ? previewHover.unitUid : null;
    const targetUnit = findPlacedUnitAtRC(hoverCell.r, hoverCell.c);
    const snap = targetUnit && targetUnit.uid !== ignoreUid && previewHover.source === "draw"
      ? smartAnchorForDrop(u.w, u.h, targetUnit.anchorR, targetUnit.anchorC, targetUnit.uid)
      : targetUnit && targetUnit.uid !== ignoreUid && previewHover.source === "board" && targetUnit.w === u.w && targetUnit.h === u.h
      ? { r: targetUnit.anchorR, c: targetUnit.anchorC, valid: true }
      : smartAnchorForDrop(u.w, u.h, hoverCell.r, hoverCell.c, ignoreUid);

    const anchorCell = getCell(snap.r, snap.c);
    if (anchorCell) {
      // 完整占地每格高亮（1x1 / 2x1 / 1x2 一目了然）
      for (let dr = 0; dr < u.h; dr++) {
        for (let dc = 0; dc < u.w; dc++) {
          const fc = getCell(snap.r + dr, snap.c + dc);
          if (!fc) continue;
          const fPt = gridToScreen(fc.x, fc.y);
          ctx.save();
          ctx.fillStyle = snap.valid ? "rgba(34, 197, 94, 0.28)" : "rgba(239, 68, 68, 0.28)";
          ctx.strokeStyle = snap.valid ? "#16a34a" : "#dc2626";
          ctx.setLineDash([4, 3]);
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.roundRect(fPt.x - cellW / 2, fPt.y - cellH / 2, cellW, cellH, 7);
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        }
      }

      // 实时预览即将接通或断开的相邻星标连线
      if (snap.valid) {
        const simUnits = state.placedUnits.map((it) => Object.assign({}, it));
        if (previewHover.source === "board") {
          const moved = simUnits.find((it) => it.uid === previewHover.unitUid);
          const swapTgt = targetUnit && targetUnit.uid !== previewHover.unitUid ? simUnits.find((it) => it.uid === targetUnit.uid) : null;
          if (moved && swapTgt && swapTgt.w === moved.w && swapTgt.h === moved.h) {
            swapTgt.anchorR = moved.anchorR;
            swapTgt.anchorC = moved.anchorC;
            moved.anchorR = snap.r;
            moved.anchorC = snap.c;
          } else if (moved && !swapTgt) {
            moved.anchorR = snap.r;
            moved.anchorC = snap.c;
          }
        } else {
          const filtered = targetUnit ? simUnits.filter((it) => it.uid !== targetUnit.uid) : simUnits;
          filtered.push({ uid: u.uid || 999999, tower_id: u.tower_id, level: u.level, w: u.w, h: u.h, anchorR: snap.r, anchorC: snap.c });
          simUnits.splice(0, simUnits.length, ...filtered);
        }
        const simCtx = computeBackpackContext(simUnits);
        const oldMap = new Map(bpCtx.linkDetails.map((l) => [l.pairKey, l]));
        const newMap = new Map(simCtx.linkDetails.map((l) => [l.pairKey, l]));
        const previewNotes = [];

        for (const [k, lnk] of newMap.entries()) {
          if (!oldMap.has(k)) {
            const p1 = gridToScreen(lnk.x1, lnk.y1);
            const p2 = gridToScreen(lnk.x2, lnk.y2);
            ctx.save();
            ctx.strokeStyle = "#22c55e";
            ctx.lineWidth = 3.2;
            ctx.setLineDash([5, 3]);
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
            ctx.restore();
            previewNotes.push({ x: (p1.x + p2.x) * 0.5, y: (p1.y + p2.y) * 0.5 - 10, text: `+接通 ${lnk.label}`, fill: "#16a34a" });
          }
        }
        for (const [k, lnk] of oldMap.entries()) {
          if (!newMap.has(k)) {
            const p1 = gridToScreen(lnk.x1, lnk.y1);
            const p2 = gridToScreen(lnk.x2, lnk.y2);
            ctx.save();
            ctx.strokeStyle = "#ef4444";
            ctx.lineWidth = 2.6;
            ctx.setLineDash([3, 3]);
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
            ctx.restore();
            previewNotes.push({ x: (p1.x + p2.x) * 0.5, y: (p1.y + p2.y) * 0.5 + 12, text: `-断开 ${lnk.label}`, fill: "#dc2626" });
          }
        }
        for (const note of previewNotes.slice(0, 2)) {
          ctx.save();
          ctx.font = "900 10px 'PingFang SC', sans-serif";
          const tw = ctx.measureText(note.text).width + 10;
          ctx.fillStyle = note.fill;
          ctx.beginPath();
          ctx.roundRect(note.x - tw / 2, note.y - 9, tw, 17, 6);
          ctx.fill();
          ctx.fillStyle = "#ffffff";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(note.text, note.x, note.y);
          ctx.restore();
        }
      }
    }
    if (state.drag && state.drag.active && state.drag.localY < state.layout.height) {
      const rPx = rangeToPx(getTowerStats(u, bpCtx).range);
      ctx.save();
      ctx.fillStyle = "rgba(255, 209, 102, 0.12)";
      ctx.strokeStyle = "rgba(255, 226, 140, 0.85)";
      ctx.setLineDash([6, 4]);
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(state.drag.localX, state.drag.localY, rPx, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
  }

  // 5) 海怪渲染（受击挤压震颤 + 多面冰棱晶笼 + 烈焰灼烧 + 眩晕金星）
  const sortedEnemies = [...state.enemies].sort((a, b) => a.y - b.y);
  for (const e of sortedEnemies) {
    const pt = gridToScreen(e.x, e.y);
    const sz =
      e.role === "boss"
        ? 64
        : e.role === "elite"
        ? 48
        : e.role === "juggernaut"
        ? 44
        : e.role === "armored"
        ? 40
        : e.role === "agile"
        ? 38
        : 34;
    const bob = e.freezeTimer > 0 || e.stunTimer > 0 ? 0 : Math.abs(Math.sin(state.animClock * 8 + e.uid)) * 2.5;
    const hitSquash = e.hitFlash > 0 ? 0.86 : 1;

    if (e.burnTimer > 0) {
      ctx.save();
      const flPulse = 0.85 + Math.sin(state.animClock * 18 + e.uid) * 0.15;
      ctx.fillStyle = "rgba(249, 115, 22, 0.25)";
      ctx.strokeStyle = "#f97316";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y + 4, sz * 0.4 * flPulse, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    } else if (e.slowTimer > 0 && e.freezeTimer <= 0) {
      ctx.save();
      ctx.strokeStyle = "rgba(92, 225, 230, 0.92)";
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, sz * 0.44, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    if (e.role === "boss" && e.moltenArmorTimer > 0) {
      const armorPulse = 0.92 + Math.sin(state.animClock * 16 + e.uid) * 0.08;
      ctx.save();
      ctx.fillStyle = "rgba(251, 146, 60, 0.34)";
      ctx.strokeStyle = "#fde047";
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y + 2, sz * 0.6 * armorPulse, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    } else if (e.role === "elite") {
      const elPulse = 0.9 + Math.sin(state.animClock * 9 + e.uid) * 0.1;
      ctx.save();
      ctx.fillStyle = "rgba(168, 85, 247, 0.22)";
      ctx.strokeStyle = "#facc15";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y + 3, sz * 0.48 * elPulse, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    } else if (e.role === "boss" && (activeLvl.boss_aura === "tidal" || activeLvl.boss_aura === "magma" || activeLvl.boss_aura === "abyss" || activeLvl.boss_aura === "leviathan")) {
      const auraPulse = 0.88 + Math.sin(state.animClock * 7 + e.uid) * 0.12;
      const auraColor =
        activeLvl.boss_aura === "magma"
          ? { fill: "rgba(239, 68, 68, 0.24)", stroke: "#f97316" }
          : activeLvl.boss_aura === "abyss"
          ? { fill: "rgba(168, 85, 247, 0.24)", stroke: "#c084fc" }
          : activeLvl.boss_aura === "leviathan"
          ? { fill: "rgba(250, 204, 21, 0.22)", stroke: "#fde047" }
          : { fill: "rgba(6, 182, 212, 0.24)", stroke: "#22d3ee" };
      ctx.save();
      ctx.fillStyle = auraColor.fill;
      ctx.strokeStyle = auraColor.stroke;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y + 2, sz * 0.54 * auraPulse, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    drawSpriteCentered(sprites[e.enemy_id], pt.x, pt.y - bob, sz, false, hitSquash);

    if (e.freezeTimer > 0) {
      ctx.save();
      const hw = sz * 0.46;
      const hh = sz * 0.48;
      ctx.fillStyle = "rgba(103, 232, 249, 0.46)";
      ctx.strokeStyle = "#06b6d4";
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(pt.x, pt.y - hh);
      ctx.lineTo(pt.x + hw, pt.y - hh * 0.35);
      ctx.lineTo(pt.x + hw * 0.85, pt.y + hh * 0.8);
      ctx.lineTo(pt.x - hw * 0.85, pt.y + hh * 0.8);
      ctx.lineTo(pt.x - hw, pt.y - hh * 0.35);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // 冰晶高光折线
      ctx.strokeStyle = "rgba(255, 255, 255, 0.85)";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(pt.x - hw * 0.45, pt.y - hh * 0.2);
      ctx.lineTo(pt.x + hw * 0.1, pt.y - hh * 0.6);
      ctx.stroke();
      ctx.restore();
    }

    if (e.stunTimer > 0) {
      ctx.save();
      for (let stIdx = 0; stIdx < 3; stIdx++) {
        const ang = state.animClock * 9 + (stIdx * Math.PI * 2) / 3;
        const sx = pt.x + Math.cos(ang) * 12;
        const sy = pt.y - sz * 0.46 + Math.sin(ang) * 4;
        ctx.fillStyle = "#fde047";
        ctx.strokeStyle = "#92400e";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(sx, sy, 3.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();
    }

    if (e.hitFlash > 0) {
      ctx.save();
      ctx.fillStyle = "rgba(255, 255, 255, 0.52)";
      ctx.beginPath();
      ctx.arc(pt.x, pt.y - bob, sz * 0.34, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    const barW = e.role === "boss" ? 54 : 30;
    const barH = e.role === "boss" ? 6 : 5;
    const bx = pt.x - barW / 2;
    const by = pt.y - sz * 0.52 - 5;
    ctx.fillStyle = "rgba(35, 22, 14, 0.85)";
    ctx.fillRect(bx - 1, by - 1, barW + 2, barH + 2);
    ctx.fillStyle = "#fde68a";
    ctx.fillRect(bx, by, barW * Math.max(0, e.ghostHp / e.maxHp), barH);
    ctx.fillStyle = e.role === "boss" ? "#f97316" : "#ef4444";
    ctx.fillRect(bx, by, barW * Math.max(0, e.hp / e.maxHp), barH);
    if ((e.whiteShield || 0) > 0) {
      const shRatio = Math.min(1, e.whiteShield / Math.max(80, e.maxHp * 0.25));
      ctx.fillStyle = "#e0f2fe";
      ctx.fillRect(bx, by - 3, barW * shRatio, 2.5);
    }
    if ((e.castTimer || 0) > 0 && (e.castMax || 0) > 0) {
      const castRatio = Math.max(0, Math.min(1, 1 - e.castTimer / e.castMax));
      ctx.fillStyle = "rgba(18, 12, 30, 0.85)";
      ctx.fillRect(bx, by - 7, barW, 3.5);
      ctx.fillStyle = "#facc15";
      ctx.fillRect(bx, by - 7, barW * castRatio, 3.5);
    }
  }

  // 炮口/法杖施法闪光
  for (const fl of state.fxFlashes) {
    const pt = gridToScreen(fl.x, fl.y);
    const ratio = fl.life / fl.maxLife;
    const r = rangeToPx(fl.r) * (1.25 - ratio * 0.5);
    ctx.save();
    ctx.globalAlpha = ratio * 0.85;
    ctx.fillStyle = fl.color;
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // 盾系多层水浪金弧冲击波
  for (const arc of state.fxArcs) {
    const pt = gridToScreen(arc.x, arc.y);
    const prog = 1 - arc.life / arc.maxLife;
    const alpha = Math.max(0, 1 - prog);
    const r = rangeToPx(arc.radius) * (0.45 + 0.65 * prog);
    ctx.save();
    ctx.globalAlpha = alpha * 0.45;
    ctx.fillStyle = arc.isUlt ? "#38bdf8" : "#67e8f9";
    ctx.beginPath();
    ctx.arc(pt.x, pt.y + r * 0.3, r, -Math.PI * 0.85, -Math.PI * 0.15);
    ctx.lineTo(pt.x, pt.y + r * 0.3);
    ctx.closePath();
    ctx.fill();

    ctx.globalAlpha = alpha;
    ctx.strokeStyle = arc.isUlt ? "#0284c7" : "#fbbf24";
    ctx.lineWidth = arc.isUlt ? 6 : 4.5;
    ctx.beginPath();
    ctx.arc(pt.x, pt.y + r * 0.3, r, -Math.PI * 0.85, -Math.PI * 0.15);
    ctx.stroke();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(pt.x, pt.y + r * 0.3, r * 0.84, -Math.PI * 0.82, -Math.PI * 0.18);
    ctx.stroke();
    ctx.restore();
  }

  for (const fx of state.fxRings) {
    const pt = gridToScreen(fx.x, fx.y);
    const prog = 1 - fx.life / fx.maxLife;
    const alpha = Math.max(0, 1 - prog);
    const r = rangeToPx(fx.maxR) * prog;
    if (fx.kind === "frost") {
      drawSnowflakeRing(pt.x, pt.y, r, fx.color, alpha);
    } else if (fx.kind === "blast") {
      ctx.save();
      ctx.globalAlpha = alpha * 0.38;
      ctx.fillStyle = "#fb923c";
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, r * 0.72, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = "#ef4444";
      ctx.lineWidth = 4.5;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = "#fef08a";
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, r * 0.58, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    } else {
      ctx.save();
      ctx.strokeStyle = fx.color;
      ctx.globalAlpha = alpha;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
  }

  // 命中斩击火花线
  for (const sl of state.fxSlashes) {
    const pt = gridToScreen(sl.x, sl.y);
    const ratio = sl.life / sl.maxLife;
    ctx.save();
    ctx.translate(pt.x, pt.y);
    ctx.rotate(sl.angle);
    ctx.globalAlpha = ratio;
    ctx.strokeStyle = sl.color;
    ctx.lineWidth = 3 * ratio;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-12, -3);
    ctx.lineTo(12, 3);
    ctx.moveTo(-8, 6);
    ctx.lineTo(8, -6);
    ctx.stroke();
    ctx.restore();
  }

  // 带渐变拖尾的流派弹道
  for (const p of state.projectiles) {
    if (p.trail && p.trail.length > 1) {
      ctx.save();
      ctx.lineCap = "round";
      for (let tIdx = 1; tIdx < p.trail.length; tIdx++) {
        const a = gridToScreen(p.trail[tIdx - 1].x, p.trail[tIdx - 1].y);
        const b = gridToScreen(p.trail[tIdx].x, p.trail[tIdx].y);
        const frac = tIdx / p.trail.length;
        ctx.strokeStyle =
          p.towerId === "tower_cannon"
            ? `rgba(251, 146, 60, ${frac * 0.65})`
            : p.towerId === "tower_lightning"
            ? `rgba(129, 140, 248, ${frac * 0.8})`
            : p.towerId === "tower_blade"
            ? `rgba(45, 212, 191, ${frac * 0.8})`
            : p.towerId === "tower_frost"
            ? `rgba(103, 232, 249, ${frac * 0.72})`
            : p.isUltArrow
            ? `rgba(56, 189, 248, ${frac * 0.8})`
            : `rgba(134, 239, 172, ${frac * 0.75})`;
        ctx.lineWidth = (p.towerId === "tower_cannon" ? 5 : 3.2) * frac;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
      ctx.restore();
    }

    const pt = gridToScreen(p.x, p.y);
    const angle = Math.atan2(p.vy || -1, p.vx || 0);
    ctx.save();
    ctx.translate(pt.x, pt.y);

    if (p.towerId === "tower_arrow") {
      ctx.rotate(angle);
      if (p.isUltArrow) {
        ctx.strokeStyle = "#38bdf8";
        ctx.lineWidth = 3.8;
        ctx.beginPath();
        ctx.arc(-4, 0, 11, -0.95, 0.95);
        ctx.stroke();
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(-2, 0, 8.5, -0.75, 0.75);
        ctx.stroke();
      } else {
        ctx.fillStyle = "#fef3c7";
        ctx.strokeStyle = "#3b2818";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(9, 0);
        ctx.lineTo(-5, -4.5);
        ctx.lineTo(-2, 0);
        ctx.lineTo(-5, 4.5);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
    } else if (p.towerId === "tower_cannon") {
      ctx.rotate(angle);
      ctx.fillStyle = "rgba(251, 146, 60, 0.72)";
      ctx.beginPath();
      ctx.arc(-6, 0, 6.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#e85d4a";
      ctx.strokeStyle = "#3b2818";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#fef08a";
      ctx.beginPath();
      ctx.arc(2, -2, 2.5, 0, Math.PI * 2);
      ctx.fill();
    } else if (p.towerId === "tower_lightning") {
      ctx.rotate(state.animClock * 16 + p.targetUid);
      ctx.fillStyle = "#fde047";
      ctx.strokeStyle = "#4338ca";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, 6.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (p.towerId === "tower_blade") {
      ctx.rotate(state.animClock * 18 + p.targetUid);
      ctx.strokeStyle = "#2dd4bf";
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.arc(0, 0, 8, -0.9, 0.9);
      ctx.stroke();
    } else {
      ctx.rotate(state.animClock * 10 + p.targetUid);
      ctx.fillStyle = "#a5f3fc";
      ctx.strokeStyle = "#0e7490";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(0, -8);
      ctx.lineTo(5.5, 0);
      ctx.lineTo(0, 8);
      ctx.lineTo(-5.5, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
  }

  for (const ptItem of state.particles) {
    const pos = gridToScreen(ptItem.x, ptItem.y);
    ctx.save();
    ctx.globalAlpha = Math.max(0, ptItem.life / ptItem.maxLife);
    ctx.fillStyle = ptItem.color;
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, ptItem.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  for (const fc of state.flyCoins) {
    const startPt = gridToScreen(fc.sx, fc.sy);
    const endX = state.layout.width * 0.34;
    const endY = 12;
    const ease = 1 - Math.pow(1 - fc.t, 2);
    const cx = startPt.x + (endX - startPt.x) * ease;
    const cy = startPt.y + (endY - startPt.y) * ease - Math.sin(fc.t * Math.PI) * 24;
    drawSpriteCentered(sprites.coin, cx, cy, 18);
  }

  ctx.save();
  ctx.font = "900 13px 'PingFang SC', sans-serif";
  ctx.textAlign = "center";
  for (const ptItem of state.popTexts) {
    const pos = gridToScreen(ptItem.x, ptItem.y);
    ctx.globalAlpha = Math.max(0, ptItem.life / ptItem.maxLife);
    ctx.strokeStyle = "#fffaf0";
    ctx.lineWidth = 3;
    ctx.strokeText(ptItem.text, pos.x, pos.y);
    ctx.fillStyle = ptItem.color;
    ctx.fillText(ptItem.text, pos.x, pos.y);
  }
  ctx.restore();

  ctx.restore();
}

// --- 交互 ---
function findCellAtClient(clientX, clientY) {
  const rect = DOM.canvas.getBoundingClientRect();
  const sx = clientX - rect.left;
  const sy = clientY - rect.top;
  const { cellW, cellH } = getBackpackMetrics();
  for (const sp of state.spots) {
    const pt = gridToScreen(sp.x, sp.y);
    if (Math.abs(sx - pt.x) <= cellW * 0.56 && Math.abs(sy - pt.y) <= cellH * 0.56) {
      return sp;
    }
  }
  return null;
}

function findDrawIdxAtClient(clientX, clientY) {
  const el = document.elementFromPoint(clientX, clientY);
  const slot = el ? el.closest(".draw-slot") : null;
  if (!slot) return null;
  return Number(slot.dataset.drawIndex);
}

function toggleMinimalPause(forceState = null) {
  if (state.phase === "LORD_PICK" || state.phase === "VICTORY" || state.phase === "DEFEAT") return;
  state.paused = forceState !== null ? Boolean(forceState) : !state.paused;
  DOM.pauseMiniBar.classList.toggle("hidden", !state.paused || state.helpOpen);
  syncHud();
}

function setupInputHandlers() {
  const dragThresh = () => getTuningVal("drag_threshold_px", 12);
  let suppressCanvasClick = false;

  DOM.drawSlots.addEventListener("pointerdown", (ev) => {
    const slot = ev.target.closest(".draw-slot");
    if (!slot) return;
    const idx = Number(slot.dataset.drawIndex);
    const unit = state.drawTray[idx];
    if (!unit) return;
    const rect = DOM.canvas.getBoundingClientRect();
    state.drag = {
      source: "draw",
      drawIdx: idx,
      unit,
      startX: ev.clientX,
      startY: ev.clientY,
      localX: ev.clientX - rect.left,
      localY: ev.clientY - rect.top,
      hoverCell: null,
      active: false,
    };
  });

  DOM.canvas.addEventListener("pointerdown", (ev) => {
    closeSpotPopover();
    const cell = findCellAtClient(ev.clientX, ev.clientY);
    if (cell && !cell.unlocked) {
      showToast(`领主升至 Lv.${cell.unlockLevel} 自动扩包该格`);
      return;
    }
    const unit = cell && cell.unitUid ? findPlacedUnitByUid(cell.unitUid) : null;
    if (unit && state.selectedDrawIdx === null) {
      const rect = DOM.canvas.getBoundingClientRect();
      state.drag = {
        source: "board",
        unitUid: unit.uid,
        unit,
        startX: ev.clientX,
        startY: ev.clientY,
        localX: ev.clientX - rect.left,
        localY: ev.clientY - rect.top,
        hoverCell: cell,
        active: false,
      };
    }
  });

  window.addEventListener("pointermove", (ev) => {
    if (!state.drag && state.selectedDrawIdx !== null) {
      state.hoverCell = findCellAtClient(ev.clientX, ev.clientY);
    }
    if (!state.drag) return;
    const dist = Math.hypot(ev.clientX - state.drag.startX, ev.clientY - state.drag.startY);
    if (!state.drag.active && dist >= dragThresh()) {
      state.drag.active = true;
      const def = getTowerDef(state.drag.unit.tower_id);
      DOM.dragGhost.innerHTML = `<img src="${def.sprite}?v=${ASSET_VER}" alt="" />`;
      DOM.dragGhost.classList.remove("hidden");
    }
    if (state.drag.active) {
      const rect = DOM.canvas.getBoundingClientRect();
      state.drag.localX = ev.clientX - rect.left;
      state.drag.localY = ev.clientY - rect.top;
      state.drag.hoverCell = findCellAtClient(ev.clientX, ev.clientY);
      DOM.dragGhost.style.left = `${ev.clientX}px`;
      DOM.dragGhost.style.top = `${ev.clientY}px`;
    }
  });

  window.addEventListener("pointerup", (ev) => {
    sound.unlock();
    if (!state.drag) return;
    const d = state.drag;
    state.drag = null;
    DOM.dragGhost.classList.add("hidden");

    if (d.active) {
      suppressCanvasClick = true;
      setTimeout(() => { suppressCanvasClick = false; }, 50);
      const targetCell = findCellAtClient(ev.clientX, ev.clientY);
      const targetDrawIdx = findDrawIdxAtClient(ev.clientX, ev.clientY);
      if (d.source === "draw") {
        if (targetCell) deployDrawToCell(d.drawIdx, targetCell.r, targetCell.c);
        else if (targetDrawIdx !== null) mergeDrawSlots(d.drawIdx, targetDrawIdx);
      } else if (d.source === "board") {
        if (targetCell) moveOrMergeBoardUnit(d.unitUid, targetCell.r, targetCell.c);
        else if (targetDrawIdx !== null && state.drawTray[targetDrawIdx] === null) stashPlacedUnitToTray(d.unitUid);
      }
      return;
    }

    if (d.source === "draw") {
      if (state.selectedDrawIdx !== null && state.selectedDrawIdx !== d.drawIdx) {
        if (mergeDrawSlots(state.selectedDrawIdx, d.drawIdx)) return;
      }
      state.selectedDrawIdx = state.selectedDrawIdx === d.drawIdx ? null : d.drawIdx;
      closeSpotPopover();
      renderDrawTray();
    } else if (d.source === "board") {
      suppressCanvasClick = true;
      setTimeout(() => { suppressCanvasClick = false; }, 50);
      const unit = findPlacedUnitByUid(d.unitUid);
      if (unit) openUnitPopover(unit);
    }
  });

  window.addEventListener("pointercancel", () => {
    state.drag = null;
    DOM.dragGhost.classList.add("hidden");
  });

  DOM.canvas.addEventListener("click", (ev) => {
    sound.unlock();
    if (suppressCanvasClick) {
      suppressCanvasClick = false;
      return;
    }
    const cell = findCellAtClient(ev.clientX, ev.clientY);
    if (!cell) {
      if (state.selectedDrawIdx !== null) {
        state.selectedDrawIdx = null;
        renderDrawTray();
      }
      closeSpotPopover();
      return;
    }
    if (state.selectedDrawIdx !== null) {
      deployDrawToCell(state.selectedDrawIdx, cell.r, cell.c);
      return;
    }
    const unit = cell.unitUid ? findPlacedUnitByUid(cell.unitUid) : null;
    if (unit) openUnitPopover(unit);
  });

  DOM.lordStrip.addEventListener("click", () => {
    sound.unlock();
    const b = getLordBuffNumbers();
    const pct = Math.round(getTwoStarChance() * 100);
    showToast(`【${b.name} Lv.${state.lordLevel}】${b.detailText} · 2星率 ${pct}%`);
  });

  if (DOM.btnRerollBuffs) {
    DOM.btnRerollBuffs.addEventListener("click", () => {
      sound.unlock();
      if (state.buffRerollLeft <= 0) return;
      state.buffRerollLeft -= 1;
      renderLordPickCards(rollOpeningBuffChoices(state.currentLevelId, state.offeredBuffIds));
      sound.playSummon();
    });
  }

  DOM.lobbyTabCampaign.addEventListener("click", () => {
    sound.unlock();
    state.lobbyTab = "campaign";
    renderLobby();
  });
  DOM.lobbyTabHeroes.addEventListener("click", () => {
    sound.unlock();
    state.lobbyTab = "heroes";
    renderLobby();
  });
  if (DOM.btnHeroEditLineup) {
    DOM.btnHeroEditLineup.addEventListener("click", () => {
      sound.unlock();
      state.heroLineupEditing = !state.heroLineupEditing;
      if (state.heroLineupEditing) state.heroEditSlot = Math.max(0, Math.min(3, state.heroEditSlot || 0));
      sound.playPlace();
      renderLobby();
    });
  }
  DOM.lobbyTabLord.addEventListener("click", () => {
    sound.unlock();
    state.lobbyTab = "lord";
    renderLobby();
  });
  DOM.lobbyTabTerritory.addEventListener("click", () => {
    sound.unlock();
    state.lobbyTab = "territory";
    renderLobby();
  });
  if (DOM.lobbyTabSupply) {
    const openSupplyTab = () => {
      sound.unlock();
      state.lobbyTab = "supply";
      const packs = config?.meta?.chapter_packs || [];
      const firstIdx = packs.findIndex((pk) => !saveData.packs_bought?.[pk.pack_id] && isChapterPackUnlocked(pk));
      if (firstIdx >= 0) state.shopPackIndex = firstIdx;
      renderLobby();
    };
    DOM.lobbyTabSupply.addEventListener("click", openSupplyTab);
    if (DOM.btnTopAddShells) {
      DOM.btnTopAddShells.addEventListener("click", openSupplyTab);
    }
  }

  DOM.btnStagePrev.addEventListener("click", () => {
    sound.unlock();
    const maxStage = (config?.levels || []).length || 5;
    state.currentLevelId = state.currentLevelId <= 1 ? maxStage : state.currentLevelId - 1;
    renderLobby();
  });
  DOM.btnStageNext.addEventListener("click", () => {
    sound.unlock();
    const maxStage = (config?.levels || []).length || 5;
    state.currentLevelId = state.currentLevelId >= maxStage ? 1 : state.currentLevelId + 1;
    renderLobby();
  });
  DOM.btnCampaignStart.addEventListener("click", () => {
    sound.unlock();
    resetGame({ levelId: state.currentLevelId });
  });
  if (DOM.btnCampaignWall) {
    DOM.btnCampaignWall.addEventListener("click", () => {
      sound.unlock();
      openTerritoryDrawer("wall");
    });
  }

  if (DOM.btnIdleClaim) {
    DOM.btnIdleClaim.addEventListener("click", () => {
      sound.unlock();
      openIdleRewardModal();
    });
  }
  if (DOM.btnIdleCollect) {
    DOM.btnIdleCollect.addEventListener("click", () => {
      sound.unlock();
      claimIdleRewards();
    });
  }
  if (DOM.btnIdleSweep) {
    DOM.btnIdleSweep.addEventListener("click", () => {
      sound.unlock();
      performQuickSweep();
    });
  }
  if (DOM.btnIdleClose) {
    DOM.btnIdleClose.addEventListener("click", () => {
      DOM.idleRewardModal.classList.add("hidden");
    });
  }
  if (DOM.btnDailyRefresh) {
    DOM.btnDailyRefresh.addEventListener("click", () => {
      sound.unlock();
      const refCost = config?.meta?.daily_shop_refresh_cost || 25;
      if ((saveData.shells || 0) < refCost) return;
      saveData.shells -= refCost;
      ensureDailyShopSlots(true);
      sound.playSummon();
      renderLobby();
    });
  }
  if (DOM.btnRevealAgain) {
    DOM.btnRevealAgain.addEventListener("click", (ev) => {
      ev.stopPropagation();
      sound.unlock();
      const cnt = Number(DOM.btnRevealAgain.dataset.againCount) || 1;
      performHeroGacha(cnt);
    });
  }
  if (DOM.gachaRevealModal) {
    DOM.gachaRevealModal.addEventListener("click", (ev) => {
      if (ev.target === DOM.btnRevealAgain) return;
      DOM.gachaRevealModal.classList.add("hidden");
    });
  }
  if (DOM.btnPackPrev) {
    DOM.btnPackPrev.addEventListener("click", () => {
      sound.unlock();
      const packs = config?.meta?.chapter_packs || [];
      if (packs.length > 0) {
        state.shopPackIndex = (state.shopPackIndex - 1 + packs.length) % packs.length;
        renderLobby();
      }
    });
  }
  if (DOM.btnPackNext) {
    DOM.btnPackNext.addEventListener("click", () => {
      sound.unlock();
      const packs = config?.meta?.chapter_packs || [];
      if (packs.length > 0) {
        state.shopPackIndex = (state.shopPackIndex + 1) % packs.length;
        renderLobby();
      }
    });
  }
  if (DOM.btnPackBuy) {
    DOM.btnPackBuy.addEventListener("click", () => {
      sound.unlock();
      const packs = config?.meta?.chapter_packs || [];
      const pk = packs[state.shopPackIndex];
      if (!pk || saveData.packs_bought?.[pk.pack_id] || !isChapterPackUnlocked(pk)) return;
      if ((saveData.shells || 0) < pk.cost_shells) return;
      saveData.shells -= pk.cost_shells;
      saveData.packs_bought[pk.pack_id] = true;
      saveData.gacha_tickets = (saveData.gacha_tickets || 0) + pk.tickets;
      saveData.hero_shards[pk.hero_id] = (saveData.hero_shards[pk.hero_id] || 0) + pk.hero_shards;
      saveData.shells += pk.bonus_shells;

      const tpl = (config.meta?.totem_templates || []).find((t) => t.kind === pk.totem_kind) || config.meta?.totem_templates?.[0];
      if (tpl) {
        saveData.totem_bag.push({ uid: saveData.next_totem_uid++, kind: tpl.kind, rarity: pk.totem_rarity || "blue" });
      }
      persistSave();
      sound.playUltimate();
      const heroDef = getTowerDef(pk.hero_id);
      openGachaRevealModal(`${pk.title} 已开启！`, [
        { sprite: "assets/shared-kit/icons/key.png", qtyText: `+${pk.tickets}`, label: "招募券", rarity: "purple", isUp: true },
        { sprite: heroDef.sprite, qtyText: `+${pk.hero_shards}`, label: heroDef.name, rarity: heroDef.rarity || "purple", isUp: true },
        { sprite: tpl?.sprite || "assets/shared/totem_blue.png", qtyText: "x1", label: tpl?.name || "海洋图腾", rarity: pk.totem_rarity || "blue" },
        { sprite: "assets/shared/coin.png", qtyText: `+${pk.bonus_shells}`, label: "珊瑚贝壳", rarity: "orange" },
      ], 0);
      const nextIdx = packs.findIndex((p) => !saveData.packs_bought?.[p.pack_id]);
      if (nextIdx >= 0) state.shopPackIndex = nextIdx;
      renderLobby();
    });
  }
  if (DOM.btnGachaOne) {
    DOM.btnGachaOne.addEventListener("click", () => {
      sound.unlock();
      performHeroGacha(1);
    });
  }
  if (DOM.btnGachaTen) {
    DOM.btnGachaTen.addEventListener("click", () => {
      sound.unlock();
      performHeroGacha(10);
    });
  }
  if (DOM.btnShopResultClose) {
    DOM.btnShopResultClose.addEventListener("click", () => {
      DOM.shopResultModal.classList.add("hidden");
    });
  }

  DOM.btnGearUpgradeAll.addEventListener("click", () => {
    sound.unlock();
    const minSlot = (config.meta?.gear_slots || []).reduce((best, gs) => {
      const cost = gs.base_cost + ((saveData.gear_levels?.[gs.slot_id] || 1) - 1) * 14;
      return !best || cost < best.cost ? { gs, cost } : best;
    }, null);
    if (!minSlot || (saveData.shells || 0) < minSlot.cost) return;
    saveData.shells -= minSlot.cost;
    saveData.gear_levels[minSlot.gs.slot_id] = (saveData.gear_levels[minSlot.gs.slot_id] || 1) + 1;
    persistSave();
    sound.playLevelUp();
    renderLobby();
  });

  DOM.btnBagTotems.addEventListener("click", () => {
    state.lordBagMode = "totems";
    renderLobby();
  });
  DOM.btnBagGear.addEventListener("click", () => {
    state.lordBagMode = "gear";
    renderLobby();
  });
  DOM.btnTotemMerge.addEventListener("click", () => {
    sound.unlock();
    const tpls = config.meta?.totem_templates || [];
    const createdDrops = [];
    for (let ri = 0; ri < RARITY_ORDER.length - 1; ri++) {
      const rar = RARITY_ORDER[ri];
      const nextRar = RARITY_ORDER[ri + 1];
      while (true) {
        const avail = saveData.totem_bag.filter((t) => t.rarity === rar && !getEquippedTotemSlot(t.uid));
        if (avail.length < 3) break;
        const dropIds = new Set(avail.slice(0, 3).map((t) => t.uid));
        saveData.totem_bag = saveData.totem_bag.filter((t) => !dropIds.has(t.uid));
        const tpl = tpls[Math.floor(rand() * tpls.length)];
        saveData.totem_bag.push({ uid: saveData.next_totem_uid++, kind: tpl.kind, rarity: nextRar });
        createdDrops.push({
          sprite: tpl.sprite,
          qtyText: "x1",
          label: `${RARITY_NAMES[nextRar]}·${tpl.name}`,
          rarity: nextRar,
          isUp: nextRar === "purple" || nextRar === "orange",
        });
      }
    }
    if (createdDrops.length === 0) return;
    persistSave();
    sound.playMerge();
    openGachaRevealModal(`一键合成成功！共晋升 ${createdDrops.length} 枚图腾`, createdDrops, 0);
    renderLobby();
  });

  DOM.pinWall.addEventListener("click", () => openTerritoryDrawer("wall"));
  DOM.pinRecords.addEventListener("click", () => openTerritoryDrawer("records"));
  DOM.pinCodex.addEventListener("click", () => openTerritoryDrawer("codex"));
  DOM.pinMine.addEventListener("click", () => openTerritoryDrawer("mine"));
  DOM.btnTerritoryClose.addEventListener("click", () => {
    DOM.territoryDrawer.classList.add("hidden");
  });

  DOM.btnSummon.addEventListener("click", () => {
    sound.unlock();
    startSlotMachineSpin(false);
  });

  DOM.btnEarlyWave.addEventListener("click", () => {
    sound.unlock();
    startWave(true);
  });

  DOM.btnSpeed.addEventListener("click", () => {
    sound.unlock();
    state.isFastForward = !state.isFastForward;
    state.speedScale = state.isFastForward ? getTuningVal("fast_forward_scale", 2.0) : 1.0;
    syncHud();
  });

  DOM.btnPause.addEventListener("click", (ev) => {
    ev.stopPropagation();
    sound.unlock();
    if (state.helpOpen) {
      state.helpOpen = false;
      DOM.helpModal.classList.add("hidden");
    }
    toggleMinimalPause();
  });

  DOM.btnHelp.addEventListener("click", (ev) => {
    ev.stopPropagation();
    sound.unlock();
    if (state.phase === "LORD_PICK" || state.phase === "VICTORY" || state.phase === "DEFEAT") return;
    state.helpOpen = true;
    state.paused = true;
    DOM.pauseMiniBar.classList.add("hidden");
    DOM.helpModal.classList.remove("hidden");
    syncHud();
  });

  DOM.btnHelpClose.addEventListener("click", () => {
    sound.unlock();
    state.helpOpen = false;
    state.paused = false;
    DOM.helpModal.classList.add("hidden");
    syncHud();
  });

  DOM.btnMute.addEventListener("click", () => {
    sound.unlock();
    sound.setMuted(!sound.muted);
    saveData.sound_muted = sound.muted;
    persistSave();
    syncHud();
  });

  DOM.btnResume.addEventListener("click", () => {
    sound.unlock();
    toggleMinimalPause(false);
  });

  DOM.btnRestartPause.addEventListener("click", () => {
    sound.unlock();
    resetGame();
  });

  if (DOM.btnLobbyPause) {
    DOM.btnLobbyPause.addEventListener("click", () => {
      sound.unlock();
      openLobby();
    });
  }

  DOM.btnVictoryNext.addEventListener("click", () => {
    sound.unlock();
    const maxStage = (config?.levels || []).length || 5;
    const nextId = state.currentLevelId < maxStage ? state.currentLevelId + 1 : 1;
    resetGame({ levelId: nextId });
  });

  DOM.btnVictoryReplay.addEventListener("click", () => {
    sound.unlock();
    resetGame();
  });

  if (DOM.btnVictoryLobby) {
    DOM.btnVictoryLobby.addEventListener("click", () => {
      sound.unlock();
      openLobby();
    });
  }

  DOM.btnDefeatReplay.addEventListener("click", () => {
    sound.unlock();
    resetGame();
  });

  if (DOM.btnDefeatLobby) {
    DOM.btnDefeatLobby.addEventListener("click", () => {
      sound.unlock();
      openLobby();
    });
  }

  DOM.btnFiguresPlay.addEventListener("click", () => {
    sound.unlock();
    resetGame();
  });
}

// --- 视口自适应与主循环 ---
function updateCanvasSize() {
  const rect = DOM.stageWrap.getBoundingClientRect();
  const w = Math.max(240, rect.width);
  const h = Math.max(320, rect.height);
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  DOM.canvas.width = Math.round(w * dpr);
  DOM.canvas.height = Math.round(h * dpr);

  const img = sprites[getActiveLevelDef().bg_key] || sprites.bg_island;
  const imgW = (img && img.naturalWidth) || 720;
  const imgH = (img && img.naturalHeight) || 1125;
  const scale = Math.max(w / imgW, h / imgH);
  const bgW = imgW * scale;
  const bgH = imgH * scale;
  state.layout = {
    width: w,
    height: h,
    dpr,
    bgX: (w - bgW) / 2,
    bgY: h - bgH,
    bgW,
    bgH,
  };
}

let lastFrameTs = 0;
function loop(now) {
  if (!lastFrameTs) lastFrameTs = now;
  const rawDt = Math.min((now - lastFrameTs) / 1000, 0.05);
  lastFrameTs = now;

  if (!state.paused && state.scene === "gameplay" && state.phase !== "LORD_PICK") {
    if (state.slotSpin) advanceSlotSpin(rawDt);
    const scaled = rawDt * state.speedScale;
    if (scaled > 0.05) {
      stepFixed(scaled * 0.5);
      stepFixed(scaled * 0.5);
    } else {
      stepFixed(scaled);
    }
    syncHud();
    renderToasts();
  } else if (state.scene === "lobby" && state.lobbyTab === "supply") {
    state.idleClockAccum += rawDt;
    if (state.idleClockAccum >= 1.0) {
      state.idleClockAccum = 0;
      syncIdleTimerDisplay();
    }
  }
  render();
  requestAnimationFrame(loop);
}

// --- 初始化与测试桥 ---
async function init() {
  const [cfgRes, tunRes] = await Promise.all([
    fetch("data/game_config.json").then((r) => r.json()).catch(() => window.__GAME_CONFIG__),
    fetch("data/tuning.json").then((r) => r.json()).catch(() => ({ values: [] })),
  ]);
  config = cfgRes;
  if (tunRes && Array.isArray(tunRes.values)) {
    for (const item of tunRes.values) tuning[item.id] = item.value;
  }
  sound.setMuted(Boolean(saveData.sound_muted));
  await preloadAllAssets();

  if (typeof ResizeObserver !== "undefined") {
    const ro = new ResizeObserver(() => updateCanvasSize());
    ro.observe(DOM.stageWrap);
  }
  window.addEventListener("resize", updateCanvasSize);
  updateCanvasSize();
  setupInputHandlers();

  document.addEventListener("visibilitychange", () => {
    lastFrameTs = document.hidden ? 0 : performance.now();
  });
  window.addEventListener("pagehide", () => {
    lastFrameTs = 0;
  });

  window.__GAME_TUNING__ = {
    set(id, val) {
      tuning[id] = val;
      if (id === "fast_forward_scale" && state.isFastForward) state.speedScale = Number(val);
      if (id === "start_gold" && state.waveIndex === 0 && state.summonCount === 0) state.gold = Number(val);
      syncHud();
    },
  };

  

  const urlParams = new URLSearchParams(window.location.search);
  const urlScene = window.__GAME_TEST__?.getUrlScene ? window.__GAME_TEST__.getUrlScene() : urlParams.get("scene");
  const urlLevel = Number(urlParams.get("level"));
  const maxUrlLevel = (config?.levels || []).length || 5;
  const initOpts = {};
  if (urlScene) initOpts.scene = urlScene;
  else if (!(urlLevel >= 1 && urlLevel <= maxUrlLevel)) initOpts.scene = "lobby";
  if (urlLevel >= 1 && urlLevel <= maxUrlLevel) initOpts.levelId = urlLevel;
  resetGame(initOpts);
  requestAnimationFrame(loop);
}

init();
