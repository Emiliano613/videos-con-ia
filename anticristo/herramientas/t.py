import sherpa_onnx as so,numpy as np,soundfile as sf,time,glob
B='/tmp/claude-0/s/540702409930/scratchpad/tts/'
K=B+'kokoro-multi-lang-v1_0/'
def kok():
    return so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(kokoro=so.OfflineTtsKokoroModelConfig(model=K+'model.onnx',voices=K+'voices.bin',tokens=K+'tokens.txt',data_dir=K+'espeak-ng-data',lexicon=K+'lexicon-us-en.txt,'+K+'lexicon-zh.txt',lang='es'),num_threads=4)))
P=B+'vits-piper-es_MX-claude-high/'
def pip():
    return so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(vits=so.OfflineTtsVitsModelConfig(model=glob.glob(P+'*.onnx')[0],tokens=P+'tokens.txt',data_dir=P+'espeak-ng-data'),num_threads=4)))
A=B+'sherpa-onnx-nemo-fast-conformer-ctc-es-1424/'
def asr():
    return so.OfflineRecognizer.from_nemo_ctc(model=A+'model.onnx',tokens=A+'tokens.txt',num_threads=4)
def hear(r,x,sr):
    s=r.create_stream(); s.accept_waveform(sr,x); r.decode_stream(s); return s.result
if __name__=='__main__':
    T='En este mundo, cada promesa rota te encoge. Leo prometió visitar a su abuelo. No fue. Mia le advirtió: una más, y desapareces.'
    r=asr()
    for n,t,sid in [('dora',kok(),28),('alex',None,29),('santa',None,30),('piper',pip(),0)]:
        if n in('alex','santa'): t=k
        if n=='dora': k=t
        t0=time.time(); a=t.generate(T,sid=sid,speed=1.0); x=np.array(a.samples,np.float32)
        sf.write(B+n+'.wav',x,a.sample_rate); h=hear(r,x,a.sample_rate)
        print(n,a.sample_rate,'%.2fs gen %.1f'%(len(x)/a.sample_rate,time.time()-t0),h.text); 
    print(list(zip(h.tokens,h.timestamps))[:12])
