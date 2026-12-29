import json,sys,numpy as np,soundfile as sf
R=48000;W=sys.argv[1];t=json.load(open(W+'/time.json'));N=int(t['end']*R);v=np.zeros(N);m=np.zeros(N);fx=np.zeros(N)
def put(b,at,x):
    i=int(at*R);x=x[:max(0,N-i)];b[i:i+len(x)]+=x
def tone(f,d,vol,sq=True,dec=4):
    x=np.arange(int(d*R))/R;p=(f*x)%1;w=np.where(p<.5,1.,-1.) if sq else 4*abs(p-.5)-1
    return vol*w*np.exp(-dec*x)*np.minimum(1,x*400)*np.minimum(1,(d-x)*200)
for s in t['seg']:
    x,r=sf.read(f"{W}/{s['n']}.wav");y=np.interp(np.arange(int(len(x)*R/r))*r/R,np.arange(len(x)),x);y*=.13/np.sqrt((y[abs(y)>.01]**2).mean());put(v,s['t'],y)
v=np.tanh(v*1.25)/1.1
# own tune: two bars each of Am, F, C, G, eighth notes at 112 bpm
b=60/112/2;ch=[(220,261.6,329.6,440),(174.6,220,261.6,349.2),(261.6,329.6,392,523.3),(196,246.9,293.7,392)];pat=[0,2,1,3,2,1,3,2]
for k in range(int(t['end']/b)):
    c=ch[(k//8)%4];put(m,k*b,tone(c[pat[k%8]]*2,b*.95,.05,dec=9))
    if k%4==0:put(m,k*b,tone(c[0]/2,b*3.4,.16,False,2.5))
    if k%4==2:put(m,k*b,np.random.default_rng(k).normal(0,.03,int(.04*R))*np.linspace(1,0,int(.04*R)))
f=np.fft.rfft(m);h=np.fft.rfftfreq(N,1/R);m=np.fft.irfft(f/(1+(h/2600)**2),N)
env=np.convolve((abs(v)>.02).astype(float),np.ones(4800)/4800,'same');m*=1.15-.6*np.minimum(1,env*2)
m*=np.minimum(1,(t['end']-np.arange(N)/R)/.8)
for k,a0 in enumerate(t['tap']):
    put(fx,a0-.02,tone(300,.04,.12,dec=40))
    for d,f0 in(((0,330),(.13,277),(.26,220)) if not t['ok'][k] else ((0,523),(.08,659),(.16,784),(.24,1047))):put(fx,a0+.05+d,tone(f0,.25,.13,dec=10))
for q,a0 in zip(t['qs'],t['tap']+[t['out']]):
    k=0
    while q+.5+k*.5<a0-.3:put(fx,q+.5+k*.5,tone(880,.03,.05,dec=40));k+=1
for a0 in t.get('pop',[]):put(fx,a0,tone(660,.07,.12,dec=25));put(fx,a0+.07,tone(990,.1,.12,dec=22))
for a0 in t.get('click',[]):put(fx,a0-.02,tone(300,.04,.12,dec=40))
for a0,g in t.get('quick',[]):put(fx,a0,tone(784 if g else 185,.09 if g else .14,.09,dec=16));put(fx,a0+.05,tone(1047 if g else 156,.1,.08,dec=16))
for i,f0 in enumerate((392,523,659,784)):put(fx,t['out']+i*.08,tone(f0,.2,.08,dec=10))
x=v+m+fx;x*=.89/max(.89,abs(x).max());sf.write(W+'/a.wav',np.stack([x,x],1),R)
