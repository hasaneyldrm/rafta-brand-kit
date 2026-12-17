"""Captures the app screens at 390 x 844, 3x. Run from the rafta folder."""
import functools,http.server,threading
from playwright.sync_api import sync_playwright
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*_):pass
s=http.server.ThreadingHTTPServer(('127.0.0.1',0),Q);threading.Thread(target=s.serve_forever,daemon=True).start();U=f'http://127.0.0.1:{s.server_port}/app/index.html?cerceve'
with sync_playwright() as p:
    g=p.chromium.launch(channel='chrome').new_page(viewport={'width':390,'height':844},device_scale_factor=3,reduced_motion='reduce')
    g.add_init_script("const D=Date,f=new D('2026-12-17T14:00:00').getTime();Date=class extends D{constructor(...a){a.length?super(...a):super(f)}static now(){return f}}")
    cek=lambda n:(g.wait_for_timeout(700),g.screenshot(path=f'kit/screens/{n}.png'))
    git=lambda h:g.evaluate('h=>location.hash=h',h)
    g.goto(U+'#ara');cek('1-search')
    g.fill('#q','carriage');cek('2-result')
    git('kitap/araba');cek('3-book')
    g.click('[data-ayirt]');g.wait_for_timeout(500);g.evaluate("document.querySelector('.kod .no').textContent='RF-4812'");cek('4-reserved')
    git('sahaflar');cek('5-shops');git('ilanlar');cek('6-wanted')
