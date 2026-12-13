**简体中文**　·　[English](README.en.md)　　[0.9.0 · 街巷与山光][release]

# CityLab · 城市规划沙盒

**如果杭州可以从零开始，你会把钱塘江边最好的那块地留给谁？**

CityLab 是一款可以离线玩的 **3D 城市建设游戏**。在杭州或上海的真实地形上，沿江盖一片写字楼，或把整段江岸留给公园。建造、拆除都在一瞬间。拿不定主意？把城市分成两个平行世界，一口气推演十年，再看哪座城通勤更短、财政更宽裕。

**下载游戏**　[Windows x64][win]　·　[Apple 芯片 Mac][arm]　·　[Intel Mac][intel]

[看 32 秒实机][film]　·　[第一次怎么玩](GUIDE.md)　·　[安装与启动](#下载与启动)　·　[常见问题](#常见问题)

[![CityLab 0.9 实机。江湾新城的滨水公园、商务塔楼和远山](media/09/harbor.webp)](media/09/harbor.jpg)

*江湾新城，原创示范地图。这座城有 1,018 个可编辑地块、534 段道路和轨道。*

## 一条弯路，两种住法

如果要多建一些住房，你会把楼盖得更高，还是把街边的空地用起来？

[![同一条弯路和用地边界，左边是 0.8 的布局，右边是 0.9 的布局](media/09/compare-parcel.webp)](media/09/compare-parcel.jpg)

这块地有 1.71 公顷。右边的方案把最高的楼从约 **70 米**降到 **51 米**，整片街区却多出了约 **2,070 平方米**的建筑面积。代价也看得见，绿地率从 **71.5%** 降到了 **50.2%**。

两种布局都随游戏附送。打开右边的街区，撤销一次，眼前就只剩一条路。你可以在转角开一家市集，把日照最好的一侧留给住宅，再决定这次要保住哪片树。

**[跟着图文教程，把这条路变成你的第一个社区 →](GUIDE.md)**

## 从山脚到街角

<a href="media/09/B.jpg"><img src="media/09/B.webp" width="49%" alt="江湾住宅区之间穿过的高架轨道"></a>
<a href="media/09/street.jpg"><img src="media/09/street.webp" width="49%" alt="平视街口的店铺、行人和树荫"></a>

**把镜头放低。** 在右下角选「视角 → 平视」，沿着路看店铺、行人和树荫。再拉高镜头，看看高架线怎样从住宅楼间穿过。

<a href="media/09/riparian.jpg"><img src="media/09/riparian.webp" width="49%" alt="山谷里沿着河道展开的树林与水面倒影"></a>
<a href="media/09/night.jpg"><img src="media/09/night.webp" width="49%" alt="夜幕下的江湾滨水天际线"></a>

**等不到天黑也没关系。** 按 **H** 收起界面，点太阳图标，从清晨切到午后、黄昏和夜景。日常规划推荐均衡档，想在玻璃上找对街的倒影，可以打开反射，切到高画质。

本页城市画面取自 0.9 高画质实机，弯路对照左图取自 0.8。点击图片看大图。 [更多实机画面](media/09/GALLERY.md) · [32 秒游戏录像][film]

## 下载与启动

游戏、地图、示例城市和运行环境都在一个 ZIP 里。**无需注册，解压后可以离线游玩。** 游戏界面为简体中文，需要支持 WebGL 2 的浏览器。

| 你的电脑 | 下载 0.9.0 | 解压后双击 |
| --- | --- | --- |
| Windows 10 / 11，Intel 或 AMD 64 位 | [41.6 MB][win] | `Start CityLab.cmd` |
| Mac，Apple 芯片（M 系列） | [45.4 MB][arm] | `Start CityLab.command` |
| Mac，Intel 处理器 | [46.6 MB][intel] | `Start CityLab.command` |

**Windows** 右键 ZIP 选「全部解压」。**Mac** 在苹果菜单的「关于本机」确认芯片，双击 ZIP 解压。启动后保留打开的窗口，游戏会在浏览器中出现。没有自动打开时，用 Chrome 或 Edge 访问启动窗口显示的本机地址。

已有城市请先导出存档、退出旧版，再把新包解压到另一个文件夹。[版本说明][release] · [文件校验][sha] · [下载旧版 0.4.0][previous]

## 今晚想建一座怎样的城？

**想从零开始，就去杭州或上海。** 在「新建城市」里选「自然地形重建」。两张地图各约 20 × 20 公里。首席城市规划师林知远会带你找起步地段，给出贯穿八个阶段的建议。选「完全自由沙盒」也能直接用全部工具。

**想改造一座城，就去江湾。** 新建「江湾新城」，选「江湾新城 · 滨江都会」。拆掉一座塔楼，打通一条穿过街区的支路，或者沿路圈地，让游戏按你指定的容积率、限高和绿地率排楼。建造和拆除立即生效，放错了随时撤销。

**想把自己的规划交给朋友，就送他一份存档。** 在「存档管理」导出 `.citylab` 文件。朋友在 Windows 或 Mac 上导入，就能接着改。下次见面，可以看看你们各自把同一片江岸变成了什么样。

[![0.9 杭州游戏方案，沿钱塘江看向滨水街区](media/09/waterfront.webp)](media/09/waterfront.jpg)

*杭州 · 潮起两岸。打开「存档管理 → 导入存档」，选游戏文件夹里的 `assets/plans/Hangzhou-Riverbanks.citylab`。4,968 个地块建在真实地形和开放路网上，建筑布局为游戏设想。*

## 你的第一座城市

第一局只管一条街。目标是让居民有家可住、有地方工作，生病时附近还有诊所。

1. **找到空地。** 在「存档管理 → 导入存档」打开 `assets/plans/Jiangwan-zone09.citylab`。点两次「撤销」，撤去住宅和道路。
2. **画路。** 按 **G** 选「社区街道」，在平地上点起点、点终点，点「结束绘制」。触控板分别轻点起点和终点即可。
3. **建社区。** 按 **B** 搜索「桂庭花苑」，选卡片，移到路边，看到「点击放置」再点。换到街对面，依次放下「市集大厅」和「邻里卫生中心」。按 **V** 结束放置。
4. **看看谁搬来了。** 打开「城市管理中心 → 人口住房」查看住房总容量。关掉面板，点游戏年份，选「1 年」。再去看常住人口、就业和财政发生了什么变化。

**[完整图文教程](GUIDE.md)** 包含触控板操作、放不下建筑时的处理方法、整片开发和存档分享。

## 同一座城市，十年后见

在「存档管理」选「载入江湾对照实验」。你会进入「公交优先」，同时得到「基准方案」和「社区绿网」。

打开左侧「平行世界」，把「对照方案」设为「基准方案」。展开「增加对照方案」勾选「社区绿网」，把「推演跨度」设为 **10 年**，点「比较方案」。

先看**通勤时间**，再看**年度财政结余**。如果每天能少坐几分钟车，你愿意为此每年多花多少钱？换到社区绿网，再看居民满意度和就业率。你也可以用「建立平行方案」保留自己的两种答案。

## 常见问题

<details>
<summary><b>资金无限，为什么还要看财政？</b></summary>

无限资金让你随时动工，城市仍会记录建设成本和每年的维护费。把路修完，再看看每年收到的钱够不够养这张路网。想给自己加点难度，新建城市时可以取消勾选「无限资金」。

</details>

<details>
<summary><b>杭州和上海还原到了哪一步？</b></summary>

真实地形和水系决定山、河与湖的位置。「全域主干路网」保留道路骨架，「现有城市改造 · 样区」提供部分城区的道路和建筑轮廓。建筑外观和用途为近似重建。人口、房价、交通和财政都是游戏情景结果，不能用作现实预测。

</details>

<details>
<summary><b>怎么从俯视切到平视？怎样让画面更流畅？</b></summary>

右下角「视角」里直接选「平视」「鸟瞰」或「俯视」。Mac 触控板默认双指平移、捏合缩放，按住 Shift 双指上下滑动调仰角。大城市转镜吃力时，先在「游戏设置」切到均衡或节能。

</details>

<details>
<summary><b>怎么退出、更新和找回存档？</b></summary>

主菜单选「退出游戏 → 保存并退出」，再关闭所有游戏标签页。自动存档保存在当前浏览器的用户资料里。换浏览器、换设备、清理数据或更新前，请先导出重要城市。下载时选上方游戏平台 ZIP，GitHub 自动生成的 Source code 包不含游戏。

</details>

遇到问题？[告诉我们你的系统、浏览器和复现步骤][issues]。也欢迎贴一张你最喜欢的街角。

地图数据 © [OpenStreetMap contributors][osm] · [OpenFreeMap][ofm] · [OpenMapTiles][omt] · [地形来源][terrain]。完整署名见游戏包内的 `THIRD_PARTY.md`。

[win]: https://github.com/dushiye/CityLab-Releases/releases/download/v0.9.0/CityLab-0.9.0-Windows-x64.zip
[arm]: https://github.com/dushiye/CityLab-Releases/releases/download/v0.9.0/CityLab-0.9.0-macOS-arm64.zip
[intel]: https://github.com/dushiye/CityLab-Releases/releases/download/v0.9.0/CityLab-0.9.0-macOS-x64.zip
[release]: https://github.com/dushiye/CityLab-Releases/releases/tag/v0.9.0
[film]: https://github.com/dushiye/CityLab-Releases/releases/download/v0.9.0/CityLab-Jiangwan-gameplay.mp4
[sha]: https://github.com/dushiye/CityLab-Releases/releases/download/v0.9.0/SHA256SUMS.txt
[previous]: https://github.com/dushiye/CityLab-Releases/releases/tag/v0.4.0
[issues]: https://github.com/dushiye/CityLab-Releases/issues
[osm]: https://www.openstreetmap.org/copyright
[ofm]: https://openfreemap.org/
[omt]: https://openmaptiles.org/
[terrain]: https://registry.opendata.aws/terrain-tiles/
