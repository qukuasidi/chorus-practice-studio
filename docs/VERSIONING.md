# 版本治理、变更审计与恢复

**当前候选 3.0.0-rc.1 · 2026-12-12**　负责人已确认 B1，授权 RC.1 在独立历史副本封版，正式发行另行签认。需求以 [REQUIREMENTS_BASELINE.md](REQUIREMENTS_BASELINE.md) 为准，路线见[总规划](MASTER_PLAN.md)。

## 1 · 工具链实测与入口

Windows x64，PowerShell 5.1.26100.9818。M0 从 PowerShell 探测 PATH、常用安装位置和便携目录，未安装软件、修改 PATH 或执行依赖下载。以下路径中的 `%USERPROFILE%` 实测为 `C:\Users\hong`。

| 工具 | 路径 | 核验与选择 |
|---|---|---|
| Node.js | `%USERPROFILE%\.workbuddy\binaries\node\versions\22.22.2-6\node.exe` | 实跑 v22.22.2、win32 x64。M1 首选，和 npm 成套 |
| npm | 同目录 `npm.cmd` 或 `node_modules\npm\bin\npm-cli.js` | 两入口均实跑 10.9.7。锁 package-lock，统一 npm ci |
| Node.js 备用 | `%LOCALAPPDATA%\Programs\DeepSeek Harness\resources\runtime\primary-runtime\dependencies\node\bin\node.exe` | 实跑 v24.21.0。单独验证后才升级，不能假定自带 npm |
| Git | `F:\apps\workbuddy\resources\vendor\PortableGit\cmd\git.exe` | 实跑 2.55.0.windows.3，已验证 init、仓库根与状态。另有 `%USERPROFILE%\.workbuddy\binaries\PortableGit\versions\1.3.0\cmd\git.exe` 同版 |
| Python | `F:\apps\workbuddy\resources\vendor\python\python.exe` | 实跑 3.13.14。备用 `%LOCALAPPDATA%\Programs\DeepSeek Harness\resources\runtime\primary-runtime\dependencies\python\python.exe` 实跑 3.12.14。WindowsApps 的 python.exe 为 0 B 别名，不作为解释器 |
| Edge | `C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe` | 文件产品版本 159.0.4402.55。M0 未启动浏览器。2.0 报告所测 Edge 158 只作历史参照 |
| 归档工具 | `C:\Windows\System32\tar.exe` | 实跑 bsdtar 3.8.9。可读包清单，正式 ZIP 由锁定工具生成 |
| pnpm / Chrome / Chromium | PATH、常用位置及浏览器缓存 | 未确认独立可运行版本。Corepack 下的 pnpm 垫片与本地 store 不计已验证 CLI。浏览器首选实有 Edge |

Node、npm、Git 均未在当前 PATH 命中。M1 启动时使用如下**进程内**解析办法，在项目根核验。便携路径属于本机示例，构建器按显式覆盖、PATH、已知路径的顺序查找并打印实际位置和版本，不将个人路径硬编码到源码。应用分发用独立核验的运行时，禁止直接封装本机第三方应用目录。

~~~powershell
Set-Location -LiteralPath 'F:\down\mus\合唱练习台_完全重制版'
$bin = Join-Path $HOME '.workbuddy\binaries\node\versions\22.22.2-6'
$node = Join-Path $bin 'node.exe'
$npmCli = Join-Path $bin 'node_modules\npm\bin\npm-cli.js'
$git = 'F:\apps\workbuddy\resources\vendor\PortableGit\cmd\git.exe'
$env:Path = "$bin;$env:Path"
& $node --version
& $node $npmCli --version
& $git --version
~~~

### M1 已验证命令

M1 锁定 TypeScript 5.8.3 与 playwright-core 1.56.1，运行时零 npm 依赖。Node 22.22.2 直接执行可擦除的 .ts，tsc 单独做 strict 检查并将导入后缀改写为 .js。Vite 6.4.1 的 picocolors、picomatch、tinyglobby、fdir 缺少缓存包，网络受限，未加入正式锁。vite.config.ts 仅预留，待四项补齐后单独验收。无网复建需保留锁定的两个开发依赖缓存，已有 node_modules 时直接运行 gate 即可。

~~~powershell
# 以下接续上面的进程内工具设置。干净工作树首次安装时用第一条。
& $node $npmCli ci --offline --ignore-scripts --no-audit --no-fund
& $node tools/doctor.mjs
& $node $npmCli run typecheck
& $node $npmCli run build
& $node $npmCli test
& $node tools/ingest.mjs
& $node tools/probe.mjs
& $node tools/gate.mjs foundation
~~~

