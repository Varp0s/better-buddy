"""Draws the knight cat for hooks/knight-art.ts, and the picture of it in the README.

The large ones are made from a picture of the knight, with its face placed by hand; the smallest is painted here.
Run: uv run --with pillow --with numpy python art/knight.py <picture>
"""
import json
import sys
from pathlib import Path

import numpy as np
from PIL import Image,ImageDraw,ImageFilter

S=4
COLS,ROWS=18,7
W,H=COLS*16,ROWS*32
INK=(12,11,13); RED=(222,32,62); DRED=(120,14,36); HRED=(255,84,104)
TONES={'E':INK,'W':(255,255,255),'N':(232,104,118),'R':(236,30,62),'L':(246,245,243),'F':(206,205,202)}
POSES=('still','blink','happy','dizzy','waveUp','waveDown')
WAVE={'waveUp':1,'waveDown':-1}

def layer(): return Image.new('L',(W*S,H*S),0)
class Canvas:
    def __init__(s): s.rgb=np.zeros((H*S,W*S,3)); s.a=np.zeros((H*S,W*S)); s.yy,s.xx=np.mgrid[0:H*S,0:W*S]/S
    def put(s,m,col,alpha=1.0,clip=None):
        m=np.asarray(m,float)/255*alpha if isinstance(m,Image.Image) else m*alpha
        if clip is not None: m=m*clip
        s.rgb=s.rgb*(1-m[...,None])+np.asarray(col,float)*m[...,None]; s.a=np.maximum(s.a,m)
    def poly(s,p,blur=0):
        l=layer(); ImageDraw.Draw(l).polygon([(x*S,y*S) for x,y in p],fill=255)
        return l.filter(ImageFilter.GaussianBlur(blur*S)) if blur else l
    def ell(s,cx,cy,rx,ry): return (((s.xx-cx)/rx)**2+((s.yy-cy)/ry)**2<=1).astype(float)
    def ball(s,cx,cy,rx,ry,dark,light,lx=-.45,ly=-.6,p=1.0,clip=None):
        u,v=(s.xx-cx)/rx,(s.yy-cy)/ry; q=np.clip(1-u*u-v*v,0,1); m=(u*u+v*v<=1).astype(float)
        t=np.clip(lx*u+ly*v+.66*np.sqrt(q),0,1)**p
        s.put(m,np.array(dark)+(np.array(light)-np.array(dark))*t[...,None],clip=clip)
