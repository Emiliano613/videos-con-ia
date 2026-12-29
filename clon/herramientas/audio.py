# Efectos y musica originales de "Descubri que soy un clon" (sintetizados aqui, nada descargado)
import json,numpy as np,soundfile as sf
src=open('/home/user/videos-con-ia/serie/herramientas/audio.py').read().split("P={'cap1'")[0]
exec(src)
R='/home/user/videos-con-ia/clon/'
W=json.load(open(R+'words.json'));S=json.load(open(R+'storyboard.json'))
v,_=sf.read(R+'voz_limpia.wav');D=W[-1]['e']+S['end_pad']+.3;n=int(D*SR);x=np.zeros(n);x[:min(n,len(v))]=v[:n]
at=lambda w:W[w]['s']
def put(s,t,g=1.):
    i=max(0,int(t*SR));s=s[:n-i]*g;x[i:i+len(s)]+=s
def hiss(d=1.1):
    z=rng.standard_normal(int(d*SR));z-=np.convolve(z,np.ones(5)/5,'same');t=t_(d);return z*np.minimum(1,t*30)*np.exp(-t*3)*.09
def beep(): 
    t=t_(.09);return np.sin(2*np.pi*1400*t)*np.sin(np.pi*t/.09)*.09
def heart():
    o=np.zeros(int(.45*SR))
    for a,g in((0,1),(.2,.7)):
        t=t_(.2);k=np.sin(2*np.pi*62*t)*np.exp(-t*18)*.4*g;i=int(a*SR);o[i:i+len(k)]+=k
    return o
last=(S['set'],S['mood'])
for sh in S['shots']:
    cur=(sh.get('set',last[0]),sh.get('mood',last[1]))
    if cur!=last: put(whoosh(),at(sh['w'])-.14)
    last=cur
put(boom(),at(4));put(whoosh(),at(18)-.1);put(ding(),at(23));put(whoosh(.45),at(58)-.1,1.2)
put(boom(),at(66));[put(beep(),at(68)+.18*i) for i in range(7)]
put(boom(),at(85));put(boom(),at(88),.8);put(beep(),at(93));put(beep(),at(94));put(boom(),at(105),1.1)
[put(heart(),at(115)+.75*i) for i in range(4)]
put(hiss(),at(123));put(ding(),at(125),.9);put(ding(),at(138));put(ding(),at(160))
put(ding(),at(190));put(slide(360,1100),at(192),.8);put(boom(),at(207));put(knock(),at(214),1.1)
put(boom(),at(217),.8);put(ding(),at(222)+.1,.8)
sf.write(R+'voice.wav',np.tanh(x*1.05)*.95,SR)
hz=lambda m:440*2**((m-69)/12)
mis=[[57,60,64,69],[53,57,60,65],[50,53,57,62],[52,56,59,64]];cal=[[53,57,60,65],[48,52,55,60],[50,53,57,62],[46,50,53,58]]
fel=[[48,52,55,60],[55,59,62,67],[57,60,64,69],[53,57,60,65]]
SEC=[(0,96,mis),(at(106)-.02,132,mis),(at(115),80,cal),(at(191),112,fel),(at(205),96,mis),(D,0,0)]
m=np.zeros(n+3*SR)
for (a,bpm,ch),(b,_,_) in zip(SEC,SEC[1:]):
    st=60/bpm/2;i=0
    while a+i*st<b-.02:
        c=ch[(i//8)%4];k=c[[0,2,1,3,2,1,3,2][i%8]]+12;j=int((a+i*st)*SR)
        s=pluck(hz(k),.9,.12);m[j:j+len(s)]+=s
        if i%8==0: s=pluck(hz(c[0]-12),2.2,.2);m[j:j+len(s)]+=s
        i+=1
sf.write(R+'music.wav',m[:n],SR);print('audio %.2f s'%D,'pico voz %.2f'%abs(x).max())
