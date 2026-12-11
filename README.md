# CityLab 城市规划沙盒

在真实的杭州、上海地形上从第一条路开始建设，或接手一座已经运转的江湾新城。CityLab 是一款可离线游玩的三维城市建设游戏，修路、建房、拆除都即时生效。同一座城可以分成多个存档：如果把五处商业用地改成公园，十年后，居民的通勤、工作和城市的账本会怎样变化？

## 下载并开始游玩

| 你的电脑 | CityLab 0.3.0 下载 | 解压后双击 |
| --- | --- | --- |
| Mac · Apple 芯片（M1、M2、M3、M4 等） | [下载 Mac 版 · Apple 芯片][mac-arm] | `Start CityLab.command` |
| Mac · Intel 处理器 | [下载 Mac 版 · Intel][mac-intel] | `Start CityLab.command` |
| Windows 10 / 11 · 64 位 Intel 或 AMD | [下载 Windows 版 · x64][windows] | `Start CityLab.cmd` |

不确定自己的 Mac 用什么芯片？打开苹果菜单  → **关于本机**，查看「芯片」或「处理器」。Windows 请先右键 ZIP 选择 **全部解压**。启动器会在默认浏览器中打开游戏。地图和运行环境都在下载包内，无需注册账号或另外安装 Node.js。请使用支持 WebGL 2 的浏览器，例如 Chrome 或 Edge。

[全部版本与文件校验值][releases] · [观看 37 秒江湾实机演示][video]

![实机画面：黄昏的江湾新城，河面上的船只经过滨水商务区](media/jiangwan-at-dusk.jpg)

## 第一局，你想从哪里开始？

**想先动手，就选江湾。** 在主菜单点「进入城市」。按 **B** 打开建筑库，选一栋房子，按 **R** 调整朝向，点空地建造。按 **G** 进入道路工具，依次点起点和终点，再点一次就能接着修下一段。落点选错了，用 **⌘ Z**（Mac）或 **Ctrl Z**（Windows）撤销。

**想从零规划，就选杭州或上海。** 在「新建城市」选择「自然地形重建」。两张地图各覆盖约 20 × 20 公里。你可以让规划师林知远带你看地形和对外交通入口，也可以跳过简报，自选第一片街区。在 Mac 触控板上，双指滑动平移，捏合缩放，按住 **Shift** 双指上下滑动可从俯视转向街道。

![实机画面：杭州自然地形开局，规划师介绍西湖、钱塘江与西部山地](media/hangzhou-briefing.jpg)

## 试一局：同一个江湾，三种未来

1. 在主菜单打开 **存档管理 → 载入江湾对照实验**。你会得到「基准方案」「公交优先」「社区绿网」三座独立的城市。
2. 游戏会带你进入「公交优先」。打开 **平行世界**，选择「基准方案」作对照，再展开「增加对照方案」勾选「社区绿网」。将推演跨度设为 **10 年**，点击 **比较方案**。
3. 先看一组你关心的数字。例如，公交优先方案增加了跨区地铁和运营预算，通勤时间与财政结余分别怎样变化？绿网方案把五处商业用地改成绿地，污染和就业又发生了什么？你还可以复制自己的分支，只调整一项规划，再做一次对照。

![实机画面：江湾三个方案经过相同十年推演后的人口曲线、财政结余、通勤时间与居民满意度](media/compare-jiangwan.jpg)

## 保存、换电脑与退出

- **把城市发给朋友。** 在「存档管理」导出自己的 `.citylab` 文件，对方在 Mac 或 Windows 上点「导入存档」即可继续建设。自动存档保存在当前浏览器中，换浏览器、换电脑或清理浏览器数据前先导出一份。
- **退出游戏。** 游玩时保留启动窗口。在主菜单选择「退出游戏 → 保存并退出」，关闭游戏标签页后本地服务会自动停止。
- **首次打开 Mac 版。** 如果 macOS 提示无法验证启动器，请先确认 ZIP 来自上方的项目发布页。尝试打开后，在「系统设置 → 隐私与安全性」中找到对应项目，选择「仍要打开」。[Apple 操作说明][apple-help]

遇到问题或想提一个规划玩法，可以附上系统、浏览器和复现步骤。[反馈问题或建议](https://github.com/dushiye/CityLab-Releases/issues)

杭州与上海的高程、水系和路网来自开放地理数据，江湾为原创示范城市。模拟中的收入、通勤与人口是游戏规则下的情景结果。地图和素材的完整署名随下载包提供。[© OpenStreetMap contributors][osm] · [OpenFreeMap][ofm] · [地形数据来源][terrain]

[mac-arm]: https://github.com/dushiye/CityLab-Releases/releases/download/v0.3.0/CityLab-0.3.0-macOS-arm64.zip
[mac-intel]: https://github.com/dushiye/CityLab-Releases/releases/download/v0.3.0/CityLab-0.3.0-macOS-x64.zip
[windows]: https://github.com/dushiye/CityLab-Releases/releases/download/v0.3.0/CityLab-0.3.0-Windows-x64.zip
[releases]: https://github.com/dushiye/CityLab-Releases/releases
[video]: https://github.com/dushiye/CityLab-Releases/releases/download/v0.3.0/CityLab-Jiangwan-gameplay.mp4
[apple-help]: https://support.apple.com/zh-cn/102445
[osm]: https://www.openstreetmap.org/copyright
[ofm]: https://openfreemap.org/
[terrain]: https://registry.opendata.aws/terrain-tiles/
