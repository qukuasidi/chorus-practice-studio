# 逐曲校谱总台账 · B1

本表由 node tools/proof.mjs 从冻结原件生成。只记录核验范围，尚无人工签名。各曲的分母取自工程快照。原稿有而工程遗漏的内容，另由两名校谱人员按页按系统反向清点。

| 曲目 | 工程 | 小节 | 事件 | 音头 | 无音头 | 连线 | CSV 待核 | 声部页候选 | 状态 |
|---|---|---:|---:|---:|---:|---:|---:|---:|---|
| 河 | river | 98 | 3661 | 4692 | 0 | 269 | 0 | 0 | 待双签 |
| 我不知道风是在哪一个方向吹 | wind | 39 | 1382 | 1418 | 168 | 97 | 0 | 0 | 待双签 |
| 茨冈（Zigeunerleben） | zigu | 99 | 3860 | 4180 | 504 | 223 | 0 | 0 | 待双签 |
| 我期待 | hope | 110 | 2717 | 3523 | 52 | 265 | 0 | 0 | 待双签 |
| 三月桃花心中开 | peach | 53 | 2230 | 2383 | 0 | 216 | 9 | 0 | 待双签 |
| 领航 | lead | 79 | 3095 | 3885 | 3 | 147 | 0 | 0 | 待双签 |
| 草原夜色美 | grass | 72 | 1696 | 1696 | 0 | 239 | 31 | 0 | 待双签 |
| 猜调 | caidiao | 137 | 2983 | 2983 | 0 | 83 | 21 | 0 | 待双签 |
| As Long As I Have Music | english | 89 | 2187 | 2183 | 4 | 141 | 13 | 0 | 待双签 |
| 万泉河水 | wan | 184 | 293 | 293 | 0 | 35 | 3 | 920 | 待双签 |
| 青春舞曲 | youth | 69 | 2405 | 3237 | 0 | 21 | 0 | 0 | 待双签 |
| 那天一個衝動我加入合唱團 | chorus | 79 | 3125 | 4136 | 159 | 247 | 36 | 0 | 待双签 |
| 世界赠与我的 | world | 61 | 2250 | 2077 | 179 | 365 | 87 | 0 | 待双签 |
| 苗女仰阿莎 | asha | 88 | 2011 | 2666 | 0 | 49 | 0 | 0 | 待双签 |
| 北极星（Northern Lights／北极光） | polaris | 70 | 1176 | 1176 | 0 | 105 | 0 | 0 | 待双签 |
| 沉默的荣耀 | honor | 57 | 2116 | 2602 | 0 | 135 | 0 | 0 | 待双签 |

## 核验与挂接

在 [待核索引](../assets/review/pending.json) 按 key 查原件路径、SHA-256、物理行号、列名与原值。200 条均待核。[声部页候选](../assets/review/pages.json) 以 barId 与 staffId 联合定位，共 920 条。缺省页与候选页同时保留。工程摘要见 [冻结版次](../assets/review/frozen.json)。

校订人员新建 editions/<songId>/<edition>/，独立保存 score.json、changes.jsonl 和 approval.json。每条记录包含 songId、edition、baseSha256、sourceHash、page、system、box、staff、voice、barId、at、noteId、headId、expected、actual、status、reviewer、证据文件和关联 key。缺项写 null 并说明原因。先逐音独立核对，再由另一位复核，approval.json 记录两名不同人员、时间、校订文件哈希与未决项数量。未决数非零禁止发布，禁止直接覆盖基线。通过后由发布负责人另行登记可选版次，重跑音乐、排版和交换门禁。

## 200 条原始记录索引

