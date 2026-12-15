# 蓝海合唱团 · γ 代码地图

γ 从 `v3.1.0-beta.6` 分出。当前文件与公开接口见第 7 节，已有增量见第 8–29 节。自由钢琴与选段见第 17–18 节，同屏工作台、跟谱、播放和等我弹见第 19–22 节，跟拍弹、练法组合和麦克风见第 23–25 节，听音找键与音程见第 26 节，和弦、旋律与节奏见第 27 节，合唱专项和双声部听辨见第 28 节，错音短练习与原句复测见第 29 节。第 1 节保留早期规划，查找实现时请从下表开始。

## 按任务查找

下表模块路径相对于 `src/`，省略 `.ts`。右侧列出改动后优先执行的测试，文件名相对于 `tests/`。浏览器测试依赖最新构建。

| 要改什么 | 从入口到实现 | 首选验证 |
|---|---|---|
| 专属人声 1.1 制作与听审（§35） | 录唱 → 分句与分部 → 共鸣与咬字 → 逐轨封包 → 拉取和导出沿用 §34 | choir_check.py、singing.test.mjs、browser/singing.mjs、browser/choirBook.mjs |
| 逐谱咬字与变速（§34） | bootstrap/web → app/transport → adapters/audio/voices → engine/sound/window、stretch → adapters/audio/graph | singing.test.mjs、browser/singing.mjs |
| 专曲人声、多人合唱对听 | 独立制作工具位于 tools/voice_lab。音色 V01、中文咬字 V02、多人融合 V03-B、气息与共鸣 V04 见 §30–33，未接入 src | `resonance_check.py`、`browser/resonance.mjs`、`ensemble_check.py`、`browser/ensemble.mjs`、`browser/diction.mjs` |
| 选曲、切换、主题、曲库 | `bootstrap/web` → `ui/library`、`ui/shell`、`ui/tide`。目录和乐谱由 `adapters/assets/http` 获取，编译交给 `adapters/workers/compute.worker`。新增曲谱见 §16 | `browser/performance.mjs`、`browser/practice.mjs`、`browser/bruin.mjs` |
| 视唱练耳、自由钢琴 | `ui/library` → `bootstrap/web` 的 #piano 路由按需引入 `ui/piano`、`adapters/audio/piano`。音区、按键和踏板见 `app/piano`，调式与唱名见 `app/pianoNotation` 和 `ui/pianoTools`。见 §17 | `piano.test.mjs`、`browser/piano.mjs`、`loudness.test.mjs` |
| 视唱练耳、曲库选段 | 自由钢琴和原曲的 #openExcerpts → `bootstrap/web` → `bootstrap/excerpts` → `ui/excerpts` 与 `ui/excerptEditor`。区间、分部、试听和版本校验见 `app/excerpts`，目标音见 `engine/timeline/melody`。见 §18 | `excerpts.test.mjs`、`browser/excerpts.mjs`、`browser/practice.mjs` |
| 视唱练耳、同屏工作台 | #xEnter 或 #workbench → `bootstrap/excerpts` → `ui/workbench`。分隔线与选段谱见 `app/workbench`，缩放翻谱见 `ui/workbenchScore`，弹奏复用 `ui/piano`。见 §19 | `workbench.test.mjs`、`browser/workbench.mjs`、`browser/excerpts.mjs`、`browser/piano.mjs` |
| 视唱练耳、逐音跟谱 | `adapters/audio/realtime` → `app/workbenchPlayback` → `ui/workbenchControls`。时间与音头见 `app/workbenchFollow`，视口跟随见 `ui/workbenchScore`，示范与手弹见 `ui/piano`。见 §20 | `workbenchFollow.test.mjs`、`browser/workbenchFollow.mjs` |
| 视唱练耳、播放控制与预亮 | `ui/workbenchControls` → `app/workbenchPlayback`。点谱定位见 `ui/workbenchScore`，预亮和设置见 `ui/piano`、`ui/workbenchPlaybackStyle`。见 §21 | `workbenchPlayback.test.mjs`、`browser/workbenchPlayback.mjs` |
| 视唱练耳、等我弹 | `app/piano.pianoInput` → `ui/piano` → `ui/workbenchControls` → `app/workbenchPlayback` → `app/workbenchWait`。见 §22 | `workbenchWait.test.mjs`、`browser/workbenchWait.mjs` |
| 视唱练耳、跟拍弹和复盘 | `adapters/audio/realtime` 与 `ui/piano` → `app/workbenchPlayback` → `app/workbenchRhythm` → `ui/workbenchControls` → `ui/workbenchReview`。见 §23 | `workbenchRhythm.test.mjs`、`browser/workbenchRhythm.mjs` |
| 视唱练耳、练法组合 | `ui/workbenchMethods` → `ui/workbenchControls` → `app/workbenchPlayback` → `app/workbenchSinging`。示范、起音、提示和回唱共用 `ports/audio.Player`。见 §24 | `workbenchMethods.test.mjs`、`browser/workbenchMethods.mjs` |
| 视唱练耳、麦克风与复唱 | `bootstrap/excerpts` → 按需加载 `bootstrap/workbenchVoice` → `ui/workbenchVoice` → `app/workbenchVoice`、`ports/vocal`。见 §25 | `workbenchVoice.test.mjs`、`browser/workbenchVoice.mjs` |
| 视唱练耳、听音找键与音程 | `ui/workbenchMethods` → `ui/workbenchControls` → 按需加载 `ui/workbenchEar` → `app/workbenchEar`。试听走 `adapters/audio/piano`，参考谱见 `ui/workbenchEarScore`。见 §26 | `workbenchEar.test.mjs`、`browser/workbenchEar.mjs` |
| 视唱练耳、和弦、旋律与节奏 | `ui/workbenchEar` → `ui/workbenchMusic` → `app/workbenchMusic` 和 `app/musicTake`。曲库例题按需取自 `bootstrap/excerpts`，参考谱见 `ui/musicScore`。见 §27 | `workbenchMusic.test.mjs`、`browser/workbenchMusic.mjs` |
| 视唱练耳、守住自己的声部 | `ui/workbenchMethods` → `ui/workbenchGuard` → `app/workbenchPlayback`、`app/workbenchGuard`。录唱经 `bootstrap/workbenchVoice`，双线经 `ui/workbenchMusic` → `app/workbenchDuet`。见 §28 | `workbenchGuard.test.mjs`、`browser/workbenchGuard.mjs` |
| 视唱练耳、错音生成短练习 | `ui/workbenchVoice` → `ui/workbenchDrill` → `app/workbenchDrill`。基于原曲选段、音高轨迹和合唱设置，见 §29 | `workbenchDrill.test.mjs`、`browser/workbenchDrill.mjs` |
| 拍位、反复、速度、逐音同步 | `domain/score` → `engine/timeline/route`、`tempo`、`perform` → `compile`，播放会话由 `app/transport` 管理 | `timeline.test.mjs`、`continuity.test.mjs` 和全曲比对 |
| 音色、声部响度、伴奏与导出 | `engine/sound/mix`、`concert`、`window` → `adapters/audio/samples`、`graph` → `realtime`、`take`、`wav` | `loudness.test.mjs`、`concert.test.mjs`、`browser/wave.mjs` |
| 二号工程书、人声音色听审 | 独立的 `tools/voice_lab`。元音试听见 §30，专曲中文发音、隐藏歌词与逐句对听见 §31 | `browser/voiceLab.mjs`、`diction_check.py`、`browser/diction.mjs` |
| 连续横谱、原谱、跟随与点选 | `app/layout` 与 `ports/layout` 对接 `adapters/layout/client` 和 `adapters/workers/layout.worker`。几何和选中由 `engine/reading` 与 `ui/reader`、`ui/panorama` 处理 | `layout.test.mjs`、`selection.test.mjs`、`browser/panorama.mjs` |
| 制谱、撤销、草稿与备份 | `ui/studio` → `app/editor` → `engine/editor`。存储和交换由 `bootstrap/web` 装配 `adapters/storage/projects` 与 `adapters/exchange` | `editor.test.mjs`、`browser/storage.mjs`、`browser/exchange.mjs` |
| 自测、麦克风、进拍与打分 | 点击后 `bootstrap/practice` 动态加载 `bootstrap/homework`。采集经 `adapters/audio/take`，分析使用 `engine/assessment`。引导、波形、成绩由 `ui/guide`、`ui/vocalWave`、`ui/receipt` 显示 | `assessment.test.mjs`、`stability.test.mjs`、`browser/entry.mjs` |
| 鼓励语、开关、成绩单 | `engine/assessment/encouragement` → `app/homework` → `ui/homework`、`ui/receipt` | `encouragement.test.mjs`、`browser/encouragement.mjs` |

箭头表示处理过程。模块间的真实引用方向以第 7 节自动生成的表格为准。修改前查目标模块所在行，接着搜索它在其他行的出现位置，即可找到直接调用方和类型使用方。

**铁律：任何代码结构或接口变更都必须同步更新 `docs/CODE_MAP.md`。** 新增、移除、移动、重命名、重构文件，修改导出、消息、数据格式或依赖方向，都须在同一变更集更新树、契约、依赖矩阵、受影响数据流和回归编号。地图未更新不得合并。治理见 [VERSIONING](VERSIONING.md)。

## 1 · 现在与将来

第 7 节及其后的增量清单优先于下列远期规划。M0 工作树仅有 `VERSION`、`CHANGELOG.md` 和 docs 下五份文档（含只读需求）。以下为目标结构，均按[路线图](MASTER_PLAN.md)引入。花括号表示同级文件，尖括号表示按 ID 或平台生成，禁止据此宣称已经实现。

~~~text
合唱练习台_完全重制版/
├─ VERSION · CHANGELOG.md
├─ docs/
│  ├─ REQUIREMENTS_BASELINE.md · MASTER_PLAN.md · CODE_MAP.md
│  ├─ VERSIONING.md · ACCEPTANCE_MATRIX.md
│  └─ decisions/<编号>-<主题>.md
├─ package.json · package-lock.json · tsconfig.json · vite.config.ts · .gitignore
├─ index.html · local.html
├─ src/
│  ├─ bootstrap/{web,local,compose}.ts
│  ├─ domain/
│  │  ├─ {rational,ids,diagnostic}.ts
│  │  ├─ {catalog,score,session,source,validate}.ts
│  ├─ engine/
│  │  ├─ timeline/{route,tempo,perform,compile}.ts
│  │  ├─ sound/{mix,window,clock}.ts
│  │  ├─ edit/{commands,history}.ts
│  │  ├─ notation/{normalize,compare,engrave}.ts
│  │  ├─ reading/{geometry,hit,anchor}.ts
│  │  └─ migration/{legacy,remap,batch}.ts
│  ├─ ports/{assets,storage,jobs,audio,files,view}.ts
│  ├─ app/
│  │  ├─ {state,library,transport,follow,layout}.ts
│  │  └─ {editor,practice,exchange,restore,settings}.ts
│  ├─ adapters/
│  │  ├─ assets/{http,directory,cache,digest}.ts
│  │  ├─ storage/{idb,revisions,legacyReader,memory}.ts
│  │  ├─ notation/{xmlReader,xmlWriter,mxl,project,archive}.ts
│  │  ├─ audio/{graph,samples,realtime,offline,wav}.ts
│  │  ├─ layout/{verovio,svgIndex,pages,original,print}.ts
│  │  ├─ platform/{workerClient,download,outputTime}.ts
│  │  └─ workers/{compute,layout,document}.worker.ts
│  └─ ui/
│     ├─ {shell,library,materials,practice,transport,mixer}.ts
│     ├─ {score,overlay,compare,editor,inspector,importReview}.ts
│     ├─ {gestures,drawer,focus,settings}.ts
│     └─ styles/{tokens,themes,layout,score,print}.css
├─ content/
│  ├─ catalog.json · manifest.json · licenses/ · evidence/<songId>/
│  ├─ scores/<songId>/<edition>/{score,source-map}.json
│  ├─ originals/<songId>/<sourceHash>/ · samples/<instrument>/
│  └─ vendor/{bravura,verovio}/
├─ packaging/
│  ├─ {start.cmd,Start.app,start.sh,server.mjs,使用说明.txt}
│  ├─ platforms.json · runtime/<target>/ · hosting/static.conf
├─ tools/
│  ├─ {doctor,ingest,reference,collate,manifest}.mjs
│  ├─ {build,release,verify-package,snapshot,restore}.mjs
│  └─ {gate,check-map,check-deps,check-version}.mjs
├─ tests/
│  ├─ fixtures/{golden,paper,xml,legacy,invalid,audio,visual}/
│  ├─ unit/{domain,timeline,mix,edit,hit}.test.ts
│  ├─ integration/{library,layout,exchange,storage,wave}.test.ts
│  ├─ browser/{practice,editor,gesture,theme,offline,performance}.spec.ts
│  └─ gates/<组名>.mjs
├─ reports/<version>/<runId>/<caseId>/ · snapshots/<version>/
└─ dist/{web,offline/<target>,downloads}/
~~~

docs 的需求、决策、结构、流程和测试分别归口。根配置依次承担任务与依赖、精确锁、类型、分包、排除生成物。content 是受清单管理的受控输入与派生数据；原始证据只读。平台二进制来自独立完整性清单。reports、snapshots、dist 与安装缓存隔离，业务模块不得导入。业务文件名落地时逐一登记实际路径和状态，规划节点须标「待建」，不允许借占位隐藏未登记实现。

## 2 · 契约词典

约定 `Result<T>` 含成功值或失败状态、结构化诊断列表和可恢复性。外部输入一律从 unknown 经运行时校验，取消与真实错误分开。所有跨线程序列化对象带 schemaVersion，数据版本独立于应用版本。内部实体只读，字典以稳定 ID 为键。

| 类型 | 必需字段与不变量 |
|---|---|
| Rational / Position | `{n,d}` 约分、d>0，单位四分音符。`{barId,occurrence,at,holdOffset?}` 仅在演奏域含遍次。书写地址另含 staffId、voiceId |
| CatalogEntry / AssetRef | songId、原曲名、assetVersion、piano、summary、refs。引用只含 key、mime、bytes、sha256，不含已解码内容 |
| Score / Project | projectId、revision、source、parts、bars、links、annotations、extensions。Part、Staff、Voice 分层，旧 part 对应关系另存。Bar 有稳定 ID、容量、拍调、速度和行曲指令 |
| Event / Link | noteId、staffId、voiceId、at、written、actual、heads[]、lyrics[]、marks。休止 heads 为空，headId 独立，拼写与实音分存。linkId 指向稳定端点，tie 校验共同发声音高 |
| PracticeSession | projectId、scoreRevision、position、loop、rate、countIn、click、mix、masks、lyricLine、view。屏蔽键含 headId 与来源签名 |
| PlayPlan / MixPlan | 版本、visits[]、beatMap、eventsByTrack、cues、lyrics、duration；visit 含 playIndex、barId、occurrence、起止。声音事件回指源头集合。混音列轨路由、包络、增益、pan、音源、可听域 |
| LayoutResult / SourceAnchor | layoutKey、page/system、viewBox、元素到音头表、索引与变换。原件另存 sourceHash、版次、物理页、印刷页签、归一化框、证据与审核状态 |
| Command / ChangeSet | commandId、baseRevision、targets、payload → nextRevision、forward、inverse、selectionBefore/After、invalidations。历史不持有 DOM、音源或数据库事务 |
| ImportPlan / Receipt | batchId、fingerprint、idMap、conflicts、unknown、before、writes、expectedRevisions → durable、committedRevision、counts。相同批次不得重复生效 |
| Diagnostic / Job | code、severity、source、line/column、path、staff/bar/voice/at、objectIds、raw、effect、remedy。Job 含 jobId、epoch、scoreRevision、layoutKey?、payload，回复原样带回关联键 |

## 3 · 模块出口与唯一责任

以下为拟定公共接口。箭头为返回类型，异步端口还接收取消信号并返回 Promise 包装的 Result。每行按文件顺序列出口。禁止通过内部对象引用绕开出口。

| 模块 | 职责与导出 |
|---|---|
| domain 基础 | rational 负责 `fraction/add/compare`；ids 定义强类型标识和 `parseId`；diagnostic 定义 `issue(location,code)` |
| domain 实体 | catalog 解码轻目录；score 构造书写对象；session 建默认偏好；source 解析证据锚；validate 提供 `validateScore(score,purpose) → Diagnostic[]`，区分草稿、演奏、交换 |
| engine/timeline | route `expand(score) → Visit[]`；tempo `buildBeatMap(visits) → timeAt/positionAt`；perform `realize(score,map) → NoteEvent[]`；compile `compile(score,options) → PlayPlan` 组装节拍、歌词与提示 |
| engine/sound | mix `planMix(tracks,session) → MixPlan`；window `slice(plan,mix,range) → Segment`；clock `project(anchor,now)/reanchor/nextBoundary` 纯计算，仅接收时间数值 |
| engine/edit | commands `apply(score,cmd) → ChangeSet`；history `push/undo/redo(history,revision)` 管逆差异与分支，失败不改变栈 |
| engine/notation | normalize `toScore(tree)` 归一化；compare `diffScore(a,b)` 比较语义；engrave `toLayoutInput(score)` 输出书写谱与 ID 表 |
| engine/reading | geometry `buildIndex(shapes)`；hit `query(index,point,mode) → Candidate[]`；anchor `resolve(sourceMap,address)` 与 `locate(layout,position)` 分别查原页和屏内坐标 |
| engine/migration | legacy `decodeLegacy(raw)` 识别并升级时基；remap `buildIdMap(entries,library)`；batch `preview/planRollback` 形成导入或逆向写集 |
| ports | assets `get/release`；storage `read/commitAtomic/recover`；jobs `run/cancel`；audio `unlock/now/schedule/cancel/render`；files `read/write/print`；view `present/measure/announce`。仅类型和数据协议，无具体环境实现 |
| app 状态与练习 | state `reduce/subscribe` 管快照；library `openSong/closeSong` 管加载代次；transport `dispatch(intent)` 管播放；follow `frame(time) → OverlayPatch`；layout `requestLayout/switchSource` 管锚和缓存 |
| app 写入与交换 | editor `execute/save/leave`；practice `setPart/setLoop/updateMix`；exchange `inspect/exportFile`；restore `preview/confirm/revertBatch`；settings `previewTheme/commitTheme`。只有应用决定何时持久化 |
| adapters/assets | http 和 directory 分别实现 `get(ref)`；cache `acquire/release/evict`；digest `verify(bytes,ref)`。内容校验后才可解码，引用归零可释放 |
| adapters/storage | idb `commitAtomic(stores,writes)`；revisions `compareAndWrite`；legacyReader `snapshotOldStore` 只读；memory `openTemporary` 强制 durable=false |
| adapters/notation | xmlReader `parseXml`；xmlWriter `writeXml`；mxl `unpack/pack`；project `readProject/writeProject`；archive `readArchive/writeArchive`。导入器不直接落库 |
| adapters/audio | graph `buildGraph(context,mix)` 共用音色和处理；samples `prepare(keys)`；realtime `schedule(segment,epoch)`；offline `renderBlocks(plan,mix,range)`；wav `encodePcm/writeHeader` |
| adapters/layout | verovio `layout/renderPage`；svgIndex `extractShapes/mapPoint` 负责净化与坐标；pages `getPage/evict`；original `renderSource(anchor)`；print `composePages` 仅书写顺序 |
| adapters/platform | workerClient `request/terminate` 管消息与超时；download `openSink/abort`；outputTime `sampleClock` 校正可听时刻 |
| adapters/workers | compute 解析、校验、编译；layout 独占引擎和页面；document 解码原页。各自 `handle(Job) → Reply`，只组装所需纯函数及本线程适配器 |
| ui 屏幕 | shell 导航，library 曲库，materials 资料与下载，practice 声部，transport 播放与定位，mixer 混音。统一 `mount(root,viewModel,dispatch) → dispose` |
| ui 工作区 | score 挂载书写页，overlay `patch(frame)` 更新覆盖层，compare 对照，editor 专业工具，inspector 属性，importReview 冲突预览。动作输出 Intent，禁止直接改对象 |
| ui 输入与样式 | gestures `step(pointer) → Intent?`；drawer 管单层开关；focus 管锁焦和归还；settings 管预览。五个 CSS 文件依次负责基础变量、主题覆盖、响应布局、谱面、打印 |
| bootstrap | web/local 选择读取、Worker 和能力实现，compose `start(ports) → dispose` 唯一主程序装配点。重资源入口延迟导入 |
| packaging | 启动入口唤起自带 runtime 与 server，只服务包内白名单；platforms 固定目标与摘要；static.conf 规定缓存、MIME 与路径。使用说明记录启动、停止、备份和故障出口 |
| tools 输入 | doctor 校验工具；ingest 只读提取；reference 固化隔离参考输出；collate 对齐人工标注；manifest 生成内容清单 |
| tools 发布 | build 生成双入口；release 分平台封装；verify-package 复验；snapshot 建快照；restore 在新空目录试恢复 |
| tools 门禁与 tests | gate 调度 tests/gates；check-map 核对路径与接口；check-deps 检查方向和环；check-version 核验版本。fixtures 分离真值与合成异常，unit、integration、browser 分别验纯逻辑、组合边界与成品 |

