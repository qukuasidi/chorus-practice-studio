# 合唱练习台 V1.1.1

用 index.html 启动；Windows x64 可用 Windows桌面版/合唱练习台.exe。桌面播放器通过系统 WebView2 打开同一套前端与音源，本地曲库位于用户配置目录。桌面源码与许可证同存。
排版入口 studio-renderer.js 在 Worker 内创建 Verovio 实例，返回分页及编辑用 MEI，当前会话最多缓存三页。studio-ui.js 负责呈现、失败重试和交互。studio-strip.js 将演奏时间映射到连谱坐标，管理可见小节及播放跟随。嵌入式单文件使用相同引擎。grand-piano.js 读取听曲所需的力度层，audio.js 的 concertProfiles 保存逐曲混音参数。
可编辑谱上方常驻缩小、放大、百分比滑条，适配按钮位于「谱面设置」。默认混音为男声 90%、女声 100%、钢琴左右手各 125%。已有工程可在分声部混音中点「恢复默认混音」采用新设置。分声部混音按手控制钢琴，原有独立节奏声部仍供制谱编辑。
手动复测可从《河》和《领航》开始：适合整页、缩放、选低音、快速翻页、导入其他工程、撤销、打印、听曲及 WAV 导出。Windows桌面版/合唱练习台.exe --verify 可检查桌面宿主能否离线排版《河》。旧版逐小节审核数据保留在复核资料中。

当前发布版本为 V1.1.1，更新于 2026 年 11 月 28 日。解压完整交付包，打开根目录的 index.html 即可练习。逐小节原谱对照及全部处理记录位于「复核资料」。已保存的自编工程保留原有内容，可用「打开原始预设」查看本次校订。

源码基线为 2026 年 11 月 23 日发布的「制谱指南与播放修复版」。本文面向第一次接手项目的维护者。实际使用的按钮说明见欢迎页「制谱编辑指南」和 [工作台简要帮助](assets/studio/about.html)。

曲库末尾的「＋ 新建五线谱」打开四小节空白 SATB 工程。打开曲目后，「定位谱上歌词」会跳到本小节或下一处有歌词的音符，并将其移入谱面视野。《那天一個衝動我加入合唱團》前四小节没有歌词，第五小节从男声开始。触屏点选密集音头时可以按音名消除歧义。

## 1. 先在本机跑一遍

这是纯静态网页，使用原生 HTML、CSS、JavaScript、Web Audio 和内置 Verovio。曲目、原谱、字体和乐器采样都随项目交付。服务端提供静态文件，用户自己的曲谱存在浏览器里。

1. 完整解压项目 ZIP。在现代浏览器打开本目录的 [`index.html`](index.html)，或在源码目录运行 `python -m http.server 8000 --bind 127.0.0.1` 后访问 `http://127.0.0.1:8000/`。日常调试优先用本地 HTTP。实际离线回归另测 `file://`。
2. 打开 `#studio/new`。展开「工程与曲目 → 打开工程」，导入 [四小节长笛核验工程](tools/fixtures/四小节试听核验.choir.json)。试听从第 1 小节到第 4 小节，切换「听曲模式」，试一次「导出 WAV」。
3. 打开 `#studio/world`，选女高音谱表试试单独选中和弦音头、屏蔽、恢复指定音头。切换「原谱 PDF」与「可编辑谱」。
4. 依次阅读 [`app.js`](app.js) 的 `route()`、[`studio-ui.js`](studio-ui.js) 的 `studioSession()`、[`studio-model.js`](studio-model.js) 的 `studioValidate()`，再沿下文找到需要改动的链路。

构建发布物需要 Node.js，当前使用 Node 24 核验。无需包管理器、框架编译器或网络依赖。浏览器首次发声由用户点击触发。验收时使用独立测试配置或无痕窗口，避免把测试工程混入日常曲库。

## 2. 程序怎样启动

```mermaid
flowchart LR
    Entry["index.html 模板"] --> App["app.js · URL hash 与页面生命周期"]
    Catalog["assets/catalog.js · 曲库元数据"] --> App
    App --> Welcome["欢迎页、指南、信件"]
    App --> Runtime["loadRuntime · 按需加载练习和制谱模块"]
    Runtime --> Session["studioSession · 跟唱与编辑共用"]
    Runtime --> Legacy["player · 旧跟唱界面"]
    Song["assets/曲目 ID/song.js"] --> Import["studioFromPractice"]
    Import --> Session
    Store["本地工程与个人曲库"] --> Session
    Session --> Score["MusicXML → Verovio → SVG"]
    Session --> Audio["studioCompile → Playback 或 WAV"]
```

[`index.html`](index.html) 的 `<template>` 是页面界面的源头。`app.js` 用 `template()` 克隆到 `#app`。首屏加载曲库元数据、资源解析和路由。`practice-runtime` 模板内的脚本在进入曲库或工作台时才由 `loadRuntime()` 执行。源码是共享全局作用域的经典脚本，模板里的脚本顺序也是构建顺序。新增或移动模块时，验证源码、线上 bundle、单 HTML 三者的加载顺序。

| URL hash | 功能 |
| --- | --- |
| 无 hash、`#welcome`、`#guide`、`#letter` | 欢迎页、展开跟唱指南、团员信件 |
| `#editing-guide`、`#editing-guide/tuplets` | 制谱编辑指南及目录章节。章节由 `edit-guide-` 开头的节 ID 对应 |
| `#letter` | 团员信正文及本手册的下载入口。维护 `README.md` 后重新构建，线上文件、ZIP 和单 HTML 的链接内容取自同一份源文件 |
| `#library` | 预设和本浏览器个人曲库 |
| `#world`、`#world/pdf`、`#world/bar/2` | 跟唱、原谱 PDF、定位第 3 小节。路由末尾的小节索引从 0 开始 |
| `#studio`、`#studio/new` | 工作台空白槽位、显式从新工程进入 |
| `#studio/world`、`#studio/world/note/2`、`#studio/world/bar/2` | 编辑预设，或打开指定小节的音符／小节工具 |
| `#studio/world/original` | 读取内置原始预设，跳过临时工程和练习存档修改 |
| `#studio/world/copy` | 在编辑台打开原始预设副本。保存到曲库后取得独立 `mine-…` ID |
| `#world/pitch`、`#world/measure` | 兼容旧入口，落到工作台的音符／小节工具 |
| `#world/legacy` | 有旧音轨资料的预设可进入旧跟唱界面 |

