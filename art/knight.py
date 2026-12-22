"""Paints the knight cat and writes it as block characters to hooks/knight-art.ts.

Run: uv run --with pillow --with numpy python art/knight.py
"""
import json
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter
import numpy as np
W,H=480,560
yy,xx=np.mgrid[0:H,0:W].astype('float32')
img=np.zeros((H,W,3)); al=np.zeros((H,W))
def put(mask,col):
    global img,al
    m=mask[...,None] if mask.ndim==2 else mask
    img=img*(1-m)+col*m; al=np.maximum(al,mask)
def ell(cx,cy,rx,ry,rot=0):
    t=float(np.radians(rot)); x,y=xx-cx,yy-cy
    u=(x*np.cos(t)+y*np.sin(t))/rx; v=(-x*np.sin(t)+y*np.cos(t))/ry
    return u,v,((u*u+v*v)<=1).astype(float)
def poly(p):
    m=Image.new('L',(W,H),0); ImageDraw.Draw(m).polygon(p,fill=255); return np.asarray(m,float)/255
def ball(cx,cy,rx,ry,dark,light,rot=0,pw=1):
    u,v,m=ell(cx,cy,rx,ry,rot); z=np.sqrt(np.clip(1-u*u-v*v,0,1))
    l=np.clip((-.45*u-.6*v+.66*z),0,1)**pw
    put(m,np.array(dark)+(np.array(light)-np.array(dark))*l[...,None])
def cut(mask): # leaves no dots: outlines and eyes
    global al; al=al*(1-mask)
def ring(cx,cy,rx,ry,g=9,rot=0): cut(ell(cx,cy,rx+g,ry+g,rot)[2])
painted={}
def paint(pose):
    global img,al
    if pose in painted:
        img,al=painted[pose]
        return
    img=np.zeros((H,W,3)); al=np.zeros((H,W))
    D,Lt=(70,80,98),(246,250,255)
    FUR,FURL=(140,92,58),(255,222,178)
    # tail
    for i in range(26):
        t=i/25; ball(400+50*np.sin(t*2.6),505-150*t,24-6*t,24-6*t,FUR,FURL)
    # feet, body plate
    ball(205,528,48,26,FUR,FURL); ball(325,528,48,26,FUR,FURL)
    ring(265,430,92,88); ball(265,430,92,88,D,Lt,pw=1.2)
    for y in(468,496): cut(((abs(yy-y-((xx-265)/60)**2*-6)<4)&(abs(xx-265)<92)).astype(float))
    cut(((abs(xx-268)<3.5)&(yy>385)&(yy<466)).astype(float))
    # far arm
    ring(352,408,40,48,9,-20); ball(352,408,40,48,D,Lt,-20); ring(350,462,28,40,7,25); ball(350,462,28,40,D,Lt,25)
    # ears
    for a,b,c,ia in((((160,190),(168,62),(262,128)),0,0,((184,160),(184,96),(232,130))),(((370,190),(362,62),(268,128)),0,0,((346,160),(346,96),(298,130)))):
        m=poly(a); put(m,np.array((214,160,112))); put(poly(ia),np.array((240,140,140)))
    # head
    ring(265,245,132,112,7); 
    for a in(((160,190),(168,62),(262,128)),((370,190),(362,62),(268,128))): put(poly(a)*(yy<172),np.array((222,168,118)))
    for a in(((182,160),(184,96),(228,132)),((348,160),(346,96),(302,132))): put(poly(a),np.array((244,138,138)))
    ball(265,245,132,112,(168,112,70),(255,226,184),pw=.8)
    # tabby stripes
    for x0,x1 in((228,216),(302,314)): put(poly([(x0-8,142),(x0+8,142),(x1+6,196),(x1-6,196)])*al,np.array((168,104,58)))
    for s in(-1,1):
        for y in(262,288): put(poly([(265+s*130,y-7),(265+s*96,y),(265+s*130,y+7)])*al,np.array((168,104,58)))
    # muzzle, eyes, nose, mouth
    ball(243,300,38,30,(225,190,155),(255,250,240)); ball(287,300,38,30,(225,190,155),(255,250,240))
    # sword
    dy=0 if pose=='raised' else 22
    tip=8+dy
    def sword():
        b=[(78,tip),(98,tip+36),(98,392+dy),(58,392+dy),(58,tip+36)]; m=poly(b)
        big=np.asarray(Image.fromarray((m*255).astype('uint8')).filter(ImageFilter.MaxFilter(19)),float)/255; cut(big)
        put(m*(xx<78),np.array((250,253,255))); put(m*(xx>=78),np.array((120,138,164)))
    sword()
    # near arm holding hilt
    ring(178,412,42,46,9,20); ball(178,412,42,46,D,Lt,20)
    ring(128,424+dy,56,26,8,-8); ball(128,424+dy,56,26,D,Lt,-8)
    put(poly([(18,392+dy),(138,392+dy),(138,412+dy),(18,412+dy)]),np.array((250,196,60)))
    put(poly([(66,412+dy),(90,412+dy),(90,490+dy),(66,490+dy)]),np.array((150,92,52)))
    put(ell(78,498+dy,17,15)[2],np.array((250,196,60)))
    ring(84,442+dy,27,22,5); ball(84,442+dy,27,22,(190,130,84),(255,228,190))
    painted[pose]=img,al
