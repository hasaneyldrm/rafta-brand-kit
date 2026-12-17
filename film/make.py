"""Renders the film frame by frame from film.html. Needs Playwright, Chrome, Pillow and ffmpeg.
python make.py stills OUT.png SECOND... | python make.py video (writes a silent film-silent.mp4)"""
import functools, http.server, os, shutil, subprocess, sys, tempfile, threading
from multiprocessing import Process
from pathlib import Path
from playwright.sync_api import sync_playwright
H=Path(__file__).resolve().parent; N=4; FPS=60; SURE=48.5
def serve():
    class Q(http.server.SimpleHTTPRequestHandler):
        def log_message(self,*_):pass
    s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory=str(H)));threading.Thread(target=s.serve_forever,daemon=True).start();return s.server_port
def ac(p,port):
    g=p.chromium.launch(channel='chrome').new_page(viewport={'width':1920,'height':1080});g.on('pageerror',lambda e:print('HATA',e));g.goto(f'http://127.0.0.1:{port}/film.html',timeout=400000);g.wait_for_function('window.ready',timeout=400000);return g
def parca(port,k,d,n):
    with sync_playwright() as p:
        g=ac(p,port)
        for f in range(k,n,N):g.evaluate('t=>seek(t)',f/FPS);g.screenshot(path=f'{d}/{f:05d}.jpg',type='jpeg',quality=96)
if __name__=='__main__':
    port=serve()
    if sys.argv[1]=='stills':
        from PIL import Image
        ts=[float(x) for x in sys.argv[3:]];w,h=640,360;s=Image.new('RGB',(4*(w+4),(len(ts)+3)//4*(h+4)),'#888')
        with sync_playwright() as p,tempfile.TemporaryDirectory() as d:
            g=ac(p,port)
            for i,t in enumerate(ts):g.evaluate('t=>seek(t)',t);g.screenshot(path=d+'/a.png');s.paste(Image.open(d+'/a.png').convert('RGB').resize((w,h),Image.LANCZOS),(i%4*(w+4),i//4*(h+4)))
        s.save(sys.argv[2])
    else:
        n=int(FPS*SURE);d=tempfile.mkdtemp();w=[Process(target=parca,args=(port,k,d,n)) for k in range(N)];[x.start() for x in w];[x.join() for x in w]
        got=len(os.listdir(d));print(got,'/',n);assert got==n
        subprocess.run(['ffmpeg','-v','error','-y','-framerate',str(FPS),'-i',d+'/%05d.jpg','-c:v','libx264','-preset','slow','-crf','15','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-vf','scale=in_color_matrix=bt601:in_range=full:out_color_matrix=bt709:out_range=tv:flags=accurate_rnd+full_chroma_int',str(H/'film-silent.mp4')],check=True)
        shutil.rmtree(d)
