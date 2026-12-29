// picture: node beeld.js <spec.json> <work dir> [frame times]
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),{spawn}=require('child_process');
const P=JSON.parse(fs.readFileSync(process.argv[2])),W=path.resolve(process.argv[3]),only=process.argv[4],D=JSON.parse(fs.readFileSync(W+'/d.json')),FPS=30,G=(process.env.SITE||'/home/user/lumbly-game.github.io')+'/';
const num=P.mode==='numbers',n=P.q.length;
// timeline: every question but the last gets answered, the last one is for the comments
const TL={seg:[],qs:[],tap:[],ok:P.q.slice(0,-1).map(()=>true)};let t=0;
TL.seg.push({n:'hook',t:.03});
P.q.forEach((q,k)=>{TL.qs.push(t);let a=t;if(q.ask){const s=k?t+.12:D.hook+.13;TL.seg.push({n:'a'+k,t:s});a=s+D['a'+k]}
 if(k<n-1){const f=Math.max(t+(q.think||1.8)+(q.scene?P.sceneLen:0),a+.35);TL.tap.push(f);const s=f+(num?.45:.12);TL.seg.push({n:'s'+k,t:s});t=Math.max(f+(P.hold||(num?1.5:.95)),s+D['s'+k]+.15)}
 else{const s=Math.max(t+.25,a+.15);TL.seg.push({n:'s'+k,t:s});t=Math.max(s+D['s'+k]+.6,TL.qs[k]+2.4)}});
