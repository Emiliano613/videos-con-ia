# Musica de suspenso y efectos originales (sintetizados aqui, nada descargado)
import json,numpy as np,soundfile as sf
exec(open('/home/user/videos-con-ia/serie/herramientas/audio.py').read().split("P={'cap1'")[0])
R='/home/user/videos-con-ia/anticristo/'
W=json.load(open(R+'words.json'));S=json.load(open(R+'storyboard.json'))
v,_=sf.read(R+'voz_limpia.wav');D=W[-1]['e']+S['end_pad']+.3;n=int(D*SR);x=np.zeros(n);x[:min(n,len(v))]=v[:n]
at=lambda w:W[w]['s']
def put(s,t,g=1.):
    i=max(0,int(t*SR));s=s[:n-i]*g;x[i:i+len(s)]+=s
def suave(a,k): return np.convolve(a,np.ones(k)/k,'same')
def rugido(d=1.0):
    t=t_(d);r=suave(rng.standard_normal(len(t)),40);return (r*1.1+np.sin(2*np.pi*(48+9*np.sin(7*t))*t)*.22)*np.minimum(1,t/.08)*np.exp(-t*2.6)*.5
def llama(d):
    t=t_(d);a=suave(rng.standard_normal(len(t)),14);c=(rng.random(len(t))<.0012)*rng.uniform(.4,1,len(t));c=np.convolve(c,np.exp(-np.arange(300)/50),'same')
    return (a*.34*(1+.4*np.sin(2*np.pi*3.1*t))+c*.10)*np.minimum(1,t/.1)*np.minimum(1,(d-t)/.25)
def aplauso(d):
    t=t_(d);o=np.zeros(len(t))
    for _ in range(int(150*d)):
        i=rng.integers(0,max(1,len(t)-900));o[i:i+700]+=rng.standard_normal(700)*np.exp(-np.arange(700)/110)*rng.uniform(.02,.07)
    return o*np.minimum(1,t/.2)*np.minimum(1,(d-t)/.3)
def rasga():
    t=t_(.42);a=rng.standard_normal(len(t));a=a-suave(a,6);return a*(.5+.5*np.sign(np.sin(2*np.pi*38*t)))*np.exp(-t*5)*.16
last=(S['set'],S['mood'])
for sh in S['shots']:
    cur=(sh.get('set',last[0]),sh.get('mood',last[1]))
    if cur!=last and sh['mood']!='rojo': put(whoosh(),at(sh['w'])-.14,.42)
    last=cur
for w,g in((0,.9),(67,.7),(93,.6),(148,.9),(180,.7)): put(rugido(),max(0,at(w)-.02),g)
for w in(27,65,99): put(boom(),at(w)-.02,.75);put(ding(),at(w)+.02,.8)
put(boom(),at(46),.5);put(ding(),at(71)+.05,.9);put(aplauso(at(93)-at(86)),at(86),.8);put(rasga(),at(97)+.1,1.);put(boom(),at(97)+.12,.7)
put(boom(),at(109)+.24,1.);put(llama(at(115)-at(109)),at(109),.55)
put(ding(),at(126)+.1,.9);put(boom(),at(144),.8);put(aplauso(at(154)-at(151)),at(151),.9);put(boom(),at(169),.6);put(ding(),at(176)+.02,.9)
for w in(193,194,195): put(ding(),at(w)+.02,.5)
put(ding(),at(221)+.05,1.);put(ding(),at(231),.7)
sf.write(R+'voice.wav',np.tanh(x*1.05)*.95,SR)
hz=lambda m:440*2**((m-69)/12)
sus=[[45,52,57,60],[41,48,57,60],[38,50,53,57],[40,47,56,59]];luz=[[48,55,60,64],[55,59,62,67],[57,60,64,69],[53,57,60,65]]
def pad(c,d):
    t=t_(d+.6);e=np.minimum(1,t/.5)*np.minimum(1,(d+.6-t)/.6)
    return sum(np.sin(2*np.pi*hz(k)*t*(1+q))+.3*np.sin(4*np.pi*hz(k)*t) for k in c for q in(-.0012,.0012))*e*.014
def pulso(f):
    t=t_(.32);return np.sin(2*np.pi*f*t+2.2*np.exp(-t*30))*np.exp(-t*11)*.16
SEC=[(0,sus),(at(206)-.02,luz),(at(224)-.02,sus),(at(230)-.02,luz),(D,0)];st=60/92/2
m=np.zeros(n+4*SR)
for (a,ch),(b,_) in zip(SEC,SEC[1:]):
    i=0
    while a+i*st<b-.05:
        c=ch[(i//8)%4];j=int((a+i*st)*SR)
        if ch is sus:
            if i%2==0: s=pulso(hz(c[0]-12 if i%8 else c[0]-12));m[j:j+len(s)]+=s
            s=pluck(hz(c[[0,2,3,2,1,2,3,2][i%8]]+12),.7,.05)
        else: s=pluck(hz(c[[0,2,1,3,2,1,3,2][i%8]]+12),1.2,.09)
        m[j:j+len(s)]+=s
        if i%8==0: s=pad(c,min(8*st,b-a-i*st));m[j:j+len(s)]+=s
        i+=1
sf.write(R+'music.wav',m[:n],SR);print('audio %.2f'%D)
