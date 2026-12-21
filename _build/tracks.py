"""Track guide pages. Each guide is data in GUIDES; render_all() writes tracks.html and tracks/<slug>.html.
Map outlines come from OpenStreetMap raceway ways, chained into a loop in driving order (see tracks/chain.py).
Corner notes stay empty until Brian supplies them; empty notes hide the corner-by-corner text and show a 'coming soon' line."""
import json, math, os, html
HERE = os.path.dirname(os.path.abspath(__file__))
E = html.escape

GUIDES = [
 {
  'slug': 'hallett-ccw', 'track': 'Hallett Motor Racing Circuit', 'short': 'Hallett', 'cal': 'Hallett',
  'dir': 'Counter-clockwise', 'other_dir': 'Clockwise', 'place': 'Jennings, Oklahoma',
  'seq': 'tracks/hallett-seq.json', 'sf': (36.2206887, -96.5903679), 'pit': 'Pit Road', 'pitfile': 'tracks/hallett-pit.json',
  'photo': 'assets/about/miata-341.jpg', 'photo_alt': 'The red #341 Miata on track at Hallett',
  'title': 'Hallett Counter-Clockwise Track Guide | SFC Garage',
  'desc': 'A driver\'s guide to Hallett Motor Racing Circuit run counter-clockwise: corner-by-corner notes, track map, lap guide video, quick facts, first-visit tips for the paddock, and upcoming events at Hallett.',
  'intro': ('Hallett is my home track, tucked into the Osage Hills west of Tulsa. It\'s short, hilly and busy: 1.8 miles and 10 turns with more than 80 feet of elevation change. '
            'It runs in both directions, and each direction is its own track. This guide covers counter-clockwise, corner by corner.'),
  'facts': [('Length', '1.8 mi (2.9 km)'), ('Turns', '10'), ('Elevation change', '80+ ft'), ('Direction', 'Counter-clockwise (also runs clockwise)'),
            ('Opened', '1976'), ('Surface', 'Repaved January 2025'), ('Location', '59901 E. 5500 Rd, Jennings, OK 74038'),
            ('Nearest city', 'About 35 miles west of Tulsa'), ('Track radio', 'HMRC Radio 106.3 FM')],
  # corners in driving order for this direction: (number, name, notes)
  'ref_car': 'Notes from my lap guide video, driven in an NB Miata (close to a Spec Miata, with a little more power).',
  # corners in driving order for this direction: (number, notes). Drivers use numbers only at Hallett.
  'corners': [
   (1, "Stay all the way right down the front straight. Find a brake marker board you're comfortable with and work it forward. You should be using medium brake pressure. Use the curbing on the right as your turn-in reference and use all of the curbing on the left at the apex. Turn in too early and the car washes out on exit. The exit rolls over slightly: you can use all of the rumble strips, but be back on the pavement before they end."),
   (2, "Over the hill into the biggest braking zone on the track. Find a brake marker board you're comfortable with and work it forward. Brake hard and be patient. Don't run wide on entry, because there's no grip out there, and don't turn in too early either."),
   (3, "Hug the inside and get back to the power early for the run up the hill to 4."),
   (4, "The car goes light over the top. In a Miata it's just a lift, no brakes. There are pavement seams about a third of the way across; I straddle the inside one, a third to halfway across the track. The darker pavement is much grippier than the regular asphalt, so keep at least a couple of tires on it. Very late apex: clip the end of the curbing to set up 5. You give up exit here to get a better run out of 5."),
   (5, "Stay right on the dark, sticky pavement, then cut the apex hard, almost two tires in the grass, and get on the power early. The exit rolls off and there's a deep ditch on the outside that will damage the car, so don't drop a tire. Then it's full throttle down the hill to 6."),
   (6, "Use the curbing on the right as your brake and turn-in reference, and turn in a little early. A rise on the inside third of the track works like a roller coaster: it locks you into the curbing and shoots you out on exit. Get a good run down the short straight to 7."),
   (7, "A Miata could probably take it flat, but I usually take a small confidence lift to set the nose and get early rotation. Keep your right tires on the dark, sticky pavement. You can touch the curbing, but you don't need to."),
   (8, "A blind crest into a right-hander. You can hit the curbing hard and jump it, or go around it; both work, and I jump it in a soft car. For your first few laps, pick a reference out in the distance, like the billboards, until you get the feel of it."),
   (9, "Land from the jump and get hard on the brakes, in a straight line out toward the curbing on the left. Late apex and get on the power early. If the school's white boxes are painted on the track, they mark turn-in, apex and exit, so use them. You can't see the exit, but there's lots of room out there, and you can use the rumble strips."),
   (10, "Cross to the right side to set up, using the curbing as your brake and turn-in reference. Be really patient: turn in much later than you think, because it's a long-radius corner onto the front straight, and a late turn-in gets you back to full throttle sooner. The exit is slippery, so expect some understeer or oversteer. Track out to about the middle of the curbing, using the dark pavement as a guide."),
  ],
  'vibe': 'Very relaxed, with an almost family-like feel in the paddock.',
  'first': [
   ('Getting in', 'Everyone pays a gate fee at the entrance, drivers and guests alike. The amount depends on the event, so check your event page.'),
   ('Camping, power and showers', 'Primitive tent or van camping in the paddock is usually free with the gate fee. Paddock electric is $10 (20 amp), $15 (30 amp) or $25 (50 amp) per day, paid first at the tower before you plug in. Quiet time runs 10 PM to 7 AM. Call (918) 356-4814 to reserve a spot or raceport. Showers are inside and outside the main restroom area.'),
   ('Food', 'The Finish Line Cafe is on the first floor of the tower. Off site, there\'s Simple Simon\'s Pizza in Hallett and more choices in Mannford and Sand Springs.'),
   ('Fuel and parts', 'Fuel is sold at the track, from 93 octane up to race gas. The Hallett Race Shop on site does service, parts and tires: (918) 356-4816.'),
   ('Where to stay', 'If you\'d rather not camp, Cushing, Mannford and Sand Springs are the closest towns with lodging.'),
   ('Rules', 'Read Hallett\'s track rules before you go (linked below), and listen at the drivers\' meeting for pit-in and pit-out procedure for that event.'),
  ],
  'links': [('Hallett Motor Racing Circuit', 'https://www.hallettracing.net/'),
            ('Official track map (paddock and raceports)', 'https://www.hallettracing.net/track-information/track-information/track-map/'),
            ('Track rules (PDF)', 'https://www.hallettracing.net/wp-content/uploads/2025/02/Hallett_track_rules.pdf'),
            ('Camping and RV', 'https://www.hallettracing.net/track-information/track-information/camping/'),
            ('Visitor information', 'https://www.hallettracing.net/track-information/visit/'),
            ('Hallett video laps', 'https://www.hallettracing.net/track-information/video-laps/')],
  'badge_off': {9: -34, 8: -36},
  'station_off': {'3': 30},
  # corner stations: (label, OSM way name, fraction along the way in driving order, 'in' = infield side / 'out', description)
  'stations': [
   ('1', 'Deadhorse', 0.5, 'in', 'Apex of Turn 1'),
   ('2', 'Cimarron Straight', 0.5, 'in', 'Inside, halfway between Turns 1 and 2'),
   ('3', 'Coyote Corner', 0.85, 'in', 'Apex of Turn 2'),
   ('4', 'Dam', 0.08, 'in', 'Top of the hill, inside, on entry to Turn 4'),
   ('5', 'Bird', 0.5, 'in', 'Apex of Turn 5'),
   ('6', "Everybody's Favorite", 0.05, 'in', 'Inside, at the entry to Turn 6'),
   ('7', "Everybody's Favorite", 0.97, 'in', 'Inside, at the exit of Turn 6'),
   ('8', 'The Bad', 0.4, 'out', 'Top of the hill, outside, just before the apex of Turn 8'),
   ('9', 'The Ugly', 0.97, 'out', 'Outside, at the exit of Turn 9'),
   ('10', 'Martin House Straight', 0.85, 'in', 'Inside, right at pit entry, near the entry to Turn 10'),
   ('11', 'Richard Calhoun', 0.65, 'out', 'Outside, just past the apex of Turn 10'),
  ],
  'sf_station': 'The start/finish stand, inside the track at the start/finish line, is a flag station too.',
  'video': '9irc7gmkk7U',  # Broski's Lap Guide - Hallett CCW
 },
]

