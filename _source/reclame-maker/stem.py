# voice: python stem.py <spec.json> <work dir>
import json,re,sys,os,soundfile as sf,numpy as np
from kokoro_onnx import Kokoro
H=os.environ.get('MODELS',os.path.dirname(os.path.abspath(__file__))+'/models');k=Kokoro(H+'/m.onnx',H+'/voices.bin');s=json.load(open(sys.argv[1]));W=sys.argv[2];D={}
L={'hook':s['hook'],'end':s['end']['say']}
for i,q in enumerate(s['q']):
    if q.get('ask'):L[f'a{i}']=q['ask']
    L[f's{i}']=q['say']
for n,t in L.items():
    o=[]
    for p in re.split(r'(?<=[.?!])\s+',t):
        x,r=k.create(p,voice='am_michael',speed=s.get('speed',1.17),lang='en-us');z=np.where(abs(x)>.012)[0];x=x[max(0,z[0]-500):z[-1]+1400];x[-300:]*=np.linspace(1,0,300)
        if o:o.append(np.zeros(int(.1*r)))
        o.append(x)
    x=np.concatenate(o);sf.write(f'{W}/{n}.wav',x,r);D[n]=len(x)/r
json.dump(D,open(W+'/d.json','w'))
a=H+'/asr'
if os.path.isdir(a): # hear it back, so a badly spoken word shows up
    import sherpa_onnx,glob
    d=glob.glob(a+'/*')[0]+'/';R=sherpa_onnx.OfflineRecognizer.from_transducer(d+'encoder.int8.onnx',d+'decoder.int8.onnx',d+'joiner.int8.onnx',d+'tokens.txt',num_threads=2,model_type='nemo_transducer')
    for n,t in L.items():
        x,r=sf.read(f'{W}/{n}.wav',dtype='float32');S=R.create_stream();S.accept_waveform(r,x);R.decode_stream(S);print('  STEM',n,'|',t,'|',S.result.text)