资源路径默认解析同级蓝图的资源基线，可设 CHOIR_BASELINE 指定另一份只读副本。浏览器优先 EDGE_PATH，否则用 msedge 通道。网络探针自动选本机 192.168.* 地址，必要时以 CHOIR_PROBE_IP 指定另一本机局域网地址。服务只返回固定探针页，只接受同机请求，退出即关闭。远期 release 和 verify-package 工具尚未实施。

M1 历史记录。项目原 .git 在本次沙箱内拒绝创建 index.lock，提权请求未能执行。为保全原有改动，在项目 reports 下从原提交 ec6852d 克隆独立历史副本，使用新项目工作树逐路径提交并制作完整历史 Git bundle。交付副本中的标签与原工作树目录内的标签须分别核实。禁止以覆盖 .git 或清空工作区的方式同步历史。

## 2 · 版本判定与一致性

- `VERSION` 是唯一应用版本源，UTF-8 单行，无 v。Git 标签、评审标题和归档使用 `v<版本>`。未来 package.json、锁文件根记录、关于页、manifest、ZIP、核验报告和下载索引必须一致。派生版本从 VERSION 注入。禁止手改 dist。
- 正式版遵循 SemVer。破坏已承诺的工程读写、迁移、公共导出或启动接口升 MAJOR；向后兼容新增能力升 MINOR；向后兼容缺陷修复升 PATCH。多类并存取最高。纯文档/测试可仅入 Unreleased。资产单独带 assetVersion 和哈希，校订改变发布行为时同时判断应用升版，永不覆盖原版次。
- `alpha.N` 逐里程碑验证核心链路，`beta.N` 功能冻结和全库联验，`rc.N` 仅修阻断问题并重跑全门禁，最后去掉预发布后缀。数字递增，不补前导零，不回写旧标签。`+build` 元数据可标构建，不替代新版本。大范围重构不自动等同破坏兼容，需列契约证据。
- 工程 schema、总档 version、IndexedDB schema、清单格式与应用号分别管理。旧读取器必须保持原有格式判断，未知版本只预览与保全。每次数据升级给旧→新样本、兼容窗口、降级或只读导出方案和恢复演练。
- M0 为初始值。后续开发期间 VERSION 保持最近验收值，变化记入 Unreleased，报告分别写 baseVersion 与 targetVersion。先对候选提交在隔离暂存目录注入目标号跑门禁；负责人签审后才同步正式文件与日志。再构建复验版本差异、摘要与发布入口，失败不打标签、不分发，修复后重新送审。

## 3 · 每次变更如何避免局部最优

1. 先读需求、路线、地图和矩阵。记录用户动作、问题证据、受影响对象、预期提升、可接受代价和撤回方法。按 F1–F7 逐项标「影响 / 无影响及理由」，列出跨谱面、声音、持久化、离线及手机的连带风险。
2. 涉及时间单位、稳定 ID、公共接口、迁移策略、发行形态、依赖方向或预算变动，先在 `docs/decisions/<编号>-<主题>.md` 写候选方案、同条件比较、取舍、兼容、签审人和日期。需求变动另立获批补充，保留原需求文件。
3. 先加失败夹具或量化对照，后改契约、实现与适配。每个提交围绕可独立验证的变更，禁止顺手重写基准、借性能优化删校验或用自动更新截图掩盖差异。
4. **任何代码结构或接口变更必须在同一变更集更新 [CODE_MAP.md](CODE_MAP.md)**，包括目录树、职责、导出、依赖与流向。check-map 对比基准提交的文件清单及 TS 导出签名、消息 schema 与文档差异，check-deps 解析静态/动态边及强连通分量；人工确认内容真实，空改文档无效。
5. 运行受影响组、所有已通过里程碑回归与双形态冒烟。保留失败记录、修复提交和复测 runId。阈值或真值变动先独立审定，再对旧值和新值双跑。缺证、跳过、设备缺失、未解决错音错拍或数据丢失均不得记绿。
6. 审查者对照输入、变化和输出，音乐差异归校谱复核人，体验与版本归负责人。一次局部提速若引入其他门禁回退，则维持上一已验版本。

### 变更记录模板

`CHANGELOG.md` 使用 Added / Changed / Deprecated / Removed / Fixed / Security，按需出现，最新在前。以用户可观察结果为主，避免堆提交标题。验收后移入 `## [版本] - YYYY-MM-DD`。审计记录按下表附在评审或 reports 内，不把私人存档和录音提交到仓库。

