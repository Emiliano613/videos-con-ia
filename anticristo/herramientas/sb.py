import json
R='/home/user/videos-con-ia/anticristo/'
P='past';L='lider';D='dani';M='mia';E1='ella';E2='el';V='viejo';F='amigo';C1,C2,C3='falso1','falso2','falso3'
fal=lambda sh,hr,sk,**k:dict(look="dad",at="center",face="cam",over=dict(dict(top="cardigan",shirt=sh,inner="#fff6e0",sleeve=1.68,acc=[],hair=hr,skin=sk,hair_style="bob",pants=sh,collar=False),**k))
cast=dict(past=dict(look="dad",at="center",face="cam",over=dict(top="jacket",shirt="#2b3f6b",inner="#f4f0e6",sleeve=1.68,acc=[],scale=1.0,pants="#3a3a44")),
 lider=dict(look="dad",at="center",face="cam",over=dict(top="jacket",shirt="#1b1d26",inner="#f4f4f6",tie="#b0182a",sleeve=1.68,acc=[],hair="#0e0c10",hair_style="swept",skin="#e8bd98",pants="#1b1d26",shoes="#0e0e12",collar=False,scale=1.06)),
 dani=dict(look="friend",at="center",face="cam",over=dict(acc=[],shirt="#2f9a86",scale=.94)),
 mia=dict(look="girl",at="center",face="cam",over=dict(acc=[])),
 ella=dict(look="mom",at="center",face="cam"),
 el=dict(look="dad",at="center",face="cam",over=dict(shirt="#2f7a5a",acc=[],hair="#4a2f1c")),
 viejo=dict(look="grandpa",at="center",face="cam",over=dict(acc=["beanie"],beanie="#5a6a7a",shirt="#6a5a48",scale=.95)),
 amigo=dict(look="teen",at="center",face="cam",over=dict(shirt="#d8762a",hair="#5a3420",scale=.96)),
 falso1=fal("#efe6d2","#3a2418","#d9a27c",mustache="#3a2418"),falso2=fal("#7a4fc0","#c8a24a","#f0c4a0",scale=.95),falso3=fal("#c8455a","#15100e","#8f5f42",mustache="#15100e",scale=.97))
def sh(w,frame,on,do,angle=0,fx=(),**k):
    d=dict(w=w,frame=frame,on=on,angle=angle,lock=True,fg=False);d.update(k);d['do']=[dict(w=a,who=b,**c) for a,b,c in do]
    if fx: d['fx']=list(fx)
    return d
def tp(x,z,f="cam",**k): return dict(act="teleport",to=[x,z],face=f,**k)
def do(a,**k): return dict(act=a,**k)
def FX(p,a,b=None,w=None,d=0.,dur=1.,**k):
    r=dict(p=p,a=a,d=d,dur=dur,**k)
    if b: r['b']=b
    if w is not None: r['w']=w
    return r
