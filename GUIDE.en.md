[← CityLab](README.en.md)　·　[简体中文教程](GUIDE.md)　·　[Download the game](README.en.md#download-and-play)

# Your first neighborhood

Start with a bend in the road. By the end of this guide, you’ll have apartments, a market and a clinic. Then you’ll run the city for a year and see which part of your plan needs another look.

CityLab’s menus are in Simplified Chinese. **Bold Chinese text matches the screen.** You can copy the three building names straight into the search box.

[Start here](#1-open-a-practice-city) · [Roads](#2-draw-a-street) · [Buildings](#3-give-the-street-a-purpose) · [Run a year](#4-see-who-moves-in) · [Zoning](#5-redesign-the-whole-block) · [Controls](#controls)

## 1. Open a practice city

Extract the entire ZIP. Open `Start CityLab.cmd` on Windows or `Start CityLab.command` on Mac. Leave the launcher open. If you’re already playing, save and return to the main menu with **返回主菜单** at the top left.

1. Click **存档管理** (Saves), then **导入存档** (Import).
2. Inside the extracted game folder, open `assets`, then `plans`. Choose **`Jiangwan-zone09.citylab`**. Each import opens a separate copy.
3. Click **撤销** (Undo) on the bottom toolbar. The buildings disappear but the street stays. Undo once more and you have a clear site.

[![The practice city before you start. Apartment buildings follow a bend in a tree-lined road.](media/09/parcel.webp)](media/09/parcel.jpg)

*Prefer to start with buildings? Click **重做** (Redo) once to bring the street back and [skip to step 3](#3-give-the-street-a-purpose). Redo twice to restore the original plan. After a new edit, import the file again to start over.*

## 2. Draw a street

Open **视角** at the bottom right and select **俯视** (top down). Zoom out enough to leave room for buildings on both sides of the street.

1. Press **G**. Choose **社区街道** (local street) and **单路段** (single segment). Leave **曲线** (curve) unchecked.
2. Click once on the left side of a flat patch. Move the pointer to the right without holding the button. Aim for roughly **250 metres** in the preview.
3. Click to place the other end. Click **结束绘制** (finish) or press **Esc** once. To add a bend, place another endpoint before you finish.

The road should stay in place when you move the pointer. If you see **轻点道路终点**, the game is still waiting for the endpoint. On a trackpad, use two separate taps.

[Road tool in motion](media/road.gif) · [Length and cost preview](media/tutorial-road.webp) · *These control examples were recorded in 0.3. The labels in this guide are from 0.9.*

## 3. Give the street a purpose

Press **B**. Paste a name into **搜索建筑或风格**, select the model card and move the preview beside the road. Click when **点击放置** appears. Replace the search text for the next building.

| Copy this name | Where to try it | At 1× scale |
| --- | --- | --- |
| **桂庭花苑** | Apartments along one side of the street | 305 homes |
| **市集大厅** | A covered market across the street | 76 jobs |
| **邻里卫生中心** | A clinic next to the homes | Service capacity of 1,450 |

If you see **地块占用道路**, move the preview away from the road. **与现有建筑重叠** means it overlaps another building. Press **R** to turn the preview by 15°. For a tight spot, switch **比例** to **0.8×**. This changes cost and capacity too. Set it back to **1×** for the next building.

Press **V** to return to selection. Click the apartments to see **就业可达性** (access to jobs). Open **数据图层 → 医疗覆盖** to see healthcare coverage. If you change your mind, undo or select **拆除** and click the building to remove it.

[Placing an apartment block](media/tutorial-housing.webp) · [Demolish and rebuild](media/rebuild.gif) · *Both examples show the 0.3 controls.*

## 4. See who moves in

Open **城市管理中心** (City Management) on the left.

| Tab | Find | What it tells you |
| --- | --- | --- |
| 人口住房 · Housing | 住房总容量 | How many homes are available |
| 产业 · Industry | 规划岗位 and 企业入驻岗位 | Jobs planned compared with jobs at firms that have moved in |
| 财政 · Budget | 年度财政结余 | What’s left after annual expenses |

Close the panel, click the year and select **1 年**. Check housing and employment again. Homes are ready the moment you build them. People decide whether to move in as the simulation advances. A single isolated street may attract very few residents.

For your next experiment, add a second market and run one more year. To try a different location from the same starting year, undo the simulation first, then undo the market.

## 5. Redesign the whole block

Import `Jiangwan-zone09.citylab` again. Undo **once**, leaving the original road.

1. Select **地块** (plot) and **住宅用地** (residential). Click five corners around a patch of land inside the bend, staying clear of the road.
2. Choose **按指标自动开发** (automatic development) and **自动组合** (automatic mix). Set **目标容积率** to **2.0**. That means aiming for 20,000 m² of floor space on 10,000 m² of land.
3. Try a **95 m** height limit (**建筑限高**), **44%** maximum footprint (**密度上限**) and **27%** minimum greenery (**绿地率下限**). Check **大街区预留内部通道** to allow internal paths on large blocks. Review the estimate, then click **应用地块规划**. Your boundary affects what will fit.

[![Two layouts on the same plot with different building heights and amounts of green space](media/09/compare-parcel.webp)](media/09/compare-parcel.jpg)

Import **`Jiangwan-zone08.citylab`** for the earlier layout. The comparison above uses each version’s original rendering. Both saves will use 0.9 lighting when you open them in this release.

## 6. Start a city in Hangzhou

Choose **新建城市 → 杭州**. Select **自然地形重建** for bare terrain. Keep **规划师引导** (planner guidance) and **无限资金** (unlimited funds) on. Name your city and click **开始规划**.

Click **查看候选区域** to see starter sites. Pick a flat area with room for a road out of town. Click **选择城市愿景**, choose a direction for the city and click **开始建设**. The planner suggests routes. You decide where to lay the roads.

[![A playable development concept along the Qiantang River in Hangzhou](media/09/city.webp)](media/09/city.jpg)

*For a head start, import `Hangzhou-Riverbanks.citylab` from the same folder. This is one possible plan on real terrain.*

Before you build your first river crossing, open **平行世界 → 建立平行方案**. Try one crossing near the old center and another near the new district. Pick the other plan under **对照方案**, choose a time span under **推演跨度**, then click **比较方案**. Compare commute time (**通勤时间**) and annual budget balance (**年度财政结余**).

## Controls

| Action | Mouse or Windows | Mac trackpad |
| --- | --- | --- |
| Pan | Left drag | Two-finger slide |
| Zoom | Wheel | Pinch or spread |
| Turn or tilt | Right drag horizontally or vertically | Shift + two-finger slide |
| Camera presets | 视角 | 俯视 top down · 鸟瞰 angled · 平视 street |
| Roads, buildings, select | G, B, V | Same |
| Rotate preview, finish road | R, Esc | Same |
| Undo, redo | Ctrl Z, Ctrl Shift Z | ⌘ Z, ⌘ Shift Z |
| Save | Ctrl S | ⌘ S |
| Pause or resume, hide tools | Space, H | Same |

If a shortcut types into a field, leave the search box or close the panel first. If two-finger sliding turns the camera, choose **平移** in **视角** to switch it back to panning.

## Share your save

Save your city and return to the main menu. Open **存档管理**, choose **导出存档** next to your city and send the exported `.citylab` file to a friend. They can open it through **导入存档** on either Mac or Windows. Each of you can now take the same starting city in a different direction.

[Download](README.en.md#download-and-play) · [Gallery](media/09/GALLERY.md) · [Report a problem](https://github.com/dushiye/CityLab-Releases/issues)