| 字段 | 必填内容 |
|---|---|
| 变更 | ID、动机、负责人、基准提交、目标版、SemVer 理由、关联决策 |
| 影响 | F1–F7 判定、受影响模块及地图差异、公开接口、schema、资源版次、两个发行入口 |
| 证据 | 用例 ID、前后数值、环境、重复次数、命令、报告相对路径及摘要、失败和未测项 |
| 处置 | 兼容和备份、撤回动作、剩余风险、复核人、批准时间和结论 |

## 4 · 独立 Git、快照与回滚

仓库顶层必须精确为 `F:\down\mus\合唱练习台_完全重制版`，主分支 main。所有 Git 操作用 `git -C <项目绝对路径>`，先核 `rev-parse --show-toplevel`。不操作外层仓库，不改全局配置，不自动设置远端或推送。沙箱与目录所有者不同，本轮仅对单次 Git 进程传 `-c safe.directory=F:/down/mus/合唱练习台_完全重制版`，禁止通配信任。

- 分支采用 `milestone/alpha.1`、`feat/<编号>-<简名>` 或 `fix/<编号>-<简名>`。提交如 `docs(plan): 建立 M0 评审基线`、`test(route): 固定河的第二遍`。逐路径暂存，核对差异、换行与需求原件哈希。排除 node_modules、生成报告、原始个人数据、临时缓存和发布大包，大资产另以不可变清单归档。
- 评审前文档提交仅为快照。验收后建立里程碑提交并打带说明的 `v3.0.0-alpha.0` 等标签，注记提交、验收单和摘要。后续保留每个里程碑的标签、清单、锁文件、运行环境、证据、安装物和上一可用包。已发布记录不可移动或覆盖。
- `tools/snapshot.mjs --version <版本>` 设计为枚举已跟踪文件和批准的外部资产引用，记录相对路径、字节数、SHA-256、Git 提交、版本、工具与输入哈希，按路径稳定排序，清单自身摘要单列。临时写完回读后原子发布到 `snapshots/<version>/`，排除自身。断 Git 时以同一白名单包含源码、文档和锁文件，附独立 ZIP 及清单。无 Git 不能伪造提交号。
- `tools/restore.mjs --version <版本> --into <新空目录>` 检查路径、解包、逐项验哈希和重建。只在新项目受控目录中演练，拒绝覆盖工作树。对照目录、工程、曲库与两种成品冒烟，记录耗时与结果。
- 源码回退用修复分支和 git revert 保留历史。线上先回切上一不可变目录和下载指针，离线保留已验旧包与更新说明。数据先备份，按批次前像撤回；若旧读器无法理解新库则隔离新库、恢复旧快照并保留新增内容另存，禁止直接降库或清空。复验后发新号。

## 5 · 逐里程碑签核表

- [ ] 本阶段目标、变更记录、F1–F7 影响与决策已审，需求原件哈希不变。
- [ ] 地图、依赖、接口与锁文件一致。M0 仅核规划覆盖，后续按实际落地范围核查。
- [ ] [验收矩阵](ACCEPTANCE_MATRIX.md) 对应组与前序回归有原始证据，人工真机和校谱签字齐全，未测项明确标注，阻断项为零。
- [ ] 候选快照、恢复演练与双交付报告齐备，M0 仅核仓库边界与文档快照，未到期项按路线图列出。
- [ ] 负责人书面批准并记录日期、候选提交与目标版本。才可升版、归档日志，复验版本和产物后打标签。
- [ ] 下一阶段获准启动。M1 已确认。M2 人工听审与真机签字须单列，不得用自动结果代签。

## 6 · M2 验证与本地历史交付

宿主机已同步 M1，正式 main 位于 8da5e8d，两个前置标签完整。M2 按负责人指令从该提交新建独立历史副本。程序与自动报告均在新项目工作树生成，正式 .git 留给宿主机导入。保持固定 Node 22.22.2、npm 10.9.7、TypeScript 5.8.3 和 playwright-core 1.56.1，未新增依赖。新增命令如下。

~~~powershell
& $node $npmCli run audit:timeline
& $node $npmCli run gate
& $node tools/gate.mjs all
~~~

除 CHOIR_BASELINE 外，独立恢复目录设置 CHOIR_PROOF 为 2.0 的 verification/music.json 绝对路径。日常在项目根使用默认相邻目录即可。reference 仅在测试进程读取哈希符合的旧容器与 16 份快照，编译摘要须与旧报告一致，生产构建禁止引入它们。

