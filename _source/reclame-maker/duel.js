// picture for "challenge a friend": node duel.js <spec.json> <work dir> [proef t,t,..]
// The whole round is really played in the game, the points are what the game gives.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),{spawn}=require('child_process');
const [,,sp,wd,only,at]=process.argv,P=JSON.parse(fs.readFileSync(sp)),W=path.resolve(wd),D=JSON.parse(fs.readFileSync(W+'/d.json')),FPS=30,G=(process.env.SITE||'/home/user/lumbly-game.github.io')+'/';
const r2=x=>+x.toFixed(3),TL={};
// calm on purpose: the user found a first version with six flashing questions too fast. Five are played off screen, the last two are shown
TL.easy=Math.max(.8,D.hook-.45);TL.open=D.hook+.75;TL.take=TL.open+Math.max(1.8,D.s0+.5);TL.q1=TL.take+.1;TL.f1=TL.q1+Math.max(3,D.s1+1.1);TL.q2=TL.f1+Math.max(1.8,.45+D.s2+.35);TL.f2=TL.q2+Math.max(3.2,D.s3+1.1);TL.res=TL.f2+Math.max(2,.45+D.s4+.5);TL.out=TL.res+Math.max(2.4,1+D.s5+.6);TL.back=TL.out+.4;TL.end=TL.out+Math.max(3,.9+D.end+1);
for(const k in TL)TL[k]=r2(TL[k]);
Object.assign(TL,{seg:[{n:'hook',t:.03},{n:'s0',t:TL.open+.15},{n:'s1',t:TL.q1+.15},{n:'s2',t:TL.f1+.45},{n:'s3',t:TL.q2+.1},{n:'s4',t:TL.f2+.45},{n:'s5',t:TL.res+1},{n:'end',t:TL.out+.9}],qs:[TL.q1,TL.q2],tap:[TL.f1,TL.f2],ok:[true,false],pop:[TL.easy,TL.back],click:[TL.open,TL.take]});
let src=fs.readFileSync(G+'index.html','utf8').replace(/<script>\{/,'<script>').replace(/\}<\/script><\/body>/,'</script></body>').replace('<head>',`<head><base href="file://${G}">`);
src=src.replace('</head>',`<script>window.VT=1000;window.RQ=[];performance.now=()=>VT;window.requestAnimationFrame=f=>RQ.push(f);window.cancelAnimationFrame=()=>{};</script><style>
header,#modes,#hint,#qc,#dNo{display:none!important}#app{padding-top:0!important}html{scrollbar-width:none}
#stage:has(#poster:not([hidden])){min-height:250px!important;flex:none!important;height:250px!important}#start>*:not(#duel){display:none!important}.done #stage{height:262px!important}
#q{padding:112px 14px 0!important}#q h2{font-size:31px!important;line-height:32px!important}#q .long{font-size:26px!important;line-height:27px!important}#play #rd{margin-top:2px}#panel{padding-top:14px!important}
#duel h2{font-size:29px!important}#duel p{font-size:23px;line-height:24px}#duel strong{font-size:29px!important}
#X{position:fixed;inset:0;z-index:99;pointer-events:none;text-align:center;font-family:"Jersey 15";color:#fff3d6}
.sh{text-shadow:2px 0 0 #05090d,-2px 0 0 #05090d,0 2px 0 #05090d,0 -2px 0 #05090d,2px 2px 0 #05090d,-2px 2px 0 #05090d,2px -2px 0 #05090d,-2px -2px 0 #05090d,3px 4px 0 #05090d}
#X em{font-style:normal;color:#ffd65c}.ti{position:absolute;left:0;right:0;top:36px;font-size:38px;line-height:38px}
.chat{position:absolute;inset:0;background:#0c2a35 repeating-conic-gradient(#0f3340 0 25%,#0c2a35 0 50%) 0 0/8px 8px}
.chd{position:absolute;left:0;right:0;top:116px;height:48px;background:#05141b;display:flex;align-items:center;gap:12px;padding:0 16px;font-size:27px;color:#fff3d6;box-shadow:0 4px 0 #05090d}.chd i{margin-left:auto;font-style:normal;font:20px VT323;color:#79c7a0}
.b{position:absolute;padding:10px 14px 12px;color:#2a1720;text-align:left;font-size:32px;line-height:30px;transform-origin:0 100%}
.b.l{left:18px;background:#f2dfb8;box-shadow:0 -4px 0 #05090d,0 4px 0 #05090d,-4px 0 0 #05090d,4px 0 0 #05090d,inset 0 4px 0 #fff3d6}.b.r{right:58px;background:#ffd65c;transform-origin:100% 100%;box-shadow:0 -4px 0 #05090d,0 4px 0 #05090d,-4px 0 0 #05090d,4px 0 0 #05090d,inset 0 4px 0 #fff0ad}
.b img{display:block;width:236px;height:200px;object-fit:cover;object-position:50% 100%;margin:0 0 10px;box-shadow:0 0 0 3px #05090d}.b u{display:block;font-size:21px;line-height:20px;color:#1f6f8a;margin-top:6px}
.lk{position:absolute;left:0;right:0}.lk span{display:inline-block;background:#ffd65c;color:#2a1720;font-size:27px;line-height:28px;padding:4px 14px 6px;box-shadow:0 -3px 0 #05090d,0 3px 0 #05090d,-3px 0 0 #05090d,3px 0 0 #05090d}
.logo{position:absolute;left:0;right:0;font:400 45px/50px "Press Start 2P";color:#ffd65c;text-shadow:4px 4px 0 #8a4a22,8px 8px 0 #05090d}
.hand{position:absolute;width:44px;height:52px;margin:-2px 0 0 -14px;image-rendering:pixelated}</style></head>`);
fs.writeFileSync(W+'/g.html',src);
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:360,height:640},deviceScaleFactor:3});let bad=0;p.on('pageerror',e=>{bad++;console.log('  FOUT',e.message)});
await p.goto('file://'+W+'/g.html');await p.waitForTimeout(400);
const info=await p.evaluate(async({P,TL})=>{for(const f of['8px "Press Start 2P"','20px "Jersey 15"','20px VT323'])await document.fonts.load(f,'A1');window.setTimeout=()=>0;db.snd=false;db.hist.length=0;const run=()=>{const R=RQ;RQ=[];R.forEach(f=>f(VT))},T=P.round[0][0],L=[];
 const z=(k,g)=>{const d=Q(P.round[k]);return(g-d.lo)/(d.hi-d.lo)};
 // the friend's round, played for real, and the picture the share button makes of it
 begin(null,P.round,T);P.friend.forEach(([g,x],k)=>{c=z(k,g);w=x;moved=true;fire();VT+=2000;run();next();VT+=2000;run()});draw();
 const fr=S.res,code=pack(fr,null,P.round),file=picture(),img=await new Promise(k=>{const r=new FileReader;r.onload=()=>k(r.result);r.readAsDataURL(file)});L.push('vriend '+fr.filter(r=>r.h).length+' goed, '+score(fr)+' punten, code '+code);
 db.hist.length=0;db.duel={};db.vs={code};S=null;lit=false;seen='';show();
 const x=document.createElement('div');x.id='X';x.innerHTML='<div></div><canvas class="hand" width="11" height="13"></canvas>';document.body.append(x);const bx=x.firstChild,hand=x.querySelector('.hand');
 const px=(cv,R,C)=>{const g=cv.getContext('2d');R.forEach((l,j)=>[...l].forEach((ch,i)=>{if(ch!=='.'){g.fillStyle=C[ch];g.fillRect(i,j,1,1)}}));return cv};
 px(hand,['...KK......','..KWWK.....','..KWWK.....','..KWWKKK...','..KWWKWWKK.','..KWWKWWKWK','KKKWWWWWWWK','KWKWWWWWWWK','KWWWWWWWWWK','.KWWWWWWWWK','.KWWWWWWWK.','..KWWWWWWK.','..KKKKKKKK.'],{K:'#05090d',W:'#fff3d6'});
 const fc=document.createElement('canvas');fc.width=fc.height=12;const face=px(fc,['oooooooooooo','ooorrrrrrooo','oorrrrrrrroo','oorrssssrroo','oorssssssroo','oorsksskssoo','oossssssssoo','oossskksssoo','ooosssssooo.','ootttsstttoo','ottttttttttо'.slice(0,11)+'o','tttttttttttt'].map(l=>l.replace('.','o')),{o:'#2f7f8a',r:'#8a4a22',s:'#f0c098',k:'#2a1720',t:'#e84a3c',...P.face}).toDataURL();
 const E=q=>q<=0?0:q>=1?1:q*q*(3-2*q),mix=(a,b,q)=>a+(b-a)*q,st=new WeakMap(),el=i=>document.getElementById(i),pos=(e,fx,fy)=>{const r=e.getBoundingClientRect();return[r.left+r.width*fx,r.top+r.height*fy]};
 const bub=(t,t0)=>{const q=(t-t0)/.18;return q<0?'display:none':q<1?'transform:scale('+mix(.5,1,1-(1-q)**3)+')':''};
 const bar='<div class="chd"><img src="'+face+'" style="width:36px;height:36px;image-rendering:pixelated">'+P.chat+'<i>online</i></div>';
 let k=0,fired=false,phase=0,H=[0,0],off=0;
 const aimTo=(q)=>{c=mix(.5,z(k,P.me[k][0]),q);w=Math.round(mix(14,P.me[k][1],q));moved=true;aim()};
 window.STEP=t=>{VT=5e5+off+t*1000+(t>TL.res+.02?250:0);let h='',vis=false,down=false;
  if(phase===0&&t>=TL.take){phase=1;el('dGo').click();for(;k<5;k++){aimTo(1);fire();VT+=2e3;off+=2e3;run();next();VT+=2e3;off+=2e3;run()}document.activeElement?.blur()}
  const u=k===6?1:0,q0=TL.qs[u],ft=TL.tap[u];
  if(phase===1){if(!fired){aimTo(E((t-q0-.6)/(ft-q0-1.35)));el('go').style.filter=t>ft-.12?'brightness(.75)':'';if(t>=ft){el('go').style.filter='';fire();fired=true;document.activeElement?.blur()}}
   if(k===5&&t>=TL.q2){next();k=6;fired=false;document.activeElement?.blur()}else if(k===6&&t>=TL.res){phase=2;next();document.activeElement?.blur()}}
  if(t<TL.open){h='<div class="chat"></div><div class="ti sh">'+P.title+'</div>'+bar+'<div class="b l" style="top:182px"><img src="'+img+'">5 of 7. Beat me!<u>lumbly-game.github.io</u></div><div class="b r" style="top:474px;font-size:42px;line-height:38px;'+bub(t,TL.easy)+'">Easy.</div>';
   const q=E((t-TL.easy-.1)/(TL.open-TL.easy-.3));H=[mix(330,150,q),mix(690,470,q)];vis=t>TL.easy+.1;down=t>TL.open-.09}
  else if(t<TL.take){const B=pos(el('dGo'),.72,.6),q=E((t-TL.open-.6)/(TL.take-TL.open-.85));H=[mix(150,B[0],q),mix(470,B[1],q)];vis=true;down=t>TL.take-.09||t<TL.open+.08;el('dGo').style.filter=t>TL.take-.1?'brightness(.75)':''}
  else if(t<TL.res){const u=k===6?1:0,q0=TL.qs[u],ft=TL.tap[u],big=x=>'<div style="font-size:50px;line-height:60px">'+x+'</div>';h='<div class="ti sh">'+(t<ft+.45?u?P.last:P.first:big(u?P.wrong:P.right))+'</div>';if(!fired||t<ft+.35){const g=E((t-(ft-.62))/.45),A=pos(el('trk'),c,.6),B=pos(el('go'),.72,.55);if(!fired)H=[mix(A[0],B[0],g),mix(A[1],B[1],g)];vis=t>q0+.35;down=t>ft-.12&&t<ft+.1}}
  else if(t<TL.out)h=t>TL.res+1?'<div class="ti" style="font-size:52px;line-height:46px"><span style="display:inline-block;background:#a5313a;padding:4px 20px 10px;box-shadow:0 -4px 0 #05090d,0 4px 0 #05090d,-4px 0 0 #05090d,4px 0 0 #05090d">'+P.lost+'</span></div>':'';
  else h='<div class="chat"></div><div class="logo" style="top:44px">LUMBLY</div><div class="sh" style="position:absolute;left:0;right:0;top:106px;font-size:31px;line-height:30px">'+P.end.tag+'</div><div class="b r" style="top:176px;font-size:42px;line-height:38px">Easy.</div><div class="b l" style="top:258px;font-size:42px;line-height:38px;'+bub(t,TL.back)+'">'+P.back+'</div><div class="sh" style="position:absolute;left:0;right:0;top:356px;font-size:42px;line-height:40px;color:#ffd65c">'+P.end.ask+'</div><div class="lk" style="top:456px"><span>lumbly-game.github.io</span></div><div class="sh" style="position:absolute;left:0;right:0;top:502px;font-size:24px;line-height:26px;color:#cfe8dc">Free, no account</div>';
  hand.style.display=vis?'':'none';hand.style.left=H[0]+'px';hand.style.top=H[1]+'px';hand.style.transform=down?'scale(.82)':'';
  if(bx.i0!==h){bx.innerHTML=h;bx.i0=h}
  if(raf===0)raf=requestAnimationFrame(frame);run();
  for(const an of document.getAnimations()){if(!st.has(an)){st.set(an,VT);an.pause()}const q=VT-st.get(an),e=an.effect.getComputedTiming().endTime;if(q>=e)an.finish();else an.currentTime=q}
  return S?.end?{goed:S.res.filter(r=>r.h).length,punten:score(S.res),vriend:S.vs?.p,k:S.res.map(r=>r.k?'k':r.h?'h':'m').join(''),alsGoed:score([...S.res.slice(0,6),{...S.res[6],h:true,b:bonus(S.res[6].w)}])}:0};
 P.round.forEach(q=>{const d=Q(q);L.push(d.t+' = '+d.a+' ('+d.lo+'-'+d.hi+')')});return L},{P,TL});
