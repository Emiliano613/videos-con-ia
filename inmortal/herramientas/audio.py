# Efectos y musica originales de "Soy inmortal" (sintetizados aqui, nada descargado)
import json,numpy as np,soundfile as sf
exec(open('/home/user/videos-con-ia/serie/herramientas/audio.py').read().split("P={'cap1'")[0])
R='/home/user/videos-con-ia/inmortal/'
hz=lambda m:440*2**((m-69)/12)
lp=lambda z,k:np.convolve(z,np.ones(k)/k,'same')
def thunder(d=1.3): t=t_(d);z=rng.standard_normal(len(t));return (lp(z,40)*1.6*np.exp(-t*2.6)+(z*np.exp(-t*30))*.35)*np.minimum(1,t*200)*.6
def crash(): t=t_(.7);z=rng.standard_normal(len(t));return np.sin(2*np.pi*58*t)*np.exp(-t*9)*.55+z*np.exp(-t*22)*.22+sum(np.sin(2*np.pi*f*t)*np.exp(-t*12) for f in(410,733,1190))*.06
def skid(): t=t_(.8);return np.sin(2*np.pi*np.cumsum(1500-500*t+60*np.sin(2*np.pi*31*t))/SR)*np.minimum(1,t*20)*np.exp(-t*2.5)*.07
def up(): t=t_(.55);return np.sin(2*np.pi*np.cumsum(330+1100*t**1.5)/SR)*np.sin(np.pi*np.minimum(1,t/.55))*.13
def down(): t=t_(.6);return np.sin(2*np.pi*np.cumsum(720*np.exp(-t*3.2)+70)/SR)*np.exp(-t*3)*np.minimum(1,t*40)*.2
def rumble(d): t=t_(d);z=lp(rng.standard_normal(len(t)),70);return z*np.minimum(1,t/.6)*np.minimum(1,(d-t)/.5)*.85
def heart():
    o=np.zeros(int(.45*SR))
    for a,g in((0,1),(.2,.7)): t=t_(.2);k=np.sin(2*np.pi*62*t)*np.exp(-t*18)*.45*g;i=int(a*SR);o[i:i+len(k)]+=k
    return o
mis=[[57,60,64,69],[53,57,60,65],[50,53,57,62],[52,56,59,64]];cal=[[53,57,60,65],[48,52,55,60],[50,53,57,62],[46,50,53,58]]
fel=[[48,52,55,60],[55,59,62,67],[57,60,64,69],[53,57,60,65]];epi=[[50,53,57,62],[46,50,53,58],[53,57,60,65],[48,52,55,60]]
C=dict(
 p1=dict(fx=[(whoosh,7,1),(crash,11,.5),(up,20,1),(ding,30,.9),(skid,49,1),(skid,53,.8),(whoosh,57,1),(whoosh,58,1.1),(crash,65,1.1),(heart,67,1),(heart,69,1),(up,72,1),(ding,79,1),(boom,82,.8),(ding,91,.8),(thunder,102,1.1),(crash,109,1.2,.03),(down,113,1),(crash,117,.4,.1),(down,122,1),(down,131,1),(boom,145,.9),(boom,150,1),(ding,162,.6),(ding,163,.6),(ding,164,.6),(down,168,1),(down,169,1),(down,170,1),(boom,171,1),(ding,175,.8),(boom,178,1.2)],
  rum=(178,184),sec=[(0,112,fel),(45,132,mis),(65,70,mis),(74,116,fel),(111,92,mis),(178,132,epi)]),
 p2=dict(fx=[(boom,0,.9),(down,5,1),(ding,12,.8),(boom,20,.8),(up,23,1),(ding,28,.8),(whoosh,34,1),(ding,37,.9),(ding,39,.9),(ding,40,.8),(down,41,.9),(boom,45,1.2),(heart,57,1),(heart,60,1),(heart,63,1),(heart,66,1),(boom,71,1.1),(up,79,1.1),(up,81,1),(whoosh,84,1.1),(boom,88,1),(up,96,1),(ding,101,.8),(ding,104,.8),(boom,108,1),(whoosh,112,1.3),(thunder,113,1.2,.05),(ding,115,1),(ding,117,.9),(ding,119,.5),(boom,126,.6),(ding,137,1),(boom,140,.7),(ding,149,1),(ding,158,.9),(up,160,.9)],
  rum=(45,113),sec=[(0,92,mis),(23,84,cal),(45,132,epi),(57,76,cal),(71,138,epi),(115,112,fel),(119,84,cal),(133,100,fel),(140,80,cal),(155,116,fel)]))
for c,d in C.items():
    W=json.load(open(R+c+'/words.json'));W=W['words'] if isinstance(W,dict) else W;S=json.load(open(R+c+'/storyboard.json'))
    v,_=sf.read(R+c+'/voz_limpia.wav');D=W[-1]['e']+S['end_pad']+.3;n=int(D*SR);x=np.zeros(n);x[:min(n,len(v))]=v[:n]
    at=lambda w:W[w]['s']
    def put(s,t,g=1.):
        i=max(0,int(t*SR));s=s[:n-i]*g;x[i:i+len(s)]+=s
    for f,w,g,*o in d['fx']: put(f(),at(w)+(o[0] if o else 0)-(.08 if f is whoosh else 0),g*.85)
    a,b=d['rum'];put(rumble(at(b)-at(a)+.4),at(a),.55)
    put(ding(),D-.3-S['outro_s'],.9)
    sf.write(R+c+'/voice.wav',np.tanh(x*1.05)*.95,SR)
    m=np.zeros(n+3*SR);SEC=[(at(w) if w else 0,bpm,ch) for w,bpm,ch in d['sec']]+[(D,0,0)]
    for (a,bpm,ch),(b,_,_) in zip(SEC,SEC[1:]):
        st=60/bpm/2;i=0
        while a+i*st<b-.02:
            q=ch[(i//8)%4];k=q[[0,2,1,3,2,1,3,2][i%8]]+12;j=int((a+i*st)*SR)
            s=pluck(hz(k),.9,.12);m[j:j+len(s)]+=s
            if i%8==0: s=pluck(hz(q[0]-12),2.2,.2);m[j:j+len(s)]+=s
            if ch is epi and i%2==0: t=t_(.16);s=np.sin(2*np.pi*(52+60*np.exp(-t*40))*t)*np.exp(-t*20)*.22;m[j:j+len(s)]+=s
            i+=1
    sf.write(R+c+'/music.wav',m[:n],SR);print(c,'audio %.2f s'%D,'pico %.2f'%abs(x).max(),'musica %.2f'%abs(m).max())
