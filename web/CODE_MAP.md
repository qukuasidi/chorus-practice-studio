# 全局代码地图 · v3.0.0

**铁律：任何代码结构或接口变更都必须同步更新 `docs/CODE_MAP.md`。** 新增、移除、移动、重命名、重构文件，修改导出、消息、数据格式或依赖方向，都须在同一变更集更新树、契约、依赖矩阵、受影响数据流和回归编号。地图未更新不得合并。治理见 [VERSIONING](VERSIONING.md)。

## 1 · 现在与将来

第 7 节为 B1 累计实装清单，优先于下列远期规划。M0 工作树仅有 `VERSION`、`CHANGELOG.md` 和 docs 下五份文档（含只读需求）。以下为目标结构，均按[路线图](MASTER_PLAN.md)引入。花括号表示同级文件，尖括号表示按 ID 或平台生成，禁止据此宣称已经实现。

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

## 7 · B1 实装清单与公共接口

此节列出当前全部源码、构建配置、测试、工具和文档。上文目录中未出现在此节的模块均待建。目录均相对于新项目。以下表格由 checkMap 按路径与导出名称逐行核对，声明变化还要核对类型签名。

| 落盘路径 | 导出（含类型） | 单一职责和直接依赖 |
|---|---|---|
| src/domain/concert.ts | ConcertProfile, parseConcertProfile | 运行时 schema v1 与谱表/段落关联，依赖 score、validate |
| src/domain/rational.ts | Rational, add, compare, fraction, multiply, serialize | BigInt 约分、精确运算与字符串对，无依赖 |
| src/domain/score.ts | Bar, Event, Head, Link, Navigation, Score, Staff, parseScore | 冻结版 choir.score.v1 输入，输出含原始字段的只读谱和稳定 ID，依赖 rational、validate |
| src/domain/source.ts | SourceAnchor, mapPages, resolvePage, staffPages | 默认页和声部候选，依赖 score、validate |
| src/domain/validate.ts | SchemaError, check, integer, list, oneOf, range, record, text | 校验与带 code、path 的同步异常，无依赖 |
| src/engine/timeline/route.ts | RouteError, Visit, expand, locate | 配对嵌套反复与房号，具名跳转、遍次索引、路径与上限，依赖 score、validate |
| src/engine/timeline/tempo.ts | BeatMap, Placed, Span, buildBeatMap, floorIndex, positionAt, timeAt | 精确拍位到时钟与停顿逆映射，依赖 rational、score、validate、route |
| src/engine/timeline/expression.ts | Point, expression | 声部力度、调号变音记忆、发夹和包络，依赖 rational、score、validate、tempo |
| src/engine/timeline/perform.ts | Cue, Sound, SourceRef, realize | 读谱事件到发声、延音来源链和歌词提示，依赖 rational、score、validate、mix、expression、tempo |
| src/engine/timeline/compile.ts | PlayPlan, compile, firstSound, frameAt | 组合行曲、时域、练习计划与反查，依赖 score、mix、perform、route、tempo |
| src/engine/sound/mix.ts | MixOptions, Track, expandTracks, midi, planMix | 记谱层路由、音高、钢琴左右手、独奏静音与增益，依赖 score、validate |
| src/engine/sound/phrase.ts | Phrase, planPhrases | 按层、遍次与句界输出收放音决策，依赖 validate 和 compile、perform 类型 |
| src/engine/sound/pedal.ts | Pedal, planPedal | 两手和声、根音切分、共鸣时限，依赖 validate 和 compile、perform 类型 |
| src/engine/sound/concert.ts | deriveConcert | 读取已校验档案，分配独立听曲事件、混音和踏板，依赖 concert 领域类型、validate、mix、phrase、pedal、compile、perform |
| src/foundation.ts | Bar, BeatMap, ConcertProfile, Cue, Event, Head, Link, MixOptions, Navigation, PlayPlan, Rational, RouteError, SchemaError, Score, Sound, SourceAnchor, Span, Staff, Track, Visit, add, buildBeatMap, compare, compile, deriveConcert, expand, firstSound, fraction, frameAt, locate, mapPages, midi, multiply, parseConcertProfile, parseScore, planMix, positionAt, resolvePage, serialize, staffPages, timeAt | ESM 公共入口，领域五个模块及 route、tempo、perform、compile、mix、concert 的显式重导出，禁止下层反向引用 |
| tools/doctor.mjs | doctor | 核 Node、npm、锁文件、应用版本和变更头 |
| tools/ingest.mjs | audit, baseline, verifyFile | fs/crypto 只读接入，调用 foundation，返回 summary、sourceMaps；不执行旧脚本 |
| tools/check-map.mjs | checkGraph, checkMap, inspect | TS AST 取静态、动态及类型依赖、声明与导出，查白名单和环，核地图、需求摘要与门禁编号 |
| tools/probe.mjs | probe | 依赖 ingest 的路径和 playwright-core，运行本机 Edge 三入口七项能力探针 |
| tools/reference.mjs | CLI | 独立进程读取哈希锁定的原容器和快照，生成测试参考，按 2.0 编译摘要逐曲复核 |
| tools/timeline.mjs | auditTimeline, comparePlan | 调用 reference、ingest 与 foundation，逐事件比较并复查 16 档听曲隔离 |
| src/adapters/assets/http.ts | bytes, catalog, digest, json, repository | 裸 IP 校验 SHA-256、同曲请求合并、取消与计算线程生命周期。直接引用 compute.worker、audio |
| src/adapters/audio/graph.ts | brightness, buildGraph | 实时与离线共享音色、钢琴高架滤波、厅堂和软限幅。直接引用 adapters/audio/samples、engine/sound/window |
| src/adapters/audio/realtime.ts | realtime | 滚动窗口与模式间交接，按输出时钟读位置。直接引用 adapters/audio/graph、adapters/audio/samples、engine/sound/window、engine/timeline/tempo、ports/audio |
| src/adapters/audio/samples.ts | Index, Layer, Pack, bundled, crossfade, mount | 按音区解码、并发去重、3/9/15 等功率交叉与显式扩展挂载。直接引用 http、window、audio |
| src/adapters/workers/compute.worker.ts |  | 快照校验、编译并传回只读谱与播放计划。直接引用 domain/concert、domain/rational、domain/score、engine/sound/concert、engine/timeline/compile、engine/timeline/tempo、ports/audio |
| src/app/transport.ts | Transport, initial, transport | 会话、定位、真实时钟订阅、专曲参数重编与混音。直接引用 engine/sound/concert、engine/sound/mix、engine/timeline/compile、engine/timeline/tempo、ports/audio |
| src/bootstrap/web.ts |  | 按需装配路由、个人库、制谱、交换与音频资源，处理切换与销毁。直接引用 adapters/assets/http、adapters/audio/realtime、adapters/audio/samples、adapters/audio/wav、adapters/exchange/archive、adapters/exchange/mxl、adapters/exchange/xml、adapters/layout/client、adapters/storage/projects、app/editor、app/transport、ports/audio、ports/projects、ui/files、ui/library、ui/mine、ui/practice、ui/reading、ui/shell、ui/studio |
| src/engine/sound/window.ts | Anchor, Band, Hit, Loop, position, sequence, slice | 投影可听音与节拍。半开窗仅在起点或循环边界恢复延音。直接引用 mix、compile、perform、tempo |
| src/ports/audio.ts | Catalog, Frame, Mix, Piece, Player, Ref, SamplePackProvider, Session, Settings, Song | 播放会话、含领域谱的 Piece 和原件资源引用。直接引用 domain/score、engine/sound/concert、engine/sound/mix、engine/sound/window、engine/timeline/compile |
| src/ui/library.ts | library | 搜索、筛选、最近、个人谱、资料与阅读入口。直接引用 ports/audio、ui/shell、ui/tide |
| src/ui/practice.ts | practice | 跟唱视图、分段模式、专曲徽章、歌词、声浪和输入。直接引用 app/transport、ports/audio、ports/layout、ui/reader、ui/shell、ui/tools |
| src/ui/shell.ts | $, clock, escape, icon, motion, notify, panel, read, save, settings, show | 主题快照切换、动效偏好、弹层与点击落点涟漪。直接引用 无 |
| src/ui/tide.ts | mountTide | 周期纹理双写、光带及沿曲线运动的粒子。直接引用 无 |
| src/ui/tools.ts | loops, mixer, parts, rhythm | 逐轨混音、专曲四参数、节奏和循环。直接引用 app/transport、ports/audio、ui/shell |
| tools/content.mjs | CLI | ingest、foundation、mix。校验源文件并派生目录、快照、档案、采样、原页、字体、引擎与署名 |
| src/adapters/layout/client.ts | layoutPort | 按需创建排版线程、异步加载及取消原件。直接引用 adapters/assets/http、adapters/workers/layout.worker、ports/layout |
| src/adapters/workers/layout.worker.ts |  | 独立 Verovio 实例，将 MEI 编成分页 SVG，按标识回应。直接引用 engine/notation/mei、ports/layout |
| src/app/layout.ts | Box, Target, index, interpolate, originalAt, pages, stripCamera, visit | 按版本与摘要查原页、选遍次、管理页缓存与过期回复。直接引用 domain/source、engine/reading/geometry、engine/timeline/compile、ports/layout |
| src/engine/notation/mei.ts | Glyph, engrave | 按声部或总谱序列化 MEI，保留谱号、连线、节拍、歌词与几何标识。直接引用 domain/rational、domain/score、engine/sound/mix |
| src/engine/reading/geometry.ts | Box, Target, distance, index, interpolate | 纯坐标索引、候选排序和拍位插值。直接引用 无 |
| src/ports/layout.ts | Glyph, Job, LayoutPort, Originals, Page, Reply | 排版请求、回包、原件和端口类型。直接引用 domain/score、domain/source、engine/notation/mei、ports/audio |
| src/ui/geometry.ts | measure, sheet | 提取 SVG 几何和标识，连接纯索引。直接引用 app/layout、ports/layout |
| src/ui/gestures.ts | gestures, pointers | 指针生命周期、取消与捏合。直接引用 无 |
| src/ui/original.ts | original | 声部来源、人工复核提示和原件翻页。直接引用 app/layout、app/transport、ports/audio、ports/layout、ui/shell |
| src/ui/reader.ts | reader | 双视图、排版代次、帧跟随与缩放定位。直接引用 app/layout、app/transport、ports/audio、ports/layout、ui/geometry、ui/gestures、ui/original、ui/shell |
| tools/preview.mjs | preview | 仅回环服务 dist/web，支持 HEAD、Range、关闭及可选打开浏览器 |
| src/adapters/storage/projects.ts | projects | IndexedDB v2，工程和会话原子保存、批次前像、原件与逆事务。直接引用 ports/projects |
| src/app/editor.ts | Book, Cell, Command, Cursor, Edge, Editor, Note, Pitch, Project, Store, blank, cell, clefAt, copy, create, editor, focus, fragment, keyAlter, nameOf, perform, pitch, shift, tones, unit | 个人谱、待修快照、串行存储回执、试听计划和增量谱片。直接引用 domain/concert、engine/editor/commands、engine/editor/history、engine/editor/model、engine/sound/concert、ports/audio、ports/projects |
| src/engine/editor/commands.ts | Command, change | 单次命令、按修改路径复制和引用重接。直接引用 domain/validate、engine/editor/model |
| src/engine/editor/history.ts | history, validate | 修订前置检查、整体验证、选区历史与临时屏蔽投影。直接引用 domain/rational、domain/score、domain/validate、engine/editor/commands、engine/editor/model、engine/timeline/compile |
| src/engine/editor/model.ts | Book, Cell, Cursor, Edge, Measure, Note, Part, Pitch, blank, cell, clefAt, copy, focus, keyAlter, measure, nameOf, names, pitch, pitchKey, rekey, shift, tones, unit | 可持久书写数据、四节 SATB、格、音高拼写和谱号坐标。直接引用 domain/score、domain/validate |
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
| src/ui/reading.ts | reading | 双篇章操作指南、信笺与目录跳转。直接引用 ui/shell |
| tools/proof.mjs | CLI | 校谱索引和声部待核原页，冻结基线只读 |
| tools/release.mjs | CLI | 包装离线经典脚本与资源，生成在线部署包和逐平台 ZIP |
| tools/pack.py | 发布归档、逐文件 SHA-256 与解压复核 |
| tools/local.py | Python 回环服务后备 |
| tools/direct.js | 离线目录授权、读取与独立线程资源映射 |
| tests/browser/offline.mjs | 解压、脱网、回环、下载、压力与目录授权实测 |
| tests/browser/beta.mjs | 双端拖放、键盘、鼠标交互、主题结构验收 |
| docs/PROOFREADING.md | 16 首校谱台账与校订挂接约定 |
| assets/review/pending.json、assets/review/pages.json、assets/review/frozen.json | CSV 原行、声部原页和冻结摘要 |
| tools/gate.mjs | CLI | 组合 doctor、check-map、ingest、probe、timeline 和子进程，产生逐次运行报告，异常非零退出 |

