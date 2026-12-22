// Auto-generated from airbate/Numerologist_skills/ziwei-doushu/references/*.md
// DO NOT EDIT BY HAND.

export const CALCULATION = `

## 说明

本文件提供本 skill 的默认排盘口径。重点原则：

- 先按安星诀排盘，再做解释。
- 对同一问题若存在民间简化说法与安星诀冲突，以安星诀为准。
- 子时换日、闰月归属、命主身主等细节若用户已有既定软件或老师口径，优先沿用并说明差异。

## 1. 天干地支与时辰

### 十天干与十二地支

- 十天干：甲、乙、丙、丁、戊、己、庚、辛、壬、癸
- 十二地支：子、丑、寅、卯、辰、巳、午、未、申、酉、戌、亥
- 阳年天干：甲、丙、戊、庚、壬
- 阴年天干：乙、丁、己、辛、癸

### 十二地支在命盘上的固定位置

\`\`\`text
      巳  午  未  申
      辰          酉
      卯          戌
      寅  丑  子  亥
\`\`\`

### 时辰对照

| 时辰 | 地支 | 时间 |
|------|------|------|
| 子时 | 子 | 23:00-00:59 |
| 丑时 | 丑 | 01:00-02:59 |
| 寅时 | 寅 | 03:00-04:59 |
| 卯时 | 卯 | 05:00-06:59 |
| 辰时 | 辰 | 07:00-08:59 |
| 巳时 | 巳 | 09:00-10:59 |
| 午时 | 午 | 11:00-12:59 |
| 未时 | 未 | 13:00-14:59 |
| 申时 | 申 | 15:00-16:59 |
| 酉时 | 酉 | 17:00-18:59 |
| 戌时 | 戌 | 19:00-20:59 |
| 亥时 | 亥 | 21:00-22:59 |

默认口径：

- 本 skill 默认把 \`23:00\` 后视为次日子时。
- 若用户已有现成命盘或明确指定沿用民用日期，则保留其口径，并说明差异来源。

## 2. 定命宫与身宫

### 命宫

口诀：

- 寅起正月，顺数至生月，逆数生时为命宫。

步骤：

1. 从寅宫起正月，顺数到出生农历月份所在宫位。
2. 以该宫位起子时，逆时针数到出生时辰，所到宫位即为命宫。

示例：

- 农历三月午时
- 寅=正月，卯=二月，辰=三月
- 从辰宫起子时逆数到午时：辰=子，卯=丑，寅=寅，丑=卯，子=辰，亥=巳，戌=午
- 所以命宫在戌

### 身宫

口诀：

- 寅起正月，顺数至生月，顺数生时为身宫。

步骤：

1. 第一段与命宫相同。
2. 从该宫位起子时，顺时针数到出生时辰，所到宫位即为身宫。

一般说明：

- 命宫看先天气质与人生主轴。
- 身宫看后天表现与发力方向。
- 身宫会与命、迁、财、官、夫妻、福德等关键宫位之一重合。

## 3. 安十二宫

命宫确定后，十二宫固定按逆时针排列：

- 命宫
- 兄弟宫
- 夫妻宫
- 子女宫
- 财帛宫
- 疾厄宫
- 迁移宫
- 交友宫（奴仆宫）
- 官禄宫（事业宫）
- 田宅宫
- 福德宫
- 父母宫

示例：若命宫在午，则

- 午=命
- 巳=兄弟
- 辰=夫妻
- 卯=子女
- 寅=财帛
- 丑=疾厄
- 子=迁移
- 亥=交友
- 戌=官禄
- 酉=田宅
- 申=福德
- 未=父母

## 4. 起寅首与宫干

起寅首用于确定各宫天干，后续会用到五行局与宫干飞化。

口诀：

- 甲己年起丙寅
- 乙庚年起戊寅
- 丙辛年起庚寅
- 丁壬年起壬寅
- 戊癸年起甲寅

步骤：

1. 先按出生年干确定寅宫起什么天干。
2. 再从寅宫开始，天干依次顺排十二宫。
3. 排完后即可得到每个宫位的干支组合。

示例：甲年生人

- 寅=丙寅
- 卯=丁卯
- 辰=戊辰
- 巳=己巳
- 午=庚午
- 未=辛未
- 申=壬申
- 酉=癸酉
- 戌=甲戌
- 亥=乙亥
- 子=丙子
- 丑=丁丑

## 5. 定五行局

本 skill 默认使用定五行局诀，不把“纳音查表”当成唯一入口。

### 取数规则

- 天干取数：
  - 甲乙=1
  - 丙丁=2
  - 戊己=3
  - 庚辛=4
  - 壬癸=5
- 地支取数：
  - 子午丑未=1
  - 寅申卯酉=2
  - 辰戌巳亥=3

### 计算方法

1. 取命宫干支的天干数与地支数相加。
2. 若结果大于 5，则反复减 5。
3. 余数对应五行：
   - 1=木三局
   - 2=金四局
   - 3=水二局
   - 4=火六局
   - 5=土五局

示例：

- 丙子：2+1=3 -> 水 -> 水二局
- 辛未：4+1=5 -> 土 -> 土五局
- 庚申：4+2=6 -> 6-5=1 -> 木 -> 木三局

## 6. 安紫微星

紫微星以出生农历日数与五行局数确定。实操上最稳妥的做法是直接查表。

### 紫微星安星表

**水二局**

| 日数 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|------|---|---|---|---|---|---|---|---|---|----|
| 紫微 | 寅 | 卯 | 辰 | 巳 | 巳 | 午 | 未 | 申 | 酉 | 酉 |

| 日数 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 |
|------|----|----|----|----|----|----|----|----|----|----|
| 紫微 | 戌 | 亥 | 子 | 丑 | 丑 | 寅 | 卯 | 辰 | 巳 | 巳 |

| 日数 | 21 | 22 | 23 | 24 | 25 | 26 | 27 | 28 | 29 | 30 |
|------|----|----|----|----|----|----|----|----|----|----|
| 紫微 | 午 | 未 | 申 | 酉 | 酉 | 戌 | 亥 | 子 | 丑 | 丑 |

**木三局**

| 日数 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|------|---|---|---|---|---|---|---|---|---|----|
| 紫微 | 辰 | 巳 | 午 | 巳 | 午 | 未 | 未 | 申 | 酉 | 申 |

| 日数 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 |
|------|----|----|----|----|----|----|----|----|----|----|
| 紫微 | 酉 | 戌 | 戌 | 亥 | 子 | 亥 | 子 | 丑 | 丑 | 寅 |

| 日数 | 21 | 22 | 23 | 24 | 25 | 26 | 27 | 28 | 29 | 30 |
|------|----|----|----|----|----|----|----|----|----|----|
| 紫微 | 卯 | 寅 | 卯 | 辰 | 辰 | 巳 | 午 | 巳 | 午 | 未 |

**金四局**

| 日数 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|------|---|---|---|---|---|---|---|---|---|----|
| 紫微 | 午 | 未 | 申 | 酉 | 午 | 未 | 申 | 酉 | 戌 | 亥 |

| 日数 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 |
|------|----|----|----|----|----|----|----|----|----|----|
| 紫微 | 子 | 丑 | 戌 | 亥 | 子 | 丑 | 寅 | 卯 | 辰 | 巳 |

| 日数 | 21 | 22 | 23 | 24 | 25 | 26 | 27 | 28 | 29 | 30 |
|------|----|----|----|----|----|----|----|----|----|----|
| 紫微 | 寅 | 卯 | 辰 | 巳 | 午 | 未 | 申 | 酉 | 午 | 未 |

**土五局**

| 日数 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|------|---|---|---|---|---|---|---|---|---|----|
| 紫微 | 申 | 酉 | 戌 | 亥 | 子 | 未 | 申 | 酉 | 戌 | 亥 |

| 日数 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 |
|------|----|----|----|----|----|----|----|----|----|----|
| 紫微 | 子 | 丑 | 寅 | 卯 | 辰 | 丑 | 寅 | 卯 | 辰 | 巳 |

| 日数 | 21 | 22 | 23 | 24 | 25 | 26 | 27 | 28 | 29 | 30 |
|------|----|----|----|----|----|----|----|----|----|----|
| 紫微 | 午 | 未 | 申 | 酉 | 戌 | 巳 | 午 | 未 | 申 | 酉 |

**火六局**

| 日数 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|------|---|---|---|---|---|---|---|---|---|----|
| 紫微 | 戌 | 亥 | 子 | 丑 | 寅 | 卯 | 申 | 酉 | 戌 | 亥 |

| 日数 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 |
|------|----|----|----|----|----|----|----|----|----|----|
| 紫微 | 子 | 丑 | 寅 | 卯 | 辰 | 巳 | 午 | 未 | 寅 | 卯 |

| 日数 | 21 | 22 | 23 | 24 | 25 | 26 | 27 | 28 | 29 | 30 |
|------|----|----|----|----|----|----|----|----|----|----|
| 紫微 | 辰 | 巳 | 午 | 未 | 申 | 酉 | 戌 | 亥 | 子 | 丑 |

## 7. 安十四主星

### 7.1 紫微星系

口诀意译：

- 紫微逆去天机
- 隔一太阳武曲
- 连去天同
- 空二宫后安廉贞

默认排法：

- 紫微在本宫
- 逆 1 宫安天机
- 再逆 2 宫安太阳
- 再逆 1 宫安武曲
- 再逆 1 宫安天同
- 再逆 3 宫安廉贞

### 7.2 天府星

这里不要使用“寅申轴对称”之类的简化说法。默认按安天府星诀处理：

- 天府以紫微为参照推移
- 不能简单理解成“永远与紫微对宫”

可直接使用下表：

| 紫微落宫 | 天府落宫 |
|----------|----------|
| 寅 | 寅 |
| 卯 | 丑 |
| 辰 | 子 |
| 巳 | 亥 |
| 午 | 戌 |
| 未 | 酉 |
| 申 | 申 |
| 酉 | 未 |
| 戌 | 午 |
| 亥 | 巳 |
| 子 | 辰 |
| 丑 | 卯 |

### 7.3 天府星系

口诀意译：

- 天府顺行太阴
- 再顺贪狼、巨门、天相、天梁、七杀
- 七杀之后空三宫，于第四色宫安破军

默认排法：

- 天府在本宫
- 顺 1 宫安太阴
- 顺 1 宫安贪狼
- 顺 1 宫安巨门
- 顺 1 宫安天相
- 顺 1 宫安天梁
- 顺 1 宫安七杀
- 再顺 4 宫安破军

### 7.4 常见主星组合校核

如果十四主星排完后，以下关系完全对不上，优先回查天府起法：

- 紫微天府同宫常见于寅、申
- 紫微贪狼同宫常见于卯、酉
- 紫微天相同宫常见于辰、戌
- 紫微七杀同宫常见于巳、亥
- 紫微破军同宫常见于丑、未

## 8. 甲级辅星

### 文昌、文曲（按时辰）

| 时辰 | 子 | 丑 | 寅 | 卯 | 辰 | 巳 | 午 | 未 | 申 | 酉 | 戌 | 亥 |
|------|----|----|----|----|----|----|----|----|----|----|----|----|
| 文昌 | 戌 | 酉 | 申 | 未 | 午 | 巳 | 辰 | 卯 | 寅 | 丑 | 子 | 亥 |
| 文曲 | 辰 | 巳 | 午 | 未 | 申 | 酉 | 戌 | 亥 | 子 | 丑 | 寅 | 卯 |

### 左辅、右弼（按月份）

| 月份 | 正月 | 二月 | 三月 | 四月 | 五月 | 六月 | 七月 | 八月 | 九月 | 十月 | 十一月 | 十二月 |
|------|------|------|------|------|------|------|------|------|------|------|--------|--------|
| 左辅 | 辰 | 巳 | 午 | 未 | 申 | 酉 | 戌 | 亥 | 子 | 丑 | 寅 | 卯 |
| 右弼 | 戌 | 酉 | 申 | 未 | 午 | 巳 | 辰 | 卯 | 寅 | 丑 | 子 | 亥 |

### 天魁、天钺（按年干）

| 年干 | 甲 | 乙 | 丙 | 丁 | 戊 | 己 | 庚 | 辛 | 壬 | 癸 |
|------|----|----|----|----|----|----|----|----|----|----|
| 天魁 | 丑 | 子 | 亥 | 酉 | 丑 | 子 | 丑 | 午 | 卯 | 卯 |
| 天钺 | 未 | 申 | 酉 | 未 | 未 | 申 | 未 | 寅 | 巳 | 巳 |

### 禄存、擎羊、陀罗（按年干）

| 年干 | 甲 | 乙 | 丙/戊 | 丁/己 | 庚 | 辛 | 壬 | 癸 |
|------|----|----|--------|--------|----|----|----|----|
| 禄存 | 寅 | 卯 | 巳 | 午 | 申 | 酉 | 亥 | 子 |
| 擎羊 | 卯 | 辰 | 午 | 未 | 酉 | 戌 | 子 | 丑 |
| 陀罗 | 丑 | 寅 | 辰 | 巳 | 未 | 申 | 戌 | 亥 |

### 火星、铃星（按年支与时辰）

起点表：

| 年支组 | 寅午戌 | 申子辰 | 巳酉丑 | 亥卯未 |
|--------|--------|--------|--------|--------|
| 火星起点 | 丑 | 寅 | 卯 | 酉 |
| 铃星起点 | 卯 | 戌 | 戌 | 戌 |

规则：

- 先按年支组找起点宫。
- 以起点宫起子时，顺时针数到出生时辰。
- 所到之宫即为火星或铃星落宫。

### 地空、地劫（按时辰）

| 时辰 | 子 | 丑 | 寅 | 卯 | 辰 | 巳 | 午 | 未 | 申 | 酉 | 戌 | 亥 |
|------|----|----|----|----|----|----|----|----|----|----|----|----|
| 地空 | 亥 | 戌 | 酉 | 申 | 未 | 午 | 巳 | 辰 | 卯 | 寅 | 丑 | 子 |
| 地劫 | 亥 | 子 | 丑 | 寅 | 卯 | 辰 | 巳 | 午 | 未 | 申 | 酉 | 戌 |

### 天马（按年支）

| 年支组 | 寅午戌 | 申子辰 | 巳酉丑 | 亥卯未 |
|--------|--------|--------|--------|--------|
| 天马 | 申 | 寅 | 亥 | 巳 |

## 9. 常用乙级星

默认按需使用：

- 天刑：正月起酉，顺行
- 天姚：正月起丑，顺行
- 红鸾：卯宫起子逆数到生年支
- 天喜：红鸾对宫
- 孤辰、寡宿：按年支三合组安
- 天哭、天虚：午宫起子，哭逆虚顺

如果用户只求简盘，可先不展开乙级星。

## 10. 大限

### 起限年龄

- 水二局：2 岁
- 木三局：3 岁
- 金四局：4 岁
- 土五局：5 岁
- 火六局：6 岁

### 顺逆规则

- 阳男、阴女：从命宫顺行
- 阴男、阳女：从命宫逆行

### 说明

- 每一宫管 10 年。
- 第一大限从起限年龄开始，到起限年龄加 9 结束。
- 用户问流年时，先定当前大限，再叠加流年四化。

## 11. 命主与身主

本 skill 默认采用以下常见口径：

### 命主星（按命宫地支）

| 命宫地支 | 子 | 丑 | 寅 | 卯 | 辰 | 巳 | 午 | 未 | 申 | 酉 | 戌 | 亥 |
|----------|----|----|----|----|----|----|----|----|----|----|----|----|
| 命主星 | 贪狼 | 巨门 | 禄存 | 文曲 | 廉贞 | 武曲 | 破军 | 武曲 | 廉贞 | 文曲 | 禄存 | 巨门 |

### 身主星（按出生年支）

| 年支 | 子 | 丑 | 寅 | 卯 | 辰 | 巳 | 午 | 未 | 申 | 酉 | 戌 | 亥 |
|------|----|----|----|----|----|----|----|----|----|----|----|----|
| 身主星 | 火星 | 天相 | 天梁 | 天同 | 文昌 | 天机 | 火星 | 天相 | 天梁 | 天同 | 文昌 | 天机 |

## 12. 排盘自检清单

排盘结束后，用下面清单复核：

- 命宫、身宫、十二宫顺序是否正确
- 起寅首后各宫宫干是否连续无误
- 五行局是否与命宫干支一致
- 紫微与天府起法是否采用了同一套口诀
- 十四主星是否完整安置，且没有重星、漏星
- 四化是否挂到真实存在的星曜上
- 大限顺逆是否与性别及年干阴阳一致

若出现明显异常，优先回查：

1. 子时是否换日
2. 农历月份是否含闰月
3. 命宫宫干是否算错
4. 天府起法是否误用了“轴对称简化说法”
`;

