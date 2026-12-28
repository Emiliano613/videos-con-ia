# Efectos y musica originales, sintetizados aqui (nada descargado)
import json,sys,numpy as np,soundfile as sf
R='/home/user/videos-con-ia/serie/';SR=24000;rng=np.random.default_rng(4)
t_=lambda d:np.arange(int(d*SR))/SR
def slide(f0,f1,d=.38):
    t=t_(d);f=f0*(f1/f0)**(t/d)*(1+.02*np.sin(2*np.pi*14*t));p=2*np.pi*np.cumsum(f)/SR
    return (np.sin(p)+.25*np.sin(2*p))*np.sin(np.pi*np.minimum(1,t/d+.05))**.6*.16
def whoosh(d=.28):
    n=rng.standard_normal(int(d*SR));n=np.convolve(n,np.ones(9)/9,'same');return n*np.sin(np.pi*t_(d)/d)**2*.16
def knock():
    o=np.zeros(int(.62*SR))
    for a in(0,.17,.34):
        t=t_(.13);k=(np.sin(2*np.pi*150*t)+.5*np.sin(2*np.pi*310*t))*np.exp(-t*42)*.4;i=int(a*SR);o[i:i+len(k)]+=k
    return o
def boom():
    t=t_(.9);return np.sin(2*np.pi*(70*t-18*t**2))*np.exp(-t*4)*.4
def ding():
    t=t_(1.0);return sum(np.sin(2*np.pi*f*t)*np.exp(-t*(4+i)) for i,f in enumerate((1046,1318,1568)))*.06
def pluck(f,d,v):
    t=t_(d);return (np.sin(2*np.pi*f*t)+.35*np.sin(4*np.pi*f*t)+.12*np.sin(6*np.pi*f*t))*np.exp(-t*5)*np.minimum(1,t*200)*v
P={'cap1':(100,[[57,60,64,69],[53,57,60,65],[48,55,60,64],[55,59,62,67]]),
   'cap2':(76,[[57,60,64,69],[52,55,59,64],[53,57,60,65],[52,56,59,64]]),
   'cap3':(132,[[50,57,62,65],[46,53,58,62],[53,57,60,65],[45,52,57,61]]),
   'cap4':(88,[[53,57,60,65],[48,55,60,64],[50,57,62,65],[46,53,58,62]])}
hz=lambda m:440*2**((m-69)/12)
for c,(bpm,ch) in P.items():
    W=json.load(open(R+c+'/words.json'));S=json.load(open(R+c+'/storyboard.json'))
    v,_=sf.read(R+c+'/voz_limpia.wav');D=len(v)/SR+S['end_pad']+.3;x=np.zeros(int(D*SR));x[:len(v)]=v
    def put(s,t):
        i=max(0,int(t*SR));s=s[:len(x)-i];x[i:i+len(s)]+=s
    sc={n:k['over'].get('scale',1) if 'over' in k else 1 for n,k in S['cast'].items()};last=(S['set'],S['mood']);seen=set();cur=last
    for sh in S['shots']:
        cur=(sh.get('set',cur[0]),sh.get('mood',cur[1]))
        if cur!=last and sh['w']>0:put(whoosh(),W[sh['w']]['s']-.14)
        last=cur
        for d in sh['do']:
            z=d.get('wear',{}).get('scale')
            if z:
                if d['w'] not in seen:put(slide(1000,320) if z<sc[d['who']] else slide(360,1100),W[d['w']]['s'])
                seen.add(d['w']);sc[d['who']]=z
    if c=='cap1':put(knock(),W[45]['s'])
    end=W[-1]['e']+.05
    put(ding() if c=='cap4' else boom(),end)
    sf.write(R+c+'/voice.wav',np.tanh(x*1.05)*.95,SR)
    m=np.zeros(len(x)+SR*3);b=60/bpm/2;i=0
    while i*b<D:
        a=ch[(i//8)%4];n=a[[0,2,1,3,2,1,3,2][i%8]]+12
        for s,o in((pluck(hz(n),.9,.12),0),)+(((pluck(hz(a[0]-12),2.2,.2),0),) if i%8==0 else ()):
            j=int(i*b*SR);m[j:j+len(s)]+=s
        i+=1
    m=m[:len(x)];sf.write(R+c+'/music.wav',m,SR);print(c,'%.2f'%D)
