# Git 版本控制：从日常操作到回滚

本项目（合唱练习台）已经是一个 Git 仓库，远程地址为
`https://github.com/qukuasidi/chorus-practice-studio.git`，主分支 `main`。

Git 的核心只有四个概念，记住这四个，其余都是组合：

| 概念 | 含义 | 类比 |
| --- | --- | --- |
| 工作区（working tree） | 你在资源管理器里看到的文件 | 桌上正在改的稿子 |
| 暂存区（index） | 用 `git add` 挑出来、准备进入下一个快照的改动 | 装进信封的那几页 |
| 提交（commit） | 一次带说明、带时间、带作者的快照 | 寄出去存档的一份 |
| 远程（remote） | GitHub 上的副本 | 云端备份柜 |

三条命令就能覆盖 90% 的日常：

```powershell
git status                 # 我改了什么、有没有暂存
git add -A                 # 把所有改动装进信封
git commit -m "修好第 3 小节的高亮"   # 拍快照并写说明
git push                   # 把新快照送到 GitHub
```

---

## 1. 看状态与看差异

```powershell
git status                 # 简短版。加 -s 更短：M=修改, A=新增, D=删除, ??=未跟踪
git diff                   # 工作区 vs 暂存区：还没 add 的改动
git diff --staged          # 暂存区 vs 上次提交：已经 add、准备提交的改动
git diff HEAD              # 工作区 vs 上次提交：全部未提交改动
git log --oneline --graph --decorate -20    # 最近 20 次提交的图形历史
git show HEAD              # 最近一次提交具体改了什么
```

UTF-8 中文文件名在本仓库已设置为不转义显示（`core.quotepath false`）。

## 2. 提交：粒度与说明

一次提交只做一件事。修一个 bug、加一个功能、改一批文档，各提交一次。
好处是回滚时能精确撤掉某件事，而不是把三件事一起撤了。

```powershell
git add index.html runtime.js          # 只提交这两个文件
git add src/                           # 只提交 src 目录
git add -A                             # 全部（含删除）
git commit -m "修复：换行小节时播放头跳动"
git commit -am "修复：换行小节时播放头跳动"   # add + commit 合并，但只含已跟踪文件
```

说明的写法：`类型：一句话`。类型常用 `修复`/`新增`/`重构`/`文档`/`清理`。
不要写「更新」「修改」这种没有信息量的说明，三个月后自己看不懂。

## 3. 撤销与回滚（最容易出事的部分）

按「改动在哪个阶段」选命令，选错就会丢东西：

```powershell
# ① 改了但还没 add，想整个文件恢复成上次提交的样子（丢弃改动！）
git restore index.html

# ② 已经 add 了，想撤出暂存区但保留改动
git restore --staged index.html

# ③ 想删掉这次提交，但保留改动在文件里（最安全的撤回提交）
git reset --soft HEAD~1

# ④ 想删掉这次提交，改动也一并丢掉（危险，只在确定不要时用）
git reset --hard HEAD~1

# ⑤ 已经 push 出去的提交，不要 reset（会与远程冲突），改为反向提交
git revert <commit-hash>
```

两个救命命令：

```powershell
git stash            # 临时把没提交的改动收进抽屉，工作区变干净
git stash pop        # 把抽屉里的改动拿出来
git reflog           # 显示 HEAD 走过的每一步；reset 删掉的提交在这里还能找回
```

`git reflog` 是后悔药：即使 `--hard` 删了提交，只要 reflog 里还有那行，
`git reset --hard <那行的hash>` 就能恢复。

## 4. 分支：并行做不互相干扰

```powershell
git switch -c fix-playhead        # 建并切到新分支
git switch main                   # 切回主分支
git branch                        # 列出本地分支
git merge fix-playhead            # 在 main 上合并该分支
git branch -d fix-playhead        # 合并后删掉分支
```

单人项目也建议这样：改动大、没把握时开分支，改坏了 `git switch main` 就回到干净状态。

## 5. 标签：标记发布版本

项目 README 里写了版本号（当前 V1.1.1），对应打标签：

```powershell
git tag -a v1.1.1 -m "合唱练习台 V1.1.1 发布"
git push --tags
```

以后想回到某个发布版本：`git switch --detach v1.1.1`。

## 6. 与 GitHub 同步

```powershell
git push                       # 上传当前分支的新提交（首次用 -u origin main）
git pull                       # 取回远程更新并合并（只在一台机器上改时可不用）
git fetch                      # 只取回不合并，先看看到底变了什么
git remote -v                  # 查看远程地址
```

首次推送完成前需要授权一次：Git 会弹出 Git Credential Manager，
点「Sign in with your browser」，在 Edge 里点「Authorize」即可。
凭据会保存在 Windows 凭据管理器（`cmdkey /list` 能看到 `git:https://github.com`），
之后永久免登录。要换账号：`cmdkey /delete:git:https://github.com`。

## 7. 本项目的注意事项

1. **仓库体积**：约 176 MB，大头是 `assets/*/score.pdf` 曲谱和
   `assets/samples/*.js` 音源采样。GitHub 单文件上限 100 MB、仓库建议 1 GB 以内，目前安全。
   但 Git 会永久保留每个版本的文件副本——**不要反复提交大 PDF 的多个版本**，
   否则仓库会迅速膨胀。曲谱改版建议用 Git LFS 或改用 `assets/` 外链。
2. **`assets/samples/piano.js` 等 8 MB 级文件**属于构建产物，改动时确认是否真的需要入库。
3. **不要提交的东西**：已写进 `.gitignore`（`Thumbs.db`、`node_modules/`、`.env`、`*.log`）。
   如果发现自己误提交了大文件，用 `git rm --cached 文件名` 从版本库移除、保留磁盘文件。
4. **换行符**：Git for Windows 默认 `core.autocrlf=true`，仓库内存 LF、检出时转 CRLF。
   本项目是网页工程，无需改；若发现 `git status` 显示全部文件都被修改，检查这一项。

## 8. 一分钟速查

```powershell
git status -s                  # 现在什么状态
git diff HEAD                  # 我到底改了什么
git add -A; git commit -m "说明"; git push    # 保存并上传
git log --oneline -5           # 最近 5 次
git restore 文件                # 放弃某文件未提交的改动
git reset --soft HEAD~1        # 撤掉上次提交，改动留着
git reflog                     # 闯祸后的后悔药
```