## 4 · 直接依赖白名单

行是调用方，列是允许直接 import 的被调用方。`✓` 允许，`型` 只允许 type，`内` 只允许同层已声明的无环组合，`—` 禁止。动态加载、别名及重导出同样检查。

| 调用方 \ 目标 | domain | engine | ports | app | adapters | ui | bootstrap |
|---|---|---|---|---|---|---|---|
| domain | 内 | — | — | — | — | — | — |
| engine | ✓ | 内 | — | — | — | — | — |
| ports | 型 | 型 | 内 | — | — | — | — |
| app | ✓ | ✓ | 型 | 内 | — | — | — |
| adapters | ✓ | ✓ | 型 | — | 内 | — | — |
| ui | — | — | 型 | ✓ | — | 内 | — |
| bootstrap | — | — | ✓ | ✓ | ✓ | ✓ | 内 |

- 基础类型先于实体，实体验证只读实体；编译器组合行曲、时基和表情；编辑历史依赖命令差异。应用只持有注入的端口。适配器同域可组合，跨域经注入，Worker 入口仅组装线程内依赖。UI 只取公开选择器、动作与视图类型。实际回调的数据方向不改变静态 import 方向。
- domain/engine 禁 DOM、UI、Web Audio、存储、网络、系统时钟和随机取 ID。禁止环、跨层深取、隐式全局和重复领域模型。UI 禁读取音频节点；音频不等排版、不读 DOM、不按动画帧推进。Worker 不操作主线程对象。
- 生产图禁止引用 tests、tools、旧应用源码和外层目录。构建工具仅经参数只读接入证据，测试可调用公开出口。禁止把原库、全采样、专业编辑和 Verovio 打进首包。每个异步引用须有取消、过期检查和释放路径。

## 5 · 七条端到端数据流

| 编号 | 入口 → 处理 → 落点 | 失效、失败及回归 |
|---|---|---|
| F1 曲库 | web/local → compose → library → assets.get(catalog) → 曲库首绘 → openSong → cache/verify → 当前 Score 与会话 → F3，按需排版与音色 | 换曲增 epoch，取消旧任务、退订与释放 URL，坏曲局部重试。B01、U01、P01 |
| F2 导入 | importReview → exchange.inspect → compute → mxl/unpack 或 xmlReader → normalize/validate → 来源与诊断预览 → editor 另存 → F3 | 损坏不写入，未知项带原片段；反向 xmlWriter → pack → 重读比图。X01–X03 |
| F3 行曲与节拍 | Score → expand → buildBeatMap → realize → compile → PlayPlan → planMix → F4。并行由书写谱 → engrave → layout Worker → pages/svgIndex | 路径循环或悬空输出定位错误，演奏遍次不能写回谱。M01–M05、R01 |
| F4 实时同步 | transport 意图 → clock 锚 → window.slice → realtime/graph → AudioContext；outputTime → follow.frame → locate → overlay、歌词、翻页及原谱 | 变速/跳转重锚，旧代次停止，掉帧追时。R02–R05、L01 |
| F5 制谱事务 | gestures → hit → inspector → editor.execute → commands/validate → history → 新 revision → 按差异重编译/排版 → revisions/idb；undo/redo 走同一路 | 越界保留输入，冲突双存，失败不清脏。M06–M07、E01、D03 |
| F6 旧档迁移 | archive/project/legacyReader → legacy → remap 全量 ID → batch.preview → restore.confirm → commitAtomic → 回读。撤回由前像和后续修订产生逆批次 | 未知可取回，失败无部分记录，重复无副本。D01–D02、D05 |
| F7 双构建 | doctor → ingest/reference/collate → manifest → build(web/local) → release 组装运行时、资料和许可 → verify-package → dist/downloads 与快照 | 缺件、跨版、体积超标或断网失败停止发布。O00–O03、D04、G02–G03 |

变更示例：若给音头新增稳定标识，须同时检查 F1 旧快照、F2 XML 往返、F3 发声引用、F4 高亮、F5 复制和撤销、F6 屏蔽迁移、F7 清单升级。没有影响的路径也要在评审记录中说明依据。

## 6 · M0 已批准的补充边界（目标文件，随阶段落地）

Windows/macOS/Linux 按平台封装自包含 ZIP，内置回环服务和 file 练习入口及受限回退，移动优先在线。F7 固定旧版参考清单，校订按新 edition 独立管理并附人工复核签名，禁止覆盖真值。Node.js 22、npm、TypeScript、Vite 为目标工具链。F1/F4 强制执行首屏 ≤180 KiB、交互 P75 ≤1.5 s、60 Hz 平均 ≥59 fps 和视听 P95 ≤33 ms。

| 新规划路径 | 出口及边界 | 链路和验收 |
|---|---|---|
| src/domain/concert.ts、assets/profiles/<songId>.concert.json | ConcertProfile、parseConcertProfile，校验曲风、推荐音色、站位、干湿比、踏板灵敏度、动态曲线和分段力度。16 曲分抒情室内、浪漫戏剧/史诗、无伴奏/民族节奏等，按曲加载，覆盖另存 | F1/F3，C01–C02 |
| src/ports/samplePack.ts、src/adapters/audio/{bundled,remote}.ts | SamplePackProvider.resolve/prepare/release，离线 VSCO 2 CE、Salamander V3，在线高采样立体声钢琴与 Choir Ahh/Ooh 按需加载，可验证和回退 | F1/F4/F7，C03 |
| src/engine/sound/{phrase,pedal,concert}.ts | planPhrases 解析 slur、melisma、breath、rest，句内 15–45 ms 交叠，句尾收气。planPedal 按根音变化收放。deriveConcert 生成听曲副本，练习原拍干声不经过该分支 | F3，C02 |
| src/adapters/audio/{timbre,hall}.ts | buildVoice 实现 Salamander 3/9/15 交叉淡化、弦木管动态亮度低通、ADSR 自然释音与长音微表情；buildStage 管舞台声像、ConvolverNode IR 与母带软限幅。graph 为实时和 WAV 唯一建图入口 | F4，C03–C05 |
| src/app/concert.ts、src/ui/concertPanel.ts | preview/adjust/reset 和高级试听面板，用户覆盖以曲目与版次隔离，禁止改默认档 | F1/F4，C04 |
| src/adapters/audio/analyser.ts、src/ports/motion.ts | AnalyserNode 只读旁路 sampleBins，MotionFrame 仅传频谱摘要、活动头与指挥棒锚，app/follow 汇合。UI 不能接触音频节点 | F4，A02 |
| src/ui/motion/{tide,wave,baton,spring}.ts、src/ui/styles/motion.css | mountTide/dispose 管首屏多层蓝海潮汐 × 五线谱声浪、流光粒子音符及读谱收束；paintWave 画进度声浪，paintBaton 管湛蓝/鎏金拖尾及命中涟漪，transition 管切歌翻页、模式和抽屉弹簧 | F1/F4，A01–A02 |
| src/app/motion.ts、ui/settings 与 themes 扩展 | resolveMotion 合并绚丽完整、精简、遵循系统减少动态、可见性与帧预算。四主题动效色分别联动靛蓝鎏金、幽蓝荧光、海雾蓝、琥珀金，具体 Token 见总规划 3.8 | F1/F4，V01、P02 |

F3 的听曲派生结果和 F4 的音源、IR、种子随导出冻结。插件依赖端口，领域保持纯函数，禁止动效反控播放或强制加载音源。F5/F6 仅在用户明确保存时携带档案覆盖，原工程保持兼容。

## 7 · γ 实装清单与公共接口

清单覆盖本节和后续增量章节。路径均相对于仓库根目录。先手工维护职责、导出和回归入口，再运行 `npm run map:write` 更新下表和声明摘要。`npm run map` 只检查。依赖表来自 TypeScript AST，类型导入、动态加载和 Worker 边都参与环检查。跨层接口以第 4 节为准。

<!-- dependencies:start -->
共 134 个模块，485 条直接依赖，523 个模块导出项（含类型和重导出）。

声明 SHA-256 为 `176d7716598297fe4cb32efebe423576855a475234e615c1e86c8fb056edcd17`。

<details><summary>展开逐文件依赖表（省略 src/ 和 .ts）</summary>

| 模块 | 直接依赖，含类型、动态加载和 Worker |
|---|---|
| `adapters/assets/http` | `adapters/workers/compute.worker`、`ports/audio` |
| `adapters/audio/assessment` | `adapters/audio/capture`、`adapters/audio/decode`、`adapters/workers/assessment.worker`、`engine/assessment/pitch`、`engine/assessment/reference`、`engine/assessment/report` |
| `adapters/audio/capture` | `engine/assessment/pitch` |
| `adapters/audio/decode` | 无 |
| `adapters/audio/graph` | `adapters/audio/samples`、`adapters/audio/voices`、`engine/sound/stretch`、`engine/sound/window`、`ports/audio` |
| `adapters/audio/piano` | `adapters/audio/samples` |
| `adapters/audio/realtime` | `adapters/audio/graph`、`adapters/audio/samples`、`engine/sound/window`、`engine/timeline/tempo`、`ports/audio` |
| `adapters/audio/samples` | `adapters/assets/http`、`engine/sound/window`、`ports/audio` |
| `adapters/audio/take` | `adapters/audio/assessment`、`adapters/audio/graph`、`adapters/audio/samples`、`engine/assessment/pitch`、`engine/sound/window`、`ports/audio`、`ports/vocal` |
| `adapters/audio/voices` | `adapters/assets/http`、`ports/audio` |
| `adapters/audio/wav` | `adapters/audio/graph`、`adapters/audio/samples`、`engine/sound/window`、`ports/audio` |
| `adapters/exchange/archive` | `adapters/assets/http`、`adapters/exchange/mxl`、`adapters/exchange/xml`、`engine/editor/history`、`engine/editor/legacy`、`engine/editor/model`、`ports/audio`、`ports/projects` |
| `adapters/exchange/mxl` | 无 |
| `adapters/exchange/xml` | `adapters/exchange/mxl`、`engine/editor/history`、`engine/editor/model`、`engine/notation/musicxml` |
| `adapters/layout/client` | `adapters/assets/http`、`adapters/workers/layout.worker`、`ports/layout` |
| `adapters/layout/panorama` | `ports/layout` |
| `adapters/storage/projects` | `ports/projects` |
| `adapters/workers/assessment.worker` | `engine/assessment/reference`、`engine/assessment/report` |
| `adapters/workers/compute.worker` | `domain/concert`、`domain/rational`、`domain/score`、`engine/sound/concert`、`engine/timeline/compile`、`engine/timeline/tempo`、`ports/audio` |
| `adapters/workers/layout.worker` | `adapters/layout/panorama`、`engine/notation/mei`、`ports/layout` |
| `app/editor` | `domain/concert`、`engine/editor/commands`、`engine/editor/history`、`engine/editor/model`、`engine/reading/selection`、`engine/sound/concert`、`ports/audio`、`ports/projects` |
| `app/excerpts` | `app/transport`、`engine/timeline/melody`、`engine/timeline/perform`、`engine/timeline/tempo`、`ports/audio` |
| `app/homework` | `engine/assessment/encouragement`、`engine/assessment/pitch`、`engine/assessment/reference`、`engine/assessment/report`、`engine/timeline/tempo`、`ports/audio`、`ports/vocal` |
| `app/layout` | `domain/source`、`engine/reading/geometry`、`engine/timeline/compile`、`ports/layout` |
| `app/musicTake` | `app/workbenchMusic` |
| `app/piano` | 无 |
| `app/pianoNotation` | 无 |
| `app/transport` | `engine/sound/concert`、`engine/sound/mix`、`engine/timeline/compile`、`engine/timeline/tempo`、`ports/audio` |
| `app/workbench` | `app/excerpts`、`domain/score`、`ports/audio` |
| `app/workbenchDrill` | `app/workbench`、`app/workbenchGuard`、`app/workbenchSinging`、`app/workbenchVoice`、`engine/timeline/tempo` |
| `app/workbenchDuet` | `app/workbench`、`app/workbenchGuard`、`app/workbenchMusic` |
| `app/workbenchEar` | 无 |
| `app/workbenchFollow` | `app/workbench`、`engine/timeline/tempo` |
| `app/workbenchGuard` | `app/excerpts`、`app/workbench`、`ports/audio` |
| `app/workbenchMusic` | `app/excerpts`、`app/workbench`、`app/workbenchEar` |
| `app/workbenchPlayback` | `app/workbench`、`app/workbenchFollow`、`app/workbenchGuard`、`app/workbenchRhythm`、`app/workbenchSinging`、`app/workbenchWait`、`domain/rational`、`engine/timeline/tempo`、`ports/audio` |
| `app/workbenchRhythm` | `app/workbench`、`engine/timeline/tempo` |
| `app/workbenchSinging` | `app/workbench`、`ports/audio` |
| `app/workbenchVoice` | `app/workbench`、`app/workbenchRhythm`、`engine/assessment/pitch`、`engine/assessment/reference`、`engine/timeline/tempo`、`ports/vocal` |
| `app/workbenchWait` | `app/workbench`、`engine/timeline/tempo` |
| `bootstrap/excerpts` | `adapters/assets/http`、`adapters/audio/piano`、`adapters/audio/realtime`、`adapters/audio/samples`、`adapters/layout/client`、`app/excerpts`、`bootstrap/workbenchVoice`、`ports/audio`、`ui/excerptPlayer`、`ui/excerpts`、`ui/piano`、`ui/workbench` |
| `bootstrap/homework` | `adapters/audio/samples`、`adapters/audio/take`、`adapters/layout/client`、`app/homework`、`app/transport`、`ui/homework` |
| `bootstrap/practice` | `adapters/audio/samples`、`bootstrap/homework`、`ui/practice`、`ui/shell` |
| `bootstrap/web` | `adapters/assets/http`、`adapters/audio/piano`、`adapters/audio/realtime`、`adapters/audio/samples`、`adapters/audio/voices`、`adapters/audio/wav`、`adapters/exchange/archive`、`adapters/exchange/mxl`、`adapters/exchange/xml`、`adapters/layout/client`、`adapters/storage/projects`、`app/editor`、`app/excerpts`、`app/transport`、`bootstrap/excerpts`、`bootstrap/practice`、`ports/audio`、`ports/projects`、`ui/files`、`ui/library`、`ui/mine`、`ui/piano`、`ui/reading`、`ui/shell`、`ui/studio` |
| `bootstrap/workbenchVoice` | `adapters/audio/capture`、`adapters/audio/samples`、`adapters/audio/take`、`app/homework`、`app/workbenchGuard`、`ports/vocal`、`ui/workbenchControls`、`ui/workbenchVoice` |
| `domain/concert` | `domain/score`、`domain/validate` |
| `domain/rational` | 无 |
| `domain/score` | `domain/rational`、`domain/validate` |
| `domain/source` | `domain/score`、`domain/validate` |
| `domain/validate` | 无 |
| `engine/assessment/alignment` | `engine/assessment/pitch`、`engine/assessment/reference` |
| `engine/assessment/encouragement` | `engine/assessment/pitch`、`engine/assessment/reference`、`engine/assessment/report`、`engine/timeline/tempo` |
| `engine/assessment/pitch` | 无 |
| `engine/assessment/reference` | `domain/score`、`engine/timeline/compile`、`engine/timeline/melody`、`engine/timeline/tempo` |
| `engine/assessment/report` | `engine/assessment/alignment`、`engine/assessment/pitch`、`engine/assessment/reference` |
| `engine/editor/commands` | `domain/validate`、`engine/editor/model` |
| `engine/editor/history` | `domain/rational`、`domain/score`、`domain/validate`、`engine/editor/commands`、`engine/editor/model`、`engine/timeline/compile` |
| `engine/editor/legacy` | `engine/editor/history`、`engine/editor/model`、`engine/sound/mix` |
| `engine/editor/model` | `domain/score`、`domain/validate` |
| `engine/notation/mei` | `domain/rational`、`domain/score`、`engine/sound/mix` |
| `engine/notation/musicxml` | `domain/score`、`engine/editor/model` |
| `engine/reading/geometry` | 无 |
| `engine/reading/selection` | `engine/reading/geometry` |
| `engine/sound/concert` | `domain/concert`、`domain/validate`、`engine/sound/mix`、`engine/sound/pedal`、`engine/sound/phrase`、`engine/timeline/compile`、`engine/timeline/perform` |
| `engine/sound/mix` | `domain/score`、`domain/validate` |
| `engine/sound/pedal` | `domain/validate`、`engine/timeline/compile`、`engine/timeline/perform` |
| `engine/sound/phrase` | `domain/validate`、`engine/timeline/compile`、`engine/timeline/perform` |
| `engine/sound/stretch` | 无 |
| `engine/sound/window` | `engine/sound/mix`、`engine/timeline/compile`、`engine/timeline/perform`、`engine/timeline/tempo` |
| `engine/timeline/compile` | `domain/score`、`engine/sound/mix`、`engine/timeline/perform`、`engine/timeline/route`、`engine/timeline/tempo` |
| `engine/timeline/expression` | `domain/rational`、`domain/score`、`domain/validate`、`engine/timeline/tempo` |
| `engine/timeline/melody` | `domain/score`、`engine/sound/mix`、`engine/timeline/compile`、`engine/timeline/perform` |
| `engine/timeline/perform` | `domain/rational`、`domain/score`、`domain/validate`、`engine/sound/mix`、`engine/timeline/expression`、`engine/timeline/tempo` |
| `engine/timeline/route` | `domain/score`、`domain/validate` |
| `engine/timeline/tempo` | `domain/rational`、`domain/score`、`domain/validate`、`engine/timeline/route` |
| `foundation` | `domain/concert`、`domain/rational`、`domain/score`、`domain/source`、`domain/validate`、`engine/sound/concert`、`engine/sound/mix`、`engine/timeline/compile`、`engine/timeline/perform`、`engine/timeline/route`、`engine/timeline/tempo` |
| `ports/audio` | `domain/concert`、`domain/score`、`engine/sound/concert`、`engine/sound/mix`、`engine/sound/window`、`engine/timeline/compile` |
| `ports/layout` | `domain/score`、`domain/source`、`engine/notation/mei`、`ports/audio` |
| `ports/projects` | `domain/concert`、`engine/editor/model`、`ports/audio` |
| `ports/vocal` | `engine/assessment/pitch`、`engine/assessment/reference`、`engine/assessment/report` |
| `ui/engraving` | `app/editor`、`ports/layout`、`ui/selection`、`ui/shell` |
| `ui/excerptEditor` | `app/excerpts`、`ports/audio`、`ui/excerptPlayer`、`ui/shell` |
| `ui/excerptPlayer` | `app/workbench`、`ports/audio`、`ui/shell` |
| `ui/excerptStyle` | 无 |
| `ui/excerpts` | `app/excerpts`、`app/workbench`、`ports/audio`、`ui/excerptEditor`、`ui/excerptPlayer`、`ui/excerptStyle`、`ui/shell` |
| `ui/files` | `app/transport`、`ports/layout`、`ports/projects`、`ui/geometry`、`ui/shell` |
| `ui/geometry` | `app/layout`、`ports/layout` |
| `ui/gestures` | 无 |
| `ui/guide` | `app/homework`、`ports/vocal` |
| `ui/homework` | `app/homework`、`app/transport`、`ports/layout`、`ports/vocal`、`ui/guide`、`ui/receipt`、`ui/vocalScore`、`ui/vocalStyle`、`ui/vocalWave` |
| `ui/inspector` | `app/editor`、`ui/shell` |
| `ui/library` | `ports/audio`、`ui/shell`、`ui/tide` |
| `ui/mine` | `app/editor`、`ports/projects`、`ui/shell` |
| `ui/musicScore` | `app/workbenchMusic`、`ui/shell` |
| `ui/musicStyle` | 无 |
| `ui/original` | `app/layout`、`app/transport`、`ports/audio`、`ports/layout`、`ui/shell` |
| `ui/panorama` | `ports/layout`、`ui/geometry` |
| `ui/piano` | `app/piano`、`app/workbenchFollow`、`app/workbenchPlayback`、`ui/pianoLights`、`ui/pianoStyle`、`ui/pianoTools`、`ui/shell` |
| `ui/pianoLights` | `ui/pianoWaves` |
| `ui/pianoStyle` | 无 |
| `ui/pianoTools` | `app/pianoNotation`、`ui/shell` |
| `ui/pianoWaves` | 无 |
| `ui/practice` | `app/transport`、`ports/audio`、`ports/layout`、`ui/reader`、`ui/shell`、`ui/tools` |
| `ui/reader` | `app/layout`、`app/transport`、`ports/audio`、`ports/layout`、`ui/geometry`、`ui/gestures`、`ui/original`、`ui/panorama`、`ui/shell` |
| `ui/reading` | `ui/shell` |
| `ui/receipt` | `app/homework`、`ports/vocal` |
| `ui/selection` | `app/editor`、`app/layout`、`ports/layout`、`ui/geometry`、`ui/shell` |
| `ui/shell` | 无 |
| `ui/studio` | `app/editor`、`app/transport`、`ports/audio`、`ports/layout`、`ui/engraving`、`ui/geometry`、`ui/gestures`、`ui/inspector`、`ui/panorama`、`ui/selection`、`ui/shell`、`ui/tools` |
| `ui/tide` | 无 |
| `ui/tools` | `app/transport`、`ports/audio`、`ui/shell` |
| `ui/vocalScore` | `app/homework`、`app/layout`、`ports/audio`、`ports/layout`、`ports/vocal`、`ui/panorama` |
| `ui/vocalStyle` | 无 |
| `ui/vocalWave` | `ports/vocal` |
| `ui/workbench` | `app/workbench`、`app/workbenchGuard`、`ports/layout`、`ui/excerptPlayer`、`ui/piano`、`ui/shell`、`ui/workbenchControls`、`ui/workbenchMusic`、`ui/workbenchScore`、`ui/workbenchStyle` |
| `ui/workbenchControls` | `app/workbench`、`app/workbenchGuard`、`app/workbenchPlayback`、`app/workbenchRhythm`、`ui/excerptPlayer`、`ui/piano`、`ui/shell`、`ui/workbenchEar`、`ui/workbenchGuard`、`ui/workbenchMethods`、`ui/workbenchMusic`、`ui/workbenchPlaybackStyle`、`ui/workbenchReview`、`ui/workbenchScore` |
| `ui/workbenchDrill` | `app/workbenchDrill`、`app/workbenchVoice`、`ui/shell`、`ui/workbenchControls`、`ui/workbenchDrillStyle` |
| `ui/workbenchDrillStyle` | 无 |
| `ui/workbenchEar` | `app/workbench`、`app/workbenchEar`、`app/workbenchGuard`、`ui/piano`、`ui/shell`、`ui/workbenchEarScore`、`ui/workbenchEarStyle`、`ui/workbenchMusic` |
| `ui/workbenchEarScore` | `app/workbenchEar` |
| `ui/workbenchEarStyle` | 无 |
| `ui/workbenchGuard` | `app/workbench`、`app/workbenchGuard`、`app/workbenchPlayback`、`ui/shell`、`ui/workbenchGuardStyle` |
| `ui/workbenchGuardStyle` | 无 |
| `ui/workbenchMethodStyle` | 无 |
| `ui/workbenchMethods` | `app/workbench`、`app/workbenchPlayback`、`app/workbenchSinging`、`ui/shell`、`ui/workbenchMethodStyle` |
| `ui/workbenchMusic` | `app/musicTake`、`app/workbench`、`app/workbenchDuet`、`app/workbenchEar`、`app/workbenchGuard`、`app/workbenchMusic`、`ui/musicScore`、`ui/musicStyle`、`ui/piano`、`ui/shell` |
| `ui/workbenchPlaybackStyle` | 无 |
| `ui/workbenchReview` | `app/workbenchRhythm`、`ui/shell`、`ui/workbenchRhythmStyle` |
| `ui/workbenchRhythmStyle` | 无 |
| `ui/workbenchScore` | `app/layout`、`app/workbench`、`app/workbenchFollow`、`ports/layout`、`ui/panorama` |
| `ui/workbenchStyle` | 无 |
| `ui/workbenchVoice` | `app/workbenchDrill`、`app/workbenchRhythm`、`app/workbenchVoice`、`ports/vocal`、`ui/shell`、`ui/workbenchControls`、`ui/workbenchDrill`、`ui/workbenchVoiceView` |
| `ui/workbenchVoiceStyle` | 无 |
| `ui/workbenchVoiceView` | `app/workbenchVoice`、`ui/shell`、`ui/workbenchControls`、`ui/workbenchVoiceStyle` |