# Tracks Brian has raced, for the index page. Guide slugs are filled in as guides go live.
RACED = ['Hallett', 'High Plains Raceway', 'Eagles Canyon', 'MSR Houston', 'COTA', 'Road Atlanta', 'Heartland Park',
         'Charlotte ROVAL', 'Mid-Ohio', 'Ozarks', 'MSR Cresson', 'Daytona', 'St. Petersburg', 'Canadian Tire Motorsport Park', 'VIR', 'Indianapolis']


def _project(seq, extra=()):
    pts = [p for _, _, g in seq for p in g] + list(extra)
    lat0 = sum(p[0] for p in pts) / len(pts)
    k = math.cos(math.radians(lat0))
    xy = lambda p: (p[1] * k * 111320, -p[0] * 110540)  # metres, y down
    P = [xy(p) for p in pts]
    minx, maxx = min(x for x, _ in P), max(x for x, _ in P)
    miny, maxy = min(y for _, y in P), max(y for _, y in P)
    W, PAD = 760, 70
    s = (W - 2 * PAD) / max(maxx - minx, maxy - miny)
    H = (maxy - miny) * s + 2 * PAD
    Wd = (maxx - minx) * s + 2 * PAD
    f = lambda p: ((xy(p)[0] - minx) * s + PAD, (xy(p)[1] - miny) * s + PAD)
    return f, Wd, H


