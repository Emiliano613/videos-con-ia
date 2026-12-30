import json,sys
R='/home/user/videos-con-ia/inmortal/'
L='leo';M='luna';V='vecina';K='tendero';T='tono';E='elias'
cast=dict(leo=dict(look="teen",at="center",face="cam",over=dict(shirt="#e0a020",hair="#f4f2fa",skin="#dba884",pants="#38405a",accent="#fff4d8",scale=.96)),
 luna=dict(look="girl",at="center",face="cam",over=dict(acc=[],shirt="#8a5ad0",scale=.84)),
 vecina=dict(look="mom",at="center",face="cam",over=dict(shirt="#2f8fd0",inner="#ffffff",hair="#7a2e1e",pants="#26304a")),
 tendero=dict(look="clerk",at="center",face="cam",over=dict(acc=[],scale=1.12)),
 tono=dict(look="kid",at="center",face="cam",over=dict(cap="#e0492f",shirt="#2fa39a",scale=.84)),
 elias=dict(look="grandpa",at="center",face="cam",over=dict(acc=["beanie"],beanie="#3f8f5a",scale=.97,mustache="#e6e2da")))
def sh(w,frame,on,do,angle=0,fx=(),**k):
    d=dict(w=w,frame=frame,on=on,angle=angle,lock=True,fg=False);d.update(k);d['do']=[dict(w=a,who=b,**c) for a,b,c in do]
    if fx: d['fx']=list(fx)
    return d
def tp(x,z,f="cam",**k): return dict(act="teleport",to=[x,z],face=f,**k)
def do(a,**k): return dict(act=a,**k)
def F(p,a,b=None,w=None,d=0.,dur=1.,**k):
    r=dict(p=p,a=a,d=d,dur=dur,**k)
    if b: r['b']=b
    if w is not None: r['w']=w
    return r
