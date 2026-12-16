# 全品类通用基础美术素材库（`assets/shared-kit/`）

> **设计定位**：为 `ai-game-studio-template v1.0` 提供开箱即用、零等待复用的 **28 张商业级透明 PNG 基础视觉件**（16 枚通用系统/经济图标 + 12 枚通用棋盘障碍与反馈特效），彻底告别第 1 关切片中的“简陋几何色块与 Emoji 占位”。
> **画风基调**：2D 温暖手绘休闲手游风（清晰深色闭合描边、192×192 透明 PNG，全部通过 `scripts/asset_qa.py` 0 失败验收）。

---

## 一、素材清单（索引见 [`manifest.json`](./manifest.json)）

### 1. 通用系统与经济图标（`icons/`，16 张）
| 文件名 | 用途 | 文件名 | 用途 |
| :--- | :--- | :--- | :--- |
| `coin.png` | 金币 / 营业额 | `chest.png` | 宝箱 / 阶段大奖 |
| `diamond.png` | 钻石 / 稀有货币 | `gift.png` | 礼盒 / 新手奖励 |
| `energy.png` | 体力 / 充能闪电 | `backpack.png` | 随身背包 / 收纳袋 |
| `star.png` | 关卡通关星级 | `inbox.png` | 暂存收件箱 / 队列 |
| `heart.png` | 生命 / 好感 / 耐心 | `check.png` | 订单就绪 / 完成对勾 |
| `hourglass.png` | 倒计时 / 冷却 | `cross.png` | 取消 / 失败 / 关闭 |
| `lock.png` | 未解锁 / 区域锁 | `speaker.png` | 音效开关 |
| `key.png` | 钥匙 / 解锁机关 | `gear.png` | 设置 / 调参入口 |

### 2. 通用障碍与反馈特效（`fx/`，12 张）
| 文件名 | 用途 | 文件名 | 用途 |
| :--- | :--- | :--- | :--- |
| `cardboard_box.png` | 瓦楞纸箱障碍 | `sparkle_star.png` | 合成/拾取闪光粒子 |
| `wooden_crate.png` | 封印木箱障碍 | `max_crown.png` | 满级物品皇冠角标 |
| `cobweb.png` | 棋盘半透明蛛网罩 | `hot_steam.png` | 热气 / 烹饪升腾特效 |
| `bubble.png` | 透明七彩惊喜泡泡 | `alert_sign.png` | 濒危 / 烤糊 / 紧急预警 |
| `burn_smoke.png` | 烤糊黑烟 | `bell.png` | 高峰摇铃 / 上菜提示 |
| `combo_flame.png` | 连击热度火焰 | `thumbs_up.png` | 顾客五星好评徽章 |

---

## 二、复用优先纪律（Plan A 工作流）

1. **先查 `shared-kit/` 再画图**：凡是金币、钻石、体力、星星、箱子、蛛网、泡泡、火焰、背包、收件箱等通用件，新项目直接复制到 `项目/assets/shared/` 使用，严禁重复生图或拿 Emoji/色块糊弄。
2. **题材核心主角走「首关 2 图快切法」**：第 1 关交付给创作者试玩前，用 **1 张 9:16 场景底图 + 1 张纯色底 3×3 或 4×4 核心物件合图**，经 `scripts/cutout_and_split.py` 自动切出透明 PNG 并过 `scripts/asset_qa.py`，即可在极低成本下让首版可玩切片达到真实独立游戏视觉水准。