`route()` 处理未保存修改的确认、旧会话的 `snapshot()` 与 `dispose()`，再读取个人工程、保存记录或曲目资源。`epoch` 拦住晚到的异步路由结果。新增路由或会话级监听时，检查快速切曲、连续后退和离开时的资源释放。

## 3. 文件索引

### 页面、样式和资源入口

| 文件 | 负责的内容 |
| --- | --- |
| [`index.html`](index.html) | 页面模板、制谱指南、工作台与旧练习界面的表单、控件与 ID。工作台控件大多以 `st-` 开头 |
| [`app.js`](app.js) | 路由、曲库、下载入口、预设脚本加载、旧练习播放器、存档接线 |
| [`resources.js`](resources.js) | `assetURL()` 将同一资源路径解析为普通 URL 或单 HTML 的 Blob URL。还负责离线跳转和内嵌帮助文档的弹窗 |
| [`welcome.html`](welcome.html)、[`letter.html`](letter.html) | 向 `index.html` 中对应页面跳转的兼容入口 |
| [`style.css`](style.css)、[`welcome.css`](welcome.css) | 全站基础、曲库、旧练习布局，以及欢迎页、指南和离线文档弹窗 |
| [`studio.css`](studio.css) | 工作台、五线谱命中区、选中色、移动端工具栏、打印 |
| [`measure.css`](measure.css)、[`pitch.css`](pitch.css)、[`engraving.css`](engraving.css) | 旧小节和音高编辑，以及 Canvas 排版样式 |

### 制谱资料、工作台与输出

| 文件 | 负责的内容与检索锚点 |
| --- | --- |
| [`studio-model.js`](studio-model.js) | 工程格式、时值计算、谱面定位、行曲顺序、强校验。找 `studioNew`、`studioTicks`、`studioRefs`、`studioPlayOrder`、`studioValidate` |
| [`studio-edit.js`](studio-edit.js) | 查节奏和连线问题、构造临时排版数据、换谱号与调号重新计算音高。找 `studioRhythmIssues`、`studioDraftEngraving`、`studioReinterpret`、`studioWrittenPitch` |
| [`studio-renderer.js`](studio-renderer.js)、[`studio-strip.js`](studio-strip.js) | 分页、Worker 排版和连续谱的可见小节、扫描线与滚动 |
| [`studio-voices.js`](studio-voices.js)、[`studio-recovery.js`](studio-recovery.js) | 按原谱拆声部、按会话恢复未保存的工程草稿。已核实的分谱歌词由 studio-import.js 按谱表、音高和拍位写入 |
| [`score-pages.js`](score-pages.js)、[`grand-piano.js`](grand-piano.js) | 原谱页面资源和听曲模式分力度层钢琴采样 |
| [`studio-ui.js`](studio-ui.js) | 一个工作台会话的表单、谱面、历史、选择、键盘、保存、导入、打印与销毁。见下节 |
| [`studio-symbols.js`](studio-symbols.js) | 建立 Verovio SVG／MEI 与编辑控件的映射，扩展可点击区域、画自由连音括号。找 `studioNotationTargets`、`studioDrawTupletMarks` |
| [`studio-xml.js`](studio-xml.js) | 由 `score` 写出 MusicXML，负责休止、符尾分组、临时记号、连线、内部扩展和排版数据。找 `studioXml`、`studioXmlEvent`、`studioBeams` |
| [`studio-xml-file.js`](studio-xml-file.js) | MXL 本地解包、MusicXML 谱表预处理。找 `studioUnzipXml`、`studioXmlStaffs` |
| [`studio-import.js`](studio-import.js) | 从旧音轨恢复可编辑工程、应用人工核验资料、读入 MusicXML。找 `studioFromPractice`、`studioApplyVerifiedBars`、`studioApplyVerifiedTies`、`studioReadXml` |
| [`studio-store.js`](studio-store.js) | IndexedDB 与 localStorage 回退、个人曲库、保存队列、跨标签同步 |
| [`studio-play.js`](studio-play.js) | 把工程变成演奏顺序、秒级事件、音轨，处理力度和奏法。找 `studioBeatTiming`、`studioPerformTimeline`、`studioStaffExpression`、`studioCompile` |
| [`studio-transport.js`](studio-transport.js) | 工作台播放控制、混音、A–B 循环、定位和 WAV 合成。找 `attachStudioTransport`、`studioRenderWav` |
| [`audio.js`](audio.js)、[`samples.js`](samples.js) | 两套播放器共用的 Web Audio 调度、发声包络、听曲模式和采样加载。找 `Playback`、`setListening`、`loadRecordedInstrument`、`recordedSource` |

### 旧练习资料与构建

| 文件 | 负责的内容 |
| --- | --- |
| [`tempo.js`](tempo.js)、[`tempo-ui.js`](tempo-ui.js) | 旧曲目拆分或扩展 SATB、节拍换算、全曲和分小节变速及编辑界面 |
| [`pitch.js`](pitch.js)、[`pitch-ui.js`](pitch-ui.js) | 旧音轨音高修改、旧修改记录与新版音符配对，以及旧编辑模板 |
| [`measure.js`](measure.js)、[`measure-ui.js`](measure-ui.js) | 旧小节修改、拍点插值、音轨重新编排和 `compilePractice`，以及旧编辑模板 |
| [`structure.js`](structure.js) | 旧小节排序、插入定义和行曲次序转换 |
| [`engraving.js`](engraving.js)、[`scroll.js`](scroll.js) | 旧练习的 Canvas 自绘谱、图片条带、滚动和缩放。`engraving.js` 也为当前工作台提供 Bravura 字体加载 |
| [`archive.js`](archive.js) | 跟唱存档 JSON 导入和导出，适配早期存档 |
| [`tools/build-release.mjs`](tools/build-release.mjs) | 由同份源码生成线上静态站和离线单 HTML |

当前曲库的「小节编辑」使用 `studioSession`。旧模块仍参与旧曲目转换、归档恢复或旧显示界面。清理文件前，请先通过 `rg` 核对调用和模板装配。

## 4. 工作台如何从点击走到发声

### 一次编辑经过哪些函数

