import sys,math,numpy as np,skia
S='/tmp/claude-0/s/540702409930/scratchpad/';sys.path.insert(0,S+'skill/shorts-de-bloques')
from blockyphone import characters as C,poses as Q,moods as M
from blockyphone.deferred import Deferred,Cam
W,H=2560,1440;OUT='/home/user/videos-con-ia/canal/banner.png'
R=Deferred(W,H,shadow_res=3072);sh0=R.shade;cap={}
def shade(ids,*a,**k):
    cap['ids']=ids.copy();return sh0(ids,*a,**k)
R.shade=shade;R.vig2=np.ones_like(R.vig2)
u=C.dims(C.look_of('teen'))['u'];objs=[]
def add(look,gid,expr,x,z=0,ld=(0,0),over=None,**k):
    objs.extend(C.build(C.look_of(look,over or {}),Q.pose(x=x*u,z=z*u,**k),expr,0,gid=gid,look_dir=ld))
leo=dict(shirt='#f08a1e')
YAW=-.08;ca,sa=math.cos(YAW),math.sin(YAW);X=-5.7
add('teen','leo','shock',X,yaw=YAW,armL=1.5,outL=0,armR=.1,outR=.12,headYaw=.2,headRoll=.07,ld=(.8,0),over=leo)
ax,az=1.5,1.3
add('teen','tiny','o',X+ax*ca+az*sa-.0,-ax*sa+az*ca,lift=4.0*u,outL=2.8,outR=2.8,over=dict(leo,scale=.26))
add('grandpa','abu','smile',5.75,yaw=-.15,headRoll=.06,ld=(-.5,0),armL=.1,armR=.1,over=dict(acc=[],shirt='#8a4a78'))
add('girl','mia','joy',9.25,-1.2,yaw=-.2,outL=2.95,armR=.1)
mood=M.get('day');mood.clouds=0;mood.dof=0;mood.sun_az=-mood.sun_az;mood.hemi*=.9
D=40*u;PX=110;fov=2*math.degrees(math.atan(H/2/PX/40));cy=4.5*u
cam=Cam((0,cy+1.2*u,D),(0,cy,0),fov,0,W,H)
img=R.render(objs,cam,mood,(),focus=None).copy()
ch=skia.Image.fromarray(np.ascontiguousarray(np.dstack([img,((cap['ids']>0)*255).astype(np.uint8)])),colorType=skia.kRGBA_8888_ColorType,alphaType=skia.kUnpremul_AlphaType)
s=skia.Surface(W,H);c=s.getCanvas();mid=(W/2,720)
c.drawPaint(skia.Paint(Shader=skia.GradientShader.MakeRadial(mid,1450,[0xFF36E0E6,0xFF2B62E8,0xFF3A1596],[0,.5,1])))
for k in range(20):
    t=k*math.pi/10+.08;h=math.pi/40*1.1;pa=skia.Path();pa.moveTo(*mid)
    for d in(-h,h):pa.lineTo(mid[0]+3000*math.cos(t+d),mid[1]+3000*math.sin(t+d))
    pa.close();c.drawPath(pa,skia.Paint(AntiAlias=True,Shader=skia.GradientShader.MakeRadial(mid,1400,[0x00FFFFFF,0x38FFFFFF,0x18FFFFFF],[.1,.5,1])))
c.drawOval(skia.Rect.MakeLTRB(-500,1120,W+500,2300),skia.Paint(AntiAlias=True,Color=0xFF2A1478))
def sil(r,col,b=0,dy=0):
    f=skia.ImageFilters.Dilate(r,r)
    if b:f=skia.ImageFilters.Blur(b,b,skia.TileMode.kDecal,f)
    c.drawImage(ch,0,dy,skia.SamplingOptions(),skia.Paint(ImageFilter=skia.ImageFilters.ColorFilter(skia.ColorFilters.Blend(col,skia.BlendMode.kSrcIn),f)))
sil(10,0x99100030,22,12);sil(8,0xFFFFFFFF,1);c.drawImage(ch,0,0)
tf=skia.Typeface.MakeFromFile(S+'skill/shorts-de-bloques/blockyphone/fonts/Poppins-ExtraBold.ttf')
def text(tx,w,y,cols):
    f=skia.Font(tf,100);z=100*w/f.measureText(tx);f=skia.Font(tf,z);f.setSubpixel(True);b=skia.TextBlob.MakeFromString(tx,f);x=W/2-w/2
    st=lambda col,sw,dy=0:c.drawTextBlob(b,x,y+dy,skia.Paint(AntiAlias=True,Color=col,Style=skia.Paint.kStrokeAndFill_Style,StrokeWidth=sw,StrokeJoin=skia.Paint.kRound_Join))
    st(0xFF1A0B4A,30,9);st(0xFF1A0B4A,30)
    c.drawTextBlob(b,x,y,skia.Paint(AntiAlias=True,Shader=skia.GradientShader.MakeLinear([(0,y-z*.72),(0,y)],cols)));return z
print(text('BLOQUES CON',690,665,[0xFFFFFFFF,0xFFDDF3FF]),text('HISTORIA',700,825,[0xFFFFE95A,0xFFFF9A1F]))
f=skia.Font(tf,33);tx='Finales que no te esperas';w=f.measureText(tx)
c.drawRoundRect(skia.Rect.MakeXYWH(W/2-w/2-26,860,w+52,54),27,27,skia.Paint(AntiAlias=True,Color=0xFF1A0B4A));c.drawString(tx,W/2-w/2,899,f,skia.Paint(AntiAlias=True,Color=0xFFFFFFFF))
im=s.makeImageSnapshot();im.save(OUT,skia.kPNG)
v=skia.Surface(1546,423);v.getCanvas().drawImage(im,-507,-508);v.makeImageSnapshot().save(S+'movil.png',skia.kPNG)
