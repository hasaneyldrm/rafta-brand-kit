"""Logo PNGs, app icon, templates and social images. Run from the repo root: python kit/build/export.py (needs Playwright and Chrome)"""
import functools,glob,http.server,os,threading
from playwright.sync_api import sync_playwright
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*_):pass
s=http.server.ThreadingHTTPServer(('127.0.0.1',0),Q);threading.Thread(target=s.serve_forever,daemon=True).start();U=f'http://127.0.0.1:{s.server_port}/'
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome');g=b.new_page(viewport={'width':2400,'height':1400})
    for f in sorted(glob.glob('kit/logo/svg/*.svg')):
        g.goto(U+'kit/build/blank.html');ad=os.path.basename(f)[:-4];h=1024 if 'icon' in ad else 800
        g.set_content(f'<base href="{U}"><body style="margin:0;background:none"><img src="{f}" style="height:{h}px;display:block">');g.wait_for_timeout(250);e=g.locator('img');e.screenshot(path=f'kit/logo/png/{ad}.png',omit_background=True)
        if ad=='rafta-icon-square':g.evaluate("document.querySelector('img').style.height='512px'");e.screenshot(path='img/ikon.png')
    for ad,k in(('post',1),('story',1),('poster',2),('cover',2)):
        q=b.new_page(viewport={'width':1600,'height':2400},device_scale_factor=k);q.goto(U+'kit/build/templates.html');q.wait_for_timeout(900);q.locator('#'+ad).screenshot(path=f'kit/templates/rafta-{ad}.png')
    import os as o;o.makedirs('kit/social',exist_ok=True)
    q=b.new_page(viewport={'width':1600,'height':900},device_scale_factor=2);q.goto(U+'kit/build/social.html');q.wait_for_timeout(1200)
    for i,ad in enumerate(('logo','type','color-spacing','characters-components'),1):q.locator(f'#s{i}').screenshot(path=f'kit/social/rafta-{i}-{ad}.png')
