# Musica suave y efectos originales (sintetizados aqui, nada descargado)
import json,numpy as np,soundfile as sf
exec(open('/home/user/videos-con-ia/serie/herramientas/audio.py').read().split("P={'cap1'")[0])
R='/home/user/videos-con-ia/lujuria/'
W=json.load(open(R+'words.json'));S=json.load(open(R+'storyboard.json'))
v,_=sf.read(R+'voz_limpia.wav');D=W[-1]['e']+S['end_pad']+.3;n=int(D*SR);x=np.zeros(n);x[:min(n,len(v))]=v[:n]
at=lambda w:W[w]['s']
def put(s,t,g=1.):
    i=max(0,int(t*SR));s=s[:n-i]*g;x[i:i+len(s)]+=s
def clink():
    t=t_(.35);return sum(np.sin(2*np.pi*f*t)*np.exp(-t*(16+3*i)) for i,f in enumerate((1870,2630,3410,4270)))*.05+rng.standard_normal(len(t))*np.exp(-t*60)*.06
last=(S['set'],S['mood'])
for sh in S['shots']:
    cur=(sh.get('set',last[0]),sh.get('mood',last[1]))
    if cur!=last: put(whoosh(),at(sh['w'])-.14,.6)
    last=cur
for w,g in((51,.8),(89,.9),(118,1.),(132,1.),(143,.9),(150,1.)): put(ding(),at(w)+.05,g)
for w in(28,31,34): put(clink(),at(w),1.)
put(clink(),at(118)-.02,1.3);put(clink(),at(111));put(clink(),at(113))
put(boom(),at(10),.7);put(boom(),at(45),.8);put(boom(),at(57),.6)
sf.write(R+'voice.wav',np.tanh(x*1.05)*.95,SR)
hz=lambda m:440*2**((m-69)/12)
feliz=[[48,55,60,64],[55,59,62,67],[57,60,64,69],[53,57,60,65]];triste=[[57,60,64,69],[53,57,60,65],[50,53,57,62],[52,55,59,64]]
def pad(c,d):
    t=t_(d+.6);e=np.minimum(1,t/.5)*np.minimum(1,(d+.6-t)/.6)
    return sum(np.sin(2*np.pi*hz(k)*t*(1+q))+.3*np.sin(4*np.pi*hz(k)*t) for k in c for q in(-.0012,.0012))*e*.014
SEC=[(0,triste),(at(58)-.02,feliz),(at(101)-.02,triste),(at(111)-.02,feliz),(D,0)];st=60/72/2
m=np.zeros(n+4*SR)
for (a,ch),(b,_) in zip(SEC,SEC[1:]):
    i=0
    while a+i*st<b-.05:
        c=ch[(i//8)%4];j=int((a+i*st)*SR)
        s=pluck(hz(c[[0,2,1,3,2,1,3,2][i%8]]+12),1.2,.09);m[j:j+len(s)]+=s
        if i%8==0: s=pad(c,min(8*st,b-a-i*st));m[j:j+len(s)]+=s
        i+=1
sf.write(R+'music.wav',m[:n],SR);print('audio %.2f'%D)