export const STARS = `

## 目录
1. [十四主星总览](#主星总览)
2. [十四主星详解](#主星详解)
3. [主星组合（同宫双星）](#主星组合)
4. [甲级辅星详解](#辅星详解)
5. [六煞星详解](#六煞星)
6. [星曜庙旺陷表](#庙旺陷表)

---

## 主星总览

十四主星分为北斗星系和南斗星系：

### 北斗星系（紫微星系）
| 星名 | 五行 | 阴阳 | 核心关键词 | 类比角色 |
|------|------|------|-----------|---------|
| 紫微 | 己土 | 阴 | 帝王、尊贵、统御、好面子 | 皇帝 |
| 天机 | 乙木 | 阴 | 智慧、机变、谋略、善变 | 军师 |
| 太阳 | 丙火 | 阳 | 光明、博爱、贵气、付出 | 太阳/慈父 |
| 武曲 | 辛金 | 阴 | 财星、刚毅、果断、孤克 | 财务总监 |
| 天同 | 壬水 | 阳 | 温和、享福、懒散、晚发 | 福星/小孩 |
| 廉贞 | 丙火/己土 | 阴 | 复杂、桃花、囚星、政治 | 次桃花/政客 |

### 南斗星系（天府星系）
| 星名 | 五行 | 阴阳 | 核心关键词 | 类比角色 |
|------|------|------|-----------|---------|
| 天府 | 戊土 | 阳 | 稳重、库府、保守、衣食 | 财政大臣/国库 |
| 太阴 | 癸水 | 阴 | 清秀、田宅、柔美、母亲 | 月亮/慈母 |
| 贪狼 | 甲木/癸水 | 阳 | 欲望、桃花、才艺、多变 | 交际花/艺术家 |
| 巨门 | 癸水 | 阴 | 口才、是非、暗星、分析 | 律师/评论家 |
| 天相 | 壬水 | 阳 | 辅佐、印星、衣食、随和 | 宰相/秘书长 |
| 天梁 | 戊土 | 阳 | 荫星、化解、老成、清高 | 法官/长者 |
| 七杀 | 庚金/丙火 | 阳 | 将星、冲劲、孤独、变动 | 将军/冒险家 |
| 破军 | 癸水 | 阴 | 破坏、开创、消耗、变革 | 先锋官/革命者 |

---

## 主星详解

使用方法：

- 先看星曜落宫，再看庙旺利陷。
- 再看是否有左右、魁钺、昌曲、禄马、羊陀、火铃、空劫、四化介入。
- 最后放回三方四正判断，不能只凭一句关键词断整张盘。

### 紫微星
**核心特质**：尊贵、自尊心强、领导力、好面子、需要被尊重
**优点**：气度恢宏、有领袖气质、慷慨大方、有组织能力
**缺点**：自视甚高、主观意识强、容易刚愎自用、需要被捧
**在各宫含义**：
- 命宫：天生具有领导气质，自尊心极强
- 官禄：事业格局大，适合管理层或创业
- 财帛：财运好但花费也大，讲究排场
- 夫妻：配偶条件好但要求也高
**喜搭配**：左辅、右弼、天魁、天钺（百官朝拱）
**忌搭配**：独坐无辅星则为"孤君"，力量大减

### 天机星
**核心特质**：聪明、善变、谋略、浮动、不稳定
**优点**：思维敏捷、分析力强、善于规划、适应力强
**缺点**：想太多做太少、犹豫不决、心猿意马、缺乏定力
**在各宫含义**：
- 命宫：聪明伶俐但容易想多做少
- 官禄：适合企划、策略、顾问类工作
- 财帛：财来财去快，适合流动性投资
- 夫妻：感情中多变化、多波折
**喜搭配**：天梁（机梁善谈，利文教学术）
**忌搭配**：擎羊、化忌（机变成机巧，反受其害）

### 太阳星
**核心特质**：光明正大、博爱、付出型、贵气、利他
**优点**：热情大方、乐于助人、有正义感、社交能力强
**缺点**：不聚财、付出过多、劳碌、对自己不够关注
**在各宫含义**：
- 命宫：个性开朗外向，利于公众事务
- 官禄：适合社会服务、公关、教育
- 财帛：赚钱不少但留不住，广种薄收
- 夫妻：男命利妻，女命得夫助
**特殊**：太阳在寅卯辰巳午未宫为"日出到日中"，力量递增至最强；在申酉戌亥子丑宫为"日落到日藏"，力量递减。白天生人太阳更强。

### 武曲星
**核心特质**：财星第一、刚毅果断、实干、孤克、不善言辞
**优点**：执行力极强、财运好、做事干脆、意志坚定
**缺点**：性格孤僻、缺乏人情味、说话直接伤人、感情生活不顺
**在各宫含义**：
- 命宫：刚直务实，适合金融财经
- 官禄：财经、银行、军警、技术领域
- 财帛：正财运极佳，善于理财
- 夫妻：感情较为严肃，婚姻需要磨合
**喜搭配**：天府（武府同宫，财库充盈）
**忌搭配**：破军、化忌（武破之象，先破后成）

### 天同星
**核心特质**：福星、温和、享受、懒散、晚发、先苦后甜
**优点**：性格温和、与人为善、有福气、不争不抢
**缺点**：缺乏上进心、依赖性强、遇事退缩、办事拖拉
**在各宫含义**：
- 命宫：好好先生/小姐，人缘好但缺乏魄力
- 官禄：不太有企图心，适合稳定工作
- 财帛：有福可享但不太会赚大钱
- 夫妻：感情温馨但可能缺乏激情
**特殊**：天同化忌反而可以激发斗志，属于"逆境成才"型

### 廉贞星
**核心特质**：复杂多面、政治手腕、次桃花、囚星、情绪化
**优点**：精明能干、应变能力强、善于交际、感受力强
**缺点**：情绪波动大、固执己见、容易走极端、桃花是非多
**在各宫含义**：
- 命宫：性格复杂多面，爱恨分明
- 官禄：适合政治、公关、演艺、法律
- 财帛：财运起伏大，投机性强
- 夫妻：感情热烈但波折多
**特殊**：廉贞在官禄为正桃花（事业桃花），在命宫子午位独坐称"廉贞独坐清白"

### 天府星
**核心特质**：稳重可靠、国库、保守、衣食无忧、守成
**优点**：稳健踏实、有安全感、生活品质好、善于守成
**缺点**：过于保守、缺乏开创精神、可能小气、不够冒险
**在各宫含义**：
- 命宫：稳重有度，天生有安定感
- 官禄：适合管理、财务、库房类工作
- 财帛：守财有方，理财能力强
- 夫妻：婚姻稳定，配偶持家
**关键**：天府被称为"令星"，其力量受对宫和夹宫影响大——对宫有吉星则天府更稳，对宫有煞星则"府库空露"

### 太阴星
**核心特质**：柔美、田宅、母亲/妻子、清秀、内敛
**优点**：细腻温柔、有审美感、善理家务、田宅运好
**缺点**：多愁善感、优柔寡断、容易胡思乱想、缺乏魄力
**在各宫含义**：
- 命宫：性格温柔内敛，男命主得女贵人
- 官禄：适合艺术、设计、房产
- 财帛：不动产运好，积蓄能力强
- 夫妻：男命主配偶温柔，女命重感情
**特殊**：太阴与太阳相反，在申酉戌亥子丑宫为"月升到月满"，力量递增；在寅卯辰巳午未宫力量递减。夜间生人太阴更强。

### 贪狼星
**核心特质**：欲望、桃花、才艺、社交、多才多艺、好奇心
**优点**：才华横溢、社交能力极强、多才多艺、适应力强
**缺点**：欲望太多、沉迷享乐、不够专注、桃花问题
**在各宫含义**：
- 命宫：多才多艺、交际广泛、人生经历丰富
- 官禄：适合演艺、公关、销售、创意行业
- 财帛：偏财运好但花费也大
- 夫妻：桃花多，感情丰富但复杂
**特殊**：贪狼遇火星或铃星（火贪格/铃贪格）反而是大吉格局，主突发横财

### 巨门星
**核心特质**：口才、是非、暗星、分析能力、疑心
**优点**：口才极佳、分析能力强、善于研究、洞察力强
**缺点**：是非多、猜疑心重、人际关系紧张、容易吃暗亏
**在各宫含义**：
- 命宫：口才好但容易招惹是非
- 官禄：适合律师、教师、主播、研究
- 财帛：靠口才和专业知识赚钱
- 夫妻：婚姻中口角多
**特殊**：巨门化禄为"石中隐玉"，化忌则是非加倍；巨门在子午宫独坐（"石中隐玉格"）力量最佳

### 天相星
**核心特质**：辅佐、印星、衣食、随和、注重外表
**优点**：协调能力强、注重礼仪、善于辅佐、有品味
**缺点**：缺乏主见、依赖性强、过于在意外在、不够独立
**在各宫含义**：
- 命宫：温文尔雅、注重形象、善于社交
- 官禄：适合秘书、行政、外交
- 财帛：有财但需要依托平台
- 夫妻：重视婚姻品质
**关键**：天相受夹宫影响极大——被吉星夹（财荫夹印）则大吉，被煞星夹（刑忌夹印）则大凶

### 天梁星
**核心特质**：荫星、化解灾厄、清高、老成持重、孤独
**优点**：逢凶化吉、正义感强、关怀他人、稳重大气
**缺点**：过于清高、不食人间烟火、好为人师、感情淡薄
**在各宫含义**：
- 命宫：有化解灾厄的能力，适合公益
- 官禄：适合医疗、法律、宗教、公益
- 财帛：不太重视物质，清廉之象
- 夫妻：婚姻中不够浪漫
**特殊**：天梁在午宫独坐为"日月并明"（与太阳同宫或对宫），大吉

### 七杀星
**核心特质**：将星、冲劲十足、孤独、变动、开拓
**优点**：魄力十足、勇于开创、执行力强、不畏困难
**缺点**：性格孤傲、人际关系差、太过激进、缺乏耐心
**在各宫含义**：
- 命宫：人生起伏大，大起大落
- 官禄：适合军警、开创性事业、竞技
- 财帛：能赚大钱也能亏大钱
- 夫妻：婚姻波动大
**特殊**：七杀与紫微同宫（紫杀格），帝王驭将，格局极高

### 破军星
**核心特质**：破坏与重建、先锋、消耗、变革、不安定
**优点**：开创力极强、勇于变革、不拘一格、适应变化
**缺点**：破坏性强、不够稳定、浪费资源、喜新厌旧
**在各宫含义**：
- 命宫：一生多变动，破旧立新
- 官禄：适合开创性行业、科研、改革
- 财帛：财来财去快，消耗性大
- 夫妻：婚姻变动大
**提示**：破军不只代表“破”，也代表重组、转型、换赛道。解释时一定连同三方四正、化忌与财官结构一起看。

---

## 主星组合

这部分只作为**排盘完成后的组合标签**，不作为反推排盘的背表。

使用原则：

- 先按 \`calculation.md\` 排出十四主星。
- 再确认命宫实际落到哪组主星。
- 不要因为“想判断某个格局”而回头改主星位置。

常见命宫主星组合名称如下：

### 紫微系

- 紫微独坐
- 紫微天府
- 紫微贪狼
- 紫微天相
- 紫微七杀
- 紫微破军

### 天机系

- 天机独坐
- 天机太阴
- 天机巨门
- 天机天梁

### 太阳系

- 太阳独坐
- 太阳太阴
- 太阳巨门
- 太阳天梁

### 武曲系

- 武曲独坐
- 武曲天府
- 武曲贪狼
- 武曲天相
- 武曲七杀
- 武曲破军

### 天同系

- 天同独坐
- 天同太阴
- 天同巨门
- 天同天梁

### 廉贞系

- 廉贞独坐
- 廉贞天府
- 廉贞贪狼
- 廉贞天相
- 廉贞七杀
- 廉贞破军

说明：

- 同一个组合，层次高低不由名字决定，而由庙旺、吉煞、四化、三方四正共同决定。
- 例如“紫杀”可以是大格局，也可以是高波动结构；“机巨”可以是口才与洞察，也可以是纠结与是非。
- 如果组合名称和实际排盘不一致，以实际排盘为准。

---

## 辅星详解

### 吉星（六吉星）

| 星名 | 五行 | 核心特质 | 在命宫含义 |
|------|------|---------|-----------|
| 文昌 | 辛金 | 正统学问、科甲功名、文书 | 聪慧好学、学历高、表达好 |
| 文曲 | 癸水 | 才艺、异路功名、口才 | 多才多艺、偏才、有文艺天赋 |
| 左辅 | 戊土 | 助力、贵人、善良 | 人缘好、有贵人帮、做事有助力 |
| 右弼 | 癸水 | 助力、贵人、随和 | 同上，但更柔和 |
| 天魁 | 丙火 | 阳贵人（男贵人）、科甲 | 遇难有人帮，考试运好 |
| 天钺 | 丁火 | 阴贵人（女贵人）、阴助 | 暗中有贵人相助 |

### 禄马相关

| 星名 | 五行 | 核心特质 | 在命宫含义 |
|------|------|---------|-----------|
| 禄存 | 己土 | 正财禄、稳定收入、孤独 | 有财运但有孤独感，两侧必有擎羊陀罗 |
| 天马 | 火 | 驿马、奔波、变动 | 人生多变动、出行多 |

禄存+天马同宫或三合 = "禄马交驰"，主发财

---

## 六煞星

| 星名 | 五行 | 核心特质 | 在命宫含义 |
|------|------|---------|-----------|
| 擎羊 | 庚金 | 刑伤、是非、刚烈 | 个性刚强、争斗、容易受伤 |
| 陀罗 | 辛金 | 拖延、纠缠、暗耗 | 做事拖拉、暗中消耗、纠结 |
| 火星 | 丙火 | 急躁、暴烈、突发 | 性急、脾气暴、但遇贪狼反成吉格 |
| 铃星 | 丁火 | 阴火、暗燃、隐患 | 心火暗烧、表面平静内心焦虑 |
| 地空 | 火 | 空虚、落空、创意 | 想法独特但不切实际，有哲学宗教缘分 |
| 地劫 | 火 | 劫夺、损失、灵感 | 财物损失，但有灵感和直觉 |

煞星不全是凶——在特定组合中反而成为催化剂。关键看搭配。

---

## 庙旺陷表

### 十四主星庙旺利平陷

（庙=5, 旺=4, 得地=3, 利=2, 平=1, 不得地=0, 落陷=-1）

| 主星 | 子 | 丑 | 寅 | 卯 | 辰 | 巳 | 午 | 未 | 申 | 酉 | 戌 | 亥 |
|------|---|---|---|---|---|---|---|---|---|---|---|---|
| 紫微 | 旺 | 落陷 | 庙 | 平 | 得地 | 得地 | 庙 | 落陷 | 庙 | 平 | 得地 | 得地 |
| 天机 | 庙 | 得地 | 庙 | 旺 | 平 | 落陷 | 庙 | 得地 | 庙 | 旺 | 平 | 落陷 |
| 太阳 | 落陷 | 不得地 | 旺 | 庙 | 旺 | 庙 | 庙 | 得地 | 得地 | 落陷 | 落陷 | 落陷 |
| 武曲 | 旺 | 庙 | 得地 | 利 | 庙 | 平 | 旺 | 庙 | 得地 | 利 | 庙 | 平 |
| 天同 | 旺 | 不得地 | 落陷 | 平 | 庙 | 落陷 | 落陷 | 不得地 | 落陷 | 平 | 庙 | 落陷 |
| 廉贞 | 庙 | 平 | 落陷 | 落陷 | 得地 | 旺 | 庙 | 平 | 落陷 | 落陷 | 得地 | 旺 |
| 天府 | 旺 | 得地 | 庙 | 得地 | 庙 | 旺 | 庙 | 得地 | 庙 | 得地 | 庙 | 旺 |
| 太阴 | 庙 | 庙 | 得地 | 落陷 | 落陷 | 落陷 | 落陷 | 不得地 | 得地 | 旺 | 庙 | 庙 |
| 贪狼 | 旺 | 庙 | 平 | 庙 | 落陷 | 旺 | 旺 | 庙 | 平 | 庙 | 落陷 | 旺 |
| 巨门 | 旺 | 不得地 | 庙 | 庙 | 落陷 | 庙 | 旺 | 不得地 | 庙 | 庙 | 落陷 | 庙 |
| 天相 | 庙 | 落陷 | 得地 | 庙 | 旺 | 利 | 庙 | 落陷 | 得地 | 庙 | 旺 | 利 |
| 天梁 | 庙 | 旺 | 落陷 | 庙 | 庙 | 旺 | 庙 | 旺 | 落陷 | 庙 | 庙 | 旺 |
| 七杀 | 旺 | 庙 | 庙 | 旺 | 平 | 庙 | 旺 | 庙 | 庙 | 旺 | 平 | 庙 |
| 破军 | 旺 | 庙 | 落陷 | 平 | 平 | 旺 | 旺 | 庙 | 落陷 | 平 | 平 | 旺 |

注意：不同流派的庙旺陷表略有差异，以上为三合派常用版本。实际论盘时应结合整体格局综合判断，不可单以庙陷定吉凶。

### 庙旺陷的实际影响
- **庙旺**：星曜优点充分发挥，缺点被压制，遇煞也能化解
- **得地/利**：正常发挥，遇吉加吉，遇凶则有波折
- **平**：力量不足，需要辅星帮扶
- **落陷**：缺点暴露，优点难以发挥，遇煞雪上加霜，但如果化禄化权可以补救
`;

