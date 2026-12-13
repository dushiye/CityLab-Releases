[简体中文](README.md)　·　**English**　　[0.9.0 · Streets & Hillsides][release]

# CityLab · A city-building sandbox

**You have the best stretch of riverfront in Hangzhou. Who gets it?**

Build offices close to the apartments so people can walk to work. Save the bank for a park and build the business district inland. CityLab is an offline 3D city builder set on real terrain in Hangzhou and Shanghai. Build both versions of your city, run them ten years ahead, and see what each choice costs.

**Download**　[Windows x64][win]　·　[Mac · Apple silicon][arm]　·　[Mac · Intel][intel]

[32 seconds of gameplay][film]　·　[Play your first neighborhood](GUIDE.en.md)　·　[Setup](#download-and-play)　·　[FAQ](#faq)

[![CityLab 0.9 in game. The Jiangwan skyline rises from the riverside promenade against forested hills.](media/09/harbor.webp)](media/09/harbor.jpg)

*Jiangwan, an original city you can take apart and rebuild. Its new layout has 1,018 editable lots and 534 road and rail segments.*

## Would you build taller or closer together?

[![The same bend in the road with two housing layouts. Version 0.8 on the left and 0.9 on the right.](media/09/compare-parcel.webp)](media/09/compare-parcel.jpg)

Both neighborhoods fit on the same 1.71 hectares. On the right, **the tallest building is 19 metres shorter** and the neighborhood gains about **2,070 m² of floor space**. Look between the buildings to see the trade-off. The share of green space drops from 71.5% to 50.2%.

Both layouts come with the game. Open the one on the right and hit Undo. With just the street left, where would you put a market? How much of the bend would you keep green?

**[Try it yourself with the illustrated guide →](GUIDE.en.md)**

## From the train line to the shopfront

<a href="media/09/B.jpg"><img src="media/09/B.webp" width="49%" alt="An elevated rail line threads through apartment towers"></a>
<a href="media/09/street.jpg"><img src="media/09/street.webp" width="49%" alt="A street-level view of shops and pedestrians"></a>

Follow the elevated railway through the apartment blocks. Drop to street level with **视角 → 平视** and take a look at the shops under the trees.

<a href="media/09/riparian.jpg"><img src="media/09/riparian.webp" width="49%" alt="Clouds reflected in a wooded river valley"></a>
<a href="media/09/night.jpg"><img src="media/09/night.webp" width="49%" alt="Lights in the windows along the Jiangwan waterfront at night"></a>

Press **H** to hide the tools. Use the sun icon to take the city from morning to night. Try Balanced for building, or switch to High with reflections enabled for a closer look at the glass towers.

These are in-game captures on High in 0.9, apart from the left half of the housing comparison. Click any image to enlarge it. [View the gallery](media/09/GALLERY.md) · [Watch the game in motion][film]

## Download and play

Each ZIP includes the game, maps, example saves and runtime. Play offline in a WebGL 2 browser, with no account. **The game interface is in Simplified Chinese.** The [English guide](GUIDE.en.md) gives you the exact labels to look for and building names to paste into search.

| Computer | Download 0.9.0 | Open after extracting |
| --- | --- | --- |
| Windows 10 or 11 · 64-bit Intel or AMD | [41.6 MB][win] | `Start CityLab.cmd` |
| Mac · Apple silicon | [45.4 MB][arm] | `Start CityLab.command` |
| Mac · Intel | [46.6 MB][intel] | `Start CityLab.command` |

On Windows, right-click the ZIP and choose **Extract All**. On a Mac, check **About This Mac** for your chip, then double-click the ZIP. Open the launcher and leave its window running. If a browser tab doesn’t open, copy the local address from that window into Chrome or Edge.

Upgrading? Export important saves, close the old game and extract the new ZIP into a separate folder. [Release notes][release] · [Checksums][sha] · [Previous version 0.4.0][previous]

## Three ways to spend an evening

**Start with a river and a road.** Hangzhou and Shanghai each give you roughly 20 × 20 km of real terrain. Start on bare land with **自然地形重建**. Your planner, Lin Zhiyuan, suggests starting sites and follows your city through eight stages. Choose **完全自由沙盒** to go your own way. All tools are available from day one.

**Rebuild a neighborhood.** Pick **新建城市 → 江湾新城 → 江湾新城 · 滨江都会** and click **开始规划**. Take out a tower, cut a street through a block or draw a plot and let the game arrange buildings to fit your height, density and greenery targets. Construction and demolition are immediate. Undo works on both.

**Trade cities with a friend.** Export a `.citylab` save from **存档管理**. A friend on Mac or Windows can import their own copy. Come back a week later and see what each of you did with the same riverbank.

[![A playable plan for the Qiantang River on Hangzhou’s real terrain](media/09/waterfront.webp)](media/09/waterfront.jpg)

*Hangzhou. In **存档管理 → 导入存档**, open `assets/plans/Hangzhou-Riverbanks.citylab` to explore 4,968 editable lots. The terrain and main roads are based on geographic data. The development is an imagined plan.*

## Build your first street

1. **Clear a site.** In **存档管理 → 导入存档**, import `assets/plans/Jiangwan-zone09.citylab`. Undo twice to remove the homes and then the road.
2. **Lay a street.** Press **G**, choose **社区街道** and click once at each end. Click **结束绘制** to finish.
3. **Give people a home, work and care.** Press **B** and search for **桂庭花苑** (apartments). Select the model and place it beside the road. Add **市集大厅** (market) and **邻里卫生中心** (clinic) across the street. Press **V** to stop building.
4. **See who moves in.** Open **城市管理中心 → 人口住房** to check housing capacity. Close the panel, click the year and select **1 年** to see how the neighborhood changes.

[Full walkthrough, trackpad controls and troubleshooting](GUIDE.en.md)

## Take the same city ten years into two different futures

Open **存档管理 → 载入江湾对照实验**. You’ll start in the transit plan, **公交优先**. Open **平行世界** and choose **基准方案** as the baseline under **对照方案**. Expand **增加对照方案** to add **社区绿网**, the green network. Set **推演跨度** to **10 年**, then click **比较方案**.

Start with commute time (**通勤时间**) and the annual budget balance (**年度财政结余**). How much would you spend each year to give everyone a few minutes back each morning? Now look at employment and satisfaction in the greener plan. Use **建立平行方案** to try a variation of your own.

## FAQ

<details>
<summary><b>Why look at the budget if money is unlimited?</b></summary>

You can build immediately while the city still tracks what construction and upkeep cost. To play with a spending limit, uncheck 无限资金 when creating a city.

</details>

<details>
<summary><b>How much of Hangzhou and Shanghai is real?</b></summary>

The terrain and waterways come from geographic data. You can start with the main road network or a sample district with roads and approximate buildings reconstructed from footprints. The economy, housing, traffic and population figures are simulated scenarios for comparing plans.

</details>

<details>
<summary><b>How do I get a street view or improve performance?</b></summary>

Open 视角 in the lower right. Choose 平视 for street level, 鸟瞰 for an angled view or 俯视 for a plan view. On a Mac trackpad, hold Shift and slide two fingers vertically to tilt. For a demanding city try 均衡 (Balanced) or 节能 (Energy Saver) under 游戏设置.

</details>

<details>
<summary><b>Where are my saves?</b></summary>

They live in the browser profile you used to play. Export them before clearing browser data or changing computers. Use 退出游戏 → 保存并退出 to save and quit, then close the game tabs. For the game itself, use a platform ZIP above. The GitHub Source code archives contain this showcase repository.

</details>

[Share a favorite street corner or report an issue][issues]. For problems, include your operating system, browser and steps to reproduce.

Map data © [OpenStreetMap contributors][osm] · [OpenFreeMap][ofm] · [OpenMapTiles][omt] · [Terrain credits][terrain]. Full credits are in `THIRD_PARTY.md` in the player download.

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