CAM=dict(look="cam")
def ST(m='day'): return dict(set='street',mood=m,set_args={})
TI=dict(set='shop',mood='day',set_args={"sign":"TIENDA"})
def CE(m='night'): return dict(set='room',mood=m,set_args={"photo":2,"wall":"#b09a78","blanket":"#5a6a4a"})
GH=dict(wear={"ghost":"1"});NG=dict(wear={"ghost":""})
def orb(c): return dict(wear={"orb":c})
CV,CK,CT,CM='#4ab8ff','#ff7a3a','#7dff8a','#c88aff'
P1=[
 sh(0,'wide',[L,K,V],[(0,L,tp(0,.7,0,expr='smile',**CAM)),(0,V,tp(-.85,-.7,0,expr='joy',**CAM)),(0,V,do('fly',h=1.35,rise=0)),(0,K,tp(.95,-1.0,0,expr='grin',**CAM)),(0,K,do('lift')),(0,T,tp(-.85,.9,0,expr='grin',**CAM)),(0,T,GH),(3,T,do('wave',side='R')),(0,E,tp(9,9,0))],0,
   [F('car',[.95,2.2,-1.0],yaw=.3)],cast=[L,V,K,T],world_angle=True,fixed=True,dist=1.38,**ST()),
 sh(7,'medium',V,[(7,V,tp(-.6,-.6,0,expr='joy',**CAM)),(7,V,do('fly',h=1.5,rise=.55)),(10,V,dict(look='cam'))],0,cast=[V],height='low',dist=1.4,**ST()),
 sh(11,'insert',K,[(11,K,tp(0,-1.2,0,expr='angry',**CAM)),(11,K,do('lift')),(14,K,dict(expr='grin'))],-8,[F('car',[0,.0,-1.2],[0,2.2,-1.2],dur=.45,ease='back',yaw=.35)],cast=[K],at=[0,1.85,-1.2],world_angle=True,fixed=True,dist=6.6),
 sh(18,'medium',T,[(18,T,tp(0,.2,0,expr='sly',**CAM)),(20,T,dict(act='pop')),(20,T,GH),(21,T,do('wave',side='R'))],0,cast=[T],dist=1.15),
 sh(22,'close',M,[(22,M,tp(0,.3,0,expr='sly',**CAM)),(22,M,orb(CM)),(27,M,dict(expr='grin')),(28,M,do('nod'))],8,cast=[M],dist=1.1),
 sh(29,'two',[M,L],[(29,M,tp(.5,.3,-25,expr='grin',look=[-.5,1.5,1.7],say=[29,32],hands=False)),(29,L,tp(-.5,.3,20,expr='o',look=[.5,1.2,1.7])),(30,M,do('point',side='R')),(29,M,orb(''))],0,[F('pizza',[-.5,1.8,.3],[-.5,1.9,.3],w=30,s0=.2,s1=.8,ease='back',dur=.3)],cast=[M,L],dist=1.22),
 sh(33,'close',L,[(33,L,tp(0,.2,0,expr='worried',**CAM)),(34,L,do('shrug'))],0,cast=[L]),
 sh(35,'full',L,[(35,L,dict(expr='sad',look=[0,.3,2]))],0,height='high',dist=1.05,world_angle=True),
 sh(39,'two',[T,L,V],[(39,T,NG),(39,T,tp(-.95,.2,20,expr='grin',look=[0,1.3,.6])),(39,V,tp(.95,.2,-20,expr='smile',look=[0,1.3,.6])),(39,L,tp(0,.3,0,expr='sad',hold='sign:EL NORMAL',**CAM)),(41,T,do('point',side='L'))],0,cast=[T,L,V]),
 sh(45,'insert',L,[(45,L,dict(hold=None))],0,[F('car',[-8.0,0,-7.4],[-3.8,0,-6.2],dur=2.1,yaw=1.33,args=dict(col='#2f6ad0'))],cast=[E],at=[-4.8,1.0,-6.4],dist=8,world_angle=True,fixed=True),
 sh(53,'full',M,[(53,M,tp(1.2,-5.4,-30,expr='shock',look=[-2.5,1.1,-2.5])),(54,M,do('recoil'))],0,[F('car',[-4.6,0,-6.6],[-1.9,0,-6.6],dur=1.4,yaw=1.5,args=dict(col='#2f6ad0'))],cast=[M],world_angle=True,dist=1.45),
 sh(57,'full',L,[(57,L,do('run',**{'from':[-1.4,-3.2],'to':[.9,-4.6]},expr='angry'))],0,cast=[L],world_angle=True,dist=1.1),
 sh(58,'two',[L,M],[(58,L,tp(.55,-5.2,75,expr='angry',look=[1.6,1,-5])),(58,L,do('shove')),(58,M,do('run',**{'from':[1.15,-5.2],'to':[2.3,-4.6]},expr='shock'))],0,[F('car',[-3.4,0,-6.7],[-2.2,0,-6.7],dur=.8,yaw=1.5,args=dict(col='#2f6ad0'))],cast=[L,M],world_angle=True,dist=1.2),
 sh(60,'close',L,[(60,L,tp(.6,-5.3,-25,expr='shock',look=[-1.6,1.2,-2.4]))],0,[F('car',[-3.9,0,-6.8],[-1.9,0,-6.8],dur=.9,yaw=1.5,args=dict(col='#2f6ad0'))],cast=[L],world_angle=True,dist=1.25),
 sh(65,'insert',L,[(65,L,tp(0,.4,0,expr='peace',look=None)),(65,L,do('lie'))],0,cast=[L],at=[0,.3,.2],height='cenit',world_angle=True,fixed=True,dist=1.9,**ST('oscuro')),
 sh(69,'insert',L,[(71,L,dict(expr='o')),(72,L,dict(expr='shock'))],0,cast=[L],at=[0,.3,.2],height='cenit',world_angle=True,fixed=True,dist=1.6,**ST('day')),
 sh(74,'full',L,[(74,L,tp(0,.3,0,expr='o',look=[.4,.7,1.4])),(76,L,do('cheer',expr='joy',**CAM))],0,cast=[L]),
 sh(79,'two',[M,L],[(79,M,tp(-.45,.3,20,expr='joy',look=[.5,1.5,1.7],say=[79,81])),(79,L,tp(.45,.3,-15,expr='grin',look=[-.4,1.2,1.7])),(80,M,do('jump'))],0,cast=[M,L]),
 sh(82,'full',L,[(82,L,tp(0,.2,0,expr='grin',hold='sign:INMORTAL',**CAM))],0,cast=[L],dist=1.3),
 sh(87,'two',[V,L,K],[(87,L,tp(0,.5,0,expr='joy',hold=None,**CAM)),(87,V,tp(-1.0,.1,0,expr='joy',**CAM)),(87,K,tp(1.0,.0,0,expr='joy',**CAM)),(87,L,do('dance')),(87,V,do('dance')),(87,K,do('dance'))],0,[F('confetti',[0,.6,.2],[0,-1.4,.2],dur=3.6)],cast=[V,L,K],dist=.98,**ST('golden')),
 sh(93,'close',L,[(93,L,tp(0,.4,0,expr='sly',**CAM)),(97,L,dict(expr='grin'))],-8,cast=[L]),
 sh(99,'full',L,[(99,L,tp(0,.2,0,expr='o',look=[0,4,1])),(103,L,do('recoil',expr='shock'))],0,[F('bolt',[0,1.5,.1],w=102,blink=1,end=104),F('smoke',[0,1.75,.0],[0,2.05,.0],w=103,d=.12,s0=.3,s1=.6,dur=1.0)],cast=[L],dist=1.25,**ST('night')),
 sh(104,'close',L,[(104,L,tp(0,.2,0,expr='grin',**CAM)),(104,L,do('shrug'))],0,[F('smoke',[0,1.75,-.1],[0,2.2,-.1],s0=.4,s1=.6)],cast=[L]),
 sh(105,'full',L,[(105,L,tp(0,.0,0,expr='smile',**CAM)),(107,L,dict(expr='shock',look=[0,4,.5]))],0,[F('fridge',[0,5.5,.35],[0,0,.35],w=108,dur=.42,ease='in',pre=1)],cast=[L],dist=1.3,**ST()),
 sh(110,'full',L,[(110,L,tp(.55,.35,0,expr='grin',**CAM)),(110,L,do('shrug'))],0,[F('fridge',[-.45,0,.0])],cast=[L],dist=1.25,world_angle=True,fixed=True),
 sh(111,'medium',V,[(111,V,tp(0,-.4,0,expr='smile',**CAM)),(111,V,do('fly',h=1.05,rise=0)),(113,V,dict(expr='shock'))],0,cast=[V],dist=1.4,**ST('night')),
 sh(116,'wide',V,[(116,V,tp(0,-.4,0,expr='shock')),(116,V,do('fall',h=1.05)),(118,V,dict(expr='sad'))],0,cast=[V],dist=.85),
 sh(120,'full',K,[(120,K,tp(.2,.3,0,expr='angry',hold='box',**CAM)),(120,K,do('stagger')),(125,K,dict(expr='sad'))],0,cast=[K],dist=1.25,**TI),
 sh(128,'two',[T,M],[(128,T,tp(-.45,.3,0,expr='sly',**CAM)),(128,T,GH),(131,T,dict(act='pop',expr='shock')),(131,T,NG),(128,M,tp(.55,.3,-30,expr='o',look=[-.5,1.1,1.6])),(131,M,do('point',side='R'))],0,cast=[T,M],**ST()),
 sh(134,'two',[E,L],[(134,E,tp(-.5,-.4,15,expr='neutral',look=[.5,1.4,1.0])),(134,L,tp(.6,-.4,-20,expr='worried',hold=None,look=[-.4,1.5,1.0]))],0,cast=[E,L],**CE()),
 sh(137,'close',E,[(137,E,dict(face=0,expr='worried',**CAM))],8,cast=[E]),
 sh(141,'two',[E,L],[(141,E,tp(-.45,-1.6,-60,expr='neutral',look=[-1.35,1.6,-3.1])),(141,L,tp(.35,-1.6,-70,expr='o',look=[-1.35,1.6,-3.1])),(142,E,do('point',side='R'))],0,cast=[E,L],world_angle=True,fixed=True,dist=1.25),
 sh(145,'insert',L,[(145,E,tp(9,9,0))],0,cast=[E],at=[-1.35,1.62,-3.2],dist=2.75,world_angle=True,fixed=True),
 sh(150,'insert',L,[],0,cast=[],at=[-1.55,1.62,-3.2],dist=1.15,world_angle=True,fixed=True),
 sh(153,'close',L,[(153,L,tp(0,-1.2,0,expr='shock',**CAM))],0,cast=[L],dist=1.05),
 sh(156,'close',E,[(156,E,tp(0,-1.2,0,expr='worried',**CAM,say=[156,173])),(158,E,do('shake'))],-6,cast=[E]),
 sh(162,'medium',L,[(162,L,tp(0,-1.2,0,expr='worried',look=[0,2.2,.6]))],0,[F('orb',[-.6,1.5,-1.1],s0=.2,s1=.8,dur=.3,ease='back',args=dict(col=CV)),F('orb',[0,1.8,-1.1],w=163,s0=.2,s1=.8,dur=.3,ease='back',args=dict(col=CK)),F('orb',[.6,1.5,-1.1],w=164,s0=.2,s1=.8,dur=.3,ease='back',args=dict(col=CT))],cast=[L],dist=1.55),
 sh(166,'medium',L,[(168,L,dict(expr='shock'))],0,[F('orb',[-.6,1.5,-1.1],s0=.8,args=dict(col=CV),end=168),F('orb',[0,1.8,-1.1],s0=.8,args=dict(col=CK),end=169),F('orb',[.6,1.5,-1.1],s0=.8,args=dict(col=CT),end=170)],cast=[L],dist=1.35),
 sh(171,'close',E,[(171,E,dict(expr='sad'))],8,cast=[E]),
 sh(174,'medium',M,[(174,M,tp(0,.2,0,expr='smile',**CAM)),(174,M,orb(CM)),(176,M,do('wave',side='R'))],0,cast=[M],dist=1.05,**ST('golden')),
 sh(178,'two',[M,L],[(178,M,tp(.45,.3,160,expr='worried',look=[2,6,-20])),(178,L,tp(-.45,.3,170,expr='shock',look=[2,6,-20]))],0,[F('meteor',[6,17,-46],[3.4,11.5,-38],dur=4.5,args=dict(r=2.6))],cast=[M,L],height='low',world_angle=True,dist=1.35,**ST('rojo')),
 sh(182,'close',L,[(182,L,tp(-.2,.3,0,expr='shock',look=[1,4,3])),(182,M,tp(5,.3,0))],0,cast=[L],height='low'),
]
TEAM=dict(cast=[L,M,V,K,T],world_angle=True)
P2=[
 sh(0,'medium',L,[(0,L,tp(0,.2,0,expr='worried',**CAM)),(2,L,do('shrug'))],0,[F('fridge',[-1.0,0,-.6])],cast=[L],dist=1.1,**ST('golden')),
 sh(5,'wide',V,[(5,V,tp(0,-.4,0,expr='shock')),(5,V,do('fall',h=1.1)),(6,V,orb(CV)),(8,V,orb('')),(8,V,dict(expr='sad'))],0,cast=[V],**ST('night')),
 sh(9,'medium',M,[(9,M,tp(0,.2,0,expr='worried',**CAM)),(9,M,orb(CM))],0,cast=[M],dist=1.05,**ST('golden')),
 sh(14,'two',[E,L],[(14,E,tp(-.5,-.4,20,expr='worried',look=[.5,1.4,.6])),(14,L,tp(.6,-.4,-20,expr='worried',look=[-.4,1.5,.6]))],0,cast=[E,L],**CE()),
 sh(20,'insert',L,[(20,E,tp(9,9,0,say=[20,44]))],0,cast=[E],at=[-1.35,1.62,-3.2],dist=2.75,world_angle=True,fixed=True),
 sh(23,'wide',L,[(23,L,tp(0,-.2,0,expr='joy',**CAM)),(23,L,do('fly',h=1.0,rise=.5))],0,[F('orb',[-.7,1.5,.0],[-.6,2.6,.0],dur=1.8,args=dict(col=CV)),F('orb',[.7,1.9,.0],[.68,1.2,.0],dur=1.8,args=dict(col=CK)),F('orb',[-.6,.6,.0],[-.72,1.3,.0],dur=1.8,args=dict(col=CT)),F('orb',[.45,3.0,.0],[.65,2.5,.0],dur=1.8,args=dict(col=CM))],cast=[L],world_angle=True,dist=1.05,**ST('golden')),
 sh(28,'medium',L,[(28,L,tp(0,-.2,0,expr='grin',**CAM)),(28,L,do('cheer'))],0,cast=[L],height='low'),
 sh(30,'full',L,[(30,L,tp(4.2,-.92,0,expr='sad',look=[4.2,.4,2])),(30,L,do('sit',h=.49))],0,cast=[L],world_angle=True,dist=1.25),
 sh(34,'two',[L,V],[(34,L,tp(-.55,.2,25,expr='smile',look=[.6,1.3,1.5])),(34,V,tp(.65,.2,-25,expr='o',look=[-.4,1.4,1.5])),(34,L,do('shove',dur=1.2)),(36,V,orb(CV)),(36,V,dict(expr='joy'))],0,[F('orb',[-.3,1.2,.7],[.6,1.05,.55],dur=.55,arc=.3,s0=.6,args=dict(col=CV),end=37)],cast=[L,V]),
 sh(38,'two',[K,L,T],[(38,L,tp(0,.4,0,expr='smile',**CAM)),(38,K,tp(-1.0,.1,15,expr='joy',**CAM)),(38,T,tp(1.0,.2,-15,expr='joy',**CAM)),(38,K,orb(CK)),(38,T,orb(CT)),(38,L,do('cheer',jump=False))],0,[F('orb',[0,1.3,.9],[-.95,1.15,.7],dur=.5,arc=.4,args=dict(col=CK),end=39),F('orb',[0,1.3,.9],[.95,.9,.7],dur=.5,arc=.4,args=dict(col=CT),end=39)],cast=[K,L,T]),
 sh(41,'close',L,[(41,L,tp(0,-1.2,0,expr='sad',**CAM)),(41,E,tp(4,1,0))],0,cast=[L],**CE()),
 sh(45,'wide',[M,L],[(45,M,tp(.5,.6,165,expr='worried',look=[2,6,-20])),(45,L,tp(-.5,.6,170,expr='shock',look=[2,6,-20]))],0,[F('meteor',[4.2,14.5,-38],[1.6,10.6,-27],dur=3.2,args=dict(r=2.6))],cast=[M,L],height='low',world_angle=True,dist=1.1,**ST('rojo')),
 sh(52,'two',[V,K],[(52,V,tp(-.5,.3,0,expr='worried',look=[1,5,4])),(52,V,orb('')),(52,K,orb('')),(52,T,orb('')),(52,K,tp(.6,.2,0,expr='sad',look=[1,5,4])),(54,V,do('shake')),(54,K,do('shrug'))],0,cast=[V,K]),
 sh(57,'close',M,[(57,M,tp(0,.3,0,expr='cry',**CAM,say=[57,62])),(57,M,orb(CM)),(58,M,do('confess'))],0,cast=[M],dist=1.15),
 sh(61,'two',[M,L],[(61,M,tp(.5,.3,-30,expr='cry',look=[-.5,1.5,1.6])),(61,L,tp(-.5,.3,30,expr='sad',look=[.5,1.1,1.6]))],0,cast=[M,L]),
 sh(63,'close',L,[(63,L,tp(0,.3,0,expr='worried',**CAM))],-8,cast=[L]),
 sh(67,'wide',L,[(67,L,tp(0,-1.5,0,expr='sad',look=[0,.3,2]))],0,cast=[L],height='high',world_angle=True,dist=1.15),
 sh(71,'close',L,[(71,L,tp(0,.3,0,expr='angry',**CAM)),(72,L,do('shake'))],0,cast=[L]),
 sh(75,'close',L,[(75,L,dict(expr='peace'))],0,dist=1.0),
 sh(78,'wide',L,[(78,L,tp(0,-.2,0,expr='peace')),(78,L,do('fly',h=.7,rise=.4)),(82,L,dict(expr='joy'))],0,[F('orb',[-.3,1.75,.35],[-2.4,3.8,1.0],w=79,dur=1.3,ease='in',s0=.8,args=dict(col=CV)),F('orb',[.3,1.75,.35],[2.4,3.4,1.0],w=79,dur=1.3,ease='in',s0=.8,args=dict(col=CK)),F('orb',[-.3,1.3,.35],[-2.4,.8,1.0],w=79,dur=1.4,ease='in',s0=.8,args=dict(col=CT)),F('orb',[.3,1.3,.35],[2.4,1.0,1.0],w=79,dur=1.4,ease='in',s0=.8,args=dict(col=CM))],cast=[L],world_angle=True,dist=.95),
 sh(83,'wide',V,[(83,V,tp(0,-.5,0,expr='joy',look=[0,6,2])),(83,V,orb(CV)),(83,V,do('fly',h=1.4,rise=.7,arms=1.0))],0,cast=[V],height='low',world_angle=True,dist=.95),
 sh(86,'wide',[K,V],[(86,K,tp(.45,-.2,0,expr='angry',look=[0,4,1])),(86,K,orb(CK)),(86,K,do('lift')),(86,V,tp(-.6,-.4,0,expr='angry',look=[0,4,1])),(86,V,do('fly',h=.4,rise=0,arms=1.0))],0,[F('meteor',[0,5.5,-.5],[0,3.15,-.5],dur=.9,ease='out',args=dict(r=.85))],cast=[K,V],height='low',world_angle=True,fixed=True,dist=1.35),
 sh(93,'medium',T,[(93,T,tp(0,.3,0,expr='smile',**CAM)),(93,T,orb(CT)),(94,T,do('shrug')),(96,T,dict(act='pop')),(96,T,GH),(97,T,do('wave',side='R'))],0,cast=[T],dist=1.1),
 sh(99,'close',M,[(99,M,tp(0,.3,0,expr='peace')),(99,M,orb(CM))],0,[F('orb',[-.3,1.5,.1],[-.4,1.62,.1],w=101,s0=.1,s1=.5,dur=.5,args=dict(col=CM)),F('orb',[.3,1.5,.1],[.4,1.66,.1],w=102,s0=.1,s1=.5,dur=.5,args=dict(col=CM))],cast=[M],dist=1.25),
 sh(104,'two',[V,L,K],[(104,L,tp(0,.4,0,expr='o',look=[0,2.6,2])),(104,V,tp(-.95,.1,0,expr='o',look=[0,2.6,2])),(104,K,tp(1.0,.0,0,expr='o',look=[0,2.6,2]))],0,[F('orb',[-.95,1.95,.1],s0=.1,s1=.55,dur=.25,ease='back',args=dict(col=CM)),F('orb',[0,1.9,.4],s0=.1,s1=.55,dur=.25,ease='back',args=dict(col=CM)),F('orb',[1.0,2.05,0],s0=.1,s1=.55,dur=.25,ease='back',args=dict(col=CM))],cast=[V,L,K]),
 sh(108,'close',M,[(108,M,tp(0,.3,0,expr='angry',**CAM,say=[108,110]))],0,cast=[M]),
 sh(109,'wide',[V,L,K],[(109,L,tp(0,.1,0,expr='angry',look=[0,4,1])),(109,L,do('lift')),(109,V,tp(-.95,-.3,0,expr='angry',look=[0,4,1])),(109,V,do('fly',h=.5,rise=0,arms=1.0)),(109,K,tp(.95,-.3,0,expr='angry',look=[0,4,1])),(109,K,do('lift')),(109,M,tp(.55,.75,0,expr='angry',look=[0,4,1])),(109,M,do('lift')),(109,T,tp(-.55,.75,0,expr='angry',look=[0,4,1])),(109,T,NG),(109,T,do('lift'))],0,[F('meteor',[0,4.4,-.1],[0,3.1,-.1],dur=.6,ease='out',args=dict(r=.95))],height='low',dist=1.35,fixed=True,**TEAM),
 sh(111,'wide',[V,L,K],[(114,L,dict(expr='joy')),(114,K,dict(expr='joy')),(114,V,dict(expr='joy')),(114,M,dict(expr='joy')),(114,T,dict(expr='joy'))],0,[F('meteor',[0,3.1,-.1],[0,9.5,-14],w=112,dur=.6,ease='in',pre=1,end=113,args=dict(r=.95)),F('burst',[0,8.2,-12],w=113,s0=.8,s1=6.5,dur=.7,ease='out')],height='low',dist=1.4,fixed=True,**TEAM),
 sh(115,'two',[V,L,K],[(115,L,tp(0,.5,0,expr='joy',**CAM)),(115,V,tp(-1.0,.1,0,expr='joy',**CAM)),(115,K,tp(1.0,0,0,expr='joy',**CAM)),(115,L,do('cheer')),(115,V,do('clap')),(115,K,do('cheer',jump=False)),(115,T,NG),(115,T,tp(5,3,0)),(115,M,tp(-5,3,0))],0,[F('confetti',[0,.6,.2],[0,-1.2,.2],dur=3)],cast=[V,L,K],dist=.98,**ST('golden')),
 sh(119,'close',L,[(119,L,tp(0,.3,0,expr='o',look=[.2,.4,1.0],wear={"scrape":"1"}))],0,cast=[L]),
 sh(123,'insert',L,[(123,L,tp(0,.3,0))],10,cast=[L],at=[.13,.42,.5],dist=1.25),
 sh(126,'close',L,[(126,L,dict(expr='worried',**CAM))],0,cast=[L]),
 sh(129,'medium',L,[(129,L,dict(act='shrug',expr='smile'))],-10,cast=[L]),
 sh(133,'full',L,[(133,L,tp(0,.3,0,expr='peace')),(137,L,dict(expr='joy',**CAM)),(138,L,do('cheer'))],0,cast=[L],height='low'),
 sh(140,'close',E,[(140,E,tp(0,.3,0,expr='cry',**CAM,say=[140,145])),(142,E,do('confess'))],0,cast=[E]),
 sh(146,'two',[E,L],[(146,E,tp(-.5,.3,25,expr='smile',look=[.5,1.4,1.7])),(146,L,tp(.5,.3,-25,expr='shock',look=[-.5,1.4,1.7]))],0,cast=[E,L]),
 sh(149,'insert',L,[(149,E,tp(9,9,0)),(149,L,tp(9,8,0))],0,cast=[E],at=[-1.02,1.52,-3.2],dist=1.15,world_angle=True,fixed=True,**CE()),
 sh(152,'two',[E,L],[(152,E,tp(-.5,.3,25,expr='joy',look=[.5,1.4,1.7])),(152,L,tp(.5,.3,-25,expr='joy',look=[-.5,1.4,1.7])),(153,L,do('confess'))],0,cast=[E,L],dist=.95,**ST('golden')),
 sh(155,'close',M,[(155,M,tp(0,.3,0,expr='sly',**CAM,say=[155,159]))],10,cast=[M]),
 sh(158,'two',[T,L,M],[(158,L,tp(0,.4,0,expr='grin',hold='pizza',**CAM)),(158,M,tp(.95,.3,-10,expr='joy',hold='pizza',**CAM)),(158,T,tp(-.95,.3,10,expr='joy',hold='pizza',**CAM)),(158,L,dict(look=[1,1.2,1]))],0,cast=[T,L,M],dist=.98),
 sh(160,'two',[T,L,M],[(160,T,GH),(160,L,dict(expr='joy',**CAM))],0,dist=1.28),
]
for n,S,o,os_ in (('p1',P1,'Parte 2: la verdad',1.7),('p2',P2,'¿Qué poder tendrías tú?',2.6)):
    W=json.load(open(R+n+'/words.json'));W=W['words'] if isinstance(W,dict) else W
    pad=round(61.0-W[-1]['e'],3)
    json.dump(dict(title="Soy inmortal - parte "+n[1],set="street",mood="day",end_pad=pad,cast=cast,shots=S,badge="PARTE "+n[1],outro=o,outro_s=os_),open(R+n+'/storyboard.json','w'),ensure_ascii=False,indent=1)
    print(n,'fin de voz',W[-1]['e'],'pausa final',pad)