export const SIHUA = `

## 目录
1. [四化基础概念](#基础概念)
2. [各年干四化表](#四化表)
3. [四化入十二宫详解](#四化入宫)
4. [大限四化与流年四化](#运限四化)
5. [四化飞星进阶](#飞星进阶)

---

## 基础概念

四化是紫微斗数中最重要的动态机制，代表星曜受到天干的影响而产生质变。

### 四化含义

| 四化 | 符号 | 五行 | 核心含义 | 类比 |
|------|------|------|---------|------|
| 化禄 | 禄 | 土 | 财禄、顺利、增加、得到 | 收入增加、机会来临 |
| 化权 | 权 | 木 | 权力、掌控、努力、竞争 | 升职加权、主动争取 |
| 化科 | 科 | 水 | 名声、贵人、科甲、平顺 | 声名远播、逢凶化吉 |
| 化忌 | 忌 | 水 | 纠缠、执着、不顺、损失 | 困扰、挫折、放不下 |

### 四化的层次
- **生年四化（本命四化）**：影响一生，为先天格局的一部分
- **大限四化**：影响十年，以大限宫干飞四化
- **流年四化**：影响一年，以流年天干飞四化
- **流月/流日四化**：更细的推演，用法相同

### 重要原则
- 化禄、化权、化科为三吉化，化忌为凶化
- 化忌不一定全凶，要看忌入何宫、忌何星
- 同一颗星同时化禄又化忌（不同层次），代表该领域有得有失
- 双化禄、双化权会加强效果，双化忌则问题加倍

---

## 四化表

### 生年四化（以出生年天干查表）

| 年干 | 化禄 | 化权 | 化科 | 化忌 |
|------|------|------|------|------|
| 甲 | 廉贞 | 破军 | 武曲 | 太阳 |
| 乙 | 天机 | 天梁 | 紫微 | 太阴 |
| 丙 | 天同 | 天机 | 文昌 | 廉贞 |
| 丁 | 太阴 | 天同 | 天机 | 巨门 |
| 戊 | 贪狼 | 太阴 | 右弼 | 天机 |
| 己 | 武曲 | 贪狼 | 天梁 | 文曲 |
| 庚 | 太阳 | 武曲 | 太阴 | 天同 |
| 辛 | 巨门 | 太阳 | 文曲 | 文昌 |
| 壬 | 天梁 | 紫微 | 左辅 | 武曲 |
| 癸 | 破军 | 巨门 | 太阴 | 贪狼 |

此表为三合派标准四化表，不同流派可能略有差异（主要差异在化科星上）。

---

## 四化入宫

### 化禄入各宫

| 宫位 | 含义 |
|------|------|
| 命宫 | 一生多福禄，个性乐观，人缘好 |
| 兄弟 | 与兄弟姐妹感情好，手足有助力 |
| 夫妻 | 感情顺利，配偶带财或有助力 |
| 子女 | 子女有出息，桃花运好，投资运佳 |
| 财帛 | 财运亨通，赚钱容易，正财丰厚 |
| 疾厄 | 身体底子好，有口福享受 |
| 迁移 | 出外有贵人，外出发展好 |
| 交友 | 朋友多且有助，下属得力 |
| 官禄 | 事业顺利，工作有成就感 |
| 田宅 | 不动产运好，居家环境佳 |
| 福德 | 精神愉快，兴趣广泛，享福 |
| 父母 | 父母有助力，长辈缘好，学业好 |

### 化权入各宫

| 宫位 | 含义 |
|------|------|
| 命宫 | 个性强势，有主见，领导力强 |
| 兄弟 | 在兄弟中有话语权，手足关系需要协调 |
| 夫妻 | 配偶能干但强势，婚姻中有权力角力 |
| 子女 | 子女个性强，自己对子女有掌控欲 |
| 财帛 | 通过努力赚钱，理财能力强 |
| 疾厄 | 身体硬朗但容易逞强 |
| 迁移 | 在外有影响力，社会地位高 |
| 交友 | 在朋友中有领导地位 |
| 官禄 | 事业上有实权，掌管实务 |
| 田宅 | 对家庭事务有掌控权 |
| 福德 | 精神世界强大，有自主性 |
| 父母 | 父母强势或自己孝顺有力 |

### 化科入各宫

| 宫位 | 含义 |
|------|------|
| 命宫 | 为人斯文有气质，有贵人运 |
| 兄弟 | 兄弟中有读书人或名声好的 |
| 夫妻 | 配偶有气质涵养 |
| 子女 | 子女聪慧好学 |
| 财帛 | 以名气赚钱，财运平顺 |
| 疾厄 | 小病能化解，有贵人医 |
| 迁移 | 出外有名声，社交得体 |
| 交友 | 朋友素质好，社交圈层高 |
| 官禄 | 事业有声望，名声好 |
| 田宅 | 住所环境雅致 |
| 福德 | 精神生活丰富，有文化品味 |
| 父母 | 父母有文化，自己学业运好 |

### 化忌入各宫

| 宫位 | 含义 |
|------|------|
| 命宫 | 人生多烦恼，容易钻牛角尖，但也代表执着认真 |
| 兄弟 | 与兄弟有嫌隙，手足缘薄 |
| 夫妻 | 感情波折多，婚姻有考验，但也代表在意 |
| 子女 | 为子女操心多，或子女运需注意 |
| 财帛 | 财运有阻碍，容易破财或财来财去 |
| 疾厄 | 身体某方面需要注意，健康课题 |
| 迁移 | 出门不太顺利，在外辛苦 |
| 交友 | 朋友可能带来困扰，识人需谨慎 |
| 官禄 | 事业多波折，工作压力大，但也代表用心 |
| 田宅 | 不动产运需注意，居家不够安宁 |
| 福德 | 内心容易焦虑不安，精神层面的课题 |
| 父母 | 与父母缘分需经营，或长辈关系有摩擦 |

### 化忌的深层理解
化忌不全是凶——它代表"在意""执着""课题"：
- 化忌入夫妻：很在意感情，因为在意所以纠结
- 化忌入官禄：非常重视事业，因为重视所以压力大
- 化忌可以理解为"这辈子的功课"，是需要去修炼和成长的领域

---

## 运限四化

### 大限四化
以大限所在宫位的天干飞四化，叠加在本命盘上分析。

**大限四化的读法**：
1. 找到当前大限的宫位天干
2. 用该天干查四化表
3. 看四化分别飞入本命盘的哪些宫位
4. 与本命四化叠加分析

**叠加效应**：
| 组合 | 含义 |
|------|------|
| 本命化禄 + 大限化禄 | 双禄临门，该领域大发 |
| 本命化禄 + 大限化忌 | 禄忌交战，先好后坏或有得有失 |
| 本命化忌 + 大限化忌 | 双忌叠加，该领域压力极大 |
| 本命化忌 + 大限化禄 | 忌处逢禄，困境中有转机 |
| 本命化权 + 大限化权 | 双权，该领域权力极大但也有争斗 |
| 本命化科 + 大限化科 | 双科，名气大增 |

### 流年四化
以流年天干飞四化，叠加在大限和本命盘上。

流年命宫的确定：流年地支所在的宫位即为流年命宫，其余十一宫按逆时针排列。

### 三层四化综合分析步骤
1. 先看本命四化定先天格局
2. 叠加大限四化看十年运势
3. 再叠加流年四化看当年状况
4. 重点关注三层四化是否集中在同一宫位——集中之处必是该年焦点

---

## 飞星进阶

### 宫干飞四化（飞星派核心技法）

飞星派的精髓在于：不仅看生年四化，还关注每个宫位的宫干所飞出的四化落入哪些宫位，由此建立宫位之间的因果关系。

**基本操作**：
1. 取某宫的天干
2. 用该天干查四化表
3. 看四化飞入哪些宫位
4. 分析"源宫"与"落宫"的关系

**举例**：
如果夫妻宫天干为甲，甲年四化为：廉贞化禄、破军化权、武曲化科、太阳化忌。
找到这四颗星分别在盘中的位置，就知道夫妻宫的"能量"飞到了哪里。

**常用飞星断语**：
- A宫飞禄入B宫 → A的资源和善意给了B
- A宫飞忌入B宫 → A给B带来困扰或在B方面有执念
- A宫飞忌冲B宫（忌入B的对宫）→ A对B有破坏力
- 自化禄（A宫飞禄回到A宫）→ A宫内部自行生财
- 自化忌（A宫飞忌回到A宫）→ A宫自我纠结消耗

### 化忌追踪法
在一个盘中追踪化忌的走向是飞星派的核心断法：
1. 生年忌入何宫 → 先天课题所在
2. 大限忌入何宫 → 这十年的课题
3. 流年忌入何宫 → 今年的课题
4. 若三层忌都指向同一宫 → 该领域今年压力极大，需要特别注意
5. 若忌入某宫又冲对宫 → 对宫领域受到间接影响

### 禄忌对冲
化禄所在宫位与化忌所在宫位如果是对宫关系，形成"禄忌对冲"：
- 代表该轴线上有明显的矛盾和拉扯
- 比如禄在官禄忌在夫妻 → 事业和家庭之间的矛盾
- 禄在财帛忌在福德 → 赚到钱但精神压力大
`;