def bust(wave):
    """The close-up beside the prompt: a cell is 16 by 32 units, a pixel 8 by 8."""
    c=Canvas(); w=wave*8
    # cape: behind everything, blown to the left, and a glimpse on the right
    c.put(c.poly([(0,120-w),(22,104+w),(60,116-w),(100,150),(110,224),(0,224),(10,196+w),(0,176)]),RED)
    c.put(c.poly([(8,140-w),(40,128+w),(84,160),(84,172),(44,146+w),(12,156)],2),HRED)
    c.put(c.poly([(0,176),(40,166+w),(90,196),(90,224),(52,196+w),(16,206)],2),DRED)
    c.put(c.poly([(232,150),(270,168),(284,224),(236,224)]),DRED); c.put(c.poly([(244,156),(268,170),(278,224),(262,224)]),RED)
    # breastplate, collar, shoulders
    c.put(c.poly([(104,168),(236,168),(248,224),(96,224)]),(92,95,102))
    c.ball(168,214,62,56,(70,73,80),(236,238,242))
    c.put(((abs(c.xx-168)<2.2)&(c.yy>170)).astype(float),(40,42,48))
    c.put(c.poly([(112,158),(228,158),(214,176),(168,184),(124,176)]),RED); c.put(c.poly([(128,170),(168,178),(212,170),(210,176),(168,184),(128,176)]),DRED)
    for x,s in((112,1),(232,1)):
        c.put(c.ell(x,204,34,37),INK); c.ball(x,204,31,34,(58,61,68),(255,255,255))
        c.put(((abs(np.hypot((c.xx-x)/31,(c.yy-190)/34)-.98)<.05)&(c.yy>200)).astype(float),(38,40,46),clip=c.ell(x,204,31,34))
    # ears
    F,FD,FL=(196,195,192),(104,102,103),(236,235,232)
    for m in(1,-1):
        X=lambda x:168+m*(x-168)
        c.put(c.poly([(X(92),74),(X(94),6),(X(104),2),(X(146),34)]),FL if m>0 else F)
        c.put(c.poly([(X(102),62),(X(102),18),(X(132),40)],1),(86,72,76))
    # head
    c.ball(168,92,82,70,(96,95,97),FL,-.35,-.62,.8)
    head=c.ell(168,92,82,70)
    for p in([(158,22),(166,22),(166,58),(162,62)],[(172,22),(180,22),(176,62),(172,58)],[(138,26),(148,24),(150,54),(146,56)],[(190,24),(200,26),(192,56),(188,54)],
             [(250,84),(218,92),(250,98)],[(248,108),(216,110),(244,122)],[(86,84),(108,92),(86,98)],[(90,108),(110,110),(94,122)]): c.put(c.poly(p,1.2),FD,.75,head)
    # muzzle
    for x in(152,184): c.ball(x,132,26,20,(188,186,184),(255,255,255),clip=head)
    # sword in front: one cell wide, so its two sides stay crisp
    c.put(c.poly([(44,166),(68,166),(68,10),(56,-6),(44,10)]),INK); 
    c.put(c.poly([(48,164),(48,12),(56,0),(56,164)]),(250,251,253)); c.put(c.poly([(56,164),(56,0),(64,12),(64,164)]),(128,132,142))
    c.put(c.poly([(16,160),(96,160),(96,174),(16,174)]),(224,226,230)); c.put(c.poly([(16,168),(96,168),(96,174),(16,174)]),(120,123,132))
    c.put(c.poly([(50,174),(62,174),(62,224),(50,224)]),(70,60,58))
    c.ball(62,198,24,17,(120,118,118),FL); c.put(((abs(c.xx-56)<1.2)|(abs(c.xx-68)<1.2)).astype(float)*(c.yy>196),(90,88,90),clip=c.ell(62,198,24,17))
    return c

def stamp(a,p,x,y,rows):
    for j,row in enumerate(rows):
        for i,k in enumerate(row):
            if k!='.': p[y+j,x+i]=TONES[k]; a[y+j,x+i]=1

def shrink(alpha,rgb,cols,rows):
    """Two by four pixels a cell."""
    d=lambda x:np.asarray(Image.fromarray(x.astype('float32')).resize((cols*2,rows*4),Image.BOX),float).copy()
    a=d(alpha); return a,np.dstack([d(rgb[...,i]*alpha) for i in range(3)])/np.maximum(a,.02)[...,None]

SMALL_EYES=dict(blink=(14,['EEEE']),happy=(12,['.EE.','EEEE','E..E']),dizzy=(12,['E..E','.EE.','.EE.','E..E']))
def small(pose):
    c=bust(WAVE.get(pose,0)); a,p=shrink(c.a,c.rgb,COLS,ROWS)
    for x in(14,24):
        # A cell has but two colours: one tone around each eye, and an open one ends with its cells.
        p[10:19,x:x+4]=TONES['F']
        stamp(a,p,x,*SMALL_EYES.get(pose,(10,['.EE.','EEEE','EWEE','EWEE','EEEE','LEEL'])))
    stamp(a,p,18,16,['LLLLLL','LLNNLL','LELLEL','LLEELL'])
    stamp(a,p,20,2,['WW']*2); stamp(a,p,18,4,['FWRRWF','FWRRWF','FFWWFF','FFWWFF'])
    return a,p

