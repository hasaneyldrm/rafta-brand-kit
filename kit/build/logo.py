"""Vektör logolar: kedi çizimden izlenir (potrace), yazı Gabarito'nun kendi eğrileridir.
uv run --with fonttools,brotli,numpy,pillow,scipy python kit/build/logo.py   (rafta klasöründen)"""
import re,subprocess,tempfile,os,numpy as np
from PIL import Image,ImageFilter
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
INK='#171716';KIRMIZI='#f94927';SARI='#fdd000';PEMBE='#fb9a89';MAVI='#2e1bae';TAHTA='#eda85c';SAYFA='#fff4e0'
def iz(mask,K,h):
    """maske -> potrace yolu, koordinatlar kaynağın pikseline döner"""
    d=tempfile.mkdtemp();Image.fromarray((~mask*255).astype('uint8')).convert('1').save(d+'/a.pbm')
    subprocess.run(['potrace','-b','svg','-t','60','-a','1.2','-O','.6','-o',d+'/a.svg',d+'/a.pbm'],check=True)
    t=open(d+'/a.svg').read();tr=re.search(r'translate\(([\d.]+),([\d.]+)\) scale\(([\d.]+),-([\d.]+)\)',t);s=float(tr[3])/K
    return f'<g transform="translate(0,{float(tr[2])/K:.2f}) scale({s:.6f},-{s:.6f})"><path d="{" ".join(re.findall(r"<path d=.([^\"]+)",t))}"/></g>'.replace('\n',' ')
def kedi(dosya,zemin=None):
    K=4;im=Image.open(dosya).convert('RGBA');w,h=im.size;b=im.resize((w*K,h*K),Image.LANCZOS).filter(ImageFilter.GaussianBlur(2.6));a=np.array(b).astype(int);r,g,bl,al=[a[...,i] for i in range(4)]
    if zemin:dis=(np.abs(r-253)<90)&(g>r*.62)&(bl<g*.6)&(r>120)
    else:dis=al<128
    ic=~dis
    beyaz=ic&(np.minimum(np.minimum(r,g),bl)>140)&(r-bl<58)
    pembe=ic&(r>150)&(g>r*.46)&(bl>r*.36)&~beyaz&(r-bl>=58)
    kir=ic&(r>135)&(g<r*.46)&(bl<r*.4)
    from scipy import ndimage as n
    def tem(m,en):
        L,k=n.label(m);s=n.sum(m,L,range(1,k+1));return np.isin(L,[i+1 for i,v in enumerate(s) if v>en])
    ic=tem(n.binary_fill_holes(ic) if zemin is None else ic,4000)
    return w,h,''.join(f'<g fill="{k}">{iz(tem(m,e),K,h)}</g>' for k,m,e in((INK,ic,4000),(KIRMIZI,kir,500),('#fff',beyaz,260),(PEMBE,pembe,160)))
f=instantiateVariableFont(TTFont('img/gabarito-latin.woff2'),{'wght':700});gs=f.getGlyphSet();cm=f.getBestCmap();U=f['head'].unitsPerEm
def yazi(boy,x,y,renk,ara=-.03):
    """Rafta yazısı; y taban çizgisi. (svg, genişlik)"""
    s=boy/U;o=[];x0=x
    for h in 'Rafta':
        p=SVGPathPen(gs,lambda v:f'{v:.2f}'.rstrip('0').rstrip('.'));gs[cm[ord(h)]].draw(TransformPen(p,(s,0,0,-s,x,y)));o.append(p.getCommands());x+=gs[cm[ord(h)]].width*s+(ara-(.012 if h=='f' else 0))*boy # f ile t'nin kolları birleşir
    return f'<path fill="{renk}" d="{"".join(o)}"/>',x-ara*boy-x0
def yaz(ad,w,h,ic,ek=''):
    open(f'kit/logo/svg/{ad}.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w:g} {h:g}" role="img" aria-label="Rafta">{ek}{ic}</svg>')
w,h,ik=kedi('kit/characters/cat-looking-up.png');ik=f'<g transform="translate(-126,1) scale(1.94)">{ik}</g>' # karakter.py önce çalışır
KARE=lambda i,x,y,n,r:f'<defs><clipPath id="{i}"><rect x="{x}" y="{y}" width="{n}" height="{n}" rx="{r}"/></clipPath></defs><g clip-path="url(#{i})"><rect x="{x}" y="{y}" width="{n}" height="{n}" fill="{SARI}"/><g transform="translate({x},{y}) scale({n/512})">{ik}</g></g>'
yaz('rafta-icon',512,512,KARE('k',0,0,512,128));yaz('rafta-icon-square',512,512,KARE('k',0,0,512,0))
for ad,renk in(('rafta-logo',INK),('rafta-logo-white','#fff')):
    y,g=yazi(296,620,356,renk);yaz(ad,round(620+g+8),512,KARE('k',0,0,512,128)+y)
for ad,renk in(('rafta-wordmark',INK),('rafta-wordmark-white','#fff')):
    y,g=yazi(400,0,300,renk);yaz(ad,round(g),312,y)
# Raf logosu: harfler, kırmızı kitap ve kedi aynı rafta
kw,kh,ot=kedi('kit/characters/cat-sitting.png')
for ad,renk in(('rafta-shelf',INK),('rafta-shelf-white','#fff')):
    T=676;y,g=yazi(720,96,T-5,renk);kx=96+g+250;ky=T-34;W=round(kx+150+96)
    kit=f'<g transform="translate({kx},{ky})" stroke="{INK}" stroke-width="8" stroke-linejoin="round"><rect x="-110" y="-34" width="236" height="64" fill="{SAYFA}"/><rect x="-130" y="-44" width="252" height="20" rx="8" fill="{KIRMIZI}"/><rect x="-130" y="18" width="252" height="16" rx="8" fill="{KIRMIZI}"/><rect x="-136" y="-44" width="34" height="78" rx="14" fill="{KIRMIZI}"/></g>'
    s=330/kh;ke=f'<g transform="translate({kx-kw*s/2-4:.2f},{T-78+4-330}) scale({s:.5f})">{ot}</g>'
    raf=f'<rect x="4" y="{T}" width="{W-8}" height="40" fill="{TAHTA}" stroke="{INK}" stroke-width="8" stroke-linejoin="round"/>'
    yaz(ad,W,T+44,y+raf+kit+ke)
open('img/kedi-kitap.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{kx-146:.1f} {T-420} 284 424">{kit}{ke}</svg>')
for x in sorted(os.listdir('kit/logo/svg')):print(x,os.path.getsize('kit/logo/svg/'+x))