export const PATTERNS = `

## 使用原则

本文件只用于**排盘完成后的结构总结**，不用于反推主星位置。

使用顺序必须是：

1. 先按 \`calculation.md\` 排出主星、辅星、四化、大限。
2. 再核对命宫及三方四正的真实结构。
3. 最后才判断是否接近某个格局名称。

如果格局名和实际盘面冲突，以实际盘面为准。

## 判断要点

判断格局时，至少同时看：

- 命宫及命宫三方四正
- 主星是否庙旺得地
- 吉星是否加会
- 煞星与化忌是否破格
- 本命四化是否增色或减色

格局是总结性的标签，不是铁律，也不应该替代逐宫分析。

## 常见吉格

### 1. 紫府同宫

- 核心结构：紫微与天府同宫
- 常见意义：权柄、资源、稳定性兼具
- 观察重点：是否有左右、魁钺、昌曲加会；是否被煞忌冲破

### 2. 紫杀同宫

- 核心结构：紫微与七杀同宫
- 常见意义：魄力大、敢担事、适合带队或开创
- 观察重点：若吉多则成大气魄，煞重则易走极端

### 3. 武府同宫

- 核心结构：武曲与天府同宫
- 常见意义：理财、守成、资源管理能力强
- 观察重点：更适合稳健积累型财富结构

### 4. 日月并明

- 核心结构：太阳与太阴同在较佳位置，且命宫三方四正得力
- 常见意义：阴阳协调，名望与生活质量兼顾
- 观察重点：不要只看日月本身，还要看其三方是否有煞忌

### 5. 日照雷门

- 核心结构：太阳与巨门同度或形成强联系，且太阳得势
- 常见意义：口才、表达、传播、公众影响力突出
- 观察重点：若巨门、太阳再遇化忌，是非也会同步加重

### 6. 阳梁昌禄

- 核心结构：太阳、天梁、文昌/化科、禄存/化禄形成会照
- 常见意义：利学术、考试、公职、名誉体系
- 观察重点：适合放在官禄、命宫三方四正整体判断

### 7. 机月同梁

- 核心结构：天机、太阴、天同、天梁分布于命宫三方四正
- 常见意义：温和、聪明、规划型、系统型发展
- 观察重点：是整体结构格，不是单一同宫格

### 8. 火贪格 / 铃贪格

- 核心结构：贪狼与火星或铃星形成关键同度/会照
- 常见意义：爆发力、舞台感、机会来得快
- 观察重点：吉时可突然起势，失衡时也容易骤起骤落

### 9. 禄马交驰

- 核心结构：禄存与天马同宫或在命宫三方四正形成强联系
- 常见意义：因流动、出差、外部机会而得财
- 观察重点：常见于“动中求财”的结构

### 10. 三奇加会

- 核心结构：化禄、化权、化科集中于命宫三方四正
- 常见意义：资源、执行、名声同时发力
- 观察重点：三吉化同在不等于无代价，仍要看是否见煞忌

### 11. 双禄朝垣

- 核心结构：禄存与化禄同时加会命宫三方四正
- 常见意义：财禄条件较佳，资源兑现力强
- 观察重点：若见空劫、化忌，常变成“有财路但难守”

## 常见课题型结构

### 12. 命无正曜

- 核心结构：命宫无十四主星
- 常见意义：更受对宫与三方四正牵引
- 判断方法：重点看对宫主星、三方四正、辅星与四化

### 13. 羊陀夹命

- 核心结构：擎羊、陀罗分居命宫两侧或强力夹制命宫
- 常见意义：有压力、阻滞、磨损感，但也会逼出执行力
- 观察重点：若主星强且吉化得力，可把压力转为行动力

### 14. 空劫夹命

- 核心结构：地空、地劫夹命或重压命宫三方
- 常见意义：现实感、资源感、稳定感较弱；思维可能很跳脱
- 观察重点：物质层面不稳时，反而可能在创意、哲思、宗教、艺术上有表现

### 15. 巨机化忌

- 核心结构：巨门或天机化忌落命宫、官禄宫，或强冲命宫三方
- 常见意义：想法多、纠结重、口舌多、判断成本高
- 观察重点：化忌不只代表坏，也代表特别在意与容易卡住

### 16. 廉贞七杀

- 核心结构：廉贞与七杀形成强同度/会照
- 常见意义：人生起伏大，进取心与风险承受并存
- 观察重点：吉多则成开创力，煞重则易走剧烈波动

### 17. 刑忌夹印

- 核心结构：天相受刑煞与化忌夹制
- 常见意义：名声、事业、评价体系容易承压
- 观察重点：适合结合官禄、迁移、命宫一起看

### 18. 杀破狼

- 核心结构：七杀、破军、贪狼在命宫三方四正成系统分布
- 常见意义：强变动、强开创、不安于现状
- 观察重点：它不是天然凶格，更像“高波动、高开创”的人生结构

## 成格与破格

### 更接近成格的情况

- 主星庙旺得地
- 命宫三方四正协调
- 吉星、吉化成系统会照
- 现实议题能通过结构互补得到承托

### 容易破格的情况

- 主星落陷且无承托
- 六煞与化忌集中压入同一重点领域
- 只有格局名好看，但三方四正实际很散
- 命宫看似强，财官迁福其余三方却明显拖后腿

## 使用建议

- 格局只做“总结句”，不要替代逐宫分析。
- 先解释结构，再给格局名，用户更容易听懂也更不容易被误导。
- 如果盘面只“近似某格”，直接说“接近”“带有某格意味”，不要硬判成格。
`;

