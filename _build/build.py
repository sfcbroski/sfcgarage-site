import os
HERE=os.path.dirname(os.path.abspath(__file__))
HEAD='''<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#141414">
<link rel="icon" type="image/png" sizes="32x32" href="assets/favicon-32.png">
<link rel="apple-touch-icon" href="assets/apple-touch-icon.png">
<meta property="og:site_name" content="SFC Garage">
<meta property="og:image" content="https://sfcgarage.com/assets/icon-512.png">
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
    items=[('home','index.html','Home'),('calendar','calendar.html','Track calendar'),*([('coaching','coaching.html','Coaching')] if COACH_READY else []),('about','about.html','About')]
    links=''.join(f'<a href="{h}"{" aria-current=\"page\"" if k==cur else ""}>{t}</a>' for k,h,t in items)
    return f'<header class="site-head"><div class="wrap"><a class="logo" href="index.html" aria-label="SFC Garage home"><img src="assets/logo-reversed.svg" alt="SFC Garage"></a><nav class="site-nav" aria-label="Main">{links}</nav></div></header>'
FOOT=f'''<footer class="site-foot"><div class="wrap">
<div><img src="assets/logo-reversed.svg" alt="SFC Garage"><p>Simple Fun Cars. Grassroots racing help for club racers and new track drivers, from someone who wrenches and races his own cars.</p><p>Now booking one-on-one coaching.{{{{IF_COACH}}}} <a href="coaching.html" style="color:var(--y)">Request coaching</a>.{{{{/IF_COACH}}}} Trackside support coming later.</p></div>
<div><p style="color:#fff;font-weight:600;margin-bottom:10px">Follow @sfcbroski</p><div class="socials">{SOCIALS}</div></div>
</div></footer>'''
for f in os.listdir(os.path.join(HERE,'src')):
    if f=='coaching.html' and not COACH_READY: continue
    s=open(os.path.join(HERE,'src',f)).read()
    for k in ['home','calendar','coaching','about','none']:
        s=s.replace('{{NAV:'+k+'}}',nav(k))
    s=s.replace('{{FOOT}}',FOOT)
    s=_re.sub(r'\{\{IF_COACH\}\}(.*?)\{\{/IF_COACH\}\}',lambda m:m.group(1) if COACH_READY else '',s,flags=_re.S)
    s=_re.sub(r'\{\{IF_NOCOACH\}\}(.*?)\{\{/IF_NOCOACH\}\}',lambda m:'' if COACH_READY else m.group(1),s,flags=_re.S)
    s=s.replace('{{FORM_ENDPOINT}}',FORM_ENDPOINT).replace('{{HEAD}}',HEAD).replace('{{FOOT}}',FOOT).replace('{{SOCIALS}}',SOCIALS)
    assert '{{' not in s.replace('{{p.','').replace('{{ ',''), f
    open(os.path.join(HERE,'..',f),'w').write(s)
print('built',os.listdir(os.path.join(HERE,'src')))