</details>
<!-- dependencies:end -->

| 落盘路径 | 导出（含类型） | 单一职责和直接依赖 |
|---|---|---|
| src/domain/concert.ts | ConcertProfile, parseConcertProfile | 运行时 schema v1 与谱表/段落关联，依赖 score、validate |
| src/domain/rational.ts | Rational, add, compare, fraction, multiply, serialize | BigInt 约分、精确运算与字符串对，无依赖 |
| src/domain/score.ts | Bar, Event, Head, Link, Navigation, Score, Staff, parseScore | 冻结版 choir.score.v1 输入，输出含原始字段的只读谱和稳定 ID，依赖 rational、validate |
| src/domain/source.ts | SourceAnchor, mapPages, resolvePage, staffPages | 旧版默认页、声部候选和总谱页映射，依赖 score、validate |
| src/domain/validate.ts | SchemaError, check, integer, list, oneOf, range, record, text | 校验与带 code、path 的同步异常，无依赖 |
| src/engine/timeline/route.ts | RouteError, Visit, expand, locate | 配对嵌套反复与房号，具名跳转、遍次索引、路径与上限，依赖 score、validate |
| src/engine/timeline/tempo.ts | BeatMap, Placed, Span, buildBeatMap, floorIndex, positionAt, timeAt | 精确拍位到时钟与停顿逆映射，依赖 rational、score、validate、route |
| src/engine/timeline/expression.ts | Point, expression | 声部力度、调号变音记忆、发夹和包络，依赖 rational、score、validate、tempo |
| src/engine/timeline/perform.ts | Cue, Sound, SourceRef, realize | 读谱事件到发声、延音来源链和歌词提示，依赖 rational、score、validate、mix、expression、tempo |
| src/engine/timeline/melody.ts | Target, melody | 由已有时间轴抽取选定谱表与声层的单旋律，按音头、遍次和延音来源合并目标音。选段与自测共用 |
| src/engine/timeline/compile.ts | PlayPlan, compile, firstSound, frameAt | 组合行曲、时域、练习计划与反查，依赖 score、mix、perform、route、tempo |
| src/engine/sound/mix.ts | MixOptions, Track, expandTracks, midi, planMix | 记谱层路由、音高、单男高默认配器、钢琴左右手、独奏静音与增益，依赖 score、validate |
| src/engine/sound/phrase.ts | Phrase, planPhrases | 按层、遍次与句界输出收放音决策，依赖 validate 和 compile、perform 类型 |
| src/engine/sound/pedal.ts | Pedal, planPedal | 两手和声、根音切分、共鸣时限，依赖 validate 和 compile、perform 类型 |
| src/engine/sound/concert.ts | deriveConcert | 读取已校验档案，分配独立听曲事件、混音和踏板，依赖 concert 领域类型、validate、mix、phrase、pedal、compile、perform |
| src/foundation.ts | Bar, BeatMap, ConcertProfile, Cue, Event, Head, Link, MixOptions, Navigation, PlayPlan, Rational, RouteError, SchemaError, Score, Sound, SourceAnchor, Span, Staff, Track, Visit, add, buildBeatMap, compare, compile, deriveConcert, expand, firstSound, fraction, frameAt, locate, mapPages, midi, multiply, parseConcertProfile, parseScore, planMix, positionAt, resolvePage, serialize, staffPages, timeAt | ESM 公共入口，领域五个模块及 route、tempo、perform、compile、mix、concert 的显式重导出，禁止下层反向引用 |
| tools/doctor.mjs | doctor, validVersion | 核 Node、npm、锁文件、应用版本和变更头 |
| tools/ingest.mjs | audit, baseline, verifyFile | fs/crypto 只读接入，调用 foundation，返回 summary、sourceMaps；不执行旧脚本 |
| tools/check-map.mjs | checkGraph, checkMap, inspect | 检查依赖方向和环、模块增删、导出、完整依赖表、声明、需求摘要与回归编号。仅 --write 改写生成区 |
| tools/probe.mjs | probe | 依赖 ingest 的路径和 playwright-core，运行本机 Edge 三入口七项能力探针 |
| tools/reference.mjs | CLI | 独立进程读取哈希锁定的原容器和快照，生成测试参考，按 2.0 编译摘要逐曲复核 |
| tools/timeline.mjs | auditTimeline, comparePlan | 核对 17 档听曲文件清单。调用 reference、ingest 与 foundation，逐事件比较并复查冻结的 16 档听曲隔离 |
| src/adapters/assets/http.ts | bytes, catalog, digest, json, repository | 裸 IP 校验 SHA-256、同曲请求合并、取消与计算线程生命周期。直接引用 compute.worker、audio |
| src/adapters/audio/graph.ts | brightness, buildGraph | 实时与离线共享音色、钢琴高架滤波、厅堂和软限幅。直接引用 adapters/audio/samples、engine/sound/window |
| src/adapters/audio/realtime.ts | realtime | 滚动窗口与模式间交接，按输出时钟读位置与预备剩余秒数。直接引用 adapters/audio/graph、adapters/audio/samples、engine/sound/window、engine/timeline/tempo、ports/audio |
| src/adapters/audio/piano.ts | pianoSound | 准备钢琴采样和播放速率，管理每次触键的音源、松键衰减、限幅及立即停音。另按音频时钟独立排程练耳题音和对比回听。直接引用 adapters/audio/samples |
| src/adapters/audio/samples.ts | Index, Layer, Pack, bundled, crossfade, mount, sampleBank | 曲库与钢琴共享音区解码、循环段校准与整片峰值约束、并发去重、3/9/15 等功率交叉与显式扩展挂载。直接引用 http、window、audio |
| src/adapters/workers/compute.worker.ts |  | 快照校验、编译并传回只读谱与播放计划。直接引用 domain/concert、domain/rational、domain/score、engine/sound/concert、engine/timeline/compile、engine/timeline/tempo、ports/audio |
| src/app/piano.ts | PianoSound, keys, lessonCenter, pianoInput, pianoRange | 88 键、音区、物理键映射、多输入持键与踏板延音，定义发声接口。选段优先覆盖旋律音域，然后让字母键覆盖起音 |
| src/app/workbench.ts | Lesson, lessonScore, splitBounds, visitId | 按声部、分部和遍次生成临时排版谱，映射连线和原小节号。计算可调比例上下界，共享遍次标识 |
| src/app/workbenchFollow.ts | GuideFrame, followPlan | 将单声部示范拆成音头区间，按播放位置查找当前小节、拍位、歌词、音高和起音编号 |
| src/app/workbenchPlayback.ts | PlaybackOptions, PreviewKey, practicePlan, rehearsal | 管理钢琴与视唱练法切换、手弹检测、两拍预备、精细循环、伴奏和节拍，按谱面事件定位并预告下次起音 |
| src/app/workbenchRhythm.ts | RhythmReport, rhythmTake | 匹配选段声部的实际起音，区分错音、八度、抢拍、拖拍、按键时值、漏弹和多弹 |
| src/app/workbenchSinging.ts | KeyCheck, Method, Singing, methods, readingKey, singingLine | 设定练法默认值、模唱轮次、单音与整句求助、静音和辅助标记，区分乐句版本及分部 |
| src/app/workbenchVoice.ts | VoiceFrame, VoicePlan, VoiceResult, advice, calibratedGate, livePitch, pitchText, quality, voicePlan | 依选段、实际小节顺序和速度生成录唱目标，关联歌词和起音，判断信号质量并给出复唱建议 |
| src/app/workbenchEar.ts | EarAnswer, EarQuestion, EarRecord, EarRule, KeyBank, ReferenceMode, answerText, bankOf, direction, drawKey, earClip, earName, earRound, findKey, grade, intervals, keyBanks, keyPool, newQuestion, questions, referenceOf, ruleNames, solution, staffStep | 管理五档找音范围、参考音、近期避重、音程题与试听顺序，按八度、同名音、音程与方向判定。区分首答、重听、提示与订正 |
| src/app/workbenchMusic.ts | MusicAnswer, MusicQuestion, MusicRecord, MusicTone, Quality, Strike, chord, chordAnswer, chordLabels, chordPool, countBeats, drawMusic, inversions, kinds, melodyPool, musicClip, musicGroup, musicId, qualities, rhythmPool, riverLesson | 生成和弦转位、曲库短句与节奏，处理重听、提示、预备拍、对比和最近题目 |
| src/app/workbenchGuard.ts | GuardMix, GuardPartner, bruinLesson, guardClip, guardPartners, guardPreset, guardTracks | 选取有声的对照声部、四轮预设和独立声部混音，从原始轨恢复同音，构造 Bruin 版 S2 例题 |
| src/app/workbenchDrill.ts | Drill, DrillConditions, addReading, drillChanges, drillContext, drillExample, drillFits, drillIssue, drillRange, drillSignal, makeDrill | 逐音复核、练习卡身份、前一拍与短句、原谱声部对照、复测条件差异 |
| src/app/workbenchDuet.ts | duetPool | 以指定旋律为基准按原曲时间截取第二条线，保留延音，筛掉只有齐唱或错开休止的片段 |
| src/app/musicTake.ts | musicGrade, musicTake | 每题作答状态、首答与订正，按顺序对齐起音并分别判定音高与节奏 |
| src/app/workbenchWait.ts | waitLine | 按实际发声顺序等待新按键，比较音高与八度，管理重试、暂停、定位、循环和完成 |
| src/app/pianoNotation.ts | PianoLabel, pianoLabels, pianoNotation, pianoScales | 大调与自然小调拼写、唱名、简谱及主音和调内音判定。无外部依赖 |
| src/app/transport.ts | Transport, initial, transport | 会话、定位、真实时钟订阅、专曲参数重编与混音。直接引用 engine/sound/concert、engine/sound/mix、engine/timeline/compile、engine/timeline/tempo、ports/audio |
| src/app/excerpts.ts | Excerpt, Origin, Project, excerpts, matches | 选段契约、版本校验、起唱建议、区间还原、示范轨和伴奏。引用 timeline/melody、tempo、perform、app/transport 和 ports/audio |
| src/bootstrap/web.ts |  | 按需装配路由、钢琴、选段、个人库、制谱、交换与音频资源，处理切换与销毁。直接引用 adapters/assets/http、adapters/audio/piano、adapters/audio/realtime、adapters/audio/samples、adapters/audio/wav、adapters/exchange/archive、adapters/exchange/mxl、adapters/exchange/xml、adapters/layout/client、adapters/storage/projects、app/editor、app/excerpts、app/transport、ports/audio、ports/projects、ui/files、ui/library、ui/mine、ui/piano、bootstrap/practice、bootstrap/excerpts、ui/reading、ui/shell、ui/studio |
| src/bootstrap/excerpts.ts | openExcerpts | 组装独立曲谱仓库、试听和同屏工作台，按需加载人声功能。复用钢琴或从原曲临时挂载，退出时中止加载并释放资源 |
| src/bootstrap/workbenchVoice.ts | voiceTools | 组装本地录音、测音、回听和分析，复用声部对应的钢琴音源。关闭时断开输入并释放资源 |
| src/engine/sound/window.ts | Anchor, Band, Hit, Loop, position, sequence, slice | 投影可听音与节拍。半开窗仅在起点或循环边界恢复延音。直接引用 mix、compile、perform、tempo |
| src/ports/audio.ts | Catalog, Frame, Mix, Piece, Player, Ref, SamplePackProvider, Session, Settings, Song, VocalBank, VocalEdition | 谱本音频引用与播放设置。已解码人声只随 Settings 传递，不进入 Session 或个人曲档。 |
| src/ui/library.ts | library | 视唱练耳入口，搜索兼容「赠予」和「赠与」，筛选、最近、个人谱、资料与阅读入口。直接引用 ports/audio、ui/shell、ui/tide |
| src/ui/practice.ts | practice | 跟唱视图、分段模式、专曲徽章、歌词、声浪和输入。直接引用 app/transport、ports/audio、ports/layout、ui/reader、ui/shell、ui/tools |
| src/ui/piano.ts | pianoRoom | 钢琴界面与触控、键盘、焦点、琴键标记、滑动音区和本机偏好。独立呈现工作台示范、预亮与手弹，退出恢复原音区。直接引用 app/piano、app/workbenchFollow、app/workbenchPlayback、ui/shell、ui/pianoStyle、ui/pianoLights、ui/pianoTools |
| src/ui/pianoLights.ts | pianoLights | 根据按键位置绘制流光、浪峰和星光，响应动效档位、视口和清场。直接引用 ui/pianoWaves |
| src/ui/pianoWaves.ts | Ribbon, pianoWaves, ribbonProfile | 由音程、音高、位置与起音间隔计算波面和每键流光强度。纯视觉计算，无外部依赖 |
| src/ui/pianoStyle.ts | pianoStyle | 随练习室载入的响应式键床、音区缩略图及主题样式。无外部依赖 |
| src/ui/pianoTools.ts | pianoTools | 调式与显示选择、临时匹配起始调号、专业模式、踏板输入和显示偏好。直接引用 app/pianoNotation、ui/shell |
| src/ui/shell.ts | $, clock, escape, icon, motion, notify, panel, read, save, settings, show | 主题快照切换、动效偏好、弹层与点击落点涟漪。钢琴键单独高亮。save 返回本机写入是否成功。直接引用 无 |
| src/ui/excerpts.ts | excerptRoom | 选曲、查找、原曲带入、历史版本保护、选段保存和删除、进入与返回同屏工作台、切换清理 |
| src/ui/excerptEditor.ts | excerptEditor | 编辑声部与分部、起止小节、速度、目标和伴奏，绘制旋律轮廓，触发试听与进入练习 |
| src/ui/excerptPlayer.ts | CreatePlayer, demonstration | 选段页单次示范和播放器工厂类型。预调度时显示起始遍次，输出开始后传递进度和原曲秒数，处理错误与停音 |
| src/ui/workbench.ts | workbench | 组装钢琴、播放栏与乐谱，管理拖动、偏好恢复、停音及退出 |
| src/ui/workbenchControls.ts | LoadVoice, VoiceHost, workbenchControls | 接入手弹、练耳与人声入口，传递选段、当前速度及《河》加载接口。协调钢琴和视唱练法、求助、复盘、播放栏、进度拖动和自定义设置，统一更新谱面与琴键 |
| src/ui/workbenchEar.ts | workbenchEar | 管理题型、参考音、范围和跳题，按最近记录抽题，提交后定位琴键、对比试听并保存记录，退出恢复乐谱 |
| src/ui/workbenchMusic.ts | LoadRiver, workbenchMusic | 承接练耳台的和弦、旋律与节奏，协调题库、试听、输入、四拍进度、反馈和本机记录 |
| src/ui/workbenchGuard.ts | workbenchGuard | 四轮练习入口与谱面切换条，调音、恢复本轮默认、临时示例与返回、双声部听辨入口 |
| src/ui/workbenchGuardStyle.ts | guardStyle | 专项设置、两路音量、横竖屏适配、谱面快捷操作与播放设置可见性 |
| src/ui/workbenchDrill.ts | DrillRequest, drillDesk | 复盘入口、本机卡片、音型试听、钢琴复现、定位和复测结果 |
| src/ui/workbenchDrillStyle.ts | drillStyle | 练习卡、歌词对照、键盘提示条和窄屏布局 |
| src/ui/musicScore.ts | musicScore | 提交后按谱面音名和和弦拼写绘制参考谱，节奏使用同尺度双行对比图 |
| src/ui/musicStyle.ts | musicStyle | 练耳台五个题型入口与 08 三项练习的横竖屏布局和播放动效 |
| src/ui/workbenchEarScore.ts | earScore | 按书写音高绘制高低音谱号、移八度记号、加线与变音记号。无参考模式只绘目标音 |
| src/ui/workbenchEarStyle.ts | earStyle | 练耳区域的交互、琴键标记、谱面字形、桌面与窄屏布局 |
| src/ui/workbenchMethods.ts | workbenchMethods | 练习方式对话框与练耳入口、起点、预备、轮次与求助状态，本机最近练习记录 |
| src/ui/workbenchMethodStyle.ts | methodStyle | 练法入口、切换面板、提示和手弹检测在桌面、窄屏及横屏的布局 |
| src/ui/workbenchPlaybackStyle.ts | playbackStyle | 播放控件、窄屏收纳、等我弹反馈、下一键星光和收束动效 |
| src/ui/workbenchReview.ts | workbenchReview | 复盘对话框，按轮次显示统计、逐音明细与重练入口，长列表分批显示 |
| src/ui/workbenchRhythmStyle.ts | rhythmStyle | 跟拍弹控件、复盘对话框和紧凑屏幕适配 |
| src/ui/workbenchScore.ts | workbenchScore | 绘制横向五线谱，定位音头、歌词与测音轨迹，区分点谱与拖动，支持自动跟随、翻谱、缩放与排版重试 |
| src/ui/workbenchStyle.ts | workbenchStyle | 同屏布局、窄屏导航、短屏设置、光标以及示范与手弹配色 |
| src/ui/workbenchVoice.ts | workbenchVoice | 管理测音、录唱、校准、导入、手弹分轨、回听和小节复唱，停止时中断采集和分析 |
| src/ui/workbenchVoiceStyle.ts | voiceStyle | 人声面板、测音带、录制进度、音高曲线和逐音明细的桌面与手机布局 |
| src/ui/workbenchVoiceView.ts | voiceView | 显示音名、频率、音分和谱上轨迹，为复盘绘制目标与人声曲线，提供整段和单音选择 |
| src/ui/excerptStyle.ts | excerptStyle | 选段视图独立样式，窄屏分为列表与编辑两页 |
| src/ui/tide.ts | mountTide | 周期纹理双写、光带及沿曲线运动的粒子。直接引用 无 |
| src/ui/tools.ts | loops, mixer, parts, rhythm | 逐轨混音、专曲四参数、节奏和循环。直接引用 app/transport、ports/audio、ui/shell |
| tools/content.mjs | CLI | ingest、foundation、mix。校验冻结源并添加独立编配，派生目录、快照、档案、采样、原页、字体、引擎与署名 |
| src/adapters/layout/client.ts | layoutPort | 按需创建排版线程、异步加载及取消原件。直接引用 adapters/assets/http、adapters/workers/layout.worker、ports/layout |
| src/adapters/workers/layout.worker.ts |  | 独立 Verovio 实例，将 MEI 编成分页或横向 SVG，支持选段小节号。直接引用 engine/notation/mei、ports/layout |
| src/app/layout.ts | Box, Target, index, interpolate, originalAt, pages, stripCamera, visit | 按版本与摘要查原页、选遍次、管理页缓存与过期回复。直接引用 domain/source、engine/reading/geometry、engine/timeline/compile、ports/layout |
| src/engine/notation/mei.ts | Glyph, Mark, engrave | 按声部或总谱序列化 MEI，保留谱号、连线、节拍、歌词与几何标识。可选原小节号数组。直接引用 domain/rational、domain/score、engine/sound/mix |
| src/engine/reading/geometry.ts | Box, Target, distance, index, interpolate | 纯坐标索引、候选排序和拍位插值。直接引用 无 |
| src/ports/layout.ts | Glyph, Job, LayoutPort, Mark, Originals, Page, Panorama, Reply | 排版请求、回包、原件和端口类型。Job.layout.numbers 支持按演奏遍次显示原谱小节号。直接引用 domain/score、domain/source、engine/notation/mei、ports/audio |
| src/ui/geometry.ts | measure, sheet, viewBoxRect | 提取 SVG 几何和标识，连接纯索引。直接引用 app/layout、ports/layout |
| src/ui/gestures.ts | gestures, pointers | 指针生命周期、取消与捏合。直接引用 无 |
| src/ui/original.ts | original | 声部来源、总谱页联动、人工复核提示和原件翻页。直接引用 app/layout、app/transport、ports/audio、ports/layout、ui/shell |
| src/ui/reader.ts | reader | 双视图、排版代次、帧跟随与缩放定位。直接引用 app/layout、app/transport、ports/audio、ports/layout、ui/geometry、ui/gestures、ui/original、ui/shell |
| tools/preview.mjs | preview | 仅回环服务 dist/web，支持 HEAD、Range 和版本检查。--gamma 使用专用端口 41739，已占用时退出 |
| src/adapters/storage/projects.ts | projects | IndexedDB v2，工程和会话原子保存、批次前像、原件与逆事务。直接引用 ports/projects |
| src/app/editor.ts | Book, Cell, Command, Cursor, Edge, Editor, Note, Pitch, Project, Store, blank, cell, clefAt, copy, create, editIndex, editor, focus, fragment, keyAlter, lane, nameOf, perform, pitch, shift, tones, transpose, unit | 个人谱、待修快照、串行存储回执、试听计划和增量谱片。直接引用 domain/concert、engine/editor/commands、engine/editor/history、engine/editor/model、engine/sound/concert、ports/audio、ports/projects |
| src/engine/editor/commands.ts | Command, change | 单次命令、按修改路径复制和引用重接。直接引用 domain/validate、engine/editor/model |
| src/engine/editor/history.ts | history, validate | 修订前置检查、整体验证、选区历史与临时屏蔽投影。直接引用 domain/rational、domain/score、domain/validate、engine/editor/commands、engine/editor/model、engine/timeline/compile |
| src/engine/editor/model.ts | Book, Cell, Cursor, Edge, Measure, Note, Part, Pitch, blank, cell, clefAt, copy, focus, keyAlter, lane, measure, nameOf, names, pitch, pitchKey, rekey, shift, tones, transpose, unit | 可持久书写数据、四节 SATB、格、音高拼写和谱号坐标。直接引用 domain/score、domain/validate |
| src/ports/projects.ts | Archive, Batch, Draft, Listing, Project, Receipt, Store | 个人工程、会话草稿、批次、存储与逆事务端口。直接引用 domain/concert、engine/editor/model、ports/audio |
| src/ui/engraving.ts | engraving | 专业工具带、琴键、拍槽、连续填词、拖动手势和快捷键。直接引用 app/editor、ports/layout、ui/shell |
| src/ui/inspector.ts | Actions, inspector, tabs | 音符、节奏、行曲、谱表四项输入和命令映射。直接引用 app/editor、ui/shell |
| src/ui/mine.ts | mine | 个人谱列表、派生、恢复、预览与删除确认。直接引用 app/editor、ports/projects、ui/shell |
| src/ui/studio.ts | studio | 显式制谱台、分片排版、试听、撤销键与离开保护。直接引用 app/editor、app/transport、ports/audio、ports/layout、ui/geometry、ui/gestures、ui/engraving、ui/inspector、ui/shell、ui/tools |
| src/adapters/audio/wav.ts | header, renderBlocks, renderPlan, renderWav | 音频时间片、分块离线调度、PCM 编码、取消与顺序写入。直接引用 adapters/audio/graph、adapters/audio/samples、engine/sound/window、ports/audio |
| src/adapters/exchange/archive.ts | previewArchive | 按结构识别、全量 ID 预扫描、冲突和未知项预览、会话关联。直接引用 adapters/assets/http、adapters/exchange/mxl、adapters/exchange/xml、engine/editor/history、engine/editor/legacy、engine/editor/model、ports/audio、ports/projects |
| src/adapters/exchange/mxl.ts | documentOf, inputLimit, pack, unpack | 异步 ZIP 写出（主谱 DEFLATE）、目录和路径检查、DEFLATE 展开上限、CRC、主谱定位与 XML 实体防护。直接引用 无 |
| src/adapters/exchange/xml.ts | Issue, interchange, readXML | 标准 XML 元素解码、拍位与跨声层连线配对、损失诊断和受校验的元数据。直接引用 adapters/exchange/mxl、engine/editor/history、engine/editor/model、engine/notation/musicxml |
| src/engine/editor/legacy.ts | Prior, convert, focus, toneOf, upgrade | 旧 divisions 升级、V1 音高和小节编配转换。直接引用 engine/editor/history、engine/editor/model、engine/sound/mix |
| src/engine/notation/musicxml.ts | durations, writeXML | 领域谱写出标准 partwise，逐轨时值、记号、歌词和行曲。直接引用 domain/score、engine/editor/model |
| src/ui/files.ts | archive, files, printScore | 备份、预览与撤回、单曲下载、WAV 进度、打印视图。直接引用 app/transport、ports/layout、ports/projects、ui/geometry、ui/shell |
| src/ui/reading.ts | reading, welcome | 首次读信、双篇章操作指南、信笺与目录跳转。直接引用 ui/shell |
| tools/proof.mjs | CLI | 校谱索引和声部待核原页，冻结基线只读 |
| tools/release.mjs | CLI | 包装离线经典脚本与资源，生成在线部署包和逐平台 ZIP |
| tools/pack.py | 发布归档、逐文件 SHA-256 与解压复核 |
| tools/local.py | Python 回环服务后备 |
| tools/direct.js | 离线目录授权、读取与独立线程资源映射 |
| tests/browser/offline.mjs | 解压、脱网、回环、下载、压力与目录授权实测 |
| tests/browser/beta.mjs | 双端拖放、键盘、鼠标交互、主题结构验收 |
| docs/PROOFREADING.md | 16 首校谱台账与校订挂接约定 |
| assets/review/pending.json、assets/review/pages.json、assets/review/frozen.json | CSV 原行、声部原页和冻结摘要 |
| tools/gate.mjs | CLI | 组合 doctor、check-map、ingest、probe、timeline 和子进程。网页检查含新旧编配与自由钢琴回归。gamma 增加分支、基线、输入摘要、成品地图、编辑与自测检查 |
| AGENTS.md | 开发约定 | γ 的工作区、验收和交接规则 |
| docs/GAMMA.md | 开发记录 | γ 的基线、重建方式、质量检查与里程碑 |

