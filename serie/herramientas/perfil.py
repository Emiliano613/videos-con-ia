import sys,math,numpy as np,skia
S='/tmp/claude-0/s/540702409930/scratchpad/';sys.path.insert(0,S+'skill/shorts-de-bloques')
from blockyphone import characters as C,poses as Q,moods as M
from blockyphone.deferred import Deferred,Cam
N=1600;OUT='/home/user/videos-con-ia/canal/perfil.png'
R=Deferred(N,N,shadow_res=3072);sh0=R.shade;cap={}
def shade(ids,*a,**k):
    cap['ids']=ids.copy();return sh0(ids,*a,**k)
R.shade=shade
R.vig2=np.ones_like(R.vig2)
big=C.look_of('teen',dict(shirt='#f08a1e',scale=1.0));u=C.dims(big)['u']
YAW=0.02;ARM=1.5
p=Q.pose(yaw=YAW,armR=ARM,outR=0,headYaw=-.24,headPitch=.05,headRoll=-.07,armL=.1)
objs=C.build(big,p,'shock',0,gid='big',look_dir=(-1,0))
# punta del brazo levantado (hombro derecho del personaje, x negativo o positivo segun el motor)
arms=[]
for o in objs:
    c=np.asarray(o.M if hasattr(o,'M') else o.m)[:3,3];arms.append(c)
hand=max(arms,key=lambda c:c[2]);print('u',u,'hand',hand)
tiny=C.look_of('teen',dict(shirt='#f08a1e',scale=.26))
ca,sa=math.cos(YAW),math.sin(YAW);ax,az=-1.5*u,1.35*u
q=Q.pose(x=ax*ca+az*sa,z=-ax*sa+az*ca,lift=4.0*u,yaw=-.05,outL=2.8,outR=2.8,headPitch=-.05)
objs+=C.build(tiny,q,'shock',0,gid='tiny',look_dir=(0,0))
mood=M.get('day');mood.clouds=0;mood.dof=0
mood.hemi=mood.hemi*.85
cam=Cam((-.5*u,5.0*u,6.1*u),(-.42*u,4.6*u,0),42,0,N,N)
img=R.render(objs,cam,mood,(),focus=None).copy()
a=((cap['ids']>0)*255).astype(np.uint8)
rgba=np.ascontiguousarray(np.dstack([img,a]))
ch=skia.Image.fromarray(rgba,colorType=skia.kRGBA_8888_ColorType,alphaType=skia.kUnpremul_AlphaType)
s=skia.Surface(N,N);c=s.getCanvas();mid=(N/2,N*.45)
c.drawPaint(skia.Paint(Shader=skia.GradientShader.MakeRadial(mid,N*.72,[0xFF36E0E6,0xFF2B62E8,0xFF3A1596],[0,.5,1])))
for k in range(16):
    t=k*math.pi/8+.1;h=math.pi/32*1.5;pa=skia.Path();pa.moveTo(*mid)
    for d in(-h,h):pa.lineTo(mid[0]+2*N*math.cos(t+d),mid[1]+2*N*math.sin(t+d))
    pa.close();c.drawPath(pa,skia.Paint(AntiAlias=True,Shader=skia.GradientShader.MakeRadial(mid,N*.75,[0x00FFFFFF,0x38FFFFFF,0x18FFFFFF],[0.1,.5,1])))
def sil(r,col,blur=0,dy=0):
    f=skia.ImageFilters.Dilate(r,r) if r else None
    if blur:f=skia.ImageFilters.Blur(blur,blur,skia.TileMode.kDecal,f)
    c.drawImage(ch,0,dy,skia.SamplingOptions(),skia.Paint(ImageFilter=skia.ImageFilters.ColorFilter(skia.ColorFilters.Blend(col,skia.BlendMode.kSrcIn),f)))
sil(20,0x99100030,34,18);sil(15,0xFFFFFFFF,1.5)
c.drawImage(ch,0,0)
big_=s.makeImageSnapshot()
o=skia.Surface(800,800);o.getCanvas().drawImageRect(big_,skia.Rect.MakeWH(800,800),skia.SamplingOptions(skia.FilterMode.kLinear,skia.MipmapMode.kLinear));im=o.makeImageSnapshot();im.save(OUT,skia.kPNG)
v=skia.Surface(1100,640);w=v.getCanvas();w.clear(0xFFFFFFFF)
for x,d in((10,620),(660,160),(860,64),(960,36)):
    w.save();w.clipPath(skia.Path.Circle(x+d/2,10+d/2,d/2),True);w.drawImageRect(im,skia.Rect.MakeXYWH(x,10,d,d),skia.SamplingOptions(skia.FilterMode.kLinear,skia.MipmapMode.kLinear));w.restore()
v.makeImageSnapshot().save(S+'circ.png',skia.kPNG)
