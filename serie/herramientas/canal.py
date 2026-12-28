import sys,os,json,shutil
S='/tmp/claude-0/s/540702409930/scratchpad/';sys.path.insert(0,S+'skill/shorts-de-bloques')
import skia,numpy as np
from blockyphone import render as R,director as D
O='/home/user/videos-con-ia/canal/';P=S+'ban'
for f in('words.json','script.txt','timings.json','voice.wav'):shutil.copy('/home/user/videos-con-ia/serie/cap4/'+f,P)
o={"shirt":"#e0912c"}
def go(shots,cast,w,h,t,out,mood='day'):
    json.dump(dict(title='x',set='street',mood=mood,cast=cast,shots=shots,captions=False,end_pad=.5),open(P+'/storyboard.json','w'))
    D.build(P)
    for k in list(R.SIZES if hasattr(R,'SIZES') else R.QUALITY):
        q=R.SIZES if hasattr(R,'SIZES') else R.QUALITY
        if k=='final':q[k]=(w,h)+tuple(q[k][2:]) if not isinstance(q[k][0],tuple) else ((w,h),)+tuple(q[k][1:])
    im=R.load(P).frame(int(t*30));a=np.ascontiguousarray(np.dstack([im,np.full(im.shape[:2],255,np.uint8)]))
    return skia.Image.fromarray(a,colorType=skia.kRGBA_8888_ColorType)
L=lambda s,x,z,l="teen",e="joy",**k:dict(look=l,at=[x,z],face="cam",over=dict(k,scale=s))
sh=lambda on,fr,d,do,**k:[dict(w=0,frame=fr,on=on,angle=0,lock=True,fg=False,dist=d,do=do,**k)]
im=go(sh('leo','face',.9,[dict(w=0,who='leo',look='cam',expr='grin')]),{"leo":L(1,0,.5,**o)},800,800,.9,'p')
im.save(O+'perfil.png',skia.kPNG)
c={"a":L(1,-2.2,.4,**o),"b":L(.97,2.2,.4,"grandpa",acc=[],shirt="#7a4a6a"),"m":L(1,3.5,.1,"girl"),"n":L(.35,-3.3,.6,**o)}
do=[dict(w=0,who=x,look='cam',expr=e) for x,e in(('a','grin'),('b','smile'),('m','joy'),('n','o'))]
im=go(sh(['a','b'],'two',1.8,do,cast=list(c)),c,2560,1440,.9,'b')
s=skia.Surface(2560,1440);v=s.getCanvas();v.drawImage(im,0,0)
tf=skia.Typeface.MakeFromFile(S+'skill/shorts-de-bloques/blockyphone/fonts/Poppins-ExtraBold.ttf')
for tx,z,y in(('Bloques con Historia',80,712),('Historias cortas, finales inesperados',42,785)):
    f=skia.Font(tf,z);w=f.measureText(tx);b=skia.TextBlob.MakeFromString(tx,f)
    v.drawTextBlob(b,1280-w/2,y,skia.Paint(AntiAlias=True,Color=0xFF121018,Style=skia.Paint.kStroke_Style,StrokeWidth=z*.16,StrokeJoin=skia.Paint.kRound_Join))
    v.drawTextBlob(b,1280-w/2,y,skia.Paint(AntiAlias=True,Color=skia.ColorWHITE))
s.makeImageSnapshot().save(O+'banner.png',skia.kPNG)