CAM=dict(look="cam")
def IG(mood='day',**a): return dict(set='church',mood=mood,set_args=a)
def ST(m='day'): return dict(set='street',mood=m,set_args={})
def FO(m='night',**a): return dict(set='foro',mood=m,set_args=a)
SO=FO('rojo',sombra=1);TE=dict(set='templo',mood='golden',set_args={})
W_=lambda **k:dict(wear=k)
HE=W_(heart='on');NH=W_(heart='');HA=W_(halo='1');NHA=W_(halo='')
def pl(t,w,c='#ff5a48',z=-2.5): return FX('numero',[0,2.2,z],w=w,d=-.05,s0=.55,s1=1.0,dur=.22,ease='out',args=dict(words=t,size=.24,col=c))
def num(n,w): return FX('numero',[0,2.2,-2.5],w=w,d=-.05,s0=.55,s1=1.0,dur=.22,ease='out',args=dict(words='SEÑAL %d'%n,size=.29))
V12='rojo'
S=[
 # gancho
 sh(0,'wide',L,[(0,L,tp(0,.6,0,expr='sly',**CAM))],0,cast=[L],dist=.92,**SO),
 sh(3,'close',L,[(5,L,dict(expr='smile'))],0,dist=1.05),
 sh(9,'medium',P,[(9,P,tp(0,-1.0,0,expr='worried',**CAM,say=[9,17])),(13,P,do('point_fwd'))],0,cast=[P],**IG()),
 sh(14,'two',[E1,D,E2],[(14,E1,tp(-.95,.2,0,expr='neutral',hold='phone',look=[-1.1,.9,1.5])),(14,D,tp(0,.5,0,expr='neutral',hold='phone',look=[-.2,.9,1.6])),(14,E2,tp(.95,.2,0,expr='neutral',hold='phone',look=[.8,.9,1.5]))],0,cast=[E1,D,E2],**ST('night')),
 sh(18,'medium',P,[(18,P,tp(0,-1.0,0,expr='neutral',hold='book',**CAM,say=[18,26]))],0,cast=[P],dist=1.25,**IG('golden',verse='2 TES. 2:3')),
 sh(21,'close',P,[(21,P,dict(expr='worried')),(23,P,do('shake'))],0,dist=1.1),
 # senal 1
 sh(27,'medium',P,[(27,P,tp(0,-.8,0,expr='neutral',hold=None,**CAM,say=[27,33]))],0,[num(1,27)],cast=[P],dist=1.35,**IG()),
 sh(34,'wide',[D,E1,E2],[(34,D,do('walk',**{'from':[0,-1.5],'to':[0,1.0]},expr='neutral',look=[.3,1.4,6])),(34,E1,do('walk',**{'from':[-1.0,-2.0],'to':[-1.0,.5]},expr='neutral',look=[-1,1.4,6])),(34,E2,do('walk',**{'from':[1.0,-2.0],'to':[1.0,.5]},expr='neutral',look=[1,1.4,6]))],0,cast=[D,E1,E2],world_angle=True,fixed=True,**IG()),
 sh(38,'two',[D,E1,E2],[(38,D,tp(0,.1,180,hold=None)),(38,E1,dict(hold=None)),(38,E2,dict(hold=None)),(38,E1,tp(-.95,-.2,180)),(38,E2,tp(.95,-.2,180)),(38,D,do('walk',**{'from':[0,.1],'to':[0,-2.4]})),(38,E1,do('walk',**{'from':[-.95,-.2],'to':[-1.1,-2.7]})),(38,E2,do('walk',**{'from':[.95,-.2],'to':[1.1,-2.7]}))],0,cast=[D,E1,E2],world_angle=True,fixed=True,dist=1.15,**ST('golden')),
 sh(42,'medium',P,[(42,P,tp(0,-1.0,0,expr='worried',**CAM,say=[42,47]))],0,[pl('APOSTASÍA',46)],cast=[P],dist=1.35,**IG()),
 sh(48,'wide',V,[(48,V,tp(0,.1,180,look=[0,3,-4]))],0,cast=[V],world_angle=True,dist=1.15,**IG('night')),
 sh(50,'medium',F,[(50,F,tp(0,.2,0,expr='neutral',**CAM))],0,cast=[F],**ST()),
 sh(53,'close',F,[(53,F,dict(expr='smile',say=[53,58],hands=False)),(55,F,do('shrug'))],0),
 sh(59,'medium',E1,[(59,E1,tp(0,.2,0,expr='worried',look=[0,.8,1.6],hold=None)),(59,E1,HE),(63,E1,NH),(63,E1,dict(expr='sad'))],0,cast=[E1],**ST('night')),
 # senal 2
 sh(65,'medium',P,[(65,P,tp(0,-.8,0,expr='neutral',hold=None,**CAM,say=[65,66]))],0,[num(2,65)],cast=[P],dist=1.35,**IG()),
 sh(67,'medium',L,[(67,L,tp(0,.2,0,expr='angry',**CAM)),(67,L,W_(horns='1')),(67,L,do('shake'))],0,cast=[L],dist=1.12,**SO),
 sh(71,'medium',L,[(71,L,tp(0,.2,0,expr='grin',**CAM)),(71,L,W_(horns='')),(71,L,do('wave',side='R'))],0,[FX('smoke',[0,1.6,.2],[0,2.2,.1],w=71,s0=.6,s1=1.1,dur=.45)],cast=[L],**FO(screen='PAZ',ty=.28)),
 sh(74,'medium',P,[(74,P,tp(0,-1.0,0,expr='neutral',hold='book',**CAM,say=[74,76]))],0,cast=[P],dist=1.25,**IG('golden',verse='DANIEL 9:27')),
 sh(77,'two',[E1,L,E2],[(77,L,tp(0,.3,0,expr='smile',hold='pacto',**CAM)),(77,E1,tp(-1.0,.1,15,expr='smile',look=[0,1.5,.8])),(77,E2,tp(1.0,.1,-15,expr='smile',look=[0,1.5,.8])),(79,E1,do('nod')),(79,E2,do('nod'))],0,cast=[E1,L,E2],**FO(screen='PACTO')),
 sh(82,'close',L,[(82,L,tp(0,.3,0,expr='grin',hold='pacto',**CAM))],0,cast=[L],dist=1.1,**FO(screen='PAZ',ty=.28)),
 sh(86,'two',[E1,D,M],[(86,D,tp(0,.4,0,expr='joy',look=[0,1.9,3])),(86,E1,tp(-.95,.2,8,expr='joy',look=[0,1.9,3])),(86,M,tp(.95,.2,-8,expr='joy',look=[0,1.9,3])),(86,D,do('clap')),(86,E1,do('clap')),(86,M,do('clap'))],0,[FX('multitud',[0,0,-1.1],args=dict(rows=5,cols=8)),FX('confetti',[0,.7,.3],[0,-1.0,.3],dur=3)],cast=[E1,D,M],**ST()),
 sh(93,'face',L,[(93,L,tp(0,.3,0,expr='sly',hold=None,**CAM))],0,cast=[L],dist=1.15,**SO),
 sh(97,'full',L,[(97,L,dict(expr='angry')),(97,L,do('shove'))],0,[FX('pergamino',[-.01,1.12,.95],[-.17,.98,1.0],w=97,d=.12,dur=.55,ease='out',pre=1,spin=.25,args=dict(half=1,s=.72)),FX('pergamino',[.01,1.12,.95],[.17,.98,1.0],w=97,d=.12,dur=.55,ease='out',pre=1,spin=-.25,args=dict(half=2,s=.72))],cast=[L],dist=1.05,**SO),
 # senal 3
 sh(99,'medium',P,[(99,P,tp(0,-.8,0,expr='neutral',hold=None,**CAM,say=[99,102]))],0,[num(3,99)],cast=[P],dist=1.35,**IG()),
 sh(101,'full',L,[(101,L,tp(0,.1,0,expr='smile',**CAM)),(101,L,do('cheer',jump=False))],0,[FX('orb',[-.48,1.5,.4],[-.48,1.98,.4],w=101,dur=.8,args=dict(col='#ffd23a')),FX('orb',[.48,1.5,.4],[.48,1.98,.4],w=101,dur=.8,args=dict(col='#8ad0ff'))],cast=[L],**FO(screen='MILAGROS',size=.40,ty=.5)),
 sh(103,'medium',P,[(103,P,tp(0,-1.0,0,expr='worried',hold='book',**CAM,say=[103,106]))],0,cast=[P],dist=1.25,**IG('golden',verse='APOC. 13:13')),
 sh(107,'full',L,[(107,L,tp(0,.2,0,expr='angry',look=[0,4,1])),(107,L,do('lift'))],0,[FX('fuego',[1.15,4.2,-1.2],[1.15,0,-1.2],w=109,dur=.28,ease='in',live=1,args=dict(r=.34))],cast=[L],height='low',**ST('rojo')),
 sh(111,'wide',L,[(111,L,tp(0,.3,180,look=[0,2,-6]))],0,[FX('fuego',[-.1,0,-3.1],live=1,args=dict(r=.55,h=10)),FX('fuego',[-2.0,0,-6.2],live=1,args=dict(r=.5,h=12,n=40)),FX('fuego',[1.9,0,-5.4],live=1,args=dict(r=.5,h=12,n=40))],cast=[L],world_angle=True,height='low',dist=1.1,**ST('rojo')),
 sh(115,'two',[E1,D,M],[(115,D,tp(0,.4,0,expr='shock',look=[0,3.4,3])),(115,E1,tp(-.95,.2,0,expr='shock',look=[0,3.4,3])),(115,M,tp(.95,.2,0,expr='o',look=[0,3.4,3])),(115,D,do('recoil'))],0,[FX('multitud',[0,0,-1.1],args=dict(rows=4,cols=8))],cast=[E1,D,M],**ST('rojo')),
 sh(119,'medium',L,[(119,L,tp(0,.2,0,expr='worried',look=[0,1.0,1.5])),(119,L,W_(herida='1')),(121,L,do('stagger',dur=1.0))],0,cast=[L],**FO(bg='#16203c')),
 sh(126,'medium',L,[(126,L,tp(0,.2,0,expr='o',look=[0,1.0,1.5])),(127,L,W_(herida='')),(127,L,dict(expr='smile',**CAM))],0,[FX('orb',[0,1.02,.62],w=126,d=.1,dur=.35,s0=.5,s1=5.,end=127,args=dict(col='#fff0b0',r=.12))],cast=[L],**FO(bg='#16203c')),
 sh(128,'two',[E1,D,M],[(128,D,tp(0,.4,0,expr='o',look=[0,2.2,3])),(128,E1,tp(-.95,.2,0,expr='love',look=[0,2.2,3])),(128,M,tp(.95,.2,0,expr='love',look=[0,2.2,3])),(131,D,dict(expr='love'))],0,[FX('multitud',[0,0,-1.1],args=dict(rows=5,cols=8,seed=8))],cast=[E1,D,M],**ST('golden')),
 sh(134,'full',L,[(134,L,tp(0,.9,0,expr='sly',**CAM))],0,[FX('multitud',[0,0,-2.0],[0,0,-1.2],dur=2.2,args=dict(rows=6,cols=9,seed=3))],cast=[L],dist=1.05,**ST('rojo')),
 # imaginalo
 sh(139,'wide',L,[(139,L,tp(0,-.4,0,expr='smile',**CAM,say=[139,142]))],0,[FX('podio',[0,0,.15]),FX('camara_tv',[-.72,0,1.0],yaw=-.45),FX('camara_tv',[.72,0,1.0],yaw=.45)],cast=[L],dist=1.0,fixed=True,**FO(screen='EN VIVO',size=.52,ty=.35)),
 sh(143,'wide',L,[(143,L,tp(0,-.2,0,expr='shock',look=[0,1,2])),(143,L,do('stagger',dur=.5)),(144,L,do('lie')),(144,L,dict(expr='sleepy'))],0,[FX('camara_tv',[-.72,0,.9],yaw=-.4),FX('camara_tv',[.72,0,.9],yaw=.4)],cast=[L],height='high',dist=.98,fixed=True,world_angle=True,**FO(screen='EN VIVO',size=.52,ty=.35)),
 sh(148,'wide',L,[(148,L,tp(0,.6,0,expr='sly',**CAM)),(149,L,do('cheer',jump=False)),(150,L,dict(expr='grin'))],0,cast=[L],dist=.92,**SO),
 sh(151,'wide',L,[(151,L,tp(0,1.0,0,expr='smile',**CAM)),(151,L,do('wave',side='R'))],0,[FX('multitud',[0,0,-1.2],[0,0,-.5],dur=2.,args=dict(rows=9,cols=11,seed=12))],cast=[L],height='high',dist=1.1,**ST('day')),
 sh(154,'close',D,[(154,D,tp(0,.3,0,expr='love',hold='phone',look=[-.2,1.0,1.4]))],0,cast=[D],**ST('night')),
 # detalle
 sh(156,'close',P,[(156,P,tp(0,-1.2,0,expr='worried',hold=None,**CAM,say=[156,163]))],0,cast=[P],**IG('night')),
 sh(160,'face',P,[(160,P,dict(expr='worried'))],0,dist=1.15),
 sh(164,'medium',P,[(164,P,tp(0,-1.0,0,expr='neutral',hold='book',**CAM,say=[164,168]))],0,cast=[P],dist=1.25,**IG('golden',verse='2 TES. 2:4')),
 sh(169,'wide',L,[(169,L,tp(0,-2.28,0,expr='neutral',**CAM)),(169,L,do('sit',h=.68))],0,cast=[L],world_angle=True,dist=1.05,**TE),
 sh(173,'full',L,[(173,L,dict(expr='sly'))],0,height='low'),
 sh(176,'medium',L,[(176,L,HA),(176,L,dict(expr='peace')),(179,L,dict(expr='sly',**CAM))],0,dist=1.1),
 sh(180,'close',L,[(180,L,NHA),(180,L,tp(0,.2,0,expr='sly',**CAM))],0,cast=[L],**SO),
 sh(185,'wide',[L,D,E1,M],[(185,L,tp(0,-2.28,0,expr='grin',**CAM)),(185,L,do('sit',h=.68)),(185,L,HA),(185,D,tp(0,.6,180)),(185,D,do('pray')),(185,E1,tp(-1.1,.4,180)),(185,E1,do('pray')),(185,M,tp(1.1,.4,180)),(185,M,do('pray'))],0,cast=[L,D,E1,M],world_angle=True,fixed=True,height='high',dist=1.15,**TE),
 # falsos cristos
 sh(190,'medium',P,[(190,P,tp(0,-1.0,0,expr='worried',hold='book',**CAM,say=[190,192]))],0,cast=[P],dist=1.25,**IG('golden',verse='MATEO 24:24')),
 sh(193,'two',[C2,C1,C3],[(193,L,NHA),(193,C1,tp(0,.4,0,expr='smile',**CAM)),(193,C2,tp(-.98,.1,0,expr='smile',**CAM)),(193,C3,tp(.98,.1,0,expr='smile',**CAM)),(193,C1,HA),(194,C2,HA),(194,C3,HA),(195,C1,dict(expr='sly')),(195,C2,dict(expr='sly')),(195,C3,dict(expr='sly')),(193,C1,do('pop')),(194,C2,do('pop')),(194,C3,do('pop'))],0,cast=[C2,C1,C3],**ST('golden')),
 sh(197,'two',[C1,F],[(197,C1,tp(-.5,.3,25,expr='sly',look=[.5,1.5,1.4])),(197,F,tp(.5,.3,-25,expr='love',look=[-.5,1.5,1.4])),(197,C1,do('talk'))],0,cast=[C1,F],**ST('golden')),
 sh(199,'close',P,[(199,P,tp(0,-1.2,0,expr='worried',hold=None,**CAM,say=[199,201]))],0,cast=[P],**IG()),
 sh(202,'medium',M,[(202,M,tp(0,.2,0,expr='worried',hold='book',look=[0,.9,1.6])),(202,M,HE),(204,M,do('shake'))],0,cast=[M],**ST('night')),
 # esperanza
 sh(206,'medium',P,[(206,P,tp(0,-1.0,0,expr='smile',hold='book',**CAM,say=[206,216]))],0,cast=[P],**IG('golden')),
 sh(213,'medium',D,[(213,D,tp(0,.2,0,expr='worried',hold=None,**CAM)),(213,D,do('recoil'))],0,cast=[D],**ST('night')),
 sh(217,'close',P,[(217,P,tp(0,-1.2,0,expr='neutral',hold=None,**CAM,say=[217,223])),(220,P,do('shake'))],0,cast=[P],**IG('golden')),
 sh(221,'full',D,[(221,D,tp(0,-.9,0,expr='smile',hold='book',**CAM)),(221,D,HE),(222,D,do('nod'))],0,cast=[D],**IG('golden')),
 # cierre
 sh(224,'face',P,[(224,P,tp(0,-1.2,0,expr='worried',hold=None,**CAM,say=[224,234]))],0,cast=[P],dist=1.2,**IG('night')),
 sh(227,'full',L,[(227,L,tp(0,.1,0,expr='neutral',**CAM)),(228,L,dict(expr='sly'))],0,[FX('multitud',[0,0,-.75],args=dict(rows=5,cols=8,seed=21)),FX('multitud',[-1.25,0,.25],args=dict(rows=1,cols=1,seed=4)),FX('multitud',[1.2,0,.3],args=dict(rows=1,cols=1,seed=6))],cast=[L],**ST('golden')),
 sh(230,'medium',P,[(230,P,tp(0,-1.0,0,expr='smile',hold=None,**CAM))],0,[pl('COMENTA',231,'#6affa0')],cast=[P],dist=1.35,**IG('golden')),
 sh(235,'medium',D,[(235,D,tp(0,.2,0,expr='grin',hold='phone',**CAM,look_=0) if 0 else tp(0,.2,0,expr='grin',hold='phone',**CAM)),(235,D,NH),(237,D,do('point_fwd',side='L'))],0,cast=[D],**ST()),
 sh(239,'close',F,[(239,F,tp(0,.2,0,expr='o',hold='phone',look=[-.2,1.0,1.4])),(241,F,dict(expr='love'))],0,cast=[F],**ST('night')),
 sh(243,'two',[F,P],[(243,F,tp(-.55,.2,0,expr='shock',hold='phone',look=[-.7,1.0,1.6])),(243,P,tp(.55,.2,-15,expr='smile',hold=None,look=[-.5,1.4,1.2])),(245,P,do('shake')),(246,P,dict(expr='smile',**CAM))],0,cast=[F,P],**ST('golden')),
]
W=json.load(open(R+'words.json'))
json.dump(dict(title="Las 3 senales del Anticristo",set="foro",mood="rojo",end_pad=1.7,cast=cast,shots=S,outro="¿Tú qué crees?",outro_s=2.0),open(R+'storyboard.json','w'),ensure_ascii=False,indent=1)
print(len(S),'tomas, dura',W[-1]['e']+1.7)
