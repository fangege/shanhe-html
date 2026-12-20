# 山河弈 · 三国 v0.7.5

面向手机浏览器的 HTML5 Canvas 战略游戏。当前版本以大地图为主，支持城市管理、年度内政、征兵、携金出征、行军改令和本地存档。战斗和电脑策略仍是简化版本。

[在线游戏](https://han-jiangshan.fan-hnu.workers.dev/) · [离线 HTML](https://han-jiangshan.fan-hnu.workers.dev/shanhe-0.7.5.html)

## 本地运行

在项目根目录执行以下命令，打开 http://127.0.0.1:8915/ 。

```sh
python3 -m http.server 8915 --bind 127.0.0.1 --directory web
```

拖动地图，双指缩放。点击城市或部队查看详情。点击日期展开操作栏。存档保存在当前浏览器的 localStorage，在线版和离线版不共享进度。

## 构建和部署

```sh
python3 tools/build.py
```

构建仅依赖 Python 3 标准库。生成的 `dist/shanhe-0.7.5.html` 内嵌脚本、样式和地形图。其余 `dist/asset*.bin` 供 Cloudflare Worker 导入。运行 `npx wrangler deploy --dry-run` 可以检查打包。实际发布时运行 `npx wrangler deploy`，目标为 wrangler.toml 中的 han-jiangshan。

## 源文件

- `web/index.html` 和 `web/retro74.css` 管理地图界面和移动布局。
- `web/world75.js` 包含游戏数据、地图绘制、触控、行军、内政和存档。
- `web/earth75.webp` 是预渲染地形。城池、路线和队伍由游戏运行时绘制。
- `tools/terrain.js` 包含生成地形用的城池和道路坐标快照。修改路网时需同步更新这份快照。
- `worker.js` 提供游戏入口和单文件下载。

## 可选测试与地形生成

先完成构建并保持本地服务运行。在另一个终端执行以下命令。

```sh
python3 -m pip install playwright
python3 -m playwright install chromium
python3 tests/game.py
python3 tests/touch.py
```

已有 Chromium 时可用环境变量 CHROMIUM 指定可执行文件路径。游戏测试覆盖携金、弃城、折返、年度内政和存档迁移。触控测试覆盖不同尺寸及缩放下的城池选择。

如需重新生成底图，执行 `python3 tools/terrain.py`。此操作会覆盖 web/earth75.webp，之后需重新构建离线文件。不同 Chromium 版本可能产生不同的 WebP 编码。
