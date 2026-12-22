"""Paints the knight cat and writes it as braille dots to hooks/knight-art.ts.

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
def paint(pose,top):
    global img,al
    if (pose,top) in painted:
        img,al=painted[pose,top]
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
    for x in(205,325):
        if pose=='blink': cut(((abs(yy-256)<9)&(abs(xx-x)<27)).astype(float))
        elif pose=='happy': cut(((abs(yy-236-abs(xx-x)*.95)<13)&(abs(xx-x)<30)).astype(float))
        elif pose=='dizzy': cut(((abs(abs(yy-250)-abs(xx-x))<10)&(abs(xx-x)<28)).astype(float))
        else: cut(ell(x,250,26,31)[2]); put(ell(x-8,238,9,9)[2],np.array((255,255,255)))
    put(poly([(250,276),(280,276),(265,293)]),np.array((226,96,104)))
    cut(((abs(xx-265)<4)&(yy>293)&(yy<306)).astype(float))
    for s in(-1,1):
        r=np.hypot(xx-265-s*15,yy-304); cut(((abs(r-15)<4)&(yy>304)).astype(float))
    # mushroom
    ring(265,140,42,28,5); put(ell(265,158,17,20)[2],np.array((255,240,220)))
    u,v,m=ell(265,142,42,34); put(m*(yy<148),np.array((238,72,84))); 
    for x,y in((246,132),(268,120),(286,136)): put(ell(x,y,7,6)[2],np.array((255,245,240)))
    # sword
    dy=0 if pose=='raised' else 22
    tip=max(8+dy,top+dy)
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
    painted[pose,top]=img,al
def cells(cols,rows,top):
    w,h=cols*2,rows*4
    A=np.asarray(Image.fromarray((al[top:]*255).astype('uint8')).resize((w,h),Image.BOX),float)/255
    P=np.dstack([np.asarray(Image.fromarray(np.clip(img[top:,:,i]*al[top:],0,255).astype('uint8')).resize((w,h),Image.BOX),float) for i in range(3)])/np.maximum(A,.01)[...,None]
    return A>.5,np.clip(P,0,255)

POSES=('still','blink','happy','dizzy','raised'); # columns, rows, and the first row of the painting drawn: the smallest has a shorter sword
SIZES=((24,14,0),(18,10,0),(14,7,58))
KEYS='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuv'
BITS=((1,8),(2,16),(4,32),(64,128))
arts=[]
for cols,rows,top in SIZES:
    poses={}
    for pose in POSES:
        paint(pose,top); on,P=cells(cols,rows,top); grid=[]
        for r in range(rows):
            line=[]
            for c in range(cols):
                o=on[r*4:r*4+4,c*2:c*2+2]
                bits=sum(BITS[y][x] for y in range(4) for x in range(2) if o[y,x])
                line.append((chr(0x2800+bits),P[r*4:r*4+4,c*2:c*2+2][o].mean(0)) if bits else (' ',None))
            grid.append(line)
        poses[pose]=grid
    arts.append((cols,rows,poses))
used=np.array([c for _,_,ps in arts for g in ps.values() for l in g for _,c in l if c is not None])
pal=Image.fromarray(used.astype('uint8')[None]).quantize(len(KEYS),method=Image.Quantize.MEDIANCUT,kmeans=4)
P=np.array(pal.getpalette()[:len(KEYS)*3]).reshape(-1,3)
key=lambda c:' ' if c is None else KEYS[int(((P-c)**2).sum(1).argmin())]
data=[dict(columns=c,rows=r,poses={n:dict(dots=[''.join(d for d,_ in l) for l in g],colors=[''.join(key(k) for _,k in l) for l in g]) for n,g in ps.items()}) for c,r,ps in arts]
colors={k:'#%02x%02x%02x'%tuple(int(v) for v in p) for k,p in zip(KEYS,P)}
text=f"""// Written by art/knight.py: change the drawing there.
export type Pose = {' | '.join(repr(p) for p in POSES)}
/** Each row of `dots` has its colours in the same row of `colors`, a key of COLORS per character. */
export type Art = {{
  columns: number
  rows: number
  poses: Record<Pose, {{ dots: string[]; colors: string[] }}>
}}

export const COLORS: Record<string, string> = {json.dumps(colors,indent=2)}

/** The largest first. */
export const KNIGHT: Art[] = {json.dumps(data,indent=1,ensure_ascii=False)}
"""
(Path(__file__).parent.parent/'hooks'/'knight-art.ts').write_text(text,encoding='utf-8',newline='\n')
