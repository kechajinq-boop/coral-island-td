import { SoundBus } from "./audio.js?v=1.5.0";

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
  pauseIconImg: document.getElementById("pause-icon-img"),
  btnMute: document.getElementById("btn-mute"),
  muteIconImg: document.getElementById("mute-icon-img"),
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
  slotMarquee: document.getElementById("slot-marquee"),
  slotResultLabel: document.getElementById("slot-result-label"),
  mergeDragHint: document.getElementById("merge-drag-hint"),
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
  victoryBestiaryDetails: document.getElementById("victory-bestiary-details"),
  victoryBestiarySummary: document.getElementById("victory-bestiary-summary"),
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
  lordMiniRing: document.getElementById("lord-mini-ring"),
  lordLvBadge: document.getElementById("lord-lv-badge"),
  lordWallChip: document.getElementById("lord-wall-chip"),
  lordSpotsChip: document.getElementById("lord-spots-chip"),
  lordDetailPop: document.getElementById("lord-detail-pop"),
  twoStarBadge: document.getElementById("two-star-badge"),
  lordBuffLive: document.getElementById("lord-buff-live"),
  xpFill: document.getElementById("xp-fill"),
  boardCountText: document.getElementById("board-count-text"),
  synergyBar: document.getElementById("synergy-bar"),
  miniSpinnerPop: document.getElementById("mini-spinner-pop"),
  slotReels: [
    document.getElementById("slot-reel-0"),
    document.getElementById("slot-reel-1"),
    document.getElementById("slot-reel-2"),
  ],
  btnSummon: document.getElementById("btn-summon"),
  summonCostVal: document.getElementById("summon-cost-val"),
  pityPips: document.getElementById("pity-pips"),
  directDropSlot: document.getElementById("direct-drop-slot"),
  directOrbPill: document.getElementById("direct-orb-pill"),
  directQuickActions: document.getElementById("direct-quick-actions"),
  btnDirectToPouch: document.getElementById("btn-direct-to-pouch"),
  btnDirectSell: document.getElementById("btn-direct-sell"),
  btnPouchToggle: document.getElementById("btn-pouch-toggle"),
  pouchCountBadge: document.getElementById("pouch-count-badge"),
  pouchMergeDot: document.getElementById("pouch-merge-dot"),
  pouchDrawer: document.getElementById("pouch-drawer"),
  btnPouchClose: document.getElementById("btn-pouch-close"),
  drawSlots: document.getElementById("draw-slots"),
  bottomTray: document.getElementById("bottom-tray"),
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
  arrow: { label: "箭", icon: "assets/icons/arrow.svg", color: "#239063", bg: "#e8f6df" },
  fire: { label: "火", icon: "assets/icons/fire.svg", color: "#b33831", bg: "#fbe4d8" },
  frost: { label: "冰", icon: "assets/icons/frost.svg", color: "#0b8a8f", bg: "#dff7f4" },
  shield: { label: "盾", icon: "assets/icons/shield.svg", color: "#4d65b4", bg: "#e4efff" },
  lightning: { label: "电", icon: "assets/icons/lightning.svg", color: "#6b3e75", bg: "#efe5fb" },
  blade: { label: "刃", icon: "assets/icons/blade.svg", color: "#165a4c", bg: "#ddf4ed" },
  poison: { label: "毒", icon: "assets/icons/poison.svg", color: "#45293f", bg: "#eaf4d7" },
};
const THEME_ICON_MAP = {
  arrow: "assets/icons/arrow.svg",
  frost: "assets/icons/frost.svg",
  element: "assets/icons/fire.svg",
  fire: "assets/icons/fire.svg",
  shield: "assets/icons/shield.svg",
  merchant: "assets/icons/coin.svg",
  star: "assets/icons/star.svg",
  drill: "assets/icons/trophy.svg",
};
const ALL_TOWER_IDS = ["tower_arrow", "tower_cannon", "tower_frost", "tower_shield", "tower_lightning", "tower_blade", "tower_poison"];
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
  frostStripActive: 2.4,
  frostDepthVisual: 3.6,
  wallFreezeSweep: 0,
  wallLinkPulses: [],
  pendingWallShowcase: false,
  firstFrostShowcaseDone: false,
  frostBurstCd: 0,
  wallVolleyTimer: 2.2,
  wallAssistCd: 0,
  reefPulseTimer: 4.5,
  reefShieldRegenTimer: 5.5,
  reefWaves: [],
  waveIndex: 0,
  stageElapsedSec: 0,
  prepTimer: 1.6,
  clearingTimer: 0,
  waveElapsed: 0,
  spawnCursor: [],
  summonCount: 0,
  pityCount: 0,
  slotSpin: null, // { elapsed, duration, reels, finalTowerId, finalLevel, matchType, cost, drawIdx, tickClock }
  miniSpinnerHoldTimer: 0,
  lastReelShown: [null, null, null],
  drawTray: [null, null, null, null, null], // [0]=待落位直拖球, [1..4]=可收折暂存袋4格
  pouchOpen: false,
  lordDetailOpen: false,
  justLandedDrawIdx: -1,
  justLandedTimer: 0,
  justMergedDrawIdx: -1,
  justMergedTimer: 0,
  selectedDrawIdx: null,
  spots: [], // 18 cells (3x6): { spot_id, r, c, x, y, row, unlocked, unlockLevel, unitUid }
  placedUnits: [], // backpack pieces: { uid, tower_id, level, w, h, anchorR, anchorC, invested, cd, recoil, attackCount, damageDealt, kills }
  selectedUnitUid: null,
  enemies: [],
  projectiles: [],
  magmaZones: [],
  poisonZones: [],
  fxRings: [],
  fxArcs: [],
  fxFlashes: [],
  fxSlashes: [],
  fxBolts: [],
  fxWhirlwinds: [],
  fxGroundDecals: [],
  fxKnockbacks: [],
  particles: [],
  flyCoins: [],
  popTexts: [],
  surgeBannerTimer: 0,
  bossWarningFired: false,
  bossEntranceTimer: 0,
  lastCritPopAt: 0,
  lastStatusPopAt: {},
  toastQueue: [],
  activeToast: null,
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
  prevWallLinkCount: 0,
  prevWallTier: 0,
  wallLinkFeedbackShown: false,
  wallUnlinkFeedbackShown: false,
  lastSlotResultText: "",
  lastSlotMatchType: "",
  lastLethalEnemy: null,
};

function rand() {
  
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
    stars_by_level: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0 },
    best_time_by_level: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0 },
    milestone_claimed: {},
    highest_wave: 0,
    total_wins: 0,
    sound_muted: false,
    meta_upgrades: { wall_hp: 0, start_gold: 0, two_star_luck: 0, lord_might: 0 },
    active_hero_preset: 0,
    hero_presets: defaultPresets,
    hero_levels: { tower_arrow: 1, tower_cannon: 1, tower_frost: 1, tower_shield: 1, tower_lightning: 1, tower_blade: 1, tower_poison: 1 },
    hero_shards: { tower_arrow: 6, tower_cannon: 4, tower_frost: 4, tower_shield: 4, tower_lightning: 5, tower_blade: 5, tower_poison: 5 },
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
      stars_by_level: Object.assign({ 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0 }, parsed.stars_by_level || {}),
      best_time_by_level: Object.assign({ 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0 }, parsed.best_time_by_level || {}),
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
  if (!text) return;
  const now = performance.now();
  if (state.activeToast && state.activeToast.text === text) {
    state.activeToast.expiresAt = now + 1700;
    return;
  }
  if (state.toastQueue.some((t) => t.text === text)) return;
  state.toastQueue.push({ text });
  if (state.toastQueue.length > 3) state.toastQueue.shift();
  renderToasts();
}