G01 依赖图与声明摘要见本节顶部。TypeScript 5.8.3 按路径排序、逐文件发射声明，统一 LF 后计算摘要。tsconfig.core.json 单独检查领域、引擎、应用、端口和 foundation，禁用 DOM 和 Node 环境类型。浏览器编译另加 DOM。ports 跨层只允许类型。日常检查和候选发行的范围见 docs/GAMMA.md。

| 其余路径 | 内容或命令 |
|---|---|
| .gitattributes | 固定文本 LF 和二进制边界，避免 Windows 检出导致需求哈希漂移 |
| .gitignore | 排除依赖、生成目录、报告与快照 |
| package.json | npm 脚本和精确开发依赖，无生产依赖 |
| package-lock.json | npm v3 锁文件及依赖完整性摘要 |
| tsconfig.json | 领域严格类型检查和可擦除 TS 约束 |
| vite.config.ts | Vite 6.4.6，HTML 与独立 foundation 入口、ES Worker、相对 base 与 VERSION 注入，仅向排版 Worker 注入核验后的引擎 |
| tsconfig.core.json | 纯逻辑二次编译检查 |
| index.html | 原生壳、单层 dialog 和状态区 |
| 双击打开本地预览.bat | 定位 Node 并运行 preview --open |
| themes.css | 四主题状态与动效色、读谱视口、原件及窄屏 |
| assets/letter.html | 给团员的信、AI 使用说明、反馈与代码地图下载。由 tests/browser/exchange.mjs 对照构建产物和正文要点。 |
| tests/exchange.test.mjs | D01 旧拍位及 V1、X01 写出、X02 ZIP 限额、W01 PCM |
| tests/browser/exchange-entry.mjs | 测试专用 IIFE 入口，导出实装转换、音频、编译与存储接口 |
| tests/browser/xml.mjs | 5 份原谱、16 曲双向交换、24 组调号与音高组合、另两组连音与行曲夹具和坏包 |
| tests/browser/migration.mjs | V1、V2、V3、冲突、草稿、60 次故障、撤回与中断 |
| tests/browser/wave.mjs | 原生离线图与分块差分、整曲、取消 |
| tests/browser/compat-wave.mjs | 仅测试页注入冻结版参照图，比较旧版和新分块器 |
| tests/browser/exchange.mjs | 真实 UI、信件与下载、指南、听曲、迁移、全库 PDF 与截图 |
| tests/editor.test.mjs | M06、M07、E01 和 16 首 C04 计划与内置哈希测试 |
| tests/browser/editor.mjs | 实拍、运动几何、制谱、暂存、恢复、个人谱操作和 16 首调音 |
| tests/browser/storage-entry.mjs | 浏览器测试专用入口，导出 projects、create、editor、pitch、perform |
| tests/browser/storage.mjs | 单独打包实装代码，Edge 中真实 IndexedDB 双窗口、故障与迟到回执注入 |
| tests/layout.test.mjs | MEI、缓存、手势、命中与长时间时钟模拟 |
| tests/browser/layout.mjs | Edge 全库、主题实拍、旋转、取消、原谱、预览和首谱耗时 |
| tests/browser/geometry.mjs | 注入同源索引代码，复测实际 SVG 中心、边缘、候选和缩放 |
| tests/browser/follow.mjs | 12 组音频输出时间戳与指挥棒帧采样，可指定时长、并发和组号 |
| style.css | 响应布局、触控、动效降级、谱纸与首页视唱练耳按钮 |
| tests/window.test.mjs | R02 全曲分窗、R03 锚、R04 异步、C03 与 HTTP 摘要 |
| tests/browser/server.mjs | serve，限本机来源的 IP 静态压缩服务，根与子路径 |
| tests/browser/performance.mjs | CLI，Edge CDP 限速、80 次冷/热、HAR |
| tests/browser/render.mjs | probe、loudness，独立 dist/probe 入口，OfflineAudioContext 波形、声像、脉冲、男高音域与 WAV 校准比对 |
| tests/browser/practice.mjs | CLI，双端 Edge 脚本、按需请求与调度观测、实拍及报告 |
| tests/fixtures/score.mjs | 导出 q、pitch、note、bar、link、score、parts、nav，提供合成乐谱夹具 |
| tests/timeline.test.mjs | 35 个 R01 与 M03 分手、声像和增益边界测试 |
| tests/continuity.test.mjs | C02 乐句、呼吸、踏板及深拷贝隔离测试 |
| tests/fixtures/baseline.json | 三表 SHA-256、逐曲音头数、独立声部数与待核分布 |
| tests/domain.test.mjs | 精确拍位、谱表事件、ID、连线、反复与原页正反例 |
| tests/concert.test.mjs | 16 曲动态生成契约样本，正反例不充当调音成品 |
| tests/governance.test.mjs | 损坏资产、反向依赖、环、未登记导出、模块删除、依赖与声明漂移注错 |
| VERSION、CHANGELOG.md | 单一版本源和变更记录 |
| docs/REQUIREMENTS_BASELINE.md | 负责人更新的只读需求 |
| docs/MASTER_PLAN.md | 双交付及分阶段架构 |
| docs/CODE_MAP.md | 目标和实装映射 |
| docs/ACCEPTANCE_MATRIX.md | 55 项门禁和 M1–M5 结果 |
| docs/VERSIONING.md | 治理及本机命令 |

### M1 边界与数据流

- F1 / F7 读取外部冻结清单、校验路径和 SHA-256，提取原版 HTML 内原页 JSON 字面量。构建只产出 dist/foundation 领域 ESM。原始资产和代码仓库互相隔离，原版脚本不入包。
- F3 输入 parseScore(raw, songId)，仅处理 divisions=161280 的冻结快照。旧版单位转换留给 F6。原有 noteId 派生一次 headId，编辑阶段须保留其身份。expand(bars) 不接收对照索引，输出 barIndex 与 playIndex 从 0 起、occurrence 从 1 起，locate(visits,barId,occurrence) 查唯一出现。M2 已补齐嵌套与导航。
- parseConcertProfile(value,score) 要求 schemaVersion=1、songId 匹配、style 为 lyrical/dramatic/rhythmic。tracks 按 staffId 一一覆盖，tone 限指定音色、pan 在 [-1,1]。wet、pedalSensitivity 在 [0,1]，无钢琴时后者为 0。overlapMs 为 15–45 整数。dynamicCurve 等距采样、单调、端点 0 和 1。sections 使用含首尾的书写 ID，顺序无交叠，gainDb 在 [-24,12]。不接受未知字段。M2 已提供全部 16 档，界面试听及覆盖管理留后续。
- F2/F4/F5/F6 当前无业务入口。探针只验证浏览器能力，未建立实际音频、动画或编辑链路。原页 resolvePage 在同一曲目版次内优先取声部候选，缺失才取书写默认，结果状态须保留。校验异常到 UI 的 Result 包装留应用层。

### M1 依赖实测

候选运行 G01 通过。直接边 14、跨层反向边 0、环 0、未登记导出 0。注入循环、反向引用、未登记出口均被拒绝。程序图及逐个出口见运行目录 G01.json。F1、F3、F7 在 M1 范围内通过，其他链路按目标阶段保留。

### M2 实装流向与边界

- F1 由调用者按 songId 读取单曲档案，再以 parseConcertProfile(raw, score) 核对谱表和书写段落。生产库没有静态导入资产。F2、F5、F6 未增加 UI 或迁移入口。F7 仅构建领域 ESM，隔离参考文件在 reports 内，禁止生产引用。
- F3 的入口 compile(score, options?) 先 expand，再 buildBeatMap、realize、planMix。按 barId 查 map.byBar 的遍次序列，按 playIndex 查 map.spans。byNote 反查定位提示，byHead 反查发声及 tie 来源，byTrack 按时间、音高排序。共唱副本的 shadowOf 标识合听重合音，播放时只在主轨可听时抑制。按声部独立索引 lyrics。
- 反复 start/end 指明起点和总遍数，ending 取 0/1/2。navigation 取 segno、fine、to-coda、coda、dc、ds，后两者可带 -fine/-coda。navigationLabel 标识目标，navigationCoda 指定 Fine 或 Coda 组名，navigationPasses 为逗号分隔的执行遍次，afterJump 在反复终点控制返程复奏。每个回跳指令仅触发一次，默认 8,192 步保护，非法目标或超限返回含 trace 的 RouteError。对照索引只传给核验器。
- 时值由 custom 优先或附点 × 连音比例（含数组嵌套）产生。bar.grouping 区分复拍重音，tempoEnd 表示按拍线性渐变，timing.bpms/factors/heldEnds 表达已校订时值。timeAt(span,at,holdOffset?) 取绝对秒，positionAt 逆查在停顿内保留偏移，任意浮点秒反推的拍位精度为十亿分之一四分音符，书写拍位仍是精确分数。F4 只提供 frameAt(plan,second,lyricStaff?) 和 firstSound，未启动实时调度。
- compile 产物始终是干声练习计划，保留谱面要求的发音和旧版连线时值。deriveConcert(plan,profile,overrides?) 建独立输出，依次处理推荐站位、手别、乐句气口、延音踏板、力度与段落增益，保留原始起音。输入节点、包络与来源 ID 不回写。段落边界按书写次序定义，每次演奏复用。M3 负责实际采样与声音验证。

### 实际 16 份专曲档案

每行按书写起始节至下一段前一节连续生效。深度、踏板均为 0–1，重叠为毫秒。各档另存谱表 ID、音色、声像与五点动态曲线。