BOX=(20,120,960,1430)
def picture():
    """The knight without the picture's own dots, its silhouette as the alpha."""
    src=Image.open(sys.argv[1]).convert('RGB'); k=src.width/1048
    a=np.asarray(src.crop([round(v*k) for v in BOX]),float); blur=lambda x,r:np.asarray(Image.fromarray((x*255).clip(0,255).astype('uint8')).filter(ImageFilter.GaussianBlur(r*k)),float)/255
    light=a.max(2)/255; g=blur(light,3.2); near,far=(np.clip((x-.05)/.95,0,1) for x in(g,blur(light,16)))
    t=(1-np.exp(-np.clip(near+.55*(near-far),0,1)*2.9))/(1-np.exp(-2.9))
    red=blur((a[...,0]>1.5*a[...,1]+10).astype(float),4.2)/np.maximum(blur((light>.235).astype(float),4.2),.03); red=np.clip((red-.35)/.3,0,1)[...,None]
    n=int(9*k)|1; m=Image.fromarray(((g>.085)*255).astype('uint8')).filter(ImageFilter.MaxFilter(n)).filter(ImageFilter.MinFilter(n))
    return (np.array((240,239,237.))*(1-red)+np.array((244,34,68.))*red)*t[...,None],np.asarray(m,float)/255,k