function renderToasts() {
  const now = performance.now();
  if (state.activeToast && now >= state.activeToast.expiresAt) {
    state.activeToast = null;
  }
  if (!state.activeToast && state.toastQueue.length > 0) {
    const next = state.toastQueue.shift();
    state.activeToast = { text: next.text, expiresAt: now + 1700 };
  }
  DOM.toastStack.innerHTML = "";
  if (state.activeToast) {
    const div = document.createElement("div");
    div.className = "toast-item";
    div.textContent = state.activeToast.text;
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
    ["bg_frost", "assets/scenes/frost_trench_bg.jpg"],
    ["bg_clockwork", "assets/scenes/clockwork_ruins_bg.jpg"],
    ["bg_astral", "assets/scenes/astral_abyss_bg.jpg"],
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
    ["mini_island_6", "assets/scenes/mini_island_6.png"],
    ["mini_island_7", "assets/scenes/mini_island_7.png"],
    ["mini_island_8", "assets/scenes/mini_island_8.png"],
    ["chest_purple", "assets/shared/chest_purple.png"],
    ["chest_orange", "assets/shared/chest_orange.png"],
    ["chest_red", "assets/shared/chest_red.png"],
    ["chest_purple_closed", "assets/shared/chest_purple_closed.png"],
    ["chest_orange_closed", "assets/shared/chest_orange_closed.png"],
    ["chest_red_closed", "assets/shared/chest_red_closed.png"],
    ["icon_key", "assets/icons/ticket.svg"],
    ["tower_arrow", "assets/items/tower_arrow.png"],
    ["tower_cannon", "assets/items/tower_cannon.png"],
    ["tower_frost", "assets/items/tower_frost.png"],
    ["tower_shield", "assets/items/tower_shield.png"],
    ["tower_lightning", "assets/items/tower_lightning.png"],
    ["tower_blade", "assets/items/tower_blade.png"],
    ["tower_poison", "assets/items/tower_poison.png"],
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
    ["enemy_frost_crab", "assets/items/enemy_frost_crab.png"],
    ["enemy_clockwork_turtle", "assets/items/enemy_clockwork_turtle.png"],
    ["enemy_void_eel", "assets/items/enemy_void_eel.png"],
    ["enemy_boss", "assets/items/enemy_boss.png"],
    ["enemy_boss_tidal", "assets/items/enemy_boss_tidal.png"],
    ["enemy_boss_volcano", "assets/items/enemy_boss_volcano.png"],
    ["enemy_boss_abyss", "assets/items/enemy_boss_abyss.png"],
    ["enemy_boss_leviathan", "assets/items/enemy_boss_leviathan.png"],
    ["enemy_boss_frost", "assets/items/enemy_boss_frost.png"],
    ["enemy_boss_clockwork", "assets/items/enemy_boss_clockwork.png"],
    ["enemy_boss_astral", "assets/items/enemy_boss_astral.png"],
    ["coin", "assets/icons/coin.svg"],
    ["heart", "assets/icons/heart.svg"],
    ["star", "assets/icons/star.svg"],
    ["sparkle_star", "assets/icons/sparkle.svg"],
    ["max_crown", "assets/icons/crown.svg"],
    ["alert_sign", "assets/icons/cracked_shield.svg"],
    ["lock", "assets/icons/lock.svg"],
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
  const discPct = getLordBuffNumbers().xpCostDiscountPct || 0;
  return discPct > 0 ? Math.round(base * (1 - discPct / 100)) : base;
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
  const buffBonus = (getLordBuffNumbers().twoStarBonusPct || 0) / 100;
  return Math.min(0.85, base + metaBonus + buffBonus);
}

const WALL_UPGRADE_COSTS = [8, 12, 18, 26, 36];
const WALL_TIER_THRESHOLDS = [0, 1, 2, 4, 6, 9];
const WALL_TIER_CONFIGS = [
  { tier: 0, frostName: "基础", reefName: "基础", iceCount: 2, iceCd: 3.2, frostDepth: 3.6, frostSlow: 0.24, frostVuln: 0, shatterR: 0, sandDepth: 3.6, sandArmorShred: 0.25, sandSlow: 0.10, sandVuln: 0, shieldRegenCd: 0, pulseCd: 5.0, critAssistCd: 99, spikeCount: 7, merlonCount: 7 },
  { tier: 1, frostName: "启霜", reefName: "盾垒", iceCount: 4, iceCd: 2.8, frostDepth: 4.5, frostSlow: 0.30, frostVuln: 0.14, shatterR: 0, sandDepth: 4.4, sandArmorShred: 0.35, sandSlow: 0.14, sandVuln: 0.08, shieldRegenCd: 6.0, pulseCd: 4.4, critAssistCd: 0.65, spikeCount: 11, merlonCount: 9 },
  { tier: 2, frostName: "霜域", reefName: "流沙", iceCount: 6, iceCd: 2.4, frostDepth: 5.4, frostSlow: 0.35, frostVuln: 0.18, shatterR: 1.65, sandDepth: 5.1, sandArmorShred: 0.48, sandSlow: 0.18, sandVuln: 0.12, shieldRegenCd: 5.2, pulseCd: 3.9, critAssistCd: 0.50, spikeCount: 13, merlonCount: 9 },
  { tier: 3, frostName: "冰幕", reefName: "震地", iceCount: 8, iceCd: 2.1, frostDepth: 6.1, frostSlow: 0.40, frostVuln: 0.24, shatterR: 1.85, sandDepth: 5.7, sandArmorShred: 0.60, sandSlow: 0.22, sandVuln: 0.16, shieldRegenCd: 4.4, pulseCd: 3.4, critAssistCd: 0.38, spikeCount: 13, merlonCount: 11 },
  { tier: 4, frostName: "极寒", reefName: "壁垒", iceCount: 10, iceCd: 1.85, frostDepth: 6.6, frostSlow: 0.45, frostVuln: 0.28, shatterR: 2.05, sandDepth: 6.2, sandArmorShred: 0.72, sandSlow: 0.26, sandVuln: 0.20, shieldRegenCd: 3.8, pulseCd: 3.0, critAssistCd: 0.28, spikeCount: 15, merlonCount: 11 },
  { tier: 5, frostName: "天灾", reefName: "海皇", iceCount: 12, iceCd: 1.65, frostDepth: 7.0, frostSlow: 0.50, frostVuln: 0.34, shatterR: 2.25, sandDepth: 6.6, sandArmorShred: 0.85, sandSlow: 0.32, sandVuln: 0.24, shieldRegenCd: 3.2, pulseCd: 2.6, critAssistCd: 0.20, spikeCount: 15, merlonCount: 11 },
];

function getWallTierInfo(energy) {
  let tier = 0;
  for (let i = WALL_TIER_THRESHOLDS.length - 1; i >= 0; i--) {
    if (energy >= WALL_TIER_THRESHOLDS[i]) {
      tier = i;
      break;
    }
  }
  const nextPts = tier < WALL_TIER_THRESHOLDS.length - 1 ? WALL_TIER_THRESHOLDS[tier + 1] : null;
  return { tier, energy, nextPts, cfg: WALL_TIER_CONFIGS[tier] };
}

const WALL_DEFS = {
  frost: {
    id: "frost",
    name: "冰墙",
    tag: "寒霜领域流",
    baseDesc: "前排6格为祭司连位：铺设寒霜冻土（24%减速）并齐射2枚冰锥",
    linkDesc: "前排摆寒霜祭司升1~5阶：常驻深蓝霜域（最高34%易伤）+ 碎冰爆裂 + 齐射4~12冰锥",
    heroName: "寒霜祭司",
    heroShape: "1x1 冰系",
    targetTowerId: "tower_frost",
  },
  reef: {
    id: "reef",
    name: "礁岩墙",
    tag: "流沙盾反流",
    baseDesc: "前排6格为铁卫连位：每波保底1盾，墙前铺浅层流沙削甲25%并在破盾时震退敌军",
    linkDesc: "前排摆潮汐铁卫升1~5阶：扩至全滩碎石流沙区（全体减甲35%~85%）、叠满6层金盾光环与重型盾反震波",
    heroName: "潮汐铁卫",
    heroShape: "1x2 盾系",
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
  return r === 0;
}

function isUnitLinkedToWall(unit, wallId = getActiveWallId()) {
  if (!unit) return false;
  const targetId = WALL_DEFS[wallId]?.targetTowerId;
  if (!targetId || unit.tower_id !== targetId) return false;
  return unit.anchorR === 0;
}

function getWallHeroMatchInfo(wallId = getActiveWallId()) {
  const wd = WALL_DEFS[wallId] || WALL_DEFS.frost;
  const squad = getActiveHeroPool();
  const inSquad = squad.includes(wd.targetTowerId);
  const shortHeroName = wd.targetTowerId === "tower_frost" ? "寒霜祭司" : "潮汐铁卫";
  return { wallId: wd.id, wd, targetTowerId: wd.targetTowerId, shortHeroName, inSquad };
}

const MINE_SHELL_SPECS = new Set(["tower_arrow", "tower_lightning", "tower_blade", "tower_poison"]);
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

function getLordBuffDef(buffId) {
  return (config?.lord?.buffs || []).find((b) => b.buff_id === buffId) || null;
}

function fmtBuffPct(v) {
  const n = Number(v) || 0;
  return Number.isInteger(n) ? String(n) : Number(n.toFixed(2)).toString();
}

function getLordBuffNumbers(buffId = state.lordBuffId, lvInput = state.lordLevel) {
  const lv = Math.max(1, Number(lvInput) || 1);
  const id = buffId || "buff_arrow_wind";
  const def = getLordBuffDef(id);
  const p = def?.params || {};
  if (id === "buff_arrow_wind") {
    const spdPct = (p.spdBase ?? 8) + (lv - 1) * (p.spdPerLv ?? 2);
    const arrowCritPct = (p.arrowCritBase ?? 10) + (lv - 1) * (p.arrowCritPerLv ?? 2);
    const allDmgPct = Math.min(p.allDmgCap ?? 36, Math.round((lv - 1) * (p.allDmgPerLv ?? 2.5)));
    const desc = allDmgPct > 0
      ? `全军攻速 +${fmtBuffPct(spdPct)}% · 箭系暴击 +${fmtBuffPct(arrowCritPct)}% · 全伤 +${fmtBuffPct(allDmgPct)}%`
      : `全军攻速 +${fmtBuffPct(spdPct)}% · 箭系暴击 +${fmtBuffPct(arrowCritPct)}%`;
    return {
      buffId: id,
      name: def?.name || "疾风猎手",
      shortTag: `疾风+${fmtBuffPct(spdPct)}%速`,
      cardDesc: desc,
      detailText: desc,
      spdPct,
      arrowCritPct,
      allDmgPct,
    };
  }
  if (id === "buff_element_melt") {
    const elemDmgPct = (p.elemDmgBasePct ?? 12) + (lv - 1) * (p.elemDmgPerLvPct ?? 3);
    const meltMult = Number(((p.meltMultBase ?? 1.35) + (lv - 1) * (p.meltMultPerLv ?? 0.03)).toFixed(2));
    const desc = `冰火伤害 +${fmtBuffPct(elemDmgPct)}% · 融化倍率 ${meltMult.toFixed(2)}x`;
    return {
      buffId: id,
      name: def?.name || "冰火元素",
      shortTag: `冰火+${fmtBuffPct(elemDmgPct)}%伤`,
      cardDesc: desc,
      detailText: desc,
      elemDmgPct,
      meltMult,
    };
  }
  if (id === "buff_tide_bastion") {
    const openingShieldSet = p.openingShieldSet ?? 2;
    const shieldSpdPct = Number(((p.shieldSpdBasePct ?? 10) + (lv - 1) * (p.shieldSpdPerLvPct ?? 2.5)).toFixed(2));
    const shieldUltCdrPct = Number(((p.shieldUltCdrBasePct ?? 5) + (lv - 1) * (p.shieldUltCdrPerLvPct ?? 1.25)).toFixed(2));
    const thornDmg = (p.thornBaseDmg ?? 55) + (lv - 1) * (p.thornPerLvDmg ?? 22);
    const desc = `开局护盾设为 ${openingShieldSet} · 盾攻速 +${fmtBuffPct(shieldSpdPct)}% · 大招冷 -${fmtBuffPct(shieldUltCdrPct)}% · 反伤 ${thornDmg}`;
    return {
      buffId: id,
      name: def?.name || "珊瑚铁壁",
      shortTag: `铁壁${openingShieldSet}盾·减${fmtBuffPct(shieldUltCdrPct)}%`,
      cardDesc: desc,
      detailText: desc,
      openingShieldSet,
      shieldSpdPct,
      shieldUltCdrPct,
      shieldCdrPct: shieldSpdPct,
      thornDmg,
    };
  }
  if (id === "buff_gold_merchant") {
    const summonDiscPctVal = p.summonDiscountPct ?? 12;
    const clearGoldBonus = (p.clearGoldBase ?? 15) + (lv - 1) * (p.clearGoldPerLv ?? 3);
    const allDmgPct = (lv - 1) * (p.allDmgPerLv ?? 2);
    const desc = allDmgPct > 0
      ? `抽签费 -${fmtBuffPct(summonDiscPctVal)}% · 过波额外 +${clearGoldBonus} 银币 · 全伤 +${fmtBuffPct(allDmgPct)}%`
      : `抽签费 -${fmtBuffPct(summonDiscPctVal)}% · 过波额外 +${clearGoldBonus} 银币`;
    return {
      buffId: id,
      name: def?.name || "珊瑚海商",
      shortTag: `海商+${clearGoldBonus}币`,
      cardDesc: desc,
      detailText: desc,
      summonDiscountPct: summonDiscPctVal / 100,
      summonDiscountPctDisplay: summonDiscPctVal,
      clearGoldBonus,
      allDmgPct,
    };
  }
  if (id === "buff_rapid_volley") {
    const arrowCritPct = (p.arrowCritBase ?? 8) + (lv - 1) * (p.arrowCritPerLv ?? 2);
    const critMultBonusPct = (p.critMultBonusBasePct ?? 25) + (lv - 1) * (p.critMultBonusPerLvPct ?? 5);
    const critMultBonus = Number((critMultBonusPct / 100).toFixed(2));
    const xpGainBonusPct = p.xpGainBonusPct ?? 18;
    const desc = `箭暴伤额外 +${fmtBuffPct(critMultBonusPct)}% · 箭暴 +${fmtBuffPct(arrowCritPct)}% · 经验 +${fmtBuffPct(xpGainBonusPct)}%`;
    return {
      buffId: id,
      name: def?.name || "飓风连弦",
      shortTag: `连弦+${fmtBuffPct(critMultBonusPct)}%暴伤`,
      cardDesc: desc,
      detailText: desc,
      arrowCritPct,
      critMultBonusPct,
      critMultBonus,
      xpGainBonusPct,
      xpGainMult: Number((1 + xpGainBonusPct / 100).toFixed(2)),
    };
  }
  if (id === "buff_frost_tide") {
    const slowVulnPct = (p.slowVulnBasePct ?? 18) + (lv - 1) * (p.slowVulnPerLvPct ?? 2);
    const slowDurBonus = p.slowDurBonusSec ?? 0.7;
    const desc = `减速易伤额外 +${fmtBuffPct(slowVulnPct)}% · 减速时长 +${slowDurBonus}秒`;
    return {
      buffId: id,
      name: def?.name || "深海寒流",
      shortTag: `寒流+${fmtBuffPct(slowVulnPct)}%易伤`,
      cardDesc: desc,
      detailText: desc,
      slowVulnPct,
      slowVulnBonus: slowVulnPct / 100,
      slowDurBonus,
    };
  }
  if (id === "buff_star_master") {
    const starBoostPct = (p.starBoostBasePct ?? 35) + (lv - 1) * (p.starBoostPerLvPct ?? 4);
    const twoStarBonusPct = (p.twoStarBonusBasePct ?? 6) + (lv - 1) * (p.twoStarBonusPerLvPct ?? 1);
    const desc = `相邻星标增益 +${fmtBuffPct(starBoostPct)}% · 2星率额外 +${fmtBuffPct(twoStarBonusPct)}%`;
    return {
      buffId: id,
      name: def?.name || "星标匠师",
      shortTag: `星标+${fmtBuffPct(starBoostPct)}%`,
      cardDesc: desc,
      detailText: desc,
      starBoostPct,
      starBoostMult: 1 + starBoostPct / 100,
      twoStarBonusPct,
    };
  }
  if (id === "buff_lava_pierce") {
    const armorIgnorePct = p.armorIgnorePct ?? 55;
    const heavyBonusPct = (p.heavyBonusBasePct ?? 22) + (lv - 1) * (p.heavyBonusPerLvPct ?? 4);
    const desc = `全军无视 ${fmtBuffPct(armorIgnorePct)}% 护甲 · 重甲/精英/首领 +${fmtBuffPct(heavyBonusPct)}%伤`;
    return {
      buffId: id,
      name: def?.name || "熔岩碎甲",
      shortTag: `碎甲+${fmtBuffPct(heavyBonusPct)}%`,
      cardDesc: desc,
      detailText: desc,
      superPierce: true,
      armorIgnorePct,
      heavyBonusPct,
      heavyBonusMult: 1 + heavyBonusPct / 100,
    };
  }
  const xpCostDiscountPct = p.xpCostDiscountPct ?? 18;
  const flatSummonDiscount = p.flatSummonDiscount ?? 6;
  const allDmgPct = Number(((p.allDmgBasePct ?? 6) + (lv - 1) * (p.allDmgPerLvPct ?? 2.5)).toFixed(2));
  const desc = `升级经验 -${fmtBuffPct(xpCostDiscountPct)}% · 抽签费 -${flatSummonDiscount} · 全伤 +${fmtBuffPct(allDmgPct)}%`;
  return {
    buffId: id,
    name: def?.name || "海岛军校",
    shortTag: `军校+${fmtBuffPct(allDmgPct)}%伤`,
    cardDesc: desc,
    detailText: desc,
    xpCostDiscountPct,
    flatSummonDiscount,
    allDmgPct,
  };
}

function computeBackpackContext(unitsOverride = null) {
  const unitList = unitsOverride || state.placedUnits;
  const counts = { arrow: 0, fire: 0, frost: 0, shield: 0, lightning: 0, blade: 0, poison: 0 };
  const starModsByUid = new Map();
  const starPins = [];
  const linkDetails = [];
  const wallId = getActiveWallId();
  const wallLinkedUids = new Set();
  const wallLinks = [];
  let wallEnergy = 0;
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
      ultCdrBonus: 0,
      critBonus: 0,
      splashBonus: 0,
      ricochet: false,
      fastShield: false,
      poisonCoated: false,
      labels: [],
    });
  }

  // 稀有策略相邻加成：冰+火 / 盾+箭 / 电+冰 / 火+刃 / 毒+箭 / 毒+冰
  const seenPairs = new Set();
  let meltLinkCount = 0;
  let shieldArrowLinkCount = 0;
  let shockLinkCount = 0;
  let blazeLinkCount = 0;
  let toxArrowLinkCount = 0;
  let iceToxLinkCount = 0;
  const linkTitleMap = {
    melt: "冰火淬炼",
    shieldArrow: "铁壁护射",
    shock: "感电超导",
    blaze: "炽刃破甲",
    toxArrow: "毒矢淬锋",
    iceTox: "冰毒蚀骨",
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
    let hasPoisonNb = false;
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
      } else if ((defA.faction === "poison" && defB.faction === "arrow") || (defA.faction === "arrow" && defB.faction === "poison")) {
        specialPair = "toxArrow";
        if (defB.faction === "poison") hasPoisonNb = true;
        if (defB.faction === "arrow") hasArrowNb = true;
      } else if ((defA.faction === "poison" && defB.faction === "frost") || (defA.faction === "frost" && defB.faction === "poison")) {
        specialPair = "iceTox";
        if (defB.faction === "poison") hasPoisonNb = true;
        if (defB.faction === "frost") hasFrostNb = true;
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
          else if (specialPair === "blaze") blazeLinkCount += 1;
          else if (specialPair === "toxArrow") toxArrowLinkCount += 1;
          else iceToxLinkCount += 1;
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
    if (defA.faction === "frost" && hasPoisonNb) {
      modA.dmgBonus += 0.18;
      modA.labels.push("冰毒蚀骨:+18%冰伤/双倍蚀毒");
    }
    if (defA.faction === "arrow" && hasShieldNb) {
      modA.spdBonus += 0.18;
      modA.critBonus += 0.12;
      modA.ricochet = true;
      modA.labels.push("铁壁护射:+18%速/+12%暴/风刃弹射");
    }
    if (defA.faction === "arrow" && hasPoisonNb) {
      modA.critBonus += 0.10;
      modA.poisonCoated = true;
      modA.labels.push("毒矢淬锋:+10%暴/风箭叠毒");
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
    if (defA.faction === "poison" && hasArrowNb) {
      modA.spdBonus += 0.14;
      modA.labels.push("毒矢淬锋:+14%攻速");
    }
    if (defA.faction === "poison" && hasFrostNb) {
      modA.ultCdrBonus += 0.18;
      modA.labels.push("冰毒蚀骨:冷却-18%/双倍蚀毒");
    }
    if (hasLv4ShieldNb && defA.faction !== "shield") {
      modA.spdBonus += 0.2;
      modA.labels.push("海皇圣盾:+20%攻速");
    }
    if (isUnitLinkedToWall(u, wallId)) {
      wallLinkedUids.add(u.uid);
      wallEnergy += Math.max(1, u.level || 1);
      wallLinks.push({ uid: u.uid, x: centerA.x, y: centerA.y, wallY: (config?.map?.seawall_y || 9.65) - 0.1 });
      linkDetails.push({
        pairKey: `wall:${wallId}:${u.uid}`,
        uidA: u.uid,
        uidB: 0,
        kind: wallId === "frost" ? "wallFrost" : "wallReef",
        label: wallId === "frost" ? "冰墙升阶" : "礁岩升阶",
        x1: centerA.x,
        y1: centerA.y,
        x2: centerA.x,
        y2: (config?.map?.seawall_y || 9.65) - 0.08,
      });
      if (wallId === "frost") {
        modA.ultCdrBonus += 0.12;
        modA.labels.push(`前排冰墙充能+${Math.max(1, u.level || 1)}/冷却-12%`);
      } else {
        modA.fastShield = true;
        modA.labels.push(`前排礁岩充能+${Math.max(1, u.level || 1)}/震退反冲`);
      }
    }
  }

  const wallTierInfo = getWallTierInfo(wallEnergy);
  const wallTier = wallTierInfo.tier;
  const wallTierCfg = wallTierInfo.cfg;
  const wallAuraUids = new Set();

  // 全队流派共振光环：随前排专属兵种阶数逐级增强
  if (wallTier >= 1) {
    for (const u of unitList) {
      const def = getTowerDef(u.tower_id);
      const m = starModsByUid.get(u.uid);
      if (!def || !m) continue;
      if (wallId === "frost" && (def.faction === "frost" || def.faction === "fire" || def.faction === "lightning")) {
        wallAuraUids.add(u.uid);
        m.dmgBonus += 0.08 + wallTier * 0.04;
        m.labels.push(`冰墙${wallTier}阶:+${Math.round((0.08 + wallTier * 0.04) * 100)}%元素伤`);
      } else if (wallId === "reef" && (u.anchorR === 0 || def.faction === "shield" || def.faction === "arrow" || def.faction === "blade")) {
        wallAuraUids.add(u.uid);
        m.spdBonus += 0.10 + wallTier * 0.04;
        m.critBonus += 0.07 + wallTier * 0.03;
        m.labels.push(`金盾光环${wallTier}阶:+${Math.round((0.10 + wallTier * 0.04) * 100)}%速`);
      }
    }
  }

  const wallHeroMatch = getWallHeroMatchInfo(wallId);
  const tierName = wallId === "frost" ? wallTierCfg.frostName : wallTierCfg.reefName;
  const progTxt = wallTierInfo.nextPts !== null ? `(${wallEnergy}/${wallTierInfo.nextPts})` : "(满阶)";
  const chips = [];
  chips.push({
    cls: wallId === "frost" ? "frost" : "shield",
    text: wallTier > 0
      ? `${wallId === "frost" ? "冰墙" : "礁岩"}·${wallTier}阶${tierName}${progTxt}`
      : wallHeroMatch.inSquad
        ? `${wallId === "frost" ? "冰墙" : "礁岩"}·0阶(前排摆${wallHeroMatch.shortHeroName})`
        : `${wallId === "frost" ? "冰墙" : "礁岩"}·缺${wallHeroMatch.shortHeroName}`,
  });
  if (meltLinkCount > 0) chips.push({ cls: "combo", text: `冰火淬炼 x${meltLinkCount}` });
  if (shieldArrowLinkCount > 0) chips.push({ cls: "shield", text: `铁壁护射 x${shieldArrowLinkCount}` });
  if (shockLinkCount > 0) chips.push({ cls: "frost", text: `感电超导 x${shockLinkCount}` });
  if (blazeLinkCount > 0) chips.push({ cls: "fire", text: `炽刃破甲 x${blazeLinkCount}` });
  if (toxArrowLinkCount > 0) chips.push({ cls: "poison", text: `毒矢淬锋 x${toxArrowLinkCount}` });
  if (iceToxLinkCount > 0) chips.push({ cls: "poison", text: `冰毒蚀骨 x${iceToxLinkCount}` });
  if (counts.arrow >= 2) chips.push({ cls: "arrow", text: `${counts.arrow}箭·疾风` });
  if (counts.fire >= 2) chips.push({ cls: "fire", text: `${counts.fire}火·燎原` });
  if (counts.frost >= 2) chips.push({ cls: "frost", text: `${counts.frost}冰·极寒` });
  if (counts.shield >= 2) chips.push({ cls: "shield", text: `${counts.shield}盾·铁壁` });
  if (counts.lightning >= 2) chips.push({ cls: "frost", text: `${counts.lightning}电·雷暴` });
  if (counts.blade >= 2) chips.push({ cls: "arrow", text: `${counts.blade}刃·连斩` });
  if (counts.poison >= 2) chips.push({ cls: "poison", text: `${counts.poison}毒·蚀骨` });

  return {
    counts,
    chips,
    starModsByUid,
    starPins,
    linkDetails,
    wallId,
    wallLinkedUids,
    wallAuraUids,
    wallLinkCount: wallLinkedUids.size,
    wallLinks,
    wallEnergy,
    wallTier,
    wallTierCfg,
    wallNextPts: wallTierInfo.nextPts,
    arrowPair: counts.arrow >= 2,
    arrowTri: counts.arrow >= 3,
    firePair: counts.fire >= 2,
    fireTri: counts.fire >= 3,
    frostPair: counts.frost >= 2,
    shieldPair: counts.shield >= 2,
    shockPair: shockLinkCount > 0,
    blazePair: blazeLinkCount > 0,
    toxArrowPair: toxArrowLinkCount > 0,
    iceToxPair: iceToxLinkCount > 0,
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
    ultCdrBonus: 0,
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
  if (def.faction === "shield" && (b.shieldSpdPct || b.shieldCdrPct)) {
    spdMult += (b.shieldSpdPct ?? b.shieldCdrPct) / 100;
  }
  if (unit.anchorR === 0 && state.enemies.some((e) => e.enemy_id === "enemy_boss_frost")) {
    spdMult = Math.max(0.45, spdMult - 0.12);
  }

  const cdArr = def.ultimate_cd_levels || [8.5, 7.8, 7.0, 6.2];
  let ultMaxCd = cdArr[Math.min(unit.level - 1, cdArr.length - 1)] || 8.0;
  const shieldUltCdrFrac = def.faction === "shield"
    ? (b.shieldUltCdrPct !== undefined ? b.shieldUltCdrPct / 100 : (b.shieldCdrPct ? b.shieldCdrPct / 200 : 0))
    : 0;
  const cdrFactor = Math.max(
    0.55,
    1 - (starMod.ultCdrBonus || 0) - starMod.spdBonus * 0.5 - shieldUltCdrFrac
  );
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
    poisonCoated: Boolean(starMod.poisonCoated),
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
  
  if (opts.levelId !== undefined) {
    state.currentLevelId = Math.max(1, Math.min(config?.levels?.length || 1, Number(opts.levelId) || 1));
  }
  const lvl = getActiveLevelDef();
  const bossWaveDef = getActiveWaves().find((w) => w.is_boss_wave);
  const bossGrp = bossWaveDef?.groups?.find((g) => String(g.enemy_id || "").includes("boss"));
  if (bossGrp?.enemy_id) sound.preloadBossAudio(bossGrp.enemy_id);
  sound.setAmbienceLevel(false);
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
  state.frostStripTimer = 3.8;
  state.frostStripActive = 2.4;
  state.frostDepthVisual = 3.6;
  state.wallFreezeSweep = 0;
  state.wallLinkPulses = [];
  state.pendingWallShowcase = false;
  state.firstFrostShowcaseDone = false;
  state.frostBurstCd = 0;
  state.wallVolleyTimer = 2.2;
  state.wallAssistCd = 0;
  state.reefPulseTimer = 4.2;
  state.reefShieldRegenTimer = 5.5;
  state.reefWaves = [];
  if (DOM.bottomTray) DOM.bottomTray.classList.remove("hidden");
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
  state.miniSpinnerHoldTimer = 0;
  state.lastReelShown = [null, null, null];
  state.drawTray = [null, null, null, null, null];
  state.pouchOpen = false;
  state.lordDetailOpen = false;
  state.selectedDrawIdx = null;
  state.hoverCell = null;
  state.placedUnits = [];
  state.selectedUnitUid = null;
  if (DOM.miniSpinnerPop) DOM.miniSpinnerPop.classList.add("hidden");
  if (DOM.pouchDrawer) DOM.pouchDrawer.classList.add("hidden");
  if (DOM.lordDetailPop) DOM.lordDetailPop.classList.add("hidden");
  if (DOM.directQuickActions) DOM.directQuickActions.classList.add("hidden");

  const initialList = lvl.initial_unlocked_spots || config.map.initial_unlocked_spots || ["sp_0_2", "sp_0_3", "sp_1_2", "sp_1_3"];
  const initialUnlocked = new Set(initialList);
  const fullOrder = config.map.unlock_order || [];
  const filteredUnlockOrder = fullOrder.filter((id) => !initialUnlocked.has(id));
  const unlockLvMap = new Map();
  let nextLv = 2;
  for (const sid of filteredUnlockOrder) {
    if (unlockLvMap.has(sid)) continue;
    unlockLvMap.set(sid, nextLv);
    const spMeta = config.map.build_spots.find((s) => s.spot_id === sid);
    if (spMeta && (spMeta.r === 0 || spMeta.r === 1)) {
      const twinId = `sp_${spMeta.r === 0 ? 1 : 0}_${spMeta.c}`;
      if (filteredUnlockOrder.includes(twinId) && !initialUnlocked.has(twinId) && !unlockLvMap.has(twinId)) {
        unlockLvMap.set(twinId, nextLv);
      }
    }
    nextLv += 1;
  }
  state.spots = config.map.build_spots.map((sp) => {
    const mappedLv = unlockLvMap.get(sp.spot_id);
    return {
      spot_id: sp.spot_id,
      r: sp.r,
      c: sp.c,
      x: sp.x,
      y: sp.y,
      row: sp.row || "front",
      unlocked: initialUnlocked.has(sp.spot_id),
      unlockLevel: mappedLv || 1,
      unitUid: null,
    };
  });

  state.enemies = [];
  state.projectiles = [];
  state.magmaZones = [];
  state.poisonZones = [];
  state.fxRings = [];
  state.fxArcs = [];
  state.fxFlashes = [];
  state.fxSlashes = [];
  state.fxBolts = [];
  state.fxWhirlwinds = [];
  state.fxGroundDecals = [];
  state.fxKnockbacks = [];
  state.particles = [];
  state.flyCoins = [];
  state.popTexts = [];
  state.surgeBannerTimer = 0;
  state.bossWarningFired = false;
  state.bossEntranceTimer = 0;
  state.lastCritPopAt = 0;
  state.lastStatusPopAt = {};
  state.toastQueue = [];
  state.activeToast = null;
  state.justLandedDrawIdx = -1;
  state.justLandedTimer = 0;
  state.justMergedDrawIdx = -1;
  state.justMergedTimer = 0;
  state.eliteWaveWarned = {};
  state.killsTotal = 0;
  state.killsByEnemy = {};
  state.dangerActive = false;
  state.shakeTimer = 0;
  state.onboardingDone = false;
  state.toasts = [];
  state.prevWallLinkCount = 0;
  state.prevWallTier = 0;
  state.wallLinkFeedbackShown = false;
  state.wallUnlinkFeedbackShown = false;
  state.lastSlotResultText = "";
  state.lastSlotMatchType = "";
  state.lastLethalEnemy = null;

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

const BUFF_THEME_MAP = {
  buff_arrow_wind: "arrow",
  buff_gold_merchant: "merchant",
  buff_rapid_volley: "arrow",
  buff_frost_tide: "frost",
  buff_element_melt: "element",
  buff_tide_bastion: "shield",
  buff_star_master: "star",
  buff_lava_pierce: "fire",
  buff_war_academy: "drill",
};

function renderLordPickCards(choices) {
  state.offeredBuffIds = choices.map((c) => c.buff_id);
  DOM.lordPickList.innerHTML = "";
  choices.forEach((b, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    const theme = b.theme || BUFF_THEME_MAP[b.buff_id] || "frost";
    btn.className = `perk-card theme-${theme}`;
    btn.dataset.testid = `lord-pick-${idx}`;
    btn.dataset.buffId = b.buff_id;
    const lv1Desc = getLordBuffNumbers(b.buff_id, 1).cardDesc;
    const tIcon = THEME_ICON_MAP[theme] || "assets/icons/star.svg";
    btn.innerHTML = `<div class="perk-head"><span class="perk-title-wrap"><img src="${tIcon}?v=${ASSET_VER}" alt="" class="perk-ico" /><span class="perk-name">${b.name}</span></span><span class="perk-badge">${b.rarity_label}</span></div><div class="perk-desc">${lv1Desc}</div>`;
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
  if (DOM.bottomTray) DOM.bottomTray.classList.add("hidden");

  renderLordPickCards(rollOpeningBuffChoices(state.currentLevelId));
  DOM.lordPickModal.classList.remove("hidden");
}

function pickOpeningLordBuff(idx) {
  const chosenId = state.offeredBuffIds?.[idx];
  const b = (chosenId && config.lord.buffs.find((it) => it.buff_id === chosenId)) || config.lord.buffs[idx];
  if (!b) return false;
  state.lordBuffId = b.buff_id;
  const chosenNums = getLordBuffNumbers(b.buff_id, state.lordLevel);
  if (chosenNums.openingShieldSet !== undefined) {
    state.wallShield = chosenNums.openingShieldSet;
  }
  DOM.lordPickModal.classList.add("hidden");
  if (DOM.bottomTray) DOM.bottomTray.classList.remove("hidden");
  updateCanvasSize();
  state.phase = "PREP";
  state.waitingFirstUnit = state.currentLevelId === 1;
  state.prepTimer = getTuningVal("wave_prep_sec", config.economy.wave_prep_sec);
  sound.playPerk();
  sound.playBgm("battle");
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
  sound.stopBossChargeScrape();
  sound.playBgm("lobby");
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
  const cleared7 = (saveData?.stars_by_level?.[7] || 0) > 0 || state.currentLevelId >= 8;
  const cleared6 = (saveData?.stars_by_level?.[6] || 0) > 0 || state.currentLevelId >= 7;
  const cleared5 = (saveData?.stars_by_level?.[5] || 0) > 0 || state.currentLevelId >= 6;
  const cleared4 = (saveData?.stars_by_level?.[4] || 0) > 0 || state.currentLevelId >= 5;
  const cleared3 = (saveData?.stars_by_level?.[3] || 0) > 0 || state.currentLevelId >= 4;
  const baseRate = config?.meta?.idle_shells_per_min || config?.meta?.mine_rate_per_min || 3;
  const rate = cleared7
    ? Math.max(baseRate, 7.0)
    : cleared6
    ? Math.max(baseRate, 6.17)
    : cleared5
    ? Math.max(baseRate, 5.5)
    : cleared4
    ? Math.max(baseRate, 4.83)
    : cleared3
    ? Math.max(baseRate, 4.0)
    : baseRate;
  const cap = cleared7 ? 320 : cleared6 ? 280 : cleared5 ? 250 : cleared4 ? 220 : cleared3 ? 170 : (config?.meta?.idle_max_cap || config?.meta?.mine_max_cap || 120);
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
    tiles.push({ sprite: "assets/ui/shell_coin.png", qty: info.shells, cls: "rarity-gold" });
    if (info.shardPacks > 0) {
      tiles.push({ sprite: "assets/icons/shard_crystal.svg", qty: `x${info.shardPacks}`, cls: "rarity-purple" });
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
    drops.push({ sprite: "assets/ui/shell_coin.png", qtyText: `+${info.shells}`, label: "珊瑚贝壳", rarity: "orange" });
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
  sound.playChestOpen();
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
  sound.playChestOpen();
  if (DOM.idleRewardModal) DOM.idleRewardModal.classList.add("hidden");
  openGachaRevealModal("快速巡逻收获！", [
    { sprite: "assets/ui/shell_coin.png", qtyText: `+${bonusShells}`, label: "珊瑚贝壳", rarity: "orange" },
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
  sound.playGachaReveal(pullCount >= 10 || drops.some((d) => d.isUp));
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
    sound.playGearForge();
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
      const match = getWallHeroMatchInfo(wKey);
      const squadHintHtml = match.inSquad
        ? `<div class="wall-card-status is-ready" data-testid="wall-squad-status-${wKey}">出征已带${match.shortHeroName} · 可连墙共鸣</div>`
        : `<button class="wall-equip-btn" data-equip-wall-hero="${wKey}" data-testid="btn-wall-equip-${wKey}" type="button">缺${match.shortHeroName} · 一键编入</button>`;
      return `
        <div class="wall-card ${isActive ? "active" : ""} ${isFrost ? "is-frost" : "is-reef"}" data-testid="wall-card-${wKey}" data-hero-in-squad="${match.inSquad ? "true" : "false"}">
          <div class="wall-card-head">
            <span class="wall-card-name">${wd.name}</span>
            <span class="wall-card-tag">${wd.tag}</span>
          </div>
          <div class="wall-card-row"><strong>基础：</strong>${wd.baseDesc}</div>
          <div class="wall-card-row"><strong>连墙：</strong>${wd.linkDesc}</div>
          <div class="wall-card-row wall-card-hero"><strong>支持兵种：</strong><span class="wall-hero-inline">${wd.heroName}<span class="wall-hero-chip">${wd.heroShape || ""}</span></span></div>
          ${squadHintHtml}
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
      sound.playGearForge();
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
        const match = getWallHeroMatchInfo(wKey);
        if (!match.inSquad) {
          showToast(`已切换${match.wd.name}：可点上方「一键编入${match.shortHeroName}」触发完整流派`);
        }
        openTerritoryDrawer("wall");
        renderLobby();
      });
    });
    DOM.territoryDrawerBody.querySelectorAll("[data-equip-wall-hero]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const wKey = btn.dataset.equipWallHero;
        const match = getWallHeroMatchInfo(wKey);
        if (!match || match.inSquad) return;
        const pIdx = saveData.active_hero_preset || 0;
        if (!Array.isArray(saveData.hero_presets?.[pIdx])) return;
        const curPool = saveData.hero_presets[pIdx].slice(0, 4);
        let replaceIdx = 3;
        if (curPool[3] === "tower_frost" || curPool[3] === "tower_shield") {
          const altIdx = curPool.findIndex((id) => id !== "tower_frost" && id !== "tower_shield");
          if (altIdx >= 0) replaceIdx = altIdx;
        }
        curPool[replaceIdx] = match.targetTowerId;
        saveData.hero_presets[pIdx] = curPool;
        saveData.active_wall_id = wKey;
        persistSave();
        sound.playPlace();
        showToast(`已将${match.shortHeroName}编入当前出征阵容并选用${match.wd.name}`);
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
        sprite: ms.route === "reefs" ? "assets/icons/reef.svg" : "assets/ui/shell_coin.png",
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
      6: "assets/scenes/mini_island_6.png",
      7: "assets/scenes/mini_island_7.png",
      8: "assets/scenes/mini_island_8.png",
    };
    const bossSpriteMap = {
      1: "assets/items/enemy_boss.png",
      2: "assets/items/enemy_boss_tidal.png",
      3: "assets/items/enemy_boss_volcano.png",
      4: "assets/items/enemy_boss_abyss.png",
      5: "assets/items/enemy_boss_leviathan.png",
      6: "assets/items/enemy_boss_frost.png",
      7: "assets/items/enemy_boss_clockwork.png",
      8: "assets/items/enemy_boss_astral.png",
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
      const match = getWallHeroMatchInfo(wId);
      DOM.btnCampaignWall.textContent = match.inSquad
        ? `当前城墙：${WALL_DEFS[wId].name} Lv.${wLv} · 切换`
        : `当前城墙：${WALL_DEFS[wId].name} Lv.${wLv} · 缺${match.shortHeroName}`;
      DOM.btnCampaignWall.dataset.wallMissingHero = match.inSquad ? "false" : "true";
      DOM.btnCampaignWall.classList.toggle("is-frost", wId === "frost");
      DOM.btnCampaignWall.classList.toggle("is-reef", wId === "reef");
      DOM.btnCampaignWall.classList.toggle("is-missing-hero", !match.inSquad);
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
        () => `<img class="ms-star-ico" src="assets/icons/star.svg?v=${ASSET_VER}" alt="星" />`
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
          { sprite: "assets/ui/shell_coin.png", qtyText: `+${shReward}`, label: "珊瑚贝壳", rarity: "orange" },
          { sprite: heroDef.sprite, qtyText: "+6", label: heroDef.name, rarity: heroDef.rarity || "blue" },
        ];
        if (starReq >= 3) {
          saveData.gacha_tickets = (saveData.gacha_tickets || 0) + 1;
          drops.push({ sprite: "assets/icons/ticket.svg", qtyText: "+1", label: "招募券", rarity: "purple", isUp: true });
        }
        persistSave();
        sound.playChestOpen();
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
          sound.playTotemMerge();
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
          { cls: "", img: "assets/icons/ticket.svg", qty: `券x${pk.tickets}` },
          { cls: "purple", img: heroDef.sprite, qty: `碎片x${pk.hero_shards}` },
          { cls: "blue", img: totemTpl?.sprite || "assets/shared/totem_blue.png", qty: `${RARITY_NAMES[pk.totem_rarity] || "蓝"}图腾` },
          { cls: "", img: "assets/ui/shell_coin.png", qty: `返${pk.bonus_shells}贝` },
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
        let iconSprite = defItem.sprite || "assets/ui/shell_coin.png";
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
            ${sl.bought ? "已售罄" : isFreeItem ? "免费" : `<img src="assets/ui/shell_coin.png?v=${ASSET_VER}" alt="" /><span>${defItem.cost_shells}</span>`}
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
    if (DOM.bottomTray) DOM.bottomTray.classList.add("hidden");
    state.waveIndex = getActiveWaves().length - 1;
    state.killsTotal = Math.max(state.killsTotal, 75);
    for (const e of config.enemies) {
      state.killsByEnemy[e.enemy_id] = (state.killsByEnemy[e.enemy_id] || 0) + 1;
    }
    triggerVictory();
  } else if (name === "fail") {
    if (DOM.bottomTray) DOM.bottomTray.classList.add("hidden");
    state.lives = 0;
    triggerDefeat();
  } else if (name === "figures") {
    if (DOM.bottomTray) DOM.bottomTray.classList.remove("hidden");
    state.scene = "figures";
    state.paused = true;
    renderFiguresOverlay();
  } else if (/^level_[1-5]$/.test(name)) {
    const lid = Number(name.split("_")[1]) || 1;
    resetGame({ levelId: lid });
    pickOpeningLordBuff(0);
    state.paused = false;
  } else if (name === "level") {
    if (DOM.bottomTray) DOM.bottomTray.classList.remove("hidden");
    state.scene = "gameplay";
    if (state.phase === "LORD_PICK") pickOpeningLordBuff(0);
    sound.playBgm("battle");
    state.paused = false;
  } else {
    if (DOM.bottomTray) DOM.bottomTray.classList.remove("hidden");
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
    let newlyUnlocked = state.spots.filter((s) => !s.unlocked && s.unlockLevel <= state.lordLevel);
    if (newlyUnlocked.length === 0) {
      const fallback = state.spots.find((s) => !s.unlocked);
      if (fallback) newlyUnlocked = [fallback];
    }

    if (newlyUnlocked.length > 0) {
      for (const sp of newlyUnlocked) {
        sp.unlocked = true;
        state.fxRings.push({ x: sp.x, y: sp.y, maxR: 1.4, color: "#34d399", life: 0.65, maxLife: 0.65 });
      }
      const firstSp = newlyUnlocked[0];
      const unlockedNow = state.spots.filter((s) => s.unlocked).length;
      if (newlyUnlocked.length >= 2) {
        pushPopText(firstSp.x, firstSp.y + 0.4, "整列扩包+2格", "#10b981");
        showSurgeBanner(`领主 Lv.${state.lordLevel} · 开放前两排整列 (${unlockedNow}/18格) · 2星率 ${chancePct}%`, false, 2.2);
      } else {
        pushPopText(firstSp.x, firstSp.y - 0.35, "扩包+1格", "#10b981");
        showSurgeBanner(`领主 Lv.${state.lordLevel} · 背包扩至 ${unlockedNow}/18格 · 2星率 ${chancePct}%`, false, 2.2);
      }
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
  if (DOM.slotMarquee) {
    DOM.slotMarquee.querySelectorAll(".marquee-badge").forEach((b) => b.classList.remove("is-hit"));
  }
  if (DOM.slotResultLabel) DOM.slotResultLabel.textContent = "";
}

function renderReelCell(reelIdx, towerId, mode = "idle") {
  const el = DOM.slotReels[reelIdx];
  if (!el) return;
  const def = getTowerDef(towerId);
  if (!def) return;
  const cls = mode === "spin" ? "spinning" : mode === "winner" ? "winner" : mode === "dimmed" ? "dimmed" : "";
  el.className = `slot-reel ${cls}`.trim();
  el.innerHTML = `<img src="${def.sprite}?v=${ASSET_VER}" alt="${def.name}" /><span class="reel-shape">${def.shape_label}</span>`;
}

function startSlotMachineSpin(instant = false) {
  if (state.phase === "LORD_PICK" || state.phase === "VICTORY" || state.phase === "DEFEAT" || state.paused) {
    return false;
  }
  if (state.slotSpin) return false;

  // 若当前「待落位球(0)」已有兵，则自动顺延推入「暂存袋(1..4)」继续连抽
  if (state.drawTray[0] !== null) {
    const emptyPouchIdx = state.drawTray.findIndex((s, i) => i >= 1 && s === null);
    if (emptyPouchIdx === -1) {
      showToast("待落位与暂存袋已满（共5格），先拖入背包或 2 合 1 升星");
      return false;
    }
    state.drawTray[emptyPouchIdx] = state.drawTray[0];
    state.drawTray[0] = null;
    state.justLandedDrawIdx = emptyPouchIdx;
    state.justLandedTimer = 0.45;
    if (state.selectedDrawIdx === 0) state.selectedDrawIdx = null;
    renderDrawTray();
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
    duration: 0.48,
    reels: [r0, r1, r2],
    stopTimes: [0.16, 0.32, 0.48],
    stopped: [false, false, false],
    finalTowerId,
    finalLevel: level,
    matchType,
    winIdx,
    cost,
    drawIdx: 0,
    tickClock: 0,
  };
  state.miniSpinnerHoldTimer = 0;
  if (DOM.miniSpinnerPop && !instant) {
    state.lordDetailOpen = false;
    state.pouchOpen = false;
    DOM.lordDetailPop?.classList.add("hidden");
    DOM.pouchDrawer?.classList.add("hidden");
    DOM.miniSpinnerPop.classList.remove("hidden");
  }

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

  const shouldStep = sp.tickClock >= 0.055;
  if (shouldStep) {
    sp.tickClock = 0;
    sound.playSlotTick();
  }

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
      const isWin = sp.matchType === "jackpot"
        ? true
        : sp.matchType === "pair"
        ? sp.reels[i] === sp.finalTowerId
        : i === 1;
      renderReelCell(i, sp.reels[i], isWin ? "winner" : "dimmed");
    }
    state.drawTray[0] = createDrawUnitData(sp.finalTowerId, sp.finalLevel, sp.cost);
    state.justLandedDrawIdx = 0;
    state.justLandedTimer = 0.65;
    state.miniSpinnerHoldTimer = sp.elapsed >= 0.99 ? 0 : 1.1;
    if (state.miniSpinnerHoldTimer <= 0 && DOM.miniSpinnerPop) {
      DOM.miniSpinnerPop.classList.add("hidden");
    }
    const wonDef = getTowerDef(sp.finalTowerId);
    const matchLabel = sp.matchType === "jackpot" ? "3连升星" : sp.matchType === "pair" ? "2连锁定" : "中格抽中";
    state.lastSlotMatchType = sp.matchType;
    state.lastSlotResultText = `${matchLabel} · ${sp.finalLevel}星${wonDef ? wonDef.name : ""}`;
    if (DOM.slotMarquee) {
      DOM.slotMarquee.querySelectorAll(".marquee-badge").forEach((b) => {
        b.classList.toggle("is-hit", b.dataset.match === sp.matchType);
      });
    }
    if (DOM.slotResultLabel) {
      DOM.slotResultLabel.textContent = state.lastSlotResultText;
    }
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

function checkWallLinkTransitionFeedback() {
  const bp = computeBackpackContext();
  const prev = state.prevWallLinkCount || 0;
  const cur = bp.wallLinkCount || 0;
  const prevT = state.prevWallTier || 0;
  const curT = bp.wallTier || 0;
  state.prevWallLinkCount = cur;
  state.prevWallTier = curT;
  const wName = bp.wallId === "frost" ? "冰墙" : "礁岩墙";
  const tName = bp.wallId === "frost" ? bp.wallTierCfg.frostName : bp.wallTierCfg.reefName;

  // P0-1: 第二个寒霜祭司落到前排时的专属联动演出（双束连墙 -> 墙体结霜 -> 霜域扩张 -> 冰锥齐射呈现）
  if (bp.wallId === "frost" && bp.wallLinks.length >= 2 && !state.firstFrostShowcaseDone && state.scene === "gameplay") {
    state.firstFrostShowcaseDone = true;
    const wy = (config.map.seawall_y || 9.65) - 0.1;
    state.wallLinkPulses = state.wallLinkPulses || [];
    for (const wl of bp.wallLinks) {
      state.wallLinkPulses.push({ x1: wl.x, y1: wl.y, x2: wl.x, y2: wl.wallY, color: "#22d3ee", life: 0.8, maxLife: 0.8 });
    }
    state.wallFreezeSweep = 0.85;
    state.frostStripActive = Math.max(state.frostStripActive, 3.6);
    state.pendingWallShowcase = true;
    state.wallVolleyTimer = Math.min(state.wallVolleyTimer, 0.34);
    state.fxRings.push({ x: 5.0, y: wy, maxR: 2.8, color: "#67e8f9", life: 0.52, maxLife: 0.52, kind: "frost" });
    pushPopText(5.0, wy - 0.65, "冰墙联动 · 霜域扩张!", "#22d3ee", 3);
    sound.playWallFrostLink();
  } else if (curT > prevT && state.scene === "gameplay") {
    const wy = (config.map.seawall_y || 9.65) - 0.65;
    if (bp.wallId === "frost") state.wallFreezeSweep = Math.max(state.wallFreezeSweep || 0, 0.55);
    pushPopText(5.0, wy, `${wName}${curT}阶·${tName}!`, bp.wallId === "frost" ? "#22d3ee" : "#fbbf24", 3);
    state.fxRings.push({ x: 5.0, y: config.map.seawall_y || 9.65, maxR: 2.2 + curT * 0.4, color: bp.wallId === "frost" ? "#67e8f9" : "#fde047", life: 0.45, maxLife: 0.45 });
    if (bp.wallId === "frost") {
      sound.playWallFrostLink();
    } else {
      sound.playReefShockwave();
    }
  }
  if (prev === 0 && cur > 0 && !state.wallLinkFeedbackShown) {
    state.wallLinkFeedbackShown = true;
    showToast(bp.wallId === "frost" ? "前排连霜激活 · 放2位寒霜扩展全滩霜域" : "前排连盾激活 · 铁卫触发流沙减甲与震退");
  }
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
      mergeCelebrateTimer: 0.95,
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
    state.justMergedDrawIdx = traySlot;
    state.justMergedTimer = 0.65;
    sound.playMerge();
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
    if (drawIdx >= 1) {
      state.pouchOpen = false;
      DOM.pouchDrawer?.classList.add("hidden");
    } else {
      state.miniSpinnerHoldTimer = 0;
      DOM.miniSpinnerPop?.classList.add("hidden");
    }
    syncHud();
    renderDrawTray();
    return true;
  }

  // 2. 若落点在已上阵单位上且尺寸合适，直接替换上阵、原单位自动回暂存位
  if (targetUnit) {
    const swapSnap = smartAnchorForDrop(unit.w, unit.h, hitR, hitC, targetUnit.uid);
    if (swapSnap.valid) {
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
      checkWallLinkTransitionFeedback();
      state.selectedDrawIdx = null;
      if (drawIdx >= 1) {
        state.pouchOpen = false;
        DOM.pouchDrawer?.classList.add("hidden");
      } else {
        state.miniSpinnerHoldTimer = 0;
        DOM.miniSpinnerPop?.classList.add("hidden");
      }
      sound.playPlace();
      markOnboardingProgress();
      syncHud();
      renderDrawTray();
      return true;
    }
    showToast(`此处放不下 ${unit.w}x${unit.h} 替换`);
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
  checkWallLinkTransitionFeedback();
  state.drawTray[drawIdx] = null;
  state.selectedDrawIdx = null;
  if (drawIdx >= 1) {
    state.pouchOpen = false;
    DOM.pouchDrawer?.classList.add("hidden");
  } else {
    state.miniSpinnerHoldTimer = 0;
    DOM.miniSpinnerPop?.classList.add("hidden");
  }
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
  state.drawTray[toIdx] = createDrawUnitData(evolvedId, newLevel, a.invested + b.invested);
  state.drawTray[fromIdx] = null;
  state.selectedDrawIdx = null;
  state.justMergedDrawIdx = toIdx;
  state.justMergedTimer = 0.65;
  sound.playMerge();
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
      checkWallLinkTransitionFeedback();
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
      checkWallLinkTransitionFeedback();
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
  checkWallLinkTransitionFeedback();
  sound.playPlace();
  syncHud();
  return true;
}

function stashPlacedUnitToTray(uid) {
  const unit = findPlacedUnitByUid(uid);
  if (!unit) return false;
  let emptyIdx = state.drawTray.findIndex((s, i) => i >= 1 && s === null);
  if (emptyIdx === -1 && state.drawTray[0] === null) emptyIdx = 0;
  if (emptyIdx === -1) {
    showToast("暂存袋与待落位已满，先合并或回收后再调整");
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
  checkWallLinkTransitionFeedback();
  closeSpotPopover();
  state.justLandedDrawIdx = emptyIdx;
  state.justLandedTimer = 0.55;
  sound.playPlace();
  syncHud();
  renderDrawTray();
  return true;
}

function stashDirectToPouch() {
  const unit = state.drawTray[0];
  if (!unit) return false;
  const emptyPouchIdx = state.drawTray.findIndex((s, i) => i >= 1 && s === null);
  if (emptyPouchIdx === -1) {
    showToast("暂存袋 4 格已满，先展开合成或上阵");
    return false;
  }
  state.drawTray[emptyPouchIdx] = unit;
  state.drawTray[0] = null;
  state.selectedDrawIdx = null;
  state.justLandedDrawIdx = emptyPouchIdx;
  state.justLandedTimer = 0.55;
  sound.playPlace();
  syncHud();
  renderDrawTray();
  return true;
}

function sellDrawUnit(drawIdx) {
  const unit = state.drawTray[drawIdx];
  if (!unit) return false;
  const ratio = getTuningVal("sell_refund_ratio", config.economy.sell_refund_ratio);
  const refund = Math.floor((unit.invested || 30) * ratio);
  state.gold += refund;
  state.drawTray[drawIdx] = null;
  if (state.selectedDrawIdx === drawIdx) state.selectedDrawIdx = null;
  sound.playCoin();
  showToast(`已回收 ${getTowerDef(unit.tower_id)?.name || "兵种"}，返还 ${refund} 银币`);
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
  checkWallLinkTransitionFeedback();
  closeSpotPopover();
  sound.playCoin();
  showToast(`已回收腾出 ${unit.w}x${unit.h} 格位，返还 ${refund} 银币`);
  syncHud();
  return true;
}

function onUnitMergedFx(gx, gy, evolved) {
  const def = getTowerDef(evolved.tower_id);
  state.fxRings.push({ x: gx, y: gy, maxR: 1.65, color: "#ffd166", life: 0.48, maxLife: 0.48 });
  spawnBurstParticles(gx, gy, "#fde047", 12, "spark");
  pushPopText(gx, gy - 0.5, `升至${evolved.level}星 ${def.name}`, "#f59e0b", 2);
  if (evolved.level >= 4) {
    sound.playUltimate();
  } else {
    sound.playMerge();
  }
  markOnboardingProgress();
}

function markOnboardingProgress() {
  state.onboardingDone = true;
}

function pushPopText(gx, gy, text, color, priority = 1) {
  const maxPop = 7;
  if (state.popTexts.length >= maxPop) {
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
  const jitter = (rand() - 0.5) * 0.28;
  state.popTexts.push({ x: gx + jitter, y: gy, text, color, priority, life: 0.78, maxLife: 0.78 });
}

function pushStatusPopText(gx, gy, key, text, color, priority = 2, cooldownSec = 0.95) {
  const nowSec = state.animClock || 0;
  state.lastStatusPopAt = state.lastStatusPopAt || {};
  if (nowSec - (state.lastStatusPopAt[key] || -99) < cooldownSec) return;
  state.lastStatusPopAt[key] = nowSec;
  pushPopText(gx, gy, text, color, priority);
}

function spawnBurstParticles(gx, gy, color, count = 6, kind = "spark") {
  for (let i = 0; i < count; i++) {
    if (state.particles.length >= 160) state.particles.shift();
    const ang = rand() * Math.PI * 2;
    const spd = kind === "smoke" ? 0.4 + rand() * 1.1 : 1.0 + rand() * 2.6;
    state.particles.push({
      x: gx,
      y: gy,
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd - (kind === "smoke" || kind === "flame" ? 0.55 : 0),
      rot: rand() * Math.PI * 2,
      vRot: (rand() - 0.5) * 10,
      color,
      kind,
      size: kind === "smoke" ? 3.5 + rand() * 3.5 : 2.2 + rand() * 2.8,
      life: kind === "smoke" ? 0.35 + rand() * 0.25 : 0.24 + rand() * 0.26,
      maxLife: kind === "smoke" ? 0.6 : 0.5,
    });
  }
}

function spawnLightningBolt(x1, y1, x2, y2, opts = {}) {
  const segs = opts.segments || 6;
  const jitter = opts.jitter || 0.36;
  const pts = [{ x: x1, y: y1 }];
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.max(0.01, Math.hypot(dx, dy));
  const nx = -dy / len;
  const ny = dx / len;
  for (let s = 1; s < segs; s++) {
    const t = s / segs;
    const off = (rand() - 0.5) * 2 * jitter;
    pts.push({ x: x1 + dx * t + nx * off, y: y1 + dy * t + ny * off });
  }
  pts.push({ x: x2, y: y2 });
  const branches = [];
  if (opts.branch) {
    const midIdx = Math.max(1, Math.floor(pts.length * 0.45));
    const anchor = pts[midIdx];
    const bAng = Math.atan2(dy, dx) + (rand() < 0.5 ? 0.75 : -0.75);
    const bLen = Math.min(1.2, len * 0.45);
    const mx = anchor.x + Math.cos(bAng) * bLen * 0.5 + (rand() - 0.5) * 0.2;
    const my = anchor.y + Math.sin(bAng) * bLen * 0.5 + (rand() - 0.5) * 0.2;
    branches.push([anchor, { x: mx, y: my }, { x: anchor.x + Math.cos(bAng) * bLen, y: anchor.y + Math.sin(bAng) * bLen }]);
  }
  state.fxBolts = state.fxBolts || [];
  if (state.fxBolts.length >= 28) state.fxBolts.shift();
  state.fxBolts.push({
    points: pts,
    branches,
    color: opts.color || "#6366f1",
    coreColor: opts.coreColor || "#f8fafc",
    width: opts.width || 3.2,
    life: opts.life || 0.26,
    maxLife: opts.life || 0.26,
  });
}

function spawnGroundDecal(x, y, radius, kind) {
  state.fxGroundDecals = state.fxGroundDecals || [];
  if (state.fxGroundDecals.length >= 22) state.fxGroundDecals.shift();
  state.fxGroundDecals.push({ x, y, radius, kind, rot: rand() * Math.PI * 2, life: 1.6, maxLife: 1.6 });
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
    spawn_mode: g.spawn_mode || "",
    flankToggle: 0,
  }));

  if (idx > 0 && getActiveWallId() === "reef" && (state.wallShield || 0) < 1) {
    state.wallShield = 1;
    pushPopText(5.0, (config.map.seawall_y || 9.65) - 0.55, "礁岩护盾补满", "#fbbf24", 2);
  }

  sound.setAmbienceLevel(true);
  if (waveDef.is_boss_wave) {
    if (state.currentLevelId !== 1) {
      showSurgeBanner(waveDef.title, true, 2.2);
    }
  } else {
    showSurgeBanner(waveDef.title || `第 ${idx + 1} 波海怪潮`, false, idx === 3 ? 1.25 : 1.45);
    sound.playWaveHorn();
  }
  syncHud();
}

function spawnEnemy(enemyId, spawnOpts = {}) {
  const def = getEnemyDef(enemyId);
  if (!def) return;
  const lvl = getActiveLevelDef();
  const lanes = lvl.flank_lanes
    ? [1.5, 2.7, 5.0, 7.3, 8.5]
    : (config.map.lanes_x || [2.0, 4.0, 6.0, 8.0]);
  let laneX;
  if (def.role === "boss" || spawnOpts.spawnMode === "center") {
    laneX = 5.0;
  } else if (spawnOpts.spawnMode === "flank") {
    const side = (spawnOpts.flankToggle || 0) % 2;
    laneX = side === 0 ? 1.65 + (rand() - 0.5) * 0.45 : 8.35 + (rand() - 0.5) * 0.45;
  } else {
    laneX = lanes[Math.floor(rand() * lanes.length)] + (rand() - 0.5) * 0.65;
  }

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
    poisonStacks: 0,
    poisonDps: 0,
    poisonTimer: 0,
    poisonTick: 0,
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
    castTargetX: 5.0,
    castDamageTaken: 0,
    staggerTimer: 0,
    recentHitBarTimer: 0,
    partTargetX: null,
    phaseShiftPct: def.enemy_id === "enemy_boss_astral" ? 0.8 : 0.75,
    bossStepCount: 0,
    moltenArmorTimer: 0,
    hasteTimer: 0,
    wallFrostTimer: 0,
    wallSandTimer: 0,
    voidStepDist: 0,
    voidDodgeReady: false,
  });

  if (def.role === "boss" && !state.bossWarningFired) {
    state.bossWarningFired = true;
    state.bossEntranceTimer = 1.45;
    for (const other of state.enemies) {
      if (other.role === "boss") continue;
      if (Math.abs(other.x - 5.0) < 2.25) {
        other.partTargetX = other.x < 5.0 ? Math.max(1.3, other.x - 1.9) : Math.min(8.7, other.x + 1.9);
      }
    }
    state.fxRings.push({ x: 5.0, y: 1.4, maxR: 2.8, color: "#67e8f9", life: 0.65, maxLife: 0.65 });
    sound.playBossSpawn(def.enemy_id);
  } else if (def.role === "elite" && !state.eliteWaveWarned?.[state.waveIndex]) {
    state.eliteWaveWarned = state.eliteWaveWarned || {};
    state.eliteWaveWarned[state.waveIndex] = true;
    showSurgeBanner(`精英登岸：${displayName}`, false, 1.35);
    sound.playEliteSpawn();
  }
}

function stepFixed(dt) {
  state.animClock += dt;
  const waitingPause = state.phase === "PREP" && state.waitingFirstUnit && state.placedUnits.length === 0;
  if ((state.phase === "PREP" && !waitingPause) || state.phase === "SPAWNING" || state.phase === "CLEARING") {
    state.stageElapsedSec += dt;
  }
  if (state.bossStatusTimer > 0) state.bossStatusTimer = Math.max(0, state.bossStatusTimer - dt);
  if (state.bossEntranceTimer > 0) state.bossEntranceTimer = Math.max(0, state.bossEntranceTimer - dt);
  if (state.wallFreezeSweep > 0) state.wallFreezeSweep = Math.max(0, state.wallFreezeSweep - dt);
  if (state.justLandedTimer > 0) {
    state.justLandedTimer = Math.max(0, state.justLandedTimer - dt);
    if (state.justLandedTimer <= 0 && state.justLandedDrawIdx >= 0) {
      state.justLandedDrawIdx = -1;
      renderDrawTray();
    }
  }
  if (state.justMergedTimer > 0) {
    state.justMergedTimer = Math.max(0, state.justMergedTimer - dt);
    if (state.justMergedTimer <= 0 && state.justMergedDrawIdx >= 0) {
      state.justMergedDrawIdx = -1;
      renderDrawTray();
    }
  }
  if (state.miniSpinnerHoldTimer > 0 && !state.slotSpin) {
    state.miniSpinnerHoldTimer = Math.max(0, state.miniSpinnerHoldTimer - dt);
    if (state.miniSpinnerHoldTimer <= 0 && DOM.miniSpinnerPop) {
      DOM.miniSpinnerPop.classList.add("hidden");
    }
  }
  if (state.activeToast || state.toastQueue.length > 0) renderToasts();
  if (state.frostBurstCd > 0) state.frostBurstCd = Math.max(0, state.frostBurstCd - dt);
  if (state.wallAssistCd > 0) state.wallAssistCd = Math.max(0, state.wallAssistCd - dt);
  if (state.slotSpin) advanceSlotSpin(dt);
  if (state.shakeTimer > 0) state.shakeTimer = Math.max(0, state.shakeTimer - dt);
  if (state.surgeBannerTimer > 0) {
    state.surgeBannerTimer -= dt;
    if (state.surgeBannerTimer <= 0) DOM.waveSurgeBanner.classList.add("hidden");
  }
  for (const u of state.placedUnits) {
    if ((u.mergeCelebrateTimer || 0) > 0) u.mergeCelebrateTimer = Math.max(0, u.mergeCelebrateTimer - dt);
  }
  for (let i = (state.wallLinkPulses || []).length - 1; i >= 0; i--) {
    state.wallLinkPulses[i].life -= dt;
    if (state.wallLinkPulses[i].life <= 0) state.wallLinkPulses.splice(i, 1);
  }
  for (let i = (state.fxKnockbacks || []).length - 1; i >= 0; i--) {
    const kb = state.fxKnockbacks[i];
    kb.life -= dt;
    kb.x += kb.vx * dt;
    kb.y += kb.vy * dt;
    kb.rot += kb.vRot * dt;
    if (kb.life <= 0) state.fxKnockbacks.splice(i, 1);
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
  for (let i = (state.fxBolts || []).length - 1; i >= 0; i--) {
    state.fxBolts[i].life -= dt;
    if (state.fxBolts[i].life <= 0) state.fxBolts.splice(i, 1);
  }
  for (let i = (state.fxWhirlwinds || []).length - 1; i >= 0; i--) {
    state.fxWhirlwinds[i].life -= dt;
    if (state.fxWhirlwinds[i].life <= 0) state.fxWhirlwinds.splice(i, 1);
  }
  for (let i = (state.fxGroundDecals || []).length - 1; i >= 0; i--) {
    state.fxGroundDecals[i].life -= dt;
    if (state.fxGroundDecals[i].life <= 0) state.fxGroundDecals.splice(i, 1);
  }
  for (let i = (state.reefWaves || []).length - 1; i >= 0; i--) {
    state.reefWaves[i].life -= dt;
    if (state.reefWaves[i].life <= 0) state.reefWaves.splice(i, 1);
  }
  for (let i = state.particles.length - 1; i >= 0; i--) {
    const pt = state.particles[i];
    pt.life -= dt;
    pt.x += pt.vx * dt;
    pt.y += pt.vy * dt;
    if (pt.kind === "steam") pt.size += dt * 7.5;
    pt.rot = (pt.rot || 0) + (pt.vRot || 0) * dt;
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

  const wTier = bpCtx.wallTier || 0;
  const wCfg = bpCtx.wallTierCfg || WALL_TIER_CONFIGS[0];
  const targetFrostD = wCfg.frostDepth || 3.2;
  state.frostDepthVisual = state.frostDepthVisual + (targetFrostD - (state.frostDepthVisual || targetFrostD)) * Math.min(1, dt * 6.5);

  if (getActiveWallId() === "frost") {
    if (wTier >= 2) {
      state.frostStripActive = 2.8;
    } else if (state.frostStripActive > 0) {
      state.frostStripActive = Math.max(0, state.frostStripActive - dt);
    } else {
      state.frostStripTimer -= dt;
      if (state.frostStripTimer <= 0) {
        state.frostStripTimer = wTier === 1 ? 3.5 : 3.8;
        state.frostStripActive = wTier === 1 ? 2.8 : 2.5;
      }
    }
  } else {
    state.frostStripActive = 0;
  }

  // 冰墙专属：寒霜冰锥齐射（随0~5阶从2枚升至12枚；支持初次双祭司连墙联动立即演出）
  const beachTargets = state.enemies.filter((e) => e.y >= 2.8);
  const canFireShowcase = Boolean(state.pendingWallShowcase && getActiveWallId() === "frost");
  if (getActiveWallId() === "frost" && ((beachTargets.length > 0 && (state.phase === "SPAWNING" || state.phase === "CLEARING")) || canFireShowcase)) {
    const wLv = getWallCommonLv();
    const wallY = config.map.seawall_y || 9.65;
    state.wallVolleyTimer -= dt;
    if (state.wallVolleyTimer <= 0) {
      state.pendingWallShowcase = false;
      const sorted = [...beachTargets].sort((a, b) => b.y - a.y);
      state.wallVolleyTimer = wCfg.iceCd;
      const cnt = wCfg.iceCount;
      const spikeDmg = 24 + wLv * 10 + wTier * 14;
      if (wTier >= 2) {
        state.fxRings.push({ x: 5.0, y: wallY - 1.2, maxR: 2.6 + wTier * 0.35, color: "#67e8f9", life: 0.42, maxLife: 0.42, kind: "frost" });
      }
      sound.playWallIceVolley();
      for (let k = 0; k < cnt; k++) {
        const tgt = sorted.length > 0 ? sorted[k % sorted.length] : null;
        const sx = 1.3 + ((k + 0.5) / cnt) * 7.4;
        const tx = tgt ? tgt.x : 1.5 + ((k + 0.5) / cnt) * 7.0;
        const ty = tgt ? tgt.y : wallY - wCfg.frostDepth * 0.68;
        state.fxFlashes.push({ x: sx, y: wallY - 0.12, color: "#67e8f9", life: 0.24, maxLife: 0.24, r: 0.42 + wTier * 0.04 });
        state.projectiles.push({
          towerUid: 0,
          towerId: "wall_ice",
          wallTier: wTier,
          x: sx,
          y: wallY - 0.15,
          startX: sx,
          startY: wallY - 0.15,
          arcHeight: 0.58 + wTier * 0.08,
          totalDist: Math.max(1.2, Math.hypot(tx - sx, ty - (wallY - 0.15))),
          vx: 0,
          vy: -1,
          trail: [],
          targetUid: tgt ? tgt.uid : -1,
          lastX: tx,
          lastY: ty,
          speed: 13.5 + wTier * 0.5,
          damage: spikeDmg,
          armorPierce: true,
          splashRadius: 1.2 + wTier * 0.18,
          slowPct: wCfg.frostSlow,
          slowSec: 1.6,
          critChance: 0,
          critMult: 1.5,
          canWallFreeze: wTier >= 1,
        });
      }
    }
  }

  // 礁岩墙专属：前排护盾光环周期补盾（最高6层） + 盾反震退冲击波
  if (getActiveWallId() === "reef" && (state.phase === "SPAWNING" || state.phase === "CLEARING")) {
    const wallY = config.map.seawall_y || 9.65;
    const maxShieldCap = (state.lordBuffId === "buff_tide_bastion" ? 3 : 2) + Math.min(4, wTier);
    if (wTier >= 1 && (wCfg.shieldRegenCd || 0) > 0) {
      state.reefShieldRegenTimer -= dt;
      if (state.reefShieldRegenTimer <= 0) {
        state.reefShieldRegenTimer = wCfg.shieldRegenCd;
        if ((state.wallShield || 0) < maxShieldCap) {
          state.wallShield = Math.min(maxShieldCap, (state.wallShield || 0) + 1);
          state.fxRings.push({ x: 5.0, y: wallY - 0.1, maxR: 2.3 + wTier * 0.25, color: "#fde047", life: 0.4, maxLife: 0.4 });
          pushPopText(5.0, wallY - 0.55, "金盾光环+1盾", "#fbbf24", 2);
        }
      }
    }
    const pulseNearY = Math.max(3.4, wallY - Math.min(5.6, (wCfg.sandDepth || 3.6) * 0.85));
    if (state.wallShield > 0 && state.enemies.some((e) => e.y >= pulseNearY)) {
      state.reefPulseTimer -= dt;
      if (state.reefPulseTimer <= 0) {
        state.reefPulseTimer = wCfg.pulseCd || 4.4;
        const pulseDmg = 52 + getWallCommonLv() * 16 + wTier * 26;
        triggerReefShockwave(5.0, 4.4, Math.max(3.2, pulseNearY - 0.6), 0.42 + wTier * 0.1, pulseDmg, wTier >= 2, bpCtx);
        pushPopText(5.0, wallY - 0.5, wTier >= 3 ? "重砾盾反震!" : "盾反震退!", "#fbbf24", 2);
      }
    } else {
      state.reefPulseTimer = Math.min(wCfg.pulseCd || 4.4, state.reefPulseTimer || 4.4);
    }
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

  for (let i = (state.poisonZones || []).length - 1; i >= 0; i--) {
    const pz = state.poisonZones[i];
    pz.life -= dt;
    pz.tick -= dt;
    if (pz.tick <= 0) {
      pz.tick = 0.4;
      spawnBurstParticles(pz.x, pz.y, "#4ade80", 3, "spark");
      for (let j = state.enemies.length - 1; j >= 0; j--) {
        const e = state.enemies[j];
        if (Math.hypot(e.x - pz.x, e.y - pz.y) <= pz.radius) {
          e.armorDebuff = Math.min(16, Math.max(e.armorDebuff || 0, 6));
          e.poisonStacks = Math.min(pz.maxStacks || 4, Math.max(e.poisonStacks || 0, 2) + 1);
          e.poisonDps = Math.max(e.poisonDps || 0, pz.dpsTick * 1.15);
          e.poisonTimer = Math.max(e.poisonTimer || 0, 3.2);
          applyDamageToEnemy(e, pz.dpsTick, true, 0, 0, pz.sourceUnit, false, { x: e.x, y: e.y }, bpCtx, true);
        }
      }
    }
    if (pz.life <= 0) state.poisonZones.splice(i, 1);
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
            spawnEnemy(grp.enemy_id, { spawnMode: grp.spawn_mode || "", flankToggle: grp.flankToggle || 0 });
            grp.flankToggle = (grp.flankToggle || 0) + 1;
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
      if ((e.recentHitBarTimer || 0) > 0) e.recentHitBarTimer = Math.max(0, e.recentHitBarTimer - dt);
      if ((e.staggerTimer || 0) > 0) e.staggerTimer = Math.max(0, e.staggerTimer - dt);
      if (e.partTargetX !== null && e.partTargetX !== undefined) {
        const diffX = e.partTargetX - e.x;
        if (Math.abs(diffX) <= 0.08) {
          e.x = e.partTargetX;
          e.partTargetX = null;
        } else {
          e.x += Math.sign(diffX) * Math.min(Math.abs(diffX), dt * 3.8);
        }
      }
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
            if (e.role === "boss") {
              sound.stopBossChargeScrape();
            }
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
                  const healCut = ally.poisonTimer > 0 ? 0.55 : 1.0;
                  ally.hp = Math.min(ally.maxHp, ally.hp + Math.round(ally.maxHp * 0.12 * healCut));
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
            } else if (e.enemy_id === "enemy_frost_crab") {
              e.skillTimer = 8.0;
              e.whiteShield = Math.max(e.whiteShield || 0, 240);
              const frontUnits = [...state.placedUnits].sort((a, b) => a.anchorR - b.anchorR).slice(0, 2);
              for (const fu of frontUnits) fu.ultFreezeTimer = Math.max(fu.ultFreezeTimer || 0, 1.4);
              state.fxRings.push({ x: e.x, y: e.y, maxR: 2.4, color: "#38bdf8", life: 0.48, maxLife: 0.48, kind: "frost" });
              pushPopText(e.x, e.y - 0.55, "极寒封阵!", "#0ea5e9");
            } else if (e.enemy_id === "enemy_clockwork_turtle") {
              e.skillTimer = 8.5;
              e.moltenArmorTimer = Math.max(e.moltenArmorTimer || 0, 2.5);
              const nearby = state.enemies.filter((ally) => Math.hypot(ally.x - e.x, ally.y - e.y) <= 2.6).slice(0, 5);
              for (const ally of nearby) ally.whiteShield = Math.max(ally.whiteShield || 0, 160);
              state.fxRings.push({ x: e.x, y: e.y, maxR: 2.5, color: "#f59e0b", life: 0.5, maxLife: 0.5 });
              pushPopText(e.x, e.y - 0.55, "齿轮铁幕!", "#d97706");
            } else if (e.enemy_id === "enemy_void_eel") {
              e.skillTimer = 7.5;
              for (const ally of state.enemies) {
                if (Math.hypot(ally.x - e.x, ally.y - e.y) <= 2.8) ally.hasteTimer = Math.max(ally.hasteTimer || 0, 2.2);
              }
              const colUnits = state.placedUnits.filter((u) => Math.abs(getUnitCenterGrid(u).x - e.x) <= 1.35).slice(0, 2);
              for (const cu of colUnits) cu.ultFreezeTimer = Math.max(cu.ultFreezeTimer || 0, 1.6);
              state.fxRings.push({ x: e.x, y: e.y, maxR: 2.3, color: "#c084fc", life: 0.48, maxLife: 0.48 });
              pushPopText(e.x, e.y - 0.55, "虚空蚀能!", "#a855f7");
            } else if (e.enemy_id === "enemy_boss") {
              e.skillTimer = 8.8;
              e.moltenArmorTimer = 1.4;
              e.slowPct = 0;
              for (const ox of [-1.25, 1.25]) {
                spawnEnemy("enemy_slime");
                const spawned = state.enemies[state.enemies.length - 1];
                if (spawned) {
                  spawned.x = Math.max(1.4, Math.min(8.6, e.x + ox));
                  spawned.y = Math.max(1.0, e.y - 0.35);
                }
              }
              const slamX = e.castTargetX ?? e.x;
              state.fxRings.push({ x: slamX, y: Math.min(wallY - 0.4, e.y + 0.5), maxR: 2.3, color: "#ef4444", life: 0.45, maxLife: 0.45 });
              pushPopText(e.x, e.y - 0.55, "巨螯砸地!", "#ef4444", 3);
            } else if (e.enemy_id === "enemy_boss_tidal") {
              e.skillTimer = 7.2;
              const healsUsed = e.healCount || 0;
              if (healsUsed < 4 && e.hp < e.maxHp) {
                const healCut = e.poisonTimer > 0 ? 0.55 : 1.0;
                const healAmt = Math.max(120, Math.round(e.maxHp * 0.032 * Math.pow(0.7, healsUsed) * healCut));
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
            } else if (e.enemy_id === "enemy_boss_frost") {
              e.skillTimer = 6.8;
              e.whiteShield = Math.max(e.whiteShield || 0, 2200);
              const frontUnits = [...state.placedUnits].sort((a, b) => a.anchorR - b.anchorR).slice(0, 2);
              for (const fu of frontUnits) fu.ultFreezeTimer = Math.max(fu.ultFreezeTimer || 0, 1.6);
              spawnEnemy("enemy_frost_crab");
              const sp = state.enemies[state.enemies.length - 1];
              if (sp) sp.y = Math.max(1.0, e.y - 0.4);
              state.fxRings.push({ x: e.x, y: e.y, maxR: 3.2, color: "#22d3ee", life: 0.55, maxLife: 0.55, kind: "frost" });
              pushPopText(e.x, e.y - 0.55, "冰山葬阵!", "#06b6d4", 3);
            } else if (e.enemy_id === "enemy_boss_clockwork") {
              e.skillTimer = 6.5;
              for (const ally of state.enemies) ally.whiteShield = Math.max(ally.whiteShield || 0, 350);
              const backUnits = [...state.placedUnits].sort((a, b) => b.anchorR - a.anchorR).slice(0, 2);
              for (const bu of backUnits) {
                bu.paralyzeTimer = Math.max(bu.paralyzeTimer || 0, 1.4);
                const cPt = getUnitCenterGrid(bu);
                state.fxRings.push({ x: cPt.x, y: cPt.y, maxR: 1.5, color: "#f59e0b", life: 0.45, maxLife: 0.45 });
              }
              state.fxRings.push({ x: e.x, y: e.y, maxR: 3.2, color: "#f59e0b", life: 0.55, maxLife: 0.55 });
              pushPopText(e.x, e.y - 0.55, "超载磁暴齿轮!", "#d97706", 3);
            } else if (e.enemy_id === "enemy_boss_astral") {
              e.skillTimer = 6.0;
              e.bossStepCount = (e.bossStepCount || 0) + 1;
              if (e.bossStepCount % 2 === 1) {
                const healCut = e.poisonTimer > 0 ? 0.55 : 1.0;
                const healAmt = Math.max(200, Math.round(e.maxHp * 0.036 * healCut));
                e.hp = Math.min(e.maxHp, e.hp + healAmt);
                for (const ally of state.enemies) ally.hasteTimer = Math.max(ally.hasteTimer || 0, 2.2);
                state.fxRings.push({ x: e.x, y: e.y, maxR: 3.4, color: "#e879f9", life: 0.55, maxLife: 0.55 });
                pushPopText(e.x, e.y - 0.55, `星蚀逆流 +${healAmt}`, "#c084fc", 3);
              } else {
                const highUnits = [...state.placedUnits].sort((a, b) => (b.level || 1) - (a.level || 1)).slice(0, 2);
                for (const hu of highUnits) hu.ultFreezeTimer = Math.max(hu.ultFreezeTimer || 0, 2.2);
                spawnEnemy("enemy_void_eel");
                const sp = state.enemies[state.enemies.length - 1];
                if (sp) sp.y = Math.max(1.0, e.y - 0.4);
                state.fxRings.push({ x: e.x, y: e.y, maxR: 3.4, color: "#fde047", life: 0.55, maxLife: 0.55 });
                pushPopText(e.x, e.y - 0.55, "星渊陨爆!", "#a855f7", 3);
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
              enemy_frost_crab: "寒阵蓄力",
              enemy_clockwork_turtle: "铁幕蓄力",
              enemy_void_eel: "蚀能吟唱",
              enemy_boss: "巨螯蓄力",
              enemy_boss_tidal: "号角蓄力",
              enemy_boss_volcano: "熔岩蓄力",
              enemy_boss_abyss: "魔音吟唱",
              enemy_boss_leviathan: "海皇威压",
              enemy_boss_frost: "冰山葬阵",
              enemy_boss_clockwork: "磁暴蓄力",
              enemy_boss_astral: "星渊咏叹",
            };
            e.castMax = e.role === "boss" ? 1.85 : 1.15;
            e.castTimer = e.castMax;
            e.castDamageTaken = 0;
            e.castTargetX = Math.max(2.0, Math.min(8.0, e.x));
            e.castSkillName = labelMap[e.enemy_id] || "大招蓄力";
            pushPopText(e.x, e.y - 0.6, `${e.castSkillName}!`, "#fde047", 3);
            if (e.role === "boss") {
              sound.startBossChargeScrape(e.enemy_id);
            }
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

      if (e.poisonTimer > 0) {
        e.poisonTimer -= dt;
        e.poisonTick -= dt;
        if (e.poisonTick <= 0) {
          e.poisonTick = 0.5;
          spawnBurstParticles(e.x, e.y - 0.1, "#4ade80", 2, "spark");
          const chilledMult = (e.slowTimer > 0 || e.freezeTimer > 0 || e.wallFrostTimer > 0) && bpCtx.iceToxPair ? 1.65 : 1.0;
          const stk = Math.max(1, e.poisonStacks || 1);
          const pDmg = Math.max(3, Math.round((e.poisonDps || 18) * (0.55 + stk * 0.35) * chilledMult));
          applyDamageToEnemy(e, pDmg, true, 0, 0, null, false, { x: e.x, y: e.y }, bpCtx, true);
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
        const stagFactor = (e.staggerTimer || 0) > 2.0 ? 0 : (e.staggerTimer || 0) > 0 ? 0.45 : 1.0;
        const hasteFactor = (e.hasteTimer > 0 ? 1.3 : 1.0) * rageFactor * stagFactor * (e.castTimer > 0 ? 0.22 : 1.0);
        const stepDelta = e.speed * slowFactor * hasteFactor * dt;
        e.y += stepDelta;
        if (e.enemy_id === "enemy_void_eel") {
          e.voidStepDist = (e.voidStepDist || 0) + stepDelta;
          if (e.voidStepDist >= 2.5) {
            e.voidStepDist -= 2.5;
            e.voidDodgeReady = true;
          }
        }
      }

      if (e.wallFrostTimer > 0) e.wallFrostTimer = Math.max(0, e.wallFrostTimer - dt);
      if (e.wallSandTimer > 0) e.wallSandTimer = Math.max(0, e.wallSandTimer - dt);
      if (getActiveWallId() === "frost" && state.frostStripActive > 0 && !(e.ccImmuneTimer > 0)) {
        const stripDepth = wCfg.frostDepth;
        if (e.y >= wallY - stripDepth && e.y <= wallY + 0.1) {
          e.slowPct = Math.max(e.slowPct || 0, wCfg.frostSlow);
          e.slowTimer = Math.max(e.slowTimer || 0, 0.85);
          if (wTier >= 1) e.wallFrostTimer = 0.45;
        }
      } else if (getActiveWallId() === "reef") {
        const sandDepth = wCfg.sandDepth || 3.2;
        if (e.y >= wallY - sandDepth && e.y <= wallY + 0.1) {
          e.wallSandTimer = 0.45;
          if (!(e.ccImmuneTimer > 0) && (wCfg.sandSlow || 0) > 0) {
            e.slowPct = Math.max(e.slowPct || 0, wCfg.sandSlow);
            e.slowTimer = Math.max(e.slowTimer || 0, 0.5);
          }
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
            sound.playWallShieldBlock();
          }
          if (getActiveWallId() === "reef") {
            const shockDmg = 100 + wTier * 48 + bpCtx.wallLinkCount * 40 + getWallCommonLv() * 20;
            triggerReefShockwave(e.x, 2.8 + wTier * 0.25, wallY - 2.6 - wTier * 0.2, 0.85 + wTier * 0.12, shockDmg, true, bpCtx);
            pushPopText(e.x, wallY - 0.8, "礁岩盾反!", "#fbbf24", 3);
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
        const leakedSnapshot = {
          enemy_id: e.enemy_id,
          name: e.name,
          role: e.role,
          hp: e.hp,
          maxHp: e.maxHp,
          healCount: e.healCount || 0,
        };
        state.fxRings.push({ x: e.x, y: wallY, maxR: 1.2, color: "#ef4444", life: 0.35, maxLife: 0.35 });
        state.enemies.splice(i, 1);
        sound.playAlert();
        if (getTuningVal("screen_shake_enabled", true)) {
          state.shakeTimer = Math.max(state.shakeTimer, 0.16);
        }
        if (state.lives <= 0) {
          state.lastLethalEnemy = leakedSnapshot;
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
          u.tower_id === "tower_cannon" ? "#fb923c" : u.tower_id === "tower_frost" ? "#67e8f9" : u.tower_id === "tower_lightning" ? "#a5b4fc" : u.tower_id === "tower_blade" ? "#2dd4bf" : u.tower_id === "tower_poison" ? "#4ade80" : u.tower_id === "tower_shield" ? "#38bdf8" : "#86efac";
        state.fxFlashes.push({ x: center.x, y: center.y - 0.35, color: flashColor, life: 0.16, maxLife: 0.16, r: u.tower_id === "tower_cannon" ? 0.52 : 0.4 });

        if (u.tower_id === "tower_shield") {
          if (ultReady) u.ultCd = st.ultMaxCd;
          executeShieldAttack(center, u, st, targets[0], bpCtx, ultReady);
        } else if (ultReady && u.tower_id === "tower_arrow") {
          u.ultCd = st.ultMaxCd;
          pushPopText(center.x, center.y - 0.5, "飓风连射!", "#0ea5e9");
          sound.playHeroUlt("tower_arrow");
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
          pushPopText(hitCenter.x, hitCenter.y - 0.5, isAwakened ? "绝对零度!" : "极寒新星!", "#06b6d4", 2);
          spawnGroundDecal(hitCenter.x, hitCenter.y, ultR * 0.85, "frost");
          state.fxRings.push({ x: hitCenter.x, y: hitCenter.y, maxR: ultR, color: "#67e8f9", life: 0.55, maxLife: 0.55, kind: "frost" });
          state.fxRings.push({ x: hitCenter.x, y: hitCenter.y, maxR: ultR * 0.65, color: "#ffffff", life: 0.4, maxLife: 0.4, kind: "frost" });
          spawnLightningBolt(hitCenter.x, hitCenter.y - 3.0, hitCenter.x, hitCenter.y, { color: "#22d3ee", coreColor: "#ffffff", width: 5.5, segments: 4, jitter: 0.12, life: 0.28 });
          spawnBurstParticles(hitCenter.x, hitCenter.y, "#a5f3fc", 20, "shard");
          spawnBurstParticles(hitCenter.x, hitCenter.y, "#ffffff", 8, "spark");
          let anyNewlyFrozen = false;
          for (let j = state.enemies.length - 1; j >= 0; j--) {
            const e = state.enemies[j];
            if (Math.hypot(e.x - hitCenter.x, e.y - hitCenter.y) <= ultR) {
              if ((e.castTimer || 0) > 0) interruptEnemyCast(e, "冰封打断!");
              if ((e.ccImmuneTimer || 0) <= 0 && e.moltenArmorTimer <= 0) {
                let frDur = isAwakened ? 1.8 : 1.5;
                if (e.enemy_id === "enemy_lava") frDur *= 0.5;
                else if (e.enemy_id === "enemy_boss_leviathan") frDur = 0.5;
                else if (e.role === "boss") frDur = 0.7;
                else if (e.role === "elite") frDur *= 0.65;
                const wasFrozen = (e.freezeTimer || 0) > 0;
                e.freezeTimer = Math.max(e.freezeTimer, frDur);
                e.frostStacks = 3;
                if (!wasFrozen && e.freezeTimer > 0) anyNewlyFrozen = true;
              }
              applyDamageToEnemy(e, st.damage * 1.45, true, 0.42, 2.6, u, false, { x: e.x, y: e.y }, bpCtx);
            }
          }
          if (anyNewlyFrozen) {
            sound.playFreezeCrack();
          } else {
            sound.playUltimate();
          }
        } else if (ultReady && u.tower_id === "tower_lightning") {
          u.ultCd = st.ultMaxCd;
          const hitCenter = targets[0];
          pushPopText(center.x, center.y - 0.5, "万雷潮汐!", "#818cf8", 2);
          sound.playHeroUlt("tower_lightning");
          const chainList = state.enemies
            .filter((e) => Math.hypot(e.x - hitCenter.x, e.y - hitCenter.y) <= st.splashRadius * 1.65)
            .sort((a, b) => Math.hypot(a.x - hitCenter.x, a.y - hitCenter.y) - Math.hypot(b.x - hitCenter.x, b.y - hitCenter.y));
          const maxChains = (bpCtx.shockPair ? 7 : 5) + (u.level >= 4 ? 2 : 0);
          state.fxRings.push({ x: hitCenter.x, y: hitCenter.y, maxR: st.splashRadius * 1.3, color: "#818cf8", life: 0.45, maxLife: 0.45 });
          let prevX = center.x;
          let prevY = center.y - 0.35;
          for (const targetE of chainList.slice(0, maxChains)) {
            let bonusMult = 1.35;
            spawnLightningBolt(prevX, prevY, targetE.x, targetE.y, { color: "#818cf8", coreColor: "#ffffff", width: 4.2, segments: 6, jitter: 0.32, branch: true, life: 0.32 });
            prevX = targetE.x;
            prevY = targetE.y;
            if ((targetE.castTimer || 0) > 0) {
              interruptEnemyCast(targetE, "雷霆打断!");
              bonusMult = 1.65;
              spawnLightningBolt(targetE.x, targetE.y - 3.2, targetE.x, targetE.y, { color: "#facc15", coreColor: "#ffffff", width: 5.5, segments: 5, jitter: 0.2, branch: true, life: 0.38 });
            }
            if ((targetE.ccImmuneTimer || 0) <= 0) {
              const stunDur = targetE.role === "boss" ? 0.5 : 0.9;
              targetE.stunTimer = Math.max(targetE.stunTimer, stunDur);
            }
            spawnBurstParticles(targetE.x, targetE.y, "#a5b4fc", 7, "spark");
            state.fxSlashes.push({ x: targetE.x, y: targetE.y, color: "#fde047", angle: rand() * Math.PI, life: 0.24, maxLife: 0.24 });
            applyDamageToEnemy(targetE, st.damage * bonusMult, true, 0, 0, u, false, { x: targetE.x, y: targetE.y }, bpCtx);
          }
        } else if (ultReady && u.tower_id === "tower_blade") {
          u.ultCd = st.ultMaxCd;
          const hitCenter = targets[0];
          pushPopText(hitCenter.x, hitCenter.y - 0.5, "珊瑚旋风斩!", "#2dd4bf", 2);
          sound.playHeroUlt("tower_blade");
          const spinR = st.splashRadius * 1.65;
          state.fxWhirlwinds = state.fxWhirlwinds || [];
          state.fxWhirlwinds.push({
            x: hitCenter.x,
            y: hitCenter.y,
            radius: spinR,
            color: bpCtx.blazePair ? "#fb923c" : "#2dd4bf",
            secondaryColor: bpCtx.blazePair ? "#fef08a" : "#cffafe",
            life: 0.56,
            maxLife: 0.56,
          });
          state.fxRings.push({ x: hitCenter.x, y: hitCenter.y, maxR: spinR, color: bpCtx.blazePair ? "#fb923c" : "#2dd4bf", life: 0.42, maxLife: 0.42 });
          spawnBurstParticles(hitCenter.x, hitCenter.y, bpCtx.blazePair ? "#fb923c" : "#5eead4", 16, "wind");
          for (let j = state.enemies.length - 1; j >= 0; j--) {
            const e = state.enemies[j];
            if (Math.hypot(e.x - hitCenter.x, e.y - hitCenter.y) <= spinR) {
              e.armorDebuff = Math.min(14, (e.armorDebuff || 0) + 6);
              state.fxSlashes.push({ x: e.x, y: e.y, color: bpCtx.blazePair ? "#fb923c" : "#5eead4", angle: rand() * Math.PI, life: 0.28, maxLife: 0.28 });
              applyDamageToEnemy(e, st.damage * 1.4, true, 0, 0, u, false, { x: e.x, y: e.y }, bpCtx);
            }
          }
        } else if (ultReady && u.tower_id === "tower_poison") {
          u.ultCd = st.ultMaxCd;
          const tgt = targets[0];
          pushPopText(center.x, center.y - 0.5, "剧毒酸潮!", "#22c55e", 2);
          sound.playShoot("tower_poison");
          state.projectiles.push({
            towerUid: u.uid,
            towerId: "tower_poison",
            isUltPoison: true,
            x: center.x,
            y: center.y - 0.3,
            startX: center.x,
            startY: center.y - 0.3,
            arcHeight: 1.5,
            totalDist: Math.max(1.2, Math.hypot(tgt.x - center.x, tgt.y - (center.y - 0.3))),
            vx: 0,
            vy: -1,
            trail: [],
            targetUid: tgt.uid,
            lastX: tgt.x,
            lastY: tgt.y,
            speed: 10.2,
            damage: Math.round(st.damage * 1.45),
            armorPierce: true,
            splashRadius: st.splashRadius,
            slowPct: 0,
            slowSec: 0,
            critChance: st.critChance,
            critMult: st.critMult,
          });
        } else {
          const isCannonUlt = ultReady && u.tower_id === "tower_cannon";
          if (isCannonUlt) {
            u.ultCd = st.ultMaxCd;
            pushPopText(center.x, center.y - 0.5, "爆裂熔岩弹!", "#f97316", 2);
          }
          for (let m = 0; m < st.multishot; m++) {
            const tgt = targets[m % targets.length];
            const spreadX = (m - (st.multishot - 1) / 2) * 0.12;
            const sx = center.x + spreadX;
            const sy = center.y - 0.3;
            const arcH = u.tower_id === "tower_cannon" ? (isCannonUlt ? 1.65 : 0.78) : u.tower_id === "tower_poison" ? 0.5 : u.tower_id === "tower_frost" ? 0.35 : 0;
            state.projectiles.push({
              towerUid: u.uid,
              towerId: u.tower_id,
              isUltMagma: isCannonUlt,
              isBasicFrost: u.tower_id === "tower_frost",
              isBasicLightning: u.tower_id === "tower_lightning",
              ricochet: st.ricochet,
              poisonCoated: st.poisonCoated,
              x: sx,
              y: sy,
              startX: sx,
              startY: sy,
              arcHeight: arcH,
              totalDist: Math.max(1.2, Math.hypot(tgt.x - sx, tgt.y - sy)),
              vx: 0,
              vy: -1,
              trail: [],
              targetUid: tgt.uid,
              lastX: tgt.x,
              lastY: tgt.y,
              speed: u.tower_id === "tower_cannon" ? 9.0 : 14.5,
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
      const distTraveled = p.startX !== undefined ? Math.hypot(p.x - p.startX, p.y - p.startY) : 0;
      const tot = Math.max(0.6, p.totalDist || (distTraveled + dist));
      const prog = Math.max(0, Math.min(1, distTraveled / tot));
      p.arcProg = prog;
      const lift = p.arcHeight ? 4 * p.arcHeight * prog * (1 - prog) : 0;
      p.trail.push({ x: p.x, y: p.y - lift });
      const maxTrail = (p.towerId === "tower_cannon" || p.isUltArrow || p.isUltPoison || p.towerId === "wall_ice" || p.towerId === "wall_boulder") ? 7 : 3;
      if (p.trail.length > maxTrail) p.trail.shift();

      if (p.towerId === "tower_cannon" && rand() < 0.65) {
        spawnBurstParticles(p.x, p.y - lift, rand() < 0.5 ? "#fb923c" : "#fde047", 1, "flame");
      } else if (p.towerId === "tower_frost" && rand() < 0.5) {
        spawnBurstParticles(p.x, p.y - lift, "#bae6fd", 1, "shard");
      } else if (p.towerId === "tower_poison" && rand() < 0.65) {
        spawnBurstParticles(p.x, p.y - lift, "#4ade80", 1, "spark");
      } else if (p.towerId === "wall_ice" && rand() < 0.55) {
        spawnBurstParticles(p.x, p.y - lift, "#67e8f9", 1, "shard");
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

function triggerReefShockwave(originX, halfWidth, topY, knockDist, dmg, isLinkedUlt, bpCtx) {
  const wallY = config.map.seawall_y || 9.65;
  sound.playReefShockwave();
  state.reefWaves = state.reefWaves || [];
  state.reefWaves.push({
    x: originX,
    halfW: halfWidth,
    yFrom: wallY,
    yTo: topY,
    life: 0.48,
    maxLife: 0.48,
    isLinked: isLinkedUlt,
  });
  for (let i = state.enemies.length - 1; i >= 0; i--) {
    const e = state.enemies[i];
    if (Math.abs(e.x - originX) <= halfWidth && e.y >= topY && e.y <= wallY + 0.15) {
      if (!(e.ccImmuneTimer > 0)) {
        const push = e.role === "boss" ? knockDist * 0.32 : knockDist;
        e.y = Math.max(2.6, e.y - push);
      }
      if (isLinkedUlt) {
        e.armorDebuff = Math.min(12, (e.armorDebuff || 0) + 4);
      }
      spawnBurstParticles(e.x, e.y, "#fbbf24", 4, "spark");
      applyDamageToEnemy(e, dmg, true, 0, 0, null, false, { x: e.x, y: e.y }, bpCtx);
    }
  }
}

function interruptEnemyCast(targetE, label = "破招打断!") {
  if (!targetE || (targetE.castTimer || 0) <= 0) return false;
  targetE.castTimer = 0;
  targetE.castDamageTaken = 0;
  targetE.moltenArmorTimer = 0;
  targetE.skillTimer = targetE.role === "boss" ? 10.5 : 8.5;
  targetE.staggerTimer = targetE.role === "boss" ? 3.2 : 1.8;
  targetE.stunTimer = Math.max(targetE.stunTimer || 0, targetE.role === "boss" ? 0.9 : 0.65);
  state.fxRings.push({ x: targetE.x, y: targetE.y, maxR: targetE.role === "boss" ? 2.1 : 1.4, color: "#fde047", life: 0.42, maxLife: 0.42 });
  spawnBurstParticles(targetE.x, targetE.y, "#fde047", targetE.role === "boss" ? 14 : 8, "spark");
  spawnBurstParticles(targetE.x, targetE.y, "#67e8f9", targetE.role === "boss" ? 8 : 4, "shard");
  pushPopText(targetE.x, targetE.y - 0.68, label, "#facc15", 3);
  if (targetE.role === "boss") {
    state.bossStatusText = "破招踉跄 · 反攻+45%伤";
    state.bossStatusKind = "interrupted";
    state.bossStatusTimer = 3.2;
    sound.stopBossChargeScrape();
    sound.playBossInterruptClunk(targetE.enemy_id);
  }
  return true;
}

function executeShieldAttack(center, unit, st, primaryTarget, bpCtx, isUlt = false) {
  const radius = isUlt ? st.splashRadius * 1.48 : st.splashRadius * 0.88;
  const wTier = bpCtx?.wallTier || 0;
  const maxShieldCap = (state.lordBuffId === "buff_tide_bastion" ? 3 : 2) + (bpCtx?.wallId === "reef" ? Math.min(4, wTier) : 0);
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
  sound.playShoot("tower_shield");

  const linkedReef = getActiveWallId() === "reef" && isUnitLinkedToWall(unit, "reef");
  if (isUlt) {
    pushPopText(center.x, center.y - 0.5, "海皇圣盾!", "#0284c7");
    sound.playUltimate();
    if (state.wallShield < maxShieldCap) state.wallShield = Math.min(maxShieldCap, state.wallShield + 1);
    if (linkedReef) {
      const waveDmg = 95 + wTier * 40 + getWallCommonLv() * 25;
      triggerReefShockwave(center.x, 2.2 + wTier * 0.25, Math.max(3.2, 4.2 - wTier * 0.2), 0.75 + wTier * 0.1, waveDmg, true, bpCtx);
      pushPopText(center.x, (config.map.seawall_y || 9.65) - 0.75, "礁岩冲击波!", "#f59e0b", 3);
    }
  } else if (linkedReef && (wTier >= 2 || unit.attackCount % 2 === 0)) {
    const miniDmg = 38 + wTier * 14 + getWallCommonLv() * 12;
    triggerReefShockwave(center.x, 1.55 + wTier * 0.12, 4.6, 0.42 + wTier * 0.06, miniDmg, false, bpCtx);
  }

  const dmgBoost = isUlt ? 1.55 : 1.0;
  for (let i = state.enemies.length - 1; i >= 0; i--) {
    const e = state.enemies[i];
    if (Math.hypot(e.x - primaryTarget.x, e.y - primaryTarget.y) <= radius) {
      e.y = Math.max(1.1, e.y - knockDist);
      if (isUlt && (e.castTimer || 0) > 0) {
        interruptEnemyCast(e, "盾击打断!");
      } else if (isUlt || e.role !== "boss") {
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
    // 怪走入浅海滩岸（y >= 2.9）进入中场交火区后再开始索敌
    if (e.y < 2.9) continue;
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

  if (
    directTarget &&
    directTarget.voidDodgeReady &&
    !p.isUltMagma &&
    !p.isUltPoison &&
    !p.isUltArrow &&
    p.towerId !== "tower_cannon" &&
    p.towerId !== "tower_lightning"
  ) {
    directTarget.voidDodgeReady = false;
    state.fxRings.push({ x: directTarget.x, y: directTarget.y, maxR: 0.9, color: "#c084fc", life: 0.25, maxLife: 0.25 });
    pushPopText(directTarget.x, directTarget.y - 0.35, "星移闪避!", "#c084fc");
    return;
  }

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

  if (p.towerId === "tower_poison") {
    const isUlt = Boolean(p.isUltPoison);
    const maxStacks = sourceUnit && sourceUnit.level >= 4 ? 5 : 3;
    if (isUlt) {
      sound.playPoisonUltBreak();
      state.poisonZones = state.poisonZones || [];
      state.poisonZones.push({
        x: hx,
        y: hy,
        radius: p.splashRadius || 2.3,
        life: 3.6,
        maxLife: 3.6,
        tick: 0.1,
        dpsTick: Math.max(12, Math.round(p.damage * 0.38)),
        maxStacks,
        sourceUnit,
      });
      spawnGroundDecal(hx, hy, (p.splashRadius || 2.3) * 0.9, "acid");
      state.fxRings.push({ x: hx, y: hy, maxR: p.splashRadius || 2.3, color: "#22c55e", life: 0.45, maxLife: 0.45 });
      spawnBurstParticles(hx, hy, "#4ade80", 18, "spark");
      for (let j = state.enemies.length - 1; j >= 0; j--) {
        const e = state.enemies[j];
        if (Math.hypot(e.x - hx, e.y - hy) <= (p.splashRadius || 2.3)) {
          e.armorDebuff = Math.min(16, (e.armorDebuff || 0) + 6);
          e.poisonStacks = Math.min(maxStacks, (e.poisonStacks || 0) + 2);
          e.poisonDps = Math.max(e.poisonDps || 0, Math.round(p.damage * 0.42));
          e.poisonTimer = Math.max(e.poisonTimer || 0, 3.6);
          applyDamageToEnemy(e, p.damage * critMult, true, 0, 0, sourceUnit, isCrit, { x: e.x, y: e.y }, bpCtx, true);
        }
      }
    } else if (directTarget && state.enemies.includes(directTarget)) {
      spawnBurstParticles(hx, hy, "#4ade80", 6, "spark");
      state.fxRings.push({ x: hx, y: hy, maxR: 0.72, color: "#22c55e", life: 0.24, maxLife: 0.24 });
      directTarget.poisonStacks = Math.min(maxStacks, (directTarget.poisonStacks || 0) + 1);
      directTarget.poisonDps = Math.max(directTarget.poisonDps || 0, Math.round(p.damage * 0.65));
      directTarget.poisonTimer = 3.2;
      applyDamageToEnemy(directTarget, p.damage * critMult, true, 0, 0, sourceUnit, isCrit, { x: directTarget.x, y: directTarget.y }, bpCtx, false);
    }
    return;
  }

  if (p.towerId === "tower_cannon") {
    sound.playCannonHit();
    spawnGroundDecal(hx, hy, p.splashRadius * (p.isUltMagma ? 0.92 : 0.72), "blast");
    spawnBurstParticles(hx, hy, "#fb923c", p.isUltMagma ? 14 : 9, "flame");
    spawnBurstParticles(hx, hy, "#fef08a", p.isUltMagma ? 8 : 4, "spark");
    spawnBurstParticles(hx, hy, "rgba(75, 52, 42, 0.72)", p.isUltMagma ? 6 : 3, "smoke");
    state.fxRings.push({ x: hx, y: hy, maxR: p.splashRadius, color: "#ef4444", life: 0.4, maxLife: 0.4, kind: "blast" });
    if (p.isUltMagma) {
      state.fxRings.push({ x: hx, y: hy, maxR: p.splashRadius * 1.25, color: "#f97316", life: 0.5, maxLife: 0.5, kind: "blast" });
    }
    if (getTuningVal("screen_shake_enabled", true)) {
      state.shakeTimer = Math.max(state.shakeTimer, 0.08);
    }
    const blastTargets = state.enemies.filter((e) => Math.hypot(e.x - hx, e.y - hy) <= p.splashRadius);
    let anyChilledMelt = false;
    let clearedCount = 0;
    for (const e of blastTargets) {
      e.hitFlash = 0.22;
      const dxOut = e.x - hx;
      const dyOut = e.y - hy;
      const dLen = Math.max(0.15, Math.hypot(dxOut, dyOut));
      if (e.role !== "boss") {
        e.x = Math.max(1.1, Math.min(8.9, e.x + (dxOut / dLen) * 0.14));
        e.y = Math.max(1.1, e.y - 0.12);
      }
      if (p.isUltMagma && (e.castTimer || 0) > 0) interruptEnemyCast(e, "爆轰打断!");
      let hitDmg = p.damage * critMult;
      if (e.freezeTimer > 0 || e.frostStacks > 0 || e.slowTimer > 0) {
        anyChilledMelt = true;
        hitDmg *= buffNums.meltMult || 1.45;
        e.frostStacks = 0;
        spawnBurstParticles(e.x, e.y, "#a5f3fc", 4, "shard");
      }
      e.armorDebuff = Math.max(e.armorDebuff, 3);
      e.burnTimer = Math.max(e.burnTimer, 3.0);
      e.burnDps = Math.max(e.burnDps, Math.round(p.damage * 0.36));
      applyDamageToEnemy(e, hitDmg, p.armorPierce, p.slowPct, p.slowSec, sourceUnit, isCrit, { x: e.x, y: e.y }, bpCtx, false, false, true);
      if (e.hp <= 0) clearedCount += 1;
    }
    // 冰火联动专属视觉闭环：冻住 -> 炮弹落地 -> 白金蒸汽滚滚升腾散开（不刷文字）
    if (anyChilledMelt) {
      sound.playMeltSteam(0.065);
      state.fxRings.push({ x: hx, y: hy, maxR: p.splashRadius * 1.12, color: "#e0f2fe", life: 0.45, maxLife: 0.45 });
      for (let sm = 0; sm < 8; sm++) {
        if (state.particles.length >= 160) state.particles.shift();
        const ang = (sm / 8) * Math.PI * 2 + (rand() - 0.5) * 0.4;
        state.particles.push({
          x: hx + Math.cos(ang) * 0.25,
          y: hy + Math.sin(ang) * 0.18,
          vx: Math.cos(ang) * (0.45 + rand() * 0.6),
          vy: -0.95 - rand() * 0.75,
          rot: 0,
          vRot: 0,
          color: sm % 2 === 0 ? "rgba(248, 250, 252, 0.85)" : "rgba(186, 230, 253, 0.78)",
          kind: "steam",
          size: 5.5 + rand() * 3.5,
          life: 0.58 + rand() * 0.22,
          maxLife: 0.8,
        });
      }
    }
    if (clearedCount >= 2) {
      state.fxRings.push({ x: hx, y: hy, maxR: p.splashRadius * 1.15, color: "#fde047", life: 0.34, maxLife: 0.34 });
    }
  } else if (p.towerId === "wall_ice") {
    spawnBurstParticles(hx, hy, "#67e8f9", 7, "shard");
    state.fxRings.push({ x: hx, y: hy, maxR: p.splashRadius || 1.3, color: "#22d3ee", life: 0.3, maxLife: 0.3, kind: "frost" });
    let anyWallFrozen = false;
    for (let i = state.enemies.length - 1; i >= 0; i--) {
      const e = state.enemies[i];
      if (Math.hypot(e.x - hx, e.y - hy) <= (p.splashRadius || 1.3)) {
        if (p.canWallFreeze && e.wallFrostTimer > 0 && (e.ccImmuneTimer || 0) <= 0 && e.role !== "boss") {
          const wasFrozen = (e.freezeTimer || 0) > 0;
          e.freezeTimer = Math.max(e.freezeTimer || 0, 0.55);
          if (!wasFrozen && e.freezeTimer > 0) anyWallFrozen = true;
        }
        applyDamageToEnemy(e, p.damage, true, p.slowPct, p.slowSec, null, false, { x: e.x, y: e.y }, bpCtx);
      }
    }
    if (anyWallFrozen) sound.playFreezeCrack();
  } else if (p.towerId === "wall_boulder") {
    spawnBurstParticles(hx, hy, "#fbbf24", 10, "spark");
    state.fxRings.push({ x: hx, y: hy, maxR: p.splashRadius || 1.65, color: "#f59e0b", life: 0.34, maxLife: 0.34 });
    for (let i = state.enemies.length - 1; i >= 0; i--) {
      const e = state.enemies[i];
      if (Math.hypot(e.x - hx, e.y - hy) <= (p.splashRadius || 1.65)) {
        if (!(e.ccImmuneTimer > 0)) {
          const push = e.role === "boss" ? (p.knockDist || 0.45) * 0.3 : (p.knockDist || 0.5);
          e.y = Math.max(2.6, e.y - push);
        }
        e.armorDebuff = Math.min(12, (e.armorDebuff || 0) + 3);
        applyDamageToEnemy(e, p.damage, true, 0, 0, null, false, { x: e.x, y: e.y }, bpCtx);
      }
    }
  } else if (p.towerId === "tower_frost" && directTarget && state.enemies.includes(directTarget)) {
    spawnBurstParticles(hx, hy, "#67e8f9", 3, "shard");
    state.fxRings.push({ x: hx, y: hy, maxR: 0.45, color: "#5ce1e6", life: 0.16, maxLife: 0.16, kind: "frost" });
    applyDamageToEnemy(directTarget, p.damage * critMult, p.armorPierce, p.slowPct, p.slowSec, sourceUnit, isCrit, { x: directTarget.x, y: directTarget.y }, bpCtx);
  } else if (p.towerId === "tower_lightning") {
    spawnBurstParticles(hx, hy, "#818cf8", 3, "spark");
    state.fxRings.push({ x: hx, y: hy, maxR: p.splashRadius * 0.42, color: "#6366f1", life: 0.16, maxLife: 0.16 });
    const chainList = [];
    for (const e of state.enemies) {
      if (Math.hypot(e.x - hx, e.y - hy) <= p.splashRadius) chainList.push(e);
    }
    chainList.sort((a, b) => Math.hypot(a.x - hx, a.y - hy) - Math.hypot(b.x - hx, b.y - hy));
    const maxBounces = bpCtx.shockPair ? 3 : 2;
    let bPrevX = sourceUnit ? getUnitCenterGrid(sourceUnit).x : hx;
    let bPrevY = sourceUnit ? getUnitCenterGrid(sourceUnit).y - 0.3 : hy + 1.0;
    for (const targetE of chainList.slice(0, maxBounces)) {
      spawnLightningBolt(bPrevX, bPrevY, targetE.x, targetE.y, { color: "#818cf8", coreColor: "#f8fafc", width: 2.0, segments: 4, jitter: 0.16, life: 0.14 });
      bPrevX = targetE.x;
      bPrevY = targetE.y;
      applyDamageToEnemy(targetE, p.damage * critMult, p.armorPierce, 0, 0, sourceUnit, isCrit, { x: targetE.x, y: targetE.y }, bpCtx);
    }
  } else if (p.towerId === "tower_blade" && directTarget && state.enemies.includes(directTarget)) {
    spawnBurstParticles(hx, hy, "#2dd4bf", 3, "wind");
    state.fxSlashes.push({ x: hx, y: hy, color: "#5eead4", angle: Math.atan2(p.vy, p.vx) + 0.4, life: 0.14, maxLife: 0.14 });
    directTarget.armorDebuff = Math.min(12, (directTarget.armorDebuff || 0) + (bpCtx.blazePair ? 4 : 2));
    applyDamageToEnemy(directTarget, p.damage * critMult, true, 0, 0, sourceUnit, isCrit, { x: directTarget.x, y: directTarget.y }, bpCtx);
    for (const cleaveE of state.enemies) {
      if (cleaveE !== directTarget && Math.hypot(cleaveE.x - hx, cleaveE.y - hy) <= p.splashRadius) {
        applyDamageToEnemy(cleaveE, Math.round(p.damage * 0.65 * critMult), true, 0, 0, sourceUnit, false, { x: cleaveE.x, y: cleaveE.y }, bpCtx);
        break;
      }
    }
  } else if (directTarget && state.enemies.includes(directTarget)) {
    spawnBurstParticles(hx, hy, p.isUltArrow ? "#38bdf8" : "#86efac", p.isUltArrow ? 6 : 2, "wind");
    state.fxSlashes.push({ x: hx, y: hy, color: p.isUltArrow ? "#38bdf8" : "#fef08a", angle: Math.atan2(p.vy, p.vx), life: p.isUltArrow ? 0.18 : 0.11, maxLife: p.isUltArrow ? 0.18 : 0.11 });
    if (p.isUltArrow) directTarget.y = Math.max(1.1, directTarget.y - 0.45);
    if (directTarget.windTowerUid === p.towerUid) {
      directTarget.windMarks = Math.min(4, (directTarget.windMarks || 0) + 1);
    } else {
      directTarget.windTowerUid = p.towerUid;
      directTarget.windMarks = 1;
    }
    let arrowDmg = p.damage * critMult * (1 + directTarget.windMarks * 0.06);
    if (bpCtx.shieldArrowCombo && directTarget.stunTimer > 0) arrowDmg *= 1.15;
    if (p.poisonCoated) {
      directTarget.poisonStacks = Math.min(4, (directTarget.poisonStacks || 0) + 1);
      directTarget.poisonDps = Math.max(directTarget.poisonDps || 0, Math.round(p.damage * 0.45));
      directTarget.poisonTimer = Math.max(directTarget.poisonTimer || 0, 2.8);
    }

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

function applyDamageToEnemy(enemy, rawDmg, armorPierce, slowPct, slowSec, sourceUnit, isCrit, pos, bpCtx = null, doubleShieldBreak = false, _skipShare = false, isHeavyBlast = false) {
  const buffNums = getLordBuffNumbers();
  if (enemy.enemy_id === "enemy_siren_guard" && !armorPierce && rand() < 0.15) {
    pushStatusPopText(pos.x, pos.y - 0.25, "dodge", "闪避", "#c084fc", 1, 1.0);
    return;
  }
  const sandFactor = enemy.wallSandTimer > 0 && bpCtx && bpCtx.wallId === "reef"
    ? Math.max(0.15, 1 - (bpCtx.wallTierCfg?.sandArmorShred || 0.25))
    : 1.0;
  const baseArmor = Math.max(0, enemy.armor * sandFactor - (enemy.armorDebuff || 0));
  const armorIgnorePct = armorPierce ? (buffNums.armorIgnorePct || 55) : 0;
  const effArmor = baseArmor * (1 - armorIgnorePct / 100);

  let vulnMult = 1.0;
  if (enemy.freezeTimer > 0 || enemy.frostStacks > 0 || enemy.slowTimer > 0) {
    vulnMult += (bpCtx && bpCtx.frostPair ? 0.28 : 0.15) + (buffNums.slowVulnBonus || 0);
  }
  if (enemy.wallFrostTimer > 0 && bpCtx && bpCtx.wallId === "frost" && bpCtx.wallTier >= 1) {
    vulnMult += bpCtx.wallTierCfg?.frostVuln || 0.14;
  }
  if (enemy.wallSandTimer > 0 && bpCtx && bpCtx.wallId === "reef" && bpCtx.wallTier >= 1) {
    vulnMult += bpCtx.wallTierCfg?.sandVuln || 0.08;
  }
  if ((enemy.role === "armored" || enemy.role === "juggernaut" || enemy.role === "boss" || enemy.role === "elite") && buffNums.heavyBonusMult) {
    vulnMult *= buffNums.heavyBonusMult;
  }
  if (enemy.moltenArmorTimer > 0) {
    vulnMult *= enemy.enemy_id === "enemy_boss_abyss" || enemy.enemy_id === "enemy_boss_astral" ? 0.72 : 0.6;
  }
  if ((enemy.staggerTimer || 0) > 0) {
    vulnMult += 0.45;
  }
  if (enemy.enemy_id === "enemy_boss_clockwork" && !isCrit && !armorPierce) {
    vulnMult *= 0.8;
  }
  if (enemy.enemy_id === "enemy_runner" && enemy.shellIntact && !armorPierce) {
    enemy.shellIntact = false;
    vulnMult *= 0.7;
  }

  let actual = Math.max(1, Math.round(rawDmg * vulnMult - effArmor));
  if (!_skipShare && enemy.enemy_id !== "enemy_clockwork_turtle" && actual >= 10) {
    const guardian = state.enemies.find(
      (g) => g.enemy_id === "enemy_clockwork_turtle" && g.hp > 0 && Math.hypot(g.x - enemy.x, g.y - enemy.y) <= 1.8
    );
    if (guardian) {
      const shareAmt = Math.round(actual * 0.3);
      actual -= shareAmt;
      applyDamageToEnemy(guardian, shareAmt, true, 0, 0, sourceUnit, false, { x: guardian.x, y: guardian.y }, bpCtx, doubleShieldBreak, true);
    }
  }

  if ((enemy.whiteShield || 0) > 0) {
    const shieldPow = doubleShieldBreak ? actual * 2 : actual;
    const absorbed = Math.min(enemy.whiteShield, shieldPow);
    enemy.whiteShield -= absorbed;
    actual = Math.max(0, doubleShieldBreak ? actual - Math.ceil(absorbed * 0.5) : actual - absorbed);
  }
  enemy.hp -= actual;
  if ((enemy.enemy_id === "enemy_boss_abyss" || enemy.enemy_id === "enemy_boss_astral") && enemy.hp > 0 && enemy.hp / enemy.maxHp <= (enemy.phaseShiftPct || 0)) {
    const stepFrac = enemy.enemy_id === "enemy_boss_astral" ? 0.2 : 0.25;
    enemy.phaseShiftPct = Math.max(0, (enemy.phaseShiftPct || 0.75) - stepFrac);
    enemy.moltenArmorTimer = Math.max(enemy.moltenArmorTimer, 2.0);
    pushPopText(enemy.x, enemy.y - 0.5, enemy.enemy_id === "enemy_boss_astral" ? "虚空星幕!" : "深海幻雾!", "#c084fc");
  }
  enemy.hitFlash = 0.14;
  enemy.recentHitBarTimer = 1.85;
  enemy.ghostDelay = 0.5;
  if ((enemy.castTimer || 0) > 0) {
    enemy.castDamageTaken = (enemy.castDamageTaken || 0) + actual;
    if (enemy.castDamageTaken >= Math.max(120, enemy.maxHp * 0.045)) {
      interruptEnemyCast(enemy, "集火打断!");
    }
  }
  if (slowPct > 0) {
    const immuneBasicSlow = (enemy.enemy_id === "enemy_lava" || enemy.enemy_id === "enemy_boss_volcano" || enemy.enemy_id === "enemy_leviathan_eel" || enemy.enemy_id === "enemy_frost_crab") && slowPct <= 0.22;
    if (!immuneBasicSlow) {
      const effSlow = enemy.enemy_id === "enemy_squid" || enemy.enemy_id === "enemy_boss_frost" ? Math.min(0.3, slowPct * 0.5) : slowPct;
      enemy.slowPct = Math.max(enemy.slowPct, Math.min(0.62, effSlow));
      enemy.slowTimer = Math.max(enemy.slowTimer, slowSec);
    }
  }
  if (sourceUnit) sourceUnit.damageDealt += actual;
  if (isCrit && actual > 0) {
    const nowSec = state.animClock || 0;
    const isImportantTarget = enemy.role === "boss" || enemy.role === "elite";
    if (isImportantTarget || nowSec - (state.lastCritPopAt || -99) >= 0.32) {
      state.lastCritPopAt = nowSec;
      pushPopText(pos.x, pos.y - 0.25, `暴击 ${actual}`, "#dc2626", isImportantTarget ? 2 : 1);
    }
  }

  // 碧毒墨章巫 4星觉醒【深渊蚀骨】：暴击命中毒雾区内的敌人触发绿色毒爆溅射
  if (isCrit && enemy.poisonTimer > 0 && (state.poisonZones || []).length > 0 && !_skipShare) {
    const awPoison = state.placedUnits.find((u) => u.tower_id === "tower_poison" && u.level >= 4);
    const inPool = awPoison && state.poisonZones.some((pz) => Math.hypot(enemy.x - pz.x, enemy.y - pz.y) <= pz.radius);
    if (inPool) {
      const toxPopDmg = Math.round(rawDmg * 0.45);
      state.fxRings.push({ x: pos.x, y: pos.y, maxR: 1.45, color: "#4ade80", life: 0.28, maxLife: 0.28 });
      pushPopText(pos.x, pos.y - 0.45, "深渊毒爆!", "#22c55e", 2);
      for (let j = state.enemies.length - 1; j >= 0; j--) {
        const nb = state.enemies[j];
        if (Math.hypot(nb.x - pos.x, nb.y - pos.y) <= 1.45) {
          applyDamageToEnemy(nb, toxPopDmg, true, 0, 0, awPoison, false, { x: nb.x, y: nb.y }, bpCtx, true, true);
        }
      }
    }
  }

  // 礁岩流沙区「地刺裂甲」：1阶起，游侠/双刃/铁卫暴击流沙区内敌人引发地刺破甲与微震退
  if (
    bpCtx &&
    bpCtx.wallId === "reef" &&
    bpCtx.wallTier >= 1 &&
    isCrit &&
    enemy.wallSandTimer > 0 &&
    sourceUnit &&
    enemy.hp > 0 &&
    (state.wallAssistCd || 0) <= 0
  ) {
    const srcDef = getTowerDef(sourceUnit.tower_id);
    if (srcDef && (srcDef.faction === "arrow" || srcDef.faction === "blade" || srcDef.faction === "shield")) {
      state.wallAssistCd = bpCtx.wallTierCfg?.critAssistCd || 0.55;
      const spikeR = 1.45 + bpCtx.wallTier * 0.15;
      const spikeDmg = 34 + bpCtx.wallTier * 18 + getWallCommonLv() * 12;
      state.fxRings.push({ x: pos.x, y: pos.y, maxR: spikeR, color: "#f59e0b", life: 0.34, maxLife: 0.34 });
      spawnBurstParticles(pos.x, pos.y, "#fbbf24", 8, "spark");
      pushStatusPopText(pos.x, pos.y - 0.45, "sand", "流沙碎岩!", "#f59e0b", 2, 1.0);
      sound.playReefShockwave();
      for (let j = state.enemies.length - 1; j >= 0; j--) {
        const nb = state.enemies[j];
        if (Math.hypot(nb.x - pos.x, nb.y - pos.y) <= spikeR) {
          nb.armorDebuff = Math.min(14, (nb.armorDebuff || 0) + 3);
          if (!(nb.ccImmuneTimer > 0)) {
            nb.y = Math.max(2.6, nb.y - (nb.role === "boss" ? 0.12 : 0.32));
          }
          applyDamageToEnemy(nb, spikeDmg, true, 0, 0, sourceUnit, false, { x: nb.x, y: nb.y }, bpCtx);
        }
      }
    }
  }

  // 冰墙流派核心「碎冰爆裂」：2阶起，火/冰/电攻击霜域内敌人引爆大范围冰棱溅射
  if (
    bpCtx &&
    bpCtx.wallId === "frost" &&
    bpCtx.wallTier >= 2 &&
    enemy.wallFrostTimer > 0 &&
    sourceUnit &&
    (state.frostBurstCd || 0) <= 0
  ) {
    const srcDef = getTowerDef(sourceUnit.tower_id);
    if (srcDef && (srcDef.faction === "frost" || srcDef.faction === "fire" || srcDef.faction === "lightning")) {
      state.frostBurstCd = Math.max(0.24, 0.5 - bpCtx.wallTier * 0.05);
      const shatterR = bpCtx.wallTierCfg?.shatterR || 1.65;
      const shatterDmg = 24 + bpCtx.wallTier * 14 + getWallCommonLv() * 10;
      state.fxRings.push({ x: pos.x, y: pos.y, maxR: shatterR, color: "#38bdf8", life: 0.34, maxLife: 0.34, kind: "frost" });
      spawnBurstParticles(pos.x, pos.y, "#67e8f9", 6 + bpCtx.wallTier, "shard");
      pushStatusPopText(pos.x, pos.y - 0.45, "shatter", "碎冰!", "#0ea5e9", 2, 0.95);
      sound.playFrostShatter();
      for (let j = state.enemies.length - 1; j >= 0; j--) {
        const nb = state.enemies[j];
        if (Math.hypot(nb.x - pos.x, nb.y - pos.y) <= shatterR) {
          applyDamageToEnemy(nb, shatterDmg, true, 0.28, 1.0, sourceUnit, false, { x: nb.x, y: nb.y }, bpCtx);
        }
      }
    }
  }

  if (enemy.hp <= 0) {
    if (enemy.role === "boss") sound.stopBossChargeScrape();
    const idx = state.enemies.indexOf(enemy);
    if (idx >= 0) state.enemies.splice(idx, 1);
    if (enemy.enemy_id === "enemy_slime" && rand() < 0.25) {
      for (const ally of state.enemies) {
        if (Math.hypot(ally.x - pos.x, ally.y - pos.y) <= 1.6) {
          ally.hp = Math.min(ally.maxHp, ally.hp + Math.round(ally.maxHp * 0.05));
        }
      }
    }
    spawnBurstParticles(pos.x, pos.y, "#fff8e8", isHeavyBlast ? 9 : 4, "spark");
    spawnBurstParticles(pos.x, pos.y, "#67e8f9", isHeavyBlast ? 5 : 2, "spark");
    state.fxRings.push({ x: pos.x, y: pos.y, maxR: isHeavyBlast ? 1.1 : 0.72, color: "#fef08a", life: 0.24, maxLife: 0.24 });
    if (isHeavyBlast) {
      state.fxKnockbacks = state.fxKnockbacks || [];
      if (state.fxKnockbacks.length < 18) {
        state.fxKnockbacks.push({
          enemy_id: enemy.enemy_id,
          x: pos.x,
          y: pos.y,
          vx: (rand() - 0.5) * 3.8,
          vy: -2.2 - rand() * 1.4,
          sz: enemy.role === "elite" ? 44 : 32,
          rot: 0,
          vRot: (rand() - 0.5) * 14,
          life: 0.36,
          maxLife: 0.36,
        });
      }
    }
    state.gold += enemy.reward;
    state.killsTotal += 1;
    state.killsByEnemy[enemy.enemy_id] = (state.killsByEnemy[enemy.enemy_id] || 0) + 1;
    saveData.bestiary_kills = saveData.bestiary_kills || {};
    saveData.bestiary_kills[enemy.enemy_id] = (saveData.bestiary_kills[enemy.enemy_id] || 0) + 1;
    if (sourceUnit) sourceUnit.kills += 1;
    state.flyCoins.push({ sx: pos.x, sy: pos.y, t: 0 });
    if (enemy.role === "boss" || enemy.role === "elite") {
      pushPopText(pos.x, pos.y - 0.25, `+${enemy.reward}币`, "#f59e0b", 2);
    }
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
  const liveBoss = state.enemies.find((e) => e.role === "boss" && e.hp > 0);
  const boss = liveBoss || (state.lastLethalEnemy && state.lastLethalEnemy.role === "boss" && state.lastLethalEnemy.hp > 0 ? state.lastLethalEnemy : null);
  const wId = getActiveWallId();
  const wallDef = WALL_DEFS[wId] || WALL_DEFS.frost;
  const wallMatch = getWallHeroMatchInfo(wId);
  const bpCtx = computeBackpackContext();

  if (isVictory) {
    const gap = Math.max(1, state.maxLives - state.lives);
    let tip;
    if (!wallMatch.inSquad) {
      tip = `失血 ${gap} 点：回大厅「英雄」编入${wallMatch.shortHeroName}即可激活${wallDef.name}连携。`;
    } else if (wId === "frost") {
      tip = `失血 ${gap} 点：把寒霜祭司放到前排蓝框加宽霜带即可稳守三星。`;
    } else {
      tip = `失血 ${gap} 点：把潮汐铁卫竖放到前排橙框触发反震即可稳守三星。`;
    }
    return `<div class="advice-row"><span class="advice-tag is-tip">提示</span><span>${tip}</span></div>`;
  }

  let tip = "";
  if (boss) {
    const bossPct = Math.max(1, Math.ceil((boss.hp / Math.max(1, boss.maxHp)) * 100));
    const bossName = boss.name || getActiveLevelDef()?.boss_name || "首领";
    if (boss.enemy_id === "enemy_boss_tidal") {
      if ((boss.healCount || 0) < 4) {
        tip = `首领${bossName}余血 ${bossPct}%：读条幽灵号角会回血，留雷霆电鳗打断回血读条。`;
      } else {
        tip = `首领${bossName}余血 ${bossPct}%：回血次数已耗尽但残血狂暴加速，前排补寒霜祭司持续减速控线。`;
      }
    } else if (boss.enemy_id === "enemy_boss_volcano") {
      tip = `首领${bossName}余血 ${bossPct}%：它会清控减伤并召熔岩兵，优先堆高星破甲直伤压低首领血线。`;
    } else if (boss.enemy_id === "enemy_boss_abyss") {
      tip = `首领${bossName}余血 ${bossPct}%：它会套白盾并冻结前排大招，把主力分散到中后排集中破盾。`;
    } else if (boss.enemy_id === "enemy_boss_leviathan") {
      tip = `首领${bossName}余血 ${bossPct}%：它会全军加速并落雷麻痹，分散培养多名高星输出防单核被控。`;
    } else if (boss.enemy_id === "enemy_boss_frost") {
      tip = `首领${bossName}余血 ${bossPct}%：抗寒且套2200极寒白盾，建议编入碧毒墨章巫双倍破盾或用电鳗打断读条。`;
    } else if (boss.enemy_id === "enemy_boss_clockwork") {
      tip = `首领${bossName}余血 ${bossPct}%：重铸合金护甲极厚，切换礁岩墙用碎石流沙大幅减甲后再集火输出。`;
    } else if (boss.enemy_id === "enemy_boss_astral") {
      tip = `首领${bossName}余血 ${bossPct}%：会星蚀回血并锁高星大招，上阵碧毒墨章巫压制回血并配多核输出。`;
    } else {
      tip = `首领${bossName}余血 ${bossPct}%：它会减伤护壳并召唤小怪，优先补烈焰炮手清理群怪。`;
    }
  } else {
    const summonCost = getSummonCost();
    const unlockedCount = state.spots.filter((s) => s.unlocked).length;
    const occupiedCells = state.spots.filter((s) => s.unlocked && s.unitUid).length;
    const freeCells = Math.max(0, unlockedCount - occupiedCells);
    const trayUnits = state.drawTray.filter(Boolean);
    const trayFull = trayUnits.length >= state.drawTray.length;
    const placedCount = state.placedUnits.length;
    const allUnits = [...state.placedUnits, ...trayUnits];
    const seenKey = new Set();
    let hasMergePair = false;
    for (const u of allUnits) {
      if (u.level >= 4) continue;
      const k = `${u.tower_id}_${u.level}`;
      if (seenKey.has(k)) { hasMergePair = true; break; }
      seenKey.add(k);
    }

    if (freeCells === 0 && trayFull) {
      tip = hasMergePair
        ? `背包与暂存槽已满（${occupiedCells}/${unlockedCount}格）：先把同种同星 2 合 1 腾出空格。`
        : `背包与暂存槽已满且无对子（${occupiedCells}/${unlockedCount}格）：先卖掉 1 个低星兵种腾出空格。`;
    } else if (trayFull && freeCells >= 1) {
      tip = `暂存槽已满且阵地空余 ${freeCells} 格：先把暂存槽兵种拖入背包上阵。`;
    } else if (state.gold >= Math.max(120, summonCost * 2) && freeCells >= 2) {
      tip = `本局余留 ${state.gold} 银币且阵地仅 ${placedCount} 名兵种（空余 ${freeCells} 格）：波间继续拉杆抽兵铺满防线。`;
    } else if (!wallMatch.inSquad) {
      tip = `当前启用${wallDef.name}但出征阵容缺少${wallMatch.shortHeroName}：回大厅「英雄」把${wallMatch.shortHeroName}编入出征队。`;
    } else if (state.gold < summonCost && freeCells <= 1) {
      tip = hasMergePair
        ? `银币仅剩 ${state.gold} 且背包近满（${occupiedCells}/${unlockedCount}格）：先把同种同星 2 合 1 腾格升星。`
        : `银币仅剩 ${state.gold} 且背包已满无对子（${occupiedCells}/${unlockedCount}格）：调整相邻站位触发「冰+火」或「盾+箭」星标。`;
    } else if (bpCtx.wallLinkCount === 0) {
      tip = `止步第 ${state.waveIndex + 1}/${waves.length} 波：把${wallMatch.shortHeroName}摆到前排连墙高亮格激活${wallDef.name}。`;
    } else if (hasMergePair) {
      tip = `止步第 ${state.waveIndex + 1}/${waves.length} 波：把场上同种同星 2 合 1 升星提升火力。`;
    } else {
      tip = `止步第 ${state.waveIndex + 1}/${waves.length} 波：调整站位凑齐「冰+火」或「盾+箭」相邻星标。`;
    }
  }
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
  if (DOM.bottomTray) DOM.bottomTray.classList.add("hidden");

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
    img.src = `assets/icons/star.svg?v=${ASSET_VER}`;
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

  if (DOM.victoryBestiaryDetails) DOM.victoryBestiaryDetails.open = false;
  if (DOM.victoryBestiarySummary) {
    DOM.victoryBestiarySummary.textContent = `查看本局击退明细（共 ${state.killsTotal} 只） ▾`;
  }
  const maxStage = (config.levels || []).length || 5;
  DOM.btnVictoryNext.textContent = state.currentLevelId < maxStage ? `挑战第 ${state.currentLevelId + 1} 关` : "重温第 1 关";

  DOM.victoryModal.classList.remove("hidden");
  sound.stopBgm();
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
  if (DOM.bottomTray) DOM.bottomTray.classList.add("hidden");
  const waves = getActiveWaves();
  const shellReward = 12 + state.waveIndex * 6 + Math.floor(state.killsTotal / 10);
  saveData.shells = (saveData.shells || 0) + shellReward;
  persistSave();
  DOM.defeatSummary.textContent = `第 ${state.currentLevelId} 关 · 第 ${state.waveIndex + 1}/${waves.length} 波 · 耗时 ${formatDuration(state.stageElapsedSec)} · 击退 ${state.killsTotal}`;
  if (DOM.defeatShellReward) DOM.defeatShellReward.textContent = `+${shellReward} 珊瑚贝壳`;
  if (DOM.defeatAdviceBox) DOM.defeatAdviceBox.innerHTML = buildEndAdviceHtml(false, 0, waves);
  DOM.defeatModal.classList.remove("hidden");
  sound.stopBgm();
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
  if (DOM.pauseIconImg) {
    DOM.pauseIconImg.src = `assets/icons/${state.paused ? "play" : "pause"}.svg`;
    DOM.pauseIconImg.alt = state.paused ? "继续" : "暂停";
  }
  DOM.btnPause.setAttribute("aria-label", state.paused ? "继续" : "暂停");
  DOM.btnPause.classList.toggle("active-speed", state.paused);
  if (DOM.muteIconImg) {
    DOM.muteIconImg.src = `assets/icons/${sound.muted ? "sound_off" : "sound_on"}.svg`;
    DOM.muteIconImg.alt = sound.muted ? "已静音" : "音效开启";
  }
  DOM.btnMute.classList.toggle("muted", sound.muted);

  const b = getLordBuffNumbers();
  const bpCtx = computeBackpackContext();
  const unlockedCount = state.spots.filter((s) => s.unlocked).length;
  const xpNeed = getXpNeededForLevel(state.lordLevel);
  const xpPct = Math.min(100, Math.round((state.xp / Math.max(1, xpNeed)) * 100));

  if (DOM.lordMiniRing) DOM.lordMiniRing.style.setProperty("--xp-pct", `${xpPct}%`);
  if (DOM.lordLvBadge) DOM.lordLvBadge.textContent = `Lv.${state.lordLevel}`;
  if (DOM.lordWallChip) {
    const isFrostWall = bpCtx.wallId === "frost";
    DOM.lordWallChip.textContent = `${isFrostWall ? "冰墙" : "礁岩"} ${bpCtx.wallTier || 0}阶`;
    DOM.lordWallChip.classList.toggle("is-frost", isFrostWall);
    DOM.lordWallChip.classList.toggle("is-reef", !isFrostWall);
  }
  if (DOM.lordSpotsChip) DOM.lordSpotsChip.textContent = `${unlockedCount}/18格`;
  if (DOM.twoStarBadge) DOM.twoStarBadge.textContent = `2星 ${Math.round(getTwoStarChance() * 100)}%`;
  if (DOM.lordBuffLive) DOM.lordBuffLive.textContent = b.shortTag || b.name;
  if (DOM.xpFill) DOM.xpFill.style.width = `${xpPct}%`;
  if (DOM.boardCountText) DOM.boardCountText.textContent = `已解锁 ${unlockedCount}/18`;

  if (DOM.synergyBar) {
    DOM.synergyBar.innerHTML = "";
    if (bpCtx.chips.length === 0) {
      DOM.synergyBar.innerHTML = `<span class="syn-hint-pill"><img src="assets/icons/frost.svg" alt="" class="syn-ico" />星标：冰+火</span><span class="syn-hint-pill"><img src="assets/icons/shield.svg" alt="" class="syn-ico" />星标：盾+箭</span>`;
    } else {
      for (const ch of bpCtx.chips) {
        const span = document.createElement("span");
        const clsKey = ch.cls === "star" ? "shield" : ch.cls;
        const chipIcon =
          ch.cls === "combo"
            ? "assets/icons/star.svg"
            : ch.cls === "star"
            ? "assets/icons/star.svg"
            : FACTION_META[ch.cls]?.icon || "assets/icons/shield.svg";
        span.className = `syn-chip ${clsKey}`;
        span.innerHTML = `<img src="${chipIcon}" alt="" class="syn-ico" /><span>${ch.text}</span>`;
        DOM.synergyBar.appendChild(span);
      }
    }
  }

  const pouchUnits = state.drawTray.slice(1).filter(Boolean);
  if (DOM.pouchCountBadge) DOM.pouchCountBadge.textContent = `${pouchUnits.length}/4`;
  if (DOM.btnPouchToggle) DOM.btnPouchToggle.classList.toggle("is-open", Boolean(state.pouchOpen));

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
  if (DOM.stageWrap) {
    DOM.stageWrap.classList.toggle("has-boss", Boolean(boss && state.scene === "gameplay"));
  }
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

function getActiveHandContext() {
  if (state.drag && state.drag.active && state.drag.unit) {
    return {
      unit: state.drag.unit,
      source: state.drag.source,
      drawIdx: state.drag.source === "draw" ? state.drag.drawIdx : null,
      unitUid: state.drag.source === "board" ? state.drag.unitUid : null,
    };
  }
  if (state.selectedDrawIdx !== null && state.drawTray[state.selectedDrawIdx]) {
    return {
      unit: state.drawTray[state.selectedDrawIdx],
      source: "draw",
      drawIdx: state.selectedDrawIdx,
      unitUid: null,
    };
  }
  return null;
}

function getMergeHighlightInfo() {
  const hand = getActiveHandContext();
  if (!hand || hand.unit.level >= 4) {
    return { active: false, boardUids: [], trayIndices: [] };
  }
  const boardUids = state.placedUnits
    .filter((u) => u.uid !== hand.unitUid && u.tower_id === hand.unit.tower_id && u.level === hand.unit.level && u.level < 4)
    .map((u) => u.uid);
  const trayIndices = [];
  // 只有从暂存槽拖拽/选中时才允许与另一暂存槽 2 合 1；从阵地往已占用暂存位拖不支持合成
  if (hand.source === "draw") {
    state.drawTray.forEach((u, idx) => {
      if (!u || idx === hand.drawIdx) return;
      if (u.tower_id === hand.unit.tower_id && u.level === hand.unit.level && u.level < 4) trayIndices.push(idx);
    });
  }
  return { active: true, boardUids, trayIndices };
}

function syncMergeDragHint() {
  if (!DOM.mergeDragHint) return;
  const dockPopupOpen = Boolean(
    (DOM.directQuickActions && !DOM.directQuickActions.classList.contains("hidden")) ||
    (DOM.pouchDrawer && !DOM.pouchDrawer.classList.contains("hidden")) ||
    (DOM.lordDetailPop && !DOM.lordDetailPop.classList.contains("hidden")) ||
    (DOM.miniSpinnerPop && !DOM.miniSpinnerPop.classList.contains("hidden"))
  );
  const info = getMergeHighlightInfo();
  if (!info.active || dockPopupOpen) {
    DOM.mergeDragHint.classList.add("hidden");
    DOM.mergeDragHint.classList.remove("has-target");
    return;
  }
  const hasTarget = info.boardUids.length > 0 || info.trayIndices.length > 0;
  DOM.mergeDragHint.textContent = hasTarget
    ? "可合成目标已高亮 · 同种同星，升星后兵种随机"
    : "同种同星，升星后兵种随机";
  DOM.mergeDragHint.classList.toggle("has-target", hasTarget);
  DOM.mergeDragHint.classList.remove("hidden");
}

function populateReserveSlotElement(el, unit, idx, hand, isDirectOrb = false) {
  el.innerHTML = "";
  const baseCls = isDirectOrb ? "draw-slot direct-drop-orb" : "draw-slot";
  el.className = baseCls;
  el.dataset.drawIndex = String(idx);
  el.dataset.testid = `draw-slot-${idx}`;

  const selUnit = hand ? hand.unit : null;
  if (unit) {
    el.classList.add("filled");
    if (state.justLandedDrawIdx === idx && (state.justLandedTimer || 0) > 0) el.classList.add("just-landed");
    if (state.justMergedDrawIdx === idx && (state.justMergedTimer || 0) > 0) el.classList.add("just-merged");
    if (state.selectedDrawIdx === idx) el.classList.add("selected");
    if (
      hand &&
      hand.source === "draw" &&
      selUnit &&
      idx !== hand.drawIdx &&
      selUnit.tower_id === unit.tower_id &&
      selUnit.level === unit.level &&
      unit.level < 4
    ) {
      el.classList.add("merge-highlight");
    }
    const def = getTowerDef(unit.tower_id);
    const tag = document.createElement("span");
    tag.className = `draw-faction-tag ${def.faction}`;
    const fInfo = FACTION_META[def.faction];
    tag.innerHTML = fInfo?.icon
      ? `<img src="${fInfo.icon}" alt="${fInfo.label}" class="draw-faction-ico" />`
      : (fInfo?.label || "");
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
      stImg.src = `assets/icons/star.svg?v=${ASSET_VER}`;
      stImg.alt = "星";
      stImg.className = "draw-star-img";
      stars.appendChild(stImg);
    }
    el.appendChild(stars);
  } else {
    const span = document.createElement("span");
    span.className = isDirectOrb ? "direct-empty-hint" : "draw-empty-hint";
    span.textContent = isDirectOrb ? "待落位" : "+";
    el.appendChild(span);
  }
}

function renderDrawTray() {
  const hand = getActiveHandContext();
  const directUnit = state.drawTray[0];
  if (DOM.directDropSlot) {
    populateReserveSlotElement(DOM.directDropSlot, directUnit, 0, hand, true);
  }
  if (DOM.directOrbPill) {
    DOM.directOrbPill.classList.toggle("hidden", !directUnit);
  }
  if (DOM.directQuickActions) {
    const showQa = Boolean(state.selectedDrawIdx === 0 && directUnit && !(state.drag && state.drag.active));
    DOM.directQuickActions.classList.toggle("hidden", !showQa);
    if (showQa) {
      const pouchHasSpace = state.drawTray.slice(1).some((s) => s === null);
      if (DOM.btnDirectToPouch) DOM.btnDirectToPouch.disabled = !pouchHasSpace;
      if (DOM.btnDirectSell) {
        const ratio = getTuningVal("sell_refund_ratio", config.economy.sell_refund_ratio);
        const refund = Math.floor((directUnit.invested || 30) * ratio);
        DOM.btnDirectSell.textContent = `回收 +${refund}`;
      }
    }
  }

  if (DOM.drawSlots) {
    DOM.drawSlots.innerHTML = "";
    for (let idx = 1; idx < state.drawTray.length; idx++) {
      const el = document.createElement("div");
      populateReserveSlotElement(el, state.drawTray[idx], idx, hand, false);
      DOM.drawSlots.appendChild(el);
    }
  }

  const pouchUnits = state.drawTray.slice(1).filter(Boolean);
  if (DOM.pouchCountBadge) DOM.pouchCountBadge.textContent = `${pouchUnits.length}/4`;
  if (DOM.pouchMergeDot) {
    const allCompare = [...state.placedUnits, ...state.drawTray.filter(Boolean)];
    const hasPouchMerge = pouchUnits.some((pu) =>
      pu.level < 4 && allCompare.some((other) => other !== pu && other.tower_id === pu.tower_id && other.level === pu.level)
    );
    DOM.pouchMergeDot.classList.toggle("hidden", !hasPouchMerge);
  }
  if (DOM.btnPouchToggle) {
    DOM.btnPouchToggle.classList.toggle("is-drop-ready", Boolean(state.drag && state.drag.active));
  }
  syncMergeDragHint();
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
  ctx.globalCompositeOperation = "lighter";
  ctx.strokeStyle = color;
  ctx.globalAlpha = alpha * 0.88;
  ctx.lineWidth = 2.8;
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = "#ffffff";
  ctx.globalAlpha = alpha * 0.72;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(cx, cy, radius * 0.68, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = color;
  ctx.lineWidth = 2.2;
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3 + (state.animClock * 0.6);
    const tipX = cx + Math.cos(a) * radius;
    const tipY = cy + Math.sin(a) * radius;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * radius * 0.25, cy + Math.sin(a) * radius * 0.25);
    ctx.lineTo(tipX, tipY);
    const brX = cx + Math.cos(a) * radius * 0.72;
    const brY = cy + Math.sin(a) * radius * 0.72;
    ctx.moveTo(brX, brY);
    ctx.lineTo(brX + Math.cos(a + 0.6) * radius * 0.18, brY + Math.sin(a + 0.6) * radius * 0.18);
    ctx.moveTo(brX, brY);
    ctx.lineTo(brX + Math.cos(a - 0.6) * radius * 0.18, brY + Math.sin(a - 0.6) * radius * 0.18);
    ctx.stroke();
  }
  ctx.restore();
}

function getBackpackMetrics() {
  const { bgW, bgH } = state.layout;
  const stepX = (1.46 / config.map.cols) * bgW;
  const stepY = (0.98 / config.map.rows) * bgH;
  const cellW = Math.min(54, stepX - 4);
  const cellH = Math.min(39, stepY - 4);
  return { stepX, stepY, cellW, cellH };
}

function render() {
  const { width, height, dpr, bgW, bgH } = state.layout;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, width, height);

  ctx.save();
  if (state.shakeTimer > 0) {
    const mag = 4.0;
    ctx.translate((Math.random() - 0.5) * mag, (Math.random() - 0.5) * mag);
  }

  const activeLvl = getActiveLevelDef();
  const bg = sprites[activeLvl.bg_key] || sprites.bg_island;
  if (bg && bg.naturalWidth) {
    // 分段重映射 720x1125 背景图：收窄顶部纯海水，将沙滩战区延展至城墙(y=9.95)，下部绿地紧接 6x3 背包
    const sw = bg.naturalWidth;
    const sh = bg.naturalHeight;
    const ySurfDst = bgH * (2.15 / config.map.rows);
    const yWallTopDst = bgH * (9.52 / config.map.rows);
    const yWallBotDst = bgH * (10.42 / config.map.rows);
    const sSurfTop = Math.round(sh * 0.145);
    const sSurfBot = Math.round(sh * 0.33);
    const sWallTop = Math.round(sh * 0.652);
    const sWallBot = Math.round(sh * 0.756);

    ctx.drawImage(bg, 0, sSurfTop, sw, sSurfBot - sSurfTop, 0, 0, bgW, ySurfDst);
    ctx.drawImage(bg, 0, sSurfBot, sw, sWallTop - sSurfBot, 0, ySurfDst, bgW, yWallTopDst - ySurfDst);
    ctx.drawImage(bg, 0, sWallTop, sw, sWallBot - sWallTop, 0, yWallTopDst, bgW, yWallBotDst - yWallTopDst);
    ctx.drawImage(bg, 0, sWallBot, sw, sh - sWallBot, 0, yWallBotDst, bgW, bgH - yWallBotDst);
  } else {
    ctx.fillStyle = "#268295";
    ctx.fillRect(0, 0, width, height);
  }

  // 海面动态海浪亮线与浪花反光（贴合顶部海浪区）
  const waveRgb = activeLvl.boss_aura === "magma" ? "253, 186, 116" : activeLvl.boss_aura === "abyss" ? "216, 180, 254" : activeLvl.boss_aura === "astral" ? "232, 121, 249" : activeLvl.boss_aura === "leviathan" ? "254, 240, 138" : activeLvl.boss_aura === "frost" ? "186, 230, 253" : activeLvl.boss_aura === "clockwork" ? "253, 224, 71" : activeLvl.boss_aura === "tidal" ? "165, 243, 252" : "255, 255, 255";
  for (let w = 0; w < 3; w++) {
    const wy = 1.05 + w * 0.32 + Math.sin(state.animClock * 1.8 + w * 1.4) * 0.08;
    const wPt = gridToScreen(1.2, wy);
    const wEnd = gridToScreen(8.8, wy);
    ctx.save();
    ctx.strokeStyle = `rgba(${waveRgb}, ${0.22 - w * 0.04})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let x = wPt.x; x <= wEnd.x; x += 18) {
      const oy = Math.sin((x * 0.05) + state.animClock * 2.5 + w) * 2.5;
      if (x === wPt.x) ctx.moveTo(x, wPt.y + oy);
      else ctx.lineTo(x, wPt.y + oy);
    }
    ctx.stroke();
    ctx.restore();
  }

  for (const gd of state.fxGroundDecals || []) {
    const pt = gridToScreen(gd.x, gd.y);
    const rPx = rangeToPx(gd.radius);
    const alpha = Math.min(0.65, (gd.life / gd.maxLife) * 0.75);
    ctx.save();
    ctx.translate(pt.x, pt.y);
    ctx.rotate(gd.rot || 0);
    ctx.globalAlpha = alpha;
    if (gd.kind === "frost") {
      ctx.strokeStyle = "#38bdf8";
      ctx.lineWidth = 2.2;
      for (let k = 0; k < 6; k++) {
        const ang = (k * Math.PI) / 3;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(ang + 0.12) * rPx * 0.55, Math.sin(ang + 0.12) * rPx * 0.45);
        ctx.lineTo(Math.cos(ang) * rPx * 0.92, Math.sin(ang) * rPx * 0.72);
        ctx.stroke();
      }
    } else if (gd.kind === "acid") {
      const gr = ctx.createRadialGradient(0, 0, 2, 0, 0, rPx);
      gr.addColorStop(0, "rgba(74, 222, 128, 0.55)");
      gr.addColorStop(0.65, "rgba(126, 34, 206, 0.3)");
      gr.addColorStop(1, "rgba(126, 34, 206, 0)");
      ctx.fillStyle = gr;
      ctx.beginPath();
      ctx.ellipse(0, 0, rPx, rPx * 0.72, 0, 0, Math.PI * 2);
      ctx.fill();
    } else {
      const gr = ctx.createRadialGradient(0, 0, 2, 0, 0, rPx);
      gr.addColorStop(0, "rgba(69, 26, 3, 0.65)");
      gr.addColorStop(0.55, "rgba(234, 88, 12, 0.25)");
      gr.addColorStop(1, "rgba(69, 26, 3, 0)");
      ctx.fillStyle = gr;
      ctx.beginPath();
      ctx.ellipse(0, 0, rPx, rPx * 0.75, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  for (const mz of state.magmaZones) {
    const pt = gridToScreen(mz.x, mz.y);
    const rPx = rangeToPx(mz.radius);
    const pulse = 0.94 + Math.sin(state.animClock * 10 + mz.x) * 0.06;
    const fade = Math.min(1, mz.life / Math.max(0.1, mz.maxLife * 0.35));
    const curR = rPx * pulse;
    ctx.save();
    ctx.globalAlpha = fade;
    const mg = ctx.createRadialGradient(pt.x, pt.y, 2, pt.x, pt.y, curR);
    mg.addColorStop(0, "rgba(254, 240, 138, 0.65)");
    mg.addColorStop(0.45, "rgba(249, 115, 22, 0.48)");
    mg.addColorStop(0.85, "rgba(185, 28, 28, 0.32)");
    mg.addColorStop(1, "rgba(127, 29, 29, 0)");
    ctx.fillStyle = mg;
    ctx.beginPath();
    ctx.ellipse(pt.x, pt.y, curR, curR * 0.76, 0, 0, Math.PI * 2);
    ctx.fill();

    // 岩浆气泡沸腾与裂缝弧
    ctx.strokeStyle = "rgba(254, 215, 170, 0.68)";
    ctx.lineWidth = 1.6;
    for (let b = 0; b < 4; b++) {
      const bt = (state.animClock * 1.8 + b * 0.25) % 1;
      const bx = pt.x + Math.cos(b * 2.1 + mz.x) * curR * 0.48;
      const by = pt.y + Math.sin(b * 1.9 + mz.y) * curR * 0.35;
      ctx.beginPath();
      ctx.arc(bx, by, 2 + bt * 6, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }

  for (const pz of state.poisonZones || []) {
    const pt = gridToScreen(pz.x, pz.y);
    const rPx = rangeToPx(pz.radius);
    const pulse = 0.94 + Math.sin(state.animClock * 8 + pz.x) * 0.06;
    const fade = Math.min(1, pz.life / Math.max(0.1, pz.maxLife * 0.35));
    const curR = rPx * pulse;
    ctx.save();
    ctx.globalAlpha = fade;
    const pg = ctx.createRadialGradient(pt.x, pt.y, 2, pt.x, pt.y, curR);
    pg.addColorStop(0, "rgba(190, 242, 100, 0.58)");
    pg.addColorStop(0.5, "rgba(34, 197, 94, 0.42)");
    pg.addColorStop(0.85, "rgba(126, 34, 206, 0.34)");
    pg.addColorStop(1, "rgba(107, 33, 168, 0)");
    ctx.fillStyle = pg;
    ctx.beginPath();
    ctx.ellipse(pt.x, pt.y, curR, curR * 0.76, 0, 0, Math.PI * 2);
    ctx.fill();

    // 毒沼涡环与破裂气泡
    ctx.strokeStyle = "rgba(217, 249, 157, 0.72)";
    ctx.lineWidth = 1.6;
    for (let b = 0; b < 5; b++) {
      const bt = (state.animClock * 2.1 + b * 0.2) % 1;
      const bx = pt.x + Math.cos(b * 1.7 + pz.y) * curR * 0.52;
      const by = pt.y + Math.sin(b * 2.3 + pz.x) * curR * 0.38 - bt * 4;
      ctx.fillStyle = `rgba(163, 230, 53, ${0.75 * (1 - bt)})`;
      ctx.beginPath();
      ctx.arc(bx, by, 2 + bt * 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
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

  const bpCtx = computeBackpackContext();

  // 城墙本体实体视觉差异（0~5阶逐级进化：冰晶尖刺墙/冰柱/水晶冰川 vs 金褐磐石墙/金盾光幕/实体悬浮盾牌）
  {
    const wL = gridToScreen(0.75, config.map.seawall_y);
    const wR = gridToScreen(9.25, config.map.seawall_y);
    const wallSpan = wR.x - wL.x;
    const wy = wL.y;
    const wT = bpCtx.wallTier || 0;
    const wCfg = bpCtx.wallTierCfg || WALL_TIER_CONFIGS[0];
    ctx.save();
    if (bpCtx.wallId === "frost") {
      const glow = 0.65 + Math.sin(state.animClock * (3 + wT * 0.7)) * 0.16;
      const barH = 12 + wT * 2;
      ctx.fillStyle = `rgba(34, 211, 238, ${0.18 + wT * 0.06})`;
      ctx.fillRect(wL.x, wy - barH / 2, wallSpan, barH);
      ctx.strokeStyle = `rgba(165, 243, 252, ${glow})`;
      ctx.lineWidth = 2.2 + wT * 0.45;
      ctx.beginPath();
      ctx.moveTo(wL.x, wy);
      ctx.lineTo(wR.x, wy);
      ctx.stroke();

      const spikeCnt = wCfg.spikeCount;
      const sweepElapsed = state.wallFreezeSweep > 0 ? 1 - state.wallFreezeSweep / 0.85 : 1;
      for (let sk = 0; sk < spikeCnt; sk++) {
        const skFrac = (sk + 0.5) / spikeCnt;
        const sx = wL.x + skFrac * wallSpan;
        const isFrozenLit = state.wallFreezeSweep > 0 ? Math.abs(skFrac - sweepElapsed) < 0.22 || skFrac <= sweepElapsed : false;
        const sh = (sk % 2 === 0 ? 11 : 7) + wT * 2.4 + (isFrozenLit ? 3 : 0);
        ctx.fillStyle = isFrozenLit ? "#ffffff" : sk % 2 === 0 ? "#e0f2fe" : "#67e8f9";
        ctx.strokeStyle = isFrozenLit ? "#38bdf8" : wT >= 3 ? "#0284c7" : "#0891b2";
        ctx.lineWidth = isFrozenLit ? 2.0 : 1.4;
        ctx.beginPath();
        ctx.moveTo(sx - (5 + wT * 0.35), wy + 2);
        ctx.lineTo(sx, wy - sh);
        ctx.lineTo(sx + (5 + wT * 0.35), wy + 2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
      if (state.wallFreezeSweep > 0) {
        const swX = wL.x + sweepElapsed * wallSpan;
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        const fg = ctx.createRadialGradient(swX, wy, 2, swX, wy, 36);
        fg.addColorStop(0, "rgba(255, 255, 255, 0.92)");
        fg.addColorStop(0.5, "rgba(34, 211, 238, 0.55)");
        fg.addColorStop(1, "rgba(34, 211, 238, 0)");
        ctx.fillStyle = fg;
        ctx.beginPath();
        ctx.arc(swX, wy, 36, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      if (wT >= 3) {
        for (const px of [0.16, 0.5, 0.84]) {
          const obX = wL.x + wallSpan * px;
          const obH = 18 + (wT - 3) * 4;
          ctx.fillStyle = "rgba(186, 230, 253, 0.88)";
          ctx.strokeStyle = "#0ea5e9";
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.moveTo(obX - 8, wy + 2);
          ctx.lineTo(obX - 4, wy - obH);
          ctx.lineTo(obX, wy - obH - 7);
          ctx.lineTo(obX + 4, wy - obH);
          ctx.lineTo(obX + 8, wy + 2);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        }
      }
      if (wT >= 4) {
        for (let fp = 0; fp < 6; fp++) {
          const fx = wL.x + ((fp * 67 + state.animClock * 42) % wallSpan);
          const fy = wy - 8 - Math.abs(Math.sin(state.animClock * 2.5 + fp)) * 16;
          ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
          ctx.beginPath();
          ctx.arc(fx, fy, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    } else {
      const auraAlpha = 0.22 + wT * 0.06;
      ctx.fillStyle = `rgba(180, 83, 9, ${auraAlpha})`;
      ctx.fillRect(wL.x, wy - 7 - wT, wallSpan, 14 + wT * 2);
      if (wT >= 2) {
        const domePulse = 0.35 + Math.sin(state.animClock * 4) * 0.12;
        ctx.strokeStyle = `rgba(251, 191, 36, ${Math.min(0.9, domePulse + wT * 0.1)})`;
        ctx.lineWidth = 2 + wT * 0.7;
        ctx.beginPath();
        ctx.moveTo(wL.x, wy - 10 - wT * 2);
        ctx.quadraticCurveTo(wL.x + wallSpan * 0.5, wy - 20 - wT * 3, wR.x, wy - 10 - wT * 2);
        ctx.stroke();
      }
      ctx.strokeStyle = "#fbbf24";
      ctx.lineWidth = 2.6 + wT * 0.4;
      ctx.beginPath();
      ctx.moveTo(wL.x, wy - 2);
      ctx.lineTo(wR.x, wy - 2);
      ctx.stroke();

      const merlonCnt = wCfg.merlonCount;
      for (let mc = 0; mc < merlonCnt; mc++) {
        const mx = wL.x + ((mc + 0.5) / merlonCnt) * wallSpan;
        ctx.fillStyle = wT >= 3 ? "#f59e0b" : "#d97706";
        ctx.strokeStyle = "#451a03";
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.roundRect(mx - 8, wy - 8 - wT * 1.1, 16, 10 + wT, 3);
        ctx.fill();
        ctx.stroke();
      }

      const drawShieldCnt = Math.min(6, Math.max(0, state.wallShield || 0));
      for (let ds = 0; ds < drawShieldCnt; ds++) {
        const sx = wL.x + (ds < 3 ? 24 + ds * 22 : wallSpan - 24 - (ds - 3) * 22);
        const bobY = wy - 14 - wT + Math.sin(state.animClock * 4 + ds) * 1.5;
        const sc = 1 + Math.min(0.28, wT * 0.06);
        ctx.fillStyle = wT >= 3 ? "#fef08a" : "#fde047";
        ctx.strokeStyle = "#78350f";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(sx - 7 * sc, bobY - 7 * sc);
        ctx.lineTo(sx + 7 * sc, bobY - 7 * sc);
        ctx.lineTo(sx + 6 * sc, bobY + 1 * sc);
        ctx.lineTo(sx, bobY + 7 * sc);
        ctx.lineTo(sx - 6 * sc, bobY + 1 * sc);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  // 珊瑚城墙实机糖果血条（紧贴城垛正上方居中，红宝石立体高亮包边）
  {
    const wallBarPt = gridToScreen(5.0, config.map.seawall_y - 0.14);
    const wbW = Math.min(156, bgW * 0.38);
    const wbH = 14;
    const bx = wallBarPt.x - wbW / 2;
    const by = wallBarPt.y - wbH / 2;
    const hpRatio = Math.max(0, Math.min(1, state.lives / Math.max(1, state.maxLives)));

    ctx.save();
    ctx.fillStyle = "rgba(62, 18, 22, 0.9)";
    ctx.strokeStyle = "#fff6dc";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.roundRect(bx - 3, by - 2.5, wbW + 6, wbH + 5, 9);
    ctx.fill();
    ctx.stroke();

    const hpGrad = ctx.createLinearGradient(bx, by, bx, by + wbH);
    if (hpRatio <= 0.35) {
      hpGrad.addColorStop(0, "#ffd24d");
      hpGrad.addColorStop(1, "#e87917");
    } else {
      hpGrad.addColorStop(0, "#ff6f6b");
      hpGrad.addColorStop(0.55, "#e63935");
      hpGrad.addColorStop(1, "#b41f1c");
    }
    ctx.fillStyle = hpGrad;
    ctx.beginPath();
    ctx.roundRect(bx, by, Math.max(8, wbW * hpRatio), wbH, 7);
    ctx.fill();

    // 顶部糖果白色高光条
    ctx.fillStyle = "rgba(255, 255, 255, 0.34)";
    ctx.beginPath();
    ctx.roundRect(bx + 4, by + 1.5, Math.max(0, wbW * hpRatio - 8), 3.5, 2);
    ctx.fill();

    ctx.font = "900 9.5px 'PingFang SC', sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.lineWidth = 2.6;
    ctx.strokeStyle = "rgba(68, 16, 16, 0.92)";
    const shieldStr = state.wallShield > 0 ? ` +${state.wallShield}盾` : "";
    const wallLabel = `城墙 ${state.lives}/${state.maxLives}${shieldStr}`;
    ctx.strokeText(wallLabel, wallBarPt.x, wallBarPt.y + 0.5);
    ctx.fillStyle = "#fffdf6";
    ctx.fillText(wallLabel, wallBarPt.x, wallBarPt.y + 0.5);
    ctx.restore();
  }

  if (bpCtx.wallId === "frost" && state.frostStripActive > 0) {
    const fTier = bpCtx.wallTier || 0;
    const fCfg = bpCtx.wallTierCfg || WALL_TIER_CONFIGS[0];
    const visDepth = state.frostDepthVisual || fCfg.frostDepth;
    const pTop = gridToScreen(0.8, config.map.seawall_y - visDepth);
    const pBot = gridToScreen(9.2, config.map.seawall_y);
    const zW = pBot.x - pTop.x;
    const zH = Math.max(20, pBot.y - pTop.y);
    ctx.save();
    // P0-1: 去掉遮挡怪物的大块蓝色半透明覆盖，改为贴地边缘霜线 + 清晰结霜边界 + 局部地面冰痕
    const rimGrad = ctx.createLinearGradient(0, pTop.y, 0, pBot.y);
    rimGrad.addColorStop(0, fTier >= 2 ? "rgba(34, 211, 238, 0.16)" : "rgba(103, 232, 249, 0.12)");
    rimGrad.addColorStop(0.18, "rgba(103, 232, 249, 0.01)");
    rimGrad.addColorStop(0.84, "rgba(103, 232, 249, 0.02)");
    rimGrad.addColorStop(1, fTier >= 2 ? "rgba(34, 211, 238, 0.22)" : "rgba(103, 232, 249, 0.14)");
    ctx.fillStyle = rimGrad;
    ctx.beginPath();
    ctx.roundRect(pTop.x, pTop.y, zW, zH, 10);
    ctx.fill();

    // 清晰冰霜外框与贴地齿状霜边
    ctx.strokeStyle = fTier >= 2 ? "rgba(14, 165, 233, 0.88)" : "rgba(34, 211, 238, 0.65)";
    ctx.lineWidth = 2.0 + fTier * 0.35;
    ctx.stroke();

    ctx.strokeStyle = "rgba(224, 242, 254, 0.82)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    const teeth = 14 + fTier * 2;
    for (let t = 0; t <= teeth; t++) {
      const tx = pTop.x + 8 + ((zW - 16) * t) / teeth;
      const ty = pTop.y + (t % 2 === 0 ? 0 : 4.5);
      if (t === 0) ctx.moveTo(tx, ty);
      else ctx.lineTo(tx, ty);
    }
    ctx.stroke();

    // 局部贴地冰痕与边缘六芒冰晶（轻量不遮怪物）
    const scarCount = Math.min(8, 3 + fTier);
    for (let cc = 0; cc < scarCount; cc++) {
      const sx = pTop.x + ((cc + 0.5) / scarCount) * zW;
      const sy = cc % 2 === 0 ? pTop.y + 12 : pBot.y - 14;
      ctx.strokeStyle = "rgba(186, 230, 253, 0.58)";
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(sx - 5, sy);
      ctx.lineTo(sx + 5, sy);
      ctx.moveTo(sx - 2.5, sy - 4);
      ctx.lineTo(sx + 2.5, sy + 4);
      ctx.moveTo(sx + 2.5, sy - 4);
      ctx.lineTo(sx - 2.5, sy + 4);
      ctx.stroke();
    }

    ctx.fillStyle = "rgba(8, 145, 178, 0.86)";
    const tagText = fTier >= 1 ? `霜域 ${fTier}阶` : "浅滩霜带";
    ctx.font = "900 8.5px 'PingFang SC', sans-serif";
    const tagW = ctx.measureText(tagText).width + 10;
    ctx.beginPath();
    ctx.roundRect(pTop.x + 5, pTop.y + 5, tagW, 14, 5);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(tagText, pTop.x + 10, pTop.y + 12);
    ctx.restore();
  } else if (bpCtx.wallId === "reef") {
    const rTier = bpCtx.wallTier || 0;
    const rCfg = bpCtx.wallTierCfg || WALL_TIER_CONFIGS[0];
    const pTop = gridToScreen(0.8, config.map.seawall_y - (rCfg.sandDepth || 3.2));
    const pBot = gridToScreen(9.2, config.map.seawall_y);
    const zW = pBot.x - pTop.x;
    const zH = Math.max(24, pBot.y - pTop.y);
    ctx.save();
    ctx.fillStyle = rTier >= 3 ? "rgba(217, 119, 6, 0.24)" : rTier >= 1 ? "rgba(245, 158, 11, 0.19)" : "rgba(180, 83, 9, 0.13)";
    ctx.strokeStyle = rTier >= 2 ? "rgba(245, 158, 11, 0.8)" : "rgba(217, 119, 6, 0.45)";
    ctx.lineWidth = 1.8 + rTier * 0.35;
    ctx.beginPath();
    ctx.roundRect(pTop.x, pTop.y, zW, zH, 10);
    ctx.fill();
    ctx.setLineDash([7, 5]);
    ctx.stroke();
    ctx.setLineDash([]);

    // 流沙旋涡与碎岩颗粒
    const swirlCnt = 2 + rTier;
    for (let sw = 0; sw < swirlCnt; sw++) {
      const sx = pTop.x + ((sw + 0.5) / swirlCnt) * zW;
      const sy = pTop.y + (0.28 + ((sw * 0.37) % 0.5)) * zH;
      const rot = state.animClock * (1.8 + sw * 0.25) + sw;
      ctx.save();
      ctx.translate(sx, sy);
      ctx.rotate(rot);
      ctx.strokeStyle = rTier >= 2 ? "rgba(251, 191, 36, 0.55)" : "rgba(217, 119, 6, 0.42)";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.ellipse(0, 0, 14 + rTier * 2.5, 7 + rTier * 1.2, 0, 0, Math.PI * 1.55);
      ctx.stroke();
      ctx.restore();
    }

    const gravelCnt = 6 + rTier * 3;
    for (let gv = 0; gv < gravelCnt; gv++) {
      const gx = pTop.x + ((gv * 83 + 29) % Math.max(40, Math.round(zW - 18))) + 9;
      const gy = pTop.y + ((gv * 53 + 17) % Math.max(20, Math.round(zH - 16))) + 8;
      ctx.fillStyle = gv % 2 === 0 ? "rgba(180, 83, 9, 0.55)" : "rgba(251, 191, 36, 0.65)";
      ctx.beginPath();
      ctx.arc(gx, gy, 1.8 + (gv % 2) * 0.9, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = rTier >= 2 ? "rgba(180, 83, 9, 0.9)" : "rgba(146, 64, 14, 0.8)";
    const maxCap = (state.lordBuffId === "buff_tide_bastion" ? 3 : 2) + Math.min(4, rTier);
    const tagText = rTier >= 1
      ? `${rTier}阶${rCfg.reefName}流沙 · 减甲${Math.round(rCfg.sandArmorShred * 100)}% 盾上限${maxCap}`
      : "碎石流沙区 · 全体减甲25%";
    ctx.font = "900 9px 'PingFang SC', sans-serif";
    const tagW = ctx.measureText(tagText).width + 12;
    ctx.beginPath();
    ctx.roundRect(pTop.x + 6, pTop.y + 6, tagW, 16, 6);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(tagText, pTop.x + 12, pTop.y + 14);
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
  for (const pulse of state.wallLinkPulses || []) {
    const pStart = gridToScreen(pulse.x1, pulse.y1);
    const pEnd = gridToScreen(pulse.x2, pulse.y2);
    const prog = 1 - pulse.life / pulse.maxLife;
    const alpha = Math.max(0, 1 - prog * 0.45);
    const orbX = pStart.x + (pEnd.x - pStart.x) * Math.min(1, prog * 1.45);
    const orbY = pStart.y + (pEnd.y - pStart.y) * Math.min(1, prog * 1.45);
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = pulse.color;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(pStart.x, pStart.y);
    ctx.lineTo(pEnd.x, pEnd.y);
    ctx.stroke();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(orbX, orbY, 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // 方案B碧海海璃 6x3 背包托盘底座 + 前排连墙三角卡扣 + 浅青高对比锁格
  const { stepX, stepY, cellW, cellH } = getBackpackMetrics();
  if (state.spots.length > 0) {
    let minSx = Infinity;
    let maxSx = -Infinity;
    let minSy = Infinity;
    let maxSy = -Infinity;
    for (const sp of state.spots) {
      const p = gridToScreen(sp.x, sp.y);
      if (p.x < minSx) minSx = p.x;
      if (p.x > maxSx) maxSx = p.x;
      if (p.y < minSy) minSy = p.y;
      if (p.y > maxSy) maxSy = p.y;
    }
    const boardL = minSx - cellW / 2 - 7;
    const boardT = minSy - cellH / 2 - 6;
    const boardW = (maxSx - minSx) + cellW + 14;
    const boardH = (maxSy - minSy) + cellH + 12;
    const isFrostWall = bpCtx.wallId === "frost";

    ctx.save();
    const trayGrad = ctx.createLinearGradient(0, boardT, 0, boardT + boardH);
    if (isFrostWall) {
      trayGrad.addColorStop(0, "rgba(68, 206, 222, 0.56)");
      trayGrad.addColorStop(1, "rgba(21, 134, 152, 0.62)");
    } else {
      trayGrad.addColorStop(0, "rgba(244, 194, 108, 0.48)");
      trayGrad.addColorStop(1, "rgba(182, 118, 42, 0.56)");
    }
    ctx.fillStyle = trayGrad;
    ctx.strokeStyle = isFrostWall ? "#9ef9ff" : "#fde68a";
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.roundRect(boardL, boardT, boardW, boardH, 14);
    ctx.fill();
    ctx.stroke();

    // 内高光边 + 深色外描边质感
    ctx.strokeStyle = isFrostWall ? "rgba(10, 74, 92, 0.72)" : "rgba(92, 52, 18, 0.72)";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.roundRect(boardL - 1.5, boardT - 1.5, boardW + 3, boardH + 3, 15);
    ctx.stroke();
    ctx.restore();
  }

  for (const sp of state.spots) {
    const pt = gridToScreen(sp.x, sp.y);
    const x0 = pt.x - cellW / 2;
    const y0 = pt.y - cellH / 2;
    const isWLink = isWallLinkCell(sp.r, sp.c);
    const isFrostWall = bpCtx.wallId === "frost";
    const wAccent = isFrostWall ? "#22d3ee" : "#f59e0b";

    if (sp.r === 0) {
      // 顶排每个格顶加一个小海璃三角连墙卡扣
      ctx.save();
      ctx.fillStyle = isWLink ? (isFrostWall ? "#bffcff" : "#fef08a") : "rgba(165, 243, 252, 0.7)";
      ctx.strokeStyle = isFrostWall ? "#0c5a6d" : "#78350f";
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(pt.x - 6, y0 - 2);
      ctx.lineTo(pt.x, y0 - 9);
      ctx.lineTo(pt.x + 6, y0 - 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    if (!sp.unlocked) {
      ctx.save();
      const lockGrad = ctx.createLinearGradient(0, y0, 0, y0 + cellH);
      lockGrad.addColorStop(0, "rgba(19, 88, 102, 0.86)");
      lockGrad.addColorStop(1, "rgba(13, 61, 74, 0.92)");
      ctx.fillStyle = lockGrad;
      ctx.strokeStyle = "rgba(136, 232, 238, 0.56)";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.roundRect(x0, y0, cellW, cellH, 8);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = "rgba(255, 255, 255, 0.22)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x0 + 6, y0 + 2);
      ctx.lineTo(x0 + cellW - 6, y0 + 2);
      ctx.stroke();
      ctx.restore();

      ctx.save();
      ctx.globalAlpha = 0.9;
      drawSpriteCentered(sprites.lock, pt.x - 11, pt.y, 11);
      ctx.font = "900 8.5px 'PingFang SC', sans-serif";
      ctx.textAlign = "left";
      ctx.fillStyle = "#fff9e6";
      ctx.fillText(`Lv.${sp.unlockLevel}`, pt.x - 2, pt.y + 3);
      ctx.restore();
    } else if (isWLink) {
      ctx.save();
      const grad = ctx.createLinearGradient(0, y0, 0, y0 + cellH);
      if (isFrostWall) {
        grad.addColorStop(0, "rgba(235, 254, 255, 0.97)");
        grad.addColorStop(1, "rgba(176, 245, 250, 0.94)");
      } else {
        grad.addColorStop(0, "rgba(255, 251, 224, 0.97)");
        grad.addColorStop(1, "rgba(253, 226, 152, 0.94)");
      }
      ctx.fillStyle = grad;
      ctx.strokeStyle = wAccent;
      ctx.lineWidth = 2.3;
      ctx.beginPath();
      ctx.roundRect(x0, y0, cellW, cellH, 9);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "rgba(255, 255, 255, 0.72)";
      ctx.beginPath();
      ctx.roundRect(x0 + 5, y0 + 2.5, cellW - 10, 4, 2);
      ctx.fill();
      ctx.restore();
    } else {
      ctx.save();
      const cellGrad = ctx.createLinearGradient(0, y0, 0, y0 + cellH);
      cellGrad.addColorStop(0, "rgba(244, 253, 250, 0.9)");
      cellGrad.addColorStop(1, "rgba(213, 242, 236, 0.88)");
      ctx.fillStyle = cellGrad;
      ctx.strokeStyle = "rgba(24, 118, 132, 0.65)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(x0, y0, cellW, cellH, 8);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = "rgba(255, 255, 255, 0.85)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(x0 + 6, y0 + 2.5);
      ctx.lineTo(x0 + cellW - 6, y0 + 2.5);
      ctx.stroke();
      ctx.restore();
    }
  }

  // 2) 渲染背包多格占位单位（奶油糖果光泽卡框 + 星标底座）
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

    if (bpCtx.wallAuraUids && bpCtx.wallAuraUids.has(u.uid)) {
      const auraAlpha = 0.4 + Math.sin(state.animClock * 5 + u.uid) * 0.14;
      ctx.save();
      ctx.strokeStyle = bpCtx.wallId === "frost"
        ? `rgba(103, 245, 255, ${auraAlpha + 0.32})`
        : `rgba(251, 191, 36, ${auraAlpha + 0.32})`;
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.roundRect(x0 - 2.5, y0 - 2.5, boxW + 5, boxH + 5, 11);
      ctx.stroke();
      ctx.restore();
    }

    ctx.save();
    const cardGrad = ctx.createLinearGradient(0, y0, 0, y0 + boxH);
    cardGrad.addColorStop(0, "#ffffff");
    cardGrad.addColorStop(1, fMeta.bg);
    ctx.fillStyle = cardGrad;
    ctx.strokeStyle = state.selectedUnitUid === u.uid ? "#0ea5e9" : u.level >= 3 ? "#ea580c" : u.level === 2 ? "#0e7490" : fMeta.color;
    ctx.lineWidth = state.selectedUnitUid === u.uid ? 3 : u.level >= 3 ? 2.4 : 2.0;
    ctx.beginPath();
    ctx.roundRect(x0, y0, boxW, boxH, 10);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = u.level >= 4 ? "#f59e0b" : u.level === 3 ? "#fbbf24" : u.level === 2 ? "#38bdf8" : "#d97706";
    ctx.beginPath();
    ctx.roundRect(x0 + 3, y0 + boxH - 11, boxW - 6, 8, 4);
    ctx.fill();
    ctx.restore();

    if ((u.mergeCelebrateTimer || 0) > 0) {
      const mProg = 1 - u.mergeCelebrateTimer / 0.95;
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.strokeStyle = `rgba(253, 224, 71, ${Math.max(0, 1 - mProg)})`;
      ctx.lineWidth = 3.5;
      const expand = mProg * 8;
      ctx.beginPath();
      ctx.roundRect(x0 - expand, y0 - expand, boxW + expand * 2, boxH + expand * 2, 12);
      ctx.stroke();
      ctx.restore();
    }

    const scaleBounce = 1 - u.recoil * 0.12;
    const baseSz = u.w > 1 || u.h > 1 ? 47 : 36;
    drawSpriteCentered(sprites[u.tower_id], pt.x, pt.y - 4, baseSz + u.level * 1.4, false, scaleBounce);

    // 极简流派角标，不遮挡角色轮廓
    ctx.save();
    ctx.fillStyle = fMeta.color;
    ctx.beginPath();
    ctx.roundRect(x0 + 2, y0 + 2, 11, 10, 3);
    ctx.fill();
    ctx.font = "900 7.5px 'PingFang SC', sans-serif";
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.fillText(fMeta.label, x0 + 7.5, y0 + 9.5);
    ctx.restore();

    // 星级细节（底座星标）与底部金色大招 CD 充能条
    if (u.level >= 4) {
      drawSpriteCentered(sprites.max_crown, pt.x, y0 + 7, 14);
      drawSpriteCentered(sprites.sparkle_star, pt.x + 12, y0 + 9, 10);
    } else {
      const starW = 8.5;
      const sx = pt.x - ((u.level - 1) * starW) / 2;
      for (let s = 0; s < u.level; s++) {
        drawSpriteCentered(sprites.star, sx + s * starW, y0 + boxH - 7.5, 8.5);
      }
    }
    const maxCd = getTowerStats(u, bpCtx).ultMaxCd || 8.0;
    const chargeRatio = Math.max(0, Math.min(1, 1 - (u.ultCd || 0) / maxCd));
    if (chargeRatio >= 0.99 && state.phase !== "PREP") {
      const readyGlow = 0.45 + Math.sin(state.animClock * 9 + u.uid) * 0.25;
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.strokeStyle = `rgba(253, 224, 71, ${readyGlow})`;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.roundRect(x0 - 2, y0 - 2, boxW + 4, boxH + 4, 10);
      ctx.stroke();
      ctx.restore();
    }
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
        if (canMerge) {
          ctx.setLineDash([]);
          ctx.fillStyle = "#f59e0b";
          ctx.beginPath();
          ctx.roundRect(cPt.x - 16, cPt.y - bh / 2 - 11, 32, 14, 5);
          ctx.fill();
          ctx.fillStyle = "#fffbeb";
          ctx.font = "900 9px sans-serif";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText("可合", cPt.x, cPt.y - bh / 2 - 4);
        }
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
    const canMergeDrop = Boolean(
      targetUnit && targetUnit.uid !== ignoreUid && targetUnit.tower_id === u.tower_id && targetUnit.level === u.level && targetUnit.level < 4
    );
    const canSwapDrop = Boolean(
      targetUnit && targetUnit.uid !== ignoreUid && !canMergeDrop && (
        (previewHover.source === "draw" && smartAnchorForDrop(u.w, u.h, targetUnit.anchorR, targetUnit.anchorC, targetUnit.uid).valid) ||
        (previewHover.source === "board" && targetUnit.w === u.w && targetUnit.h === u.h)
      )
    );
    const snap = canMergeDrop
      ? { r: targetUnit.anchorR, c: targetUnit.anchorC, valid: true, mode: "merge" }
      : canSwapDrop
      ? Object.assign(
          previewHover.source === "draw"
            ? smartAnchorForDrop(u.w, u.h, targetUnit.anchorR, targetUnit.anchorC, targetUnit.uid)
            : { r: targetUnit.anchorR, c: targetUnit.anchorC, valid: true },
          { mode: "swap" }
        )
      : Object.assign(smartAnchorForDrop(u.w, u.h, hoverCell.r, hoverCell.c, ignoreUid), { mode: "place" });

    const previewAnchorR = canMergeDrop ? targetUnit.anchorR : snap.r;
    const previewAnchorC = canMergeDrop ? targetUnit.anchorC : snap.c;
    const previewW = canMergeDrop ? targetUnit.w : u.w;
    const previewH = canMergeDrop ? targetUnit.h : u.h;
    const anchorCell = getCell(previewAnchorR, previewAnchorC);
    if (anchorCell) {
      // 完整占地四态区分：可合(金) / 会替换(天蓝) / 可上阵(翠绿) / 不可放(逐格标红缺失/占位格)
      for (let dr = 0; dr < previewH; dr++) {
        for (let dc = 0; dc < previewW; dc++) {
          const rCur = previewAnchorR + dr;
          const cCur = previewAnchorC + dc;
          const fc = getCell(rCur, cCur);
          if (!fc) continue;
          const fPt = gridToScreen(fc.x, fc.y);
          const cellBlocked = !fc.unlocked || (fc.unitUid && fc.unitUid !== ignoreUid && !(snap.valid && (snap.mode === "merge" || snap.mode === "swap")));
          ctx.save();
          if (snap.valid && snap.mode === "merge") {
            ctx.fillStyle = "rgba(245, 158, 11, 0.34)";
            ctx.strokeStyle = "#f59e0b";
            ctx.setLineDash([]);
          } else if (snap.valid && snap.mode === "swap") {
            ctx.fillStyle = "rgba(14, 165, 233, 0.3)";
            ctx.strokeStyle = "#0284c7";
            ctx.setLineDash([5, 3]);
          } else if (snap.valid) {
            ctx.fillStyle = "rgba(34, 197, 94, 0.3)";
            ctx.strokeStyle = "#16a34a";
            ctx.setLineDash([]);
          } else if (cellBlocked) {
            ctx.fillStyle = "rgba(239, 68, 68, 0.48)";
            ctx.strokeStyle = "#dc2626";
            ctx.setLineDash([]);
          } else {
            ctx.fillStyle = "rgba(251, 191, 36, 0.14)";
            ctx.strokeStyle = "rgba(180, 83, 9, 0.72)";
            ctx.setLineDash([4, 3]);
          }
          ctx.lineWidth = cellBlocked || snap.valid ? 2.6 : 1.6;
          ctx.beginPath();
          ctx.roundRect(fPt.x - cellW / 2, fPt.y - cellH / 2, cellW, cellH, 7);
          ctx.fill();
          ctx.stroke();
          if (!snap.valid && cellBlocked) {
            ctx.fillStyle = "#ffffff";
            ctx.strokeStyle = "#991b1b";
            ctx.lineWidth = 2.6;
            ctx.font = "900 10px 'PingFang SC', sans-serif";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            const blockerMsg = !fc.unlocked ? `缺·Lv${fc.unlockLevel}` : "占格";
            ctx.strokeText(blockerMsg, fPt.x, fPt.y);
            ctx.fillText(blockerMsg, fPt.x, fPt.y);
          }
          ctx.restore();
        }
      }
      // 落点状态角标（可合 / 替换 / 可上阵 / 缺格）
      const badgePt = gridToScreen(anchorCell.x + ((previewW - 1) * 1.44) / 2, anchorCell.y);
      const badgeCfg = !snap.valid
        ? { text: "缺格不可放", bg: "#dc2626" }
        : snap.mode === "merge"
        ? { text: `可合 ↑${u.level + 1}星`, bg: "#d97706" }
        : snap.mode === "swap"
        ? { text: "替换上阵", bg: "#0284c7" }
        : { text: "可上阵", bg: "#16a34a" };
      ctx.save();
      ctx.font = "900 9.5px 'PingFang SC', sans-serif";
      const bwTag = ctx.measureText(badgeCfg.text).width + 10;
      ctx.fillStyle = badgeCfg.bg;
      ctx.beginPath();
      ctx.roundRect(badgePt.x - bwTag / 2, badgePt.y - cellH / 2 - 14, bwTag, 14, 5);
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(badgeCfg.text, badgePt.x, badgePt.y - cellH / 2 - 7);
      ctx.restore();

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
    const bob = e.freezeTimer > 0 || e.stunTimer > 0 || (e.staggerTimer || 0) > 2.0 ? 0 : Math.abs(Math.sin(state.animClock * 8 + e.uid)) * 2.5;
    const hitSquash = e.hitFlash > 0 ? 0.86 : 1;

    // P0-3: 蟹王出浪镜头（登场水波簇拥上岸）
    if (e.role === "boss" && (state.bossEntranceTimer || 0) > 0) {
      const entProg = 1 - state.bossEntranceTimer / 1.45;
      const waveR = rangeToPx(1.8 + entProg * 1.4);
      ctx.save();
      ctx.strokeStyle = `rgba(224, 242, 254, ${Math.max(0, 0.85 * (1 - entProg))})`;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y + 6, waveR, -Math.PI * 0.15, Math.PI * 1.15);
      ctx.stroke();
      ctx.restore();
    }

    // P0-3: 首领蓄力预警（双螯金红蓄能弧 + 对应威胁城墙段预警线）
    if ((e.castTimer || 0) > 0 && (e.castMax || 0) > 0) {
      const castRatio = Math.max(0, Math.min(1, 1 - e.castTimer / e.castMax));
      const warnPulse = 0.55 + 0.45 * Math.sin(state.animClock * 18);
      if (e.role === "boss") {
        const tx = e.castTargetX ?? e.x;
        const wL = gridToScreen(Math.max(0.9, tx - 1.2), config.map.seawall_y);
        const wR = gridToScreen(Math.min(9.1, tx + 1.2), config.map.seawall_y);
        ctx.save();
        ctx.strokeStyle = `rgba(239, 68, 68, ${0.42 + castRatio * 0.45})`;
        ctx.setLineDash([6, 4]);
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.moveTo(pt.x - 16, pt.y + 10);
        ctx.lineTo(wL.x, wL.y);
        ctx.moveTo(pt.x + 16, pt.y + 10);
        ctx.lineTo(wR.x, wR.y);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = `rgba(239, 68, 68, ${0.28 + warnPulse * 0.25})`;
        ctx.strokeStyle = "#fde047";
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.roundRect(wL.x, wL.y - 7, wR.x - wL.x, 14, 5);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
      // 双螯/前肢蓄力高亮圆环
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.strokeStyle = `rgba(250, 204, 21, ${0.55 + castRatio * 0.4})`;
      ctx.lineWidth = 2.8;
      for (const sgn of [-1, 1]) {
        const cx = pt.x + sgn * sz * 0.36;
        const cy = pt.y - sz * 0.14;
        ctx.beginPath();
        ctx.arc(cx, cy, 8 + castRatio * 8 + warnPulse * 2, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    }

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
    if (e.poisonTimer > 0) {
      ctx.save();
      ctx.strokeStyle = "rgba(34, 197, 94, 0.9)";
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y + 1, sz * 0.39, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
    if (e.wallSandTimer > 0 && bpCtx.wallId === "reef") {
      ctx.save();
      ctx.strokeStyle = "rgba(245, 158, 11, 0.88)";
      ctx.setLineDash([4, 3]);
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.ellipse(pt.x, pt.y + sz * 0.28, sz * 0.46, sz * 0.19, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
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
    } else if (e.role === "boss" && ["tidal", "magma", "abyss", "leviathan", "frost", "clockwork", "astral"].includes(activeLvl.boss_aura)) {
      const auraPulse = 0.88 + Math.sin(state.animClock * 7 + e.uid) * 0.12;
      const auraColor =
        activeLvl.boss_aura === "magma"
          ? { fill: "rgba(239, 68, 68, 0.24)", stroke: "#f97316" }
          : activeLvl.boss_aura === "abyss"
          ? { fill: "rgba(168, 85, 247, 0.24)", stroke: "#c084fc" }
          : activeLvl.boss_aura === "leviathan"
          ? { fill: "rgba(250, 204, 21, 0.22)", stroke: "#fde047" }
          : activeLvl.boss_aura === "frost"
          ? { fill: "rgba(56, 189, 248, 0.24)", stroke: "#67e8f9" }
          : activeLvl.boss_aura === "clockwork"
          ? { fill: "rgba(217, 119, 6, 0.24)", stroke: "#f59e0b" }
          : activeLvl.boss_aura === "astral"
          ? { fill: "rgba(192, 132, 252, 0.26)", stroke: "#fde047" }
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

    if ((e.staggerTimer || 0) > 0) {
      // P0-3: 被打断后的可辨认缩钳 + 踉跄倾斜 + 破绽反攻光环
      const tilt = Math.sin(state.animClock * 20) * (e.staggerTimer > 2.0 ? 0.15 : 0.07);
      const stagAlpha = Math.min(1, e.staggerTimer / 0.8);
      ctx.save();
      ctx.strokeStyle = `rgba(34, 211, 238, ${0.72 * stagAlpha})`;
      ctx.setLineDash([5, 4]);
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y + 2, sz * 0.54, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.translate(pt.x, pt.y - bob);
      ctx.rotate(tilt);
      ctx.scale(0.86, 0.84);
      drawSpriteCentered(sprites[e.enemy_id], 0, 0, sz, false, hitSquash);
      ctx.restore();
    } else {
      const entScale = e.role === "boss" && (state.bossEntranceTimer || 0) > 0
        ? 0.78 + 0.22 * (1 - state.bossEntranceTimer / 1.45)
        : 1;
      drawSpriteCentered(sprites[e.enemy_id], pt.x, pt.y - bob, sz * entScale, false, hitSquash);
    }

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

    // P0-2: 普通怪仅在近期受击时显示血条；精英与 Boss 常显
    const showHpBar = e.role === "boss" || e.role === "elite" || (e.recentHitBarTimer || 0) > 0;
    if (showHpBar) {
      const barW = e.role === "boss" ? 54 : 30;
      const barH = e.role === "boss" ? 6 : 5;
      const bx = pt.x - barW / 2;
      const by = pt.y - sz * 0.52 - 5;
      ctx.fillStyle = "rgba(35, 22, 14, 0.85)";
      ctx.fillRect(bx - 1, by - 1, barW + 2, barH + 2);
      ctx.fillStyle = "#fde68a";
      ctx.fillRect(bx, by, barW * Math.max(0, e.ghostHp / e.maxHp), barH);
      ctx.fillStyle = (e.staggerTimer || 0) > 0 ? "#22d3ee" : e.role === "boss" ? "#f97316" : "#ef4444";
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
  }

  for (const kb of state.fxKnockbacks || []) {
    const kPt = gridToScreen(kb.x, kb.y);
    const kAlpha = Math.max(0, kb.life / kb.maxLife) * 0.72;
    ctx.save();
    ctx.globalAlpha = kAlpha;
    ctx.translate(kPt.x, kPt.y);
    ctx.rotate(kb.rot);
    drawSpriteCentered(sprites[kb.enemy_id], 0, 0, kb.sz * 0.85, false, 0.82);
    ctx.restore();
  }

  // 炮口/法杖施法高光爆闪
  for (const fl of state.fxFlashes) {
    const pt = gridToScreen(fl.x, fl.y);
    const ratio = fl.life / fl.maxLife;
    const r = rangeToPx(fl.r) * (1.35 - ratio * 0.45);
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.globalAlpha = ratio * 0.72;
    const fg = ctx.createRadialGradient(pt.x, pt.y, 1, pt.x, pt.y, r);
    fg.addColorStop(0, "#ffffff");
    fg.addColorStop(0.42, fl.color);
    fg.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = fg;
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // 锯齿分支闪电链（内白芯 + 外电弧霓虹发光）
  for (const bolt of state.fxBolts || []) {
    const ratio = Math.max(0, bolt.life / bolt.maxLife);
    const drawChain = (pts, w) => {
      if (!pts || pts.length < 2) return;
      ctx.beginPath();
      for (let i = 0; i < pts.length; i++) {
        const pScreen = gridToScreen(pts[i].x, pts[i].y);
        if (i === 0) ctx.moveTo(pScreen.x, pScreen.y);
        else ctx.lineTo(pScreen.x, pScreen.y);
      }
      ctx.stroke();
    };
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.globalAlpha = ratio;
    ctx.strokeStyle = bolt.color;
    ctx.lineWidth = bolt.width * 2.4 * ratio;
    drawChain(bolt.points, bolt.width);
    ctx.strokeStyle = bolt.coreColor || "#ffffff";
    ctx.lineWidth = bolt.width * 0.85 * ratio;
    drawChain(bolt.points, bolt.width);
    for (const br of bolt.branches || []) {
      ctx.strokeStyle = bolt.color;
      ctx.lineWidth = bolt.width * 1.4 * ratio;
      drawChain(br, bolt.width * 0.6);
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = bolt.width * 0.45 * ratio;
      drawChain(br, bolt.width * 0.3);
    }
    ctx.restore();
  }

  // 360度珊瑚旋风剑气环
  for (const ww of state.fxWhirlwinds || []) {
    const pt = gridToScreen(ww.x, ww.y);
    const prog = 1 - ww.life / ww.maxLife;
    const alpha = Math.max(0, 1 - prog);
    const r = rangeToPx(ww.radius) * (0.68 + 0.36 * prog);
    const spin = state.animClock * 20 + prog * Math.PI * 3;
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.translate(pt.x, pt.y);
    ctx.rotate(spin);
    ctx.globalAlpha = alpha;
    for (let k = 0; k < 3; k++) {
      const a0 = (k * Math.PI * 2) / 3;
      ctx.strokeStyle = ww.color;
      ctx.lineWidth = 7 * alpha;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.arc(0, 0, r * (0.72 + k * 0.14), a0, a0 + 1.55);
      ctx.stroke();

      ctx.strokeStyle = ww.secondaryColor || "#ffffff";
      ctx.lineWidth = 2.6 * alpha;
      ctx.beginPath();
      ctx.arc(0, 0, r * (0.72 + k * 0.14), a0 + 0.15, a0 + 1.35);
      ctx.stroke();
    }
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

  for (const rw of state.reefWaves || []) {
    const prog = 1 - rw.life / rw.maxLife;
    const alpha = Math.max(0, 1 - prog * 0.88);
    const curY = rw.yFrom + (rw.yTo - rw.yFrom) * prog;
    const pC = gridToScreen(rw.x, curY);
    const pL = gridToScreen(Math.max(0.8, rw.x - rw.halfW), curY + 0.48);
    const pR = gridToScreen(Math.min(9.2, rw.x + rw.halfW), curY + 0.48);
    const tailY = gridToScreen(rw.x, Math.min(rw.yFrom, curY + 1.35)).y;
    const apexY = pC.y - (rw.isLinked ? 20 : 12);
    ctx.save();
    ctx.globalAlpha = alpha;
    const wg = ctx.createLinearGradient(0, apexY, 0, tailY);
    wg.addColorStop(0, rw.isLinked ? "rgba(253, 224, 71, 0.72)" : "rgba(251, 191, 36, 0.52)");
    wg.addColorStop(0.5, "rgba(217, 119, 6, 0.25)");
    wg.addColorStop(1, "rgba(180, 83, 9, 0)");
    ctx.fillStyle = wg;
    ctx.beginPath();
    ctx.moveTo(pL.x, pL.y);
    ctx.quadraticCurveTo(pC.x, apexY, pR.x, pR.y);
    ctx.lineTo(pR.x - 10, tailY);
    ctx.quadraticCurveTo(pC.x, pC.y + 18, pL.x + 10, tailY);
    ctx.closePath();
    ctx.fill();

    // 炫亮前缘金色冲击波浪冠
    ctx.strokeStyle = rw.isLinked ? "#fde047" : "#fbbf24";
    ctx.lineWidth = rw.isLinked ? 4.2 : 2.8;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(pL.x, pL.y);
    ctx.quadraticCurveTo(pC.x, apexY, pR.x, pR.y);
    ctx.stroke();

    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(pL.x + 14, pL.y - 2);
    ctx.quadraticCurveTo(pC.x, apexY + 4, pR.x - 14, pR.y - 2);
    ctx.stroke();
    ctx.restore();
  }

  // 命中月牙弧斩与星芒闪痕
  for (const sl of state.fxSlashes) {
    const pt = gridToScreen(sl.x, sl.y);
    const ratio = sl.life / sl.maxLife;
    const rad = 16 + (1 - ratio) * 8;
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.translate(pt.x, pt.y);
    ctx.rotate(sl.angle);
    ctx.globalAlpha = ratio;
    ctx.strokeStyle = sl.color;
    ctx.lineWidth = 4.6 * ratio;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.arc(0, 0, rad, -0.85, 0.85);
    ctx.stroke();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2.0 * ratio;
    ctx.beginPath();
    ctx.arc(0, 0, rad * 0.82, -0.6, 0.6);
    ctx.stroke();
    ctx.restore();
  }

  // 带抛物线阴影、3D 腾空弧线与霓虹发光造型的流派弹道
  for (const p of state.projectiles) {
    if (p.trail && p.trail.length > 1) {
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.lineCap = "round";
      for (let tIdx = 1; tIdx < p.trail.length; tIdx++) {
        const a = gridToScreen(p.trail[tIdx - 1].x, p.trail[tIdx - 1].y);
        const b = gridToScreen(p.trail[tIdx].x, p.trail[tIdx].y);
        const frac = tIdx / p.trail.length;
        ctx.strokeStyle =
          p.towerId === "tower_cannon"
            ? `rgba(251, 146, 60, ${frac * 0.85})`
            : p.towerId === "wall_boulder"
            ? `rgba(245, 158, 11, ${frac * 0.82})`
            : p.towerId === "wall_ice"
            ? `rgba(56, 189, 248, ${frac * 0.9})`
            : p.towerId === "tower_lightning"
            ? `rgba(129, 140, 248, ${frac * 0.9})`
            : p.towerId === "tower_blade"
            ? `rgba(45, 212, 191, ${frac * 0.88})`
            : p.towerId === "tower_frost"
            ? `rgba(103, 232, 249, ${frac * 0.84})`
            : p.towerId === "tower_poison"
            ? `rgba(74, 222, 128, ${frac * 0.9})`
            : p.isUltArrow
            ? `rgba(56, 189, 248, ${frac * 0.92})`
            : `rgba(163, 230, 53, ${frac * 0.82})`;
        ctx.lineWidth = (p.towerId === "tower_cannon" || p.isUltPoison ? 6.8 : p.isUltArrow || p.towerId === "wall_ice" ? 4.4 : 2.0) * frac;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
      ctx.restore();
    }

    const prog = p.arcProg !== undefined ? p.arcProg : 0;
    const lift = p.arcHeight ? 4 * p.arcHeight * prog * (1 - prog) : 0;
    const groundPt = gridToScreen(p.x, p.y);
    if (p.arcHeight > 0.25) {
      const shScale = Math.max(0.45, 1 - lift * 0.32);
      ctx.save();
      ctx.fillStyle = "rgba(25, 16, 10, 0.34)";
      ctx.beginPath();
      ctx.ellipse(groundPt.x, groundPt.y + 4, 8 * shScale, 3.6 * shScale, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    const pt = gridToScreen(p.x, p.y - lift);
    const arcScale = p.arcHeight > 0 ? 1 + 0.36 * Math.sin(prog * Math.PI) : 1;
    const angle = Math.atan2(p.vy || -1, p.vx || 0);
    ctx.save();
    ctx.translate(pt.x, pt.y);
    ctx.scale(arcScale, arcScale);

    if (p.towerId === "tower_arrow") {
      ctx.rotate(angle);
      if (p.isUltArrow) {
        ctx.globalCompositeOperation = "lighter";
        ctx.strokeStyle = "#38bdf8";
        ctx.lineWidth = 4.2;
        ctx.beginPath();
        ctx.arc(-3, 0, 12, -1.0, 1.0);
        ctx.stroke();
        ctx.strokeStyle = "#fef08a";
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(-10, -6);
        ctx.lineTo(10, 0);
        ctx.lineTo(-10, 6);
        ctx.stroke();
      } else {
        ctx.fillStyle = "#fef3c7";
        ctx.strokeStyle = "#166534";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(11, 0);
        ctx.lineTo(-6, -4.5);
        ctx.lineTo(-2.5, 0);
        ctx.lineTo(-6, 4.5);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
    } else if (p.towerId === "tower_cannon") {
      const spinRot = state.animClock * 12 + (p.targetUid || 0);
      const rad = p.isUltMagma ? 9.5 : 7.2;
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.fillStyle = "rgba(251, 146, 60, 0.52)";
      ctx.beginPath();
      ctx.arc(0, 0, rad * 1.65, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      ctx.rotate(spinRot);
      ctx.fillStyle = "#7c2d12";
      ctx.strokeStyle = "#fb923c";
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(0, 0, rad, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#fde047";
      ctx.beginPath();
      ctx.arc(-rad * 0.28, -rad * 0.28, rad * 0.42, 0, Math.PI * 2);
      ctx.fill();
    } else if (p.towerId === "tower_lightning") {
      ctx.rotate(state.animClock * 18 + p.targetUid);
      ctx.globalCompositeOperation = "lighter";
      ctx.fillStyle = "rgba(129, 140, 248, 0.65)";
      ctx.beginPath();
      ctx.arc(0, 0, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#fef08a";
      ctx.beginPath();
      ctx.arc(0, 0, 5.2, 0, Math.PI * 2);
      ctx.fill();
    } else if (p.towerId === "wall_ice") {
      ctx.rotate(angle);
      const sc = 1.05 + Math.min(0.48, (p.wallTier || 0) * 0.11);
      ctx.fillStyle = "#e0f2fe";
      ctx.strokeStyle = "#0284c7";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(14 * sc, 0);
      ctx.lineTo(-4 * sc, -4.8 * sc);
      ctx.lineTo(-9 * sc, 0);
      ctx.lineTo(-4 * sc, 4.8 * sc);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (p.towerId === "wall_boulder") {
      ctx.rotate(state.animClock * 14 + p.targetUid);
      const rad = (p.isSmallPebble ? 6.5 : 9.2) * (p.rockScale || 1.0);
      ctx.fillStyle = (p.wallTier || 0) >= 3 ? "#d97706" : "#b45309";
      ctx.strokeStyle = "#451a03";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, rad, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#fde047";
      ctx.beginPath();
      ctx.arc(-rad * 0.3, -rad * 0.3, rad * 0.35, 0, Math.PI * 2);
      ctx.fill();
    } else if (p.towerId === "tower_blade") {
      ctx.rotate(state.animClock * 20 + p.targetUid);
      ctx.globalCompositeOperation = "lighter";
      ctx.strokeStyle = "#2dd4bf";
      ctx.lineWidth = 3.8;
      ctx.beginPath();
      ctx.arc(0, 0, 9.5, -1.0, 1.0);
      ctx.stroke();
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(0, 0, 7.5, -0.7, 0.7);
      ctx.stroke();
    } else if (p.towerId === "tower_poison") {
      if (p.isUltPoison) {
        // 旋转凌空翡翠毒瓶（带软木塞与玻璃高光）
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        ctx.fillStyle = "rgba(74, 222, 128, 0.45)";
        ctx.beginPath();
        ctx.arc(0, 0, 13, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        ctx.rotate(state.animClock * 11 + p.targetUid);
        ctx.fillStyle = "#22c55e";
        ctx.strokeStyle = "#581c87";
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.arc(0, 2, 7.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#d97706";
        ctx.fillRect(-2.5, -9, 5, 4);
        ctx.fillStyle = "#ecfccb";
        ctx.beginPath();
        ctx.arc(-2.6, 0, 2.5, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.rotate(angle);
        ctx.fillStyle = "#4ade80";
        ctx.strokeStyle = "#6b21a8";
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(9, 0);
        ctx.lineTo(-4, -4);
        ctx.lineTo(-2, 0);
        ctx.lineTo(-4, 4);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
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
    const alpha = Math.max(0, ptItem.life / ptItem.maxLife);
    ctx.save();
    if (ptItem.kind === "spark" || ptItem.kind === "flame" || ptItem.kind === "wind" || ptItem.kind === "shard") {
      ctx.globalCompositeOperation = "lighter";
    }
    ctx.globalAlpha = alpha;
    ctx.translate(pos.x, pos.y);
    ctx.rotate(ptItem.rot || 0);
    ctx.fillStyle = ptItem.color;
    if (ptItem.kind === "shard") {
      const sz = ptItem.size * 1.3;
      ctx.beginPath();
      ctx.moveTo(0, -sz);
      ctx.lineTo(sz * 0.65, 0);
      ctx.lineTo(0, sz);
      ctx.lineTo(-sz * 0.65, 0);
      ctx.closePath();
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.arc(0, 0, ptItem.size * (ptItem.kind === "smoke" ? 1.3 : 1), 0, Math.PI * 2);
      ctx.fill();
    }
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
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  for (const ptItem of state.popTexts) {
    const pos = gridToScreen(ptItem.x, ptItem.y);
    const lifeRatio = Math.max(0, ptItem.life / ptItem.maxLife);
    const age = 1 - lifeRatio;
    const popScale = (ptItem.priority || 1) >= 2 && age < 0.22
      ? 1 + Math.sin((age / 0.22) * Math.PI) * 0.36
      : 1;
    const fSize = (ptItem.priority || 1) >= 3 ? 14 : (ptItem.priority || 1) === 2 ? 13 : 12;
    ctx.save();
    ctx.translate(pos.x, pos.y);
    ctx.scale(popScale, popScale);
    ctx.globalAlpha = lifeRatio;
    ctx.font = `900 ${fSize}px 'PingFang SC', sans-serif`;
    ctx.strokeStyle = "#2b1a0e";
    ctx.lineWidth = 3.2;
    ctx.strokeText(ptItem.text, 0, 0);
    ctx.fillStyle = ptItem.color;
    ctx.fillText(ptItem.text, 0, 0);
    ctx.restore();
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
  if (!el) return null;
  const slot = el.closest(".draw-slot");
  if (slot && slot.dataset.drawIndex !== undefined) return Number(slot.dataset.drawIndex);
  if (el.closest("#btn-pouch-toggle")) return "pouch_btn";
  return null;
}

function toggleMinimalPause(forceState = null) {
  if (state.phase === "LORD_PICK" || state.phase === "VICTORY" || state.phase === "DEFEAT") return;
  state.paused = forceState !== null ? Boolean(forceState) : !state.paused;
  if (state.paused) {
    sound.stopBossChargeScrape();
    closeSpotPopover();
    state.pouchOpen = false;
    state.lordDetailOpen = false;
    DOM.pouchDrawer?.classList.add("hidden");
    DOM.lordDetailPop?.classList.add("hidden");
    DOM.directQuickActions?.classList.add("hidden");
  }
  DOM.pauseMiniBar.classList.toggle("hidden", !state.paused || state.helpOpen);
  syncHud();
}

function setupInputHandlers() {
  const dragThresh = () => getTuningVal("drag_threshold_px", 12);
  let suppressCanvasClick = false;
  window.addEventListener("pointerdown", () => sound.unlock(), { passive: true });

  const beginDrawPointerDown = (ev) => {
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
  };
  DOM.drawSlots.addEventListener("pointerdown", beginDrawPointerDown);
  if (DOM.directDropSlot) DOM.directDropSlot.addEventListener("pointerdown", beginDrawPointerDown);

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
      renderDrawTray();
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
        else if (targetDrawIdx === "pouch_btn" && d.drawIdx === 0) stashDirectToPouch();
        else if (typeof targetDrawIdx === "number") {
          if (state.drawTray[targetDrawIdx] === null) {
            state.drawTray[targetDrawIdx] = state.drawTray[d.drawIdx];
            state.drawTray[d.drawIdx] = null;
            state.selectedDrawIdx = null;
            sound.playPlace();
            syncHud();
          } else {
            mergeDrawSlots(d.drawIdx, targetDrawIdx);
          }
        }
      } else if (d.source === "board") {
        if (targetCell) moveOrMergeBoardUnit(d.unitUid, targetCell.r, targetCell.c);
        else if (targetDrawIdx === "pouch_btn" || (typeof targetDrawIdx === "number" && state.drawTray[targetDrawIdx] === null)) {
          stashPlacedUnitToTray(d.unitUid);
        }
      }
      renderDrawTray();
      return;
    }

    if (d.source === "draw") {
      if (state.selectedDrawIdx !== null && state.selectedDrawIdx !== d.drawIdx) {
        if (mergeDrawSlots(state.selectedDrawIdx, d.drawIdx)) return;
      }
      state.selectedDrawIdx = state.selectedDrawIdx === d.drawIdx ? null : d.drawIdx;
      closeSpotPopover();
      state.lordDetailOpen = false;
      DOM.lordDetailPop?.classList.add("hidden");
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
    renderDrawTray();
  });

  DOM.canvas.addEventListener("click", (ev) => {
    sound.unlock();
    if (suppressCanvasClick) {
      suppressCanvasClick = false;
      return;
    }
    state.lordDetailOpen = false;
    DOM.lordDetailPop?.classList.add("hidden");
    const cell = findCellAtClient(ev.clientX, ev.clientY);
    if (!cell) {
      if (state.selectedDrawIdx !== null) {
        state.selectedDrawIdx = null;
        renderDrawTray();
      }
      if (state.pouchOpen) {
        state.pouchOpen = false;
        DOM.pouchDrawer?.classList.add("hidden");
        syncHud();
      }
      closeSpotPopover();
      return;
    }
    if (state.selectedDrawIdx !== null) {
      deployDrawToCell(state.selectedDrawIdx, cell.r, cell.c);
      return;
    }
    if (state.pouchOpen) {
      state.pouchOpen = false;
      DOM.pouchDrawer?.classList.add("hidden");
      syncHud();
    }
    const unit = cell.unitUid ? findPlacedUnitByUid(cell.unitUid) : null;
    if (unit) openUnitPopover(unit);
  });

  DOM.lordStrip.addEventListener("click", (ev) => {
    ev.stopPropagation();
    sound.unlock();
    closeSpotPopover();
    state.pouchOpen = false;
    DOM.pouchDrawer?.classList.add("hidden");
    state.lordDetailOpen = !state.lordDetailOpen;
    DOM.lordDetailPop?.classList.toggle("hidden", !state.lordDetailOpen);
    syncHud();
    syncMergeDragHint();
  });

  if (DOM.btnPouchToggle) {
    DOM.btnPouchToggle.addEventListener("click", (ev) => {
      ev.stopPropagation();
      sound.unlock();
      closeSpotPopover();
      state.lordDetailOpen = false;
      DOM.lordDetailPop?.classList.add("hidden");
      state.pouchOpen = !state.pouchOpen;
      DOM.pouchDrawer?.classList.toggle("hidden", !state.pouchOpen);
      syncHud();
      renderDrawTray();
    });
  }

  if (DOM.btnPouchClose) {
    DOM.btnPouchClose.addEventListener("click", () => {
      sound.unlock();
      state.pouchOpen = false;
      DOM.pouchDrawer?.classList.add("hidden");
      syncHud();
      syncMergeDragHint();
    });
  }

  if (DOM.btnDirectToPouch) {
    DOM.btnDirectToPouch.addEventListener("click", () => {
      sound.unlock();
      stashDirectToPouch();
    });
  }

  if (DOM.btnDirectSell) {
    DOM.btnDirectSell.addEventListener("click", () => {
      sound.unlock();
      sellDrawUnit(0);
    });
  }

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
      sound.playChestOpen();
      const heroDef = getTowerDef(pk.hero_id);
      openGachaRevealModal(`${pk.title} 已开启！`, [
        { sprite: "assets/icons/ticket.svg", qtyText: `+${pk.tickets}`, label: "招募券", rarity: "purple", isUp: true },
        { sprite: heroDef.sprite, qtyText: `+${pk.hero_shards}`, label: heroDef.name, rarity: heroDef.rarity || "purple", isUp: true },
        { sprite: tpl?.sprite || "assets/shared/totem_blue.png", qtyText: "x1", label: tpl?.name || "海洋图腾", rarity: pk.totem_rarity || "blue" },
        { sprite: "assets/ui/shell_coin.png", qtyText: `+${pk.bonus_shells}`, label: "珊瑚贝壳", rarity: "orange" },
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
    sound.playGearForge();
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
    sound.playTotemMerge();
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
    bgX: 0,
    bgY: 0,
    bgW: w,
    bgH: h,
  };
}

let lastFrameTs = 0;
function loop(now) {
  if (!lastFrameTs) lastFrameTs = now;
  const rawDt = Math.min((now - lastFrameTs) / 1000, 0.05);
  lastFrameTs = now;

  if (!state.paused && state.scene === "gameplay" && state.phase !== "LORD_PICK") {
    if (state.slotSpin) advanceSlotSpin(rawDt);
    else if (state.miniSpinnerHoldTimer > 0) {
      state.miniSpinnerHoldTimer = Math.max(0, state.miniSpinnerHoldTimer - rawDt);
      if (state.miniSpinnerHoldTimer <= 0 && DOM.miniSpinnerPop) {
        DOM.miniSpinnerPop.classList.add("hidden");
      }
    }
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
  let urlScene = urlParams.get("scene");
  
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
