# 앱 아이콘 만들기: python3 tools/make_icon.py  (저장소 최상위에서 실행)
from PIL import Image, ImageDraw, ImageFilter, ImageFont
import math
FONT='/usr/share/fonts/opentype/noto/NotoSansCJK-Black.ttc'
TEXT='지쿱상세페이지'
def lerp(a,b,t): return tuple(int(a[i]+(b[i]-a[i])*t) for i in range(3))
def star(d,cx,cy,R,fill):
    pts=[]
    for k in range(8):
        ang=math.pi/4*k-math.pi/2; r=R if k%2==0 else R*0.34
        pts.append((cx+r*math.cos(ang),cy+r*math.sin(ang)))
    d.polygon(pts,fill=fill)
def icon(sz, scale=1.0):
    S=sz*4; c0,c1,c2=(38,214,198),(10,178,176),(6,112,132)
    grad=Image.new('RGB',(256,1))
    for i in range(256):
        t=i/255; grad.putpixel((i,0), lerp(c0,c1,t*2) if t<0.5 else lerp(c1,c2,(t-0.5)*2))
    grad=grad.resize((S*2,S*2)).rotate(-45,resample=Image.BICUBIC)
    bg=grad.crop((S//2,S//2,S//2+S,S//2+S)).convert('RGBA')
    glow=Image.new('RGBA',(S,S),(0,0,0,0)); g=ImageDraw.Draw(glow)
    g.ellipse([-S*0.35,-S*0.45,S*0.75,S*0.55],fill=(255,255,255,46)); g.ellipse([S*0.45,S*0.55,S*1.35,S*1.45],fill=(0,60,80,40))
    bg=Image.alpha_composite(bg,glow.filter(ImageFilter.GaussianBlur(S*0.08)))
    # 카드(상세페이지): 글자 자리를 위해 위쪽으로 올리고 조금 작게
    cs=0.80*scale; cw,ch=int(S*0.50*cs),int(S*0.64*cs); CY=S/2-S*0.095*scale; CX=S/2-S*0.015*scale
    L=Image.new('RGBA',(S,S),(0,0,0,0)); d=ImageDraw.Draw(L)
    x0=int(CX-cw/2); y0=int(CY-ch/2); x1=x0+cw; y1=y0+ch; r=int(cw*0.13)
    sh=Image.new('RGBA',(S,S),(0,0,0,0)); ImageDraw.Draw(sh).rounded_rectangle([x0,y0+int(S*0.03),x1,y1+int(S*0.03)],radius=r,fill=(0,45,60,120))
    sh=sh.filter(ImageFilter.GaussianBlur(S*0.03))
    d.rounded_rectangle([x0,y0,x1,y1],radius=r,fill=(255,255,255,255)); m=int(cw*0.11)
    ix0,iy0,ix1,iy1=x0+m,y0+m,x1-m,y0+int(ch*0.56)
    area=Image.new('RGBA',(ix1-ix0,iy1-iy0)); ap=ImageDraw.Draw(area)
    for y in range(iy1-iy0):
        t=y/(iy1-iy0); ap.line([(0,y),(ix1-ix0,y)],fill=lerp((224,248,245),(190,236,232),t)+(255,))
    mask=Image.new('L',area.size,0); ImageDraw.Draw(mask).rounded_rectangle([0,0,area.size[0]-1,area.size[1]-1],radius=int(cw*0.08),fill=255)
    L.paste(area,(ix0,iy0),mask)
    bx=(ix0+ix1)//2; bw=int(cw*0.20); bh=int(ch*0.27); by1=iy1-int(ch*0.055); by0=by1-bh
    d.rounded_rectangle([bx-bw//2,by0,bx+bw//2,by1],radius=int(bw*0.28),fill=(10,178,176,255))
    nw=int(bw*0.46); d.rectangle([bx-nw//2,by0-int(bh*0.10),bx+nw//2,by0+int(bh*0.06)],fill=(10,178,176,255))
    kw=int(bw*0.62); d.rounded_rectangle([bx-kw//2,by0-int(bh*0.30),bx+kw//2,by0-int(bh*0.08)],radius=int(kw*0.18),fill=(6,125,130,255))
    d.rounded_rectangle([bx-int(bw*0.30),by0+int(bh*0.34),bx+int(bw*0.30),by0+int(bh*0.70)],radius=int(bw*0.08),fill=(255,255,255,235))
    ly=iy1+int(ch*0.075); lh=int(ch*0.042)
    d.rounded_rectangle([x0+m,ly,x1-m-int(cw*0.22),ly+lh],radius=lh//2,fill=(196,212,214,255))
    d.rounded_rectangle([x0+m,ly+int(lh*1.9),x1-m-int(cw*0.46),ly+int(lh*2.9)],radius=lh//2,fill=(222,232,233,255))
    bh2=int(ch*0.115); byy=y1-m-bh2
    d.rounded_rectangle([x0+m,byy,x1-m,y1-m],radius=bh2//2,fill=(255,138,76,255))
    d.rounded_rectangle([x0+m+int(cw*0.22),byy+int(bh2*0.38),x1-m-int(cw*0.22),byy+int(bh2*0.62)],radius=int(bh2*0.12),fill=(255,255,255,235))
    ang=-7; sh=sh.rotate(ang,resample=Image.BICUBIC,center=(CX,CY)); L=L.rotate(ang,resample=Image.BICUBIC,center=(CX,CY))
    out=Image.alpha_composite(Image.alpha_composite(bg,sh),L)
    # 반짝이 배지
    B=Image.new('RGBA',(S,S),(0,0,0,0)); b=ImageDraw.Draw(B)
    cx=CX+cw*0.50; cy=CY-ch*0.40; R=S*0.105*scale
    bs=Image.new('RGBA',(S,S),(0,0,0,0)); ImageDraw.Draw(bs).ellipse([cx-R,cy-R+S*0.018,cx+R,cy+R+S*0.018],fill=(0,45,60,110))
    out=Image.alpha_composite(out,bs.filter(ImageFilter.GaussianBlur(S*0.018)))
    b.ellipse([cx-R,cy-R,cx+R,cy+R],fill=(255,255,255,255)); b.ellipse([cx-R*0.86,cy-R*0.86,cx+R*0.86,cy+R*0.86],fill=(255,196,61,255))
    star(b,cx-R*0.08,cy+R*0.06,R*0.56,(255,255,255,255)); star(b,cx+R*0.40,cy-R*0.38,R*0.22,(255,255,255,255))
    out=Image.alpha_composite(out,B)
    # 글자: 아래쪽에 굵은 흰 글씨, 폭에 맞춰 크기 자동 조절
    maxw=S*0.86*scale; fs=int(S*0.2)
    while True:
        f=ImageFont.truetype(FONT,fs,index=1); bb=f.getbbox(TEXT)
        if bb[2]-bb[0]<=maxw: break
        fs-=4
    T=Image.new('RGBA',(S,S),(0,0,0,0)); t=ImageDraw.Draw(T)
    tx=S/2-(bb[2]-bb[0])/2-bb[0]; ty=S/2+S*0.305*scale-(bb[3]-bb[1])/2-bb[1]
    ts=Image.new('RGBA',(S,S),(0,0,0,0)); ImageDraw.Draw(ts).text((tx,ty+S*0.008),TEXT,font=f,fill=(0,50,65,150))
    out=Image.alpha_composite(out,ts.filter(ImageFilter.GaussianBlur(S*0.01)))
    t.text((tx,ty),TEXT,font=f,fill=(255,255,255,255)); out=Image.alpha_composite(out,T)
    return out.convert('RGB').resize((sz,sz),Image.LANCZOS)
if __name__=='__main__':
    icon(512).save('icon-512.png'); icon(192).save('icon-192.png'); icon(180).save('apple-touch-icon.png'); icon(512,0.80).save('icon-maskable-512.png')