TL.out=t;TL.seg.push({n:'end',t:t+.1});TL.end=Math.max(t+.1+D.end+.5,t+2);
const rep=(s,a,b)=>{if(s.split(a).length!==2)throw Error('niet uniek: '+a);return s.replace(a,()=>b)};
let at=fs.readFileSync(G+'atlas.js','utf8');
at=rep(at,'(fl?likeFlags:options)(k,q.i)','OPT[q.i]');
at=rep(at,"$('qz-ok').onclick=confirm;","window.ATL={I,DK,TWIN};window.GO=(id,ids)=>{A={deck:DK[id],mode:'find',q:ids.map(i=>({i,how:'name'})),st:{},right:0,all:ids.length,done:0,miss:[]};next()};$('qz-ok').onclick=confirm;");
fs.writeFileSync(W+'/atlas-v.js',at);
let src=fs.readFileSync(G+'index.html','utf8').replace(/<script>\{/,'<script>').replace(/\}<\/script><\/body>/,'</script></body>').replace('<head>',`<head><base href="file://${G}">`);
src=rep(src,"script('atlas.js')",`script('file://${W}/atlas-v.js')`);
src=src.replace('</head>',`<script>window.VT=1000;window.RQ=[];performance.now=()=>VT;window.requestAnimationFrame=f=>RQ.push(f);window.cancelAnimationFrame=()=>{};</script><style>
header,#modes,#hint,#qc{display:none!important}#app{padding-top:22px!important;box-sizing:border-box}
${num?'#app{padding-top:0!important}#q{padding-top:88px!important}':''}#play #rd{margin-top:2px}#q{padding:${num?88:66}px 14px 0!important}#q h2{font-size:31px!important;line-height:32px!important}#q .long{font-size:26px!important;line-height:27px!important}#panel{padding-top:14px!important}
#X{position:absolute;inset:0;z-index:99;pointer-events:none;text-align:center;font-family:"Jersey 15";color:#fff3d6}
.sh{text-shadow:2px 0 0 #05090d,-2px 0 0 #05090d,0 2px 0 #05090d,0 -2px 0 #05090d,2px 2px 0 #05090d,-2px 2px 0 #05090d,2px -2px 0 #05090d,-2px -2px 0 #05090d,3px 4px 0 #05090d}
#X>div>*{position:absolute;left:0;right:0}#X em{font-style:normal;color:#ffd65c}
.lk span{display:inline-block;background:#ffd65c;color:#2a1720;font-size:27px;line-height:28px;padding:4px 14px 6px;box-shadow:0 -3px 0 #05090d,0 3px 0 #05090d,-3px 0 0 #05090d,3px 0 0 #05090d}
.logo{font:400 45px/50px "Press Start 2P";color:#ffd65c;text-shadow:4px 4px 0 #8a4a22,8px 8px 0 #05090d}
.hand{position:absolute!important;right:auto!important;width:44px;height:52px;margin:-2px 0 0 -14px;image-rendering:pixelated}</style></head>`);
fs.writeFileSync(W+'/g.html',src);
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:360,height:640},deviceScaleFactor:3});let bad=0;p.on('pageerror',e=>{bad++;console.log('  FOUT',e.message)});
await p.goto('file://'+W+'/g.html');await p.waitForTimeout(400);
await p.addScriptTag({path:__dirname+'/scene.js'});
const info=await p.evaluate(async({P,TL,num})=>{for(const f of['8px "Press Start 2P"','20px "Jersey 15"','20px VT323'])await document.fonts.load(f,'A1');db.snd=false;db.hist.length=0;const L=[],last=P.q.length-1;
 if(num){const qs=P.q.map(q=>q.c);begin(null,[...qs,...Array(7-qs.length).fill([0,0])],qs[0][0]);seen='q0';key=lab='';draw();
  P.q.forEach((q,k)=>{const d=Q(q.c);q.z=k<last?(q.guess-d.lo)/(d.hi-d.lo):.5;q.w??=7;if(k<last){const g=range(d,q.z,q.w);TL.ok[k]=d.a>=g[0]&&d.a<=g[1]}L.push(d.t+' = '+d.a+' '+(k<last?(TL.ok[k]?'GOED':'FOUT')+' bij '+q.guess:'(open)'))})}
 else{document.getElementById('bAtlas').click();for(let k=0;k<200&&!window.GO;k++)await new Promise(r=>setTimeout(r,50));await new Promise(r=>setTimeout(r,200));
  const{I,DK,TWIN}=ATL;window.OPT={};P.q.forEach((q,k)=>{const o=[q.i,...q.o];for(const i of[...o,q.pick||q.i])if(!I[i])throw Error('onbekend '+i);if(!DK[P.deck].i.includes(q.i))throw Error('niet in lijst '+q.i);if(q.o.length!==3||new Set(o).size!==4||o.some(i=>o.includes(TWIN[i]))||q.pick&&!q.o.includes(q.pick))throw Error('keuzes fout '+q.i);
   OPT[q.i]=[q.o[0],q.o[1],q.o[2]];OPT[q.i].splice((q.at??(k*3+1))%4,0,q.i);q.p=q.pick||q.i;if(k<last)TL.ok[k]=!q.pick;L.push(I[q.i].n+' uit '+OPT[q.i].map(i=>I[i].n).join(', ')+(k<last?q.pick?' FOUT: '+I[q.pick].n:' GOED':' (open)'))});
  window.setTimeout=()=>0;GO(P.deck,P.q.map(q=>q.i))}
 window.setTimeout=()=>0;
 const x=document.createElement('div');x.id='X';x.innerHTML='<div></div><canvas class="hand" width="11" height="13"></canvas>';document.querySelector('#app').append(x);const bx=x.firstChild;
 const hand=x.querySelector('.hand'),hg=hand.getContext('2d');['...KK......','..KWWK.....','..KWWK.....','..KWWKKK...','..KWWKWWKK.','..KWWKWWKWK','KKKWWWWWWWK','KWKWWWWWWWK','KWWWWWWWWWK','.KWWWWWWWWK','.KWWWWWWWK.','..KWWWWWWK.','..KKKKKKKK.'].forEach((l,j)=>[...l].forEach((ch,i)=>{if(ch!=='.'){hg.fillStyle=ch==='K'?'#05090d':'#fff3d6';hg.fillRect(i,j,1,1)}}));
 let cs=null;if(P.q.some(q=>q.scene)){cs=document.createElement('canvas');cs.width=180;cs.height=320;cs.style.cssText='position:absolute;inset:0;width:360px;height:640px;image-rendering:pixelated';cs.g=cs.getContext('2d');x.prepend(cs)}const app=document.querySelector('#app'),el=i=>document.getElementById(i),E=q=>q<=0?0:q>=1?1:q*q*(3-2*q),mix=(a,b,q)=>a+(b-a)*q,st=new WeakMap(),pos=(e,fx,fy)=>{const r=e.getBoundingClientRect(),o=app.getBoundingClientRect();return[r.left-o.left+r.width*fx,r.top-o.top+r.height*fy]};
 let k=0,done=0,out=false,H=[0,0];
 const btn=()=>num?el('go'):[...document.querySelectorAll('#qz-name button')][OPT[P.q[k].i].indexOf(P.q[k].p)];
 window.STEP=t=>{VT=5000+t*1000;let h='',vis=false;
  while(k<last&&t>=TL.qs[k+1]){k++;if(num)next();else el('qz-go').click();document.activeElement?.blur()}
  const f=TL.tap[k],s=TL.qs[k]+(P.q[k].scene&&k<last?P.sceneLen:0),SC=P.q[k].scene&&(k===last||t<s)&&t<TL.out;if(cs){cs.style.display=SC?'':'none';if(SC)SCENE(cs.g,P.q[k].scene,Math.max(0,t-TL.qs[k]))}
  if(num&&done===k&&k<last){const q=E((t-s-.25)/(f-.5-s-.25));if(t>s+.02||k===0){c=mix(.5,P.q[k].z,q);w=Math.round(mix(14,P.q[k].w,q));aim()}
   const g=E((t-(f-.45))/.33),T=pos(el('trk'),c,.6),B=pos(btn(),.72,.55);H=[mix(T[0],B[0],g),mix(T[1],B[1],g)];vis=t>s+.2}
  if(!num&&done===k&&k<last){const q=E((t-(f-.65))/.5),B=pos(btn(),.72,.55);H=[mix(300,B[0],q),mix(690,B[1],q)];vis=t>f-.65}
  if(done===k&&k<last){btn().style.filter=t>f-.1?'brightness(.75)':'';if(t>=f){btn().style.filter='';if(num)fire();else btn().click();done++;document.activeElement?.blur()}}
  if(k<last&&t>=f&&t<f+.4)vis=true;
  hand.style.display=vis&&t<TL.out?'':'none';hand.style.left=H[0]+'px';hand.style.top=H[1]+'px';hand.style.transform=TL.tap.some(f=>t>f-.1&&t<f+.08)?'scale(.82)':'';
  if(t<TL.out)h='<div class="sh" style="top:30px;font-size:'+(P.size||42)+'px;line-height:42px">'+(k===last?'<em>'+(P.titleEnd||'Last one: comment it!')+'</em>':SC?P.q[k].title:P.q[k].after&&t>f+.45?P.q[k].after:P.title)+'</div>';
  else{const V=num?null:['fl','map'].map(el).find(e=>!e.hidden&&e.offsetHeight),y0=num?210:pos(V,0,0)[1],y1=num?300:pos(V,0,1)[1],Z=P.end;
   h=(num?'<div style="top:0;bottom:0;background:#0a151c"></div><div class="sh" style="top:190px;font-size:36px;line-height:38px;padding:0 14px">'+Q(P.q[last].c).t.replace(/(\S+-\S+)/g,'<span style="white-space:nowrap">$1</span>')+'</div>':'<div style="top:0;height:'+y0+'px;background:#0a151c"></div><div style="top:'+y1+'px;bottom:0;background:#0a151c"></div>')+'<div class="logo" style="top:44px">LUMBLY</div><div class="sh" style="top:106px;font-size:29px;line-height:30px">'+Z.tag+'</div><div class="sh" style="top:'+(y1+14)+'px;font-size:36px;line-height:36px;color:#ffd65c">'+Z.ask+'</div><div class="lk" style="top:'+(y1+66)+'px"><span>lumbly-game.github.io</span></div><div class="sh" style="top:'+(y1+112)+'px;font-size:24px;line-height:26px;color:#cfe8dc">Free, no account</div>'}
  if(bx.i0!==h){bx.innerHTML=h;bx.i0=h}
  if(num&&raf===0)raf=requestAnimationFrame(frame);const R=RQ;RQ=[];R.forEach(f=>f(VT));
  for(const an of document.getAnimations()){if(!st.has(an)){st.set(an,VT);an.pause()}const q=VT-st.get(an),e=an.effect.getComputedTiming().endTime;if(q>=e)an.finish();else an.currentTime=q}};
 return{ok:TL.ok,L}},{P,TL,num});
TL.ok=info.ok;fs.writeFileSync(W+'/time.json',JSON.stringify(TL));info.L.forEach(l=>console.log('  VRAAG',l));console.log('  DUUR',TL.end.toFixed(1));
for(let i=-45;i<0;i++)await p.evaluate(t=>STEP(t),i/FPS);
const N=Math.round(TL.end*FPS);
const ff=only==='proef'?null:spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-c:v','libx264','-preset','veryfast','-crf','19','-pix_fmt','yuv420p',W+'/v.mp4'],{stdio:['pipe','inherit','inherit']});
for(let i=0;i<N;i++){await p.evaluate(t=>STEP(t),i/FPS);if(!ff)continue;const f=await p.screenshot({type:'jpeg',quality:93});if(!ff.stdin.write(f))await new Promise(r=>ff.stdin.once('drain',r))}
if(ff){ff.stdin.end();await new Promise(r=>ff.on('close',r))}await b.close();if(bad)process.exit(1)})().catch(e=>{console.log('  FOUT',e.message);process.exit(1)})