- caidiao-2　assets/caidiao/score-review-pending.csv 第 2 行　1,16,A1,延长,fermata,493.84,401.31,原谱符号已读；需避免与已有演奏延长重复
- caidiao-3　assets/caidiao/score-review-pending.csv 第 3 行　1,16,A2,延长,fermata,493.84,401.31,原谱符号已读；需避免与已有演奏延长重复
- caidiao-4　assets/caidiao/score-review-pending.csv 第 4 行　1,16,B1,延长,fermata,493.84,507.04,原谱符号已读；需避免与已有演奏延长重复
- caidiao-5　assets/caidiao/score-review-pending.csv 第 5 行　1,16,B2,延长,fermata,493.84,507.04,原谱符号已读；需避免与已有演奏延长重复
- caidiao-6　assets/caidiao/score-review-pending.csv 第 6 行　1,16,S1,延长,fermata,493.84,350.83,原谱符号已读；需避免与已有演奏延长重复
- caidiao-7　assets/caidiao/score-review-pending.csv 第 7 行　1,16,S2,延长,fermata,493.84,350.83,原谱符号已读；需避免与已有演奏延长重复
- caidiao-8　assets/caidiao/score-review-pending.csv 第 8 行　1,16,T1,延长,fermata,493.84,451.8,原谱符号已读；需避免与已有演奏延长重复
- caidiao-9　assets/caidiao/score-review-pending.csv 第 9 行　1,16,T2,延长,fermata,493.84,451.8,原谱符号已读；需避免与已有演奏延长重复
- caidiao-10　assets/caidiao/score-review-pending.csv 第 10 行　7,110,B,渐强弱,diminuendo,493.07,740.84,纸谱存在发夹线，起止有一端不能唯一锚定
- caidiao-11　assets/caidiao/score-review-pending.csv 第 11 行　9,126,S,hold,fermata,392.09,66.29,明确谱符存在，编辑谱端点与记号锚点无法唯一对应
- caidiao-12　assets/caidiao/score-review-pending.csv 第 12 行　9,134,A1,延长,fermata,150.95,643.59,原谱符号已读；需避免与已有演奏延长重复
- caidiao-13　assets/caidiao/score-review-pending.csv 第 13 行　9,134,A2,延长,fermata,150.95,643.59,原谱符号已读；需避免与已有演奏延长重复
- caidiao-14　assets/caidiao/score-review-pending.csv 第 14 行　9,134,B1,延长,fermata,150.95,749.44,原谱符号已读；需避免与已有演奏延长重复
- caidiao-15　assets/caidiao/score-review-pending.csv 第 15 行　9,134,B2,延长,fermata,150.95,749.44,原谱符号已读；需避免与已有演奏延长重复
- caidiao-16　assets/caidiao/score-review-pending.csv 第 16 行　9,134,S1,延长,fermata,150.95,585.53,原谱符号已读；需避免与已有演奏延长重复
- caidiao-17　assets/caidiao/score-review-pending.csv 第 17 行　9,134,S2,延长,fermata,150.95,585.53,原谱符号已读；需避免与已有演奏延长重复
- caidiao-18　assets/caidiao/score-review-pending.csv 第 18 行　9,134,T,hold,fermata,150.95,691.25,明确谱符存在，编辑谱端点与记号锚点无法唯一对应
- caidiao-19　assets/caidiao/score-review-pending.csv 第 19 行　9,136,A,渐强弱,crescendo,355.48,630.62,纸谱存在发夹线，起止有一端不能唯一锚定
- caidiao-20　assets/caidiao/score-review-pending.csv 第 20 行　9,136,B,渐强弱,crescendo,355.48,743.66,纸谱存在发夹线，起止有一端不能唯一锚定
- caidiao-21　assets/caidiao/score-review-pending.csv 第 21 行　9,136,S,渐强弱,crescendo,355.48,581.67,纸谱存在发夹线，起止有一端不能唯一锚定
- caidiao-22　assets/caidiao/score-review-pending.csv 第 22 行　9,136,T,渐强弱,crescendo,355.48,687.53,纸谱存在发夹线，起止有一端不能唯一锚定
- chorus-2　assets/chorus/symbols-pending.csv 第 2 行　8,,原谱,,202.25,799.26,f,已辨识原谱力度，声部与拍点仍待唯一定位
- chorus-3　assets/chorus/symbols-pending.csv 第 3 行　8,21,Piano,,182.88,1183.46,f,原谱力度在相邻声部或两个拍点之间
- chorus-4　assets/chorus/symbols-pending.csv 第 4 行　9,,原谱,,347.87,107.85,f,已辨识原谱力度，声部与拍点仍待唯一定位
- chorus-5　assets/chorus/symbols-pending.csv 第 5 行　9,,原谱,,347.87,207.63,f,已辨识原谱力度，声部与拍点仍待唯一定位
- chorus-6　assets/chorus/symbols-pending.csv 第 6 行　9,,原谱,,347.87,300.1,f,已辨识原谱力度，声部与拍点仍待唯一定位
- chorus-7　assets/chorus/symbols-pending.csv 第 7 行　9,,原谱,,347.87,398.22,f,已辨识原谱力度，声部与拍点仍待唯一定位
- chorus-8　assets/chorus/symbols-pending.csv 第 8 行　9,,原谱,,581.78,741.34,mf,已辨识原谱力度，声部与拍点仍待唯一定位
- chorus-9　assets/chorus/symbols-pending.csv 第 9 行　9,,原谱,,581.78,840.04,mf,已辨识原谱力度，声部与拍点仍待唯一定位
- chorus-10　assets/chorus/symbols-pending.csv 第 10 行　9,,原谱,,194.85,929.59,f,已辨识原谱力度，声部与拍点仍待唯一定位
- chorus-11　assets/chorus/symbols-pending.csv 第 11 行　9,,原谱,,581.78,929.59,mf,已辨识原谱力度，声部与拍点仍待唯一定位
- chorus-12　assets/chorus/symbols-pending.csv 第 12 行　9,,原谱,,194.85,1023.92,f,已辨识原谱力度，声部与拍点仍待唯一定位
- chorus-13　assets/chorus/symbols-pending.csv 第 13 行　9,,原谱,,581.78,1023.62,mf,已辨识原谱力度，声部与拍点仍待唯一定位
- chorus-14　assets/chorus/symbols-pending.csv 第 14 行　10,30,Piano,,182.88,936.12,mf,原谱力度在相邻声部或两个拍点之间
- chorus-15　assets/chorus/symbols-pending.csv 第 15 行　11,38,Piano,,182.88,794.19,mp,原谱力度在相邻声部或两个拍点之间
- chorus-16　assets/chorus/symbols-pending.csv 第 16 行　12,,原谱,,430.51,922.68,p,已辨识原谱力度，声部与拍点仍待唯一定位
- chorus-17　assets/chorus/symbols-pending.csv 第 17 行　12,,原谱,,430.51,1019.24,p,已辨识原谱力度，声部与拍点仍待唯一定位
- chorus-18　assets/chorus/symbols-pending.csv 第 18 行　15,,原谱,,202.25,396.17,f,已辨识原谱力度，声部与拍点仍待唯一定位
- chorus-19　assets/chorus/symbols-pending.csv 第 19 行　15,,原谱,,347.87,718.17,f,已辨识原谱力度，声部与拍点仍待唯一定位
- chorus-20　assets/chorus/symbols-pending.csv 第 20 行　15,,原谱,,347.87,816.19,f,已辨识原谱力度，声部与拍点仍待唯一定位
- chorus-21　assets/chorus/symbols-pending.csv 第 21 行　15,,原谱,,347.87,918.3,f,已辨识原谱力度，声部与拍点仍待唯一定位
- chorus-22　assets/chorus/symbols-pending.csv 第 22 行　15,,原谱,,347.87,1015.84,f,已辨识原谱力度，声部与拍点仍待唯一定位
- chorus-23　assets/chorus/symbols-pending.csv 第 23 行　16,,原谱,,581.78,112.52,mf,已辨识原谱力度，声部与拍点仍待唯一定位
- chorus-24　assets/chorus/symbols-pending.csv 第 24 行　16,,原谱,,581.78,211.23,mf,已辨识原谱力度，声部与拍点仍待唯一定位
- chorus-25　assets/chorus/symbols-pending.csv 第 25 行　16,,原谱,,194.85,300.78,f,已辨识原谱力度，声部与拍点仍待唯一定位
- chorus-26　assets/chorus/symbols-pending.csv 第 26 行　16,,原谱,,581.78,300.78,mf,已辨识原谱力度，声部与拍点仍待唯一定位
- chorus-27　assets/chorus/symbols-pending.csv 第 27 行　16,,原谱,,194.85,395.3,f,已辨识原谱力度，声部与拍点仍待唯一定位
- chorus-28　assets/chorus/symbols-pending.csv 第 28 行　16,,原谱,,581.78,395.1,mf,已辨识原谱力度，声部与拍点仍待唯一定位
- chorus-29　assets/chorus/symbols-pending.csv 第 29 行　17,,原谱,,529.89,566.91,mp,已辨识原谱力度，声部与拍点仍待唯一定位
- chorus-30　assets/chorus/symbols-pending.csv 第 30 行　19,,原谱,,587.13,112.33,p,已辨识原谱力度，声部与拍点仍待唯一定位
- chorus-31　assets/chorus/symbols-pending.csv 第 31 行　19,,原谱,,587.13,200.03,p,已辨识原谱力度，声部与拍点仍待唯一定位
- chorus-32　assets/chorus/symbols-pending.csv 第 32 行　19,,原谱,,587.13,295.04,p,已辨识原谱力度，声部与拍点仍待唯一定位
- chorus-33　assets/chorus/symbols-pending.csv 第 33 行　19,,原谱,,587.13,390.14,p,已辨识原谱力度，声部与拍点仍待唯一定位
- chorus-34　assets/chorus/symbols-pending.csv 第 34 行　19,,原谱,,638.62,1185.01,p,已辨识原谱力度，声部与拍点仍待唯一定位
- chorus-35　assets/chorus/symbols-pending.csv 第 35 行　14,53,A、B,,,,口白,保留原谱文字与全小节休止延长。口白未分配演唱拍位。
- chorus-36　assets/chorus/symbols-pending.csv 第 36 行　5–20,参见 PDF,合唱与钢琴,,,,部分曲线、连奏、跨层力度,能与 MIDI、拍点和端点一致的已导入。其余对照 PDF。
- chorus-37　assets/chorus/symbols-pending.csv 第 37 行　5–20,参见 PDF,合唱与钢琴,,,,手写声部首字母、少量演唱提示,保留原 PDF。没有核实为统一唱谱要求的批注不转成奏法。
- english-2　assets/english/score-review-pending.csv 第 2 行　3,30,B,art,['tenuto'],558.37,569.92,明确谱符存在，编辑谱端点与记号锚点无法唯一对应
- english-3　assets/english/score-review-pending.csv 第 3 行　3,30,B,art,['tenuto'],537.22,569.92,明确谱符存在，编辑谱端点与记号锚点无法唯一对应
- english-4　assets/english/score-review-pending.csv 第 4 行　4,34,A,渐强弱,crescendo,508.44,132.8,纸谱存在发夹线，起止有一端不能唯一锚定
- english-5　assets/english/score-review-pending.csv 第 5 行　4,34,B,渐强弱,crescendo,508.66,263.91,纸谱存在发夹线，起止有一端不能唯一锚定
- english-6　assets/english/score-review-pending.csv 第 6 行　4,34,S,渐强弱,crescendo,508.44,64.46,纸谱存在发夹线，起止有一端不能唯一锚定
- english-7　assets/english/score-review-pending.csv 第 7 行　4,34,T,渐强弱,crescendo,508.44,199.42,纸谱存在发夹线，起止有一端不能唯一锚定
- english-8　assets/english/score-review-pending.csv 第 8 行　9,63,全曲,行曲,第二房,,,音频按原谱顺序反复；当前编辑谱把回跳段展开，小节内的歌词和拍位已经逐遍确认
- english-9　assets/english/score-review-pending.csv 第 9 行　10,70,A1,延长,fermata,271.89,134.29,原谱符号已读；需避免与已有演奏延长重复
- english-10　assets/english/score-review-pending.csv 第 10 行　10,70,A2,延长,fermata,271.89,134.29,原谱符号已读；需避免与已有演奏延长重复
- english-11　assets/english/score-review-pending.csv 第 11 行　11,81,S1,延长,fermata,385.28,74.5,原谱符号已读；需避免与已有演奏延长重复
- english-12　assets/english/score-review-pending.csv 第 12 行　11,81,S2,延长,fermata,385.28,74.5,原谱符号已读；需避免与已有演奏延长重复
- english-13　assets/english/score-review-pending.csv 第 13 行　11,81,T1,延长,fermata,385.28,211.17,原谱符号已读；需避免与已有演奏延长重复
- english-14　assets/english/score-review-pending.csv 第 14 行　11,81,T2,延长,fermata,385.28,211.17,原谱符号已读；需避免与已有演奏延长重复
- grass-2　assets/grass/score-review-pending.csv 第 2 行　1,15,T,dynamic,mp,465.58,705.1,明确谱符存在，编辑谱端点与记号锚点无法唯一对应
- grass-3　assets/grass/score-review-pending.csv 第 3 行　2,18,B,渐强弱,diminuendo,353.97,248.07,纸谱存在发夹线，起止有一端不能唯一锚定
- grass-4　assets/grass/score-review-pending.csv 第 4 行　2,18,S,渐强弱,diminuendo,353.97,73.21,纸谱存在发夹线，起止有一端不能唯一锚定
- grass-5　assets/grass/score-review-pending.csv 第 5 行　2,18,T,渐强弱,diminuendo,346.13,200.1,纸谱存在发夹线，起止有一端不能唯一锚定
- grass-6　assets/grass/score-review-pending.csv 第 6 行　3,34,B,渐强弱,diminuendo,294.44,482.85,纸谱存在发夹线，起止有一端不能唯一锚定
- grass-7　assets/grass/score-review-pending.csv 第 7 行　3,34,S,渐强弱,diminuendo,294.44,305.33,纸谱存在发夹线，起止有一端不能唯一锚定
- grass-8　assets/grass/score-review-pending.csv 第 8 行　3,34,T,渐强弱,diminuendo,294.44,422.52,纸谱存在发夹线，起止有一端不能唯一锚定
- grass-9　assets/grass/score-review-pending.csv 第 9 行　3,38,A,渐强弱,crescendo,224.55,627.28,纸谱存在发夹线，起止有一端不能唯一锚定
- grass-10　assets/grass/score-review-pending.csv 第 10 行　3,38,B,渐强弱,crescendo,224.55,754.7,纸谱存在发夹线，起止有一端不能唯一锚定
- grass-11　assets/grass/score-review-pending.csv 第 11 行　3,40,A,渐强弱,diminuendo,371.9,617.71,纸谱存在发夹线，起止有一端不能唯一锚定
- grass-12　assets/grass/score-review-pending.csv 第 12 行　3,40,B,渐强弱,diminuendo,416.42,750.05,纸谱存在发夹线，起止有一端不能唯一锚定
- grass-13　assets/grass/score-review-pending.csv 第 13 行　3,40,S,渐强弱,diminuendo,366.86,549.68,纸谱存在发夹线，起止有一端不能唯一锚定
- grass-14　assets/grass/score-review-pending.csv 第 14 行　3,40,T,渐强弱,diminuendo,372.04,675.51,纸谱存在发夹线，起止有一端不能唯一锚定
- grass-15　assets/grass/score-review-pending.csv 第 15 行　4,43,A,渐强弱,crescendo,198.77,120.91,纸谱存在发夹线，起止有一端不能唯一锚定
- grass-16　assets/grass/score-review-pending.csv 第 16 行　4,43,S,渐强弱,crescendo,198.77,60.06,纸谱存在发夹线，起止有一端不能唯一锚定
- grass-17　assets/grass/score-review-pending.csv 第 17 行　4,43,T,渐强弱,crescendo,198.77,184.56,纸谱存在发夹线，起止有一端不能唯一锚定
- grass-18　assets/grass/score-review-pending.csv 第 18 行　4,44,A,渐强弱,diminuendo,271.85,119.72,纸谱存在发夹线，起止有一端不能唯一锚定
- grass-19　assets/grass/score-review-pending.csv 第 19 行　4,44,B,渐强弱,diminuendo,314.64,247.14,纸谱存在发夹线，起止有一端不能唯一锚定
- grass-20　assets/grass/score-review-pending.csv 第 20 行　4,44,S,渐强弱,diminuendo,280.36,58.4,纸谱存在发夹线，起止有一端不能唯一锚定
- grass-21　assets/grass/score-review-pending.csv 第 21 行　4,44,T,渐强弱,diminuendo,280.49,179.84,纸谱存在发夹线，起止有一端不能唯一锚定
- grass-22　assets/grass/score-review-pending.csv 第 22 行　4,45,A,dynamic,p,388.92,123.4,明确谱符存在，编辑谱端点与记号锚点无法唯一对应
- grass-23　assets/grass/score-review-pending.csv 第 23 行　4,45,S,dynamic,p,388.92,61.2,明确谱符存在，编辑谱端点与记号锚点无法唯一对应
- grass-24　assets/grass/score-review-pending.csv 第 24 行　4,45,T,dynamic,p,388.92,186.9,明确谱符存在，编辑谱端点与记号锚点无法唯一对应
- grass-25　assets/grass/score-review-pending.csv 第 25 行　4,57,T,dynamic,mp,450.44,706.3,明确谱符存在，编辑谱端点与记号锚点无法唯一对应
- grass-26　assets/grass/score-review-pending.csv 第 26 行　5,60,B,渐强弱,diminuendo,362.74,198.77,纸谱存在发夹线，起止有一端不能唯一锚定
- grass-27　assets/grass/score-review-pending.csv 第 27 行　5,61,B,dynamic,p,485.12,210.7,明确谱符存在，编辑谱端点与记号锚点无法唯一对应
- grass-28　assets/grass/score-review-pending.csv 第 28 行　5,61,S,dynamic,p,501.46,71.9,明确谱符存在，编辑谱端点与记号锚点无法唯一对应
- grass-29　assets/grass/score-review-pending.csv 第 29 行　5,70,A,渐强弱,diminuendo,405.92,644.95,纸谱存在发夹线，起止有一端不能唯一锚定
- grass-30　assets/grass/score-review-pending.csv 第 30 行　5,70,B,渐强弱,diminuendo,405.92,751.64,纸谱存在发夹线，起止有一端不能唯一锚定
- grass-31　assets/grass/score-review-pending.csv 第 31 行　5,70,S,渐强弱,diminuendo,405.92,585.56,纸谱存在发夹线，起止有一端不能唯一锚定
- grass-32　assets/grass/score-review-pending.csv 第 32 行　5,70,T,渐强弱,diminuendo,405.92,696.1,纸谱存在发夹线，起止有一端不能唯一锚定
- peach-2　assets/peach/score-review-pending.csv 第 2 行　3,14,B,dynamic,mf,180.08,285.7,明确谱符存在，编辑谱端点与记号锚点无法唯一对应
- peach-3　assets/peach/score-review-pending.csv 第 3 行　5,26,B,dynamic,mp,110.74,304.2,明确谱符存在，编辑谱端点与记号锚点无法唯一对应
- peach-4　assets/peach/score-review-pending.csv 第 4 行　5,26,S,dynamic,mp,112.11,145.5,明确谱符存在，编辑谱端点与记号锚点无法唯一对应
- peach-5　assets/peach/score-review-pending.csv 第 5 行　5,26,T,dynamic,mp,112.94,250.0,明确谱符存在，编辑谱端点与记号锚点无法唯一对应
- peach-6　assets/peach/score-review-pending.csv 第 6 行　7,42,A,dynamic,ff,393.44,558.1,明确谱符存在，编辑谱端点与记号锚点无法唯一对应
- peach-7　assets/peach/score-review-pending.csv 第 7 行　7,42,S,dynamic,ff,393.44,507.0,明确谱符存在，编辑谱端点与记号锚点无法唯一对应
- peach-8　assets/peach/score-review-pending.csv 第 8 行　7,42,Solo,dynamic,ff,393.44,455.9,明确谱符存在，编辑谱端点与记号锚点无法唯一对应
- peach-9　assets/peach/score-review-pending.csv 第 9 行　7,43,B,dynamic,ff,468.14,662.0,明确谱符存在，编辑谱端点与记号锚点无法唯一对应
- peach-10　assets/peach/score-review-pending.csv 第 10 行　7,43,T,dynamic,ff,468.14,606.8,明确谱符存在，编辑谱端点与记号锚点无法唯一对应
- wan-2　assets/wan/symbols-pending.csv 第 2 行　19,177,女声,,,,松／送,女声分谱印「松红军」，男声印「送红军」。分别保留原文。
- wan-3　assets/wan/symbols-pending.csv 第 3 行　19、22,169、172,女声与男声,,,,倚音谱形,歌词已按当前工程倚音和主音的起拍对应。主音之后连有延音，当前仍沿用已核实的占拍时间。
- wan-4　assets/wan/symbols-pending.csv 第 4 行　19、22,参见 PDF,女声与男声,,,,呼吸、跨系统线条,端点未与工程唯一匹配的弧线仍可在 PDF 核对。
- world-2　assets/world/score-review-pending.csv 第 2 行　1,1,T,渐强弱,crescendo,161.78,359.45,纸谱存在发夹线，起止有一端不能唯一锚定
- world-3　assets/world/score-review-pending.csv 第 3 行　1,2,A,渐强弱,crescendo,282.9,291.63,纸谱存在发夹线，起止有一端不能唯一锚定
- world-4　assets/world/score-review-pending.csv 第 4 行　1,2,S,渐强弱,crescendo,284.78,213.39,纸谱存在发夹线，起止有一端不能唯一锚定
- world-5　assets/world/score-review-pending.csv 第 5 行　1,3,A,渐强弱,crescendo,446.22,289.92,纸谱存在发夹线，起止有一端不能唯一锚定
- world-6　assets/world/score-review-pending.csv 第 6 行　1,3,B,渐强弱,crescendo,438.36,420.61,纸谱存在发夹线，起止有一端不能唯一锚定
- world-7　assets/world/score-review-pending.csv 第 7 行　1,3,S,渐强弱,crescendo,446.22,231.32,纸谱存在发夹线，起止有一端不能唯一锚定
- world-8　assets/world/score-review-pending.csv 第 8 行　1,3,T,渐强弱,crescendo,436.14,358.6,纸谱存在发夹线，起止有一端不能唯一锚定
- world-9　assets/world/score-review-pending.csv 第 9 行　1,5,A,渐强弱,crescendo,232.68,568.04,纸谱存在发夹线，起止有一端不能唯一锚定
- world-10　assets/world/score-review-pending.csv 第 10 行　1,6,T,渐强弱,crescendo,280.34,624.75,纸谱存在发夹线，起止有一端不能唯一锚定
- world-11　assets/world/score-review-pending.csv 第 11 行　1,8,A,hold,fermata,550.13,576.92,明确谱符存在，编辑谱端点与记号锚点无法唯一对应
- world-12　assets/world/score-review-pending.csv 第 12 行　1,8,A,渐强弱,diminuendo,513.53,573.16,纸谱存在发夹线，起止有一端不能唯一锚定
- world-13　assets/world/score-review-pending.csv 第 13 行　1,8,B,hold,fermata,531.17,685.06,明确谱符存在，编辑谱端点与记号锚点无法唯一对应
- world-14　assets/world/score-review-pending.csv 第 14 行　1,8,S,hold,fermata,550.13,515.25,明确谱符存在，编辑谱端点与记号锚点无法唯一对应
- world-15　assets/world/score-review-pending.csv 第 15 行　1,8,S,渐强弱,diminuendo,513.87,513.03,纸谱存在发夹线，起止有一端不能唯一锚定
- world-16　assets/world/score-review-pending.csv 第 16 行　1,8,T,hold,fermata,531.17,632.78,明确谱符存在，编辑谱端点与记号锚点无法唯一对应
- world-17　assets/world/score-review-pending.csv 第 17 行　2,12,S,渐强弱,diminuendo,552.32,45.63,纸谱存在发夹线，起止有一端不能唯一锚定
- world-18　assets/world/score-review-pending.csv 第 18 行　2,15,A,渐强弱,crescendo,186.88,559.81,纸谱存在发夹线，起止有一端不能唯一锚定
- world-19　assets/world/score-review-pending.csv 第 19 行　2,15,B,渐强弱,crescendo,117.76,674.57,纸谱存在发夹线，起止有一端不能唯一锚定
- world-20　assets/world/score-review-pending.csv 第 20 行　2,15,S,渐强弱,crescendo,184.72,502.68,纸谱存在发夹线，起止有一端不能唯一锚定
- world-21　assets/world/score-review-pending.csv 第 21 行　2,15,T,渐强弱,crescendo,204.37,617.11,纸谱存在发夹线，起止有一端不能唯一锚定
- world-22　assets/world/score-review-pending.csv 第 22 行　2,16,A,dynamic,f,291.99,562.48,明确谱符存在，编辑谱端点与记号锚点无法唯一对应
- world-23　assets/world/score-review-pending.csv 第 23 行　2,16,B,渐强弱,diminuendo,321.47,669.58,纸谱存在发夹线，起止有一端不能唯一锚定
- world-24　assets/world/score-review-pending.csv 第 24 行　2,16,S,dynamic,f,291.99,505.18,明确谱符存在，编辑谱端点与记号锚点无法唯一对应
- world-25　assets/world/score-review-pending.csv 第 25 行　2,16,T,dynamic,f,290.82,620.77,明确谱符存在，编辑谱端点与记号锚点无法唯一对应
- world-26　assets/world/score-review-pending.csv 第 26 行　2,17,A,渐强弱,crescendo,422.9,558.81,纸谱存在发夹线，起止有一端不能唯一锚定
- world-27　assets/world/score-review-pending.csv 第 27 行　2,17,B,渐强弱,crescendo,422.9,674.74,纸谱存在发夹线，起止有一端不能唯一锚定
- world-28　assets/world/score-review-pending.csv 第 28 行　2,17,T,渐强弱,crescendo,443.89,621.44,纸谱存在发夹线，起止有一端不能唯一锚定
- world-29　assets/world/score-review-pending.csv 第 29 行　2,18,A,渐强弱,diminuendo,500.69,558.15,纸谱存在发夹线，起止有一端不能唯一锚定
- world-30　assets/world/score-review-pending.csv 第 30 行　2,18,B,渐强弱,diminuendo,500.69,674.91,纸谱存在发夹线，起止有一端不能唯一锚定
- world-31　assets/world/score-review-pending.csv 第 31 行　2,18,S,渐强弱,diminuendo,535.83,501.85,纸谱存在发夹线，起止有一端不能唯一锚定
- world-32　assets/world/score-review-pending.csv 第 32 行　2,18,T,渐强弱,diminuendo,500.69,620.27,纸谱存在发夹线，起止有一端不能唯一锚定
- world-33　assets/world/score-review-pending.csv 第 33 行　3,19,A,渐强弱,crescendo,196.04,108.09,纸谱存在发夹线，起止有一端不能唯一锚定
- world-34　assets/world/score-review-pending.csv 第 34 行　3,19,A,渐强弱,diminuendo,119.92,111.26,纸谱存在发夹线，起止有一端不能唯一锚定
- world-35　assets/world/score-review-pending.csv 第 35 行　3,19,B,dynamic,p,94.54,217.69,明确谱符存在，编辑谱端点与记号锚点无法唯一对应
- world-36　assets/world/score-review-pending.csv 第 36 行　3,19,B,渐强弱,crescendo,189.21,218.53,纸谱存在发夹线，起止有一端不能唯一锚定
- world-37　assets/world/score-review-pending.csv 第 37 行　3,19,B,渐强弱,diminuendo,123.26,217.53,纸谱存在发夹线，起止有一端不能唯一锚定
- world-38　assets/world/score-review-pending.csv 第 38 行　3,19,T,dynamic,p,92.54,166.72,明确谱符存在，编辑谱端点与记号锚点无法唯一对应
- world-39　assets/world/score-review-pending.csv 第 39 行　3,19,T,渐强弱,crescendo,195.88,165.73,纸谱存在发夹线，起止有一端不能唯一锚定
- world-40　assets/world/score-review-pending.csv 第 40 行　3,19,T,渐强弱,diminuendo,119.92,166.39,纸谱存在发夹线，起止有一端不能唯一锚定
- world-41　assets/world/score-review-pending.csv 第 41 行　3,20,A,渐强弱,crescendo,311.47,108.09,纸谱存在发夹线，起止有一端不能唯一锚定
- world-42　assets/world/score-review-pending.csv 第 42 行　3,20,A,渐强弱,diminuendo,245.68,108.76,纸谱存在发夹线，起止有一端不能唯一锚定
- world-43　assets/world/score-review-pending.csv 第 43 行　3,20,B,渐强弱,crescendo,305.31,218.53,纸谱存在发夹线，起止有一端不能唯一锚定
- world-44　assets/world/score-review-pending.csv 第 44 行　3,20,B,渐强弱,diminuendo,250.34,216.86,纸谱存在发夹线，起止有一端不能唯一锚定
- world-45　assets/world/score-review-pending.csv 第 45 行　3,20,T,渐强弱,crescendo,311.31,165.73,纸谱存在发夹线，起止有一端不能唯一锚定
- world-46　assets/world/score-review-pending.csv 第 46 行　3,20,T,渐强弱,diminuendo,244.85,167.22,纸谱存在发夹线，起止有一端不能唯一锚定
- world-47　assets/world/score-review-pending.csv 第 47 行　3,21,A,渐强弱,crescendo,361.94,105.43,纸谱存在发夹线，起止有一端不能唯一锚定
- world-48　assets/world/score-review-pending.csv 第 48 行　3,21,A,渐强弱,diminuendo,440.06,106.1,纸谱存在发夹线，起止有一端不能唯一锚定
- world-49　assets/world/score-review-pending.csv 第 49 行　3,21,B,渐强弱,crescendo,356.28,214.69,纸谱存在发夹线，起止有一端不能唯一锚定
- world-50　assets/world/score-review-pending.csv 第 50 行　3,21,T,渐强弱,crescendo,355.11,166.56,纸谱存在发夹线，起止有一端不能唯一锚定
- world-51　assets/world/score-review-pending.csv 第 51 行　3,22,A,渐强弱,crescendo,486.03,107.76,纸谱存在发夹线，起止有一端不能唯一锚定
- world-52　assets/world/score-review-pending.csv 第 52 行　3,22,S,渐强弱,crescendo,543.16,46.97,纸谱存在发夹线，起止有一端不能唯一锚定
- world-53　assets/world/score-review-pending.csv 第 53 行　3,24,S,渐强弱,diminuendo,304.31,303.14,纸谱存在发夹线，起止有一端不能唯一锚定
- world-54　assets/world/score-review-pending.csv 第 54 行　3,24,T,渐强弱,diminuendo,304.81,415.24,纸谱存在发夹线，起止有一端不能唯一锚定
- world-55　assets/world/score-review-pending.csv 第 55 行　3,25,A,渐强弱,diminuendo,413.08,361.44,纸谱存在发夹线，起止有一端不能唯一锚定
- world-56　assets/world/score-review-pending.csv 第 56 行　3,25,B,渐强弱,diminuendo,413.08,470.7,纸谱存在发夹线，起止有一端不能唯一锚定
- world-57　assets/world/score-review-pending.csv 第 57 行　3,25,T,渐强弱,diminuendo,413.08,419.23,纸谱存在发夹线，起止有一端不能唯一锚定
- world-58　assets/world/score-review-pending.csv 第 58 行　3,28,B,渐强弱,crescendo,213.53,689.9,纸谱存在发夹线，起止有一端不能唯一锚定
- world-59　assets/world/score-review-pending.csv 第 59 行　3,28,S,渐强弱,crescendo,212.03,535.49,纸谱存在发夹线，起止有一端不能唯一锚定
- world-60　assets/world/score-review-pending.csv 第 60 行　3,29,T,dynamic,p,305.57,636.26,明确谱符存在，编辑谱端点与记号锚点无法唯一对应
- world-61　assets/world/score-review-pending.csv 第 61 行　3,30,A,渐强弱,crescendo,453.72,588.13,纸谱存在发夹线，起止有一端不能唯一锚定
- world-62　assets/world/score-review-pending.csv 第 62 行　3,30,B,渐强弱,crescendo,453.88,687.23,纸谱存在发夹线，起止有一端不能唯一锚定
- world-63　assets/world/score-review-pending.csv 第 63 行　3,30,S,渐强弱,crescendo,393.25,535.49,纸谱存在发夹线，起止有一端不能唯一锚定
- world-64　assets/world/score-review-pending.csv 第 64 行　3,30,T,渐强弱,crescendo,453.72,635.6,纸谱存在发夹线，起止有一端不能唯一锚定
- world-65　assets/world/score-review-pending.csv 第 65 行　4,34,A,渐强弱,crescendo,374.6,109.59,纸谱存在发夹线，起止有一端不能唯一锚定
- world-66　assets/world/score-review-pending.csv 第 66 行　4,39,A,dynamic,fp,106.82,585.96,明确谱符存在，编辑谱端点与记号锚点无法唯一对应
- world-67　assets/world/score-review-pending.csv 第 67 行　4,39,B,dynamic,fp,104.83,699.56,明确谱符存在，编辑谱端点与记号锚点无法唯一对应
- world-68　assets/world/score-review-pending.csv 第 68 行　4,39,S1,延长,fermata,116.64,513.17,原谱符号已读；需避免与已有演奏延长重复
- world-69　assets/world/score-review-pending.csv 第 69 行　4,39,S2,延长,fermata,116.64,513.17,原谱符号已读；需避免与已有演奏延长重复
- world-70　assets/world/score-review-pending.csv 第 70 行　4,39,T,dynamic,fp,106.82,641.93,明确谱符存在，编辑谱端点与记号锚点无法唯一对应
- world-71　assets/world/score-review-pending.csv 第 71 行　4,41,A,渐强弱,crescendo,410.24,584.63,纸谱存在发夹线，起止有一端不能唯一锚定
- world-72　assets/world/score-review-pending.csv 第 72 行　4,41,A1,延长,fermata,398.63,590.96,原谱符号已读；需避免与已有演奏延长重复
- world-73　assets/world/score-review-pending.csv 第 73 行　4,41,A2,延长,fermata,398.63,590.96,原谱符号已读；需避免与已有演奏延长重复
- world-74　assets/world/score-review-pending.csv 第 74 行　4,41,B1,延长,fermata,439.94,702.56,原谱符号已读；需避免与已有演奏延长重复
- world-75　assets/world/score-review-pending.csv 第 75 行　4,41,B2,延长,fermata,439.94,702.56,原谱符号已读；需避免与已有演奏延长重复
- world-76　assets/world/score-review-pending.csv 第 76 行　4,41,S,渐强弱,crescendo,410.24,529.33,纸谱存在发夹线，起止有一端不能唯一锚定
- world-77　assets/world/score-review-pending.csv 第 77 行　4,41,S1,延长,fermata,398.63,528.16,原谱符号已读；需避免与已有演奏延长重复
- world-78　assets/world/score-review-pending.csv 第 78 行　4,41,S2,延长,fermata,398.63,528.16,原谱符号已读；需避免与已有演奏延长重复
- world-79　assets/world/score-review-pending.csv 第 79 行　4,41,T,hold,fermata,426.12,646.92,明确谱符存在，编辑谱端点与记号锚点无法唯一对应
- world-80　assets/world/score-review-pending.csv 第 80 行　4,41,T,渐强弱,crescendo,416.24,635.76,纸谱存在发夹线，起止有一端不能唯一锚定
- world-81　assets/world/score-review-pending.csv 第 81 行　5,49,A,渐强弱,diminuendo,198.54,580.8,纸谱存在发夹线，起止有一端不能唯一锚定
- world-82　assets/world/score-review-pending.csv 第 82 行　5,49,B,渐强弱,diminuendo,198.54,682.4,纸谱存在发夹线，起止有一端不能唯一锚定
- world-83　assets/world/score-review-pending.csv 第 83 行　5,49,T,渐强弱,diminuendo,198.54,633.6,纸谱存在发夹线，起止有一端不能唯一锚定
- world-84　assets/world/score-review-pending.csv 第 84 行　6,59,A,渐强弱,crescendo,369.77,377.09,纸谱存在发夹线，起止有一端不能唯一锚定
- world-85　assets/world/score-review-pending.csv 第 85 行　6,59,B,渐强弱,crescendo,369.77,475.03,纸谱存在发夹线，起止有一端不能唯一锚定
- world-86　assets/world/score-review-pending.csv 第 86 行　6,59,S,渐强弱,crescendo,369.77,328.12,纸谱存在发夹线，起止有一端不能唯一锚定
- world-87　assets/world/score-review-pending.csv 第 87 行　6,59,T,渐强弱,crescendo,369.77,432.89,纸谱存在发夹线，起止有一端不能唯一锚定
- world-88　assets/world/score-review-pending.csv 第 88 行　6,61,S,hold,fermata,544.38,330.29,明确谱符存在，编辑谱端点与记号锚点无法唯一对应