G01 依赖图含 57 个模块、216 条不同的直接引用边（含类型），严格按第 4 节及只出不入的 foundation 入口检查。tsconfig.core.json 单独检查领域、引擎、应用、端口和 foundation，禁 DOM 和 Node 环境类型。浏览器编译另加 DOM。Worker URL 与动态 import 参与检查，ports 跨层只允许类型。M1 临时将 check-deps 合在 check-map，check-version 合在 doctor，foundation 跑基础门禁及单测，timeline 追加全库演奏比对，practice 累加前端构建与 Edge 成品测试，layout 再加读谱、命中和连续跟随，edit 累加专业制谱及存储验收，exchange 与 all 增加交换、听曲、帮助及打印。声明摘要由 TypeScript 5.8.3 逐文件发射、统一 LF 后按路径排序求得。

~~~text
b083e6c1c6109c39dcc103dbf4e297a945ba16b30521ee509d776069a0ca3b3e
~~~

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
| assets/letter.html | 2.0 原信，仅替换代码地图目标与下载名 |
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
| style.css | 响应布局、48 px 触控、动效降级与谱纸 |
| tests/window.test.mjs | R02 全曲分窗、R03 锚、R04 异步、C03 与 HTTP 摘要 |
| tests/browser/server.mjs | serve，限本机来源的 IP 静态压缩服务，根与子路径 |
| tests/browser/performance.mjs | CLI，Edge CDP 限速、80 次冷/热、HAR |
| tests/browser/render.mjs | probe，独立 dist/probe 入口，OfflineAudioContext 波形、声像、脉冲 |
| tests/browser/practice.mjs | CLI，双端 Edge 脚本、按需请求与调度观测、实拍及报告 |
| tests/fixtures/score.mjs | 导出 q、pitch、note、bar、link、score、parts、nav，提供合成乐谱夹具 |
| tests/timeline.test.mjs | 35 个 R01 与 M03 分手、声像和增益边界测试 |
| tests/continuity.test.mjs | C02 乐句、呼吸、踏板及深拷贝隔离测试 |
| tests/fixtures/baseline.json | 三表 SHA-256、逐曲音头数、独立声部数与待核分布 |
| tests/domain.test.mjs | 精确拍位、谱表事件、ID、连线、反复与原页正反例 |
| tests/concert.test.mjs | 16 曲动态生成契约样本，正反例不充当调音成品 |
| tests/governance.test.mjs | 损坏资产、反向依赖、环、未登记导出注错 |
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
