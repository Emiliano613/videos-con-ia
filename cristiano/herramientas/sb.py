import json
R='/home/user/videos-con-ia/cristiano/'
cast=dict(past=dict(look="dad",at=[0,-1.2],face="cam",over=dict(top="jacket",shirt="#2b3f6b",inner="#f4f0e6",sleeve=1.68,acc=[],scale=1.0,pants="#3a3a44")),
 dani=dict(look="friend",at="center",face="cam",over=dict(acc=[],shirt="#2f9a86",scale=.92)),
 malo=dict(look="teen",at="center",face="cam",over=dict(shirt="#4a4a58",hair="#8a5a2a",scale=.95)),
 malo2=dict(look="teen",at="center",face="cam",over=dict(shirt="#6a4a3a",hair_style="short",scale=.95)),
 clerk=dict(look="clerk",at="center",face="cam",over=dict(acc=[])),
 viejo=dict(look="grandpa",at="center",face="cam",over=dict(acc=["beanie"],beanie="#5a6a7a",shirt="#6a5a48",scale=.95)),
 mia=dict(look="girl",at="center",face="cam",over=dict(acc=[])))
def sh(w,frame,on,do,angle=0,**k):
    d=dict(w=w,frame=frame,on=on,angle=angle,lock=True,fg=False);d.update(k);d['do']=[dict(w=a,who=b,**c) for a,b,c in do];return d
