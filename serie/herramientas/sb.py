import json
R='/home/user/videos-con-ia/serie/'
OR={"shirt":"#e0912c"}
def leo(sc,at="center",**k): return dict(look="teen",at=at,face="cam",over=dict(OR,scale=sc),**k)
def abu(sc,at="center",**k): return dict(look="grandpa",at=at,face="cam",over=dict(acc=[],scale=sc,shirt="#7a4a6a"),**k)
mia=dict(look="girl",at="center",face="cam")
clerk=dict(look="clerk",at="center",face="cam",over=dict(acc=[]))
def sh(w,frame,on,do,angle=0,**k):
    d=dict(w=w,frame=frame,on=on,angle=angle,lock=True); d.update(k)
    d['do']=[dict(w=a,who=b,**c) for a,b,c in do]; return d
def tp(x,z,f="cam",**k): return dict(act="teleport",to=[x,z],face=f,**k)
CAM=dict(look="cam")
OUT={'cap1':'Sigue en el cap. 2','cap2':'Sigue en el cap. 3','cap3':'Final en el cap. 4','cap4':'Te leo en comentarios'}
def save(c,title,cast,shots,pad,**k):
    k.update(badge='CAPÍTULO %s DE 4'%c[-1],outro=OUT[c],outro_s=1.3)
    pad+=.5
    st='street'                       # set_args solo cuenta si el plano nombra su escenario
    for x in shots:
        st=x.get('set',st)
        if 'set_args' in x: x['set']=st
    json.dump(dict(title=title,set="street",mood="day",end_pad=pad,cast=cast,shots=shots,**k),open(R+c+'/storyboard.json','w'),ensure_ascii=False,indent=1)
NF=dict(fg=False)
WALL={"poster":"FAMILIA","wall":"#c4a27c","blanket":"#8a3a4a"}   # casa del abuelo
def LE(n): return {"poster":"LEO"}

# ---------------- 1
save('cap1','Cada promesa rota te encoge | Cap. 1 🤏',
 dict(leo=leo(1.0,hold="sign:PROMESA"),mia=mia,clerk=clerk,abuelo=abu(.97),mini=abu(.3)),[
 sh(0,'medium','leo',[(0,'leo',dict(**CAM,expr='grin',say=[0,2],hands=False))],-8,cast=['leo'],dist=1.4,set_args={}),
 sh(3,'two',['leo','mia'],cast=['leo','mia'],do=[(3,'leo',tp(.55,.5)),(3,'mia',tp(-.6,.3,20,look=[.6,1,2.5],expr='smile')),(5,'leo',dict(wear={"scale":.82},expr='shock',hold=None)),(6,'mia',dict(act='recoil',expr='o'))],dist=.95),
 sh(8,'medium','leo',[(8,'leo',dict(hold='phone',expr='smile',**CAM,say=[9,10],hands=False))],15,cast=['leo'],dist=.95),
 sh(11,'medium','abuelo',[(11,'abuelo',tp(.3,-.2,10,hold='cup',expr='smile',look=[2,1.2,3])),(13,'abuelo',dict(expr='sad'))],-10,cast=['abuelo'],set='room',mood='golden',set_args=WALL,**NF),
 sh(14,'full','leo',[(14,'leo',dict(act='shrug',expr='sly',hold=None)),(15,'leo',dict(wear={"scale":.66},expr='shock'))],10,cast=['leo'],set='street',mood='day',set_args={},fg=False),
 sh(16,'two',['clerk','leo'],[(16,'leo',tp(.6,.7,-25,hold='money',expr='grin',look=[-.5,1.5,2.5])),(16,'clerk',tp(-.5,.3,25,expr='smile',look=[.6,.9,2.2]))],cast=['leo','clerk'],set='shop',set_args={"sign":"TIENDA"},**NF),
 sh(20,'two',['clerk','leo'],[(20,'leo',dict(wear={"scale":.5},expr='shock',hold=None)),(20,'clerk',dict(expr='angry',act='shake'))],0,dist=.9,**NF),
 sh(21,'close','mia',[(21,'mia',tp(0,.4,0,expr='worried',**CAM)),(22,'mia',dict(say=[21,28],hands=False)),(24,'mia',dict(act='shake'))],10,cast=['mia'],set='street',mood='golden',set_args={},**NF),
 sh(26,'two',['mia','leo'],[(26,'mia',dict(act='teleport',to=[-.45,.4],face=25,look=[.5,.5,2],expr='worried')),(26,'leo',tp(.45,.7,-20,look=[-.3,1.6,2.5],expr='o'))],cast=['mia','leo'],dist=.9,**NF),
 sh(29,'close','leo',[(29,'leo',dict(expr='joy',**CAM,face='cam')),(32,'leo',dict(expr='sly',act='nod'))],-10,cast=['leo'],dist=.8,**NF),
 sh(35,'full','leo',[(35,'leo',tp(-1.0,.2,-30,expr='worried',look=[-2.2,.8,-.6])),(37,'leo',dict(act='jump'))],30,cast=['leo'],set='room',mood='night',set_args=LE(1),world_angle=True,dist=.8,**NF),
 sh(40,'close','leo',[(40,'leo',dict(face=20,expr='sad',**CAM))],0,dist=.85,**NF),
 sh(43,'face','leo',[(43,'leo',dict(expr='sleepy',**CAM)),(45,'leo',dict(expr='shock',act='pop',look=[2.5,.8,2.5]))],0,**NF),
 sh(48,'full','leo',[(48,'leo',tp(.3,.5,0,expr='o',look=[-2,1,2])),(50,'leo',dict(look=[2.5,1,2])),(51,'leo',dict(act='shrug',expr='neutral'))],0,dist=.62,**NF),
 sh(52,'face','leo',[(52,'leo',dict(expr='worried',**CAM)),(54,'leo',dict(expr='shock',look=[.7,.0,1.6]))],0,**NF),
 sh(55,'full',['leo','mini'],[(55,'mini',tp(.85,.75,0,expr='smile',**CAM)),(55,'leo',dict(expr='shock',act='recoil')),(56,'mini',dict(act='wave',side='R'))],0,cast=['leo','mini'],dist=.5,height='high',**NF),
 ],.7)

