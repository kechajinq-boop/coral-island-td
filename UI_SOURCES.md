# 《保卫珊瑚岛》UI 调色板与开源矢量图标署名清单

## 一、统一限色板（Lospec）
- **主参考调色板**：[Resurrect 64](https://lospec.com/palette-list/resurrect-64)（作者：**Kerrie Lake**）
- **局内落地规范**：木石框体统一收敛至深墨紫棕（`#2e222f`）与橡木梯度（`#563728 -> #2e1b14`）、温羊皮衬底（`#faf0d8 / #e3cea3`）、青铜琥珀（`#f9c22b / #e6904e`）及海岛青绿/珊瑚红（`#0b8a8f / #30e1b9 / #ea4f36`），消除高饱和纯网页色与手绘插画之间的割裂感。

## 二、开源矢量图标（Game-icons.net · CC BY 3.0）
以下矢量图标均获取自 [Game-icons.net](https://game-icons.net/)，按 **CC BY 3.0** 协议统一以 Lospec 配色本地着墨保存于 `assets/icons/`，无任何外链加载：

| 图标文件 | 用途 | 原始作品与作者 | 授权协议 |
| :--- | :--- | :--- | :--- |
| `assets/icons/heart.svg` | 城墙血量 | `skoll/hearts`（**Skoll**） | CC BY 3.0 |
| `assets/icons/shield.svg` | 礁岩护盾 / 潮汐铁卫系别 | `willdabeast/round-shield`（**Willdabeast**） | CC BY 3.0 |
| `assets/icons/frost.svg` | 寒霜祭司 / 冰墙连霜 | `sbed/flake`（**sbed**） | CC BY 3.0 |
| `assets/icons/fire.svg` | 熔岩火炮 / 冰火元素 | `sbed/fire`（**sbed**） | CC BY 3.0 |
| `assets/icons/arrow.svg` | 疾风游侠 / 连弦流派 | `carl-olsen/crossbow`（**Carl Olsen**） | CC BY 3.0 |
| `assets/icons/lightning.svg` | 电鳗术士 / 感电羁绊 | `sbed/electric`（**sbed**） | CC BY 3.0 |
| `assets/icons/blade.svg` | 珊瑚剑卫 / 连斩系别 | `skoll/crescent-blade`（**Skoll**） | CC BY 3.0 |
| `assets/icons/poison.svg` | 碧毒墨章巫 | `sbed/poison`（**sbed**） | CC BY 3.0 |
| `assets/icons/coin.svg` | 银币 / 珊瑚海商 | `lorc/crown-coin`（**Lorc**） | CC BY 3.0 |
| `assets/icons/hourglass.svg` | 耗时与开战倒计时 | `lorc/hourglass`（**Lorc**） | CC BY 3.0 |
| `assets/icons/pause.svg` / `play.svg` | 局内暂停与继续 | `guard13007/pause-button`、`play-button`（**Guard13007**） | CC BY 3.0 |
| `assets/icons/sound_on.svg` / `sound_off.svg` | 音效开关与静音状态 | `skoll/sound-waves`、`hearing-disabled`（**Skoll**） | CC BY 3.0 |
| `assets/icons/boss.svg` | 首领血条与来袭警示 | `faithtoken/dragon-head`（**Faithtoken**） | CC BY 3.0 |
| `assets/icons/star.svg` / `star_ink.svg` | 关卡评星与单位星级 | `lorc/beveled-star`（**Lorc**） | CC BY 3.0 |
| `assets/icons/trophy.svg` | 试炼流派徽标 | `skoll/achievement`（**Skoll**） | CC BY 3.0 |
| `assets/icons/lock.svg` / `chest.svg` / `slot.svg` | 锁格 / 宝箱 / 抽签槽预留矢量徽标 | `skoll/combination-lock`、`skoll/open-treasure-chest`、`caro-asercion/slot-machine` | CC BY 3.0 |

## 三、方案 B 手绘九宫格透明 PNG UI 套件（`assets/ui/`）
- `tex_top_hud_ribbon.png`：顶部双贝壳碧海海浪高光丝带横幅
- `tex_cream_journal.png`：奶油暖米手账九宫格框体（含绳结、贝壳、海浪与珊瑚海星）
- `tex_jelly_cyan_frame.png`：亮天青果冻九宫格抽签机与主题卡框
- `tex_nav_wave_dock.png`：碧蓝海浪雕花大厅导航底座条
- `tex_btn_orange_candy.png`：暖橙色立体糖果主按钮
- `tex_lever_orange_wave.png`：带天青海浪水花的暖橙球形机械操纵杆
- `tex_seafoam_pocket.png`：四金铆钉薄荷海璃凹槽卡位与宝箱底座
- `tex_stage_banner.png`：奶油手账双黄圆翼关卡铭牌
- `tex_pill_ruby.png` / `tex_pill_gold.png` / `tex_pill_coral.png`：红宝石、金黄与珊瑚橙糖果质感状态/模式胶囊