INK=np.array((26,20,22.))
def shrink(pose,cols,rows):
    """The painting at two by two pixels a cell: which are drawn, and their colours."""
    paint(pose); w,h=cols*2,rows*2
    m=Image.fromarray((al*255).astype('uint8')).filter(ImageFilter.MaxFilter(31)).filter(ImageFilter.MinFilter(31))
    solid=np.asarray(m,float)/255; full=img*al[...,None]+INK*(1-al[...,None])
    small=lambda x:np.asarray(Image.fromarray(np.clip(x,0,255).astype('uint8')).resize((w,h),Image.BOX),float)
    a=small(solid*255)/255
    return a>.5,np.dstack([small(full[...,i]*solid) for i in range(3)])/np.maximum(a,.02)[...,None]

COLORS=dict(S='#eef3fa',s='#7f90ac',G='#f5c046',B='#7d4d2c',F='#f0c896',f='#b77a48',L='#fff1dc',P='#f09a94',E='#1a1416',W='#ffffff',N='#dc6068',M='#e8485a',m='#fff4e6',A='#b4bfce',a='#5f6c84',H='#eef3fb')
# The smallest is placed by hand: two pixels a column, two a row.
SMALL="""
..Ss....FF..MMMM..FF........
..Ss....FPFMMmMMMFPF........
..Ss..FFFFFFFmmFFFFFFf......
..Ss..FFfFFfFFFFfFFfFFf.....
..Ss..FFWEEEFFFFWEEEFFf.....
..Ss..FFEEEELLLLEEEEFFf.....
..Ss..FPFFLLLNNLLLFFPFf.....
..Ss...FFFLLLEELLLFFFf......
GGGGGGaAAAffffffAAHa..FF....
aHBBHHAAaAHHAAAAaAHAa..Ff...
.aBBaaAAaAHAAAAAaAAAa..Ff...
..GG..aAaaaaaaaaaaAa..Ff....
......aAAAAAAAAAAAAa.Ff.....
......FFFFf....fFFFF........
""".split()
def by_hand(pose):
    rows=[list(r) for r in SMALL]
    if pose=='raised':
        for y in range(12):
            for x in range(6): rows[y][x]=SMALL[y+2][x] if y<10 else '.'
    on=np.array([[c!='.' for c in r] for r in rows])
    rgb=lambda c:[int(COLORS[c][i:i+2],16) for i in(1,3,5)] if c!='.' else [0,0,0]
    return on,np.array([[rgb(c) for c in r] for r in rows],float)