# ---------------- 2
save('cap2','El abuelo diminuto | Cap. 2 😢',
 dict(leo=leo(.5,[.25,.5]),mini=abu(.3,[.8,.75]),grande2=abu(.97,[-.4,.4]),grande=abu(.97),papa=dict(look="dad",at="center",face="cam",over={"acc":[]}),nino=dict(look="kid",at="center",face="cam",over={"shirt":"#e0912c","acc":[],"hair_style":"swept","hair":"#3a2418","scale":.62})),[
 sh(0,'face','leo',[(0,'leo',tp(.25,.5,0,expr='shock',look=[.8,.0,1.6]))],0,cast=['leo'],set='room',mood='night',set_args=LE(2),**NF),
 sh(3,'full',['leo','mini'],cast=['leo','mini'],do=[(3,'mini',tp(.8,.75,0,expr='smile',**CAM)),(5,'mini',dict(act='wave',side='R'))],dist=.58,**NF),
 sh(8,'face','mini',[(8,'mini',dict(expr='worried',**CAM))],0,dist=.6,**NF),
 sh(9,'full','grande',[(9,'grande',tp(.2,.3,0,expr='smile',**CAM)),(13,'grande',dict(expr='worried',look=[-1,1,3])),(14,'grande',dict(wear={"scale":.55},expr='shock'))],8,cast=['grande'],mood='golden',set_args=WALL,dist=1.0,**NF),
 sh(17,'face','leo',[(17,'leo',dict(expr='worried',look=[.9,.4,2.5])),(19,'leo',dict(act='shake'))],0,cast=['leo','mini'],mood='night',set_args=LE(2),**NF),
 sh(22,'full',['leo','mini'],[(22,'leo',dict(look=[1.0,.1,1.6],expr='sad',say=[22,26],hands=False)),(22,'mini',dict(look=[0,.9,2.2],expr='sad'))],0,dist=.56,**NF),
 sh(27,'two',['grande2','papa'],[(27,'grande2',tp(-.35,.4,15,expr='neutral',look=[.5,1.3,3],hold='sign:PROMESA')),(27,'papa',tp(.7,.3,-15,expr='smile',look=[-.5,1.3,3])),(29,'papa',dict(act='nod')),],0,cast=['grande2','papa'],mood='golden',set_args=WALL,dist=1.2,**NF),
 sh(32,'two',['grande2','nino'],[(32,'grande2',dict(hold=None,act='wave',side='R',expr='joy')),(32,'nino',tp(.45,.7,-10,expr='joy',**CAM)),(34,'nino',dict(act='cheer'))],0,cast=['grande2','nino'],**NF),
 sh(36,'medium','grande2',[(36,'grande2',tp(.4,-.4,10,hold='cup',expr='sad',look=[2,.8,3])),(39,'grande2',dict(look=[0,.3,3],expr='cry'))],-8,cast=['grande2'],mood='night',**NF),
 sh(42,'face','leo',[(42,'leo',dict(expr='sad',**CAM)),(45,'leo',dict(expr='cry',look=[.3,0,2.5]))],0,cast=['leo'],mood='night',set_args=LE(2),**NF),
 sh(49,'full',['leo','mini'],[(49,'leo',dict(look=[1,.1,1.6],expr='worried')),(52,'mini',dict(wear={"scale":.17},expr='shock',**CAM)),(53,'leo',dict(act='recoil',expr='shock'))],0,cast=['leo','mini'],dist=.58,**NF),
 sh(55,'face','mini',[(55,'mini',dict(expr='sad',**CAM,say=[55,59],hands=False))],0,dist=.38,**NF),
 ],.75)