1. DOM 控件在 `index.html` 的 `studio-template`。`studioSession()` 用 `$()` 取 `st-` 前缀控件，用会话 `AbortSignal` 管理大部分监听。当前状态包括小节、谱表、独立声部和被选中的音头或符号。
2. 点谱时，`studioNotationTargets()` 注册 SVG 的普通音符、休止符、自动休止、连线、力度等。`activateSymbol()` 更新选中状态，`showSymbolField()` 打开对应工具和折叠区。`symbolElement()` 会在重叠命中区中比较实际绘制元素与命中面积。
3. 表单由 `enter()`、各表单的提交监听或相应控制函数解析。改动通过 `apply()` 创建下一份工程，校验草稿、处理失效的自由连音端点，推入撤销栈，更新选择并 `refresh()`。普通单谱表音符修改会尽量只复制局部，更改跨小节结构时使用全量复制。
4. `refresh()` 重新计算要标红的位置，更新界面和播放器。`queueRender()` 延迟合并渲染，用 `renderVersion` 拒绝陈旧结果。谱面从 `studioXml()` 到 Verovio；当前页由 `showPage()` 替换 SVG、挂交互区、叠加自由连音标记。
5. `studioCompile()` 先校验，展开小节演奏次序和各次出现的事件，最后返回 `song`、`route`、`eventTimes`。`attachStudioTransport()` 读取时间线，利用 `Playback` 发声，同时更新进度、扫描线、歌词和音符高亮。

### 工程 JSON 和主要约束

| 结构 | 含义和注意点 |
| --- | --- |
| `score.format`、`score.divisions` | `choir.score.v1`。当前一个四分音符有 `161280` 整数 tick。旧 `20160` 或缺少 `divisions` 的工程由校验器迁移，迁移会更改传入对象 |
| `score.parts[]` | 谱表的稳定 `id`、`name`、`clef`、`tone`、`voices`。每谱表 1–4 个独立声部。旧声线标记仍可读取，预设编排可用它还原独立谱表 |
| `score.bars[]` | 稳定小节 `id`、拍号 `beats`/`unit`、弱起 `pickup`、调号 `key`/`mode`、起始 `bpm`、可选 `tempoEnd` 或来源分拍 `timing`，以及反复、回跳、本处谱号和 `notes` |
| `bar.notes[part.id][]` | 存放音或显式休止。`voice` 从 1 开始，`at` 是小节内 tick。`base` 和 `dots` 代表写法，播放与连线统一读 `studioTicks()`。空 `pitches` 表示休止，自动补出的休止由 `studioRests()` 用空隙生成 |
| `note.pitches[]` | 一个元素是一个实际音高，包含 `step`、`alter`、`octave` 及临时记号显示设置。可附 `muted` 和 `divisi`。音符本身也可 `muted` |
| `score.links[]` | `from`/`to` 是音符 ID。延音线可按 `pitches` 连接和弦共同音头。行曲与渐强渐弱校验依赖端点、谱表和实际时间 |
| `score.tupletMarks[]` | `{id, from, to, count}`，仅绘制括号与数字。自动休止用 `r小节ID/谱表ID/声部/tick` 定位。端点同谱表和独立声部，可跨小节 |
| `note.tuplet` | 由按比例写入或导入产生的 `{id, base, actual, normal, hidden?}`，对 `studioTicks()` 有作用。`hidden` 只关掉这组的谱面记号 |
| `score.divisiSections`、`score.performance` | 旧分音练习段和演奏配置。旧单段 `divisi` 仍有兼容读取。`performance.tracks` 按 `谱表ID/独立声部` 索引音色、音量、声像等 |

时间坐标以四分音符为 `1`、每小节从 `0` 开始，界面可填 `1/3`、`2/3`。`studioNumbers()` 用整数 tick 表示可精确换算的值。`studioTicks()` 按倚音、指定时值 `custom`、附点写法与按比例连音处理占拍。4/4 中起点为 `2`、三个四分音符三连音分别占 `2/3` 拍，三音合计两拍。自由连音记号的 `count` 可填 2–999，与成组节奏计算无关。

`studioValidate(score,{draft:true})` 允许编辑过程中暂时出现部分节奏问题。`studioRhythmIssues()` 标红重叠、超拍、已填满范围被改短后的缺拍和时间不再相容的连线。空白小节可正常逐个录入，留白可以用自动休止表示。`studioDraftEngraving()` 为错误草稿构造临时排版，实际坐标由用户修正。试听、工程导出、MusicXML、打印和保存个人曲目要经过对应的节奏检查。

### 修改音乐语义时，从哪入手

| 需求 | 主要改动点和回归点 |
| --- | --- |
| 改音符面板、输入或快捷键 | `index.html` 的 `st-note-form`，`studio-ui.js` 的 `notesForm`、`showDuration`、`enter`。核对写入、应用、写下一个、非法输入、删除、撤销 |
| 改连音规则 | 自由括号走 `showTupletMark`、`pickMarkEndpoint`、`replaceMark`、`studioDrawTupletMarks`。比例组走 `saveTuplet`、`studioTicks`、MusicXML 的 `time-modification`。加、改、删自由括号前后比较 `studioCompile` 的播放结果 |
| 改调号、谱号、临时记号 | `studioReinterpret` 同时核对音高、谱线位置以及受影响的延音线。`studioEffectiveClefs` 与 `studioWrittenPitch` 处理局部谱号和书写位置。`studioBarAccidentals` 负责谱面临时记号。发声端用存储的实际音高。谱号的「保留谱线位置」和「保留实际音高」要分别验收 |
| 改力度或装饰音 | `studioStaffExpression`、`studioCompile`。持续力度从对应发声时间起计算，依谱表共享。检查剧烈力度、渐变、换气、倚音、连线及听曲模式的叠加效果 |
| 改混音或单音屏蔽 | `attachStudioTransport` 控制整轨混音，`studioSession` 的 `mute` 控制单音及单个音头，`studioCompile` 生成对应的播放事件 |
| 改渲染或触屏 | 修改 `studioNotationTargets`、`symbolElement`、`studio.css` 或 `syncKeyboardLayout`。检验中空音头、自动休止、符号重叠、跨页括号、移动端键盘占位和分数输入 |
| 改输出或加入新谱符 | 同查 JSON 校验、MusicXML 导入导出、Verovio 命中、播放事件、打印和 WAV。MusicXML 扩展兼容性用导出后重新导入对照 |

