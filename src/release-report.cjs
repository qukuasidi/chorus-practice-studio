'use strict';
const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),verify=path.join(root,'verification');
const read=name=>JSON.parse(fs.readFileSync(path.join(verify,name),'utf8'));
const m=read('music.json'), perf=read('startup.json'),ui=read('界面回归.json'), io=read('文件交换回归.json'), store=read('compatibility.json');
const med=perf.medians;
const fmt=n=>Number(n).toLocaleString('zh-CN');
const table=(head,rows)=>'<div class="scroll"><table><thead><tr>'+head.map(t=>'<th>'+t+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(t=>'<td>'+t+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
const metrics=[
  ['曲库首绘（ms）','catalogPaintMs'],['点《茨冈》至显示首个谱页（ms）','songPaintMs'],['点播放至播放状态（ms）','playReadyMs'],['曲库首屏相关源文件（字节）','librarySourceBytes'],
  ['曲库 JS 已用堆（十进制 MB）','libraryMemory.jsUsedBytes',1000000],['播放 JS 已用堆（十进制 MB）','playbackMemory.jsUsedBytes',1000000],
  ['播放 3 秒帧间隔 P95（ms）','playbackFrameIntervals.p95Ms']
].map(([label,key,scale])=>[label,...['old','next','single'].map(k=>scale?(med[k][key]/scale).toFixed(2):fmt(med[k][key]))]);
const page=`<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>合唱练习台 2.0 · 交付与实测</title><style>*{box-sizing:border-box}body{background:#eef3f4;color:#193442;font:16px/1.8 "Microsoft YaHei UI",system-ui,sans-serif;margin:0}header{background:#173c47;color:white;padding:38px max(calc((100vw - 1100px)/2),20px)}h1{font-size:clamp(27px,4.5vw,48px);margin:3px 0}header a{display:inline-block;background:#c1eed9;color:#14423c;font-weight:700;border-radius:8px;padding:6px 16px;text-decoration:none}main{max-width:1140px;padding:16px 20px 70px;margin:auto}h2{margin:34px 0 10px}p{max-width:920px}.scroll{overflow:auto}table{width:100%;border-collapse:collapse;background:white;font-size:15px}td,th{padding:9px 13px;border:1px solid #d8e2e3;text-align:left;vertical-align:top}th{background:#deebe7}td:first-child{min-width:125px;font-weight:650}a{color:#096359}code{background:#dfe9e7;padding:1px 4px;overflow-wrap:anywhere}figure{margin:12px 0}img{width:100%;border:1px solid #c5d7d7;border-radius:9px}.shots{display:grid;grid-template-columns:2fr 1fr;gap:16px;align-items:start}figcaption{color:#48626a}li{margin-bottom:6px}@media(max-width:650px){.shots{grid-template-columns:1fr}.shots figure:last-child{max-width:360px}td:not(:first-child){min-width:100px}}</style><header><div>蓝海合唱团</div><h1>合唱练习台 2.0</h1><p>离线重制版 · 交付说明与实测</p><a href="index.html">打开练习台</a></header><main>
<h2>打开与迁移</h2><p>日常使用推荐解压整个目录后打开 <code>index.html</code>。可直接在桌面浏览器离线练习。另有独立单文件，方便只传一个文件；使用支持 Web Audio、WebAssembly 和 gzip DecompressionStream 的现代浏览器。手机请在能执行网页的浏览器中打开，文件管理器或聊天软件内置预览可能无法运行音频。移动端也可通过静态网站提供同一目录。</p><p>从旧版迁移个人谱，在原来使用的浏览器打开旧版，导出练习存档；新版从「资料与备份」读取，核对预览后确认。内置曲无需导入。单文件、本地目录、局域网站点的浏览器存储可能各自独立，换设备或入口请使用导出文件。</p>
<h2>界面与操作</h2>
${table(['任务','2.0 中的做法','相对旧版的变化'],[
['开始练唱','直接进入曲库，整行打开练习。顶部显示最近练过的曲，支持曲名或声部搜索，按钢琴资源筛选。','曲名与快速练唱的目的地统一；常见练习任务移到第一屏。'],
['找到自己的声音','播放栏 → 我的声部 → 选择声部 → 只听这部、突出这部或返回合听。逐轨混音可细调音色、音量、声像、静音和独奏。','独听与突出在同一处并排呈现，正在使用的状态反映在主播放栏。'],
['重复难句','片段练习 → 起止小节 → 应用小节循环。重复小节按实际演奏遍次选择，精细 A/B、跳到首音、起唱与分唱定位仍可用。','无需一边听一边抢按 A/B。可在音乐停止时准确指定第二遍。'],
['手机读谱','播放和声部固定在底部；读谱设置收纳缩放、跟随、原谱、翻页与歌词。密集和弦通过候选音头选择。','普通点谱仅定位小节。手指滑出又返回、第二指加入、取消及失焦会取消点选。移动主控 48 CSS px，弹层关闭归还焦点。'],
['制谱','我的曲谱 → 新建、导入或编辑。练习中的「编辑副本」沿用当前小节，保存后在个人库继续。工程文件集中打开、导出、打印和版本入口。','练习与写谱显式切换，音符、小节、谱表、连线等专业检查器继续使用。'],
['保存与恢复','按曲保存位置、遍次、循环、倍率、歌词、缩放与声音偏好。跟唱混音及单音头屏蔽保存在练习设置中。','个人曲的练习设置与可编辑原谱分开。旧总档首次导入个人曲可一并恢复偏好；不同版本冲突保留两份。'],
['文件交换','支持工程 JSON、MusicXML、MXL 输入，工程 JSON、MusicXML、WAV 及打印谱输出。','备份与文件交换按整库和单曲分别安排。导入前可预览和取消；导入后可撤回，保留后续修改。'],
['美术与阅读','曲库使用深蓝绿导航、青绿动作色和浅灰背景，曲名、谱表数、小节数与时长有固定位置。工作区使用白色谱纸、独立播放栏和响应式面板。','常用与高级控件分层；用文字、边框和选中态共同传达操作结果。曲库波纹由 CSS 绘制，启动无需下载装饰图片。']
])}
<div class="shots"><figure><img src="verification/曲库桌面.png" alt="1280 像素桌面曲库"><figcaption>桌面曲库实拍</figcaption></figure><figure><img src="verification/跟唱手机.png" alt="390 像素视口的跟唱页"><figcaption>《河》在 390 px 视口的读谱状态</figcaption></figure></div>
<h2>音乐、音色与资源配置</h2><p>335 个原始资源随目录保留。包含 16 首内置曲、19 个 PDF、129 张谱图、55 个校订 CSV、工程和 MusicXML、Bravura 字体、Verovio 排版引擎、核验材料及许可证。另附 16 份冻结的 JS 工程预设，打开时只加载当前曲目所需数据。原始校订脚本仍供老存档迁移使用。《草原夜色美》等无独立钢琴来源的曲目在曲库有相应筛选。</p><p>原版采样与默认力度保留。39 个采样脚本共 30,362,378 字节，逐项哈希相同。手动把声像调到正中央现在能正确覆盖默认舞台位置。听曲、跟唱、可听轨与节拍器设置用于导出；柔和听曲模式只为可听的钢琴准备三角钢琴采样。</p>
${table(['核验项目','实测结果','含义'],[
['曲谱与演奏',m.songs+' 首、'+m.totalTracks+' 条播放轨、'+fmt(m.totalNotationEvents)+' 个记谱事件、'+fmt(m.totalSoundingEvents)+' 个发声事件逐项一致。','逐音高、起止秒、行曲与表情等编译数据对照旧版校订基线。没有重新人工校对全部纸谱。'],
['反复与定位','《河》98 个书写小节、105 次演奏；第 84 节第二遍 284.5098039 秒，到第 85 节第二遍末 289.2156863 秒。','循环和位置恢复区分同一小节的不同演奏遍次。'],
['实时调度',fmt(m.originalLargestFullQueue)+' → '+m.largestTwoSecondQueue+' 个事件（全库观察到的单队列最大值）。','整段预排改为两秒窗口；96 组窗口/计时器对照检查覆盖开播、变速、跳转和循环。'],
['WAV 导出缓冲','单个双声道浮点输出缓冲 '+fmt(m.maxOfflineRenderBufferBytes.before)+' → '+fmt(m.maxOfflineRenderBufferBytes.after)+' 字节，约减少 57%。','离线渲染每块 20 秒改为 8 秒，保留 1 秒预热；指标只度量该缓冲。'],
['音频输出','44.1 kHz、16 位、立体声 PCM。三组实际浏览器导出帧数与旧版一致，三个片段均为 0 个满刻度样本。','跟唱、变速、三角钢琴和节拍器均有样本；最大相对 RMS 差异约 0.0622%。未做主观盲听。']
])}
<h2>启动、读谱与视觉流畅度</h2><p>下表为同一台 ${perf.cpu.trim()}、${perf.browser} 的测量。每种发行方式用新浏览器配置测试三次，轮换运行，取中位数。文件在本地磁盘，系统缓存保留；1024×768 无头视口，打开《茨冈》后播放三秒。测量的是主页面 JS 堆、源文件长度与动画帧回调；浏览器进程总内存、GPU 占用、蓝牙延迟和手机帧率未测。</p>
${table(['观测项','旧单文件','新版目录','新版单文件'],metrics)}
<p>本轮目录版打开曲库快约 81%，点曲到首个谱页与旧版同为 862 ms。新单文件较旧版小约 4.1%，曲库首绘为 1044 ms，慢于旧版的 693 ms。三种版本的播放帧间隔 P95 都在 16.7–16.8 ms，本机测试没有显示持续播放帧率明显提升。</p>
<p><a href="verification/离线启动与播放性能.md">查看性能测量方法及逐项解释</a> · <a href="verification/存档交互回归.json">查看导入、取消、撤回成品回归</a> · <a href="verification/发布校验.json">查看离线单文件逐件解包校验</a></p>
<p>分页谱会缓存当前小节的光标几何坐标，横向连谱继续跟随音频时钟。请分别判断曲库初屏、谱面完成排版和实际连续播放的表现；启动变快并不能推出每一帧或每一次排版都更快。</p>
<h2>保存可靠性与验证范围</h2><p>${store.passed} 项存储、迁移与手势回归，${ui.checks.length} 项成品界面回归，${io.passed.length} 项文件交换回归。真实 Edge IndexedDB 覆盖事务中断、重复导入、同 ID 冲突、配额失败和存档撤回。文件交换使用带歌词音符的测试谱，验证 JSON、MusicXML、MXL 和生成分页打印谱。手机检查覆盖模拟触控和窄视口；仍需在团员实际使用的 iPhone、Android、耳机及浏览器中做最后体验验收。</p>
<h2>工程与复验</h2><p>成品由 <code>index.html</code>、<code>runtime.js</code>、<code>interface.css</code> 和资源树组成。新源码、构建器、校验脚本位于 <code>src</code> 与 <code>tests</code>。使用 Node 24 运行 <code>node src/build.cjs --single</code> 可重新生成目录版和上一级的单文件。已有原版资源时可独立重建，无需安装第三方 npm 包。原版乐谱模型、排版与音源继续提供音乐能力；新版工作流、存储、资源装载及音频调度的实现可分开检查。</p>
<ul><li><a href="verification/music.json">全库音乐对照</a> · <a href="verification/wave.json">PCM 波形抽测</a> · <a href="src/resource-manifest.json">逐资源哈希</a></li><li><a href="verification/startup.json">启动、JS 堆与帧间隔原始数据</a></li><li><a href="verification/compatibility.json">迁移、手势与存储回归</a> · <a href="verification/界面回归.json">界面回归</a> · <a href="verification/文件交换回归.json">文件交换回归</a></li><li><a href="verification/跟唱桌面.png">桌面练习页</a> · <a href="verification/手机声部.png">手机声部面板</a></li></ul></main></html>`;
fs.writeFileSync(path.join(root,'使用与改进报告.html'),page);