| 路径 | 分组 | 湿度 / 踏板 / 重叠 | 起始小节 |
|---|---|---|---|
| assets/profiles/asha.concert.json | dramatic | 0.225 / 0.74 / 24 | 1、6、32、59、83 |
| assets/profiles/caidiao.concert.json | rhythmic | 0.115 / 0 / 16 | 1、17、37、57、69、73、115、127、128、135 |
| assets/profiles/chorus.concert.json | rhythmic | 0.15 / 0.83 / 21 | 1、5、21、38、48、53、55、69、76 |
| assets/profiles/english.concert.json | lyrical | 0.245 / 0 / 41 | 1、23、47、72、86 |
| assets/profiles/grass.concert.json | rhythmic | 0.255 / 0 / 44 | 1、17、33、49、69 |
| assets/profiles/honor.concert.json | dramatic | 0.285 / 0.52 / 40 | 1、5、23、39、47、52 |
| assets/profiles/hope.concert.json | lyrical | 0.235 / 0.54 / 39 | 1、30、63、91、103、108 |
| assets/profiles/lead.concert.json | dramatic | 0.27 / 0.66 / 28 | 1、4、10、44、53、67 |
| assets/profiles/peach.concert.json | lyrical | 0.2 / 0.47 / 34 | 1、5、15、38、43、46 |
| assets/profiles/polaris.concert.json | rhythmic | 0.29 / 0 / 43 | 1、15、34、52、65 |
| assets/profiles/river.concert.json | lyrical | 0.22 / 0.64 / 32 | 1、11、25、33、42、52、60、70、83、93 |
| assets/profiles/wan.concert.json | dramatic | 0.26 / 0 / 38 | 1、9、33、111、123、147、163、171 |
| assets/profiles/wind.concert.json | lyrical | 0.19 / 0.48 / 37 | 1、9、15、23、32、37 |
| assets/profiles/world.concert.json | lyrical | 0.21 / 0 / 35 | 1、9、19、25、31、43、56、60 |
| assets/profiles/youth.concert.json | rhythmic | 0.135 / 0.91 / 17 | 1、6、14、16、18、22、55、67 |
| assets/profiles/zigu.concert.json | dramatic | 0.24 / 0.79 / 23 | 1、43、47、51、55、59、61、69、74、94 |

交付辅助文件 reports/choir-M2.bundle、reports/import-m2.mjs 单独交付，不进源码树。导入器为本机 CLI，依赖 Git 与 node 内建模块，校验包、逐文件 SHA-256、父提交、原有标签与索引后执行引用事务。

### M2 依赖实测

G01 实测 15 个 TS 模块、53 条直接引用边（含 type），0 环、0 反向依赖、0 未登记公共导出。代码和声明签名由 TS AST 校验，新增 assets 路径同步纳入逐文件检查。参考编译器在子进程中输出 JSON，只有核验工具读取。M2 默认 gate 同时检查 M1 基线与 M2 演奏回归。

### M3 实装流向与边界

- F7。npm run build 先以 tsc 输出 dist/foundation，再用 content 按锁定三表从 CHOIR_BASELINE 只读提取到 .generated，Vite 输出 dist/web。原脚本只截取 JSON 参数，完全不执行。catalog.json 含版本、摘要和资源引用。samples/index.json 将原始 SHA-256 关联到带字节数与 SHA-256 的 24 kHz PCM16LE 分片，samples/credits.html 与 samples/grand/LICENSE.txt 保留署名。开发入口 npm run dev，生产静态根或子目录均以 HTTP 运行，正式离线 ZIP 在后续里程碑。
- F1。web → catalog → library/tide。选曲手势解锁上下文，按歌曲并发抓快照、档案与采样索引，校验后 Worker F3 编译。计算返回 Piece，主线程只收计划与定位表。动态导入 practice、transport、realtime、samples。歌曲 epoch、请求 AbortController、Worker.terminate 与会话 dispose 共同隔离旧请求。按曲 ID 与 assetVersion 保存本设备的位置、歌词、声部、循环与混音。重开默认干声，恢复演奏秒后经 frameAt 反查书写位置和遍次。
- F4。transport.change/seek/toggle → sequence → slice → SamplePackProvider.prepare/resolve → buildGraph → AnalyserNode。声部与两模式混音分开，速度只改变调度时间。滚动窗 2 秒，滚动预取至窗外最多 10 秒，首段之外的预取只在播放后发生，同一曲已用分片留至退曲。定位、调速与模式切换会更新整代输出，短淡出后断开。过晚采样明确停止并提示。高采样扩展仅注入端口与回退夹具，未附加网络资源。
- F4 → M4。transport.subscribe(fn) 返回退订函数，帧含 second、span（barId、occurrence、playIndex）、at、holdOffset、active、lyric、beat、count 和 running。真实输出时间戳缺失时降级 currentTime。ui/practice 的 #viewport 为下一阶段挂点，接受只读帧，禁止反向驱动时钟。M3 仅提供歌词视图，M4 在此基础上接入排版、命中与翻页。F2、F5、F6 留待后续。
- G01 实测 29 个 TS 模块，102 条直接边，含类型和线程边。反向依赖、环、漏登导出均为 0。入口 web 与 compute.worker 只在加载时注册行为，无命名导出。图与声明见 G01.json 及上列摘要。reports/choir-M3.bundle 和 reports/import-m3.mjs 仅随审阅材料交付，校验全部受控文件后以 Git 引用事务同步。

### M4 实装流向与边界

- F1、F3。进曲取回 compute.worker 的 Score、PlayPlan。练习台才创建 layout.worker，Bravura 和引擎不进首屏。序列化按书写顺序，MEI 页界按视图设置，声部变化或宽度重排即换代。结果按 epoch 和页号校验，缓存当前页与左右相邻页。丢弃过期回包并释放旧节点和几何索引。
- F4。音频输出时间 → Frame → barId、occurrence、拍位与活动音头 → SVG 坐标插值、指挥棒、歌词和自动翻页。横谱用位移跟随。命中路线从指针经屏幕逆矩阵到谱面，遇近邻先消歧，按书写小节选当前同遍或最近遍。手势取消不提交，练习组件没有编辑命令入口。
- F4 原谱分支。按当前声部、版次、PDF 摘要和书写小节解析锚点，主动打开后才请求 PNG 或 PDF。缺页允许手动翻页，声部页码冲突保留复核提示。
- F7。npm run build 后运行 npm run preview 或双击根目录启动器，关闭窗口退出。正式分平台自包含发行仍属后续。G01 实测 39 模块、137 条边，循环与反向依赖均为 0。reports/choir-M4.bundle 与 reports/import-m4.mjs 由独立历史副本导出，不进入源码树。

### M5 实装流向与边界

- F1。曲库仍只拉目录、壳和样式。未指定偏好默认 full。周期海浪绘制两份等宽纹理，合成层平移半幅。读谱时卸载入口。个人库或制谱入口触发动态导入，UI 只持 Store、LayoutPort 与 Transport 抽象。
- F5。显式编辑副本从当前书写 ID、遍次和歌词声部创建 mine- 工程。音符、整格、连线、结构和调号操作由 inspector 形成 Command，history 按预期修订调用 change。未改小节共享，改动处复制并分配新标识，parseScore 与编译通过才推进历史，撤销和重做还原内容与选区。临时音头屏蔽只影响试听。跟唱没有编辑动作绑定。
- F3、F4。每次编辑按完整行曲重编时间线，当前编辑页提取桌面三节或手机两节的有效谱号、内部连线及校正后的节号，交同一排版线程按代次回送 SVG。跨页连线可在检查器管理，跟唱用完整书写谱。混响、踏板与曲线按个人会话覆盖，重置取冻结档。
- F5 存储。blue-choir-v3 第 1 版含 directory、books、sessions、drafts、batches。草稿按会话排队。事务内比较版本，不同则生成新 ID。oncomplete 后只有当前编辑代次才可清脏。恢复稿保留未通过的字段与诊断。D02 本轮覆盖个人谱单事务，旧档批量导入仍属 M6。
- F7。npm run audit:edit 单跑 IndexedDB 和制谱浏览器测试，npm run gate 累加此前各组。交付证据在 reports 下，M5-review.html、choir-M5.bundle、import-m5.mjs 不进源码树。
- G01。M5 累计 48 个生产 TypeScript 模块、179 条直接边，循环、反向引用、未登记导出均为 0。构建入口未接入旧 runtime.js 或 upstream.html。

### M6 实装流向与边界

- F1。曲库直接打开，#letter 与 #guide、#guide/practice、#guide/studio 动态装配 reading。content 构建时将信件和 docs/CODE_MAP.md 单独放入站点根目录。
- F2。files 选文件，bootstrap 按需注入交换端口。archive 在读文件前限制 64 MiB，按内容识别。mxl 解析目录及 container，xml 用 DOMParser 读入后交领域校验与编译。标准 MusicXML 与可选工程元数据同时写出。外部改过正文时重新解析，不沿用失效元数据。
- F4。切换前保留旧图，预备音源后用同一时钟预排交接与淡变。听曲参数以会话为界。WAV 通过 settings、sequence、slice 和 buildGraph 共享音色与表情。renderBlocks 每次取 8 秒正文及最多 1 秒预热。可用文件选择器时顺序写入，失败中止，否则限 256 MiB 暂存 Blob 部件，成功才触发下载。
- F5。跟唱与专业工作台均提供文件入口。打印新建独立排版端口，每页三个书写小节，销毁时释放线程，打印样式只保留谱页。
- F6。旧档预览先扫描 ID 再绑定会话与活动曲。导入只新增个人工程，避免更改内置谱或覆盖现有谱。数据库新增 imports、originals、meta。提交时复查目录版本和批次，撤回时按逆序恢复活动曲及旧批次，仅移除版本未变的本批工程，保留后续修订与另存副本。
- G01。M6 累计 56 个生产 TypeScript 模块、212 条直接边，循环、反向引用、未登记导出均为 0。旧版参照仅在隔离测试页加载。
- F7。npm run audit:exchange 单独核验。npm run gate 累计前序组。reports/M6-review.html、reports/choir-M6.bundle 与 reports/import-m6.mjs 在源码树之外。

### B1 追加数据流

- F1。设置页 0–5 号主题保持早期编号。主题切换后重绘周期纹理，指针只写合成变换。曲库退出时释放指针订阅和动画。听曲与跟唱进度条使用六组色板。
- F5。studio 独占 engraving。托盘及音头拖动读取当前 Page、SVG 线距和声部谱号，预览不写谱。按下与松开之间发生重排、取消、越界或版本变化时丢弃。合法落点执行一次 Editor.commit。bootstrap 注入轻声预听，练习界面没有制谱手势。
- F7。npm run release 先构建 dist/web，再装配 release/online 与 release/offline，下载索引按需读取。包内 web 与在线共用受管资源，直接打开入口使用单独的经典脚本和授权目录。npm run gate 的 package 阶段累加 exchange、B1 交互、六主题长测、打包与解压实测。报告、ZIP、独立历史在受管源码外。

### RC.1 · 候选发行增量

| 文件 | 出口 | 责任 |
|---|---|---|
| tests/browser/candidate.mjs | 验收 | 六主题像素、混音、横谱、T05 自动流程、旧档与草稿灾备 |
| tests/candidate.test.mjs | 验收 | 拍时驱动的横谱相机、边界与新旧钢琴预设隔离 |

- F1。ui/tide 在单次绘制的五线谱、标尺、光晕与扫光模板上共享宽幅透明度包络。离开曲库销毁原有动画。
- F3 / F4。engine/sound/mix 将旧快照的钢琴预设归一为 100%。覆盖值按会话保留，重置只清当前模式。tools/timeline 用独立冻结参数核验历史音量，生产模块不载入旧实现。
- F4。app/layout.stripCamera 按播放秒、小节及演奏序号驱动绝对坐标。ui/reader 在固定网格内只挂当前和相邻 SVG，保留手动拖动、翻页与触控。sea3.scoreView 缺省 strip，显式选择 page 后记忆。进度与命中仍使用同一 SVG 与时钟。
- F7。npm run gate 对应 candidate，包含全部旧门禁和候选演练。tools/release.mjs、tools/pack.py 二次构建，reports/latest-rc1.json 绑定本轮独立解压目录。tests/browser/offline.mjs 在目录授权和回环两种入口检查横谱。审阅图册、发行目录与独立历史不计入受管源码。

## 8 · 3.1 增量边界

- alpha.0 / F7。docs/V3.1_REQUIREMENTS.md 只读，docs/decisions/031-selection.md 记录选择。doctor.validVersion 供 gate、release 共用。tests/browser/offline.mjs 比较仓库 VERSION 与每份实际解压包。原有检查继续执行。
- alpha.1 / F3、F5。编辑谱片 → 排版 Worker → MEI 来源映射 → SVG 当代几何 → 检查器与单条命令 → history 整谱验证 → 试听与重排。音头表和练习指针通道保持独立。F1、F2、F4、F6 不引入编辑交互或新工程格式。
- alpha.2 / F2、F4、F7。功能分支 feat/vocal-assessment。独立 assessment 入口只装配本地计算、采集、解码与取消。第 9 节登记具体依赖。beta.1 的按需装配见第 10 节。
- beta.1 / F3、F4、F7。bootstrap 按需装配，ui/{guide,vocalScore,homework,receipt}.ts → app 与 ports 类型。Canvas 标准线、实唱线与谱面诊断只读时间和报告，叠听与循环经应用意图。禁止 UI 导入适配器、评分写谱或录音上行。
- 3.1.0 / 待签发。F7 双构建、恢复、公网核验，量化标准见矩阵第 17 节。

| 新增路径 | 导出 | 边界与回归 |
|---|---|---|
| src/engine/reading/selection.ts | editIndex | 仅依赖 reading/geometry 的 near 和 distance，按笔画、距离、面积排序，结构底层最后 |
| src/ui/selection.ts | editable, inspectorTab, selection | 经 app/editor、app/layout 与 ports/layout 类型取编辑几何，依赖 ui/geometry、shell。逐代映射谱号克隆，采样连线，绘制悬停、选框与框选，按音头中心选区 |
| tests/selection.test.mjs | A1 | 版本、原子事务、标识、删除、失败路径、历史 |
| tests/browser/selection.mjs | A1 | 通过 storage-entry 注入隔离样谱，实测交互、六主题、触控宽度、重排与截图 |

F3 的 ports/layout.Job.layout.editing 只由 studio 打开。mei.engrave 单列 elements，不改变 glyphs 的音头集合。Worker 回传 Page.elements。app/editor 直接引用 engine/reading/selection 并重导出 editIndex，ui/studio、ui/engraving 依赖 ui/selection，ui/geometry.viewBoxRect 统一屏幕到外层谱坐标。跟唱只装配原 measure 与 gestures。

F5 的 Cursor 可带 element、range、anchor。engine/editor/model 的 lane 以书写顺序排列单层，transpose 复用音高边界。commands 的 erase 与 batch 在 history.run 中整体验证，成功后才推进 ID 序列。MEI 按谱表、声层与组号合并跨节括号。音头拖动和鼠标空白拉框互斥，触控空白保留滚动。选区从起止音之间连续取事件，和弦按一次计，比例三连音限同节三个非倚音，复制从选区后接写，目标碰撞、跨界延音移调或越界整批拒绝。检查器以连线 ID 选中已有连线。Esc 清空，输入控件保留原生编辑。

F4 性能复测。ui/reader 在启用短循环时额外保留预热或最近卸下的 1 个邻页及其几何，往返时要求代次相同且重新进入相邻范围，经过 pages.accept 再挂载。停用循环、重排和销毁即释放。仍只挂载当前页和相邻页，命中只遍历已挂载页。T01/T02 及播放时钟逻辑不变。
ui/practice 播放中按真实 requestAnimationFrame 回调跟随，最高 120 Hz，暂停仍限 60 Hz。高刷屏在错过一次垂直同步时仍利用可用帧。每次从原音频时钟取值，不插帧或累计拍位。测试保留原 59 fps、P95 20 ms 与慢帧比例阈值。

F7 的 gate 将 layout 热开计时与 ZIP 压缩串行，保持所有原样本与断言。ui/files 和 tools/preview 的下载白名单接纳版本构建元数据中的加号和大写字母，路径和摘要检查继续生效。

## 9 · 3.1.0-alpha.2 单人练习自测

| 路径 | 导出 | 直接依赖和边界 |
|---|---|---|
| src/engine/assessment/reference.ts | Reference, Selection, Target, countIn, reference | domain/score 类型、timeline/{compile,tempo,melody}。为自测拼接所选遍次，计算范围、预备拍和速度，沿用 Target 导出 |
| src/engine/assessment/pitch.ts | PitchFrame, PitchRange, analyze, analyzeFrame, calibratedGate, hzAt, median, pitchStream | 纯计算。声部高通、首强峰、五帧中值和低八度保护 |
| src/engine/assessment/alignment.ts | align, frameIndex | pitch、reference 类型。全局时差、受限 DTW、局部速度 |
| src/engine/assessment/report.ts | Issue, Options, Report, assess, diagnose, firstVoice | alignment、pitch、reference 类型。呼吸容错与双模式逐音诊断 |
| src/adapters/audio/capture.ts | capabilities, capture | engine/assessment/pitch。仅显式调用时申请采集。内嵌 Worklet 只做混缩和 PCM 传输 |
| src/adapters/audio/decode.ts | Recording, decodeRecording, pcmWave, prepare | 浏览器编解码器和 RIFF 降级。无网络、持久化或第三方运行库 |
| src/adapters/workers/assessment.worker.ts |  | engine/assessment/{report,reference}。入口隔离，每次评分一个实例 |
| src/adapters/audio/assessment.ts | analyze, analyzeFrame, assess, capabilities, capture, decodeRecording, diagnose, evaluate, pcmWave, pitchStream, prepare, reference | 独立 Vite 入口。重导出引擎和适配器，evaluate 通过 Worker URL 调用 assessment.worker，AbortSignal 可取消 |
| tests/fixtures/vocal.mjs | 测试夹具 | 读取冻结曲库及独立 Bruin 曲档，复用 score 工厂，固定种子合成谐波、揉弦、噪声、滑音、换气和变速。内含双声道 16 位 WAV 写入器 |
| tests/fixtures/codecs.json | 测试夹具 | 本机合成的 220 Hz 短音。MP3 用 LAME，OGG 用 Opus，WebM 和 M4A 用 Edge MediaRecorder。仅保存压缩音频字节的 Base64，无真人录音 |
| tests/assessment.test.mjs | A2 | 目标、分帧、基频、偏移、对齐、诊断、呼吸、解码及实曲端到端 |
| tests/browser/assessment.mjs | A2 | Edge 非安全 HTTP、回环模拟设备、五种格式、取消、音频不上传与首页隔离 |

### 9.1 · 评分接口

