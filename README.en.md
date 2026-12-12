# CityLab · City Planning Sandbox

[简体中文](README.md) · [**English**](README.en.md)

**If you could build Hangzhou again, who gets the riverfront?** Lay out a business district or leave the shoreline open as a park. Build, bulldoze and try again on the real terrain of Hangzhou and Shanghai.

**Get v0.4.0**　[Apple silicon][mac-arm] · [Intel Mac][mac-intel] · [Windows][windows]

[45-second gameplay clip][video]　·　[First neighborhood](#build-your-first-neighborhood)　·　[FAQ](#frequently-asked-questions)

<picture>
  <source media="(max-width: 600px)" srcset="https://raw.githubusercontent.com/dushiye/CityLab-Releases/main/media/citylab-hero-mobile.jpg">
  <img alt="In-game view of Jiangwan’s high-rise waterfront against wooded hills" src="media/citylab-hero.jpg">
</picture>

Prefer to take over a working city? Start in **Jiangwan**, an original waterfront district. Put jobs closer to housing and watch the commute. Build a school and see where its operating costs turn up in the budget. Keep a copy of the old plan so you can compare the two.

## See it in play

**Follow the tracks through Jiangwan.** In 0.4, an elevated rail line runs past homes and shops. Drop down to the promenade, switch to 午后 (Afternoon) in 游戏设置 (Settings) and watch the skyline reflected in the river. All 698 lots in this district are yours to change.

<p>
<a href="media/rail.jpg"><img src="media/rail-preview.webp" width="48%" alt="A five-car train passing homes in Jiangwan"></a>
<a href="media/hangzhou-banks.jpg"><img src="media/hangzhou-banks-preview.webp" width="48%" alt="A playable plan for the Qiantang River"></a>
</p>

**Try the other bank.** Open 存档管理 → 导入存档 and choose `assets/plans/Hangzhou-Riverbanks.citylab` inside your extracted folder. Explore 4,968 lots on both banks of the Qiantang. The terrain and main roads are based on geographic data. The development is a fictional plan you can rebuild. [Map credits][osm]

### Start with an empty riverbank

We reopened four Tidewater saves from 0.3 in the new 0.4 player. Across ten simulated years, the camera and midday light stay fixed. From the empty bank at top left, the first neighborhood grows to 12 lots and 15 road segments, then 97 lots and 107 segments. The final view shows 248 lots and 276 segments across the two banks.

[![Four in-game views of the same waterfront in 2026, 2028, 2031 and 2036](media/growth-sequence.webp)](media/GALLERY.md)

[Inspect each stage and download the finished city](media/GALLERY.md)

<p>
<a href="media/street.jpg"><img src="media/street-preview.webp" width="48%" alt="Street-level view along a Jiangwan sidewalk"></a>
<a href="media/night.jpg"><img src="media/night-preview.webp" width="48%" alt="Night lights in the riverfront business district"></a>
</p>

[Download the 45-second gameplay clip · MP4][video]　·　[Street-level view](media/street.jpg)　·　[Jiangwan after dark](media/night.jpg)

## Download and launch

Each ZIP includes the game, its maps and the local runtime. Once extracted, it plays offline in a WebGL 2 browser such as Chrome or Edge. **The game interface is in Simplified Chinese.** The walkthrough below includes the Chinese labels you’ll see on screen.

| Computer | Download ZIP |
| --- | --- |
| Mac with an Apple M-series chip | [Apple silicon · 45.1 MB][mac-arm] |
| Intel-based Mac | [Intel Mac · 46.3 MB][mac-intel] |
| Windows 10 or 11 with a 64-bit Intel or AMD processor | [Windows x64 · 41.3 MB][windows] |

**On Mac,** check ** → About This Mac** if you’re unsure which chip you have. Unzip the download, then double-click `Start CityLab.command`. **On Windows,** right-click the ZIP, choose **Extract All**, then double-click `Start CityLab.cmd` in the extracted folder. Your browser should open automatically. If it doesn’t, open the local address printed in the launcher. [Release notes][release] · [SHA-256 checksums][checksums]

## What can you do with a city?

- **Start with a real landscape.** Each map covers roughly 20 × 20 km. Begin with Hangzhou’s lakes and hills or Shanghai’s river plain. You can also retain the main road network, or redevelop a sample area with existing streets and building footprints.
- **Try the idea while it’s fresh.** Place a single house, or draw a parcel, set its floor area ratio and height limit, and preview a whole development. Construction, demolition and undo are immediate.
- **Take the city with you.** Its maps, building library and simulation run locally. Play on a train without a connection. Export a `.citylab` file and a friend can pick up where you left off.
- **Get a second opinion.** On a fresh landscape, chief planner Lin Zhiyuan points out possible starting sites and roads leading off the map. Follow the changing development goals, skip the briefing, or choose the free sandbox.
- **See who benefits, and who pays.** Homes, workplaces and streets feed the same simulation. Compare commuting times after a road connection, or check the annual accounts after expanding public services.
- **Keep both versions of a good idea.** Branch a city, change one decision, and run each plan forward. You can keep the greener neighborhood alongside the plan that gets people to work sooner.

<p>
<a href="media/planner.jpg"><img src="media/planner-preview.webp" width="48%" alt="Lin Zhiyuan introduces Hangzhou in the opening briefing"></a>
<a href="media/finance.jpg"><img src="media/finance-preview.webp" width="48%" alt="The city finance panel with annual revenue and expenditure"></a>
</p>

[Meet the planner in game](media/planner.jpg) · [Open the in-game city accounts](media/finance.jpg)

## Build your first neighborhood

The illustrated walkthrough uses 0.3 captures. The building controls are the same in 0.4.

For your first session, **add one block to Jiangwan**. There are streets to connect to, so you can focus on three things a new neighborhood needs: homes, jobs and a clinic.

1. **Find room to build.** Choose **进入城市** (Enter city) from the main menu. **跳过引导** skips the introduction. Click the northeast corner of the minimap and look for a flat, open stretch beside a road. Zoom until you can see the road surface.
2. **Connect a street.** Press **G**, choose **社区街道** (Neighborhood street), and keep the straight, single-segment layout (**单路段**). Click an existing road to set the start. Move into the empty land, read the length, slope and cost in the preview, then click again to build. Another click extends the street. **结束绘制** ends the run. [See the road tool in action](media/road.gif)
3. **Place some homes.** Press **B**. Paste **桂庭花苑** into the building search (**搜索建筑或风格**) and click the matching model card. Move beside the new road. Press **R** if you want to rotate the preview, then click when you see **点击放置 桂庭花苑**. If the plot overlaps something, give it more clearance.
4. **Add jobs and a local clinic.** In the same search box, look up **市集大厅** (Market hall), pick its card and place it nearby. Do the same for **邻里卫生中心** (Neighborhood health center), leaving room along the street. Press **⌘ Z / Ctrl Z** to undo, or choose **拆除** (Bulldoze), click the building and try a different layout. [See a housing block rebuilt](media/rebuild.gif)

![Drawing two connected street segments in the running game](media/road.gif)

[Road preview and costs](media/tutorial-road.webp) · [Housing search and placement preview](media/tutorial-housing.webp) · [The finished block](media/tutorial-block.webp)

**Check what changed.** Open City Management (城市管理中心), then Population & Housing (人口住房). The housing supply section (住房供应) reports total capacity in homes (住房总容量). Switch to Finance (财政) for the annual accounts. Capacity changes when you build. Click the year and advance **1 year** to see how households and employers begin to respond.

## One Jiangwan, three futures

From the main menu, open **存档管理** (Saves) and choose **载入江湾对照实验** to load three plans. You’ll enter the transit-first city (公交优先), with a baseline (基准方案) and a neighborhood park plan (社区绿网) alongside it.

1. Open **平行世界** (Parallel Worlds). Under **对照方案**, select the baseline. Expand **增加对照方案** and add the park plan.
2. Set **推演跨度** to **10 年**, then choose **比较方案**. Start with two measures. What happened to the commute when the city added metro service? What happened to its annual budget?
3. In the park plan, five commercial sites became green spaces. Look at employment and living conditions side by side. In your own city, **建立平行方案** lets you keep a branch and try a different choice.

[See the three plans after the same ten-year run](media/compare-jiangwan.jpg)

## Frequently asked questions

<details>
<summary><b>How do I get from a map view down to the street?</b></summary>

On a Mac trackpad, slide with two fingers to pan, pinch to zoom, and hold Shift while sliding vertically to tilt. For a street view, open 视角 by the minimap and choose 近地平视. In mouse mode, drag with the left button to pan, use the wheel to zoom and drag with the right button to orbit or tilt.

</details>

<details>
<summary><b>Can I bring a city to another computer or send it to a friend?</b></summary>

Yes. Autosaves belong to the browser profile you played in. Before switching browsers or computers, or clearing browser data, open 存档管理 and export the city as a `.citylab` file. Choose 导入存档 on the other Mac or Windows PC to import it.

</details>

<details>
<summary><b>What if macOS asks me to verify the launcher?</b></summary>

Check that the ZIP came from this release page. You can also compare its SHA-256 checksum. After trying to open it, macOS may offer **Open Anyway** for this specific launcher in **System Settings → Privacy & Security**. [Apple’s instructions](https://support.apple.com/en-us/102445)

</details>

<details>
<summary><b>How do I quit the game?</b></summary>

Keep the launcher window open while playing. In the main menu choose 退出游戏 → 保存并退出 (Save and quit), then close the game tabs. The local server stops automatically.

</details>

<details>
<summary><b>How closely does it model a real city?</b></summary>

Hangzhou and Shanghai use open elevation, water and road data. Jiangwan is an original map. Population, journey times and public finances are scenario results from a simplified simulation, designed to help you compare your own plans.

</details>

Show us what you did with the waterfront, or report a problem with your OS, browser and the steps that triggered it. [Feedback and issues][issues]

Full map and asset credits ship with the game. Planner and budget examples were captured in 0.3. [© OpenStreetMap contributors][osm] · [OpenFreeMap][ofm] · [Terrain data][terrain]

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