## 5. 曲目如何增补或修订

[`assets/catalog.js`](assets/catalog.js) 定义曲库顺序、曲名、ID、钢琴覆盖、原谱和核验入口等。`loadSong(id)` 在使用时加载 `assets/<id>/song.js`，注册到 `window.CHOIR_SONGS[id]`。保持 ID 稳定，它也是导出关联、队列和本地保存的索引。

| 来源类型 | 当前用例与处理方式 |
| --- | --- |
| 直接提供 `studioPreset` | `wind`（我不知道风是在哪一个方向吹）、`zigu`（茨冈）。`studioFromPractice()` 克隆并校验原生工程 |
| 旧音轨转工程 | `river`（河）、`hope`（我期待）、`peach`（三月桃花心中开）、`lead`（领航）、`grass`（草原夜色美）、`caidiao`（猜调）、`english`（As Long As I Have Music）、`wan`（万泉河水）、`youth`（青春舞曲）、`chorus`（那天一個衝動我加入合唱團）、`world`（世界赠与我的）、`asha`（苗女仰阿莎）、`polaris`（北极星）、`honor`（沉默的荣耀）。通常含 `cues` 与各音轨的起止秒数、MIDI 音高等 |

旧曲目通常经历 `expandChoir → applyMeasureOrder → applyPitchEdits → compilePractice → studioFromPractice`。导入再读取适用的 `scoreLyrics`、`scoreTuplets`、`scoreGraces`、`scoreRests`、`scoreNoteheads`、`scoreKeys`、`scoreVerifiedBars`、`scoreVerifiedTies` 等曲目数据。先查该曲目录的 `song.js` 和核验页，判断改动应落在全站规则、单曲人工修正，还是原生 `studioPreset`。预设生成脚本在当前源码中没有形成统一入口，曲目资源以已提交的实际数据与分曲核验记录为准。

- 新曲优先用工作台制作，或由已有 MusicXML 导入，再导出工程 JSON，整理为 `song.js` 的 `studioPreset`。同目录放 `score.pdf`，并在目录清单补齐条目。
- 核对原谱 PDF、弱起、重复出现的小节、歌词、三连音、独立声部、伴奏和分音。确有校对过程时可在同目录放 CSV 及核验页。`assets/lyrics-review.html`、`dropout-audit.html`、`practice-audit.html` 提供跨曲目核验入口。
- 《河》的原谱切换在 `selectSheet()` 使用 `assets/river/score-scan.pdf`，另有伴奏核验和原谱对照片。《青春舞曲》另有谱表标注 PDF。《世界赠与我的》有分音核对资料。换这些文件的同时检查对应链接和预览路径。
- 《茨冈》的 `project.json`、`practice.musicxml` 和 `song.js` 提供八个人声与钢琴双手。第 63–65 小节原谱男高音 I、II 分音分别供 T1、T2 试听。单线齐唱由两组共用，单线独唱由同组两部共用，混合播放只保留一个音源。曲库默认打开新版分谱，升级前的自带曲目存稿可在「打开旧稿」中另存为个人曲目。
- 修改旧曲时，核对 `revision` 和旧存档的音符匹配，验证手工核验小节的覆盖优先级以及 `#studio/<id>/original`。浏览器里已有保存稿时，普通路由可能优先打开保存稿。

## 6. 播放、保存和交换文件

### 音频走哪条链

`studioPlayOrder()` 展开反复、一二房、D.C./D.S./Fine/Coda 等导航。`studioBeatTiming()` 将小节内 tick 换算为秒。`studioCompile()` 基于每个音在每次经过小节时的实际起止，处理同音延音、表情、倚音、装饰音和音头屏蔽，形成 `Playback` 要消费的音轨。播放倍率是播放器的速率，工作台小节 BPM 和整曲 BPM 会改变工程的拍点。

[`samples.js`](samples.js) 加载 [`assets/samples/`](assets/samples/) 中的 9 种录制音色，用 `registerRecordedInstrument()` 注册，实际用到某个采样才转 `AudioBuffer`。旧工程中的三种合成人声音色在读取时替换为乐器。

`Playback.play()` 加载当前有音符音轨所配置的音色。切换录制音色先读采样，再刷新播放。`loadRecordedInstrument()` 的失败会清理请求缓存，允许重试。钢琴音色的滑块上限、工程校验、旧存档迁移均用 `toneVolumeLimit()` 的 300%，其余音色上限为 200%。Web Audio 播放和 WAV 导出共用钢琴增益与峰值保护。

新打开的预设默认选用 S1 长笛、S2 小提琴、A1 双簧管、A2 中提琴、T1 单簧管、T2 小号、B1 大提琴、B2 管风琴。可在「分声部混音」中随时比较音色。保存在个人工程里的选项按工程读取。

`loadAppScript()` 负责曲目、采样、排版引擎和工作台脚本的动态下载。HTTP(S) 首次失败会自动换请求地址重试一次。预设的 `assetVersion` 可为更新过的网络曲谱指定版本参数，离线 Blob 仍按内嵌路径解析。首次打开及恢复默认混音时没有突出声部，用户主动选择的混音记录可以继续使用。

连续切曲的资源生命周期由 `app.js`、`resources.js` 和 `studio-store.js` 一起管理。原曲解析结果只保留最近三首。动态脚本执行完即释放其临时 Blob；原谱 PDF 的临时 Blob 在会话销毁时释放。浏览器已经持久保存的工程释放内存副本，持久化失败时仍可从会话内恢复。

`audio.js` 的听曲模式在事件调度和包络层处理连奏、重复音和乐句收尾。`listeningConnections()` 计算相邻事件可接续的关系，`Playback.setListening()` 在播放中平滑重建调度，沿用当前进度和循环。`studioRenderWav()` 用 `OfflineAudioContext` 分段合成，遵循播放模式和混音。当前 WAV 导出限制是 12 分钟输出长，按当前速率计算。

### 保存格式和兼容入口