1. reference(score, {staffId, voice, from, to, occurrence, chord}) 使用 Score 与 staffId，声层和书写小节从 1 计，首尾均包含。缺省整曲、声层 1、保留所有演奏遍次，occurrence 可限定各小节的第几次访问。沿用练习时间轴的真实秒、速度、渐变和停顿。sources 可回查全部延音音头。区间端点截断延音。休止保留时间，倚音只记录来源，装饰细分回到书写音高。单人跟唱和弦缺省取最高音，可指定 lowest。先逐事件选头，再连续合并对应的延音，避免长音中途加入内声时重叠。音域先验使用声部和实曲音域的并集。
2. decodeRecording 接受本地 Blob 或 ArrayBuffer。浏览器能解码时用 OfflineAudioContext，失败或 Node 环境回落到 RIFF PCM 8/16/24/32 位或浮点 32 位。prepare 混缩、去直流、RMS 归一并在降采样前低通，缺省 16 kHz。输入上限一小时、32 通道。capture 要求安全上下文、麦克风和 Worklet，返回 file 时仅用文件输入。stop 断开并释放设备与上下文。Worklet 以音频时钟标定第一块，回调提供原 PCM 与流式音高。
3. 引擎可直接调用 assess(target, samples, rate, options)，已有帧调用 diagnose。页面优先按 manifest 装载独立入口并调用 evaluate(target, recording, options, signal)。PCM 副本转移给 Worker，成功、异常、取消后终止实例。录音不写库、不回传。首屏、默认跟唱和编辑不加载评测。工具 gate 递归检查 bootstrap/web 到自测和工作台麦克风两处动态入口的所有边，P01 保留四请求门禁。
4. MPM 50 ms 窗、10 ms 步进，一帧前瞻。中心能量与归一化相关性门控，无声输出 null。局部峰插值、音域惩罚与三帧中值抑制倍频。latencyMs 正值表示录音滞后，显式 0 也覆盖自动估计。缺省在首批有效起音联合搜索速度与全局偏移（±350 ms），再由起音序列的单调 DTW 匹配、插入或跳过。每行在最佳路径两侧各限 48 个事件，局部速度约 ±25% 内的稳定变化可作弹性锚点，孤立突变保留作诊断。
5. mode 缺省 rubato，strict 始终按原谱起音和时值计分。breath 的 strict、standard、relaxed 对 ≥2 拍长音分别容许中段 90、340、480 ms 换气，短音限 70 ms。裁去头尾各 15%，按中位数和绝对偏差剔除离群音高后求均值。偏差超过 20 / 60 音分区分轻微和明显，漏音两项均零。总分为音准 65%、节奏 35%，稳定度和呼吸单列参考。issues 保留并发问题，elastic 与 neutral 只表示无需扣分的自由速度。weakBars 聚合书写小节损失，trajectory 的 time 为录音秒，scoreTime 为对齐谱秒，noteIndex 对应 notes 并可为空。音符级 status、cents、onsetMs、durationMs、speedPercent、gapMs 不带界面样式。

合成基准验证单人主旋律。未做声源分离，外放串音和真实硬件仍需试唱。录音开始前已截去的声音无法恢复，整句同量迟唱与设备延迟可能不可辨，已知延迟时应传入校准值。

## 10 · 3.1.0-beta.1 作业自测与复盘

| 路径 | 出口 | 依赖与职责 |
|---|---|---|
| src/bootstrap/practice.ts | practice | 练唱页装配。由 bootstrap/web 加载，传入已有上下文和采样包。只有点击作业自测才动态引入 bootstrap/homework |
| src/bootstrap/homework.ts | open | 向 UI 注入独立 layoutPort、localAudio 和原主题设置。与默认跟唱共享音频时钟 |
| src/ports/vocal.ts | Listen, MixLevels, Options, PitchFrame, PlayerClock, Reference, Report, Take, VocalPort | 引用评测类型，取消信号由调用者提供，保持无 DOM 核心检查 |
| src/app/homework.ts | Diagnostic, alignment, calibratedGate, closing, diagnose, encourage, floorIndex, lanes, locationAt, loopFor, passages, quiet, reference, tint, words | 从实际演奏路线折叠区间，回查小节、声层、歌词、音高与重复遍次，计算偏移和循环参数。仅引用引擎与端口类型 |
| src/adapters/audio/take.ts | localAudio | 调用已有评测、声音窗口、音频图及采样包。混音、采集、文件评分与取消。输入信号与 PCM 仅驻留在本次页面内存 |
| src/ui/homework.ts | homework | 双区界面及状态切换。注入 ports/vocal、ports/layout，使用 app/homework，与 transport 交接单个演奏小节循环 |
| src/ui/vocalStyle.ts | style | 自测局部样式、六组高对比颜色、窄屏抽屉和放大态 |
| src/ui/guide.ts | guide, noteName | Canvas 按音频时间滚动，使用 app/homework 的二分定位。显示标准音、实唱线、歌词、小节和中段断口 |
| src/ui/vocalScore.ts | vocalScore | 复用 ui/geometry、app/layout、app/homework。目标谱表采用第 12 节连续系统，挂载可见窗口，以来源音头和遍次定位，带键盘与邻近点击 |
| src/ui/receipt.ts | modeName, receipt, scope, signed, summary, symbols | 诊断用语与 1200 × 1520 本地 PNG。只读报告和导出时的鼓励语开关，展示最多五个重点小节 |
| tests/homework.test.mjs | V31-B1 | 演奏遍次、时钟、声部、混合变速与延迟、四类状态 |
| tests/browser/homework.mjs | V31-B1 | 真实 Edge 录音与文件路径、禁上行、绘制性能、六主题对比、诊断、重练、PNG 与 390 px，保存 homework.json 和实拍 |

1. 装配边界。默认练唱只增加入口。gate 分别核对自测与工作台麦克风的动态导入及 Vite manifest，浏览器在点击前检查资源，P01 继续要求初始四请求。进入后练唱视图 inert 并暂停更新，退出释放专用排版线程、录音轨道、声音图、观察器及动画帧。普通退出不改练唱范围和混音。仅显式选择循环重练才切到目标声部、原速、练唱模式及该遍次的小节。
2. 时钟和校准。capture 可借用练唱 AudioContext，停止录音不得关闭借入上下文。预备三秒的 PCM 与帧被裁去。实时结束直接对流式帧诊断，文件以 Worker 异步评分。延迟拟合优先取入口附近的样本，避免后续变速把首音错配到邻音。叠听按同一个 origin 调度，起点加 Δt 为正时跳过相应录音，为负时补前置静音。窗口跨过未选小节时按 passages 接续。原始采样、音色及增益基准保持不变。
3. 视觉和无障碍。六主题沿用既有偏好编号 0–5，自测配色依次为羊皮纸乐谱、深夜音频工作站、深海蓝韵、珊瑚暮色、酸液霓虹、午夜爵士俱乐部。提示附带文字和方向，蓝色只表示自由节奏。逐音卡片显示偏差、起音、呼吸或自由速度。录音和导入均由本人操作，不写库、不向服务器提交。
4. 双交付。tools/release.mjs 独立复建网页、经典入口与 direct-homework.js。tools/pack.py 将延迟加载脚本放在 web 下，保留 ZIP 根 index.html 和首链接 web/direct.html。tools/direct.js 授权后校验清单，点击作业自测才核验并加载自测脚本及 assessment.worker。tests/browser/offline.mjs 在三份实际解压目录中检查首链接、延迟加载及《河》WAV 成绩。release/online 与 release/offline 均只在本机生成。

## 11 · 3.1.0-beta.2 声部采样与单男高预设

1. src/adapters/audio/samples.ts 在校验文件后按采样率把循环起止秒换算为半开帧区间。八种持续乐器各片在解码时求一次 RMS，以 −15 dBFS 为目标，且按 tools/content.mjs 从整片求出的峰值把上限设为 0.99。固定乘数作用于整片，层权重统一补偿 7 dB。原 102 片等权平均能量为 −7.77 dBFS，现用 −8 dBFS。piano、grand 沿用原峰值归一与交叉淡化。
2. src/adapters/audio/graph.ts 将层权重接入音符包络、音轨增益、声像和软限幅。realtime.ts、take.ts 与 wav.ts 共用解码和图，不在导出或歌曲切换时再做电平调整。无新增运行时模块、依赖边或内容文件。
3. src/engine/sound/mix.ts 在展开曲库快照时按谱表数辨认单男高。仅将未覆盖的原小号预设映射为单簧管，保留双 T 键和 T1/T2。planMix 最后应用会话覆盖，deriveConcert 读取独立声部配置。tools/timeline.mjs 对五首变更逐项断言，再仅为历史对照还原冻结音色。原始 PCM、JSON、力度实现与档案未改动。
4. tests/loudness.test.mjs 从冻结源独立取样，调用生产解码器，检查解码峰值、循环电平、钢琴逐点一致、动态、配器和实时与导出用层。tests/browser/render.mjs 在确定性 Web Audio 时钟上执行实时调度器和 WAV 编码，量取完整循环。tests/browser/practice.mjs 另验重载与还原混音。tools/gate.mjs 登记 V31-B2，并保存 voice-rms.json、voice-render.json。

## 12 · 3.1.0-beta.3 连续横谱

| 新增路径 | 导出 | 边界与回归 |
|---|---|---|
| src/adapters/layout/panorama.ts | sliceSystem | 只引用 ports/layout 类型。读取随包 Verovio 的单系统 SVG，验证小节顺序并按完整分组分离原生路径 |
| src/ui/panorama.ts | panorama | 仅依赖 ports/layout 类型和 ui/geometry。管理共享定义、按谱坐标挂载小节和相交连线，绘制同步谱头 |
| tests/browser/panorama.mjs | V31-B3 | Edge 读谱、制谱、长连线、双指、热开与几何实拍，输出 panorama.json |

1. F3。ports/layout.Job.layout.strip 可选。缺省继续 encoded。engine/notation/mei.engrave 第五参控制连续模式，states 逐行记录有效谱号，spans 按原生控制元素 ID 给出结束节。layout.worker → adapters/layout/panorama，breaks none 必须返回一个系统。Page.svg 保存系统骨架，Page.panorama.bars 依书写顺序给出 x、end、svg、key、clefs，spans 含首尾节及完整 XML。横坐标为外层 viewBox 单位。图元本身保留全局坐标。连续模式的全休止小节在首行加一层等时值 space 供水平排版，不写入源谱或演奏路线。较长中文声部名预留左边距。内外比例固定为 0.042，统一套用视图缩放。
2. F1 / F4。bootstrap/web 仅给内置谱 layoutPort 传入已校验谱摘要。client 的两项缓存仅保留内置总谱的纯数据。个人工程、编辑、自测不复用。换代按 epoch 丢弃旧请求，销毁线程并移除节点。ui/reader 与 ui/vocalScore → ui/panorama，以二分查找可见范围，预留左右各三节。ui/geometry.measure 可限定新挂分组，继续使用原屏幕逆矩阵、真实音头与同一音频时钟。练唱的四节步长仅作快捷定位。ui/gestures 依滚动位置修正捏合中心。固定谱头以谱号为换调参考点，独立于升降号数量。自测按来源和演奏遍次重新染色。
3. F5。ui/studio → ui/panorama，分页仍用 fragment，横谱对整谱排版并按书写下标命中，窗口变动由 ui/selection 重建可编辑索引，悬浮栏排除命中。编辑命令、事务及撤销机制不变。F2、F6 无数据格式或迁移变化，打印始终单独分页。
4. F7。tests/layout.test.mjs 新增 16 曲 MEI 对照。tests/browser/selection.mjs 双视图各测 21 类。tests/browser/homework.mjs 增加上方连续谱与谱头几何。tools/gate.mjs 累加 V31-B3，npm run audit:panorama 可在 build 后单独运行。报告、审阅图册、隔离历史、bundle 和导入器均在 reports 下，不进源码。

## 13 · 3.1.0-beta.4 门限、进拍和预备拍

| 路径 | 导出 | 责任 |
|---|---|---|
| src/ui/vocalWave.ts | vocalWave | 只引入 ports/vocal 的 Take 类型。5 ms RMS 包络、缩放、键盘和指针定位，绘制门槛和录音时轴 |
| tests/entry.test.mjs | V31-B4 | 底噪、渐弱、释放窗、锚点和四种拍号 |
| tests/browser/entry.mjs | V31-B4 | Edge 波形、打点、叠听、重算与回环开麦，记录 entry.json 和实拍 |

1. F4 自测沿用第 10 节的动态入口。ui/homework → ui/vocalWave，app/homework → engine/assessment/pitch。adapters/audio/take 通过 capture 的 PCM 回调驱动独立 pitchStream，在起唱时重置。电平和校准读取同一 RMS，静默采集 150 帧，以 P95 排除偶发峰值，加 6 dB 后限制为 −56 至 −24 dBFS。界面初始 −48 dBFS，配置缺省仍走 0.002 旧判据。显式门限控制 MPM 开关，关闭阈值低 4 dB，连续 100 ms 后生效。
2. 本机文件解码保留电平，已有公共解码接口缺省仍归一化。评分 Worker 收到副本，原 PCM 留在内存。entrySec 为 auto 时查找连续五个越线有音高帧，为数字时从该秒重新开窗。first-note 扣除谱面前置休止，bar-start 以选段开头为零。显式进拍默认锁定，fineTune 可叠加原有小范围校准，latencyMs 回报合成偏移。原录音、红线叠听和已评分回放分别使用各自起点。
3. reference 读取首访小节的拍号与首拍速度和因子，按倍速折算拍间隔、目标与演奏位置。take 在共用 AudioContext 上排定 graph.tick、伴奏和录音裁切，界面以相同 origin 显示拍数。3 秒倒数仍可选。构建后运行 npm run audit:entry，完整 gate 累加 V31-B4。

## 14 · 3.1.0-beta.5 麦克风抗低频干扰

| 路径 | 入口 | 责任 |
|---|---|---|
| tests/fixtures/interference.mjs | interfere | 基于 vocal.mjs 生成可复现的电流声、扫频、次谐波和气流脉冲 |
| tests/stability.test.mjs | V31-B5 | 检测、评分、时序、分块一致性与画布笔画 |
| tests/browser/stability.mjs | V31-B5 | Edge 真实页面载入受扰 WAV，六主题双宽实拍与绘制检查 |

1. F4 保持 bootstrap/practice 动态引入 bootstrap/homework。engine/assessment/pitch 不依赖设备或谱面，导出不变。每次录制独立持有两级二阶节、门限、上一帧和队列。截止频率按最低 MIDI 对应频率的 0.92 倍限制在 55–140 Hz，搜索下限取 55 Hz 与最低 MIDI 下方四半音的较大值。先滤后开窗，重叠采样只过一次滤波器。单帧在副本上预热，流式 finish 排空并重置，离线 analyze 复用流式实现。10 ms 滤后 RMS 补偿约 1 ms 相位延迟，供 take、校准与门限使用。回放 PCM、波形和文件格式不变。
2. 分析支路短差分抑制残留低频。NSDF 局部峰插值后按音域和上一有声相邻帧打分。用奇次谐波识别强二次泛音，显式压低突降至两倍或三倍周期的竞争峰，取超过 0.7 且达到最高分 86% 的首峰。显式噪声门下，低于 78 Hz 需二次泛音佐证。换音时复核无声前后孤立的弱峰与越界峰。五帧中值和低音回跳检查共用三跳前瞻，保留原始时间和静音边界。alignment 与 report 只接收处理后帧。alignment 的同音再起音检测以谷底两侧较弱的电平为基准，谷底比例从 0.44 调至 0.52，覆盖滤后谷底跨越两个采样步的情况。时差搜索、DTW 和评分门槛不变。
3. ui/guide 继续只引用 ports/vocal 类型及 app/homework。实时和复盘统一忽略低于谱面下界四半音的点，超过七半音的快速跳进断笔。F7 的 tools/gate.mjs 增加 V31-B5，报告为 stability-unit.json 和 stability.json。依赖方向、声明、版本治理及懒加载边界不变。

## 15 · 3.1.0-beta.6 作业自测鼓励语

| 路径 | 入口 | 责任 |
|---|---|---|
| src/engine/assessment/encouragement.ts | closing, encourage, quiet | 纯函数，负责成绩结语、逐帧状态转移和清除演唱证据 |
| tests/encouragement.test.mjs | V31-B6 | 里程碑、冷却与轮换、四档及弹性结语、PNG 绘制 |
| tests/browser/encouragement.mjs | V31-B6 | Edge 录音、开关持久化、下载、六主题双宽截图与几何检查 |

1. F4 入口仍为 bootstrap/practice 动态加载 bootstrap/homework。ui/homework 和 ui/receipt → app/homework → engine/assessment/encouragement → engine/timeline/tempo 的 floorIndex。后者所需 PitchFrame、Target 和 Report 分别由同层 pitch、reference 和 report 以类型提供。无新增启动路径、端口、Worker 消息或评分字段。样式仍由 ui/vocalStyle 随自测加载。
2. 仅录音时增量读取已过噪声门的帧，扣除手动延迟。encourage 以谱时秒数判断目标音，以界面传入的单调毫秒数冷却，返回新状态和可空的类别、短句。停录、关闭开关都清空累计与定时器，保留冷却时间和轮换位置。开关单独存为 localStorage 的 vocalEncourage，值为 true 或 false，缺省开启，存储受限时仅本次面板生效。无需迁移曲档。
3. 报告和下载分别读取当前开关并调用 closing。关闭时返回 null，不生成结语。F7 由 tools/gate.mjs 追加 V31-B6 和 encouragement-unit.json、encouragement.json。F1–F3、F5–F6 不读写该偏好，谱面、伴奏、对齐及评分保持原契约。详见验收矩阵 §17.8。

## 16 · γ-01 《世界赠予我的》Bruin 编配

1. 原谱为 assets/bruin/score.pdf，保留封面、署名和使用范围。与之对应的 assets/bruin/transcription.musicxml 供本地制谱。tools/bruin-proof.py 通过 pdfplumber 核对各小节各谱表的音名与八度分布、中文歌词顺序及临时记号总数。它只适用于这份 PDF。
2. tools/bruin.py 使用 Python 标准库将 MusicXML 转为 assets/bruin/score.json。核对每条声部的时值、延音线和连音组。女高音分唱在第 18–24、40–43 小节，齐唱处通过 sharedSolo 共同发声。钢琴依声部区分双手。第 54 小节左手在排版谱统一使用低音谱号，原谱保留拍中换谱号。第 47–48 和 59–60 小节的渐慢按每分钟 60、56、50 拍连续过渡，第 49 小节恢复原速。听曲用 assets/profiles/bruin.concert.json。
3. tools/content.mjs 读取快照、听曲档案和原页，按编译结果计算时长。原件页为 assets/bruin/page-1.png、assets/bruin/page-2.png、assets/bruin/page-3.png、assets/bruin/page-4.png、assets/bruin/page-5.png、assets/bruin/page-6.png、assets/bruin/page-7.png、assets/bruin/page-8.png、assets/bruin/page-9.png。第 2–9 页从小节 1、12、21、27、35、42、49、58 开始。原谱对照用 page 标识整页映射。
4. 目录先列 bruin，再列 world。后者只改构建副本标题，保留原曲目 ID、版本、原谱、谱表及练习记录键。tests/bruin.test.mjs 覆盖排版、播放、分唱、速度和自测。tests/browser/bruin.mjs 检查两个视口下的搜索、载入、原谱、播放、听曲、自测和会话隔离。日常报告的 catalogSongs 统计在用曲库，songs 和 events 保持原 16 曲时序比对口径。

## 17　视唱练耳与自由钢琴

docs/一号工程书《视唱练耳》.md 是 γ-02 至 γ-07 的立项稿，包含 12 步验收、17 首曲目的真实选段及验收记录。当前由 docs/GAMMA.md 记录评审状态。已实现的模块仍按 §7 查找。钢琴采样见 adapters/audio/samples，谱面定位见 ui/reader 和 engine/reading，目标音提取见 engine/timeline/melody。第 01、02 步已通过。