def track_svg(g):
    seq = json.load(open(os.path.join(HERE, g['seq'])))
    pit = json.load(open(os.path.join(HERE, g['pitfile']))) if g.get('pitfile') else []
    f, W, H = _project(seq)
    loop = []
    for _, _, pts in seq:
        for p in pts:
            q = f(p)
            if not loop or math.dist(loop[-1], q) > 0.01: loop.append(q)
    d = 'M' + ' L'.join(f'{x:.1f},{y:.1f}' for x, y in loop) + ' Z'
    pitd = ('M' + ' L'.join(f'{f(p)[0]:.1f},{f(p)[1]:.1f}' for p in pit)) if pit else ''
    # outside of the loop is to the right of travel for CCW, left for CW (screen coords, y down)
    sign = 1 if g['dir'].startswith('Counter') else -1
    badges = []
    for name, ref, pts in seq:
        if not ref: continue
        q = [f(p) for p in pts]
        L = [0]
        for i in range(1, len(q)): L.append(L[-1] + math.dist(q[i - 1], q[i]))
        half = L[-1] / 2
        i = next(i for i in range(1, len(q)) if L[i] >= half)
        mx, my = q[i - 1][0] + (q[i][0] - q[i - 1][0]) * ((half - L[i - 1]) / max(L[i] - L[i - 1], 1e-9)), q[i - 1][1] + (q[i][1] - q[i - 1][1]) * ((half - L[i - 1]) / max(L[i] - L[i - 1], 1e-9))
        dx, dy = q[-1][0] - q[0][0], q[-1][1] - q[0][1]
        n = math.hypot(dx, dy) or 1
        # right-hand normal in screen coords (y down) is (-dy, dx)
        nx, ny = -dy / n * sign, dx / n * sign
        off = g.get('badge_off', {}).get(int(ref), 34)
        bx, by = mx + nx * off, my + ny * off
        badges.append(f'<g class="tb"><line x1="{mx:.1f}" y1="{my:.1f}" x2="{bx:.1f}" y2="{by:.1f}"/><circle cx="{bx:.1f}" cy="{by:.1f}" r="17"/><text x="{bx:.1f}" y="{by + 6:.1f}">{ref}</text></g>')
    # corner stations: small black squares on the side of the track they sit
    stn = []
    for lab, way, fr, side, _ in g.get('stations', []):
        pts = [f(p) for n, _, gg in seq if n == way for p in gg]
        L = [0]
        for i in range(1, len(pts)): L.append(L[-1] + math.dist(pts[i - 1], pts[i]))
        t = L[-1] * fr
        i = max(1, next((i for i in range(1, len(pts)) if L[i] >= t), len(pts) - 1))
        u = (t - L[i - 1]) / max(L[i] - L[i - 1], 1e-9)
        mx, my = pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * u, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * u
        dx, dy = pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]
        n = math.hypot(dx, dy) or 1
        k = sign * (1 if side == 'out' else -1)
        off = g.get('station_off', {}).get(lab, 24)
        bx, by = mx + (-dy / n) * k * off, my + (dx / n) * k * off
        stn.append(f'<use href="#flag" x="{bx - 11:.1f}" y="{by - 14:.1f}" width="26" height="28"/>')
    # start/finish tick and direction arrow on the front straight
    sx, sy = f(g['sf'])
    fs = seq[0][2]
    a, b = f(fs[0]), f(fs[-1])
    dx, dy = b[0] - a[0], b[1] - a[1]; n = math.hypot(dx, dy); ux, uy = dx / n, dy / n
    px, py = -uy, ux
    sf = f'<line class="sf" x1="{sx - px * 16:.1f}" y1="{sy - py * 16:.1f}" x2="{sx + px * 16:.1f}" y2="{sy + py * 16:.1f}"/>'
    lx, ly = sx - px * 46 * sign, sy - py * 46 * sign
    sf += f'<use href="#chk" x="{lx - 11:.1f}" y="{ly - 14:.1f}" width="26" height="28"/><text class="lbl" x="{lx - 22:.1f}" y="{ly + 5:.1f}" style="text-anchor:end">S/F</text>'
    ax, ay = sx - ux * 60 + px * 30 * sign, sy - uy * 60 + py * 30 * sign
    tip = (ax + ux * 36, ay + uy * 36)
    arrow = (f'<g class="dir"><line x1="{ax:.1f}" y1="{ay:.1f}" x2="{tip[0]:.1f}" y2="{tip[1]:.1f}"/>'
             f'<path d="M{tip[0] + ux * 4:.1f},{tip[1] + uy * 4:.1f} L{tip[0] - ux * 10 + px * 7:.1f},{tip[1] - uy * 10 + py * 7:.1f} L{tip[0] - ux * 10 - px * 7:.1f},{tip[1] - uy * 10 - py * 7:.1f} Z"/></g>')
    return (f'<svg class="tmap" viewBox="0 0 {W:.0f} {H:.0f}" role="img" aria-labelledby="tmap-t"><title id="tmap-t">{E(g["track"])} map, {E(g["dir"].lower())}, with turn numbers</title>'
            f'<defs>{FLAG_DEFS}</defs><path class="edge" d="{d}"/><path class="road" d="{d}"/>' + (f'<path class="pit" d="{pitd}"/>' if pitd else '') +
            sf + arrow + ''.join(stn) + ''.join(badges) + '</svg>')