def eyes(p,pose,lefts,top,w,h,fur):
    """Stamps the eyes on whole cells, which have but two colours each."""
    for x0 in lefts:
        if pose in('still','raised'):
            p[top:top+h,x0:x0+w]=INK; p[top:top+max(1,h//4),x0+(w>4):x0+(w>4)+w//4+(w>4)]=255
            continue
        p[top:top+h,x0:x0+w]=fur; mid=top+h//2
        for x in range(w):
            t=min(x,w-1-x)/(w/2-1)
            if pose=='blink': ys=[mid]
            elif pose=='happy': ys=[top+h-1-round(t*(h-1))] if h>2 else [mid-round(t)]
            else: ys=[top+round(x*(h-1)/(w-1)),top+round((w-1-x)*(h-1)/(w-1))] if h>2 else [mid-(x%2)]
            for y in ys: p[y,x0+x]=INK

def stamp(on,p,x0,y0,art):
    """Places pixels by hand over the painting."""
    for y,row in enumerate(art):
        for x,c in enumerate(row):
            if c!='.': on[y0+y,x0+x]=True; p[y0+y,x0+x]=[int(COLORS[c][i:i+2],16) for i in(1,3,5)]

BLOCK=' \u2598\u259d\u2580\u2596\u258c\u259e\u259b\u2597\u259a\u2590\u259c\u2584\u2599\u259f\u2588'
def fit(on,p):
    """The best character and two colours for a cell; one with a gap has no background."""
    on,p=on.reshape(4),p.reshape(4,3)
    if not on.any(): return ' ',None,None
    if not on.all(): return BLOCK[sum(1<<i for i in range(4) if on[i])],p[on].mean(0),None
    best=None
    for bits in range(1,8):
        s=np.array([bits>>i&1 for i in range(4)],bool); f,b=p[s].mean(0),p[~s].mean(0)
        e=((p[s]-f)**2).sum()+((p[~s]-b)**2).sum()
        if best is None or e<best[0]-1e-6: best=(e,BLOCK[bits],f,b)
    return best[1:]

POSES=('still','blink','happy','dizzy','raised')
KEYS=''.join(chr(c) for c in range(0x30,0x7b) if chr(c) not in '\\`')
arts=[]
for cols,rows in((24,14),(18,10),(14,7)):
    poses={}
    for pose in POSES:
        body='raised' if pose=='raised' else 'still'
        if rows==7: on,p=by_hand(pose); eyes(p,pose,(8,16),4,4,2,np.array((240,200,150.)))
        else:
            on,p=shrink(body,cols,rows); fur=np.array((246,212,168.))
            if rows==14:
                eyes(p,pose,(18,30),10,6,4,fur); stamp(on,p,22,4,('..MMMMMM..','MMWMMMWMMM','MMMMMMMMMM','...mmmm...'))
                shut=dict(happy=('......','..EE..','EE..EE'),dizzy=('EE..EE','..EE..','..EE..','EE..EE')).get(pose)
                if shut:
                    p[10:14,18:24]=p[10:14,30:36]=fur
                    for x in(18,30): stamp(on,p,x,10,shut)
                stamp(on,p,24,13,('..NN..','LLNNLL','LLEELL','LEEEEL'))
            else:
                eyes(p,pose,(14,22),8,4,2,fur); stamp(on,p,16,3,('..MMMM..','MMWMMWMM','...mm...'))
                stamp(on,p,18,10,('LNNL','LEEL'))
        poses[pose]=[[fit(on[r*2:r*2+2,c*2:c*2+2],p[r*2:r*2+2,c*2:c*2+2]) for c in range(cols)] for r in range(rows)]
    arts.append((cols,rows,poses))
used=np.array([k for *_,ps in arts for g in ps.values() for l in g for cell in l for k in cell[1:] if k is not None])
pal=Image.fromarray(np.clip(used,0,255).astype('uint8')[None]).quantize(len(KEYS),method=Image.Quantize.MEDIANCUT,kmeans=4).getpalette()
P=np.array(pal[:len(KEYS)*3]).reshape(-1,3); KEYS=KEYS[:len(P)]
key=lambda c:' ' if c is None else KEYS[int(((P-c)**2).sum(1).argmin())]
column=lambda g,i,f:[''.join(f(cell[i]) for cell in l) for l in g]
data=[dict(columns=c,rows=r,poses={n:dict(blocks=column(g,0,str),colors=column(g,1,key),backs=column(g,2,key)) for n,g in ps.items()}) for c,r,ps in arts]
colors={k:'#%02x%02x%02x'%tuple(int(v) for v in p) for k,p in zip(KEYS,P)}
text=f"""// Written by art/knight.py: change the drawing there.
export type Pose = {' | '.join(repr(p) for p in POSES)}
/** `colors` and `backs` hold a key of COLORS for each character of `blocks`; a space is none. */
export type Art = {{
  columns: number
  rows: number
  poses: Record<Pose, {{ blocks: string[]; colors: string[]; backs: string[] }}>
}}

export const COLORS: Record<string, string> = {json.dumps(colors,indent=2)}

/** The largest first. */
export const KNIGHT: Art[] = {json.dumps(data,indent=1,ensure_ascii=False)}
"""
root=Path(__file__).parent.parent
(root/'hooks'/'knight-art.ts').write_text(text,encoding='utf-8',newline='\n')

# The picture of the README: every pose at every size.
CW,CH=10,20; out=Image.new('RGB',(5*(24*CW+20),(14+10+7)*CH+80),'#141414'); d=ImageDraw.Draw(out); y0=20
for c,r,ps in arts:
    for n,g in enumerate(ps.values()):
        for y,l in enumerate(g):
            for x,(ch,f,b) in enumerate(l):
                X,Y=20+n*(24*CW+20)+x*CW,y0+y*CH
                if b is not None: d.rectangle((X,Y,X+CW-1,Y+CH-1),fill=colors[key(b)])
                for i in range(4):
                    if BLOCK.index(ch)>>i&1: d.rectangle((X+i%2*5,Y+i//2*10,X+i%2*5+4,Y+i//2*10+9),fill=colors[key(f)])
    y0+=r*CH+20
out.save(root/'art'/'knight.png',optimize=True)