1. 首页 #openPiano 打开 #piano，也可直接访问该片段。bootstrap/web 沿用交互式 AudioContext，按需装配 ui/piano、adapters/audio/piano 和采样索引。切换时中止请求、撤销事件并释放声音。首页不预取钢琴采样，练习室不读乐谱或请求麦克风。
2. adapters/audio/samples 的 sampleBank 根据音色、MIDI 音高和力度选择采样并核验内容。钢琴使用原有 piano 的 23 份采样，按 A4 为 440 Hz 计算 88 键播放速率。原曲引擎仍经 bundled 传入 Hit。按下时取预解码的缓冲，抬起时衰减，紧急停音同时关闭仍在衰减的音源。
3. app/piano 以白键序号管理音区，默认中央 C。字母键覆盖当前音区内一个完整八度。指针、电脑键盘和辅助激活各有独立标识，同音最后一个输入抬起才松键。ui/piano 用独立缩略图换区，失焦、页面隐藏或返回时释放按键。只将音量和音区中心保存到 sea3.piano.01，原曲会话保持隔离。
4. ui/piano 将黑白键中心换算为可见音区内的比例。ui/pianoLights 只消费触键事件，ui/pianoWaves 按音高、根音与各音位置决定波峰中心、宽度和速度。大、小三和弦分别偏向右侧金色浪峰和左侧紫色浪峰，增减三和弦与七音改变波形。80 毫秒内近乎同时落下的手指按一组处理。快速换音让同一片水面平滑追随新位置，减弱远浪和粒子。每个音高共用一条流光曲线，按高度取各次触键亮度的最大值。普通松键时余光从下往上渐退，顶端延后约 210 毫秒开始，约 740 毫秒内收完。急速换键时旧音提前淡出。停音或换区立即清除，页面隐藏时暂停，退出时销毁。精简、跟随系统减少动态或无 Canvas 2D 时保留静态背景和按键高亮。
5. app/pianoNotation 为每个调式生成 88 键的显示信息。12 个大调与 12 个自然小调共用关系大小调的调号，大调主音为 Do 和 1，小调主音为 La 和 6。简谱以第四组的关系大调主音为中音 1，纵向圆点表示八度。调外音仍可弹，按调号倾向选择升降并避免重升重降。ui/pianoTools 保存调式、标记和专业模式到 sea3.piano.02。ui/piano 只替换标记和当前读数，不重建琴键或改动音源。专业模式隐藏唱名、键位提示、调内标记与频率。
6. ui/pianoTools 将轻点锁定、长按和空格合成踏板状态。app/piano 分开管理手指持有和松键后延续的音。重弹先释放该音原来的尾声。放踏板只阻尼已经抬手的音，仍按住的音不受影响。停音、换区、失焦和离开统一清空。踏板与持键状态不保存。沿用本地钢琴采样，延音随录制的琴声自然衰减。
7. tests/piano.test.mjs 检查 88 键、映射、调式拼写、持键、踏板、音程波形和重弹余光。tests/browser/piano.mjs 验证采样内容和速率、按键调度、输出静音、三指和弦及第四指停音、快速换区、键盘、加载取消与清理。检查黑白键上方的亮点、波峰、清场及动效档位。γ-piano-01 与 γ-piano-02 共用 piano/result.json 和截图。waveDelta 记录停音前后的波峰像素差，ribbon 记录重弹前、重弹一帧后和停音后同一处上方光迹的像素透明度总和，notation 记录按住 D♭4 切换显示的读数和抬手后的延音峰值，touchPedal 记录触摸踏板回归结果。实际扬声器、蓝牙和手感另由试弹验收。


## 18　曲库接入与选段

1. 自由钢琴的「曲库选段」与内置原曲的「选段练习」共享 #excerpts，直接打开该地址时以钢琴为返回页。bootstrap/web 暂停现有播放器并保留页面、乐谱和 Session。bootstrap/excerpts 按需建立临时仓库，同一原曲复用传入的 Piece。切换、关闭、返回、隐藏时停止试听。个人谱与作业自测入口独立。
2. ui/excerpts 使用 Catalog，不另建曲目表。app/excerpts 以曲目 ID 和 assetVersion 校验选段，区分声轨、谱表和谱表内的分部。端点包含 barId、occurrence 和秒数。起止小节都包含在内，按演奏顺序选择，试听右端不包含下一次起音。原曲有已启用循环时保留精细秒数，无循环时从当前位置所在小节起选。推荐句从首个实音所在小节开始，遇整节休止或跳转提前收束，最多四节。
3. engine/timeline/melody 从已有 PlayPlan 提取单旋律，跳过倚音，同一和弦默认取高音，合并同一延音。自测传入各遍次时间差，选段沿用原时钟。app/excerpts 只复制预览所需的 Map、示范音、终点与混音，选中声部使用钢琴，保留其起拍休止。可叠加原谱钢琴及其他人声轨。ui/excerptEditor 按真实发声时值绘制音高轮廓，由 realtime.read 驱动进度。
4. sea3.excerpts.03 只保存练习配置和显示名，按完整配置去重。自由钢琴中的上次选择另存于 sea3.excerpts.03.曲目ID.版本。版本或小节校验失败时保留旧条目并要求重选。原曲临时调整只在明确保存后记入选段，不写入原谱和原曲会话。
5. tests/excerpts.test.mjs 用工程书 17 组实音和音频调度检查声部、起拍、反复和边界。tests/browser/excerpts.mjs 在 Edge 核对两版、复开、真实音频输出、无伴奏、原曲状态与触控视口。γ-excerpts-03 的报告位于 excerpts/result.json，原曲专项另见 tests/browser/practice.mjs。


## 19　同屏工作台 04-A

1. 从 #excerpts 的 #xEnter 进入，也可直接打开 #workbench。ui/excerpts 验证版本与区间后把 Lesson 交给 bootstrap/excerpts。直接打开时优先恢复 sea3.workbench.04.last，首次使用内置的 Bruin S2 第 17–20 小节示例。只有明确点「保存选段」才写入「我的选段」。切换时用选段面板，取消后返回原来的练习。
2. 从自由钢琴进入复用现有琴键和音源。从内置原曲进入保留原曲 DOM，暂停播放并暂时禁用其交互，按需挂载一台临时钢琴。退出恢复原曲。两条路径均由 bootstrap/web 处理返回与切页，退出时撤销事件，释放排版 Worker 和本次示范。ui/excerptPlayer 为选段与工作台共用的播放控制。
3. app/workbench.lessonScore 按演奏顺序截取首尾所在小节，保留完整小节方便读谱，精细秒数仍由 app/excerpts 控制试听。按 staffId 和 voice 取旋律，保留原始 headId，按 playIndex 区分重复小节的音符和连线。临时排版谱不参与音频编译。ports/layout.Job.layout.numbers 经 layout.worker 传入 engine/notation/mei，沿用原小节号。ui/workbenchScore 复用 ui/panorama 和 ui/geometry 的横谱、固定谱号与 SVG 清理，监听视口变化，支持缩放、翻页、横向拖动和触摸滚动。
4. ui/workbench 以指针和方向键控制分隔线，双击、双触或按 Enter 恢复默认比例。sea3.workbench.04.split 独立保存比例。app/workbench.splitBounds 为上下两区留出最小空间，短屏将设置收入菜单。app/piano.lessonCenter 优先覆盖音域，再尽量把起音纳入字母键映射。ui/pianoTools 按首小节调号临时选择对应的大调标记，已有同调号的调式会保留，手动可换，离开时恢复自由钢琴原来的调式与音区。
5. tests/workbench.test.mjs 对照所有可选分部的音头、反复遍次、小节号、连线、原谱不变、低音映射和分隔线约束。tests/browser/workbench.mjs 验证 17 首排版、实响、持键拖动、触控拖动后立即翻谱、换曲、原曲恢复及横竖屏。报告为 workbench/result.json。逐音高亮和自动跟谱在 04-B 验收。

## 20　示范与逐音跟谱 04-B

1. ports/audio.Player.read 由 adapters/audio/realtime 按输出时间戳求原曲秒数。首帧开始发声前可返回 waiting。04-C 起工作台交给 app/workbenchPlayback，选段页继续使用 ui/excerptPlayer.demonstration。进度条用选段比例，跟谱直接用原曲秒数，速度只换算一次。
2. app/workbenchFollow.followPlan 读取 app/excerpts.describe 与 preview 共用的旋律，按 visitId 查找原谱事件。区间左闭右开，精确裁剪到选段内。每次起音对应一个 attack，跨小节延音保留同一编号，依次换到后续音头并沿用歌词。休止仅返回位置。engine/timeline/tempo.positionAt 与 floorIndex 按秒定位小节、拍位和当前音头。
3. ui/workbenchScore 把遍次转成谱面局部小节，借助 ui/panorama 的窗口几何、noteId 和 headId 查找音头与歌词。app/layout.interpolate 与 stripCamera 按拍位移动视口，手动翻谱后短暂停跟。ui/piano.guide 单独更新键面与音区缩略图的 data-guide，无需再次发声。手弹保留独立输入、踏板和光效。专业模式隐藏提示。
4. tests/workbenchFollow.test.mjs 对照 17 首各分部的示范发声计划和谱面事件，覆盖变速、同音重奏、跨小节延音、精细区间和《河》反复。tests/browser/workbenchFollow.mjs 检查输出时钟、音头与光标位置、歌词、手弹、同键、换声部、专业模式、窄屏缩放、停音与退出。报告为 workbenchFollow/result.json。

## 21　播放控制与下一音预亮 04-C

1. ui/workbenchControls 使用 app/workbenchPlayback.rehearsal 管理当前选段。暂停读取最后的输出位置，继续按同一秒数重建发声。拖动进度条暂时停播，松开时恢复原播放状态。播放中改速度、节拍或伴奏，交给 realtime.prepare 衔接新旧输出。停止和换曲时释放播放器，忽略过期加载结果。
2. practicePlan 从 app/excerpts.preview 取得声部和轨道，独立控制节拍器、原谱钢琴与其他声部。循环使用原曲绝对秒数，左闭右开，首尾包含精细选段边界。小于 0.1 秒的选段禁用循环。ui/workbenchScore 保留按下时的音符标识，单击音头或歌词按遍次定位，点空白处按横坐标换算拍位，横向拖动只浏览谱面。
3. practicePlan.next 二分查找下一次发声，按输出速度提前最多 850 毫秒提示一键。循环末尾可指向下一轮起音。ui/piano 将 data-next、data-guide 与 aria-pressed 分开，紫色光束不触发音频、踏板和手弹波浪。预亮偏好写入 sea3.workbench.04.next，专业模式临时隐藏。其他播放设置只在当前工作台使用。
4. tests/workbenchPlayback.test.mjs 校验精细边界、反复、延音、同音、17 首和播放器切换。tests/browser/workbenchPlayback.mjs 核对钢琴和节拍器的起音时间戳、三轮循环、点谱、进度拖动、暂停与停音、专业模式和 7 种视口。报告为 workbenchPlayback/result.json。

## 22　等我弹 04-D1

1. ui/workbench 的 #wWait 由 ui/workbenchControls 绑定。app/workbenchPlayback.rehearsal 在进入时按输出位置暂停示范，交给 app/workbenchWait.waitLine。退出后保持当前位置和原有的速度、伴奏、节拍设置，需点播放才会继续示范。停止、切换曲目和退出会清理等待状态。
2. waitLine 使用 app/excerpts.describe 的 notes，沿用按遍次处理的选段和合并后的延音。当前音可无限等待，休止定位到下个音。新按键与目标 MIDI 相同才前进。最后一音弹对后结束，启用循环时回到第一音。等待模式的紫光直接预告下一次起音，专业模式隐藏提示。
3. app/piano.pianoInput 合并不同手指与按键对同一琴键的占用。ui/piano.onStrike 转发按下与松开，等我弹只处理新按下事件，松键、踏板、示范和重绘不会推进。alignKeys 在原字母音区无法覆盖目标时等到松手再重排，结束时恢复原音区。订阅随工作台销毁解除。
4. tests/workbenchWait.test.mjs 对照 17 首所有可用分部、反复遍次、跨小节延音、精细区间和同音重奏。tests/browser/workbenchWait.mjs 检查 21 次字母键演奏、触控、错八度、手动定位、暂停、专业模式、循环和退出。报告为 workbenchWait/result.json。

## 23　跟拍弹与逐音复盘 04-D2

1. ui/workbench 的 #wRhythm 由 ui/workbenchControls 绑定。app/workbenchPlayback.rehearsal 按当前选段小节的拍长准备两拍，复用原 Player。只在跟拍时默认开节拍、静音示范声部，用户可在播放设置开启轻声示范。停止和退出恢复原节拍开关。ports/audio.Player.read 的可选 leadIn 为预备剩余的实际秒数，来自 adapters/audio/realtime 的同一输出时钟。
2. app/workbenchRhythm.rhythmTake 复用选定分部的合并起音。一次新按键只匹配最近一个起音，边界为相邻起音中点且最多相差 280 毫秒。音高、八度和起音独立判断。合拍容差为最近相邻起音间隔的 30%，限在 35–90 毫秒。时值取手指按下至松开，容差取 70 毫秒和目标时值 25% 的较大值，受选段终点截断。踏板不延长按键时值。暂停中断的按键只计起音和音高。
3. 变速或定位后从新起点重新计分，继续时重新预备两拍。循环到 A 时保留上一轮完整报告，主动打开复盘才暂停。自然结束时打开 ui/workbenchReview，点行从该音重练，整段再练回到选段起点。报告只在内存保留，不修改原曲、曲档或选段。
4. tests/workbenchRhythm.test.mjs 覆盖全库分部和边界。tests/browser/workbenchRhythm.mjs 验证两拍预备、字母键、触控、错八度、拖拍、时值、逐音重练、循环与多种屏宽。报告见 workbenchRhythm/result.json。

## 24　逐步撤去示范 05

1. ui/workbench 的 #wMethod 打开 ui/workbenchMethods。ui/workbenchControls 在切换前暂停并读当前位置，向 app/workbenchPlayback.rehearsal.select 传入练法和是否从段首开始。共用已有乐句、声部、调号、速度与播放器。退出视唱恢复原节拍和伴奏设置，保留速度。切段、返回、失焦和全部停音清理播放器。
2. app/workbenchSinging.singingLine 管理跟唱、模唱、辅助、独立视唱。起始音与临时提示取同一选定旋律轨上仍在发声或下一次起音的音符，独立播放 0.72 秒，不触发手弹输入。起始音结束再进两拍预备。模唱按同一起点、终点及速度执行示范和回唱，示范结束后单独预备两拍。变速重开该对轮次。所有交接都由 Player.read 判断，循环按整组走。
3. ui/workbenchControls 按轮次分开管理亮键、预亮。默认独立视唱只向谱面传时间光标，不给琴键传目标，演唱时静音。听本音不改进度，听示范结束回到求助位置暂停。独立视唱主动求助或使用辅助会留标记。手弹检测默认关闭，只在实际演唱时匹配当前发声音，错音可提示后继续或停住等正确按键。保留专门练键盘的两种模式。
4. ui/workbenchMethods 用 sea3.workbench.05.recent 在本机保留最近 150 段的最近一次练习摘要。按歌曲、资源版本、声部、分部和精确选段秒数区分，含练法、速度、求助次数和辅助标记。初练仅指本机无同段记录。不开麦，不存录音，不写回曲档。
5. tests/workbenchMethods.test.mjs 验证 17 首曲目各分部起音、片段边界、换练法、复唱和旧回调失效。tests/browser/workbenchMethods.mjs 对照实际输出静音、提示隐藏、等长回唱、琴键输入和桌面与模拟触控。报告见 workbenchMethods/result.json。

## 25　麦克风检测与逐音复唱 06

1. 点 #wMic 才从 bootstrap/excerpts 动态加载 bootstrap/workbenchVoice。ui/workbenchControls 传入当前乐句、钢琴、谱面、播放器和退出信号。只有主动测音、录唱或重唱才请求麦克风权限。导入文件走本机分析，可以在拒绝授权后独立使用。
2. app/workbenchVoice.voicePlan 按实际播放顺序裁出声部、分部、歌词、延音及精确时间段。保留休止占用的时间，按当前速度换算秒数。重唱以选中音符的 playIndex 取对应那次小节，与原选段取交集。提前结束只分析已唱到的范围。
3. ui/workbenchVoice 调用 adapters/audio/capture 实时测音，或经 adapters/audio/take 录唱。先测约一秒底噪，再听两拍预备，按播放器时间开始录制。人声轨迹经 ui/workbenchScore 定位。手弹另交 app/workbenchRhythm 记录，琴声不会代替人声答题。
4. 本机分析使用与原自测共用的 Worker。ui/workbenchVoiceView 先显示建议，可按小节和歌词选择单音、比较钢琴与录音、校准整体偏移后重算。不确定时提示重试。外放风险依据耳机选项及台内发声判断，无法分离外部伴奏和多人声。换段或退出终止采集并丢弃录音，复盘也可手动清除。
5. tests/workbenchVoice.test.mjs 验证全曲库分部、速度、连线和重复小节，以及合成音的音高、进拍、延迟与干扰。tests/browser/workbenchVoice.mjs 在 Edge 中检查延迟加载、拒绝授权、文件导入、模拟录唱、手弹、回听、复唱、关闭及窄屏。报告见 workbenchVoice/result.json。

## 26　听音找键与音程 07

1. #wMethod → #wPicker → #wEar。ui/workbenchControls.beginEar 暂停乐曲，停止正在运行的测音，清空示范及预亮，动态导入 ui/workbenchEar。练耳独占试弹事件。退出后恢复原选段的调号、谱面和暂停位置。不会请求开麦。
2. 音程题由 app/workbenchEar.questions 生成。基础取中央 C 至高八度 C 的白键，专业取 G3–G5 全部琴键。按书写级数过滤不符合音程拼写的等音对。先后发声需选大小和方向，同时发声只判大小。找键区分精确八度与同名音。app/pianoNotation、ui/pianoTools 和 ui/piano 为练耳临时使用降号拼写，原曲和自由钢琴保留原设置。
3. app/workbenchEar.earClip 固定题音顺序、相对时间与时长。adapters/audio/piano.audition 按音频时钟播放现有采样，绕开手弹、踏板与光效。按键和音区只跟随使用者操作及公开的题型、音域。提交前不绘制答案或参考谱，重听不生成新题。提交后 ui/workbenchEarScore 使用本地 Bravura 字形，支持交替试听、交换顺序和同时发声。
4. earRound 首次提交生成一条记录，订正更新同一条。sea3.workbench.07.answers 仅保留本机最近 300 题，按难度和规则分组，包含规则版本、出题音高、首答、首次提示状态、订正、重听及提示次数。未提交不写入，和麦克风复盘、旧选段记录分开。
5. tests/workbenchEar.test.mjs 检查题库、音域、拼写、比较、计分和订正。tests/browser/workbenchEar.mjs 通过固定随机样本核验音源播放时刻、读屏内容、琴键、八度、双音与刷新恢复，覆盖桌面和模拟触控。报告见 workbenchEar/result.json。
6. 07-A 找音由 keyPool 计算可选目标、参考音及组合数。drawKey 按同音域和规则排除最近一半候选数量的题目，最多 12 题。其余候选在近期出现越多，权重越低。只辨音名时先按音名抽取，再选八度。随机参考音独立抽取，排除最近两次参考。允许参考和目标同音。旧记录按 pro 推断档位及参考方式。sea3.workbench.07.keyPool 另存音域和参考选择。换一题只在页面内避重，不计分。重开从已提交记录恢复避重。
7. 极端音区在提交后才移动到目标琴键，下一题重新使用公开音域的中心。tests/workbenchEar.test.mjs 用固定种子覆盖 5 万次抽题、兼容记录和 88 键谱面。tests/browser/workbenchEar.mjs 覆盖 A0、C8、跨音区订正、尺寸、参考方式和跳题。新增证据见 workbenchEar/full.png 和 workbenchEar/bass.png。

## 27　和弦、旋律与节奏 08

1. 同一个练耳台切换 #mChord、#mTune、#mTap。ui/workbenchEar 负责将按键、停音、退出转交 ui/workbenchMusic。后者在换题时取消上个载入任务、试听及计时。每轮只按题型和公开声部设定钢琴区域。ui/musicScore 和钢琴标记只在提交后产生。
2. app/workbenchMusic 负责题目和声音序列。九个根音分别生成大小三和弦和三类七和弦，性质题忽略转位，比较时保持根音。换题在候选中优先避开最近出现的音高与起音组合，最多排除最近 12 道。重听使用同一个题目对象。
3. ui/workbenchControls 进入练耳时取当前速度和选段。melodyPool 在 excerpts 指定的谱表、声部、分部和播放遍次上截取短句，以第一音起点为零。保留曲档版本、小节与音符标识。riverLesson 从《河》提取 B1 第 12 小节，跨曲目示例通过 bootstrap/excerpts 单独载入并释放。
4. 节奏由 adapters/audio/piano 以音频时钟安排高音拍点与低音题目。界面按输出时间显示预备与四个拍点，作答只发高音。触摸、空格和钢琴使用同一计时起点。app/musicTake 按顺序匹配缺失和多余起音。旋律节奏容差 125 毫秒，节奏题取最小分格的 35% 且最多 115 毫秒。
5. sea3.workbench.08.answers 在本机保留最近 300 题，独立于 07。未提交不写入，订正沿用原记录，首答、提示、重听与订正分开。旋律按来源、版本、谱表、分部、速度和长度分组，和弦按种类与判定，节奏按速度与难度。
6. tests/workbenchMusic.test.mjs 覆盖全部曲目及题型、试听、配对和计分。tests/browser/workbenchMusic.mjs 复验音源起点、读屏防泄题、触控、急停、订正和刷新，报告见 workbenchMusic/result.json。