# Each eye is as wide as two or three cells; its rows start at the given one.
WIDE=dict(blink=(3,['EEEEEE']),happy=(1,['..EE..','.EEEE.','EE..EE','E....E']),dizzy=(1,['E....E','.EEEE.','..EE..','.EEEE.','E....E']))
NARROW=dict(blink=(3,['EEEE']),happy=(1,['.EE.','EEEE','E..E']),dizzy=(1,['E..E','.EE.','.EE.','E..E']))
OPEN=(0,['.EEEE.','EEEEEE','EWWEEE','EWWEEE','EEEEEE','EEEEEE','.EEEE.']),(0,['.EE.','EEEE','EWEE','EWEE','EEEE','EEEE','.EE.'])
# The one above the prompt: the same picture with a shorter blade, and a face of its own size.
CUT=(200,430)
LITTLE_EYES=dict(blink=(3,['EEEE']),happy=(2,['.EE.','E..E']),dizzy=(1,['E..E','.EE.','E..E']))
def large(source,pose,cols,rows):
    little=rows<20
    rgb,al,k=source; rgb,al=rgb.copy(),al.copy(); y,x=np.mgrid[0:al.shape[0],0:al.shape[1]]/k; x+=BOX[0]; y+=BOX[1]
    if pose in WAVE:
        cape=(x<455)&(y>820); d=(WAVE[pose]*13*np.sin((x-40)/52)*np.clip((455-x)/200,0,1)*k).astype(int); r,c=np.nonzero(cape)
        to=np.clip(r+d[r,c],0,al.shape[0]-1); rgb[r,c],al[r,c]=rgb[to,c],al[to,c]
    def put(m,col,amount=1.):
        nonlocal rgb,al
        m=m*amount; rgb=rgb*(1-m[...,None])+np.array(col,float)*m[...,None]; al=np.maximum(al,m)
    def soft(points,r):
        l=Image.new('L',al.shape[::-1],0); ImageDraw.Draw(l).polygon([((u-BOX[0])*k,(v-BOX[1])*k) for u,v in points],fill=255)
        return np.asarray(l.filter(ImageFilter.GaussianBlur(r*k)),float)/255
    ell=lambda cx,cy,rx,ry,edge=.02:np.clip((1-((x-cx)/rx)**2-((y-cy)/ry)**2)/edge,0,1)
    sword=(x<548)&(y<925)&(rgb[...,0]<rgb[...,1]*1.3); rgb[sword]=np.minimum(rgb[sword]*1.28,255)
    put(soft([(738,650),(806,548),(856,712)],2),(222,221,218)); put(soft([(764,655),(806,584),(834,706)],4),(66,58,62))
    put(soft([(545,668),(552,566),(622,612)],2),(206,205,202)); put(soft([(558,648),(562,594),(598,616)],3),(70,62,66))
    put(ell(622,770,104,62,.9),(196,195,192),.8); put(ell(742,800,70,50,.9),(158,157,155),.75); put(ell(612,842,62,34,.7),(246,245,242),.9)
    if little:
        gap=slice(*(round((v-BOX[1])*k) for v in CUT)); rgb,al=np.delete(rgb,gap,0),np.delete(al,gap,0)
    a,p=shrink(al,rgb,cols,rows); cut=CUT[1]-CUT[0] if little else 0
    px=lambda u,v:(round((u-BOX[0])/(BOX[2]-BOX[0])*cols*2),round((v-cut-BOX[1])/(BOX[3]-BOX[1]-cut)*rows*4))
    even=lambda n:n//2*2
    if little:
        x,y=px(672,778); x=even(x-1); y=y//4*4-1
        for x0,wide in((x,True),(x-4,False)):
            dy,art=LITTLE_EYES.get(pose,(0,['.EE.','EEEE','EWEE','EWEE','EEEE']))
            if pose in LITTLE_EYES: stamp(a,p,x0,y+1,['FFFF' if wide else 'FF']*4)
            stamp(a,p,x0,y+dy,art if wide else [row[:2] if pose in LITTLE_EYES else row[1:3][::-1] for row in art])
        stamp(a,p,x-4,y+5,['LLNNLL','LLLLLL','LLEELL','FFFFFF'])
        fx,fy=px(655,640); stamp(a,p,even(fx)-1,fy//4*4,['.WW.','WRRW','WRRW','.WW.'])
        return a,p
    ex,ey=px(672,778); lx,_=px(571,778); ex=even(ex-2); lx=even(lx-1); ey=ey//4*4-1
    for x0,eyes,still in((ex,WIDE,OPEN[0]),(lx,NARROW,OPEN[1])):
        dy,art=eyes.get(pose,still)
        if pose in eyes: stamp(a,p,x0,ey,['F'*len(art[0])]*7)
        stamp(a,p,x0,ey+dy,art)
    nx,ny=px(605,824); nx=even(nx); ny=ny//4*4+2
    stamp(a,p,nx-2,ny-1,['LLLLLL','LLNNLL','LLNNLL','LLLLLL','LELLEL','LLEELL','FFFFFF'])
    fx,fy=px(655,640); fx=even(fx); fy=fy//4*4; stamp(a,p,fx-2,fy-2,['..WW..','..WW..','.WRRW.','.WRRW.','..WW..','..WW..'])
    return a,p

QUAD=' \u2598\u259d\u2580\u2596\u258c\u259e\u259b\u2597\u259a\u2590\u259c\u2584\u2599\u259f\u2588'
def octants():
    """The character of each set of eight pixels, the first bit at the top left."""
    t={sum((5,10,80,160)[i] for i in range(4) if q>>i&1):QUAD[q] for q in range(16)}
    t.update({192:'\u2582',252:'\u2586',3:'\U0001FB82',63:'\U0001FB85',1:'\U0001CEA8',2:'\U0001CEAB',64:'\U0001CEA3',128:'\U0001CEA0',20:'\U0001FBE6',40:'\U0001FBE7'})
    n=0x1CD00
    for b in range(256):
        if b not in t: t[b]=chr(n); n+=1
    assert n==0x1CDE6
    return t
OCT=octants()
def fit(a,p):
    """The set of pixels and two colours nearest to a cell; one with a gap has one, so that the ground shows."""
    n=len(a); on=a>.5
    if not on.any(): return 0,None,None
    if not on.all(): return sum(1<<i for i in range(n) if on[i]),p[on].mean(0),None
    sets=np.array([[b>>i&1 for i in range(n)] for b in range(1,1<<(n-1))],bool); m=sets[...,None]; k=m.sum(1)
    f,b=(p*m).sum(1)/k,(p*~m).sum(1)/(n-k); e=((p-f[:,None])**2*m+(p-b[:,None])**2*~m).sum((1,2)); i=int(e.argmin())
    if e[i]>.985*((p-p.mean(0))**2).sum(): return (1<<n)-1,p.mean(0),None
    return sum(1<<j for j in range(n) if sets[i,j]),f[i],b[i]
def cells(a,p,fine):
    if not fine:
        weight=np.maximum(a,.02)[...,None]; p=(p*weight).reshape(-1,2,p.shape[1],3).sum(1)/weight.reshape(-1,2,p.shape[1],1).sum(1); a=a.reshape(-1,2,a.shape[1]).mean(1)
    h=4 if fine else 2; chars=OCT if fine else QUAD
    grid=[]
    for r in range(0,a.shape[0],h):
        line=[]
        for c in range(0,a.shape[1],2):
            bits,f,b=fit(a[r:r+h,c:c+2].reshape(-1),p[r:r+h,c:c+2].reshape(-1,3)); line.append((chars[bits],f,b))
        grid.append(line)
    return grid

source=picture(); pixels={}
for size in((44,31),(36,25),(24,14),(COLS,ROWS)):
    pixels[size]={pose:small(pose) if size[1]==ROWS else large(source,pose,*size) for pose in POSES}
sets={name:[(c,r,{pose:cells(*ap,name=='fine') for pose,ap in poses.items()}) for (c,r),poses in pixels.items()] for name in('fine','plain')}
KEYS=''.join(chr(c) for c in range(0x30,0x7b) if chr(c) not in '\\`')
used=np.array([k for arts in sets.values() for *_,ps in arts for g in ps.values() for l in g for cell in l for k in cell[1:] if k is not None])
pal=Image.fromarray(used.clip(0,255).astype('uint8')[None]).quantize(len(KEYS)-len(TONES),method=Image.Quantize.MEDIANCUT,kmeans=3).getpalette()
# The face keeps its exact tones.
P=np.vstack([np.array(pal[:(len(KEYS)-len(TONES))*3],float).reshape(-1,3),list(TONES.values())]); KEYS=KEYS[:len(P)]
key=lambda c:' ' if c is None else KEYS[int(((P-c)**2).sum(1).argmin())]
def rows_of(g): return [[''.join(ch for ch,*_ in l),''.join(key(f) for _,f,_ in l),''.join(key(b) for *_,b in l)] for l in g]
def pack(c,r,ps):
    rows={pose:rows_of(g) for pose,g in ps.items()}; still=rows['still']
    return dict(columns=c,rows=r,still=still,changes={pose:{i:row for i,row in enumerate(rows[pose]) if row!=still[i]} for pose in POSES})
colors={k:'#%02x%02x%02x'%tuple(int(v) for v in c) for k,c in zip(KEYS,P)}
dump=lambda v:json.dumps(v,ensure_ascii=False,separators=(',',':'))
text=f"""// Written by art/knight.py: change the drawing there.
export type Pose = {' | '.join(repr(p) for p in POSES)}
/** A row's characters, and for each of them the key in COLORS of its front and of its back; a space is none. */
export type Row = [blocks: string, fronts: string, backs: string]
/** A pose is the still one with some rows changed. */
export type Art = {{
  columns: number
  rows: number
  still: Row[]
  changes: Record<Pose, Record<number, Row>>
}}

export const COLORS: Record<string, string> = {dump(colors)}

/** The largest first. `fine` has eight pixels a character, which not every terminal can draw; `plain` has four. */
export const KNIGHT: Record<'fine' | 'plain', Art[]> = {{
"""+''.join(f"  {name}: [\n"+''.join(f"    {dump(pack(*art))},\n" for art in arts)+"  ],\n" for name,arts in sets.items())+"}\n"
root=Path(__file__).parent.parent
(root/'hooks'/'knight-art.ts').write_text(text,encoding='utf-8',newline='\n')

def draw(im,g,x0,y0,cw,ch):
    d=ImageDraw.Draw(im); back={v:k for k,v in OCT.items()}
    for r,l in enumerate(g):
        for c,(k,f,b) in enumerate(l):
            X,Y=x0+c*cw,y0+r*ch; bits=back[k]
            if b is not None: d.rectangle((X,Y,X+cw-1,Y+ch-1),fill=colors[key(b)])
            for i in range(8):
                if bits>>i&1: d.rectangle((X+i%2*cw//2,Y+i//2*ch//4,X+i%2*cw//2+cw//2-1,Y+i//2*ch//4+ch//4-1),fill=colors[key(f)])
big,_,standing,little=sets['fine']; im=Image.new('RGB',(44*10+24*14+18*14+100,31*20+40),'#0c0c0c')
draw(im,big[2]['still'],20,20,10,20); draw(im,standing[2]['still'],490,20,14,28); draw(im,little[2]['still'],856,216,14,28)
for n,pose in enumerate(('happy','blink','dizzy')): draw(im,little[2][pose],490+n*206,440,10,20)
im.save(root/'art'/'knight.png',optimize=True)