info.forEach(l=>console.log('  VRAAG',l));fs.writeFileSync(W+'/time.json',JSON.stringify(TL));console.log('  DUUR',TL.end.toFixed(1),JSON.stringify(TL).slice(0,170));
for(let i=-45;i<0;i++)await p.evaluate(t=>STEP(t),i/FPS);
const N=Math.round(TL.end*FPS),want=only==='proef'&&at?new Set(at.split(',').map(x=>Math.round(+x*FPS))):null;let end=0,n=0;
const ff=only==='proef'?null:spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-c:v','libx264','-preset','veryfast','-crf','19','-pix_fmt','yuv420p',W+'/v.mp4'],{stdio:['pipe','inherit','inherit']});
for(let i=0;i<N;i++){end=await p.evaluate(t=>STEP(t),i/FPS)||end;if(want?.has(i))await p.screenshot({path:`${W}/p${String(n++).padStart(2,'0')}.png`});if(!ff)continue;const f=await p.screenshot({type:'jpeg',quality:93});if(!ff.stdin.write(f))await new Promise(r=>ff.stdin.once('drain',r))}
console.log('  UITSLAG',JSON.stringify(end));if(!(end.punten<end.vriend&&end.alsGoed>end.vriend)){console.log('  FOUT verhaal klopt niet met de punten');bad++}
if(ff){ff.stdin.end();await new Promise(r=>ff.on('close',r))}await b.close();if(bad)process.exit(1)})().catch(e=>{console.log('  FOUT',e.message);process.exit(1)})