export const CONG_TAM_FRAMEWORK = `

> Bản rút gọn từ \`toan-thu-vn.md\` (Tử Vi Đẩu Số Toàn Thư, bản Vũ Tài Lục): nguyên tắc luận, cách xét sát tinh và bại tinh, phân loại năm, và quy trình trả lời 5 nhóm câu hỏi của người xem. Mục tiêu: chỉ ra ưu điểm để phát huy và khuyết điểm để sửa, mỗi ý đều dẫn sao và cung làm bằng chứng. Lá số luôn lấy từ script hoặc lá số người xem gửi.

## Nguồn và tinh thần luận giải

Cẩm nang này rút từ *Tử Vi Đẩu Số Toàn Thư* của Hi Di Trần Đoàn (bản dịch và bình chú của Vũ Tài Lục, 170 trang), có đối chiếu phú nôm Việt Nam mà sách dẫn lại. Mục đích là cho người thầy một bộ quy tắc đọc lá số nhất quán, để chỉ ra ưu điểm cần phát huy và khuyết điểm cần sửa, thay vì phán tốt xấu chung chung.

Các nguyên tắc của người thầy công tâm:

1. **Vị trí quyết định hơn bản chất sao.** Sách viết: “Cát tinh nhập miếu tắc vi cát, hung tinh thất địa tắc vi hung”. Sao xấu ở miếu địa là “hư hung”, có thể biến hung thành cát; sao tốt ở hãm địa là “hư cát”, có thể biến cát thành hung.
2. **Không luận một sao lẻ.** Luôn đọc bản cung, cung xung chiếu, hai cung tam hợp và hai cung giáp. “Bạn hư chủ hỏng”: sao đi kèm quan trọng ngang sao chủ.
3. **Tính sinh ra mệnh.** Sách nhấn mạnh “tính thế nào, mệnh sẽ do tính mà thành”. Vì vậy mỗi nhận định về sao phải dịch thành một thói quen hoặc xu hướng hành vi mà người xem có thể điều chỉnh.
4. **Hung tinh đắc cách vẫn thành công, nhưng con đường khác.** Người nhiều cát tinh lên chậm mà chắc; người nhiều hung tinh đắc cách “phát dã như lôi” nhưng phải vượt nhiều hiểm nguy. Nói rõ cái giá, không chỉ nói kết quả.
5. **Làm dịu lời phú cổ.** Phú cổ hay dùng những chữ như “yểu”, “hạ tiện”, “dâm”, “khắc chồng”. Người thầy chuyển chúng thành mức độ rủi ro và hành vi cần phòng, không phán số phận, không thay cho tư vấn y tế, pháp lý hay tài chính.
6. **Luôn nói cả hai mặt.** Mỗi kết luận có một ưu điểm để dựa vào, một điểm yếu để sửa, và một việc cụ thể nên làm.
7. **Đọc sao trước, kết luận sau.** Mọi nhận định phải đi từ sao và cung đến kết luận về con người. Thông tin người xem tự kể (nghề đang làm, ngoại ngữ, tính cách tự nhận, hoàn cảnh) không được dùng làm tiền đề để luận ngược. Nếu sao trùng với điều người xem kể, chỉ nêu điều đó sau kết luận, như một phần đối chiếu. Không nhắc lại điều người xem đã nói như thể lá số "tiết lộ" ra.
8. **Mỗi lá số là độc nhất.** Không dùng đoạn văn mẫu. Mỗi kết luận phải chỉ ra tổ hợp sao riêng của lá số đó (sao đồng cung, xung chiếu, tam hợp, giáp cung, Tứ Hóa và phi hóa) và giải thích vì sao tổ hợp này khác các lá số có cùng chính tinh.
9. **Miếu, vượng, đắc, hãm chỉ là một yếu tố.** Trọng tâm là điểm sáng và điểm tối của từng cung qua sao đồng cung, xung chiếu, tam phương tứ chính và các bộ sao (Tứ Linh, Tuế Hổ Phù, Tang Điếu, Song Hao, Sát Phá Tham, Khôi Việt, Xương Khúc, Tả Hữu…).
10. **Cụ thể hóa vào đời sống hiện đại.** Với mỗi cung chính, nêu ngành nghề, vị trí công việc, mô hình kinh doanh và tình huống thực tế mà các sao chỉ tới, trong bối cảnh hôm nay (thương mại điện tử, xuất nhập khẩu, sàn giao dịch, livestream, tư vấn, tài chính cá nhân…). Mỗi tình huống ghi kèm sao gây ra nó. Xếp hạng ngành nghề theo mức độ hợp và nêu ngành nên tránh.
11. **Giọng văn thâm tình, thẳng thắn.** Viết như một người xem số lâu năm, nhân hậu, muốn dẫn người xem đến cuộc sống tốt nhất với hoàn cảnh riêng của họ. Nói thẳng điểm tối, không khen cho vui, nhưng luôn kèm cách đi qua; với đường công danh thì động viên nhiều hơn. Gọi người xem là "bạn", không xưng "thầy" và "con".

Sách tự thừa nhận Tử Vi “lý tản mạn, không có nguyên tắc nhất định” như Tử Bình, nên chỗ bám chắc nhất là các câu phú và định lý làm sẵn. Cẩm nang giữ nguyên các câu phú quan trọng (in nghiêng) kèm lời giải thích hiện đại.

## Sát tinh và bại tinh

Sát tinh không mặc nhiên là xấu. Toàn Thư viết *Kình Đà Hỏa Linh, phùng cát phát tài, ngộ hung tắc kỵ*: gặp sao tốt thì phát tài, gặp sao xấu mới đại kỵ. Câu hỏi đúng không phải “có sát hay không” mà là “sát đang đắc hay hãm, và có ai chế ngự nó”.

### Bảng đắc hãm của lục sát và các hung tinh chính

| Sao | Hóa khí | Đắc / miếu | Hãm | Đắc thì | Hãm thì |
|---|---|---|---|---|---|
| Kình Dương (Kim) | Hình | Thìn, Tuất, Sửu, Mùi; vượng Tí, Hợi, Thân | Mão, Dậu, Tị, Ngọ (Ngọ nặng nhất) | Quả quyết, cơ mưu, hiếu dũng ưa quyền | Thô bạo, cô độc, “chịu ân trả oán”, dễ thương tích |
| Đà La (Kim) | Kỵ | Thìn, Tuất, Sửu, Mùi | Dần, Thân, Tị, Hợi, Mão, Dậu | Hợp nghề võ, phát vận nhanh | Âm thầm, lì, “phá cũng phá ngang”, khóc thầm |
| Hỏa Tinh | Sát thần | Dần, Ngọ, Tuất (phái Việt thêm Tí, Mão) | Hợi | Cương cường xuất chúng, đại phát cuối trung niên | Nóng nảy, tai nạn lửa, khắc người thân |
| Linh Tinh | Sát thần | Như Hỏa Tinh |  | Uy nghiêm, có danh | Cô bần, lầm lì, họa kéo dài |
| Địa Không / Thiên Không | Không vong | Phái Việt: Dần, Thân, Tị, Hợi | Còn lại | Tài hoa, cơ mưu quyền biến, ý tưởng lạ | Phá tài, mất trắng, ảo tưởng |
| Địa Kiếp | Kiếp đoạt | Như trên |  | Dám liều, phát nhanh | *Thị kỷ phi nhân*: cho mình phải, chê người trái; tâm ám muội |
| Hóa Kỵ (Thủy) | Ám, trở ngại | Phái Việt: miếu Tí, Hợi; vượng Dần, Mão, Thân, Dậu | Còn lại | Giữ của giỏi ở Tài, Điền; gặp Quyền thành mưu lược | Thị phi, lận đận, tai họa bất ngờ về khẩu thiệt và tiền bạc |
| Đại Hao, Tiểu Hao | Hao tán | Mão, Dậu (cách *chúng thủy triều đông*) | Còn lại | Kiếm tiền dễ, dòng tiền lớn | Ở đâu hao đó; lãng phí, cờ bạc |
| Thiên Hình | Hình pháp | Dần, Mão, Dậu, Tuất | Còn lại | *Thiên Hình Dần Thân Mão Dậu anh hùng*; hợp quân đội, luật, y khoa phẫu thuật | Kiện tụng, thương tích, cô độc |
| Thiên Riêu (Diêu) | Đào hoa, âm | Dần, Mão, Dậu, Tuất; Hợi có học thức | Còn lại | Hào hoa, nghệ sĩ, có danh | Đa nghi, sa vào sắc dục, phá tài |
| Thiên Khốc, Thiên Hư | Buồn, rỗng | Tí, Ngọ (Toàn Thư: Mão, Dậu, Thân) | Còn lại | Gặp Mã, Hình: võ nghiệp hiển; tài hùng biện | Cô độc, cay đắng, mưu đông hỏng tây |
| Thiên Thương, Thiên Sứ | Hư hao (lưu hạn) |  |  |  | Năm hạn gặp Cự, Cơ, Kình, Đà, Hỏa, Kỵ thì phá bại |

### Từng sao: ưu điểm, khuyết điểm, lời khuyên

- **Kình Dương.** Ưu: quyết đoán, dám nhận việc khó. Khuyết: nóng, cứng, dễ làm tổn thương người thân. Khuyên: chọn nghề có “lưỡi dao hợp pháp” (phẫu thuật, quân đội, luật, kỹ thuật cơ khí); tránh đối đầu khi lưu niên có thêm lưu Kình (*Kình Dương trùng phùng lưu Dương*).
- **Đà La.** Ưu: bền, lì, chịu được việc dai. Khuyết: chậm, ôm uất ức, hay làm ngầm. Khuyên: nói ra thay vì để trong lòng; La Hồng Tiên ghi Đà La hãm thì nên rời quê lập nghiệp.
- **Hỏa Tinh, Linh Tinh.** Ưu: bùng nổ, dám làm, có uy. Khuyết: thiếu kiên nhẫn, dễ “đốt” quan hệ và tiền. Khuyên: đặt quy trình kiểm soát trước mọi quyết định lớn; cẩn thận lửa, điện, xe cộ.
- **Địa Không, Địa Kiếp.** Ưu: sáng tạo, nghĩ khác người, hợp nghệ thuật, triết học, công nghệ. Khuyết: làm ra rồi mất, đầu tư theo cảm hứng. Khuyên: luôn có tài sản “không đụng tới”; không cho vay, không bảo lãnh. Toàn Thư: *Kiếp Không lâm tài phúc chi hương, sinh lai bần tiện*: Không Kiếp ở Tài Bạch hoặc Phúc Đức là điểm rò rỉ tiền lớn nhất.
- **Hóa Kỵ.** Ưu: kỹ tính, giữ của, có “thần giữ cửa” khi ở Tài, Điền. Khuyết: ám ảnh, đa nghi, vướng thị phi ở chính cung nó đóng. Khuyên: cung có Kỵ là cung phải “làm chậm và làm kỹ”. *Kỵ tinh nhập miếu phản vi giai, túng hữu quan tai diệc bất thương*.
- **Song Hao.** Ưu: tiền vào nhanh, hào phóng. Khuyết: tiền ra nhanh hơn. Khuyên: tự động trích tiết kiệm ngay khi có thu nhập.
- **Thiên Hình, Thiên Riêu.** Hình là kỷ luật, Riêu là sức hút. Hình đắc thì công chính; Riêu đắc thì hào hoa. Hãm thì Hình thành kiện tụng, Riêu thành tai tiếng tình ái.

### Bộ bại tinh và cách phá cần cảnh giác

| Cách | Cấu trúc | Ý nghĩa và cách đọc hiện đại |
|---|---|---|
| Dương Đà giáp Kỵ | Mệnh có Hóa Kỵ, hai bên là Kình và Đà | *Bại cục*: bị kẹp giữa hai áp lực, mọi việc kẹt |
| Hỏa Linh giáp Mệnh | Hỏa, Linh ở hai cung kề Mệnh | *Bại cục*: môi trường nóng, dễ bị cuốn vào xung đột |
| Không Kiếp giáp Mệnh | Không, Kiếp ở hai cung kề Mệnh | *Phi yểu tắc bần*: sức khỏe hoặc tài chính mỏng, phải phòng thủ |
| Kiếp Không ở Tràng Sinh | Không Kiếp đóng cung Tràng Sinh | *Bán thiên chiết sí*: đang bay thì gãy cánh |
| Song Hao, Tang Hổ, Điếu Khách | Bộ bại tinh hội | Phá sản nghiệp, bệnh, tang |
| Cự Hỏa Kình | Cự Môn, Hỏa Tinh, Kình Dương | Uất ức cực độ, cần theo dõi sức khỏe tinh thần |
| Liêm Phá Hỏa hãm | Liêm Trinh, Phá Quân, Hỏa Tinh ở hãm địa | Rủi ro tính mạng, tai nạn nghề nghiệp |
| Kình Dương phùng Lực Sĩ | Kình, Lực Sĩ thủ Mệnh | *Lý Quảng nan phong*: giỏi mà không được trọng dụng |
| Lộc phùng xung phá | Lộc Tồn bị sát, Tuần Triệt xung | *Cát dã thành hung*: có lộc mà giữ không được |
| Mệnh suy, Thân suy, Hạn suy | Mệnh, Thân ở Tuyệt, nhiều sát hãm, hạn xấu | Ba lớp yếu cùng lúc: giai đoạn phải sống tối giản, tránh mạo hiểm |

### Cách cục “nghịch cảnh thành tài”

Đây là những trường hợp sát tinh trở thành động lực. Người thầy phải nhận ra để không phán nhầm thành xấu.

- **Tham Hỏa, Tham Linh** (Tham Lang gặp Hỏa hoặc Linh, nhất là ở tứ mộ): *danh chấn chư bang*, phát nhanh. Kể cả Hỏa ở Hợi hãm mà gặp Tham, Linh vẫn *lẫy lừng uy danh*.
- **Dương Hỏa đồng cung ở tứ mộ** và *Dương nhẫn Hỏa Tinh uy quyền xuất chúng*.
- **Mã đầu đới kiếm**: Kình Dương ở Ngọ thủ Mệnh (phú nôm) và **Thiên Đồng ở Ngọ gặp Kình Dương** *uy trấn biên cương*. Toàn Thư lại cho Kình ở Ngọ là hãm nặng nhất, nên chỉ thành cách khi có chính tinh, cát tinh nâng đỡ.
- **Thất Sát gặp Dương, Linh**: *Thất Sát Phá Quân chuyên ỷ Dương Linh chi ngược*, Sát Phá cần sát tinh mới phát huy.
- **Hóa Kỵ đổi chiều**: Cự Môn ở Thìn gặp Hóa Kỵ tuổi Tân, Thiên Đồng ở Tuất gặp Hóa Kỵ tuổi Đinh đều *phản vi kỳ*. Kỵ gặp Quyền thành mưu lược; Kỵ gặp Thanh Long, Long Đức thành mây cho rồng.
- **Đà La độc thủ, Mệnh vô chính diệu có sát đắc địa**: anh hùng hoặc đại gian, phát rất nhanh mà không bền.
- **Song Hao ở Mão Dậu**: *chúng thủy triều đông*, giàu nhờ dòng tiền lớn.
- **Tham Lang gặp Không Vong**: đổi tính đào hoa thành đoan chính. **Thiên Không gặp Đào Hoa**: cầm kỳ thi họa tuyệt vời.
- **Triệt cứu**: *Tam phương xung sát, hạnh nhất Triệt nhi khả bằng*.
- **Nhóm hình danh và uy dũng (Thập Đẳng Luận)**: Kình, Đà, Hỏa, Vũ Khúc, Phá Quân đắc địa hội lại thì hợp ngành tòa án, cảnh sát; Vũ Khúc, Văn Xương, Kình Dương, Thất Sát thủ Mệnh có Quyền Lộc, Thiên Phủ củng chiếu là người uy dũng.

**Nguyên tắc chế ngự sát tinh:** Tử Vi chế Thất Sát, Hỏa, Linh; Thiên Phủ chế Kình, Đà và hóa Hỏa, Linh; Thiên Lương chế Phá Quân; Lộc Tồn giải Phá Quân; Thiên Tướng “không vì hung sát mà thay chí”; Tử Vi, Lộc Tồn, Thiên Tướng ở vận hạn giải được tai thương của Thất Sát gặp Hình Kỵ.

## Vận hạn: phân loại năm


| Loại năm | Dấu hiệu | Nên làm |
|---|---|---|
| **Năm đẩy mạnh** | Cung hạn có chính tinh miếu vượng; Lộc, Quyền, Khoa (gốc hoặc lưu) hội về; cát tinh Tả Hữu, Xương Khúc, Khôi Việt; hạn chiếu về Tài hoặc Quan | Khởi sự, mở rộng, nhận chức, đầu tư theo kế hoạch, cưới hỏi |
| **Năm thử thách có thưởng** | Sát tinh đắc địa (Kình ở tứ mộ, Hỏa Linh gặp Tham, Không Kiếp ở Dần Thân Tị Hợi); Cự đắc; Hóa Kỵ nhập miếu | Cạnh tranh, cải tổ, chịu áp lực để lên một nấc. Có lãi nhưng phải giữ kỷ luật |
| **Năm giữ** | Cung hạn trung bình, cát sát lẫn lộn, hoặc gặp Tuần Triệt | Củng cố, học thêm, trả nợ, tối ưu những gì đang có |
| **Năm phòng thủ** | Chính tinh hãm; Kỵ hãm gặp sát; Không Kiếp, Thương Sứ, Thái Tuế cùng tụ; Kình ở Thiên La Địa Võng; Lộc hoặc Mã gặp Không Kiếp | Giảm đòn bẩy, hoãn mua nhà hay mở công ty, không bảo lãnh, không góp vốn mới, khám sức khỏe, cẩn thận đi lại |

## Khung luận giải 5 nhóm câu hỏi của người xem

Đây là quy trình người thầy đi qua cho mỗi lá số. Mỗi nhóm có: cung cần xem, câu hỏi kiểm tra, cách chấm, và câu trả lời phải đưa ra (ưu điểm để phát huy, khuyết điểm để sửa).

### Bước 0: chuẩn bị

- Lập bảng 12 cung: chính tinh (miếu, vượng, đắc, bình, hãm), phụ tinh, sát tinh, Tứ Hóa gốc, Tuần, Triệt, vòng Tràng Sinh, Thái Tuế, Lộc Tồn, Bác Sĩ.
- Xác định cục, âm dương nam nữ, chiều đại hạn. Ghi rõ đang dùng cách khởi đại hạn nào.
- Hỏi người xem 2 đến 3 sự kiện đã xảy ra (năm cưới, năm đổi việc, năm có biến lớn) để kiểm chứng lá số trước khi đoán tương lai.

### Nhóm 1: Cấu trúc nền và cách cục (Mệnh, Thân, Phúc)

**1a. Trục Mệnh, Thân, Phúc Đức có đồng pha không?**

| Tình huống | Đọc |
|---|---|
| Mệnh, Thân, Phúc đều sáng, cùng bộ sao hoặc tương sinh | Đồng pha: tiền vận và hậu vận liền mạch, sống dựa được vào nền gia đình |
| Mệnh sáng, Thân hãm hoặc nhiều sát | Tiền vận dễ, hậu vận (sau khoảng 30 tuổi) phải tự gồng; cần chuẩn bị nền từ sớm |
| Mệnh mờ, Thân sáng | Tiền vận vất vả, hậu vận vững: kiểu người “muộn mà chắc” |
| Phúc Đức hãm, có Không Kiếp, Kỵ | Ít được che chở, “phúc mỏng”: phải tự tích phúc (sống tử tế, giữ sức khỏe, không làm điều trái) |
| Thân cư Phúc / Quan / Tài / Di / Phu | Hậu vận xoay quanh: gia tộc và tinh thần / sự nghiệp / tiền / môi trường bên ngoài / hôn nhân |

Câu phú dùng: *Mệnh hảo bất như Thân hảo, Thân hảo bất như Hạn hảo*. Phúc Đức là cung “gốc”: Phúc tốt thì sát tinh ở Mệnh nhẹ đi.

**1b. Mệnh vô chính diệu hoặc có Tuần, Triệt**

- Mượn chính tinh cung xung chiếu (Thiên Di) làm chủ. Đánh giá mức gánh: cung đối sáng sủa và có cát tinh thì gánh 70 đến 80 phần; cung đối hãm thì chỉ gánh một phần, phải dựa vào cát tinh trong Mệnh.
- Cách tốt: *Mệnh vô chính diệu đắc tam không* (Tuần, Triệt, Địa Không / Thiên Không), *Mệnh vô chính diệu đắc song Lộc*, hoặc có Nhật Nguyệt chiếu, Tả Hữu, Xương Khúc, Khôi Việt. Kiểu người này mềm dẻo, dễ thích nghi, giỏi khi rời quê.
- Cách xấu: vô chính diệu mà sát tinh vào Mệnh, cung đối hãm. Kiểu người dễ bị môi trường dẫn dắt, cần chọn người và nơi làm việc rất kỹ.
- Tuần, Triệt ở Mệnh: *Tuần Triệt đương đầu thiếu niên tân khổ*, khổ lúc nhỏ, thường nhẹ dần sau khoảng 30 tuổi (phái Việt). Tuần Triệt chặn sao tốt nhưng cũng giải sao xấu: chính tinh hãm gặp Tuần Triệt lại đỡ.

**1c. Sát và bại tinh: đắc hay hãm, phá cách hay nghịch cảnh thành tài?**

Đánh dấu từng sao Kình, Đà, Hỏa, Linh, Không, Kiếp, Kỵ, Song Hao, Hình, Riêu theo ba câu hỏi:

1. Sao ở đắc địa hay hãm địa (bảng ở phần Sát tinh)?
2. Có chính tinh mạnh để “chế” không (Tử Vi chế Kình, Thất Sát và Tham Lang ưa Hỏa Linh, Thiên Lương giải Kỵ...)?
3. Có cát tinh giải hoặc Tuần, Triệt chặn không?

Ba câu đều “có” là **nghịch cảnh thành tài** (ví dụ Tham Hỏa, Kình nhập miếu tứ mộ, Mã đầu đới nhẫn, Kiếp Không Tị Hợi, Nhật ở Tí gặp Kình Đà, Phá Quân Thìn Tuất gặp Khoa). Ba câu đều “không” là **phá cách**: cần nói thẳng đó là khuyết điểm lớn nhất.

### Nhóm 2: Sự nghiệp, tiền bạc, tích lũy

**2a. Kiểu làm giàu, nhìn tam hợp Mệnh, Tài, Quan và Thiên Di**

| Dấu hiệu | Kiểu |
|---|---|
| Tử Phủ Vũ Tướng, Lộc Tồn, Thiên Phủ ở Tài, Điền mạnh | **Tích lũy chắc**: làm đều, giữ tiền giỏi, hợp tài sản dài hạn |
| Sát Phá Tham, Hỏa Linh đắc, Vũ Tham, Kiếp Không đắc | **Thắng nhanh**: lên xuống mạnh; phải có “két sắt” (Điền, Phủ) để giữ phần thắng |
| Tử Vi gặp Tả Hữu, Quyền, Thiên Tướng, Thất Sát triều đẩu | **Làm chủ, xây hệ thống**: hợp lãnh đạo, quản trị |
| Cơ Nguyệt Đồng Lương, Xương Khúc, Khoa | **Chuyên môn, lương bổng**: giàu bằng nghề và chữ tín |
| Thiên Di mạnh, Thiên Mã, Lộc Mã giao trì | Thịnh khi ra ngoài: đi xa, xuất khẩu, làm với người nước ngoài |

**2b. Nguồn tiền chính và cung rò rỉ**

- Nguồn tiền là cung mạnh nhất có Lộc (Lộc Tồn, Hóa Lộc) hoặc Vũ Khúc, Thiên Phủ chiếu về Tài: Quan (chuyên môn, chức vụ), Nô (quan hệ, đối tác), Điền (bất động sản, thừa kế), Di (đi xa, giao thương), Phúc (gia tộc).
- Cung rò rỉ là nơi có Song Hao, Không Kiếp, Kỵ, Phá Quân hãm, Thiên Diêu (*Thiên Diêu cư Tài họa đổ*: tổn vì cờ bạc, sắc dục). Rò ở Phu là tốn vì hôn nhân; ở Tử là vì con; ở Nô là bị lừa, cho vay mất; ở Tật là chữa bệnh; ở Phúc là việc họ.
- Lưu ý *Lộc cư Nô bộc, túng hữu quan dã bôn trì*: Lộc rơi vào Nô thì làm lợi cho người khác.

**2c. Điền Trạch ổn hay động**

- Ổn: Thiên Phủ, Thái Âm sáng, Lộc Tồn, Tử Vi, Nhật Nguyệt chiếu bích, *Hóa Kỵ điền tài phản vi giai* (Kỵ ở Điền Tài miếu địa lại giữ của).
- Động: Phá Quân, Thiên Mã, Kiếp Không, Song Hao, Tuần Triệt ở Điền: mua bán nhiều lần, “có rồi mất, mất rồi có”. Lời khuyên: chỉ giữ một tài sản lõi không đụng tới, phần còn lại mới xoay vòng.

### Nhóm 3: Quan hệ và gia đạo

- **Phu Thê:** chính tinh cho biết kiểu người phối ngẫu (Tử Phủ: đứng đắn, có địa vị; Sát Phá Tham: mạnh, độc lập; Cơ Âm Đồng Lương: hiền, chu đáo; Cự Môn: hay tranh luận). Xung đột lõi đọc từ sát tinh và Kỵ (Kình Đà: va chạm tính cách; Không Kiếp: tiền bạc hoặc xa cách; Kỵ: hiểu lầm, ghen). Mức hôn nhân định hướng đời: Thân cư Phu hoặc Phu nhiều sao mạnh hơn Mệnh thì hôn nhân là bước ngoặt lớn. Nói theo hướng cùng sửa, không phán “khắc”.
- **Nô Bộc:** sáng và có Tả Hữu, Khôi Việt thì có đối tác, nhân viên tốt. Nô có Kình Đà, Không Kiếp, Kỵ hoặc *Nô cường Mệnh nhược* thì không nên góp vốn chung, giữ quyền kiểm soát tài chính, hợp đồng rõ. Nô có Lộc Tồn là lợi cho người, mình vất vả.
- **Tử Tức và Huynh Đệ:** sáng thì là trợ lực tuổi trung niên. Có sát, Kỵ, Song Hao thì là áp lực trách nhiệm (con cần lo nhiều, anh em vay mượn). Quy tắc: giúp bằng cơ hội, không bảo lãnh tài chính.

### Nhóm 4: Sức khỏe và rủi ro ẩn

- **Tật Ách:** đọc nhóm bệnh theo ngũ hành và chính tinh (bảng Tật Ách trong \`toan-thu-vn.md\`), cộng sát tinh: Kình Đà là chấn thương, mổ xẻ; Hỏa Linh là sốt, bỏng, thần kinh; Không Kiếp là bệnh khó chẩn đoán; Kỵ là bệnh kéo dài; Thiên Hình là phẫu thuật; Riêu, Tham hãm là bệnh do tửu sắc.
- Sao giải: Thiên Lương, Thiên Giải, Địa Giải, Giải Thần, Thiên Nguyệt Đức, Thiên Đức, Nguyệt Đức, Hóa Khoa, Tuần Triệt (chặn sát). Có sao giải thì gặp hạn vẫn “có thuốc, có thầy”.
- **Khi đại vận xung tiểu vận hoặc lưu niên mang sát tinh:** giảm đòn bẩy và nợ, hoãn khởi nghiệp, mua nhà, ký kết lớn; không bảo lãnh, không đầu cơ; khám sức khỏe định kỳ; hạn chế đi đường xa, thể thao mạo hiểm; giữ quỹ dự phòng 6 đến 12 tháng.

### Nhóm 5: Câu hỏi kiểm tra thực tế

**5a. Một quyết định cụ thể (đổi việc, mở công ty, mua nhà, kết hôn)**

| Bên kéo tới | Bên kéo lùi |
|---|---|
| Mệnh, Tài, Quan của đại hạn và năm đó có Lộc, Quyền, cát tinh; chính tinh miếu vượng | Phúc, Tật, Di của năm đó có Kỵ, Không Kiếp, Thương Sứ, Thái Tuế xung |

Chấm mỗi bên từ 0 đến 5. Bên kéo tới hơn 2 điểm thì làm. Ngang nhau thì làm nhỏ, thử trước. Bên kéo lùi hơn thì hoãn. Thêm cung riêng của việc: mua nhà xem Điền, cưới xem Phu, mở công ty xem Quan và Nô.

**5b. 2 đến 3 năm then chốt trong một đại vận**

Đi qua 10 tiểu hạn và lưu niên, xếp mỗi năm vào bảng “đẩy mạnh, thử thách có thưởng, giữ, phòng thủ” (mục "Vận hạn: phân loại năm" ở trên). Chọn 2 đến 3 năm “đẩy mạnh” để hành động lớn, 1 đến 2 năm “phòng thủ” để giữ.

**5c. Thói quen dễ làm hỏng kết quả**

| Dấu hiệu ở Mệnh, Thân | Thói quen cần sửa |
|---|---|
| Tử Vi, Thiên Phủ | Bảo thủ, sĩ diện, chờ người khác đến phò |
| Thất Sát, Phá Quân | Nóng vội, bỏ dở, phá cái cũ trước khi có cái mới |
| Tham Lang, Riêu | Ham vui, đa mê, dàn trải |
| Thiên Cơ | Nghĩ nhiều, đổi ý nhiều, thiếu kiên trì |
| Cự Môn, Kỵ | Nói làm mất lòng, đa nghi |
| Thái Âm, Thiên Đồng | Ngại va chạm, an phận, dễ bỏ lỡ thời cơ |
| Vũ Khúc, Kình Dương | Cứng rắn, cô độc, quyết đoán quá mức |
| Liêm Trinh, Thiên Hình | Cực đoan, dễ dính chuyện pháp lý |
| Không Kiếp | Mơ lớn, liều, thiếu kế hoạch dự phòng |

### Mẫu bài luận của người thầy

1. **Hình tượng lá số** bằng một câu bốn chữ, theo lối “Luận Mệnh và Phê Mệnh” trong Toàn Thư (ví dụ *Vân long phong hổ* cho cách gặp thời phát mạnh; *Ngưu miên hoang vũ* cho người có tài chưa được dùng; *Đại lãng hành châu* cho người nhiều sóng gió mà vẫn tới bờ; *Vũ lý hoa khai* cho người nở hoa trong nghịch cảnh; *Hồ giả hổ uy* cho người dựa thế người khác).
2. **Ba ưu điểm lớn nhất** và cách phát huy, mỗi ý dẫn sao và cung làm bằng chứng.
3. **Ba khuyết điểm lớn nhất** và cách sửa, nói thẳng nhưng có lối ra.
4. Trả lời lần lượt nhóm 1 đến 5.
5. **Bản đồ vận 10 năm hiện tại:** năm đẩy, năm giữ, năm phòng thủ.
6. **Lời khuyên cuối:** một việc nên bắt đầu, một việc nên dừng, một thói quen nên sửa.

Nguyên tắc giọng văn: dẫn chứng bằng sao và cung, không phán sống chết, không hù dọa để bán giải hạn, luôn nói “đây là xu hướng” chứ không phải định mệnh, và nhắc rằng *đức năng thắng số*.

## Câu phú then chốt từ Tử Vi Bổ Túc

Rút từ \`phu-bo-tuc.md\` (Nguyễn Mạnh Bảo, 1958). Chỉ dùng khi lá số có đủ điều kiện của câu phú. Bỏ các lời đoán về mồ mả, ma quỷ, chết yểu và định kiến giới.

- **Nguyên tắc:** âm dương thuận lý (năm âm Mệnh ở cung âm, năm dương Mệnh ở cung dương) được thêm thuận lợi. *Mệnh hảo bất như vận hảo*. *Hung tinh đắc địa phát dã như lôi, cát tinh miếu vượng tầm thường sự nghiệp*. *Nhật Nguyệt thủ bất như chiếu, Khoa Quyền củng bất như lâm*. Đại tiểu hạn trùng phùng thì cát càng thịnh, hung càng nặng.
- **Ngũ hành hạn:** Mệnh Mộc hạn tốt ở Hợi, Dần, Mão, kém ở Thân, Dậu; Mệnh Hỏa tốt ở Dần, Ngọ, Tị, kém ở Tuất, Hợi; Mệnh Kim tốt ở Thân, Dậu, kém ở Sửu, Dần; Mệnh Thủy, Thổ tốt ở Thân, Hợi, Tý, kém ở Thìn, Tị.
- **Sao giải:** Thiên Đức, Nguyệt Đức, Giải Thần, Thiên Quan, Thiên Phúc trừ hung. Thiên Giải gỡ Đà Kiếp. Nguyệt Đức hóa Phá Quân hãm ở Mão Dậu. Tuần Triệt giảm hại Không Kiếp ở Mệnh. Tử Vi ở Mệnh giữ được khi hạn suy. Thiên Đồng hóa giải Hổ, Tang, Điếu, Bệnh. Thiên Phủ ở Tật thì ít bệnh.
- **Mệnh, Thân:** Mệnh vô chính diệu cần Tam Không hoặc Nhật Nguyệt sáng chiếu mới tốt. Khôi Việt ở Mệnh thì làm đầu. Quyền Lộc đồng cung hợp kinh doanh lớn. Dương Đà ở Mệnh hãm dễ vạ miệng. Địa Kiếp đơn thủ thì cho mình phải người trái. Liêm Trinh, Tham Lang ở Tị Hợi: nhiều cát tinh thì giàu sang, ít cát tinh thì vất vả và dễ dính kiện tụng.
- **Tiền và tài sản:** *Kiếp Không lâm Tài Phúc* là chỗ rò tiền lớn nhất. *Lưỡng Hao kỵ Tài*. *Thiên Riêu cư Tài* hao vì ăn chơi. *Hóa Kỵ Điền Tài phản vi giai*. *Lộc Mã Thiên Di sinh tài hữu lực*. *Lộc cư Nô bộc* thì lợi cho người. *Tuần Triệt ngộ Lộc Tồn* khó giữ của cha ông. Hóa Lộc ở tứ mộ (Thìn, Tuất, Sửu, Mùi) thì vui ít buồn nhiều.
- **Quan hệ:** Thiên Tướng, Đồng Lương ở Phu Thê thì hòa hợp. Vũ Sát, Liêm Trinh, Không Kiếp, Phá Quân gặp Không ở Phu Thê thì hôn nhân nhiều thử thách, hợp kết hôn muộn. Tuần Triệt ở Phu Thê thì hay khắc khẩu. Phục Binh và Hóa Kỵ ở Phu Thê thì lúc thân lúc giận. Cự Môn ở Phu Thê hay bất mãn.
- **Đi xa:** Kiếp Không ở Thiên Di thì đi xa dễ mất mát. Thiên Mã gặp Hỏa, Hình, Kỵ thì đi xa cần cẩn thận. Tuần Triệt ở Phụ Mẫu thì thành danh nơi xa.
- **Hạn:** Khoa Quyền Lộc Mã là hạn hiển vinh. Quan Phù và Thái Tuế là hạn giấy tờ, kiện tụng. Phục Binh, Thái Tuế, Hóa Kỵ là hạn cạnh tranh. Kiếp, Không, Hình, Kỵ, Đà, Dương là hạn gian nan và bệnh. Thất Sát đơn thủ Mệnh ở Thìn Tuất mà hai hạn trùng phùng là năm phòng thủ nặng nhất.
- **Kết:** *Như người âm chất diên niên, dù có hãm địa cũng yên bảo toàn*.

`;