| 类型 | 内容和生命周期 |
| --- | --- |
| 工作台内的未保存改动 | `studioSession` 管理 `dirty`、`savedScore`、撤销栈和离开确认。导出文件及保存曲库有各自按钮。通常可用撤销恢复近期错误修改 |
| 个人曲库 | `studioSavePersonal()` 保存曲目条目与工程，首次新建 `mine-…` ID。再保存更新同一条目，保留创建时间。内置预设仍可由原始预设路由读取 |
| 浏览器存储 | IndexedDB `choir-scores` 版本 2，含 `scores`、`library`。`studioDraftWrites` 合并同曲的连续写入，回退到 `choir.score.fallback.v1.*`、`choir.score.library.v1` 等 localStorage 键，旧草稿键 `choir.score.draft.v1.*` 仍可读。`BroadcastChannel('choir.score.updates')` 通知已打开的跟唱页同步 |
| 单曲工程 `.choir.json` | 工作台的完整可编辑工程，用 `打开工程` 恢复。导入时兼容旧拍位单位。可用于迁移到另一个浏览器或设备 |
| 练习存档 `.json` | `schema: choir-rehearsal`、当前 `version: 2`，含旧练习设置 `songs` 与工程 `scores`。导入和导出在操作发生时读取当前曲库。读取版本 1 时走迁移，旧音高修改无法对应新谱时按有效项恢复并提示 |
| MusicXML / MXL | 导出用实际时值，另写 `choir-studio-tuplet-marks`、`choir-studio-beat-timing`、`choir-studio-divisi` 等扩展。其他软件对扩展和自由括号的解释需要验证。能读但暂时无法转成可编辑工程的 MusicXML 可进入原文件预览 |
| 打印 / WAV | 打印用分页 SVG，含自由连音括号。WAV 写入 PCM 样本，并遵循混音、音色、速度及听曲模式 |

浏览器持久化按来源隔离。同一网址的网页可复用该浏览器的库，单文件或另一台设备之间用导出工程或存档迁移。应用发布和回滚的对象是静态文件。

## 7. 发布、服务器结构和回滚

### 三种交付物来自同一份源码

```powershell
# 在源码根目录运行。每次使用一个新的构建目录。
$out = Join-Path $env:TEMP ('choir-release-' + (Get-Date -Format 'yyyyMMdd-HHmmss'))
node tools/build-release.mjs $out
if ($LASTEXITCODE) { throw '构建失败' }

# 核对现有桌面宿主与产品版本，随后从上述构建目录生成两个 ZIP。
& ./Windows桌面版/构建.ps1
python tools/package-release.py $out
if ($LASTEXITCODE) { throw '打包失败' }
Get-ChildItem -LiteralPath $out -File | Where-Object Extension -in '.zip','.html' | Get-FileHash -Algorithm SHA256
```

| 交付物 | 内容 |
| --- | --- |
| 项目 ZIP | 完整源码目录、`assets/`、构建工具和本手册。解压后从源码 `index.html` 打开，适合接手开发 |
| `合唱练习台_V1.1.1_单文件.html` | 内联脚本、样式和 Base64 资源，能独立离线打开。`window.CHOIR_EMBEDDED` 索引资源，运行时才转 Blob URL。构建也生成用于线上传输的 `.html.gz` |
| `web/` | 线上站点。`static/app.<hash>.js` 首屏启动，`workspace.<hash>.js` 在进入练习后取得，`site.<hash>.css` 为合并样式。较大的可压缩资源生成 `.gz` 邻接文件。团员信的手册下载使用构建复制的 `README.md` |

源码里的 HTML 标签是构建脚本的输入约定。增加脚本时保留 defer 标签或 `practice-runtime` 模板方式，并查两种打包结果。单文件加载音频的典型退化是用硬编码相对路径替代 `assetURL()`；用断网打开单 HTML 即可复现和验证。

### 当前线上部署

