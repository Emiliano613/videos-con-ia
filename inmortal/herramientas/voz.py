import sys,json,re,numpy as np,soundfile as sf
sys.path.insert(0,'/tmp/claude-0/s/540702409930/scratchpad/skill/shorts-de-bloques')
from t import kok,asr,hear
from blockyphone.words import align
R='/home/user/videos-con-ia/'
V={'N':(29,1.13,1.0),'I':(28,1.04,1.13),'E':(29,1.0,.86)}
k=kok();r=asr();SR=24000
caps={};c=None
for l in open(R+'inmortal/guion.txt',encoding='utf8'):
    l=l.strip()
    if l.startswith('#'): c=l[2:];caps[c]=[]
    elif l: caps[c].append((l[0],l[2:]))
def rs(x,f):
    n=int(len(x)/f);return np.interp(np.arange(n)*f,np.arange(len(x)),x).astype(np.float32)
norm=lambda s:re.sub(r'\W','',s.lower())
for c,ls in caps.items():
    out=[np.zeros(int(.04*SR),np.float32)];T=.04;W=[];idx=0
    for si,(w,tx) in enumerate(ls):
        sid,sp,p=V[w];a=k.generate(tx,sid=sid,speed=sp);x=np.array(a.samples,np.float32)
        if p!=1:x=rs(x,p)
        e=np.convolve(np.abs(x),np.ones(240)/240,'same');q=np.where(e>.012)[0];x=x[max(0,q[0]-360):q[-1]+1200].copy()
        x[-480:]*=np.linspace(1,0,480);act=np.abs(x)>.02
        x*=.1/np.sqrt((x[act]**2).mean());x=np.tanh(x*1.0)
        pad=np.concatenate([np.zeros(SR//4,np.float32),x,np.zeros(SR//4,np.float32)])
        h=hear(r,pad,SR);hw=[]
        for tk,t in zip(h.tokens,h.timestamps):
            if tk.startswith(' ') or not hw:hw.append([tk.strip(),max(0,t-.25-.04)])
            else:hw[-1][0]+=tk
        hw=[z for z in hw if norm(z[0])]
        sw=tx.split();d=len(x)/SR
        ok=[norm(z[0]) for z in hw]==[norm(z) for z in sw]
        if len(hw)==len(sw): st=[z[1] for z in hw];how='exacto' if ok else 'conteo'
        else:
            n=np.array([len(norm(z))+1.5 for z in sw]);st=list(np.r_[0,np.cumsum(n)[:-1]]/n.sum()*d);how='PROPORCIONAL'
        st[0]=0.01
        for i in range(1,len(st)):st[i]=max(st[i],st[i-1]+.09)
        for i,z in enumerate(sw):
            W.append(dict(w=z,s=round(T+st[i],3),e=round(T+(st[i+1]-.01 if i+1<len(sw) else d-.03),3)))
        print(c,si,w,'%.2f-%.2f'%(T,T+d),'w%d-%d'%(idx,idx+len(sw)-1),how,'' if ok else '| oyó: '+h.text+' | '+tx)
        idx+=len(sw);g=.16 if w==(ls[si+1][0] if si+1<len(ls) else w) else .24
        out+=[x,np.zeros(int(g*SR),np.float32)];T+=(len(x)+int(g*SR))/SR
    x=np.concatenate(out)
    sf.write(R+'inmortal/'+c+'/voz_limpia.wav',x,SR);sf.write(R+'inmortal/'+c+'/voice.wav',x,SR)
    json.dump(W,open(R+'inmortal/'+c+'/timings.json','w'),ensure_ascii=False)
    open(R+'inmortal/'+c+'/script.txt','w').write('\n'.join(t for _,t in ls)+'\n')
    print(c,'%.2fs %d palabras'%(len(x)/SR,len(W)))