# ---------------- 3
save('cap3','Tenía hasta el amanecer | Cap. 3 🌅',
 dict(leo=leo(.5,[.2,.4]),mini=abu(.17,[.6,.7]),mia=mia,clerk=clerk),[
 sh(0,'face','mini',[(0,'mini',tp(.6,.7,0,expr='sad',**CAM)),(3,'mini',dict(act='pop',expr='worried'))],0,cast=['mini'],set='room',mood='night',set_args=LE(3),dist=.4,**NF),
 sh(4,'face','leo',[(4,'leo',tp(.2,.4,0,expr='cry',**CAM))],0,cast=['leo'],**NF),
 sh(7,'full','mini',[(7,'mini',tp(-.1,.7,0,expr='smile')),(8,'mini',dict(act='walk',to=[.35,.7]))],0,cast=['mini'],dist=.42,**NF),
 sh(13,'close','leo',[(13,'leo',tp(0,.5,0,expr='neutral',**CAM,say=[13,22])),(19,'leo',dict(expr='angry',act='nod'))],10,cast=['leo'],set='street',mood='night',set_args={},dist=.8,fg=False),
 sh(18,'full','leo',[(18,'leo',dict(act='run',to=[1.3,.5],expr='angry'))],0,world_angle=True,dist=.9,**NF),
 sh(23,'two',['clerk','leo'],[(23,'clerk',tp(-.5,.3,20,expr='o',look=[.6,.8,2.2])),(23,'leo',dict(act='run',**{'from':[1.2,.7],'to':[.55,.7]},hold='money',expr='angry'))],cast=['leo','clerk'],set='shop',mood='day',set_args={"sign":"TIENDA"},**NF),
 sh(28,'two',['clerk','leo'],[(28,'leo',dict(face=-15,look=[-.5,1.4,2.5],expr='smile')),(29,'clerk',dict(act='nod',expr='smile')),(31,'leo',dict(wear={"scale":.7},hold=None,expr='joy'))],0,dist=.92,**NF),
 sh(32,'two',['mia','leo'],[(32,'mia',tp(-.5,.4,15,expr='neutral',look=[.5,1.0,2.5])),(32,'leo',tp(.5,.5,-15,expr='sad',look=[-.5,1.3,2.5])),(33,'leo',dict(act='confess')),(36,'mia',dict(expr='joy')),(37,'leo',dict(wear={"scale":.86},expr='joy'))],cast=['leo','mia'],set='street',mood='night',set_args={},**NF),
 sh(39,'close','mia',[(39,'mia',dict(face='cam',**CAM,expr='shock',say=[39,45],hands=False)),(41,'mia',dict(act='point',side='R'))],0,cast=['mia'],dist=1.15,**NF),
 sh(46,'full','leo',[(46,'leo',dict(act='run',**{'from':[-1.2,.6],'to':[1.4,.6]},expr='worried')),(49,'leo',dict(**CAM))],0,cast=['leo'],mood='golden',world_angle=True,**NF),
 sh(51,'medium','leo',[(51,'leo',tp(0,.4,0,expr='o',**CAM)),(53,'leo',dict(act='stagger',dur=.8))],10,dist=1.05,**NF),
 sh(55,'close','leo',[(55,'leo',tp(.2,.6,0,expr='smile',look=[2,1,2.5]))],0,set='room',mood='golden',set_args=WALL,**NF),
 sh(58,'close','leo',[(58,'leo',dict(expr='worried',look=[-2,1.2,2.5])),(61,'leo',dict(expr='shock',look='cam'))],-8,dist=.8,**NF),
 sh(64,'wide','leo',[(64,'leo',dict(face=160,look=[-1,.6,-2]))],0,world_angle=True,height='high',dist=.95,**NF),
 sh(67,'face','leo',[(67,'leo',dict(face=0,expr='cry',**CAM))],0,**NF),
 ],.75)

