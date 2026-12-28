// picture: node beeld.js <spec.json> <work dir> [frame times]
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),{spawn}=require('child_process');
const P=JSON.parse(fs.readFileSync(process.argv[2])),W=path.resolve(process.argv[3]),only=process.argv[4],D=JSON.parse(fs.readFileSync(W+'/d.json')),FPS=30,G=(process.env.SITE||'/home/user/lumbly-game.github.io')+'/';
const num=true;
const CAP=[['This is Lumbly.','Every answer is <em>a number</em>'],['Not sure? Just','<em>drag a range</em>'],['Narrower range,','<em>more oil</em>'],['Miss it, and','<em class="r">you lose the oil</em>'],['The daily game:','<em>7 questions</em>'],['Finished the daily?','<em>Pick a category</em>'],['Other game mode:','<em>learn the world map</em>'],['And all','<em>197 flags</em>']];
const TL={seg:[],qs:[],tap:[],ok:[true,false],cp:[]};let t=.03;const say=(n,g)=>{TL.seg.push({n,t});TL.cp.push(t);t+=D[n]+g};
say('hook',.25);TL.drag=t;say('s0',.2);TL.nar=t;say('s1',.35);TL.tap.push(t);t+=1.45;TL.next=t;TL.drag2=t+.15;t+=.15;TL.seg.push({n:'s2',t});TL.cp.push(t);t=Math.max(t+1.3,t+D.s2-.35);TL.tap.push(t);t+=1.5;say('s3',.3);TL.cat=t;say('s4',.5);TL.at=t-.1;TL.map=t+.75;say('s5',.35);TL.flag=t;say('s6',.35);TL.out=t;TL.seg.push({n:'end',t:t+.1});TL.end=Math.max(t+D.end+.9,t+2.6);
const rep=(s,a,b)=>{if(s.split(a).length!==2)throw Error('niet uniek: '+a);return s.replace(a,()=>b)};
let at=fs.readFileSync(G+'atlas.js','utf8');
at=rep(at,'(fl?likeFlags:options)(k,q.i)','OPT[q.i]');
at=rep(at,"$('qz-ok').onclick=confirm;","window.ATL={I,DK,TWIN};window.GO=(id,ids)=>{A={deck:DK[id],mode:'find',q:ids.map(i=>({i,how:'name'})),st:{},right:0,all:ids.length,done:0,miss:[]};next()};$('qz-ok').onclick=confirm;");
fs.writeFileSync(W+'/atlas-v.js',at);
let src=fs.readFileSync(G+'index.html','utf8').replace(/<script>\{/,'<script>').replace(/\}<\/script><\/body>/,'</script></body>').replace('<head>',`<head><base href="file://${G}">`);
src=rep(src,"script('atlas.js')",`script('file://${W}/atlas-v.js')`);
src=src.replace('</head>',`<script>window.VT=1000;window.RQ=[];performance.now=()=>VT;window.requestAnimationFrame=f=>RQ.push(f);window.cancelAnimationFrame=()=>{};</script><style>
header,#modes,#hint,#qc{display:none!important}#app{padding-top:22px!important;box-sizing:border-box}
#app{padding-top:0!important}body.hm #app{padding-top:120px!important}body.hm #poster{display:none!important}body.hm #stage{position:absolute!important;top:-900px;left:0;right:0;height:300px!important}body.at #app{padding-top:84px!important}#zoom,#map button{display:none!important}#play #rd{margin-top:2px}#q{padding:98px 14px 0!important}#q h2{font-size:31px!important;line-height:32px!important}#q .long{font-size:26px!important;line-height:27px!important}#panel{padding-top:14px!important}
#X{position:absolute;inset:0;z-index:99;pointer-events:none;text-align:center;font-family:"Jersey 15";color:#fff3d6}
.sh{text-shadow:2px 0 0 #05090d,-2px 0 0 #05090d,0 2px 0 #05090d,0 -2px 0 #05090d,2px 2px 0 #05090d,-2px 2px 0 #05090d,2px -2px 0 #05090d,-2px -2px 0 #05090d,3px 4px 0 #05090d}
#X>div>*{position:absolute;left:0;right:0}#X em{font-style:normal;color:#ffd65c}#X em.r{color:#ff8a7a}
.lk span{display:inline-block;background:#ffd65c;color:#2a1720;font-size:27px;line-height:28px;padding:4px 14px 6px;box-shadow:0 -3px 0 #05090d,0 3px 0 #05090d,-3px 0 0 #05090d,3px 0 0 #05090d}
.logo{font:400 45px/50px "Press Start 2P";color:#ffd65c;text-shadow:4px 4px 0 #8a4a22,8px 8px 0 #05090d}
.hand{position:absolute!important;right:auto!important;width:44px;height:52px;margin:-2px 0 0 -14px;image-rendering:pixelated}</style></head>`);
fs.writeFileSync(W+'/g.html',src);
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:360,height:640},deviceScaleFactor:3});let bad=0;p.on('pageerror',e=>{bad++;console.log('  FOUT',e.message)});
await p.goto('file://'+W+'/g.html');await p.waitForTimeout(400);
const info=await p.evaluate(async({TL,CAP})=>{for(const f of['8px "Press Start 2P"','20px "Jersey 15"','20px VT323'])await document.fonts.load(f,'A1');db.snd=false;db.hist.length=0;
 const A1=[4,9],A2=[0,61],d1=Q(A1),d2=Q(A2),z1=(330-d1.lo)/(d1.hi-d1.lo),z2=(12-d2.lo)/(d2.hi-d2.lo);
 // load the atlas first, then go back to the numbers
 document.getElementById('bAtlas').click();for(let k=0;k<200&&!window.GO;k++)await new Promise(r=>setTimeout(r,50));await new Promise(r=>setTimeout(r,200));document.getElementById('home').click();await new Promise(r=>setTimeout(r,400));
 window.OPT={'c.MNG':['c.KAZ','c.MNG','c.CHN','c.KGZ'],'f.CAN':['f.PER','f.AUT','f.CAN','f.DNK']};window.setTimeout=()=>0;Element.prototype.scrollIntoView=Element.prototype.scrollTo=Element.prototype.scrollBy=window.scrollTo=window.scrollBy=()=>{};
 begin(null,[A1,A2,...Array(5).fill([0,0])],4);seen='q0';key=lab='';draw();
 const x=document.createElement('div');x.id='X';x.innerHTML='<div></div><canvas class="hand" width="11" height="13"></canvas>';document.querySelector('#app').append(x);const bx=x.firstChild;
 const hand=x.querySelector('.hand'),hg=hand.getContext('2d');['...KK......','..KWWK.....','..KWWK.....','..KWWKKK...','..KWWKWWKK.','..KWWKWWKWK','KKKWWWWWWWK','KWKWWWWWWWK','KWWWWWWWWWK','.KWWWWWWWWK','.KWWWWWWWK.','..KWWWWWWK.','..KKKKKKKK.'].forEach((l,j)=>[...l].forEach((ch,i)=>{if(ch!=='.'){hg.fillStyle=ch==='K'?'#05090d':'#fff3d6';hg.fillRect(i,j,1,1)}}));
 const app=document.querySelector('#app'),el=i=>document.getElementById(i),E=q=>q<=0?0:q>=1?1:q*q*(3-2*q),mix=(a,b,q)=>a+(b-a)*q,st=new WeakMap(),pos=(e,fx,fy)=>{const r=e.getBoundingClientRect(),o=app.getBoundingClientRect();return[r.left-o.left+r.width*fx,r.top-o.top+r.height*fy]};
 let ct=false,op=false,fired=0,nxt=false,mp=false,fg=false,H=[0,0];const[f1,f2]=TL.tap;
 window.STEP=t=>{VT=5000+t*1000;let h='',vis=false;
  const go=(f)=>{const g=E((t-(f-.45))/.33),T=pos(el('trk'),c,.6),B=pos(el('go'),.72,.55);H=[mix(T[0],B[0],g),mix(T[1],B[1],g)];vis=true;el('go').style.filter=t>f-.1?'brightness(.75)':''};
  if(!fired){const q=E((t-TL.drag-.3)/1.5),n=E((t-TL.nar-.2)/1.5);c=mix(.5,z1,q);w=Math.round(mix(18,5,n));aim();if(t>TL.drag)go(f1)}
  else if(nxt&&fired===1){const q=E((t-TL.drag2)/(f2-.5-TL.drag2));c=mix(.5,z2,q);w=Math.round(mix(14,8,q));aim();go(f2)}
  if(!fired&&t>=f1||fired===1&&nxt&&t>=f2){el('go').style.filter='';fire();fired++;document.activeElement?.blur()}
  if([f1,f2].some(f=>t>=f&&t<f+.4))vis=true;
  if(!nxt&&t>=TL.next){nxt=true;next();document.activeElement?.blur()}
  if(!ct&&t>=TL.cat){ct=true;S=null;show();document.body.classList.add('hm')}
  if(ct&&!mp){const T=TL.cat+.95,g=E((t-TL.at+.3)/.5),B=pos(el('bCat'),.72,.55),Z=pos(el('bAtlas'),.72,.55);H=[mix(B[0],Z[0],g),mix(B[1],Z[1],g)];vis=t>TL.cat+.35&&t<T+.4||t>TL.at-.3;if(!op&&t>=T){op=1;el('bCat').click()}if(op===1&&t>=TL.at-.35){op=2;el('bCat').click()}}
  if(!mp&&t>=TL.map){mp=true;document.body.classList.remove('hm');el('bAtlas').click();document.body.classList.add('at');GO('c-w',['c.MNG'])}
  if(mp&&!fg&&el('a-quiz').hidden)GO('c-w',['c.MNG']);
  if(!fg&&t>=TL.flag){fg=true;GO('f-w',['f.CAN'])}
  hand.style.display=vis&&t<TL.map?'':'none';hand.style.left=H[0]+'px';hand.style.top=H[1]+'px';hand.style.transform=[...TL.tap,TL.cat+.95,TL.map-.05].some(f=>t>f-.1&&t<f+.08)?'scale(.82)':'';
  const k=TL.cp.filter(a=>t>=a-.05).length-1;
  if(t<TL.out)h='<div class="sh" style="top:20px;font-size:36px;line-height:34px">'+CAP[Math.max(0,k)].join('<br>')+'</div>';
  else h='<div style="top:0;bottom:0;background:#0a151c"></div><div class="logo" style="top:150px">LUMBLY</div><div class="sh" style="top:216px;font-size:32px;line-height:34px">Numbers, maps and flags</div><div class="lk" style="top:278px"><span>lumbly-game.github.io</span></div><div class="sh" style="top:328px;font-size:26px;line-height:28px;color:#cfe8dc">Free, no account</div><div class="sh" style="top:384px;font-size:34px;line-height:36px;color:#ffd65c">Link in bio</div>';
  if(bx.i0!==h){bx.innerHTML=h;bx.i0=h}
  if(!mp&&raf===0)raf=requestAnimationFrame(frame);const R=RQ;RQ=[];R.forEach(f=>f(VT));
  for(const an of document.getAnimations()){if(!st.has(an)){st.set(an,VT);an.pause()}const q=VT-st.get(an),e=an.effect.getComputedTiming().endTime;if(q>=e)an.finish();else an.currentTime=q}};
 return{ok:TL.ok,L:[d1.t+' '+d1.a,d2.t+' '+d2.a]}},{TL,CAP});