交付包 reports/choir-M2.bundle 包含完整历史，reports/import-m2.mjs 内置发布清单。运行前保持原仓库 main 和索引不变。在宿主机新项目根执行 & $node reports/import-m2.mjs。脚本核对包摘要、逐文件 SHA-256、HEAD、旧标签、工作树和目标树，仅登记清单所列文件，引用以单次事务快进 main 并创建附注标签。发现外部改动先退出，不覆盖文件。若工作树或前置版本发生变化，保留现状复核。回退沿用第 4 节。

## M3 运行与恢复

基准为宿主机 1f38fba，已带 Vite 6.4.6，沿用 M2 的隔离提交办法。语义化版本按规划升一个预发布序号，工程和总档格式不变。用户已授权通过自动门禁后在独立副本封版。正式 main 与旧标签保持原样，待宿主机校验导入。项目目录使用本机锁定 Node 后执行下列命令。

~~~powershell
npm.cmd ci --offline --no-audit --no-fund
npm.cmd run typecheck
npm.cmd run build
npm.cmd test
npm.cmd run gate
~~~

构建需要相邻只读基线，位置覆盖与 M2 相同。npm.cmd run dev 供本机开发，构建后可用 node node_modules/vite/bin/vite.js preview --host 127.0.0.1 预览 dist/web。npm.cmd run audit:practice 单跑已构建站点的练习、声音与截图回归。node tools/gate.mjs practice 与 all 还跑 P01、M1、M2。仅用本机静态服务，测裸 IP 时允许用 CHOIR_PROBE_IP 指定本机 IPv4。报告目录按版本与 UTC 时间隔离。

宿主机在项目根运行 node reports/import-m3.mjs。包与导入脚本放在 reports 下。脚本只接受既定父提交、main、三个旧标签、受控索引与逐文件 SHA-256。先核验 bundle 和目标对象，再同时更新主分支和新标签。失败保存原件与日志，检查差异后重试。已同步的相同版本可重跑。回退时在独立目录检出旧 tag 并重建，禁止覆盖用户曲档或移动已发布标签。

## M4 运行与恢复

2026-12-12，负责人确认正式基线 523646e，授权在独立历史副本进行 M4 封版。使用相同依赖锁。候选先设置环境变量 TARGET_VERSION=3.0.0-alpha.4 并执行 npm run gate，升版后去掉环境覆盖，依次执行 npm run typecheck、npm run build、npm test、npm run gate。后者累加到 layout。独立复测可执行 npm run audit:layout、node tests/browser/geometry.mjs 和 node tests/browser/follow.mjs reports 300。最后一项默认依次播放 12 组，每组 300 秒，时长后可传并发度和逗号分隔的组号。日常门禁逐组采样 7 秒。

本机预览使用 npm run preview 或双击根目录的双击打开本地预览.bat。两者均要求已有 dist/web，后者打开默认浏览器。只绑定 127.0.0.1，优先使用端口 41738，冲突时临时端口有独立的浏览器存储。Ctrl+C 或关闭窗口停止。直接打开 HTML 会显示启动提示。预览依赖本机 Node，正式自包含包留到 M7。

交付文件为 reports/choir-M4.bundle 和 reports/import-m4.mjs。宿主机在本项目目录执行 node reports/import-m4.mjs。导入器核验原四个标签、main 父提交、工作树与包内逐文件哈希和索引，再以一次引用事务更新 main 和 M4 标签。拒绝同期编辑和可疑状态，原标签保持不动。回退在独立目录检出 v3.0.0-alpha.3 重建。
## M5 运行与恢复

2026-12-12，负责人确认正式 main 为 ddb407e，批准个人制谱、混音、个人曲库与默认完整动效。沿用五个旧标签、依赖版本与内置基线。M5 是预发布功能递增，IndexedDB 使用独立的 blue-choir-v3 数据库第 1 版，不读写旧版个人数据。迁移和交换格式另由 M6 验证。个人谱绑定浏览器与源，复查时使用相同主机、端口和浏览器配置，切勿清除站点数据。

在项目根依次执行 npm run typecheck、npm run build、npm test、npm run gate。默认阶段 edit 包含早期阶段及存储、专业制谱实机验收。先完成构建再测，其他进程不要同时改写 dist/web。单独排查可在构建后运行 npm run audit:edit。逐组 5 分钟回归沿用 M4 的 follow 脚本。真实用户工程不得用作注错样本。

交付包 reports/choir-M5.bundle 和 reports/import-m5.mjs 仅由独立历史副本产生。宿主机在项目根执行 node reports/import-m5.mjs，先核验固定包摘要、所有受管文件和包内对象，检查 main 父提交、索引及五个旧标签，再一次性更新 main 和 M5 标签。若提示文件不符，保留现场，逐项检查差异后重试。重复执行同版只校验。回退用独立目录检出 v3.0.0-alpha.4 重建，保留个人库和恢复草稿。实拍入口为 reports/M5-review.html。

