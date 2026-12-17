"""Writes kit/tokens (CSS variables and W3C design tokens JSON)."""
import json
C={'blue':'#2e1bae','yellow':'#fdd000','red':'#f94927','sky':'#7ab8fc','green':'#6b9a2f','cream':'#fde6c8','paper':'#fffaf3','wood':'#eda85c','ink':'#171716','muted':'#665f55'}
SP=[4,8,12,16,24,32,48,64,128];RA={'sm':8,'md':16,'lg':24,'full':56}
TY={'display':(112,104,700,-.045),'heading':(64,64,650,-.025),'title':(28,32,650,-.025),'body':(20,28,450,0),'small':(16,20,450,0)}
css=[':root {']+[f'  --color-{k}: {v};' for k,v in C.items()]+[f'  --space-{n}: {n}px;' for n in SP]+[f'  --radius-{k}: {v}px;' for k,v in RA.items()]
css+=[f'  --text-{k}: {w} {s}px/{l}px Gabarito, sans-serif;\n  --tracking-{k}: {t}em;' for k,(s,l,w,t) in TY.items()]+['  --ease-out: cubic-bezier(.22, 1, .36, 1);','}']
open('kit/tokens/rafta-tokens.css','w').write('\n'.join(css)+'\n')
px=lambda n:{'value':n,'unit':'px'}
rgb=lambda h:{'colorSpace':'srgb','components':[round(int(h[i:i+2],16)/255,4) for i in(1,3,5)],'hex':h}
J={'color':{'$type':'color',**{k:{'$value':rgb(v)} for k,v in C.items()}},'space':{'$type':'dimension',**{str(n):{'$value':px(n)} for n in SP}},'radius':{'$type':'dimension',**{k:{'$value':px(v)} for k,v in RA.items()}},
'text':{'$type':'typography',**{k:{'$value':{'fontFamily':'Gabarito','fontSize':px(s),'fontWeight':w,'lineHeight':round(l/s,4),'letterSpacing':px(round(t*s,2))}} for k,(s,l,w,t) in TY.items()}},'ease':{'out':{'$type':'cubicBezier','$value':[.22,1,.36,1]}}}
open('kit/tokens/rafta-tokens.json','w').write(json.dumps(J,indent=2)+'\n')