TL.ok=info.ok;fs.writeFileSync(W+'/time.json',JSON.stringify(TL));console.log(JSON.stringify({...TL,seg:0}));info.L.forEach(l=>console.log('  VRAAG',l));console.log('  DUUR',TL.end.toFixed(1));
for(let i=-45;i<0;i++)await p.evaluate(t=>STEP(t),i/FPS);
const N=Math.round(TL.end*FPS);
const ff=only==='proef'?null:spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-c:v','libx264','-preset','veryfast','-crf','19','-pix_fmt','yuv420p',W+'/v.mp4'],{stdio:['pipe','inherit','inherit']});
for(let i=0;i<N;i++){await p.evaluate(t=>STEP(t),i/FPS);if(!ff){if(process.argv[5]?.split(',').some(x=>Math.round(x*FPS)===i)){await p.waitForTimeout(40);await p.screenshot({path:W+`/c${String(i).padStart(4,'0')}.png`,scale:'css'})}continue}const f=await p.screenshot({type:'jpeg',quality:93});if(!ff.stdin.write(f))await new Promise(r=>ff.stdin.once('drain',r))}
if(ff){ff.stdin.end();await new Promise(r=>ff.on('close',r))}await b.close();if(bad)process.exit(1)})().catch(e=>{console.log('  FOUT',e.message);process.exit(1)})
