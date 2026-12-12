# CityLab · 城市规划沙盒

[**简体中文**](README.md) · [English](README.en.md)

**如果杭州可以从零开始，这一次，由你来规划。** 在真实地形上画下第一条路，盖起住宅，把最好的江岸留给公园，或者建成滨江商务区。建造、拆除、再试一次，都由你决定。

**下载 v0.4.0**　[M 系列 Mac][mac-arm] · [Intel Mac][mac-intel] · [Windows][windows]

[45 秒实机演示][video]　·　[新手教程](#你的第一座城市)　·　[常见问题](#常见问题)

<picture>
  <source media="(max-width: 600px)" srcset="https://raw.githubusercontent.com/dushiye/CityLab-Releases/main/media/citylab-hero-mobile.jpg">
  <img alt="CityLab 实机封面，江湾新城的滨水天际线" src="media/citylab-hero.jpg">
</picture>

你也可以直接接手已经运转的**江湾新城**。把办公楼放到住区旁，通勤会发生什么变化？给社区加一所学校，年度预算又要多留多少？每个方案都可以单独存档，回头再看自己的选择。

## 看看实机

**沿高架铁路，去江边看一场午后的光。** 0.4 的江湾新城有 698 个可编辑地块。沿着高架线从住宅区向江边移动，在「游戏设置 → 城市光照」切到「午后」，看云影和塔楼倒映在水面上。

<p>
<a href="media/rail.jpg"><img src="media/rail-preview.webp" width="48%" alt="江湾高架线上驶过住区的五节列车"></a>
<a href="media/hangzhou-banks.jpg"><img src="media/hangzhou-banks-preview.webp" width="48%" alt="钱塘江两岸的假想规划"></a>
</p>

**把钱塘江两岸交给你。** 在「存档管理 → 导入存档」选择解压目录中的 `assets/plans/Hangzhou-Riverbanks.citylab`。这份「潮起两岸」方案沿杭州真实地形和主干路网布置了 4,968 个可编辑地块。建筑布局为假想规划。[地图署名][osm]

### 也可以从一片荒地开始

在 0.4 版打开「潮生岸」的四份 0.3 旧存档，就能看到一座城区是怎样长起来的。从 2026 到 2036 游戏年，四张图固定在同一机位、同一正午光照。左上是空白河岸；第一座街区有 12 个建筑地块、15 段路；第三幅增至 97 个地块、107 段路；右下是两岸连通后的 248 个地块、276 段路。

[![潮生岸 2026、2028、2031、2036 的四幅同机位实机画面](media/growth-sequence.webp)](media/GALLERY.md)

[逐张放大并下载这座城市的存档](media/GALLERY.md)

<p>
<a href="media/street.jpg"><img src="media/street-preview.webp" width="48%" alt="江湾人行道与沿街建筑"></a>
<a href="media/night.jpg"><img src="media/night-preview.webp" width="48%" alt="夜间亮灯的滨江商务区"></a>
</p>

[下载 45 秒实机演示 · MP4][video]　·　[近地街道视角](media/street.jpg)　·　[入夜后的江湾](media/night.jpg)

## 下载游戏

三个包都包含游戏、地图和运行环境。解压一次，之后在本机浏览器里离线玩，无需账号。请使用支持 WebGL 2 的浏览器，例如 Chrome 或 Edge。

| 你的电脑 | 下载 ZIP |
| --- | --- |
| Mac · Apple 芯片（M 系列） | [Apple 芯片版 · 45.1 MB][mac-arm] |
| Mac · Intel 处理器 | [Intel Mac 版 · 46.3 MB][mac-intel] |
| Windows 10 / 11 · Intel 或 AMD 64 位 | [Windows x64 版 · 41.3 MB][windows] |

**Mac** 在  →「关于本机」看芯片型号。双击 ZIP 解压，再双击文件夹内的 `Start CityLab.command`。**Windows** 右键 ZIP 选「全部解压」，进入文件夹双击 `Start CityLab.cmd`。浏览器会自动打开。若没有弹出，请打开启动窗口中显示的本机地址。[版本说明][release] · [SHA-256 校验文件][checksums]

## 你能怎样规划一座城？

- **选择真正的山水。** 杭州、上海各有约 20 × 20 公里的真实地形。选「自然地形重建」可以从空地起步。选「全域主干路网」可以沿现有交通骨架开发。「现有城市改造」还原了中心城区的一部分道路和建筑轮廓。
- **让想法立即落地。** 从一栋住宅开始，或沿道路圈出地块，设定容积率和限高，再预览整片开发的结果。建造和拆除即时生效，撤销可以让你放心试错。
- **带走整座城市。** 地图、建筑库和模拟都在下载包里。出门断网也能规划，把导出的 `.citylab` 发给朋友，他就能在自己的电脑上继续建设。
- **有人陪你选第一块地。** 首席城市规划师林知远会在自然地形开局指出候选地点与交通入口。发展路线随城市变化更新，也可以跳过简报，选择「完全自由沙盒」。
- **算清一条新路的代价。** 住宅带来住房容量，企业提供岗位，路网把两者连起来。试着修一条更直接的路，再在「城市管理中心」查看通勤、公共服务和财政收支。
- **给另一个想法留一份存档。** 在「平行世界」复制当前城市，把两个分支分别推演几年。你可以同时保留绿地更多的方案和通勤更短的方案。

<p>
<a href="media/planner.jpg"><img src="media/planner-preview.webp" width="48%" alt="林知远和杭州开局简报"></a>
<a href="media/finance.jpg"><img src="media/finance-preview.webp" width="48%" alt="财政管理界面与年度收支"></a>
</p>

[查看规划师开局简报](media/planner.jpg) · [查看财政账本实机画面](media/finance.jpg)

## 你的第一座城市

以下操作图录自 0.3 版，0.4 版仍沿用相同的建造操作。

第一局先在**江湾新城加一个街区**。有现成的路可以接，你只需要为新住户找到住处、工作和看病的地方。

1. **找一段街边空地。** 主菜单点「进入城市」，想直接动手可点「跳过引导」。在右下小地图点击东北侧，找一段路边的平坦空地。放大到看得清路面。
2. **接上第一条路。** 按 **G**，选「社区街道」，保留「单路段」和直线。在已有道路上单击起点，移向空地，看预览中的长度、坡度和造价，再单击铺路。继续单击可延伸下一段，点「结束绘制」收尾。[看修路动图](media/road.gif)
3. **建住宅。** 按 **B** 打开建筑库，在「搜索建筑或风格」输入 **桂庭花苑**，点同名模型卡片。把预览移到新路旁，看到「点击放置 桂庭花苑」时单击。需要转向时先按 **R**；若提示占用，就把预览移离道路或别的建筑。
4. **给新住区配上工作和医疗。** 在建筑库的同一个搜索框中依次搜索 **市集大厅**、**邻里卫生中心**，各选卡片，分别放在路旁的两块空地上。放错了可以用 **⌘ Z / Ctrl Z** 撤销；也可以点底部「拆除」，点中建筑后再换一个放置位置。[看拆除与重建动图](media/rebuild.gif)

![两段社区街道接入原有路网的游戏画面](media/road.gif)

[修路预览与造价](media/tutorial-road.webp) · [搜索住宅与放置预览](media/tutorial-housing.webp) · [完工街区实机截图](media/tutorial-block.webp)

**查看结果。** 打开「城市管理中心 → 人口住房」查看「住房供应 → 住房总容量」，切到「财政」看年度收支。建设当天就能看到容量变化。想观察居民迁入和企业入驻，可以点击游戏年份，推演 **1 年**。

## 进阶玩法 · 同一个江湾，三种未来

在主菜单打开「存档管理 → 载入江湾对照实验」。游戏会带你进入「公交优先」，你还会得到「基准方案」和「社区绿网」两份存档。

1. 打开「平行世界」，在「对照方案」选择「基准方案」。展开「增加对照方案」，勾选「社区绿网」。
2. 把「推演跨度」设为 **10 年**，点击「比较方案」。先只看两个数：多修地铁后，平均通勤时间和年度财政结余分别怎样变化？
3. 再看社区绿网。五处商业用地变成绿地，就业和居住环境会如何变化？下次可以从自己的城市「建立平行方案」，只改变一个决定来比较。

[查看三个江湾方案的实机比较图](media/compare-jiangwan.jpg)

## 常见问题

<details>
<summary><b>怎样移动、缩放和切换街道视角？</b></summary>

Mac 触控板默认双指平移、捏合缩放，按住 Shift 双指上下滑动即可调整仰角。想从路面看自己的街区，可以点小地图旁的「视角 → 近地平视」。鼠标模式用左键拖动平移、滚轮缩放、右键拖动旋转或倾斜。

</details>

<details>
<summary><b>怎么保存、换电脑或把城市发给朋友？</b></summary>

游戏自动保存在当前浏览器。换电脑、换浏览器或清理数据前，在主菜单「存档管理」导出城市的 `.citylab` 文件。在另一台 Mac 或 Windows 电脑上点「导入存档」即可继续。

</details>

<details>
<summary><b>Mac 首次打开时提示无法验证开发者，怎么办？</b></summary>

先确认下载来自本项目的 Release 页，必要时核对上方的 SHA-256。尝试启动后，可以在「系统设置 → 隐私与安全性」查看这一个启动器的「仍要打开」选项。[Apple 官方说明][apple-help]

</details>

<details>
<summary><b>怎样结束游戏？</b></summary>

游玩时请保留启动窗口。离开前点主菜单「退出游戏 → 保存并退出」，关闭最后一个游戏标签页后，本地服务会自动停止。

</details>

<details>
<summary><b>这些数据和真实城市有什么关系？</b></summary>

杭州和上海的地形、水系和路网来自开放地理数据，江湾是原创地图。人口、通勤和财政是游戏模型中的情景推演，用来比较自己的规划选择。

</details>

如果你愿意，欢迎分享你给钱塘江两岸留下了什么，或附上系统、浏览器和复现步骤反馈问题。[GitHub Issues][issues]

规划师和财政界面示例摄于 0.3。地图与素材的完整署名随包提供。[© OpenStreetMap contributors][osm] · [OpenFreeMap][ofm] · [地形数据来源][terrain]

[mac-arm]: https://github.com/dushiye/CityLab-Releases/releases/download/v0.4.0/CityLab-0.4.0-macOS-arm64.zip
[mac-intel]: https://github.com/dushiye/CityLab-Releases/releases/download/v0.4.0/CityLab-0.4.0-macOS-x64.zip
[windows]: https://github.com/dushiye/CityLab-Releases/releases/download/v0.4.0/CityLab-0.4.0-Windows-x64.zip
[release]: https://github.com/dushiye/CityLab-Releases/releases/tag/v0.4.0
[video]: https://github.com/dushiye/CityLab-Releases/releases/download/v0.4.0/CityLab-Jiangwan-gameplay.mp4
[checksums]: https://github.com/dushiye/CityLab-Releases/releases/download/v0.4.0/SHA256SUMS.txt
[issues]: https://github.com/dushiye/CityLab-Releases/issues
[apple-help]: https://support.apple.com/zh-cn/102445
[osm]: https://www.openstreetmap.org/copyright
[ofm]: https://openfreemap.org/
[terrain]: https://registry.opendata.aws/terrain-tiles/