## M6 运行与恢复

2026-12-12，正式 main 的 59a9888 为唯一起点。保持依赖锁，增加听曲交接、信笺、双篇指南和交换格式。IndexedDB 从 v1 增量升级到 v2，保留 M5 目录、曲谱、会话与草稿。请先关闭其他标签页，在同一地址与浏览器配置中打开。本版本从文件导入，旧版站点数据仍保留在原处。切换版本之前导出单曲和 3.0 总档，单独保存导入原件。不要在同一源上用 M5 客户端打开已升级的数据库。

依次执行 npm run typecheck、npm run build、npm test、npm run gate。exchange 阶段累计所有前序检查。构建后可单独执行 npm run audit:exchange。测试使用隔离的 Edge 配置，需保留相邻资源基线和 2.0 的原信与核验资料。报告在 reports/3.0.0-alpha.6 的 UTC 时间子目录，入口为 reports/M6-review.html。人工听审与实打谱签认独立记录。

宿主机在本项目根运行 node reports/import-m6.mjs。将 reports/choir-M6.bundle 与导入器配对存放，导入器核验受管文件、包、目标树、main、索引和六个旧标签，通过后在一次引用事务中更新 main 和 v3.0.0-alpha.6。已同步可复验。哈希不符时保留本地修改，核对差异，切勿强制覆盖。源码回退在另一工作目录检出 v3.0.0-alpha.5，使用独立端口。数据撤回在资料与备份中逆序执行，后续编辑保留为个人谱。

## B1 构建、发行与恢复

正式起点 f3d8b0d，保留 alpha.0 至 alpha.6 的七枚旧标签。Windows 发布工作站沿用锁定的 Node 22、npm、TypeScript、Vite、Playwright 和 Edge。归档需 Python 3.10+ 标准库，可用 CHOIR_PYTHON 指定路径。Node 发行目录须有 node.exe 及 LICENSE。按顺序执行 npm run typecheck、npm run build、npm test、npm run gate。单独重建发行包用 npm run release。归档输出写入 release，验证副本仅在 reports 下，不要在验证副本保存个人资料。

服务器完整部署 release/online，保留 downloads。入口、目录与下载索引需重新验证，按哈希命名的资源允许长期缓存。先部署整个新目录，再切换服务根路径。离线核对 downloads/index.json 后将 ZIP 解压到新目录。Windows 打开 Start.bat，macOS 打开 Start.command，Linux 运行 ./Start.sh。POSIX 解压工具如未保留权限，可在终端用 sh 执行该启动脚本。服务只绑定 127.0.0.1，默认 41738，冲突会使用不同的临时端口。切换端口、浏览器和 file 来源之前先导出总档。授权入口只选对应包的 web 目录。

宿主机在项目根运行 node reports/import-b1.mjs，配套文件为 reports/choir-B1.bundle。校验包与逐文件 SHA-256、七个旧标签、main、索引、父提交及目标树后在一次引用事务中同步 main 和 v3.0.0-beta.1。同版允许重复验证。文件变化时保留本地现场。回退使用另一工作目录检出 alpha.6 并重建，保留数据库与备份。审阅入口为 reports/B1-review.html，未经确认不推进 RC。

## RC.1 候选与灾备

从 f84d4c6 创建独立候选提交，保留 alpha.0–alpha.6 及 beta.1。依次运行 npm run typecheck、npm run build、npm test、npm run release、npm run gate。使用相同锁文件，比较 release/online/SHA256.json 和 downloads/index.json。候选在 reports/latest-rc1.json 记录独立解压位置，勿将验收目录用作日常数据目录。双击启动器核验 dist/web/VERSION 与根版本一致，传入 --check 可自检后退出。

发行切换前备份总档并校验目标站点。先在新目录完整恢复，再以同一地址切换服务根。失败时切回保留的 B1 目录，个人数据用独立浏览器环境验证备份后再取回，禁止覆盖未备份修订。候选演练只清理临时浏览器上下文。O02 原生平台、B04 双签、T05 真人与最终发行签认单独归档。

宿主机执行 node reports/import-rc1.mjs。配套 reports/choir-RC1.bundle，校验 8 个旧标签、父提交、逐文件与包 SHA-256 以及目标树。一次引用事务写入 main 与 v3.0.0-rc.1。重复导入仅复验。修复另起候选，禁止移动已有标签或直接改为正式版。
