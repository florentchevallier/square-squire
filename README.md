# <img src="assets/logo-180.png" alt="" width="48" height="48" align="top"> The Square Squire

*A ride planner for [Squadrats](https://squadrats.com).*

A single-page web tool to plan rides for Squadrats: load your Squadrats export and some GPX routes, and see right away what each route would unlock — new tiles, a bigger yard, a bigger Übersquadrat, and which isolated clusters of tiles get connected.

**Use it online:** https://florentchevallier.github.io/square-squire/

Everything runs in your browser. No file is uploaded anywhere.

<table align="center"><tr>
<td align="center"><img src="assets/mascot.png" alt="The Square Squire, a squire in a cube-shaped helmet riding a bike" width="280"><br><sub>The Square Squire</sub></td>
<td align="center"><img src="assets/santa.png" alt="Santa Clus³ on a cargo bike full of snowy tiles" width="280"><br><sub>Santa Clus³, December edition</sub></td>
</tr></table>

## What it does

- **Reads a Squadrats export (KML)** and rebuilds your visited tiles at both levels: squadrats (zoom 14) and squadratinhos (zoom 17). The computed tile count, yard and Übersquadrat are checked against the values stored in the export.
- **Shows** visited tiles, the yard, the Übersquadrat and the **clusters** (the other groups of at least 5 complete squadrats or 12 complete squadratinhos), with their size, above an adjustable threshold.
- **Evaluates GPX routes** (tracks, routes or waypoints): for each route alone and for all checked routes together — new tiles, yard before → after, Übersquadrat before → after, and the clusters connected to the yard. Toggling a route recomputes everything instantly.
- **Finds bridges**: for each cluster, the cheapest set of tiles that would connect it to the yard, with its exact gain. Double-click a bridge to add its tiles to your plan.
- **Planning by click**: mark tiles as planned and see the gain immediately; export them as GPX waypoints.
- **Unreachable tiles**: with one or more [Wandrer](https://wandrer.earth) exports (KMZ) loaded, each unvisited tile near your visited area is checked for OSM ways open to bikes and, separately, to walkers. Bike and foot exports are told apart by their file name (*bike*, *cycling*, *velo*… / *foot*, *walk*, *run*, *hike*…), which you can correct in the list. Depending on what you plan — a **ride**, a **walk/run** or **any** activity — tiles are shown as *impossible* (no way at all), *uncertain* (a way only cuts a corner of the tile, less than 12 m by default, or only runs along its edge: the visit depends on a little GPS luck), *foot only* (reachable, but you will have to walk your bike) or *bike only*. Only tiles well inside the area where the exports actually contain ways are judged. You can override any tile by hand. Bridges never use impossible tiles and count uncertain ones (including foot-only tiles on a ride) three times.
- **Wandrer overlay**: displays one or several Wandrer exports, by category (untraveled, untraveled unpaved, traveled, boundaries).
- **Legend** on the map, which also turns each layer on and off.
- **Custom colours and opacity** for every layer.
- **Remembers your last session**: the names of the last files opened (and, on Chrome/Edge, a link to reopen them in one click) plus your settings, planned tiles and marks. File contents are never stored.

## How it works

- A tile is **complete** when its four neighbours (up, down, left, right) are visited.
- The **yard** is the largest connected group of complete tiles; the other groups are **clusters** when they have at least 5 complete squadrats or 12 complete squadratinhos (smaller groups are ignored).
- The **Übersquadrat** is the largest square made only of visited tiles.
- A **bridge** is found with a shortest-path search from a cluster to the yard, where the cost of a step is the number of unvisited tiles needed to make that step complete. Its gain is then recomputed exactly.

Apart from the impossible/uncertain marks, only tile geometry is taken into account: not roads, access rights or terrain.

## Run it locally

Download `index.html` and open it in a browser. Some map backgrounds (OpenStreetMap, CyclOSM) refuse pages opened as a local file; to use them, serve the folder:

```sh
python3 -m http.server 8000
```

then open http://localhost:8000/.

## Files it accepts

| File | Source | Use |
|---|---|---|
| `.kml` with `squadrats` / `squadratinhos` placemarks | Squadrats export | Visited tiles |
| `.gpx` | Any route planner or recorded activity | Routes to evaluate |
| `.kmz` (or `.kml`) | Wandrer export | Overlay and reachability |

## Built with

[Leaflet](https://leafletjs.com) and [JSZip](https://stuk.github.io/jszip/). Map backgrounds © OpenStreetMap contributors, CyclOSM, OpenTopoMap, Esri.

This project is not affiliated with Squadrats or Wandrer.

## Licence

MIT — see [LICENSE](LICENSE).
