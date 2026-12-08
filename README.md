# The Square Squire

*A ride planner for [Squadrats](https://squadrats.com).*

A single-page web tool to plan rides for Squadrats: load your Squadrats export and some GPX routes, and see right away what each route would unlock — new tiles, a bigger yard, a bigger Übersquadrat, and which isolated groups of tiles get connected.

**Use it online:** https://florentchevallier.github.io/square-squire/

Everything runs in your browser. No file is uploaded anywhere.

## What it does

- **Reads a Squadrats export (KML)** and rebuilds your visited tiles at both levels: squadrats (zoom 14) and squadratinhos (zoom 17). The computed tile count, yard and Übersquadrat are checked against the values stored in the export.
- **Shows** visited tiles, the yard, the Übersquadrat and the **secondary groups** (other groups of complete tiles), with their size, above an adjustable threshold.
- **Evaluates GPX routes** (tracks, routes or waypoints): for each route alone and for all checked routes together — new tiles, yard before → after, Übersquadrat before → after, and the groups connected to the yard. Toggling a route recomputes everything instantly.
- **Finds bridges**: for each secondary group, the cheapest set of tiles that would connect it to the yard, with its exact gain. Double-click a bridge to add its tiles to your plan.
- **Planning by click**: mark tiles as planned and see the gain immediately; export them as GPX waypoints.
- **Unreachable tiles**: with one or more [Wandrer](https://wandrer.earth) exports (KMZ) loaded, tiles with no OSM way open to bikes or walkers are marked *impossible* (only well inside the area where the export actually contains ways), and tiles with only a few metres of way (or a way running along their edge) are marked *difficult*. You can override any tile by hand. Bridges never use impossible tiles and penalise difficult ones.
- **Wandrer overlay**: displays one or several Wandrer exports, by category (untraveled, untraveled unpaved, traveled, boundaries).
- **Legend** on the map, which also turns each layer on and off.
- **Custom colours and opacity** for every layer.
- **Remembers your last session**: the names of the last files opened (and, on Chrome/Edge, a link to reopen them in one click) plus your settings, planned tiles and marks. File contents are never stored.

## How it works

- A tile is **complete** when its four neighbours (up, down, left, right) are visited.
- The **yard** is the largest connected group of complete tiles; the other groups are **secondary groups**.
- The **Übersquadrat** is the largest square made only of visited tiles.
- A **bridge** is found with a shortest-path search from a secondary group to the yard, where the cost of a step is the number of unvisited tiles needed to make that step complete. Its gain is then recomputed exactly.

Apart from the impossible/difficult marks, only tile geometry is taken into account: not roads, access rights or terrain.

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