- [公网入口](https://203.236.144.129/) 经 Nginx 指到 `/choir-shared-20261122/网页文件夹/index.html`。[下载页](https://203.236.144.129/choir-shared-20261122/index.html) 曾提供旧名称的 ZIP 和单 HTML；本版的 Windows x64 桌面包、便携网页 ZIP 和单文件 HTML 均放在网页配置的下载目录。日期是历史兼容路径的一部分。
- Nginx 的站点根是 `/srv/choir/current`，它指向 `/srv/choir/releases/` 中的当前发布目录。站点配置在 `/etc/nginx/sites-available/choir`。里面有 HTTPS、`gzip_static`、指纹文件缓存和音源／排版引擎的缓存规则。接手前通过团队的凭证保管渠道获取发布权限。
- 先在新发布目录准备站点、三个团员下载文件及已有公共入口。预压缩文件和对应原文件成对发布。用 SHA-256 校验上传包。若用硬链接沿用旧发布的资源，覆盖时用临时文件与重命名保留旧文件内容。涉及站点配置时先 `nginx -t`，再平滑重载。
- 切换时记录旧的 `readlink -f /srv/choir/current` 结果，将指向新目录的临时符号链接原子替换到 `current`。验证首页、深链接、指南、排版、播放、下载返回的内容和 gzip／缓存响应。失败时用相同方式切回已记录的旧目录，若更改过站点配置，同时恢复对应备份并复测。
- 上次发布脚本在部署暂存目录执行，当前仓库保留的是构建脚本。后续如果把部署自动化纳入源码，将路径配置、构建输出和服务器身份验证分开管理。

## 8. 回归测试与故障定位

| 验收项 | 可重复的步骤 |
| --- | --- |
| 首屏与资源压力 | 本地构建 `web/`，从欢迎页及指南看网络请求。用户进入曲库之后才加载工作台 bundle，曲目、PDF、排版引擎和采样随对应操作加载。线上用冷缓存与暖缓存比较 `Content-Encoding` 和 `Cache-Control` |
| 四小节基础试听 | 导入 [`tools/fixtures/四小节试听核验.choir.json`](tools/fixtures/四小节试听核验.choir.json)，用长笛完整播放，听到 3:2 连音和中间休止。打开听曲模式再输出 WAV，确认 PCM 有声 |
| 预设与资源 | 16 首预设逐首打开，点「跳到首个有声处」再播放，切换普通／听曲，确认有声且可停止。抽测九种音色、正在播放时换音色、请求失败后重试。源码目录、网页构建产物与断网单 HTML 都要覆盖 |
| 录入与错误提示 | 从空白写一个完整 4/4，小节内选普通音修改时值造成超拍或缺拍，应标红并阻止相应输出。补拍后恢复试听。试旧谱、普通休止、自动休止、和弦点选、删除和撤销 |
| 自由与比例连音 | 自动休止可做端点，添加 `5`、改 `7`、移除及撤销，比较发声起止。另测标准 `3:2` 的 `2/3` 拍、跨小节／跨系统括号、MusicXML 重开和打印 |
| 文件和个人曲库 | 改预设后保存为个人稿，验证曲库新增与再次更新。同曲打开原始预设，试离开前保存／放弃／继续、工程 JSON 重开、旧存档导入和跟唱同步 |
| 移动端 | 窄屏下验证点谱、工具栏定位和分数输入。在有实际手机时测试系统键盘弹出、输入非法值、改正提交、收起后回到同一小节。视口模拟适合回归布局，实机用来覆盖系统键盘差异 |

| 现象 | 第一处检查 |
| --- | --- |
| 单 HTML 提示长笛或其他采样读取失败 | 浏览器网络面板确认 `samples.js` 的 `loadRecordedInstrument()` 使用 `assetURL()`，构建内嵌索引应包含 `assets/samples/<tone>.js`。同样检查预设的 `loadSong()` |
| 试听无声 | 节奏红字、播放按钮状态、混音独奏与静音、音头静默、当前拍位有声事件、采样加载、浏览器音频启动。区分 `studioCompile()` 无事件还是 Web Audio 未调度 |
| 一处修改后整页排版卡住 | 查 `queueRender()` 的重入、版式切换、`dispose()` 是否释放 toolkit 和监听。横向连谱按演奏次序展开，检查 studio-strip.js 的小节坐标与可见范围。避免在欢迎页加载排版引擎或采样 |
| 点击符号无反应或定位错工具 | 查 `studioNotationTargets()` 是否注册正确 ID，以及 `symbolElement()` 的命中区域。SVG 音符 `n<ID>`、和弦音头 `x<序号>`、自动休止、谱表／小节标识有不同结构 |
| 保存稿盖住想查看的预设 | 用 `#studio/<id>/original` 对照内置版本。核对 `entry.personal`、主要存储与回退存储、可用空间及数据来源。处理故障前先导出用户稿 |
| 线上打开旧界面 | 对照网页入口的指纹文件、源码 ZIP、单 HTML 的构建时间与校验和。留意历史路径重定向和 HTML 重新验证响应。按同一批次发布三个产物 |

当前基线的验收证据包括 16 首预设的浏览器启动试听、九种采样库、本页所附四小节工程的断网长笛全程试听和 WAV 输出、自由连音及键盘占位回归。手机键盘使用视口高度模拟验过。一次公网冷缓存抽测的首次排版约 56 秒，首次发声约 78 秒，接手后评估优化时应分开记录欢迎页、排版引擎和音色初载耗时。

**在浏览器试听前，可先用 Node 检查全部预设能否编译出播放事件。** 在源码根目录运行以下 PowerShell 片段。涉及浏览器渲染、实际发声和文件交互的场景仍按上表验收。

```powershell
@'
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createContext, runInContext} from 'node:vm';

const context = createContext({window: {}, crypto, structuredClone, assert, console});
const load = file => runInContext(readFileSync(file, 'utf8'), context, {filename: file});
for (const file of [
  'tempo.js', 'archive.js', 'audio.js', 'pitch.js', 'measure.js', 'structure.js',
  'studio-model.js', 'studio-voices.js', 'studio-xml.js', 'studio-import.js', 'studio-play.js',
  'studio-transport.js', 'assets/catalog.js'
]) load(file);
runInContext('const builtInCatalog = window.CHOIR_CATALOG', context);
for (const {id} of context.window.CHOIR_CATALOG) load(`assets/${id}/song.js`);
runInContext(`
  for (const {id, name} of window.CHOIR_CATALOG) {
    const score = studioFromPractice(window.CHOIR_SONGS[id], {});
    const {song, eventTimes} = studioCompile(score);
    assert(song.length > 0 && eventTimes.some(event => !event.muted), name);
    console.log(name, song.length.toFixed(2) + ' s', eventTimes.length + ' events');
  }
`, context);
'@ | node --input-type=module -
```

## 9. 以后怎样同步维护本文件

[`AGENTS.md`](AGENTS.md) 将本手册列为版本改动的配套交付物。人或编码助手都应在**同一次变更**里更新受影响的章节和下面的记录，再打包。曲目改动要更新目录和依据，数据格式改动要更新字段与旧文件兼容，新增或移动入口要更新路由和文件地图，发布改动要更新构建／回滚文档。以源码及实际复测结果填写范围。

| 日期与发布标识 | 项目变动及验收记录 |
| --- | --- |
| 2026-11-23 · 制谱指南与播放修复版 | 欢迎页制谱指南，动态资源走统一解析，首屏与工作台拆包，线上预压缩。16 首预设、九种采样、四小节离线试听及公网抽测 |
| 2026-11-23 · 代码地图与交接说明 | 补齐代码地图、四小节核验工程及同步维护约定。在团员信提供手册下载。修复本次访问中新增个人曲目被遗漏在存档之外的问题，以及线上单文件版的下载文件名 |
| 2026-11-23 · 八声部与编辑补丁 | 《茨冈》按原谱分音提供八个人声及钢琴双手。加强加线音头命中，增设复制原始预设入口，取消初始 T2 突出，补入降号输入示例，在线脚本首次加载失败自动重试。实测 B2 加线音、独立保存副本、断网试听与模拟资源失败重试，16 首预设通过编译 |
| 2026-11-23 · 加载减负与音色更新 | 限制连续切曲的缓存，释放动态脚本及切曲后的原谱 PDF 资源。单 HTML 连切两轮 16 首，回曲库并回收后的 JS 堆由约 47.8 MB 降至 26.4 MB。钢琴上限提高到 300%，同片段较 200% 实测增加约 3.5 dB，钢琴独奏与混音样本均无削波。新增三种本机合成人声，已核对默认声部、音频输出和 MusicXML 重开 |


### 2026-11-27 · 分声部混音布局

底部播放栏上方展开混音面板。标题、恢复默认和收起按钮固定，仅声部列表滚动。桌面宽屏按行对齐声部与控件。底部各设置面板互斥展开。

### 2026-11-27 · 乐谱缩放与钢琴左右手

可编辑谱的缩放以当前实际显示大小为起点，分页和横向连谱都可用滑条、加减按钮和手势。分声部混音、实时播放和 WAV 导出共用左右手轨道。3 首预设沿用已有手别；7 首合并轨以中央 C 为界自动分手，界面附有标记。自动分手用于练习，不代表原谱指法。合唱声部和谱面的多声部时值照常保留。

旧工程首次打开时，每只手沿用对应原谱表第一声部的混音设置。之后两只手分别保存。验证覆盖 16 首预设的 49,314 个播放事件，分手前后的音高、起止时间和力度数据一致。原谱交叉手和同音换手仍需人工判定。

### 2026-11-27 · 默认混音音量

跟唱、听曲和 WAV 导出采用同一组声部音量。此段记录旧版默认值。V1.0.0 的男声为 90%，女声为 100%，钢琴左右手各为 125%。未注明声部的独唱按 100% 处理。按谱表身份选择默认值，换音色后仍可手动调音量。已有混音优先，恢复默认时同时重置音色、声像、独奏、静音和突出。复测范围涵盖 16 首预设、保存后重开、播放和片段 WAV 导出。实际听感仍随音色、录音和原谱力度变化。

### 2026-11-27 · 横向连谱连续跟随

点击「横向连谱」后默认跟随播放。红线到达窗口宽度约三分之一处时，乐谱随音频时钟逐帧向左滚动。取消「跟随播放」可手动浏览；「恢复分页」会还原分页模式自己的跟随设置。反复和跳房子按实际演奏次序铺开，编辑任一遍对应原小节；主动定位和 A–B 循环会即时切到目标时间。

工作台使用同一份乐谱生成独立的横向显示版，屏幕附近的小节参与绘制。打印和导出仍采用原谱顺序。16 首内置曲目逐个检查了相邻演奏小节的播放线衔接，并用《河》实测倍速播放跨反复段。不同硬件的长谱首次排版用时和动画帧率会有差异。

### 2026-11-27 · 分谱、读谱与练唱

tempo.js 按相交的发声区间拆分共用音轨；studio-voices.js 把已记录的音头分配落实到实际谱表。studio-model.js 与 MusicXML 的练唱片段同时支持单谱表音头分配和 lineParts 独立谱表引用。打开旧稿可从顶部「打开新版谱」查看本次更新。

可编辑谱默认清晰读谱，正常缩放下限为阅读基准的 65%。整页预览可随时退出。跟唱暂停时点谱号或调号可直接进入编辑。新混音为男声 90%、女声 100%、钢琴每只手 125%。

16 首按组核对了音高、起点和时值，完成 MusicXML 导出重读、43 个分配片段的每条旋律编译和 450 页渲染命中检查。逐曲数量及自动分配的适用范围见[声部分配与点选复测](复核资料/声部分配与点选复测.html)。交叉声部的实际排练分工仍以指挥指定为准。

### 2026-11-27 · 和弦练习改用屏蔽音符

已移除跟唱和编辑界面的分音练唱、声线分配和片段导出。可编辑谱的「屏蔽音符」支持按音高屏蔽及恢复，普通 A–B 循环和分声部混音继续可用。旧工程的分配数据照常读取和保存，预设沿用已拆好的谱表。回归覆盖三音和弦逐音屏蔽、恢复和播放，以及文件夹版和单文件版入口。

### 2026-11-27 · 团员首次练习流程

从曲库进入跟唱，在底栏「试听声部」中选实际声部即可独听，并定位对应谱表；选第一项可回到当前混音。选好「起唱小节」，点「从这节重唱」立即从该处播放。「停止」回到选定的小节。原谱 PDF 与可编辑谱都可在「谱面设置」操作歌词和跟随；可编辑谱还可调整显示比例。

跟唱谱上点「屏蔽音符」，再点要练的和弦。在弹窗里可屏蔽或恢复单个音高，点「完成」返回谱面。选择保存在本机曲谱中。编辑模式也能在音符面板顶部操作。谱面导航与缩放分组，手机底栏第一行选声部和播放，第二行是播放设置、定位与循环、分声部混音。

复测从空白浏览器配置实际进入曲库，覆盖 320、390 和 1366 像素宽度、和弦屏蔽与恢复、小节重唱及 16 首连续换曲、缩放与横向播放。WebView2 桌面宿主与离线版共用前端；不同手机系统及整场合排仍需现场验证。

### 2026-11-27 · V1.0.0

曲库末尾可新建五线谱，触屏可选临近音头和密集和弦，欢迎页动画遵循减少动态效果设置。编辑与跟唱支持直接定位谱上歌词。对照《那天一個衝動我加入合唱團》全部 79 小节，按八个分部核对 3228 个带词音符及 37 页谱面文字。六首预设补回拆声部时遗漏的 70 个音节。个人存稿可在「打开新版谱」中对照原始预设。触屏通过浏览器触控模拟核验，实际手机的系统键盘和手指操作仍需实机复测。

团员信在原有 AI 段落后补充了对自动作曲、改谱及个人学曲的说明，可从欢迎页进入。

### V1.0.0 · 界面与版本统一

产品版本以根目录 index.html 的 application-version 为准。app.js 的 template 和 setPageTitle 填写页面版本和浏览器标题。tools/build-release.mjs 读取它命名单文件；Windows桌面版/构建.ps1 默认核对随包 EXE，使用 -Rebuild 时按网页版本编译窗口标题、文件版本和产品版本。下载目录中的单文件和便携网页 ZIP 均带产品版本，tools/package-release.py 按版本组装两种压缩包。曲目修订号和存档协议有各自独立的兼容规则。

欢迎页以五道海浪过渡为五线谱，谱号与五个音符依次显现。前端图形内嵌在 index.html，运动时序由 welcome.css 管理。「重看动效」重新播放这段无声片头。系统开启减少动态效果时直接显示完成的谱面。曲库提供曲名搜索和快速跟唱，核验资料收在曲目之后。工作台沿用谱白、播放与屏蔽的状态提示。封面入场和操作反馈遵循系统的减少动态效果设置。

从本机文件夹启动时，「打开单文件 HTML」会另开随包文件；通过静态站点访问时，两项下载均使用带版本号的文件名。

### V1.0.0 正式发布

欢迎页和历史下载页均提供 Windows x64 桌面 ZIP。桌面包中含宿主、WebView2 组件、曲库和音源。完整解压后打开 Windows桌面版/合唱练习台.exe。根网址可直接进入团员练习台，个人存档仍保存在原设备。服务器切换使用 current 符号链接，上一版位于 releases 目录。

### 2026-11-28 · V1.0.0 演唱声部校订

跟唱、混音和导出按演唱声部汇集同一谱表的多个记谱层。新版预设会合并来自同一来源、全曲同唱且记谱相符的重复谱表。两条已有独立声线的轨道即使局部齐唱也分别保留。选定声部后点「分唱 · 第 … 小节」可定位第一处分唱。工程编辑器仍能处理独立节奏与延音线。曲库遇到旧版自带谱存稿时先备份，再打开新版分谱。点「打开旧稿」可以查看并另存。

[全曲库声部与待确认清单](assets/studio/choir-lines.html)列出了每首的实际谱表、分唱小节和逐音表核验数。16 首均通过 MusicXML 逐轨音高与时序复测。另行复测了旧稿重开、《世界赠与我的》《茨冈》两条男高的独立发声，以及连续切换 16 首、缩放和横向跟谱。

### 2026-11-28 · V1.0.0 各声部补核

《世界赠与我的》男高一部在第 5、55、58 小节各补回一个齐唱音。依据原谱与男高一、二部逐谱符表核对。此次对六首曲目的 13,958 条定音记录逐项比对起止拍位与音高，其余曲目的核验来源和差异在[逐声部核验范围](assets/studio/part-audit.html)中按曲列出。已存在升级前备份时，新一次升级会先将更早一版备份保存为曲库里的个人曲目，再保留上次旧稿。

钢琴合并轨在五首曲目使用原谱上下行的已核准分配。studio-import.js 按小节、拍位、时值、MIDI 将分配写入音头的 pianoHand，studio-play.js 优先使用原谱明示的谱表和音头分配，其他位置继续自动分手。MusicXML 用 choir-hand 记号保存这项信息，624 个分手音头经过实际工程编译与逐轨导出重读测试。
 
### V1.0.0 · 2026-11-28 原谱音头与分工校订

[十首逐小节声部核对](assets/studio/printed-audit.html)可按曲目和演奏小节查看声部的音高、拍位、时值与原谱页。反复逐遍列出，覆盖 933 个小节和 26,190 个工作台音头。附表单列《世界赠与我的》第 4 页四处待指挥确定的分工。

本次校订涉及《三月桃花心中开》《领航》《猜调》《万泉河水》《青春舞曲》《世界赠与我的》《我期待》《草原夜色美》《As Long As I Have Music》《那天一個衝動我加入合唱團》。修复内容包括声部临时变音、延音后的书写音头、钢琴跨中央 C 的左右手、琶音与主音前的装饰音。曲目 ID 和应用版本保留，修订标识更新，已有预设草稿沿用原有备份与升级流程。

代码地图补充：曲目中的 printedTiming 记录原演奏起止与印刷起止，可附琶音方向。sourceTieCuts 在原轨持续音内标出印刷续音的位置。studio-import.js 导入时保留原音源标识，优先为续音保留原声线，使同音延音不会重新起音。scoreGraces 支持同一主音前多个小音符，共享主音拍位并保留各自的演奏占拍。钢琴左右手仍以音头的 pianoHand 传递到播放和 MusicXML。用户改音、改小节后沿用其编辑时值。

复测从预设导入、编译分轨、保存并重开工程、MusicXML 导出后重读，对照十首所有声部；另从全部 16 首的实际工作台入口换曲、渲染并检查分部选曲。双音分工按声部查看，一部持音时也检查二部在该拍内是否换音。

### V1.0.0 · 《世界赠与我的》女高两声部排练版

女高保留 S1、S2；第 3 小节第 2 拍的三音和弦使用预设的两部划分。S1 保留 D5 和 E♭5 两个可单独屏蔽的音头，S2 唱 B♭4。第 4 页的待定分工继续留待排练。女低、男高和男低各部沿用原有配置。曲库修订标识已更新，团员已有草稿沿用预设升级备份机制。

### 2026-11-28 · V1.1.0 正式版

本次版本汇总此前的逐小节核谱、分声部排练、钢琴左右手、延音和装饰音校订。《世界赠与我的》女高使用 S1 和 S2，三音和弦可按音头屏蔽，第 4 页分工继续留待排练。

网页版、离线单 HTML、网页版 ZIP、Windows x64 程序和完整项目包统一使用 V1.1.0。Windows 右键文件属性中的产品版本为 1.1.0，文件版本为 1.1.0.0。团员仍从原网址进入，欢迎页下载新版。此版本沿用上次校订的曲目修订标识和原存储格式，已保存的工程无需转换。

发布核验包括网页和桌面版本标识、欢迎页下载、成员信中的手册、曲库加载与单音屏蔽，以及服务器文件完整性。各曲仍待排练确认的位置见[逐小节核对明细](assets/studio/printed-audit.html)。

### 2026-11-28 · V1.1.1 分部进入校订

《茨冈》的四组独唱可分别从一部或二部单练，两部同时开启时只听一条旋律。《领航》《北极星》《世界赠与我的》补齐已核定的同音进入。16 首共 1,384 小节的筛查范围、原谱依据、保留的休止与第 4 页待定分工见[分部核验记录](assets/studio/choir-lines.html)。

制谱数据用 sharedSolo 关联同一独唱的两个可编辑音符。studio-play.js 按匹配的音高及起止时间识别副本，audio.js 根据主轨的静音、独奏及音量打开备用通道。MusicXML 用隐藏的 other-notation 保存对应关系。曲目字段 scoreDoubling 列出第三声部跟随第二声部的小节；studio-voices.js 同步复制曲谱与连线。旧工程仍可打开，四首更新预设使用独立修订号，原始 PDF 保留。

验收入口是曲库原始预设。第 46 小节后可逐组选一部、二部，试听首次进入，再对比第 63 小节男高两部的不同音高。重开工程及 MusicXML 后仍可单练。第 4 页交叉声线的演唱分工留待排练确认。