export const DAN_Y_MAU = `

Dàn ý này dùng cho mọi lá số: đọc sao trước, rút kết luận sau, rồi đặt kết luận vào đời sống hiện đại của đúng người đó. Mỗi phần dưới đây ghi rõ cần đọc sao nào, ở cung nào, và kết luận phải trả lời câu hỏi gì.

## Nguyên tắc luận giải

1. **Đọc sao trước, kết luận sau.** Đi từ sao và cung đến con người, không đi ngược lại.
2. **Thông tin người xem chỉ là gợi ý.** Nghề đang làm, ngoại ngữ, tính cách tự nhận, hoàn cảnh: dùng để biết nên đào sâu chỗ nào và chọn ví dụ cho sát, không làm đề mục, không làm tiền đề. Không viết lại điều người xem đã kể như thể lá số tiết lộ. Khi sao khớp với điều họ kể, chỉ nhắc sau kết luận như một phần đối chiếu.
3. **Mỗi lá số là độc nhất.** Không dùng đoạn văn mẫu. Mỗi kết luận nêu tổ hợp riêng của lá số đó: sao đồng cung, xung chiếu, tam hợp, giáp cung, Tứ Hóa, phi hóa, Tuần Triệt.
4. **Miếu, vượng, đắc, hãm chỉ là một yếu tố.** Trọng tâm là điểm sáng và điểm tối của từng cung, và các bộ sao.
5. **Cụ thể hóa vào đời sống hôm nay.** Mỗi cung chính phải ra được ngành nghề, vị trí, mô hình kinh doanh và tình huống thực tế, mỗi tình huống ghi kèm sao gây ra nó.
6. **Nói cả hai mặt.** Mỗi kết luận có một điểm dựa vào, một điểm cần sửa, một việc cụ thể nên làm.
7. **Không bịa.** Chỉ trích câu phú và nhận định có trong sách (Toàn Thư, Bổ Túc, Tử Vi Tổng Hợp). Điều kiện chưa đủ thì ghi “ứng một phần”. Phần không có trong sách (phi hóa, vòng Thái Tuế, liên hệ thông dụng) ghi “ngoài sách”.
8. **Giọng văn thâm tình, thẳng thắn.** Viết như một người xem số lâu năm, nhân hậu, muốn dẫn người xem đến cuộc sống tốt nhất với hoàn cảnh riêng. Gọi “bạn”. Không khen cho vui, điểm tối nói thẳng kèm cách đi qua, đường công danh thì động viên nhiều hơn. Lời phú nặng (yểu, khắc, dâm, tiện) chuyển thành mức độ rủi ro và việc cần phòng.

## Bước chuẩn bị lá số

Trước khi viết chữ nào, lập đủ dữ liệu dưới đây. Thiếu một mục thì luận sai cả phần sau.

1. **Thông tin gốc:** âm dương nam nữ, năm can chi, tháng, ngày, giờ âm lịch, bản mệnh, Cục và quan hệ sinh khắc Cục–Mệnh.
2. **Bảng 12 cung:** mỗi cung ghi can chi, chính tinh, phụ tinh, vòng Tràng Sinh, Tuần, Triệt. Đánh dấu cung Thân.
3. **Mệnh chủ và Thân chủ.** Mệnh vô chính diệu thì lấy Mệnh chủ làm chủ luận (TVTH Quyển 1 chương 6).
4. **Tứ Hóa năm sinh** và vị trí từng Hóa.
5. **Phi hóa từ can các cung chính** (Mệnh, Tài, Quan, Di, Phúc, Phu, Điền), ghi rõ cung nào phi Lộc, Kỵ vào đâu và cung nào tự hóa. Phần này ghi “ngoài sách”.
6. **Vòng Thái Tuế:** bốn nhóm tam hợp (Tuế Hổ Phù; Thiếu Dương, Tử Phù, Phúc Đức; Tang Môn, Điếu Khách, Tuế Phá; Thiếu Âm, Long Đức, Trực Phù). Ghi nhóm nào rơi vào tam hợp Mệnh.
7. **Đại hạn:** chiều đi (dương nam, âm nữ đi thuận), tuổi khởi hạn theo Cục, năm dương lịch tương ứng, đại hạn hiện tại.
8. **Tiểu hạn và lưu niên** cho 7–10 năm tới: cung tiểu hạn, lưu Thái Tuế, lưu Tứ Hóa, lưu Lộc Tồn, lưu Kình, lưu Đà, lưu Mã.
9. **Sao lưu đại hạn:** Tứ Hóa theo can cung đại hạn, Lộc Tồn, Kình, Đà, Mã đại hạn.
10. **Thông tin người xem gửi kèm** (nếu có): ghi riêng vào ghi chú làm việc, không chép vào bài.

## Phần 1–3: tổng quan, nội tâm và các bộ sao

### Lời mở đầu

- Thư ngắn gửi người xem bằng tên, giọng thâm tình: lá số là bản đồ, người đi mới quyết định.
- Nói rõ thứ tự luận: đọc sao trước, kết luận sau. Nói rõ nguồn sách và quy ước “ngoài sách”.
- Không nhắc lại thông tin người xem đã kể.

### Phần 1. Lá số trong một trang

- Bảng thông tin gốc và bảng 12 cung (từ bước chuẩn bị).
- Bảy cung mạnh (TVTH): Phúc, Mệnh, Thân, Tài, Quan, Di, Phu. Với nữ số, nhấn cung Phu.
- Điểm riêng của lá số này: Thân cư cung nào, trục nào gánh nhiều sao nhất, Mệnh chủ và Thân chủ đang đứng ở đâu.

### Phần 2. Thế giới bên trong

Đọc ba tầng, mỗi tầng một đoạn:

1. **Lớp ngoài (Mệnh):** người khác thấy gì. Vô chính diệu thì nói rõ mượn sao xung chiếu được mấy phần.
2. **Lớp giữa (Thân):** cái người đó muốn, nửa đời sau sống bằng gì.
3. **Lớp gốc (Phúc):** gốc rễ tâm hồn, di truyền tinh thần.

Sau đó trả lời từ sao, mỗi ý ghi sao căn cứ:

- Quan tâm gì nhất (xếp theo nơi tập trung nhiều sao mạnh và nhiều Hóa).
- Khổ vì gì (Kỵ, sát tinh, Khốc Hư, Cô Quả, Kình Lực, Lộc gặp Tuần Triệt).
- Sướng vì gì (Lộc, Khoa, Quyền, quý tinh rơi vào đâu).
- Đang chạy theo điều gì.
- Có tham vọng không (Sát Phá Tham, Tử Vi, Song Hao, Quan Phù, Kình Lực…).
- Có may mắn, gặp thời không (Di, Thân cư Di, Thanh Long Lưu Hà, Lộc Mã).
- Cách cục có thành danh không, danh kiểu gì, đến sớm hay muộn.

Cuối phần thêm một đoạn “Lời nhắn”: nỗi khổ thường là mặt trái của điểm mạnh.

### Phần 3. Các bộ sao lớn

Duyệt danh sách dưới đây. Chỉ viết những bộ có thật trên lá số. Mỗi bộ ghi: nằm ở đâu, sách nói gì, với người này nghĩa là gì, điểm sáng, điểm tối.

| Nhóm | Bộ sao cần dò |
| --- | --- |
| Chính tinh | Tử Phủ Vũ Tướng; Sát Phá Tham (Liêm); Cơ Nguyệt Đồng Lương; Cự Nhật; Phủ Tướng triều Mệnh; Nhật Nguyệt sáng hay phản bối |
| Vòng Thái Tuế | Tuế Hổ Phù; Tang Điếu Tuế Phá; Thiếu Dương Tử Phù Phúc Đức; Long Đức Trực Phù Thiếu Âm. Nói Thái Tuế tượng gì (miệng lưỡi, lý lẽ, pháp luật) |
| Quý cách | Tứ Linh (Long, Phượng, Hổ, Cái); Khôi Việt; Xương Khúc; Tả Hữu; Thai Tọa; Tam Thai Bát Tọa; Ân Quang Thiên Quý |
| Tiền | Song Hao Mão Dậu; Song Lộc; Lộc Mã giao trì; Mã Khốc Khách; Thanh Long Lưu Hà; Địa Kiếp ở Điền |
| Tình | Đào Hồng Hỷ; Đào Hoa gặp Không Kiếp, Kiếp Sát; Riêu Mộc Dục |
| Sát tinh | Kình Đà; Hỏa Linh; Không Kiếp; Kình Lực; Hình Riêu; Khốc Hư; Cô Quả; Phục Binh |
| Chế hóa | Tuần Triệt đóng ở đâu, làm nhẹ hay làm hỏng bộ nào; các sao giải (Thiên Giải, Địa Giải, Giải Thần, Thiên Quan, Thiên Phúc) |

Tên dân gian không có trong sách (ví dụ “Đào Không Sát”) thì ghi “ngoài sách” và chỉ đọc những sao thực có.

## Tượng của các sao và cách ghép tượng

Mỗi cung phải được đọc bằng tượng: sao chính tinh là gì, sao đi kèm là gì, sao xung chiếu là gì, rồi ghép các tượng lại thành một hình ảnh của đời sống. Cột “Nguồn” ghi **Sách** khi *Tử Vi Tổng Hợp* (TVTH) hoặc Toàn Thư viết thẳng, **Suy luận** khi ghép từ nghĩa sao trong sách.

### Chính tinh

| Sao | Tượng | Nghĩa suy ra khi luận | Nguồn |
| --- | --- | --- | --- |
| Tử Vi | Vua, đế tinh | Lòng tự trọng, nhu cầu làm chủ; cần Tả Hữu như vua cần lương thần | Sách |
| Thiên Phủ | Cái kho lớn của trời | Tích trữ, quản lý, tài chính, ngân khố, ngân sách | Sách |
| Thiên Tướng | Con ấn (con dấu); vị tướng của trời; cây bút | Chữ tín, chính trực, cứu giúp, thấy bất bình không nhịn; giấy tờ, ký kết | Sách (Ấn theo Toàn Thư) |
| Vũ Khúc | Tài tinh | Kinh tế, làm ra tiền; tài nghệ | Sách |
| Thất Sát | Võ tướng | Quyết đoán, sát phạt, võ cách | Sách |
| Phá Quân | Phá cũ, hao | Dám làm lại từ đầu; hãm thì hám lợi, hao | Sách |
| Tham Lang | Con buôn | Ham muốn, óc kinh doanh, hám lợi; đắc thì giàu sau 30, hãm thì đầu cơ | Sách |
| Liêm Trinh | Liêm chính và hình ngục | Tự ái lớn; đi với Tham ở Tị Hợi là ngục hình, tai tiếng | Sách |
| Thiên Cơ | Máy móc, sự tinh xảo | Mưu trí, kỹ thuật; đắc là kỹ sư, hãm là thợ máy | Sách |
| Thái Dương | Mặt trời | Cha, chồng, danh tiếng, mắt, thần kinh, điện | Sách |
| Thái Âm | Mặt trăng | Mẹ, vợ, bất động sản, mắt, tâm lý, điện | Sách |
| Thiên Đồng, Thiên Lương | Phúc tinh | Cứu độ, làm việc nghĩa; Cơ Lương là sư phạm | Sách |
| Cự Môn | Ám tinh, cái miệng | Tranh luận, luật, cạnh tranh, đa nghi; ở Tật là tiêu hóa, họng | Sách |

### Phụ tinh thường dùng để ra tượng

| Sao | Tượng | Nghĩa suy ra khi luận | Nguồn |
| --- | --- | --- | --- |
| Thiên Khôi, Thiên Việt | Khôi là bằng sắc, Việt là bút nghiên | Quý nhân, đỗ đạt, đứng đầu, ganh đua hướng thượng | Sách |
| Văn Xương, Văn Khúc | Chữ nghĩa từ tình cảm | Viết, nói chân thành, thi văn; ở Tài có khi là đỏ đen | Sách |
| Hóa Khoa | Trí tuệ thuần túy | Học vấn, danh tiếng, lý thuyết | Sách |
| Hóa Quyền | Quyền hành | Tiếng nói có sức nặng; ở Tý Ngọ là quyền trong bóng tối | Sách |
| Hóa Lộc | Lộc, sự sành điệu | Tiền; gu thưởng thức (nhạc, ăn uống) | Sách |
| Hóa Kỵ | Cái lưỡi; hóa chất | Thị phi, đố kỵ, cãi lý; dược | Sách |
| Tả Phù, Hữu Bật | Người phò tá | Được giúp, chung vốn, đa nghệ; đi với Khoa là nhiều ngoại ngữ | Sách |
| Lộc Tồn | Của đứng yên | Tiền bạc ổn định, giữ của, cho thuê, cho vay | Sách |
| Thiên Mã | Con ngựa, xe cộ, phương tiện | Lưu động, tháo vát, đi xa, môi giới, vận tải; chân tay | Sách |
| Đại Hao, Tiểu Hao | Hao tán | Riêng ở Mão Dậu là dòng tiền luân lưu, phân phối | Sách |
| Tấu Thư | Tờ giấy; ngón tay tinh tế | Khéo nói, ngoại giao, văn bản; hoa tay nghệ thuật | Sách |
| Đà La | Mực | Viết; chậm mà dai; chân tay | Sách |
| Lưu Hà | Dòng nước | Nói lưu loát; đường thủy | Sách |
| Thanh Long | Con rồng | Gặp Lưu Hà là rồng gặp nước, gặp Hóa Kỵ là rồng gặp mây: vận hội | Sách |
| Thái Tuế | Miệng lưỡi, lẽ phải | Lý luận, tranh biện, luật | Sách |
| Quan Phù, Quan Phủ | Quan tòa | Thi đua, cạnh tranh, pháp luật | Sách |
| Bạch Hổ | Con cọp | Lý luận hùng hồn; máu; với Phi Liêm là hổ mọc cánh | Sách |
| Phi Liêm | Đôi cánh | Nhanh; hàng không | Sách |
| Long Trì | Rồng, ao hồ, cái mũi | Nhà khang trang, thẩm mỹ, kiến trúc | Sách |
| Phượng Các | Chim phượng, cái tai | Nhà cửa, thẩm mỹ, âm nhạc | Sách |
| Hoa Cái | Cái lọng | Uy nghi, hình ảnh, chưng diện | Sách |
| Quan Đới | Cái đai | Chức vị, quyền hành | Sách |
| Quốc Ấn | Ấn, huy chương | Chức tước, bằng khen | Sách |
| Thiên Hình | Dao, kéo, kim khí | Kỷ luật, luật, mổ xẻ, cắt | Sách |
| Kiếp Sát | Mũi kim, vật nhọn | Châm cứu, may, phẫu thuật; tai nạn | Sách |
| Kình Dương | Chân tay, sự cứng | Ganh đua; với Lực Sĩ là tài chưa được dùng | Sách |
| Thiên Y | Thuốc men | Y dược, vệ sinh, hay dùng thuốc | Sách |
| Thiên Trù | Lộc ăn | Ăn uống, quà biếu, ẩm thực | Sách |
| Tuế Phá / Phá Toái | Răng / cuống họng | Nha khoa / tai mũi họng | Sách |
| Mộc Dục, Thai | Tử cung, bào thai | Sinh nở, phụ khoa | Sách |
| Hỷ Thần, Thiên Hỷ | Niềm vui | Giúp vui, giải trí | Sách |
| Đào Hoa, Hồng Loan | Sức hút; bàn tay khéo (Hồng) | Duyên, nghệ thuật, làm đẹp | Sách |
| Tam Thai, Bát Tọa | Ghế ngồi | Vị trí; ở Tài Điền là trời sinh voi sinh cỏ, vô tư với tiền | Sách |
| Thiên Khốc, Thiên Hư | Tiếng khóc, sự trống | Lo âu; ở Tý Ngọ là tiền bần hậu phú | Sách |
| Ân Quang, Thiên Quý | Ơn trời | Quý nhân, phúc, cổ đông thân tín | Sách |
| Phục Binh, Thiên Không | Quân phục kích | Thủ đoạn, mưu mẹo, bị gài | Sách |
| Cô Thần, Quả Tú, Đẩu Quân | Sự riêng lẻ | Giữ của, tự ái ngầm, cô đơn | Sách |
| Tuần, Triệt | Cái chặn, nhát cắt | Làm chậm, làm mất phần lớn; với Sát Phá Liêm Tham thì lại hợp | Sách |

Với Quan Phù, Tam Thai, Bát Tọa, Khốc Hư, Phục Binh, Cô Quả và Tuần Triệt, hình tượng lấy theo tên sao, còn cột nghĩa lấy từ sách.

### Cách ghép tượng để phán đoán

1. **Tượng chính tinh** cho biết cung đó “là cái gì” (cái kho, con dấu, cái máy, cái miệng).
2. **Tượng phụ tinh đồng cung** cho biết cái đó “đang làm gì” (kho có dòng chảy qua, con dấu bị dao kề, cái máy có bánh xe).
3. **Tượng sao xung chiếu** cho biết “ai hoặc cái gì đang tác động từ bên ngoài”.
4. **Tượng tam hợp và giáp cung** cho biết “chỗ dựa” và “áp lực hai bên”.
5. Ghép lại thành một câu hình ảnh, rồi dịch câu đó ra nghề, tính cách hoặc sự việc hiện đại. Ghi rõ là Sách hay Suy luận.

**Ví dụ ghép tượng:**

- Thiên Phủ (kho) với Song Hao ở Mão Dậu (dòng tiền luân lưu): kho có dòng chảy lớn, tức kho kinh doanh. Đọc ra: thương hiệu riêng, phân phối, nhiều điểm bán.
- Thiên Tướng (ấn) với Thiên Hình (dao) ở Tài: con dấu bị dao kề. TVTH: tai họa vì tiền khó tránh. Đọc ra: đừng ký bảo lãnh, cẩn thận pháp lý về tiền.
- Thiên Cơ (máy) với Thiên Mã (ngựa): máy có bánh xe. TVTH: máy xe, tàu, máy bay. Đọc ra: kỹ thuật ô tô, hàng không, logistics công nghệ.
- Thiên Cơ (máy) với Thái Âm hoặc Thiếu Dương, Thiếu Âm (điện): máy điện tử. Suy luận: IT, phần cứng.
- Tấu Thư (giấy, ngón tay khéo) với Hồng Loan (bàn tay khéo) và Thiên Hình (kéo): bàn tay khéo cầm kéo. Suy luận: cắt tóc, may đo, làm nail.
- Bạch Hổ (cọp) với Phi Liêm (cánh): hổ mọc cánh. TVTH: điềm lành tạo của, có thể là vận chuyển hàng không.

## Phần 4: sự nghiệp và tiền bạc (Mệnh, Tài, Quan, Di)

Bốn cung này đọc cùng nhau vì chúng chiếu vào nhau. Nếu Thân cư một trong bốn cung, cung đó nặng ngang Mệnh. TVTH (chương 11) nhắc: muốn định nghề thì xem Quan, Mệnh, Thân trước, rồi Tài, Phúc, Nô và Di; khi khó xác định thì nói năng khiếu và ước đoán nghề hợp với năng khiếu đó.

### Khung cho mỗi cung (Quan, Tài, Di, Mệnh)

1. **Trong cung:** chính tinh, phụ tinh, Tứ Hóa, vòng Tràng Sinh, Tuần Triệt.
2. **Xung chiếu, tam hợp, giáp cung:** ghi rõ sao từng phía.
3. **Ghép tượng (theo bảng Tượng của các sao):** giải nghĩa hình tượng (ví dụ Thiên Phủ là cái kho, Thiên Tướng là con dấu, Thái Tuế là miệng lưỡi và lẽ phải), rồi nối với vị trí trên lá số này.
4. **Điểm sáng:** mỗi ý một sao hoặc một bộ sao, kèm câu sách.
5. **Điểm tối, nói thẳng:** Kỵ, sát tinh, phi Kỵ, tự hóa Kỵ, Lộc gặp Tuần Triệt.
6. **Làm sao cho cung sáng hơn:** việc cụ thể, gắn với sao cứu giải có sẵn.
7. Ô căn cứ: chương sách, số câu B.T., phi hóa ngoài sách.

### Các mục chung sau bốn cung

- **Kết luận chung cho bốn cung:** chỉ viết sau khi đã đọc xong cả bốn. Lá số nghiêng về làm công, làm chủ, chuyên môn hay kinh doanh; kiểu nào (có hệ thống, buôn nhanh, nghề tay, nghề chữ).
- **Năng khiếu đặc biệt rút ra từ sao:** ngoại ngữ (Tả Hữu với Khoa hoặc Xương Khúc), hùng biện (Lưu Hà, Thái Tuế, Tấu Thư, Hóa Khoa, Cự Môn), viết (Xương Khúc, Tấu Thư, Đà La, Thiên Tướng), hoa tay (Tấu Thư, Hồng Loan, Thiên Cơ), máy móc (Thiên Cơ, Thiên Hình). Chỉ viết năng khiếu mà sao chỉ ra; nếu người xem có kể, nhắc sau như đối chiếu.
- **Tình huống thực tế:** 5–7 tình huống người ở độ tuổi đó sẽ gặp trong đời sống hôm nay, mỗi tình huống ghi sao gây ra nó và cách xử lý.
- **Bảng nghề nghiệp xếp hạng:** tra bảng đối chiếu ở phần sau, lọc theo sao có thật ở Mệnh, Thân, Quan, Tài. Ghi hạng, ngành, căn cứ, lưu ý. Thêm dòng “không nên làm” và lý do.
- **Hình mẫu hợp nhất và lộ trình:** một mô hình nghề hoặc kinh doanh cụ thể, các bước từ nay đến đại hạn tốt nhất, mỗi bước dùng tiền và uy tín của bước trước.
- **Làm thuê hay làm chủ, khi nào ra riêng:** căn cứ vào Mệnh có chính tinh không, Lộc ở đâu, đại hạn hiện tại.
- **Quan hệ với tiền:** coi tiền là gì, kiếm thế nào, giữ thế nào, hao vì đâu; cách giữ tiền hợp với lá số.

## Bảng đối chiếu sao và nghề nghiệp hiện đại

Một nghề chỉ được nêu khi ít nhất hai sao chỉ nghề đó đóng ở Mệnh, Thân hoặc Quan (Tài, nếu là nghề buôn bán), hoặc hội về đó qua tam hợp và xung chiếu. Càng nhiều sao hội và càng sáng thì càng nên xếp hạng cao. TVTH tự nhận Tử Vi “nghèo nàn” với nghề kỹ thuật và nghề mới, nên cột cuối ghi rõ: **Sách** là TVTH viết thẳng, **Suy luận** là ghép từ nghĩa sao trong sách.

| Nghề hiện đại | Sao chỉ ra | Căn cứ | Mức |
| --- | --- | --- | --- |
| Kinh doanh thương mại, khởi nghiệp | Tham Lang (con buôn); Thiên Mã, Lộc Tồn (tháo vát, Lộc Mã rất đặc sắc cho buôn); Song Hao Mão Dậu (phân phối, nhiều cơ sở); Quan Phù, Quan Phủ (cạnh tranh). Buôn bằng mưu trí, lương thiện: Cơ Cự Mão Dậu, Cơ Lương, Đồng Lương, Đồng Âm ở Ngọ | TVTH ch11, ch12 | Sách |
| Tài chính, ngân hàng, đầu tư, quỹ | Thiên Phủ (tài chính, ngân khố, tín dụng, ngân sách); Vũ Khúc (kinh tế); Lộc Tồn, Hóa Lộc; Thân cư Tài | TVTH ch10, ch11 | Sách |
| Kế toán, kiểm toán, thuế | Thiên Phủ (thuế, ngân sách); Thiên Tướng (con dấu, chính trực); Văn Xương (giấy tờ); Thiên Cơ (tính toán) | TVTH ch10, ch11 | Suy luận |
| Môi giới, đầu tư bất động sản | Thái Âm (bất động sản); Địa Kiếp đắc ở Điền (mua vào bán ra, trung gian BĐS); Thiên Mã (môi giới); Thanh Long Lưu Hà; Long Phượng (nhà cửa); Điền tốt và Tài có Lộc | TVTH ch11, ch12 | Sách |
| Giám đốc mua hàng, chuỗi cung ứng, logistics, xuất nhập khẩu | Thiên Mã (vận tải, giao dịch nơi xa, nghiên cứu thị trường nhiều nơi); Song Hao Mão Dậu (phân phối, vận tải); Vũ Khúc, Thiên Phủ (quản vốn); Quan Phù (đàm phán); Tả Hữu (điều khiển nhiều đơn vị) | TVTH ch10, ch11, ch12 | Suy luận |
| Livestream bán hàng, KOL, người dẫn chương trình | Tham Lang (bán hàng); sao hùng biện (Lưu Hà, Thái Tuế, Tấu Thư, Hóa Khoa, Cự Môn); Đào Hoa (sức hút khán giả); Thiên Hỷ, Hỷ Thần (giúp vui); Hóa Quyền (ảnh hưởng) | TVTH ch6 hùng biện, ch11 nghề kịch | Suy luận |
| Marketing, quảng cáo, truyền thông, PR | TVTH: quảng cáo thương mại cần tài hùng biện của giáo sư; Tấu Thư (ngoại giao, thuyết phục); Thái Tuế; Xương Khúc (nội dung); Hoa Cái, Long Phượng (thẩm mỹ hình ảnh) | TVTH ch11 | Suy luận |
| IT, kỹ sư phần mềm, dữ liệu | Thiên Cơ (máy móc, tinh xảo; đắc địa là kỹ sư); Thiên Cơ với Thái Âm hoặc Thiếu Dương, Thiếu Âm (máy điện tử); thêm sao học vấn (Khoa, Xương Khúc, Khôi Việt) | TVTH ch11 nghề kỹ nghệ | Suy luận |
| Điện, điện tử, phần cứng | Thái Dương, Thái Âm; Thiếu Dương, Thiếu Âm; Hỏa Tinh, Linh Tinh | TVTH ch11 nghề điện | Sách |
| Cơ khí, ô tô, kỹ thuật vận tải | Thiên Cơ với Thiên Mã (máy xe, tàu, máy bay); Thiên Hình (sản phẩm kim khí) | TVTH ch11 | Sách |
| Bác sĩ | Cơ Nguyệt Đồng Lương (cứu độ); Thiên Tướng; Thiên Y; trợ: Ân Quang, Thiên Quý, Thiên Quan, Thiên Phúc, Tả Hữu, Giải Thần, Thiên Giải, Địa Giải. Phải ở Mệnh, Thân hoặc Quan; ở Tài thì nghiêng về trục lợi | TVTH ch11 nghề y | Sách |
| Chuyên khoa y | Thiên Hình, Kiếp Sát (phẫu thuật, châm cứu); Âm Dương (mắt, thần kinh, tâm thần, chẩn đoán hình ảnh); Tuế Phá (răng); Phá Toái, Long Trì, Phượng Các (tai mũi họng); Mộc Dục, Thai, Đào, Hồng (sản phụ khoa); Thiên Mã, Kình, Đà (chỉnh hình); Bạch Hổ, Địa Kiếp (ung bướu) | TVTH ch11 | Sách |
| Dược, hóa chất | Thiên Y (thuốc men); Hóa Kỵ (dung dịch, hóa chất) | TVTH ch11 | Sách |
| Nha sĩ | Tuế Phá (răng); Thiên Hình hoặc Kiếp Sát (mổ xẻ); Tấu Thư hoặc Hồng Loan (khéo tay) | TVTH ch11 | Sách |
| Tư vấn tâm lý, chữa lành, công tác xã hội, nhân sự | Cơ Nguyệt Đồng Lương (phúc tinh, việc nghĩa); Âm Dương (tâm lý); Thiên Y; Thiên Lương; cung Nô tốt | TVTH ch11 | Suy luận |
| Kiến trúc sư, thiết kế nội thất | Long Trì, Phượng Các (nhà cửa, cảnh trí); Thái Âm (bất động sản); Tấu Thư, Hồng Loan (hoa tay mỹ nghệ) | TVTH ch11 | Sách |
| Giáo viên, giảng viên, đào tạo | Nói giỏi: Lưu Hà, Thái Tuế, Tấu Thư, Hóa Khoa. Học giỏi: Xương Khúc, Khôi Việt, Khoa, Nhật Nguyệt, Cự Cơ Mão Dậu, Cơ Lương Thìn Tuất, Long Phượng Bác Sĩ. Cung Nô tốt | TVTH ch11 | Sách |
| Luật sư, pháp chế, điều tra | Thái Tuế, Quan Phù, Quan Phủ (ngành luật); Thiên Hình (cầm luật hoặc bị luật); Cự Môn, Hóa Kỵ | TVTH ch11 | Sách |
| Chính trị, quản lý nhà nước | Sao của giáo và luật; thêm Phục Binh, Thiên Không (thủ đoạn); Tử Phủ, Khôi Việt, Tam Thai Bát Tọa | TVTH ch10, ch11 | Sách |
| Dịch thuật, ngoại ngữ | Tả Hữu với Hóa Khoa, hoặc Tả Hữu với Xương Khúc (nhiều thứ tiếng) | TVTH ch2, ch10, ch11 | Sách |
| Viết, báo chí, sáng tạo nội dung | Xương Khúc; Tấu Thư (giấy); Đà La (mực); Thiên Tướng (bút); Lưu Hà; Ân Quang, Thiên Quý (bài vở) | TVTH ch11 | Sách |
| Thợ cắt tóc, làm nail, trang điểm, spa | Hoa tay: Tấu Thư, Hồng Loan hoặc Thiên Cơ; dụng cụ nhọn: Thiên Hình (kéo, dao), Kiếp Sát (mũi kim); làm đẹp: Đào Hoa, Hồng Loan, Hoa Cái | TVTH ch11 nghề nữ công, thẩm mỹ | Suy luận |
| Thẩm mỹ viện, mỹ phẩm, bác sĩ thẩm mỹ | Đào Hoa, Hồng Loan, Hoa Cái (chưng diện, sửa sắc đẹp); thêm bộ sao y nếu là bác sĩ | TVTH ch11 | Sách |
| Thời trang, may đo, thiết kế | Tấu Thư, Hồng Loan hoặc Thiên Cơ; Thiên Hình hoặc Kiếp Sát (cắt, kim) | TVTH ch11 | Sách |
| Đầu bếp, ẩm thực, pha chế | Hóa Lộc (gu); Tấu Thư, Hồng Loan; Long Trì (khứu giác); Hóa Kỵ (vị giác); Thiên Trù | TVTH ch11 | Sách |
| Nhạc, ca sĩ, diễn viên, đạo diễn | Nhạc: Tấu Thư, Hóa Lộc, Phượng Các. Diễn: thêm Đào Hoa, Vũ Khúc, Thiên Hỷ, Hỷ Thần; nổi danh khi có Xương Khúc hoặc Thái Âm sáng, Thiên Việt | TVTH ch11 | Sách |
| Quân đội, công an, an ninh, thể thao | Võ cách: Sát Phá Liêm Tham đắc địa, Thất Sát, Kình Đà, Thiên Hình | TVTH ch10 | Sách |
| Rủi ro dính vào phi pháp, lừa đảo, băng nhóm | Phục Binh, Thiên Không (thủ đoạn); Hóa Kỵ, Thái Tuế đi cùng gian tinh (vu khống); Thiên Hình, Kiếp Sát (bạo lực); Hình Lực ở Mệnh trong lá số xấu; Kình Đà hãm; Liêm Tham ở Tị Hợi (hình ngục); Thiên Hình ở Tài xấu, thêm Song Hao hãm (tái phạm); Tả Hữu đi cùng là có bè nhóm | TVTH ch8, ch13 | Sách |

**Cách dùng dòng cuối.** Chỉ nhắc khi Mệnh, Thân, Phúc đều xấu và nhiều bộ sao trên cùng hội về. Viết thành nguy cơ bị lôi kéo, bị lừa hoặc thành nạn nhân, kèm cách tránh. Không phán một người là tội phạm.

**Khi sao rải rác, không đủ bộ:** nói năng khiếu (nói, viết, tính toán, hoa tay, máy móc, chăm sóc, buôn bán) và gợi ý hai, ba ngành hợp với năng khiếu đó, như TVTH khuyên.

## Phần 5–10: gia đạo, cung khác, đại hạn, lưu niên, sức khỏe, kế hoạch

### Phần 5. Gia đạo: Phúc, Phu, Tử, Phụ Mẫu, Huynh Đệ

- **Phúc:** dòng họ, phúc phần, tinh thần. Nói rõ được thừa hưởng tinh thần hay tài sản.
- **Phu Thê:** người bạn đời là người thế nào (chính tinh, Thai Phụ, Thiên Quý), gặp nhau qua đâu (xung chiếu, tam hợp). Khó khăn nói thẳng (sát tinh, Tuần Triệt, Hình, Tang). Lời khuyên tuổi cưới chỉ khi sách có căn cứ. Phi hóa Phu sang Tài: tiền và tình có dính nhau không.
- **Tử Tức:** tính con, khả năng con đến sớm hay muộn, dễ hay khó. Không kết luận giới tính con. Kèm lời khuyên y khoa thực tế.
- **Phụ Mẫu, Huynh Đệ:** sự hỗ trợ, góp vốn với người nhà, Phục Binh.
- Một đoạn “Lời nhắn” cho phần tình cảm. Không phán quyết kiểu định mệnh.

### Phần 6. Các cung còn lại

- **Điền Trạch:** nhà đất, lúc nào nên mua, có sao BĐS không.
- **Nô Bộc:** bạn bè, nhân sự, khách hàng; ai giúp, ai lấy tiếng; đây cũng là cung xem nghề dạy học và quản lý người.
- **Tật Ách:** tóm tắt, chi tiết để ở Phần 8.

### Phần 7. Đại hạn

- Bảng các đại hạn: tuổi âm, năm dương lịch, cung, ý nghĩa một dòng.
- **Đại hạn hiện tại và hai đại hạn kế tiếp**, mỗi đại hạn: cung đại hạn, Tứ Hóa theo can, Lộc Tồn, Kình, Đà, Mã đại hạn rơi vào đâu, điểm sáng, điểm tối, lời khuyên cả 10 năm.
- Chỉ ra đại hạn đẹp nhất để bứt phá và năm mở màn của nó.
- Nguyên tắc: đại hạn hoạt động trong khuôn khổ Mệnh và Thân (TVTH).

### Phần 8. Sức khỏe và đi lại

| Cần đọc | Sao gợi ý (TVTH ch15, ch16) |
| --- | --- |
| Bệnh theo chính tinh ở Tật, Mệnh, Thân | Cự Môn (tiêu hóa, miệng họng); Thái Âm hãm (âm hư, nội tiết nữ); Nhật Nguyệt (mắt, thần kinh); Bạch Hổ (máu) |
| Tay chân, tai nạn | Kình Đà gặp Tuần Triệt; Thiên Mã gặp Đà La; lưu Mã gặp Tuần Triệt (xe cộ) |
| Sao giải | Thiên Quan, Thiên Y, Giải Thần, Thiên Giải, Địa Giải |

- Bảng xe cộ, tai nạn theo năm: năm, tiểu hạn, sao lưu đáng lo, mức cẩn thận, cách giữ mình cụ thể.
- Luôn khuyên khám thực tế. Không luận thọ yểu.

### Phần 9. Lưu niên 7–10 năm tới và thời điểm mạo hiểm

Mỗi năm một mục: tiểu hạn, lưu Thái Tuế, lưu Tứ Hóa, lưu Lộc Tồn, Kình, Đà, Mã; sao lưu chồng lên sao gốc thì nghĩa tăng gấp đôi. Sau đó “Đọc ra” và “Nên làm” bằng việc cụ thể trong đời sống hiện đại (đổi việc, mở shop, ký hợp đồng, mua nhà, cưới, đi xa).

Cuối phần là bảng 4 mức: mạo hiểm lớn nhất, vừa, nhỏ, không nên mạo hiểm. Mỗi mức ghi thời điểm và lý do.

### Phần 10. Kế hoạch hành động

- Ba giai đoạn theo đại hạn, mỗi giai đoạn 3–5 việc cụ thể.
- Bảng “điểm tối và thói quen bù”: mỗi điểm tối của lá số một thói quen đo được.

### Lời kết

Thư ngắn, thâm tình: nhắc lại điểm mạnh nhất, điều đáng lo nhất, đại hạn để bứt lên, và tinh thần “tận nhân lực, tri thiên mạng” (TVTH). Không thêm mục lưu ý về độ tin cậy hay lời miễn trừ ở cuối bài.

## Danh sách kiểm tra trước khi gửi

- [ ] Không câu nào nhắc lại thông tin người xem đã kể như thể lá số tiết lộ.
- [ ] Mỗi kết luận đứng sau phần đọc sao, không đứng trước.
- [ ] Mỗi kết luận có tên sao và cung làm căn cứ.
- [ ] Không còn đoạn văn mẫu dùng được cho lá số khác.
- [ ] Mỗi cung chính có ngành nghề và tình huống hiện đại, có sao gây ra.
- [ ] Bảng nghề nghiệp chỉ gồm nghề có ít nhất hai sao hội về.
- [ ] Câu phú đã đối chiếu với sách; điều kiện chưa đủ thì ghi “ứng một phần”.
- [ ] Phần ngoài sách đã ghi rõ.
- [ ] Lưu niên, sao lưu đã tính lại theo can chi từng năm.
- [ ] Giọng văn gọi “bạn”, thâm tình, thẳng, có động viên về công danh; không lời phán định mệnh.

`;
