import os
HERE=os.path.dirname(os.path.abspath(__file__))
HEAD='''<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#141414">
<link rel="icon" type="image/png" sizes="32x32" href="assets/favicon-32.png">
<link rel="apple-touch-icon" href="assets/apple-touch-icon.png">
<meta property="og:site_name" content="SFC Garage">
<script data-goatcounter="https://sfcgarage.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:ital,wght@0,600;0,800;1,800&family=Barlow:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/site.css">'''
IG='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>'
TT='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5"/><path d="M14 3c.5 2.8 2.4 4.6 5 4.8"/></svg>'
YT='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10 9.5v5l4.5-2.5z" fill="currentColor"/></svg>'
SOCIALS=(f'<a href="https://www.instagram.com/sfcbroski/" rel="noopener">{IG}Instagram</a>'
         f'<a href="https://www.tiktok.com/@sfcbroski" rel="noopener">{TT}TikTok</a>'
         f'<a href="https://www.youtube.com/@sfcbroski" rel="noopener">{YT}YouTube</a>')
FORM_ENDPOINT='https://formspree.io/f/mjywnwby'  # Formspree form endpoint for the coaching interest list
COACH_READY='REPLACE_ME' not in FORM_ENDPOINT
import re as _re
def nav(cur):
    items=[('home','index.html','Home'),('calendar','calendar.html','<span class="nl">Track c</span><span class="ns">C</span>alendar'),*([('coaching','coaching.html','Coaching')] if COACH_READY else []),('tracks','tracks.html','<span class="nl">Track guides</span><span class="ns">Tracks</span>'),('about','about.html','About')]
    links=''.join(f'<a href="{h}"{" class=\"nh\"" if k=="home" else ""}{" aria-current=\"page\"" if k==cur else ""}>{t}</a>' for k,h,t in items)
    return f'<header class="site-head"><div class="wrap"><a class="logo" href="index.html" aria-label="SFC Garage home"><img src="assets/logo-reversed.svg" alt="SFC Garage"></a><nav class="site-nav" aria-label="Main">{links}</nav></div></header>'
FOOT=f'''<footer class="site-foot"><div class="wrap">
<div><img src="assets/logo-reversed.svg" alt="SFC Garage"><p>Simple Fun Cars. Grassroots racing help for club racers and new track drivers, from someone who wrenches and races his own cars.</p><p><a href="first-track-day.html" style="color:var(--y)">New to track days? Start here</a>.</p><p>Now booking one-on-one coaching.{{{{IF_COACH}}}} <a href="coaching.html" style="color:var(--y)">Request coaching</a>.{{{{/IF_COACH}}}} Trackside support coming later.</p><p><a href="mailto:brian@sfcgarage.com" style="color:var(--y)">brian@sfcgarage.com</a></p></div>
<div><p style="color:#fff;font-weight:600;margin-bottom:10px">Follow @sfcbroski</p><div class="socials">{SOCIALS}</div></div>
</div></footer>'''
SITE='https://sfcgarage.com/'
OGIMG={'index.html':'og-home','calendar.html':'og-calendar','about.html':'og-about','coaching.html':'og-coaching','first-track-day.html':'og-first-track-day'}
def add_meta(f,s):
    if f not in OGIMG: return s
    t=_re.search(r'<title>(.*?)</title>',s).group(1); d=_re.search(r'<meta name="description" content="(.*?)"',s).group(1)
    url=SITE+('' if f=='index.html' else f)
    m=(f'<link rel="canonical" href="{url}">\n<meta property="og:type" content="website">\n<meta property="og:url" content="{url}">\n'
       f'<meta property="og:title" content="{t}">\n<meta property="og:description" content="{d}">\n'
       f'<meta property="og:image" content="{SITE}assets/{OGIMG[f]}.jpg">\n<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n'
       f'<meta property="og:image:alt" content="{t}">\n<meta name="twitter:card" content="summary_large_image">\n')
    return s.replace('</head>',m+'</head>',1)
PAGES=[]
import sys,json as _json; sys.path.insert(0,HERE)
import tracks as _tracks
GUIDES_JSON=_json.dumps(_tracks.guide_links())
def rel(x,up):
    return _re.sub(r'(href|src)="(?!https?:|#|mailto:|/|\.\./|data:)',r'\1="'+up,x) if up else x
def render(f,s):
    up='../'*f.count('/')
    for k in ['home','calendar','coaching','about','tracks','none']:
        s=s.replace('{{NAV:'+k+'}}',rel(nav(k),up))
    s=_re.sub(r'\{\{IF_COACH\}\}(.*?)\{\{/IF_COACH\}\}',lambda m:m.group(1) if COACH_READY else '',s,flags=_re.S)
    s=_re.sub(r'\{\{IF_NOCOACH\}\}(.*?)\{\{/IF_NOCOACH\}\}',lambda m:'' if COACH_READY else m.group(1),s,flags=_re.S)
    foot=_re.sub(r'\{\{IF_COACH\}\}(.*?)\{\{/IF_COACH\}\}',lambda m:m.group(1) if COACH_READY else '',FOOT,flags=_re.S)
    s=s.replace('{{FOOT}}',rel(foot,up))
    s=s.replace('{{FORM_ENDPOINT}}',FORM_ENDPOINT).replace('{{HEAD}}',rel(HEAD,up)).replace('{{SOCIALS}}',SOCIALS).replace('{{GUIDES}}',GUIDES_JSON)
    s=add_meta(f,s)
    assert '{{' not in s.replace('{{p.','').replace('{{ ',''), f
    p=os.path.join(HERE,'..',f); os.makedirs(os.path.dirname(p),exist_ok=True)
    open(p,'w').write(s)
    if f in OGIMG: PAGES.append(f)
for f in os.listdir(os.path.join(HERE,'src')):
    if f=='coaching.html' and not COACH_READY: continue
    render(f,open(os.path.join(HERE,'src',f)).read())
for f,s in _tracks.sources().items():
    OGIMG.setdefault(f,'og-tracks'); render(f,s)
print('built',os.listdir(os.path.join(HERE,'src')))
import datetime as _dt
_today=_dt.date.today().isoformat()
_order=['index.html','calendar.html','coaching.html','first-track-day.html','tracks.html',*[f for f in PAGES if f.startswith('tracks/')],'about.html']
_sm=''.join(f'<url><loc>{SITE}{"" if f=="index.html" else f}</loc><lastmod>{_today}</lastmod></url>' for f in _order if f in PAGES)
open(os.path.join(HERE,'..','sitemap.xml'),'w').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+_sm+'</urlset>\n')
open(os.path.join(HERE,'..','robots.txt'),'w').write('User-agent: *\nAllow: /\n\nSitemap: '+SITE+'sitemap.xml\n')