CSS = '''
.t-hero{background:var(--y)}
.t-hero .wrap{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:28px 56px;align-items:center}
.t-hero .kick{font:italic 800 20px "Barlow Condensed",sans-serif;text-transform:uppercase;letter-spacing:.04em}
.t-hero h1{font-size:clamp(40px,5.4vw,66px)}
.t-hero p{font-size:19px;max-width:56ch}
.t-hero img{width:100%;aspect-ratio:3/2;object-fit:cover;border-radius:16px;display:block}
.dirs{display:inline-flex;gap:6px;background:var(--k);border-radius:99px;padding:5px;margin-top:14px}
.dirs a,.dirs span{border-radius:99px;padding:6px 14px;font-weight:600;font-size:15px;text-decoration:none;color:#fff}
.dirs [aria-current]{background:var(--y);color:var(--k)}
.dirs span{opacity:.6}
.toc{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px}
.toc a{background:#fff;color:var(--k);text-decoration:none;font-weight:600;border-radius:99px;padding:6px 14px;font-size:15px}
.t h2{font-size:clamp(30px,3.6vw,42px);margin-bottom:12px}
.t .wrap>p{max-width:68ch}
.t.alt{background:#fff}
.facts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:0;padding:0}
.facts div{background:#fff;border:1px solid var(--line);border-radius:12px;padding:12px 16px}
.facts dt{font-size:13px;text-transform:uppercase;letter-spacing:.06em;color:var(--mute);font-weight:600}
.facts dd{margin:2px 0 0;font:800 22px/1.2 "Barlow Condensed",sans-serif}
.mapgrid{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);gap:24px 40px;align-items:start}
.mapbox{background:var(--paper);border-radius:16px;padding:12px}
@media(min-width:861px){.mapbox{position:sticky;top:16px}}
.tmap{width:100%;height:auto;display:block}
.tmap .edge{fill:none;stroke:var(--k);stroke-width:20;stroke-linejoin:round}
.tmap .road{fill:none;stroke:#6b6b68;stroke-width:12;stroke-linejoin:round}
.tmap .pit{fill:none;stroke:#9a978e;stroke-width:3;stroke-dasharray:6 5}
.tmap .sf{stroke:var(--red);stroke-width:6}
.tmap .lbl{font:800 18px "Barlow Condensed",sans-serif;fill:var(--red);text-anchor:middle}
.tmap .dir line{stroke:var(--k);stroke-width:4}
.tmap .dir path{fill:var(--k)}
.tmap .cs rect{fill:var(--k)}
.tmap .cs text{font:700 14px Barlow,sans-serif;fill:#fff;text-anchor:middle}
.tmap .sfs rect{fill:var(--red)}
.legend{display:flex;flex-wrap:wrap;gap:6px 18px;font-size:14px;margin:8px 4px 0}
.legend span{display:inline-flex;align-items:center;gap:6px}
.legend .ic{margin:0}
.legend i{display:inline-block;width:16px;height:16px;border-radius:50%;background:var(--y);border:2px solid var(--k)}
.legend i.sq{border-radius:3px;background:var(--k)}
.legend i.rd{border-radius:3px;background:var(--red);border-color:var(--red)}
.stations{list-style:none;padding:0;margin:8px 0 0;font-size:15px;columns:2;column-gap:24px}
.stations li{break-inside:avoid;margin-bottom:6px;display:flex;gap:8px}
.ic{flex:0 0 18px;width:18px;height:20px;margin-top:2px}
.vibe{background:var(--k);color:#fff;border-radius:14px;padding:16px 20px;margin:16px 0 0;max-width:880px;font-size:18px}
.vibe b{color:var(--y);font:italic 800 22px "Barlow Condensed",sans-serif;text-transform:uppercase;margin-right:8px}
@media(max-width:600px){.stations{columns:1}}
.tmap .tb line{stroke:var(--k);stroke-width:2}
.tmap .tb circle{fill:var(--y);stroke:var(--k);stroke-width:3}
.tmap .tb text{font:800 19px "Barlow Condensed",sans-serif;text-anchor:middle;fill:var(--k)}
.mapnote{font-size:13px;color:var(--mute);margin:8px 4px 0}
.corners{list-style:none;padding:0;margin:0;display:grid;gap:8px}
.corners li{display:grid;grid-template-columns:40px 1fr;gap:12px;align-items:start;background:#fff;border:1px solid var(--line);border-radius:12px;padding:10px 14px}
.t.alt .corners li{background:var(--paper)}
.corners .n{width:36px;height:36px;border-radius:50%;background:var(--y);border:3px solid var(--k);display:grid;place-items:center;font:800 18px "Barlow Condensed",sans-serif}
.corners b{font:800 21px/1.1 "Barlow Condensed",sans-serif;display:block;margin-top:5px}
.corners p{margin:4px 0 0;font-size:16px}
.straights{font-size:15px;color:var(--mute);margin-top:12px}
.soon{background:var(--k);color:#fff;border-radius:12px;padding:14px 18px;margin-top:14px;font-size:16px}
.soon b{color:var(--y)}
.tips{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
.tips div{background:#fff;border:1px solid var(--line);border-radius:14px;padding:16px 20px}
.t.alt .tips div{background:var(--paper)}
.tips h3{font-size:23px;margin-bottom:6px}
.tips p{margin:0;font-size:16px}
.links{columns:2;column-gap:32px;padding-left:20px;margin:16px 0 0}
.links li{margin-bottom:6px}
.vid{aspect-ratio:16/9;width:100%;max-width:880px;border:0;border-radius:14px;display:block}
.evs{display:grid;gap:8px;max-width:880px}
.evs div.e{display:grid;grid-template-columns:150px 1fr auto;gap:12px;align-items:center;background:#fff;border:1px solid var(--line);border-left:6px solid var(--k);border-radius:10px;padding:10px 14px;text-decoration:none}
.evs .d{font:800 19px "Barlow Condensed",sans-serif}
.evs .ty{font-size:13px;font-weight:600;background:var(--paper);border-radius:99px;padding:3px 10px}
.evs .nt{display:block;font-size:14px;color:var(--mute)}
.cta{background:var(--k);color:#fff}
.cta .wrap{display:flex;flex-wrap:wrap;gap:20px 40px;align-items:center;justify-content:space-between}
.cta h2{color:var(--y);font-size:clamp(28px,3.4vw,40px)}
.cta p{max-width:60ch}
.cta .btn{background:var(--y);color:var(--k);border-color:var(--y)}
.cta .btn.alt{background:transparent;color:var(--y)}
@media(max-width:860px){.t-hero .wrap,.mapgrid{grid-template-columns:minmax(0,1fr)}.facts{grid-template-columns:repeat(2,minmax(0,1fr))}.tips{grid-template-columns:minmax(0,1fr)}.links{columns:1}.evs div.e{grid-template-columns:1fr auto}.evs .d{grid-column:1/-1}}
@media(min-width:861px) and (max-width:1100px){.tips{grid-template-columns:repeat(2,minmax(0,1fr))}}
'''


