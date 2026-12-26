# Nhạc nền tự tổng hợp + tiếng giấy/pop + giọng đọc
import json,numpy as np,subprocess
SR=44100;TL=json.load(open('timeline.json'));N=int((TL['dur']+.1)*SR);r=np.random.default_rng(3)
v=np.fromfile('voice.f32',np.float32);v=np.pad(v,(0,max(0,N-len(v))))[:N]
def pluck(f,d=.9,b=.5):
    n=int(d*SR);p=int(SR/f);buf=r.uniform(-1,1,p);buf=np.convolve(buf,np.ones(5)/5,'same');o=np.zeros(n)
    for i in range(0,n,p):
        m=min(p,n-i);o[i:i+m]=buf[:m];buf=.994*(b*buf+(1-b)*np.roll(buf,1))
    return o*np.exp(-np.arange(n)/SR*3)
hz=lambda m:440*2**((m-69)/12)
BPM=106;q=60/BPM;bar=4*q;loop=np.zeros(int(8*bar*SR)+SR*2)
def add(b,x,t,g):
    i=int(t*SR);m=min(len(x),len(b)-i)
    if m>0:b[i:i+m]+=x[:m]*g
CH=[[60,64,67],[55,59,62],[57,60,64],[53,57,60]]*2;MEL=[76,None,79,76,None,74,72,None, 74,None,79,None,74,71,None,None, 72,None,76,72,None,71,69,None, 72,None,69,None,72,74,None,None]
def noise(d,k,hp=True):
    n=int(d*SR);x=r.normal(size=n);x=np.diff(x,prepend=0) if hp else x;return x*np.exp(-np.arange(n)/SR*k)
for b,ch in enumerate(CH):
    for i,s in enumerate([0,1.5,2,3,3.5]):
        for j,n in enumerate(ch): add(loop,pluck(hz(n+12)),b*bar+s*q+j*.012,.20)
    for s in(0,2): add(loop,pluck(hz(ch[0]-24+(12 if ch[0]<56 else 0)),1.1,.8),b*bar+s*q,.55)
    for s in range(8): add(loop,noise(.05,90),b*bar+s*q/2,.035 if s%2 else .02)
    for s in(1,3):
        add(loop,noise(.12,45,False),b*bar+s*q,.035)
    for s in range(8):
        m=MEL[(b%4)*8+s]
        if m and b>=4: add(loop,pluck(hz(m),.8),b*bar+s*q/2,.24)
L=int(8*bar*SR);loop[:len(loop)-L]+=loop[L:];loop=loop[:L];mu=np.tile(loop,N//L+1)[:N]
mu/=np.sqrt((mu**2).mean())
# hạ nhạc khi có giọng; im hẳn hơn khi nghe từ tiếng Anh
g=np.full(N,.055)
for s in TL['subs']: g[int(max(0,s['a']-.12)*SR):int((s['b']+.12)*SR)]=.026
for a,b,_ in TL['en']: g[int(max(0,a-.25)*SR):int((b+.2)*SR)]=.011
k=int(.12*SR);g=np.convolve(np.pad(g,(k//2,k-k//2-1),'edge'),np.ones(k)/k,'valid')[:N]
mu=mu*g;f=int(1.2*SR);mu[-f:]*=np.linspace(1,0,f);mu[:SR//3]*=np.linspace(0,1,SR//3)
t=lambda d:np.arange(int(d*SR))/SR
def pop():x=t(.11);return np.sin(2*np.pi*(520*x-1500*x*x))*np.exp(-x*42)*.16+noise(.11,60)*.05
def slam():x=t(.32);return np.sin(2*np.pi*(95*x-70*x*x))*np.exp(-x*13)*.5+noise(.32,30,False)*.1
def whoosh():x=t(.36);n=np.convolve(r.normal(size=len(x)),np.ones(7)/7,'same');return n*np.sin(np.pi*x/.36)**2*.13
def tick():x=t(.04);return noise(.04,130)*.07
def count():x=t(.09);return np.sin(2*np.pi*880*x)*np.exp(-x*45)*.13
def ok():
    x=t(.5);return (np.sin(2*np.pi*1047*x)*np.exp(-x*9)+np.where(x>.09,np.sin(2*np.pi*1568*(x-.09))*np.exp(-(x-.09)*8),0))*.09
def xx():x=t(.26);return np.sign(np.sin(2*np.pi*150*x))*np.exp(-x*10)*.055
F=dict(pop=pop,slam=slam,whoosh=whoosh,tick=tick,count=count,ok=ok,x=xx);fx=np.zeros(N)
for a,n in json.load(open('events.json')): add(fx,F[n](),max(0,a),.75)
for a,b,_ in TL['en']: fx[int((a-.02)*SR):int((b+.03)*SR)]*=.25
(v+mu+fx).astype(np.float32).tofile('mix.f32')
F0=['ffmpeg','-y','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','mix.f32','-af','loudnorm=I=-15:TP=-1.5:LRA=11','-ar','48000','-ac','2','-c:a','aac','-b:a','160k','mix.m4a']
subprocess.run(F0,check=True)
