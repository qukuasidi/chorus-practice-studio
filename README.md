# 蓝海合唱团 · 合唱练习台 V3.2.1

离线合唱练习与制谱工作台，纯静态前端：原生 HTML / CSS / JavaScript，配 Verovio 排版与 Web Audio 播放。
`web/` 是可直接运行的完整应用，不需要构建步骤。

## 启动

三种方式任选其一（详见根目录 `index.html`）：

1. **一键本地服务** —— 双击 `Start.bat`（Windows）。按 `runtime\node.exe` → PATH 中的 `node` → `python local.py` 的顺序回退，起一个只监听 `127.0.0.1` 的服务并打开浏览器。
2. **目录授权** —— 直接打开根目录 `index.html`，按提示选择本包的 `web` 文件夹，纯本地读取，不上传任何内容。
3. **静态托管** —— 把 `web/` 挂到任意静态服务器，访问 `web/index.html`。

`serve.mjs` 与 `local.py` 都校验 `Host` 头并限制在 `web/` 目录内，不提供目录列表。

## 目录

| 路径 | 内容 |
| --- | --- |
| `web/` | 应用本体：`catalog.json` 曲库索引、`scores/` 乐谱、`samples/` 音源、`voices/` 视唱练耳与跟唱录音（106 个 mp3，约 236 MB）、`originals/` 原件图、`vendor/` 第三方库、`CODE_MAP.md` |
| `reference/` | 与 `web/` 对应的溯源副本与构建参考，`.source` 文件未入库 |
| `docs/` | `VERSIONING.md` 版本治理、`PROOFREADING.md` 校订记录 |
| `runtime/` | 内置 Node 运行时，`node.exe` 未入库 |
| `SHA256.json` | 交付包内各文件校验和 |
| `sources.json` | 资源来源映射 |
| `Start.bat` / `serve.mjs` / `local.py` | 启动器与本地静态服务 |

## 未纳入版本库的资源

为控制仓库体积、避免公开传播曲谱扫描件，以下内容只存在于本地交付包（规则见 `.gitignore`）：

| 路径 | 体积 | 缺失影响 |
| --- | --- | --- |
| `web/originals/**/*.pdf` | 82.1 MB | 克隆后「原谱 PDF / 原件」视图无图可显示，练习与播放不受影响 |
| `runtime/node.exe` | 83.0 MB | 未装 Node 或 Python 的机器，`Start.bat` 会回退到直接打开 `index.html` |
| `reference/**/*.source` | 42.6 MB | 仅用于溯源，与 `web/` 下资源内容对应 |

需要时用 `git add -f <路径>` 强制纳入。

## 版本

`3.2.1`，与 `web/VERSION` 及 `index.html` 标题一致。

本仓库当前标记为 γ 团内测试版 `v3.2.1-gamma`（口径见 `docs/VERSIONING.md`）。
更早的版本保留在标签 `v3.0.0-rc.1` 和 `v2.0.0`。
