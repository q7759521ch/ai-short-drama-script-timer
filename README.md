# 秒镜 ScriptTimer

**AI 短剧台词计时与分镜拆分器** — 粘贴中文台词，本地估算每句时长，自动拆成 3 / 5 / 8 秒镜头，导出 Markdown 分镜表、CSV 与 SRT 字幕。

![license](https://img.shields.io/badge/license-MIT-green) ![offline](https://img.shields.io/badge/works-offline-blue) ![no tracking](https://img.shields.io/badge/no-tracking-brightgreen)

![秒镜 ScriptTimer 界面](docs/screenshot.png)

## 在线使用

打开 GitHub Pages 链接即可（见仓库 About 的 Website），或下载 `index.html` 双击离线使用。单文件、零依赖、无统计脚本，剧本只存在你的浏览器里。

## 怎么用

一行一句：

```text
【办公室·下午】
橘总：会议提前了，现在就开！
阿金：老板，那我呢？议题是啥？
鹉哥：零食柜没开会不开柜——老板刚才是这么说的。★
```

- `角色：台词` 自动识别说话人；无角色名的行按旁白计
- `【场景】` 单独一行，强制切镜
- 句末加 `★` 或 `[包袱]` 标记笑点，工具会统计包袱密度并提醒间隔过稀
- 可调语速（字/分钟）、目标镜头时长、句间停顿
- 长句自动按标点拆分，并给出「钩子太慢 / 长句 / 包袱太稀」检查提醒
- 一键导出分镜表 `.md`、`.csv`（Excel 友好）和字幕 `.srt`
- 可导入 `.txt` / `.md` 剧本文件

免费配套：[AI 短剧编剧入门包](starter-pack.md)——10 个前 3 秒钩子、40 秒 7 镜喜剧骨架、逻辑检查清单。

## 时长是怎么估的

中文按字数、英文按约 4.5 字母折 1 字，标点加停顿，再加句间停顿，单句最低 0.8 秒。这是启发式估算，正式配音/生成前请朗读校准；不同角色语速差异可在参数里整体调整。

## 开发与测试

```bash
node test.mjs
```

核心逻辑是 `index.html` 里的纯函数（`ScriptTimer.analyze / toMarkdown / toCSV / toSRT`），浏览器与 Node 测试共用同一份代码。

## 路线图

- [ ] 每个角色独立语速
- [ ] 导出剪映 / Premiere 可用的字幕与标记
- [ ] 完整编剧工作包：分场景 Prompt、完整分镜示例、选题管理表（筹备中，欢迎 Issue 提需求）

## 隐私

无账号、无上传、无追踪、无远程资源。台词仅保存在浏览器 localStorage，点「清空」即删除；导出文件在本机生成。

## License

MIT