FLAG_DEFS = ('<symbol id="flag" viewBox="0 0 20 22"><rect x="1" y="1" width="2.6" height="20.5" rx="1" fill="#141414"/><path d="M3.4 2h14.2l-3.4 4.6 3.4 4.6H3.4z" fill="#F07A1A" stroke="#141414" stroke-width="1.4" stroke-linejoin="round"/></symbol>'
             '<symbol id="chk" viewBox="0 0 20 22"><rect x="1" y="1" width="2.6" height="20.5" rx="1" fill="#141414"/><rect x="3.4" y="2" width="14.4" height="9.6" fill="#fff" stroke="#141414" stroke-width="1.4"/>'
             '<path d="M3.4 2h3.6v3.2H3.4zM10.6 2h3.6v3.2h-3.6zM7 5.2h3.6v3.2H7zM14.2 5.2h3.6v3.2h-3.6zM3.4 8.4h3.6v3.2H3.4zM10.6 8.4h3.6v3.2h-3.6z" fill="#141414"/></symbol>')


def icon(k):
    return f'<svg class="ic" viewBox="0 0 20 22" aria-hidden="true">{FLAG_DEFS.split("</symbol>")[0 if k == "flag" else 1].split(">", 1)[1]}</svg>'


def guide_page(g):
    has_notes = any(n for _, n in g['corners'])
    facts = ''.join(f'<div><dt>{E(k)}</dt><dd>{E(v)}</dd></div>' for k, v in g['facts'])
    corners = ''.join(f'<li><span class="n">{n}</span><div><b>Turn {n}</b>' + (f'<p>{E(note)}</p>' if note else '') + '</div></li>' for n, note in g['corners'])
    soon = '' if has_notes else ('<div class="soon"><b>Corner-by-corner notes are coming soon.</b> I\'m writing up braking points, lines and the mistakes I see most, one corner at a time. '
                                 'Want them sooner? <a href="../coaching.html" style="color:var(--y)">Book a coaching day</a> and I\'ll walk the track with you.</div>')
    legend = ('<div class="legend"><span><i></i>Turn</span>' + (f'<span>{icon("flag")}Corner station</span><span>{icon("chk")}Start/finish stand (also flagged)</span>' if g.get('stations') else '') + '</div>')
    stations = ('<h3 style="font-size:24px;margin-top:22px">Corner stations</h3><p style="font-size:15px;margin:4px 0 0">Know where to look for flags before you go out. The stations are the same in both directions.</p><ul class="stations">'
                + ''.join(f'<li>{icon("flag")}<span>{E(d)}</span></li>' for l, _, _, _, d in g['stations'])
                + (f'<li>{icon("chk")}<span>{E(g.get("sf_station",""))}</span></li>' if g.get('sf_station') else '') + '</ul>') if g.get('stations') else ''
    tips = ''.join(f'<div><h3>{E(h)}</h3><p>{E(p)}</p></div>' for h, p in g['first'])
    links = ''.join(f'<li><a href="{E(u)}" rel="noopener">{E(t)}</a></li>' for t, u in g['links'])
    other = f'<span title="Coming soon">{E(g["other_dir"])} (soon)</span>'
    vid = (f'<section class="t alt band" id="video"><div class="wrap"><h2>Watch the lap guide</h2><p style="margin-bottom:16px">The same lap on video, with my commentary corner by corner. In the video I call out the brake boards I use in my car. Don&#39;t start there: pick a marker you&#39;re comfortable with and work it forward.</p><iframe class="vid" src="https://www.youtube-nocookie.com/embed/{E(g["video"])}" title="Lap guide: {E(g["short"])} {E(g["dir"].lower())}" loading="lazy" allow="encrypted-media; picture-in-picture" allowfullscreen></iframe></div></section>') if g['video'] else ''
    toc = ['<a href="#map">Turn by turn</a>'] + (['<a href="#video">Video</a>'] if g['video'] else []) + ['<a href="#facts">Quick facts</a>', '<a href="#first">First time here</a>', '<a href="#events">Upcoming events</a>']
    return f'''<!DOCTYPE html>
<html lang="en">
<head>
{{{{HEAD}}}}
<title>{E(g['title'])}</title>
<meta name="description" content="{E(g['desc'])}">
<style>{CSS}</style>
</head>
<body>
{{{{NAV:tracks}}}}
<main>
<section class="t-hero band">
 <div class="wrap">
  <div>
   <p class="kick"><a href="../tracks.html" style="text-decoration:none">Track guides</a> / {E(g['place'])}</p>
   <h1>{E(g['track'])}</h1>
   <div class="dirs" aria-label="Direction"><a aria-current="page" href="{E(g['slug'])}.html">{E(g['dir'])}</a>{other}</div>
   <p style="margin-top:16px">{E(g['intro'])}</p>
   <nav class="toc" aria-label="On this page">{''.join(toc)}</nav>
  </div>
  <img src="../{E(g['photo'])}" alt="{E(g['photo_alt'])}">
 </div>
</section>

<section class="t band" id="map">
 <div class="wrap mapgrid">
  <div class="mapbox">{track_svg(g)}<p class="mapnote">Drawn from <a href="https://www.openstreetmap.org/copyright" rel="noopener">© OpenStreetMap contributors</a> data. North is up; the arrow shows the direction of travel and the dashed line is pit lane.{' Flag stations are in the same places in both directions.' if g.get('stations') else ''}</p>{legend}</div>
  <div>
   <h2>The lap, turn by turn</h2>
   <p class="straights" style="margin:-4px 0 12px">{E(g.get('ref_car',''))}</p>
   <ol class="corners">{corners}</ol>
   {soon}
  </div>
 </div>
</section>

{vid}
<section class="t{'' if g['video'] else ' alt'} band" id="facts">
 <div class="wrap">
  <h2>Quick facts</h2>
  <dl class="facts">{facts}</dl>
 </div>
</section>

<section class="t{' alt' if g['video'] else ''} band" id="first">
 <div class="wrap">
  <h2>First time at {E(g['short'])}?</h2>
  <p>The practical stuff for a first visit. Details change, so check with the track or your event organizer before you go. New to track days altogether? Start with <a href="../first-track-day.html">my first track day guide</a>.</p>
  {(f'<p class="vibe"><b>The vibe</b>{E(g["vibe"])}</p>') if g.get('vibe') else ''}
  <div class="tips" style="margin-top:16px">{tips}</div>
  <h3 style="font-size:24px;margin-top:26px">Useful links</h3>
  <ul class="links">{links}</ul>
 </div>
</section>
<section class="t{'' if g['video'] else ' alt'} band" id="events">
 <div class="wrap">
  <h2>Upcoming events at {E(g['short'])}</h2>
  <p>From the <a href="../calendar.html">SFC Garage track calendar</a>. The calendar doesn't track direction, so check each event for which way it runs.</p>
  <div class="evs" id="evs"><p>Loading events…</p></div>
 </div>
</section>

<section class="cta band">
 <div class="wrap">
  <div><h2>Want help getting around {E(g['short'])}?</h2><p>I coach at track days and race weekends here. We'll walk the track, make a plan for each session and go through your data and video between sessions.</p></div>
  <div style="display:flex;gap:12px;flex-wrap:wrap"><a class="btn" href="../coaching.html">Request coaching</a><a class="btn alt" href="../tracks.html">All track guides</a></div>
 </div>
</section>
</main>
{{{{FOOT}}}}
<script src="../data/calendar-data.js"></script>
<script>
(function(){{
 var box=document.getElementById("evs"),S=window.SFC;
 if(!S){{box.innerHTML='<p>See the <a href="../calendar.html">calendar</a>.</p>';return}}
 var t=new Date(),today=t.getFullYear()+"-"+String(t.getMonth()+1).padStart(2,"0")+"-"+String(t.getDate()).padStart(2,"0");
 var M=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
 function fd(s){{var p=s.split("-");return M[+p[1]-1]+" "+(+p[2])}}
 function esc(s){{return String(s).replace(/[&<>"]/g,function(c){{return{{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}}[c]}})}}
 var L=S.DATA.trim().split("\\n").map(function(l){{var a=l.split("|");return{{s:a[0],e:a[1]||a[0],sr:a[2].split("+").join(" + "),tr:a[3],ty:a[4].split("+").join(" + "),nt:a[6]||""}}}}).filter(function(e){{return e.tr==={json.dumps(g['cal'])}&&e.e>=today}}).sort(function(a,b){{return a.s<b.s?-1:1}});
 if(!L.length){{box.innerHTML='<p>Nothing on the calendar right now. Check back soon.</p>';return}}
 box.innerHTML=L.slice(0,12).map(function(e){{var y=e.s.slice(0,4);return '<div class="e"><span class="d">'+fd(e.s)+(e.e!==e.s?"–"+(e.e.slice(5,7)===e.s.slice(5,7)?(+e.e.slice(8)):fd(e.e)):"")+", "+y+'</span><span><b title="'+esc(e.sr.split(" + ").map(function(x){{return (S.FULL&&S.FULL[x])||x}}).join(" + "))+'">'+esc(e.sr)+'</b><span class="nt">'+esc(e.nt)+'</span></span><span class="ty">'+esc(e.ty)+'</span></div>'}}).join("")+(L.length>12?'<p><a href="../calendar.html">See all '+L.length+' events</a></p>':"");
}})();
</script>
</body>
</html>
'''