def tp(x,z,f="cam",**k): return dict(act="teleport",to=[x,z],face=f,**k)
CAM=dict(look="cam");P='past';D='dani';V='viejo';C='clerk'
def IG(mood='day',**a): return dict(set='church',mood=mood,set_args=a)
CA=dict(set='street',mood='day',set_args={});TI=dict(set='shop',mood='day',set_args={"sign":"TIENDA"})
CU=dict(set='room',mood='night',set_args={"poster":"FE","wall":"#8f9cb8"})
S=[
 sh(0,'close',P,[(0,P,dict(expr='worried',**CAM,say=[0,10]))],-6,cast=[P],dist=1.15,**IG()),
 sh(4,'medium',P,[(4,P,dict(act='point',side='R'))],8,dist=1.15),
 sh(7,'close',P,[(7,P,dict(act='shake',expr='smile'))],0),
 sh(11,'full',D,[(11,D,tp(0,.2,0,expr='smile',**CAM)),(12,D,dict(act='wave',side='R'))],0,cast=[D],**CA),
 sh(14,'two',['mia',D],[(14,D,tp(.5,-1.2,0,expr='joy',look=[.3,2.6,3],hold='book')),(14,'mia',tp(-.5,-1.2,0,expr='joy',look=[0,2.4,3])),(15,'mia',dict(act='clap'))],0,cast=[D,'mia'],height='low',**IG()),
 sh(16,'close',D,[(16,D,dict(say=[16,19],hands=False))],-10,cast=[D]),
 sh(20,'full',D,[(20,D,dict(act='walk',**{'from':[-1.2,.3],'to':[.1,.3]},expr='smile',hold=None))],0,cast=[D],world_angle=True,**CA),
 sh(23,'two',['malo','malo2'],[(23,'malo',tp(-.5,.3,10,expr='grin',**CAM)),(23,'malo2',tp(.5,.3,-10,expr='joy',**CAM)),(24,'malo',dict(act='point',side='R')),(25,'malo2',dict(act='clap'))],0,cast=['malo','malo2']),
 sh(28,'close',D,[(28,D,tp(.1,.3,0,expr='sad',**CAM)),(30,D,dict(expr='angry'))],0,cast=[D]),
 sh(31,'two',['malo',D],[(31,'malo',tp(-.6,.3,40,expr='sly',look=[.6,1.5,1.4])),(31,D,tp(.6,.3,-40,expr='angry',look=[-.6,1.5,1.4]))],0,cast=['malo',D]),
 sh(34,'medium',P,[(34,P,dict(expr='neutral',say=[34,45])),(37,P,dict(act='shake'))],-8,cast=[P],**IG()),
 sh(40,'close',P,[(40,P,dict(expr='smile'))],8),
 sh(42,'two',['malo',D],[(42,'malo',tp(-.6,.3,40,expr='sad',look=[.6,1.5,1.4])),(42,D,tp(.6,.3,-40,expr='smile',look=[-.6,1.5,1.4])),(43,D,dict(act='confess')),(45,'malo',dict(expr='o'))],0,cast=['malo',D],set='street',mood='golden',set_args={}),
 sh(46,'two',[C,D],[(46,C,tp(-.55,.3,25,expr='smile',look=[.6,1.4,1.4])),(46,D,tp(.55,.3,-25,expr='smile',look=[-.5,1.4,1.4]))],0,cast=[C,D],**TI),
 sh(49,'close',D,[(49,D,dict(face=0,hold='money',expr='o',look=[-.1,1.0,2]))],0,cast=[D],dist=1.2),
 sh(54,'close',D,[(54,D,dict(expr='sly',look=[2.5,1.4,2])),(56,D,dict(look=[-2.5,1.4,2]))],0,dist=1.15),
 sh(58,'two',[C,D],[(58,C,dict(expr='shock')),(58,D,dict(face=-25,look=[-.5,1.4,1.4],expr='smile',act='confess')),(61,D,dict(hold=None,expr='joy')),(61,C,dict(expr='joy',hold='money'))],0,cast=[C,D],dist=.95),
 sh(62,'full',V,[(62,V,tp(4.2,-.92,0,expr='sad',look=[4.2,.5,2])),(62,V,dict(act='sit',h=.49)),(62,'malo',dict(act='walk',**{'from':[2.9,.5],'to':[5.5,.5]},expr='neutral'))],0,cast=[V,'malo'],set='street',mood='golden',set_args={},world_angle=True),
 sh(66,'close',V,[(66,V,dict(expr='sad',**CAM))],0,cast=[V]),
 sh(69,'two',[V,D],[(69,V,tp(3.75,-.92,0,expr='o',look=[4.7,1.0,.6])),(69,V,dict(act='sit',h=.49)),(69,D,tp(4.68,-.92,0,expr='smile',look=[3.7,1.0,.6])),(69,D,dict(act='sit',h=.49)),(72,V,dict(expr='joy'))],0,cast=[V,D],world_angle=True,dist=.95),
 sh(75,'close',P,[(75,P,dict(expr='worried',say=[75,84])),(79,P,dict(act='shake',expr='smile'))],8,cast=[P],**IG()),
 sh(80,'close',D,[(80,D,tp(0,.2,0,expr='angry',**CAM))],0,cast=[D],**CU),
 sh(83,'medium',D,[(83,D,dict(act='facepalm',expr='sad'))],10),
 sh(85,'full',D,[(85,D,dict(expr='sad',look=[.3,.2,2]))],0,height='high'),
 sh(89,'face',D,[(89,D,dict(expr='cry',**CAM,say=[89,93],hands=False))],0,dist=1.1),
 sh(94,'medium',P,[(94,P,tp(-.45,-1.2,0,hold='book',expr='smile',**CAM,say=[94,117]))],0,cast=[P],dist=1.1,**IG('golden')),
 sh(98,'wide',D,[(98,D,tp(0,-1.0,0,expr='sad',look=[0,.3,1.5]))],0,cast=[D],dist=.92,**IG('golden',verse='PROVERBIOS 24:16')),
 sh(100,'full',D,[(100,D,dict(act='stagger',dur=1.0,expr='cry'))],0,**IG('golden')),
 sh(103,'full',D,[(103,D,dict(expr='smile',**CAM)),(105,D,dict(act='cheer',expr='joy'))],0,height='low'),
 sh(108,'medium',P,[(108,P,tp(0,-1.0,0,expr='neutral'))],0,cast=[P],dist=1.25,**IG('golden',verse='LUCAS 9:23')),
 sh(111,'wide',D,[(111,D,tp(0,-.8,180,hold=None,look=[0,3,-4]))],0,cast=[D],world_angle=True,dist=1.12,**IG('golden')),
 sh(116,'close',P,[(116,P,tp(0,-1.2,0,hold=None,expr='smile')),(117,P,dict(act='nod'))],-8,cast=[P]),
 sh(118,'full',D,[(118,D,dict(act='walk',**{'from':[-.9,.3],'to':[.5,.3]},expr='smile',look=None))],0,cast=[D],world_angle=True,**CA),
 sh(120,'close',P,[(120,P,dict(act='shake',expr='smile',say=[120,128]))],0,cast=[P],**IG()),
 sh(124,'medium',P,[(124,P,dict(act='confess',expr='smile'))],-10),
 sh(129,'two',[V,D],[(129,V,tp(-.5,.3,15,expr='love',look=[.5,1.4,1.4])),(129,D,tp(.5,.3,-15,expr='smile',look=[-.5,1.4,1.4],hold='box'))],0,cast=[V,D],set='street',mood='golden',set_args={}),
 sh(133,'two',['malo',D],[(133,'malo',tp(-.5,.3,20,expr='cry',look=[.5,1.4,1.4])),(133,D,tp(.5,.3,-20,expr='smile',look=[-.5,1.4,1.4],hold=None)),(135,D,dict(act='confess')),(136,'malo',dict(expr='smile'))],0,cast=['malo',D]),
 sh(137,'full',D,[(137,D,tp(0,-1.4,0,expr='sad',look=[0,.3,2])),(139,D,dict(expr='smile',look=[0,2.6,3]))],0,cast=[D],**IG('golden')),
 sh(142,'wide',D,[(142,D,tp(0,-.8,180,look=[0,3,-4])),(143,D,dict(act='cheer',jump=False))],0,world_angle=True,dist=1.12),
 sh(147,'close',P,[(147,P,dict(expr='worried',**CAM,say=[147,171]))],0,cast=[P]),
 sh(152,'close',D,[(152,D,tp(0,.2,0,expr='cry',look=[.3,.6,2])),(153,D,dict(**CAM))],0,cast=[D],**CU),
 sh(155,'medium',P,[(155,P,dict(expr='smile')),(156,P,dict(act='shake'))],-8,cast=[P],**IG('golden')),
 sh(161,'full',D,[(161,D,dict(act='run',**{'from':[-.1,1.6],'to':[0,-1.4]}))],0,cast=[D],world_angle=True,dist=1.25),
 sh(164,'close',P,[(164,P,dict(expr='smile',act='confess'))],6,cast=[P]),
 sh(168,'two',['mia',P,D],[(168,P,tp(0,-1.3,0,expr='smile',**CAM)),(168,D,tp(.95,-.9,0,expr='joy',**CAM)),(168,'mia',tp(-.95,-.9,0,expr='joy',**CAM)),(170,D,dict(act='wave',side='R')),(170,'mia',dict(act='wave',side='L'))],0,cast=['mia',P,D],dist=1.0),
]
for x in S:
    for d in x['do']:
        if d.get('look','')is None: d['look']='cam'
json.dump(dict(title="¿Cómo es vivir como cristiano?",set="church",mood="day",end_pad=1.3,cast=cast,shots=S,outro="Escribe AMÉN",outro_s=2.0),open(R+'storyboard.json','w'),ensure_ascii=False,indent=1)