## 28　守住自己的声部 09

1. #wMethod → #wGuard → #gPanel。ui/workbenchGuard 以当前选段的目标谱表和分部初始化，guardPartners 只列出这段实际发声的其他谱表。#gExample 经 bootstrap/excerpts 单独读取 Bruin，app/workbenchGuard.bruinLesson 选 S2 第 17–20 小节。ui/workbench 保留原选段引用并在退出示例时恢复，不覆盖原曲、项目或上次选段。
2. guardPreset 的本声部引导为 100%、28%、0%、0%。其余声部第一轮关闭，第二、三轮只开对照，第四轮开其余合唱轨。guardTracks 依据音轨身份选声部并按人数缩放合唱总量。guardClip 直接取原曲各轨，只用单线钢琴替换本人声部。engine/sound/window 按实际有声轨判断共用音的归属，静音引导后其他声部的同音仍在。
3. app/workbenchPlayback.rehearsal.protect 从选段头以两拍预备开始，沿用当前速度、定位、循环和节拍器。#gSteps 直接切轮，#gAdjust 打开调音。blendGuard 走同一音频时钟的混音交接。轮次音量与伴奏分开暂存，退出专项清除。停止回到本轮开头。目标乐谱、引导音和演唱检测始终取原选择。
4. 人声练习仍按需加载。勾选已戴耳机后发起录唱，bootstrap/workbenchVoice 以当轮声部组合调用 adapters/audio/take.localAudio，伴音、预备和录音对齐到同一音频时钟。未勾选则清唱。app/workbenchVoice.voicePlan 只取目标线，录音复盘、查看音符与重唱使用既有界面。无需开麦也能练习及听辨。
5. #gPair 或 #gDuet → ui/workbenchEar → ui/workbenchMusic。app/workbenchDuet.duetPool 只取两声部在同一时段发不同音高的片段。先后位置固定在两侧声道，切换评分线不调换声道。musicClip 对两线等比例变速，musicTake 仅判目标线。提交后出现参考谱、独听、合听和交替听。仍由 sea3.workbench.08.answers 保存，按目标与对照声部独立分组，退出返回原轮次。
6. tests/workbenchGuard.test.mjs 检查 17 首谱、共用音、时钟、轮次、分唱筛选和指定线判分。tests/browser/workbenchGuard.mjs 检查调音、临时示例、触屏、键盘、左右声道、订正、虚拟录唱与返回，见 workbenchGuard/result.json。

## 29　错音生成短练习 10

1. #wMic 按需加载人声面板。ui/workbenchVoice 在开始录制时记录速度、声部组合、耳机伴音、引导与提示。导入与重算走原来的严格评估。逐音复盘的 #dLaunch 由 app/workbenchDrill.drillIssue 和 drillSignal 决定，既检查整段质量，也检查目标音中段可信帧、稳定度与外放风险。音高超过 20 音分或至少三音时提前、延后才作为候选。未测稳的音只提示重录。
2. 点击「单练这里」后按 readingKey、谱表分部、反复遍次、原音符和音头保存。sea3.workbench.10.cards 仅存来源、条件和结果，不写原始录音。示例从 Bruin S2 第 18 小节原谱生成，无首答，不入库。#dLibrary 只显示本版本本段卡片。
3. drillContext 从演奏时间线取前一拍、错音及相邻音，按声部找同一时刻的不同音高。#dOwn、#dOther、#dListen 共用钢琴试听。#dKeys 用原键盘逐次响应独立按下，#dLead 和 #dPoint 回原谱定位，#dReturn 返回卡片。
4. drillRange 按秒与遍次裁切，voicePlan 保留原曲的节拍与休止。bootstrap/workbenchVoice.route 以首个节拍相对时间还原小节内的起点。#dShort 录清唱短句，#dTest 可恢复原速度与合唱设置或用当前设置，已勾选耳机才播放合唱伴音。导入复测 #dFile 走相同原句。addReading 重新核对目标后分列短句和原句，drillChanges 标示选段、速度、提示、输入与伴音差异。
5. tests/workbenchDrill.test.mjs 检查 17 首曲目、S2 同音与 S1 跳进、反复、置信度、版本与复测条件。tests/browser/workbenchDrill.mjs 检查触控、音频、按键、文件导入、刷新、虚拟麦克风和合唱组合恢复，见 workbenchDrill/result.json。

## 30　独立人声音色制作 V01

- docs/二号工程书《人声音色》.md 记录旋律、音源选择、盲听与分步验收。V01 没有向 src、音色索引、原始采样、曲谱、会话、发布包或一号训练页增加依赖。
- tools/voice_lab/google_voice.py 仅在制作者执行时访问 Google 官方接口。list 查询型号，capture 用指定 TTS 预置音色生成四段持续元音。密钥由隐藏输入或进程环境 GEMINI_API_KEY 获取，不写入输出。默认素材在 reports/voices01/Aoede-gemini-3.8-flash-tts.wav。再次生成会改变素材，需先保留原样并核对账户额度。
- tools/voice_lab/score.py 定义原创旋律、口型、力度和连续演唱曲线。tools/voice_lab/sources.py 独立合成本地谐波，或用 Google 波形的周期标记与窗函数叠加重唱，共用声场和响度测量。新干声须有四个可清晰分离的稳定元音段。
- Python 3.12、NumPy 2.3.5、SciPy 1.17.0。离线执行 `python -B tools/voice_lab/render.py`，可加 --source 与 --out。tools/voice_lab/render.py 检查频率、响度和峰值，输出 WAV、reports/voices01/quality.json，并把两版嵌入 tools/voice_lab/listen.html 的离线副本。制作工具可独立重跑，保持原站点完全离线。
- tests/browser/voiceLab.mjs 以导出的盲听 HTML 路径为参数，核对同步起播、A/B 不跳拍、分段、重新抽签、触控宽度、外部请求和报错，记录在 reports/voices01/views.json。此项使用制作端产物，独立于 npm run gamma，不要求其他开发者配置私钥。

## 31　专曲中文发音精修 V02

- tools/voice_lab/diction.py 仅面向固定的内置 honor 谱本。build 以 SHA-256 核对原谱、时间轴和七条 B 分轨，words 按六条声部线核对小节内的词、起止与连音。shape 与 vowel 在六个指定字内调共鸣和收尾，prepare 只对整组人声再统一增益。两版共用同一钢琴。拒绝不同版本、异常峰值、不同步和响度差超过 0.15 LU 的输出。
- 制作输入来自本机上轮录音，未入库。默认 reports/voices01/honor 内的 honor.json 与 cn 下七个 .npy，迁移后可给 --bank 指定同一组素材目录。原始快照按 CHOIR_BASELINE 或 γ 同级资源基线定位。Python 3.12、NumPy、SciPy、lameenc。使用 python -B tools/voice_lab/diction.py --out 输出目录，检查 reports/voices02/levels.json。旧目录中的模型、密钥与临时渲染脚本均无需加载。
- tools/voice_lab/diction.html 将元数据与 MP3 嵌入本地试听页，Web Audio 同步切换 B/C。page 控制隐词、歌词定位及短句，start 调度单次 B 后 C、整段或循环，gain 控制钢琴和四声部。无曲库写入、个人打谱入口、麦克风或后台请求。未进入 src、站点播放链或发布包。
- tests/diction_check.py 验证异谱拒绝、六线对词、一字多音、限定修改窗口与峰值。tests/browser/diction.mjs 以导出的 HTML 为参数，保留三种宽度的离线检查结果至 reports/voices02/review.json。二者依赖独立听审材料，另跑原有 γ 回归。声库选角计划见二号工程书 V03，不能按音色数量推算歌手数量。

## 32　多人声部融合 V03-B

- tools/voice_lab/ensemble.html 是静态模板。play 使用同一个时钟启动 16 轨，route 在谱面同一时间切换编制或单听，sequence 控制 A–D、C–D 及循环，paint 显示录音响度和逐字定位。

- tools/voice_lab/ensemble.py 的 source 复核 honor 快照和时序摘要、六线同词和两对男声同音。SEATS 固定 24 位团员和 8 种唱法，members 依次取前一人、前三人或全组。part 与 phones 生成每次演唱的音高、连音与辅音时序。四个版本的含义独立于 V02。
- 制作端在原 Python 库之外使用 onnxruntime、onnx 和 PyYAML。reports/voices01/honor/cn 下保留 qixuan 2.7.0、alemon 3.5 和 pc，reports/voices03 下为 voice_asa 0.1 和 voice_ria 0.4-tpse。浅律的变长序列维度只在内存调整。运行 `python -B tools/voice_lab/ensemble_record.py qixuan alemon asa ria`，只补齐 reports/voices03b/takes 的空缺。模型采样有随机性，复现本轮混音使用原始 48 轨。变更谱面、参数或模型前另存旧场次。
- `python -B tools/voice_lab/ensemble_mix.py --out 输出目录` 共用 V02 三个字的处理。A、B、C 固定声部声像，D 按每人座位计算直达声、反射和尾音。统一总响度后导出四个 WAV、一条顺序连听和内嵌 16 个声部混音的 ensemble.html 副本。只改页面时可用 --only page。原始分轨、声库、试听页和报告均不进入站点发布包。
- `python -B tests/ensemble_check.py 输出目录` 核对谱词、编制、分轨摘要、单声道和合并音频。`node tests/browser/ensemble.mjs 试听页路径` 在三种宽度验证离线解码、换版不重启、单听、点字、顺序与循环。结果在 reports/voices03b/levels.json、review.json。页面不录音、联网取材或写入个人曲档。

## 33　气息与共鸣 V04

- V03-B 的 D 是本轮参照。沿用 §32 的本地模型与 Python 依赖。执行 `python -B tools/voice_lab/vocal_arc.py qixuan alemon asa ria` 补齐 reports/voices04/takes 下的 24 条 E 版独立演唱。direction 按座次交错「道」后的换气，收拢「人」「的」的起音。ensemble_record.sing 只在传入 direct 时才调用 sing_soft 调整高音与长音的张力、气息和共鸣，原接口默认行为不变。声库模型和干声都留在制作机上。
- `python -B tools/voice_lab/resonance.py --out 输出目录` 先按上一轮的配方重建 D 并核对整个 WAV 摘要。E 的 tone 在元音段调整频段比例与力度，沿用 D 的座位与房间。分别输出 E、D→E、独立试听页和 reports/voices04/levels.json。相同输入混音时使用保留的干声，重新推理会改变波形。
- tools/voice_lab/resonance.html 的 play 共用八条声部混音的时间轴，compare 处理整段或局部 D→E，choose 与 level 负责同拍切换、单听和回到合唱，plot 显示当前版本及声部波形。只改页面时用 --only page。
- `python -B tests/resonance_check.py 输出目录` 核验参照、48 条独立录音、换气组、长音、响度及五个元音的相对频段能量。`node tests/browser/resonance.mjs 试听页路径` 检查离线播放、循环、逐段切换与 3 种宽度。另跑 §32 的素材测试和 γ 回归。

## 34　V1.0 全曲库专属人声

| 文件 | 导出 | 职责 |
|---|---|---|
| src/adapters/audio/voices.ts | loadVoices, vocalHz | 核对曲谱摘要与声部顺序，逐轨校验、解码并裁去编码延迟。 |
| src/engine/sound/stretch.ts | stretch | 24 kHz 相似波形叠加变速，用绝对谱时避免累积漂移。 |
| tools/voice_lab/library_score.mjs | CLI | 从构建产物按实际演奏次序编译歌词和独立声部，保留原谱散列。 |

- 制作流程限本地。先构建原曲库，执行 `node tools/voice_lab/library_score.mjs`。Python 3.12 需要现有 V03-B 声库、OpenVPI 声码器、NumPy、SciPy、PyYAML、ONNX、ONNX Runtime、pypinyin、cmudict 与 lameenc。tools/voice_lab/library_words.py 处理分声、连音与汉语多音字，tools/voice_lab/library_languages.py 处理英语、德语和拉丁语。缺字处沿用前一元音，无可用元音时唱开口音。
- `python -B tools/voice_lab/library_record.py` 与追加 `--layer 1` 的第二次录音分别输出到 reports/voice-v1/takes，独唱只录一遍。tools/voice_lab/ensemble_record.py 的 model_data 共用浅律模型的内存修正。重新打谱或改音素时须先将该曲旧录音移至独立备份目录，避免断点续录误用。
- `python -B tools/voice_lab/library_mix.py 曲目ID` 合并干声、动态与元音频段，生成 voicepacks/曲目ID.v1。包首行含版本、原谱摘要、时长、分轨长度和摘要，其后为各轨独立音频。tools/content.mjs 逐项对谱后才写入 catalog.json 和 voices/。不分发音源模型。
- 只有 bootstrap/web 打开内置谱本时注入加载函数。ui/tools 的「我的声部」调用 app/transport.sing，ui/practice 注明音源，ui/files 标注导出。engine/sound/window 让独唱与共用声部按实际可听轨去重。adapters/audio/realtime 和 wav 共用 graph，钢琴、节拍器走原通路。个人打谱、编辑副本和一号工程不接收人声。
- `node --test tests/singing.test.mjs` 检查 17 个包、106 条分轨、变速、独听、循环与失败恢复。构建后 `node tests/browser/singing.mjs` 在 Edge 全库逐曲验证，输出 reports/voice-v1/browser。初次试听建议从 honor 156.6 秒、bruin 27 秒、english 37 秒开始。
- tests/singing_check.py 读取分轨混音与原谱时间，检查整轨峰值、每个音符区间的信号，以及应有声处连续 0.6 秒或更久的低电平。首次听审发现 hope、lead、polaris 的部分延音提前变弱。library_record.py 的 BREATHS 标出重唱段，stagger 让两组换气错开。已有旧录音可用 --renew 分两层更新这些段落，再按曲目 ID 重新混音。

## 35　V1.1 分句平衡与人声制作

| 文件 | 导出 | 职责 |
|---|---|---|
| tools/voice_lab/choir_take.py | CLI | 分语种安排字头、韵腹、尾音和换气。复用 library_record.take 的 director 入口与已授权本地声库。|
| tools/voice_lab/choir_direction.py | sheet, balance | 逐谱按展开的原速秒数标记主线与交接。S、A、T、B 是四组，L 是独唱或领唱。|
| tools/voice_lab/choir_mix.py | CLI | 分音区及同一元音计算六段频谱的共同目标。主唱与分声部独立处理，逐句自动化在分轨内完成。|
| tools/voice_lab/caidiao_lai.py | CLI | 《猜调》独立终混。读取 V1.1 原始分轨，在第 17、27、36、44、75、85、94、110 小节起的八组「来」逐音添加声母、韵母与短收音。通过 choir_mix 的 source、thicken 参数选择音轨并关闭摆动增厚。|
| tests/caidiao_lai_check.py | CLI | 检查 344 个字头与音高、328 处字间能量、其他位置与降机噪对照的一致性，以及六轨封包摘要。|
| tools/voice_lab/choir_album.mjs | CLI | 在临时 Edge 页面提供候选目录与音轨，通过练习台听曲模式导出 WAV 并记录对应的包、音频摘要。|
| tools/voice_lab/choir_book.py | CLI | 从核对摘要的 WAV 输出 17 首连听和五曲短例。|
| tools/voice_lab/choir_listen.html | 模板 | 离线选曲、重点选段、原位切换 1.0 与 1.1。保留同级 1.0 目录才可回听。|
| tests/browser/choirAudio.mjs | CLI | 浏览器按实际文件解码，核对 106 轨的摘要、峰值、全部发声事件与连续 0.4 秒低电平。|

1. 在 γ 根目录沿用 §34 的环境、原始曲谱与乐谱编译。启动制作前为 CHOIR_WORK 选择有足够空间的临时目录，所有工序使用同一目录。无此设置时默认为 reports/voice-v11/work。以 python -B 运行制作工具，录唱程序默认处理除 polaris 外的 16 个谱本。两组人分别演唱，独唱不叠录。已审定的 polaris 读取 reports/voice-v1/north/stems 的 D0 到 D5 无损干声并核对六个散列。D 原始分轨是重制该曲的本地依赖，日常使用和构建仅需版本库中的成品包。
2. 运行 choir_take.py，断点续录按谱本和音素检查。改演唱参数时需独立目录或明确指定 --pickups 重录 PICKUPS 列明的声部区间。运行 choir_mix.py，在 reports/voice-v11/packs 生成候选包，临时目录的 listen 中存放分轨。原有 library_mix.package 接受可选输出路径及渲染函数，未传时保持原行为。改过音频后需明确给混音程序传曲目 ID 重建，再运行 choir_album.mjs 以更新散列不匹配的导出。--watch 仅用于首次流水制作。
3. 复测 tests/choir_check.py 时保留 V1.0 的 reports/voice-v1/listen 作为声学比较基线。逐一检查谱本摘要、声部次序、音符发声与异常低电平、交接连续性、减幅上限和北极光 D 参考轨。声学指标不能代替逐字听辨。核验通过才把候选包同步到 voicepacks。V1.1 是演唱版号，封包格式仍为 version 1。构建后用 tests/singing.test.mjs、tests/browser/singing.mjs 核验正式路径和分轨控制。通过 choir_book.py 生成本地听审材料，运行 tests/browser/choirBook.mjs 核验。
4. 复用第 34 节的播放器和原谱摘要。混音表、曲目资料、文件面板显示 1.1，切换原乐器、独听、变速、跟唱和导出仍走原链路。主线不额外叠加增益，低声部让位较轻，齐进段回到原平衡。此设置不改写用户保存的声部音量。仅本地内置曲谱可用。
5. 《猜调》的修订包在通用混音后单独制作。保留原始 CHOIR_WORK/dry，使用同一环境运行 `python -B tools/voice_lab/caidiao_lai.py <独立工作目录>` 和 `python -B tests/caidiao_lai_check.py <独立工作目录>`，后者还使用 praat-parselmouth 检查每个「来」的短元音。使用独立工作目录的 caidiao.v1 更新 voicepacks，并运行 singing.test.mjs 和 tests/browser/choirAudio.mjs。通用混音为了复现基线会保留旧咬字，全库更新时请最后应用单曲修订。换声库或录音时使用新的工作目录。

## 36　γ V3.2.1 团内测试版

- 在 VERSION、package.json、package-lock.json 与 CHANGELOG.md 同步应用版本。曲库 src/ui/library.ts 和操作指南 src/ui/reading.ts 使用同一个构建版本。专属人声的 1.1 是独立的制作版号。
- src/ui/library.ts 保留曲库底部三系统下载，src/ui/files.ts 在「资料与备份」读取 downloads/index.json。线上资源以当前子目录为基准，压缩包文件名含版本，发布前应核对文件长度、SHA-256 和断点续传。
- tools/pack.py、tools/release.mjs 和 tools/preview.mjs 的 γ 启动器在团员入口设置 data-member-entry。src/bootstrap/web.ts 在加载曲库和处理路由前调用 src/ui/reading.ts 的 welcome。首次完整展示 assets/letter.html，点击文末按钮才在本机记录 sea3.gamma.welcome.1，之后可从曲库重读。重置站点数据后会再显示。回归用的开发构建直接打开曲库，tests/browser/offline.mjs 在实际发布包检查首次和再次访问。在线入口和静态下载都要求禁止搜索收录。免登录链接没有访问鉴权。
- src/adapters/audio/capture.ts 针对本地文件的空来源限制，用随包内置的静态处理器生成 data URL 供 AudioWorklet 加载。在线和本地服务仍用临时 Blob。无麦克风权限时支持导入文件。
- tools/release.mjs 为目录授权方式单独生成 direct-app.js、direct-homework.js 和 direct-voice.js。tools/direct.js 核验模块与工作线程后按需启动跟唱自测、视唱复唱。tools/pack.py 由同一产物生成三系统离线包，重建比对后解压复核。tests/browser/offline.mjs 检查本地启动、文件直开和下载。另验复唱、视唱练耳和专属人声。
- 本版的自动检查覆盖范围见 tests/browser 与 tools/gate.mjs。触控模拟、虚拟录音及批量时序检查无法替代团员真机、真人听审或逐小节人工校谱。