def index_page():
    live = {g['cal']: g for g in GUIDES}
    cards = []
    for g in GUIDES:
        cards.append(f'<a class="tg live" href="tracks/{E(g["slug"])}.html"><span class="st">Guide</span><b>{E(g["track"])}</b><span>{E(g["dir"])} · {E(g["place"])}</span></a>')
    rest = [t + (' (' + g['other_dir'].lower() + ')' if t in live else '') for t in RACED]
    soon = ''.join(f'<li>{E(t)}</li>' for t in rest)
    return f'''<!DOCTYPE html>
<html lang="en">
<head>
{{{{HEAD}}}}
<title>Track Guides | SFC Garage</title>
<meta name="description" content="Driver's guides to the tracks I race: maps with turn numbers, quick facts, first-visit tips and upcoming events at each track.">
<style>
.ti{{background:var(--y)}}
.ti h1{{font-size:clamp(40px,5.4vw,66px)}}
.ti p{{font-size:19px;max-width:60ch}}
.tgs{{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}}
.tg{{display:block;background:#fff;border:1px solid var(--line);border-radius:14px;padding:18px 20px;text-decoration:none}}
.tg.live{{border:3px solid var(--k)}}
.tg.live:hover{{background:var(--y)}}
.tg b{{display:block;font:800 28px/1.1 "Barlow Condensed",sans-serif;margin:6px 0 4px}}
.tg .st{{display:inline-block;background:var(--k);color:var(--y);font-weight:600;font-size:13px;border-radius:99px;padding:3px 10px}}
.soonlist{{columns:3;column-gap:28px;padding-left:20px}}
.soonlist li{{margin-bottom:4px}}
@media(max-width:860px){{.tgs{{grid-template-columns:minmax(0,1fr)}}.soonlist{{columns:2}}}}
</style>
</head>
<body>
{{{{NAV:tracks}}}}
<main>
<section class="ti band"><div class="wrap">
 <h1>Track guides</h1>
 <p>Notes on the tracks I race: a map with turn numbers, quick facts, what to know for your first visit and what's coming up at each one. I'm adding them one track (and one direction) at a time, starting with my home track.</p>
</div></section>
<section class="band"><div class="wrap">
 <div class="tgs">{''.join(cards)}</div>
 <h2 style="font-size:clamp(28px,3.4vw,40px);margin:36px 0 10px">Coming soon</h2>
 <p>Other tracks and directions I've raced:</p>
 <ul class="soonlist">{soon}</ul>
 <p style="margin-top:20px">Heading to a track that isn't here yet? <a href="coaching.html">Ask me about it</a>.</p>
</div></section>
</main>
{{{{FOOT}}}}
</body>
</html>
'''


def guide_links():
    """{calendar track name: guide path} for the calendar and About page."""
    return {g['cal']: f"tracks/{g['slug']}.html" for g in GUIDES}


def sources():
    """Return {output_path: html} for build.py to run through its normal template pass."""
    out = {'tracks.html': index_page()}
    for g in GUIDES:
        out[f'tracks/{g["slug"]}.html'] = guide_page(g)
    return out
