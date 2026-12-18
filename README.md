# SFC Garage website

Source for [sfcgarage.com](https://sfcgarage.com): Simple Fun Cars.

- `index.html`, `calendar.html`, `about.html`, `404.html`: the published pages (generated; edit `_build/src/` instead)
- `data/calendar-data.js`: track calendar events and series list. Edit dates here; the calendar and home page read it.
- `workbench.html`: password page for the race data workbench (in testing, so it is not in the menu or sitemap). `assets/workbench.bin` is the tool itself, encrypted; it is built in a separate project, so don't edit it by hand. `assets/workbench-lock.js` unlocks it in the visitor's browser. It reuses this page's header and footer.
- `assets/`: logo, icons and shared styles
- `_build/`: page sources and `build.py`, which adds the shared header and footer (`python3 _build/build.py`)

Hosted free on GitHub Pages; the domain is registered at Squarespace.