# ---------------- 4
save('cap4','La última promesa | Cap. 4 (FINAL) ❤️',
 dict(leof=leo(1.0),abuf=abu(.97),leo=leo(.86,[.2,.5]),mini=abu(.15,[.85,.9]),leog=leo(1.0),abug=abu(.97),mia=mia),[
 sh(0,'close','leo',[(0,'leo',tp(.2,.5,0,expr='shock',**CAM)),(1,'leo',dict(expr='sad'))],10,cast=['leo'],set='room',mood='golden',set_args=WALL,**NF),
 sh(4,'wide','leo',[(4,'leo',dict(look=[-2,.8,2],expr='worried')),(6,'leo',dict(look=[2.5,.8,2]))],0,world_angle=True,dist=.85,height='high',**NF),
 sh(9,'medium','leo',[(9,'leo',dict(hold='letter',expr='o',look=[-.1,.7,1.6]))],0,**NF),
 sh(13,'face','leo',[(13,'leo',dict(expr='sad',look=[0,.7,2.0])),(16,'leo',dict(expr='worried'))],8,dist=1.1,**NF),
 sh(19,'face','leo',[(19,'leo',dict(expr='cry',**CAM,hold=None)),(22,'leo',dict(expr='o',look=[1.5,.6,2]))],0,**NF),
 sh(25,'face','mini',[(25,'mini',tp(.85,.9,0,expr='shock',**CAM,say=[25,29],hands=False)),(27,'mini',dict(act='wave',side='R'))],0,cast=['leo','mini'],dist=.36,**NF),
 sh(30,'full',['leo','mini'],[(30,'leo',dict(expr='shock',look=[.9,0,1.6],act='pop')),(33,'mini',dict(act='cheer',expr='joy')),(34,'leo',dict(expr='joy'))],0,dist=.62,**NF),
 sh(37,'close','leo',[(37,'leo',dict(expr='smile',**CAM,act='confess'))],0,cast=['leo'],**NF),
 sh(42,'two',['leo','mini'],[(42,'mini',tp(.75,.6,0,expr='joy',**CAM)),(42,'leo',dict(act='walk',**{'from':[-.6,.6],'to':[-.2,.6]},hold='icecream',expr='grin')),(43,'mini',dict(wear={"scale":.45}))],0,cast=['leo','mini'],mood='day',dist=.72,**NF),
 sh(44,'two',['leo','mini'],[(44,'leo',dict(face=0,look='cam',hold=None,expr='joy')),(45,'mini',dict(wear={"scale":.7},act='cheer')),(47,'mini',dict(wear={"scale":.97})),(47,'leo',dict(wear={"scale":1.0},act='cheer'))],0,dist=1.05,**NF),
 sh(50,'two',['leog','abug'],[(50,'leog',tp(-.5,.4,10,expr='neutral',look='cam',say=[50,54],hands=False)),(50,'abug',tp(.5,.4,-10,expr='smile',look='cam'))],0,cast=['leog','abug'],set='street',mood='golden',dist=.9,**NF),
 sh(55,'wide',['leog','mia','abug'],[(55,'leog',tp(-1.0,.2,0,expr='smile',**CAM)),(55,'abug',tp(1.0,.2,0,expr='smile',**CAM)),(55,'mia',tp(0,1.0,0,expr='smile',**CAM)),(58,'leog',dict(wear={"scale":1.75},expr='joy')),(58,'abug',dict(wear={"scale":1.65},expr='joy')),(59,'mia',dict(expr='o')),(60,'leog',dict(act='cheer',jump=False)),(61,'mia',dict(act='clap',expr='joy'))],0,cast=['leog','abug','mia'],height='low',dist=1.12,**NF),
 sh(62,'close','leof',[(62,'leof',tp(0,.6,0,expr='smile',**CAM)),(63,'leof',dict(say=[63,65]))],8,cast=['leof'],dist=1.15,**NF),
 sh(65,'two',['leof','abuf'],[(65,'leof',tp(-.45,.5,0,**CAM,expr='smile')),(65,'abuf',tp(.5,.5,0,**CAM,expr='love')),(68,'abuf',dict(act='wave',side='R'))],0,cast=['leof','abuf'],dist=.92,**NF),
 ],.8)
