import json
R='/home/user/videos-con-ia/clon/'
def ni(shirt,x=0,z=0,**o): return dict(look="teen",at=[x,z],face="cam",over=dict(dict(scale=.86,shirt=shirt),**o))
cast=dict(nico=ni("#c8402f",.9,-.7),orig=ni("#e4ecf4",2.4,-2.6,acc=["glasses"],glasses="#15171c",lens="open",accent="#7fb0d8"),
 c1=ni("#3f8f4a"),c2=ni("#7a4ab0"),c3=ni("#e0a030",0,40,acc=["headphones"],headphones="#20242c"),
 mama=dict(look="mom",at="center",face="cam"))
def sh(w,frame,on,do,angle=0,**k):
    d=dict(w=w,frame=frame,on=on,angle=angle,lock=True,fg=False);d.update(k);d['do']=[dict(w=a,who=b,**c) for a,b,c in do];return d
def tp(x,z,f="cam",**k): return dict(act="teleport",to=[x,z],face=f,**k)
CAM=dict(look="cam");N='nico';O='orig';M='mama'
LAB=dict(set='lab',mood='night',set_args={});LABO=dict(set='lab',mood='night',set_args={"open":1})
CASA=dict(set='room',mood='day',set_args={"photo":1,"wall":"#c9b492","blanket":"#8a3a4a"})
NOCHE=dict(CASA,mood='night');SEC=dict(set='room',mood='night',set_args={"secret":1,"wall":"#8f86a8","blanket":"#5a4a8a"})
S=[
 sh(0,'close',N,[(0,N,tp(.9,-.7,expr='shock',hold='sign:CLON',**CAM))],-6,cast=[N],dist=1.4,**LAB),
 sh(5,'medium',O,[(5,O,tp(2.4,-2.6,expr='sleepy',**CAM)),(10,O,dict(expr='shock'))],0,cast=[O],dist=1.1,**LAB),
 sh(12,'two',[N],[(12,N,tp(-.55,-1.7,-20,expr='smile',hold=None,look=[-1.35,1.7,-3.1]))],0,cast=[N],world_angle=True,dist=1.05,**CASA),
 sh(18,'insert',N,[],0,cast=[N],at=[-1.35,1.62,-3.2],dist=1.65),
 sh(24,'close',N,[(24,N,tp(-.6,-1.6,0,expr='worried',**CAM)),(26,N,dict(act='shake'))],0,cast=[N]),
 sh(30,'two',[N,M],[(30,N,tp(-.5,-.3,25,expr='worried',look=[.6,1.4,1.5])),(30,M,tp(.55,-.3,-25,expr='neutral',look=[-.4,1.0,1.5]))],0,cast=[N,M]),
 sh(35,'close',M,[(35,M,dict(face=0,expr='smile',**CAM,say=[35,40])),(38,M,dict(act='shake'))],0),
 sh(41,'two',[N,M],[(41,M,dict(face=40,expr='worried',look=[2.5,.9,1.5])),(41,N,dict(expr='sad'))],0,dist=.95),
 sh(48,'full',M,[(48,M,tp(-.9,-.6,0,expr='worried')),(49,M,dict(act='walk',to=[-.2,-1.6]))],25,cast=[M],world_angle=True,**SEC),
 sh(50,'close',N,[(50,N,tp(1.2,.6,-20,expr='sly',look=[-1,1.2,-2]))],15,cast=[N]),
 sh(52,'wide',N,[(52,N,tp(-.72,-.4,-170,expr='o',look=[0,1.2,-3.2])),(57,N,dict(act='recoil'))],0,world_angle=True,dist=.9),
 sh(60,'close',N,[(60,N,tp(0,-1.6,0,expr='worried',**CAM)),(63,N,dict(expr='shock'))],0),
 sh(65,'wide',N,[(65,N,tp(4.2,-.9,-110,look=[-2,1.3,-2]))],62,cast=[N],world_angle=True,dist=1.15,**LAB),
 sh(67,'full',N,[(67,N,tp(-3.2,-1.3,60,expr='o',look=[-1,1.9,-1.5])),(68,N,dict(act='walk',to=[-1.6,-1.3]))],0,world_angle=True,dist=1.3),
 sh(73,'close',N,[(73,N,tp(-.6,-1.6,0,expr='worried',look=[-3,1.2,0]))],0,dist=1.1),
 sh(76,'close',N,[(76,N,tp(1.2,-1.3,20,expr='o',look=[3,1.2,-1.5]))],-5,cast=[N,O]),
 sh(80,'two',[N,O],[(80,N,tp(1.25,-1.7,30,expr='shock',look=[2.2,1.1,-1.6])),(80,O,dict(expr='sleepy'))],0,cast=[N,O],dist=1.05),
 sh(86,'face',O,[],0,dist=1.05),
 sh(89,'medium',N,[(89,N,tp(.9,-1.0,0,expr='worried',hold='sign:NICO 6',look=[.8,.9,.6]))],0,cast=[N],dist=1.2),
 sh(93,'close',N,[(93,N,dict(expr='shock',**CAM))],0,dist=1.35),
 sh(95,'medium',N,[(95,N,dict(hold='sign:REPUESTO',expr='sad'))],0,dist=1.5),
 sh(96,'face',N,[(96,N,dict(expr='sad',hold=None,**CAM)),(98,N,dict(act='shake'))],0),
 sh(101,'full',N,[(101,N,dict(expr='cry',look=[.9,.3,1]))],0,height='high',dist=1.0,world_angle=True),
 sh(106,'full',N,[(106,N,dict(act='run',**{'from':[1.0,-.8],'to':[-1.2,-.8]},expr='cry'))],0,world_angle=True),
 sh(108,'close',M,[(108,M,tp(1.4,-.8,0,expr='shock',**CAM,say=[108,109]))],0,cast=[M]),
 sh(110,'close',N,[(110,N,tp(-1.2,-.8,0,expr='angry',**CAM,say=[110,114]))],0,cast=[N]),
 sh(115,'medium',O,[(115,O,dict(expr='sleepy',**CAM))],0,cast=[O],dist=1.1),
 sh(121,'full',O,[(121,O,dict(expr='o')),(123,O,dict(act='walk',**{'from':[2.4,-2.6],'to':[2.4,-1.3]},expr='smile'))],0,world_angle=True,dist=1.1,**LABO),
 sh(126,'close',O,[(126,O,tp(2.2,-1.2,0,expr='worried',**CAM,say=[126,133]))],0),
 sh(129,'two',[N,O],[(129,N,tp(.95,-1.0,25,expr='shock',look=[2,1.1,.5])),(129,O,tp(2.05,-1.0,-25,expr='worried',look=[1,1.1,.5]))],0,cast=[N,O]),
 sh(134,'two',[N,O],[(134,O,dict(face=0,**CAM,expr='smile')),(134,N,dict(face=0,**CAM,expr='o')),(137,O,dict(act='wave',side='R'))],0,dist=.92),
 sh(139,'medium',O,[(139,O,tp(-1.5,-1.3,0,expr='sad',**CAM,say=[139,147]))],0,cast=[O],**NOCHE),
 sh(142,'close',O,[(142,O,dict(expr='sleepy'))],10),
 sh(148,'close',M,[(148,M,tp(.3,-1.0,0,expr='cry',look=[.2,.9,1.5])),(149,M,dict(act='cry'))],0,cast=[M]),
 sh(153,'two',[N,O],[(153,O,tp(2.05,-1.0,-25,expr='neutral',look=[1,1.1,.5],say=[153,168])),(153,N,tp(.95,-1.0,25,expr='sad',look=[2,1.1,.5])),(154,O,dict(act='shake'))],0,cast=[N,O],**LABO),
 sh(158,'close',O,[(158,O,dict(face=0,expr='smile',**CAM,act='confess'))],0,cast=[O]),
 sh(163,'close',N,[(163,N,dict(face=0,expr='cry',**CAM))],0,cast=[N]),
 sh(169,'close',M,[(169,M,tp(0,-.8,0,expr='cry',**CAM))],0,cast=[M]),
 sh(175,'two',[M,N],[(175,M,tp(-.05,-.8,20,expr='sad',look=[.9,1,.6],say=[175,183])),(175,N,tp(.95,-.8,-20,expr='sad',look=[0,1.5,.6]))],0,cast=[M,N]),
 sh(179,'close',M,[(179,M,dict(face=0,expr='love',**CAM,act='confess'))],0,cast=[M]),
 sh(184,'medium',N,[(184,N,tp(.9,-.8,0,expr='smile',hold='sign:NICO',**CAM))],0,cast=[N],dist=1.1),
 sh(191,'two',[N,O],[(191,N,tp(-.5,.4,0,expr='joy',hold=None,**CAM)),(191,O,tp(.5,.4,0,expr='joy',**CAM)),(192,N,dict(act='cheer')),(193,O,dict(act='cheer'))],0,cast=[N,O],set='street',mood='golden',set_args={}),
 sh(195,'two',[N,M,O],[(195,N,tp(-.85,.5,0,expr='smile',**CAM)),(195,O,tp(.85,.5,0,expr='smile',**CAM)),(195,M,tp(0,.1,0,expr='joy',**CAM))],0,cast=[N,M,O],dist=.95),
 sh(202,'two',[N,M,O],[(202,N,dict(act='dance',expr='joy')),(202,O,dict(act='dance',expr='joy')),(202,M,dict(act='clap'))],0,height='low',dist=.92),
 sh(205,'face',N,[(205,N,tp(0,.3,0,expr='worried',**CAM)),(208,N,dict(expr='shock'))],0,cast=[N],**NOCHE),
 sh(209,'insert','c3',[],48,cast=['c3'],at=[-.6,1.35,-2.3],dist=3.3,world_angle=True,**LAB),
 sh(212,'two',[N,O],[(212,N,tp(-.75,-.9,0,expr='shock',look=[2.5,1.1,2])),(212,O,tp(.35,-.9,0,expr='shock',look=[2.5,1.1,2])),(214,N,dict(face=150,look=[0,1.2,-3])),(214,O,dict(face=-150,look=[0,1.2,-3])),(215,N,dict(act='recoil'))],0,cast=[N,O],world_angle=True,**SEC),
 sh(217,'close','c1',[(217,'c1',tp(0,-1.7,0,expr='sly',**CAM,say=[217,218]))],0,cast=['c1'],**SEC),
 sh(219,'two',['c1','c2','c3'],[(219,'c1',tp(0,-1.4,0,expr='grin',**CAM,say=[219,222],hands=False)),(219,'c2',tp(-.9,-1.7,0,expr='grin',**CAM)),(219,'c3',tp(.9,-1.7,0,expr='grin',**CAM)),(220,'c2',dict(act='wave',side='L')),(221,'c3',dict(act='wave',side='R'))],0,cast=['c1','c2','c3'],dist=.92),
]
json.dump(dict(title="Descubrí que soy un clon",set="lab",mood="night",end_pad=1.0,cast=cast,shots=S,outro="¿Les abrirías la puerta?",outro_s=1.9),open(R+'storyboard.json','w'),ensure_ascii=False,indent=1)
