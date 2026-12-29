// The Atlas: learn places on a map. A place lights up once you can find it yourself.
// x: what the main script shares (see the end of index.html)
function Atlas(x){
// Flags are decks of their own, one next to each list of countries
for(const d of ATLAS.decks.filter(d=>d.g==='Countries'))ATLAS.decks.push({id:'f'+d.id.slice(1),g:'Flags',n:d.n,k:'flag',i:d.i.map(i=>'f'+i.slice(1))});
FLAGS.i.forEach((c,n)=>{const e=ATLAS.items['c.'+c];ATLAS.items['f.'+c]={n:e.n,a:e.a,h:FLAGS.h[n],f:n}});
const{$,ico,save:keep,snd,tick,still,enter,day}=x,D=ATLAS,I=D.items,DK=Object.fromEntries(D.decks.map(d=>[d.id,d])),KEY='strijklicht-atlas';
const GAPS=[0,1,3,7,21,60],ROUND=10,NEW=6,GROUPS=[...new Set(D.decks.map(d=>d.g))];
// p: place -> [level 0-5, day it returns, last change in minutes]. best: deck -> {find, type} in percent. run: unfinished tests
let P={p:{},best:{},run:{},tab:0};
const clean=v=>{const p={};for(const k in v?.p||{}){const a=v.p[k];if(I[k]&&Array.isArray(a)&&a.length===3&&a.every(Number.isFinite))p[k]=[Math.max(0,Math.min(5,a[0]|0)),a[1],a[2]]}return{p,best:v?.best&&typeof v.best==='object'?{...v.best}:{},run:v?.run&&typeof v.run==='object'?v.run:{},tab:v?.tab|0,hard:!!v?.hard}};
try{P=clean(JSON.parse(localStorage.getItem(KEY)||'{}'))}catch{}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(P))}catch{}};
// Merge with another device: the latest change to a place wins, and the best score of either
const merge=v=>{const o=clean(v);for(const k in o.p)if(!P.p[k]||o.p[k][2]>P.p[k][2])P.p[k]=o.p[k];for(const d in o.best)if(DK[d])for(const m of['find','type']){const b=o.best[d][m];if(Number.isFinite(b))(P.best[d]??={})[m]=Math.max(P.best[d][m]||0,Math.min(100,b))}save()};
const lv=i=>P.p[i]?.[0]||0,isDue=i=>lv(i)>0&&P.p[i][1]<=day();
const put=(i,l,gap=GAPS[l])=>{P.p[i]=[l,day()+gap,Math.floor(Date.now()/6e4)];save()};
const home={};for(const d of D.decks)for(const i of d.i)home[i]??=d;
const dueAll=()=>Object.keys(P.p).filter(i=>home[i]&&isDue(i)).sort((a,b)=>P.p[a][1]-P.p[b][1]);
const isF=i=>i[0]==='f'&&i[1]==='.',PL=Object.keys(home).filter(i=>!isF(i)),FL=Object.keys(home).filter(isF),litAll=()=>Object.keys(home).filter(lv).length;
// Drawn the same at this size, so either name is right and they are never offered together
const TWIN={'f.TCD':'f.ROU','f.ROU':'f.TCD','f.IDN':'f.MCO','f.MCO':'f.IDN'};
const count=(n,w)=>`${n} ${w}${n===1?'':'s'}`,word=k=>k?.k==='flag'?'flag':'place';
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const txt=(t,tag='span',cls='')=>{const e=document.createElement(tag);e.textContent=t;if(cls)e.className=cls;return e};

// ---- Map: every shape is filled into a small grid of place numbers, so pixels stay crisp and a tap knows what it hit
const cv=$('mc'),g=cv.getContext('2d'),box=$('map');
let M=null,W=0,H=0,px=2,V={x:0,y:0,z:1},goal=null,ids=null,over=null,img=null,dirty=true,raf=0,T=0,small=[];
const RAD=Math.PI/180,LON=m=>m.l??(m.b[0]+m.b[2])/2;
const proj=(m,lon,lat)=>{const l=LON(m);if(lon<l-180)lon+=360;else if(lon>l+180)lon-=360;lat=Math.max(-84,Math.min(84,lat));
 return[lon*RAD,m.m===2?-lat*RAD/Math.cos((m.b[1]+m.b[3])/2*RAD):m.m?-1.25*Math.log(Math.tan(Math.PI/4+.4*lat*RAD)):-Math.log(Math.tan(Math.PI/4+lat*RAD/2))]};
const shape=(m,id)=>{const l=LON(m);return(D.shapes[id]||[]).map(r=>{const o=new Float32Array(r.length);let a=0,b=0,s=0;for(let i=0;i<r.length;i+=2)s+=(a+=r[i]);const mid=s/(r.length/2)/100,sh=mid<l-180?360:mid>l+180?-360:0;a=0;let x0=9,y0=9,x1=-9,y1=-9;
 for(let i=0;i<r.length;i+=2){a+=r[i];b+=r[i+1];const lon=a/100+sh,lat=Math.max(-84,Math.min(84,b/100)),q=proj({...m,l:lon},lon,lat);o[i]=q[0];o[i+1]=q[1];x0=Math.min(x0,q[0]);x1=Math.max(x1,q[0]);y0=Math.min(y0,q[1]);y1=Math.max(y1,q[1])}
 o.b=[x0,y0,x1,y1];return o})};
const cache={};
function load(d){const m=D.maps[d.m];if(M?.d===d)return;
 const land=[],it=d.i.map(i=>({id:i,...I[i]})),byShape={};
 const own=it.some(e=>e.s&&!d.k);// the places themselves are land
 if(!m.nobg)for(const s in D.shapes)if((s.startsWith('c.')||s[0]==='_')&&s!=='c.'+m.r){if(!own||!d.i.includes(s))land.push({s,n:0})}
 it.forEach((e,n)=>{if(!d.k&&(e.s||D.shapes[e.id]))land.push({s:e.s||e.id,n:n+1})});
 // Capitals: the country or state around the city is what you tap
 if(d.k==='cap'){for(let i=land.length-1;i>=0;i--)if(it.some(e=>e.s===land[i].s))land.splice(i,1);it.forEach((e,n)=>land.push({s:e.s,n:n+1}))}
 if(m.r&&d.k==='pt')for(const s in D.shapes)if(s.startsWith(d.m+'.'))land.push({s,n:0});
 if(m.r&&d.k==='pt')for(const l of land)l.p=1;
 land.push({s:'~lakes',n:-1});if(m.r==='NLD')land.push({s:'~nl',n:-1});for(const l of land)l.r=shape(m,l.s);
 for(const e of it){[e.x,e.y]=proj(m,...e.p);if(['area','line'].includes(d.k)&&e.s)e.r=shape(m,e.s);const R=e.r||(d.k==='pt'?null:land.find(l=>l.s===(e.s||e.id))?.r);e.b=d.k==='line'&&R?[Math.min(...R.map(r=>r.b[0])),Math.min(...R.map(r=>r.b[1])),Math.max(...R.map(r=>r.b[2])),Math.max(...R.map(r=>r.b[3]))]:R?.[0]?.b;
  if(d.k==='line'&&R){let q=R[0];for(const r of R)if(r.length>q.length)q=r;const h=q.length>>2;e.x=q[h*2];e.y=q[h*2+1]}}
 const a=proj({...m,l:m.b[0]},m.b[0],m.b[3]),b=proj({...m,l:m.b[2]},m.b[2],m.b[1]);
 M={d,m,land,it,b:[a[0],a[1],b[0],b[1]],far:m.m===1?40:m.r?9:16};V={x:(a[0]+b[0])/2,y:(a[1]+b[1])/2,z:1};goal=null;look.reset()}
const fit=()=>Math.min(W/(M.b[2]-M.b[0]),H/(M.b[3]-M.b[1])),sx=(X)=>(X-V.x)*fit()*V.z+W/2,sy=Y=>(Y-V.y)*fit()*V.z+H/2;
function clamp(v){if(!W||!H)return v;v.z=Math.max(1,Math.min(M.far,v.z));const k=fit()*v.z,c=(p,a,b,s)=>{const h=s/2/k,o=h*.4,m=(a+b)/2;return b-a<=2*h?Math.max(m-o,Math.min(m+o,p)):Math.max(a+h-o,Math.min(b-h+o,p))};v.x=c(v.x,M.b[0],M.b[2],W);v.y=c(v.y,M.b[1],M.b[3],H);return v}
function fill(buf,rings,n,test){const k=fit()*V.z,ox=W/2-V.x*k,oy=H/2-V.y*k,rows=fill.r??=[];let y0=H,y1=-1;
 for(const r of rings){const b=r.b;if(b[2]*k+ox<0||b[0]*k+ox>W||b[3]*k+oy<0||b[1]*k+oy>H)continue;const L=r.length;let ax=r[L-2]*k+ox,ay=r[L-1]*k+oy;
  for(let i=0;i<L;i+=2){const bx=r[i]*k+ox,by=r[i+1]*k+oy;if(ay!==by){const up=ay<by,x0=up?ax:bx,ya=up?ay:by,yb=up?by:ay,s=(up?bx-ax:ax-bx)/(yb-ya),f=Math.max(0,Math.ceil(ya-.5)),e=Math.min(H-1,Math.ceil(yb-.5)-1);
    for(let y=f;y<=e;y++){(rows[y]??=[]).push(x0+(y+.5-ya)*s);if(y<y0)y0=y;if(y>y1)y1=y}}ax=bx;ay=by}}
 let c=0;for(let y=y0;y<=y1;y++){const q=rows[y];if(!q?.length)continue;q.sort((a,b)=>a-b);for(let i=0;i+1<q.length;i+=2){const a=Math.max(0,Math.ceil(q[i]-.5)),b=Math.min(W,Math.ceil(q[i+1]-.5));for(let X=a;X<b;X++){const o=y*W+X;if(!test||test(o)){buf[o]=n;c++}}}q.length=0}
 return c}
function trace(buf,rings,n,thick){const k=fit()*V.z,ox=W/2-V.x*k,oy=H/2-V.y*k,dot=(X,Y)=>{if(X>=0&&Y>=0&&X<W&&Y<H)buf[Y*W+X]=n};
 for(const r of rings)for(let i=2;i<r.length;i+=2){const ax=r[i-2]*k+ox,ay=r[i-1]*k+oy,bx=r[i]*k+ox,by=r[i+1]*k+oy;if(Math.max(ax,bx)<0||Math.min(ax,bx)>W||Math.max(ay,by)<0||Math.min(ay,by)>H)continue;const s=Math.min(3000,Math.ceil(Math.max(Math.abs(bx-ax),Math.abs(by-ay),1)));for(let j=0;j<=s;j++){const X=Math.floor(ax+(bx-ax)*j/s),Y=Math.floor(ay+(by-ay)*j/s);dot(X,Y);if(thick){dot(X+1,Y);dot(X,Y+1);dot(X+1,Y+1)}}}}
const hex=h=>{const v=parseInt(h.slice(1),16);return 255<<24|(v&255)<<16|(v>>8&255)<<8|v>>16};
const C=Object.fromEntries(Object.entries({sea1:'#0d2f3f',sea2:'#0a2634',shore:'#1c5460',far:'#1d3a3c',farEdge:'#122a2e',land:'#4f8268',edge:'#1d4039',rim:'#79ab84',soft:'#3c6b57',sel:'#fff3d6',yes:'#ffd65c',yes2:'#e89a2e',no:'#f2574b',river:'#3f9fc4',veil:'#7a6a4c',dot:'#fff3d6',dark:'#05090d'}).map(([k,v])=>[k,hex(v)]));
const BG=5000; // land that is not part of the list
const GLOW=['#2f5a54','#74804a','#a48d45','#c9a043','#e6b647','#ffd65c'].map(hex);
// What stands out: sel (tapped), good (the answer), bad (the wrong pick), glow (show levels)
const look={sel:-1,good:-1,bad:-1,glow:false,names:[],reset(){look.sel=look.good=look.bad=-1;look.names=[]}};
function raster(){if(!ids||ids.length!==W*H){ids=new Uint16Array(W*H);over=new Uint16Array(W*H);img=new ImageData(W,H)}
 ids.fill(0);over.fill(0);small=[];const k=M.d.k;
 M.land.forEach((l,i)=>l.c=fill(ids,l.r,l.n<0?0:l.n?l.n+1:BG+i));
 if(k==='line')M.it.forEach((e,n)=>trace(over,e.r,n+1));
 if(k==='area'){const on=(n,w)=>fill(over,M.it[n].r||[],n+1,o=>w?!ids[o]:ids[o]);if(/^n-(mo|de)$/.test(M.d.id)||look.glow)M.it.forEach((e,n)=>e.r&&(look.glow&&/^n-(se|sw|co|is)$/.test(M.d.id)?lv(e.id):true)&&on(n,e.w));for(const n of[look.sel,look.bad,look.good])if(n>=0&&M.it[n].r)on(n,M.it[n].w)}
 if(k==='line')for(const n of[look.sel,look.bad,look.good])if(n>=0)trace(over,M.it[n].r,n+1,1);
 if(!k)M.it.forEach((e,n)=>{const l=M.land.find(q=>q.n===n+1);if(!l||l.c<12){const X=sx(e.x),Y=sy(e.y);if(X>-3&&Y>-3&&X<W+3&&Y<H+3)small.push([n,Math.round(X),Math.round(Y)])}});
 else M.it.forEach((e,n)=>{if(k==='pt'||k==='cap'||(k==='area'&&!e.r)){const X=sx(e.x),Y=sy(e.y);if(X>-3&&Y>-3&&X<W+3&&Y<H+3)small.push([n,Math.round(X),Math.round(Y)])}})}
const tint=(n,base)=>n===look.good?(T%4<2||still?C.yes:C.yes2):n===look.bad?C.no:n===look.sel?C.sel:look.glow?GLOW[lv(M.it[n].id)]:base;
function paint(){if(!M||!W)return;if(dirty){raster();dirty=false}const o=new Uint32Array(img.data.buffer),k=M.d.k,ownLand=!k||k==='cap';
 const lut=M.it.map((_,n)=>tint(n,ownLand?C.land:k==='line'?C.river:C.veil));
 for(let y=0,p=0;y<H;y++)for(let X=0;X<W;X++,p++){const v=ids[p],q=over[p];let c;
  const r=X+1<W?ids[p+1]:v,d=y+1<H?ids[p+W]:v,u=y?ids[p-W]:v,l=X?ids[p-1]:v;
  if(!v)c=u||l||r||d?C.shore:(X+y)%2&&(y>>1)%4===0?C.sea1:C.sea2;
  else if(v>=BG)c=k&&k!=='cap'?(r&&r!==v)||(d&&d!==v)?C.soft:!u?C.rim:C.land:(r&&r!==v)||(d&&d!==v)?C.farEdge:!u?C.shore:C.far;
  else c=(r&&r<BG&&r!==v)||(d&&d<BG&&d!==v)?C.edge:!u&&lut[v-2]===C.land?C.rim:lut[v-2];
  if(q){const n=q-1,hot=n===look.good||n===look.bad||n===look.sel;if(k==='line'||hot||(X+y)%2)c=hot||k==='line'||look.glow?lut[n]:C.veil}
  o[p]=c}
 // Places too small to see get a marker
 const dot=(X,Y,c)=>{if(X>=0&&Y>=0&&X<W&&Y<H)o[Y*W+X]=c},hot=n=>n===look.sel||n===look.good||n===look.bad;
 for(const s of[...small].sort((a,b)=>hot(a[0])-hot(b[0]))){const[n,X,Y]=s,h=hot(n),R=h?3:2,pt=k==='pt'||k==='cap',c=h?tint(n):look.glow?GLOW[lv(M.it[n].id)]:pt?C.dot:C.rim;
  if(k==='cap'&&!h&&!look.glow){dot(X,Y,C.dot);dot(X+1,Y,C.dot);dot(X,Y+1,C.dot);dot(X+1,Y+1,C.dot);continue}
  for(let a=-R;a<=R;a++)for(let b=-R;b<=R;b++){const e=Math.max(Math.abs(a),Math.abs(b));if(e===R&&Math.abs(a)===Math.abs(b))continue;dot(X+a,Y+b,e===R?C.dark:c)}}
 g.putImageData(img,0,0);tags()}
function tags(){const o=$('mo');while(o.children.length<look.names.length)o.append(txt(''));while(o.children.length>look.names.length)o.lastChild.remove();
 look.names.forEach(([n,cls],i)=>{const e=M.it[n],s=o.children[i],t=M.d.k==='cap'?`${e.n}, ${e.of}`:e.n;if(s.textContent!==t)s.textContent=t;s.className='tag '+cls;const w=s.offsetWidth/2+8,X=Math.max(w,Math.min(W*px-w,sx(e.x)*px)),up=i>0||sy(e.y)*px>H*px-60;let y=Math.max(8,Math.min(H*px-44,sy(e.y)*px+(up?-52:20)));s.style.left=(y>H*px-160?Math.min(X,W*px-w-64):X)+'px';s.style.top=y+'px'});
 if(o.children.length>1){const[a,b]=[...o.children].map(e=>e.getBoundingClientRect());if(a.left<b.right+8&&b.left<a.right+8&&a.top<b.bottom+8&&b.top<a.bottom+8){const t=parseFloat(o.children[0].style.top);o.children[1].style.top=(t>60?t-44:t+44)+'px'}}}
function size(){const w=box.clientWidth,h=box.clientHeight;if(!w||!h||!M)return;px=w>=1000?3:2;const a=Math.ceil(w/px),b=Math.ceil(h/px);if(a!==W||b!==H){W=a;H=b;cv.width=W;cv.height=H;cv.style.width=W*px+'px';cv.style.height=H*px+'px';ids=null;if(goal)clamp(goal);clamp(V)}dirty=true;paint()}
new ResizeObserver(size).observe(box);
function wake(){if(!raf)raf=requestAnimationFrame(step)}
let last=0;
function step(t){raf=0;const dt=Math.min(50,t-last||16);last=t;if(goal&&M){const f=still?1:1-Math.exp(-dt/90);V.z*=Math.pow(goal.z/V.z,f);V.x+=(goal.x-V.x)*f;V.y+=(goal.y-V.y)*f;if(Math.abs(goal.z/V.z-1)<.004&&Math.abs(goal.x-V.x)*fit()*V.z<.4&&Math.abs(goal.y-V.y)*fit()*V.z<.4){V=goal;goal=null}dirty=true;paint();if(goal)wake()}else if(dirty)paint()}
setInterval(()=>{if(document.body.classList.contains('atlas')&&!document.hidden&&!still&&look.good>=0){T++;if(!raf)paint()}},160);
const go=v=>{goal=clamp({...v});wake()},all=()=>go({x:(M.b[0]+M.b[2])/2,y:(M.b[1]+M.b[3])/2,z:1});
// Zoom to one place, with enough around it to recognise where you are
function near(n,cap){const e=M.it[n],b=e.b,k=fit(),w=b?Math.max((b[2]-b[0])*k/W,(b[3]-b[1])*k/H):0;cap??=M.m.m===1?6:M.m.r?1.8:2.6;const mid=b&&w>.02&&M.d.k!=='pt'&&M.d.k!=='cap';go({x:mid?(b[0]+b[2])/2:e.x,y:mid?(b[1]+b[3])/2:e.y,z:Math.max(1,Math.min(cap,w?.42/w:cap))})}
const zoom=(f,cx=W/2,cy=H/2,now)=>{const b=goal||V,k=fit()*b.z,X=(cx-W/2)/k+b.x,Y=(cy-H/2)/k+b.y,z=Math.max(1,Math.min(M.far,b.z*f)),k2=fit()*z,v={x:X-(cx-W/2)/k2,y:Y-(cy-H/2)/k2,z};if(now){goal=null;V=clamp(v);dirty=true;wake()}else go(v)};
const inside=(R,X,Y)=>{let c=false;for(const r of R)for(let i=0,j=r.length-2;i<r.length;j=i,i+=2)if((r[i+1]>Y)!==(r[j+1]>Y)&&X<(r[j]-r[i])*(Y-r[i+1])/(r[j+1]-r[i+1])+r[i])c=!c;return c};
const seg=(r,X,Y,shut)=>{let m=1e9;for(let i=shut?0:2,j=shut?r.length-2:0;i<r.length;j=i,i+=2){const ax=r[j],ay=r[j+1],dx=r[i]-ax,dy=r[i+1]-ay,L=dx*dx+dy*dy,t=L?Math.max(0,Math.min(1,((X-ax)*dx+(Y-ay)*dy)/L)):0;m=Math.min(m,Math.hypot(ax+t*dx-X,ay+t*dy-Y))}return m};
// The place at a tap (css pixels), and every place that counts as hit there
function pick(cx,cy){const X=cx/px,Y=cy/px,k=fit()*V.z,mx=(X-W/2)/k+V.x,my=(Y-H/2)/k+V.y,kd=M.d.k,best=(L,max)=>{let r=null,m=max/px;for(const[n,d]of L)if(d<m){m=d;r=n}return r},dots=max=>best(small.map(([n,a,b])=>[n,Math.hypot(a-X,b-Y)]),max);
 if(kd==='pt'){const n=dots(30);return n==null?null:{n,ok:[n]}}
 if(kd==='line'){const n=best(M.it.map((e,n)=>[n,Math.min(...e.r.map(r=>seg(r,mx,my)))*k]),30);if(n==null)return null;return{n,ok:M.it.flatMap((e,i)=>Math.min(...e.r.map(r=>seg(r,mx,my)))*k<7/px?[i]:[]).concat(n)}}
 if(kd==='area'){const m=dots(20);if(m!=null)return{n:m,ok:[m]};const o=Math.floor(Y)*W+Math.floor(X),hit=M.it.map((e,n)=>[n,e]).filter(([,e])=>e.r&&(!e.w||!ids[o])&&(e.w||ids[o])&&inside(e.r,mx,my)).sort((a,b)=>(a[1].b[2]-a[1].b[0])*(a[1].b[3]-a[1].b[1])-(b[1].b[2]-b[1].b[0])*(b[1].b[3]-b[1].b[1]));if(hit.length)return{n:hit[0][0],ok:hit.map(h=>h[0])};
  const n=best(M.it.flatMap((e,n)=>e.r?[[n,Math.min(...e.r.map(r=>seg(r,mx,my,1)))*k]]:[]),26);return n==null?null:{n,ok:[n]}}
 const v=ids[Math.min(H-1,Math.max(0,Math.floor(Y)))*W+Math.min(W-1,Math.max(0,Math.floor(X)))]-2,tiny=kd==='cap'?null:dots(v>=0&&v<BG-2?11:26);if(tiny!=null)return{n:tiny,ok:[tiny,v]};if(v>=0&&v<BG-2)return{n:v,ok:[v]};
 let r=null,m=22/px;const R=Math.ceil(m);for(let b=-R;b<=R;b++)for(let a=-R;a<=R;a++){const A=Math.floor(X)+a,B=Math.floor(Y)+b;if(A<0||B<0||A>=W||B>=H)continue;const q=ids[B*W+A];if(q>1&&q<BG&&Math.hypot(a,b)<m){m=Math.hypot(a,b);r=q-2}}
 if(r==null&&kd==='cap')r=dots(26);return r==null?null:{n:r,ok:[r]}}
// One finger drags or taps, two fingers zoom
const F=new Map;let moved=0,start=null,pinch=0,many=false;
const loc=e=>{const r=box.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);F.set(e.pointerId,loc(e));if(F.size===1){moved=0;many=false}else many=true;goal=null;const p=[...F.values()];pinch=p.length>1?Math.hypot(p[0][0]-p[1][0],p[0][1]-p[1][1]):0};
cv.onpointermove=e=>{const a=F.get(e.pointerId);if(!a||!M)return;const b=loc(e);if(F.size===1){moved+=Math.hypot(b[0]-a[0],b[1]-a[1]);if(moved>7||many){const k=fit()*V.z*px;V=clamp({x:V.x-(b[0]-a[0])/k,y:V.y-(b[1]-a[1])/k,z:V.z});dirty=true;wake()}F.set(e.pointerId,b)}
 else{const m0=[...F.values()];F.set(e.pointerId,b);const p=[...F.values()],d=Math.hypot(p[0][0]-p[1][0],p[0][1]-p[1][1]),c=q=>[(q[0][0]+q[1][0])/2,(q[0][1]+q[1][1])/2],A=c(m0),B=c(p),k=fit()*V.z*px;V=clamp({x:V.x-(B[0]-A[0])/k,y:V.y-(B[1]-A[1])/k,z:V.z});if(pinch)zoom(d/pinch,B[0]/px,B[1]/px,true);pinch=d}};
cv.onpointerup=cv.onpointercancel=e=>{const a=F.get(e.pointerId);F.delete(e.pointerId);if(e.type==='pointerup'&&a&&!many&&moved<=7&&M)tap(pick(...a))};
cv.addEventListener('wheel',e=>{e.preventDefault();const p=loc(e);zoom(Math.exp(-Math.max(-60,Math.min(60,e.deltaY))/180),p[0]/px,p[1]/px,true)},{passive:false});
cv.onkeydown=e=>{const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(d){e.preventDefault();const k=fit()*V.z,b=goal||V;go({x:b.x+d[0]*W*.2/k,y:b.y+d[1]*H*.2/k,z:b.z})}else if(e.key==='+'||e.key==='=')zoom(1.6);else if(e.key==='-')zoom(1/1.6)};
$('zi').onclick=()=>zoom(1.8);$('zo').onclick=()=>zoom(1/1.8);

// ---- Screens: list, deck, play
let at=null,deck=null,A=null,note=null;
function screen(n){at=n;document.body.classList.toggle('atlas',!!n);$('atlas').hidden=!n;if(!n)return;for(const s of['list','deck','quiz'])$('a-'+s).hidden=s!==n;const fl=n!=='list'&&(n==='deck'?deck:A.k).k==='flag';box.hidden=n==='list'||fl;$('fl').hidden=!fl;$('fl').className=n;$('atlas').className=n;const h=n==='deck'?$('dk-map'):n==='quiz'?$('qz-map'):null;$('dk-map').style.height='';if(h&&box.parentNode!==h)h.append(box,$('fl'));
 $('nm').className='wrap';$('nm').textContent=n==='list'?'Atlas':n==='deck'?deck.n:A.deck?A.deck.n:'Review';x.back(n!=='list');scrollTo(0,0);$('atlas').scrollTop=0;if(h&&!fl)size()}
const bar=(n,t)=>{const b=txt('','div','tank'),i=txt('','i');i.style.width=(t?n/t*100:0)+'%';b.append(i);return b};
function list(){A=null;screen('list');const d=dueAll(),onF=GROUPS[P.tab]==='Flags',L=onF?FL:PL,n=L.filter(lv).length,dF=d.filter(isF).length;$('al-n').textContent=`${n} of ${L.length} ${onF?'flags':'places'} lit`;$('al-bar').replaceChildren(bar(n,L.length));
 $('al-note').hidden=!note;if(note){$('al-note').replaceChildren(...note);note=null}
 $('al-due').hidden=!d.length;$('al-due').textContent='Review '+[d.length-dF&&count(d.length-dF,'place'),dF&&count(dF,'flag')].filter(Boolean).join(' and ');$('al-tip').textContent=d.length?'These are fading. Find them again to keep them lit.':onF?n?'Nothing to review today. Pick a region and light up new flags.':'Pick a region. A flag lights up once you can recognise it yourself.':n?'Nothing to review today. Pick a map and light up new places.':'Pick a map. A place lights up once you can find it yourself.';
 $('al-tabs').replaceChildren(...GROUPS.map((t,i)=>{const b=txt(t,'button');b.setAttribute('aria-pressed',i===P.tab);b.onclick=()=>{P.tab=i;save();list()};return b}));
 $('al-decks').replaceChildren(...D.decks.filter(k=>k.g===GROUPS[P.tab]).map(k=>{const b=txt('','button'),l=k.i.filter(lv).length;b.append(txt(k.n,'b'),txt(`${l}/${k.i.length}`),bar(l,k.i.length));b.onclick=()=>open(k);return b}))}
function open(k){A=null;deck=k;const fl=k.k==='flag';look.reset();if(!fl){load(k);look.reset();look.glow=true;goal=null;V=clamp({x:(M.b[0]+M.b[2])/2,y:(M.b[1]+M.b[3])/2,z:1});dirty=true}screen('deck');if(fl)sheet(k);
 const l=k.i.filter(lv).length,d=k.i.filter(isDue).length,b=P.best[k.id]||{},r=P.run[k.id]||{},left=m=>r[m]&&r[m].ids.length;
 $('dk-n').textContent=`${l} of ${k.i.length} lit${d?`, ${d} to review`:''}`;$('dk-bar').replaceChildren(bar(l,k.i.length));$('dk-info').textContent=`Tap a ${word(k)} to see its name`;$('dk-info').className='';
 $('dk-note').hidden=!note;if(note){$('dk-note').replaceChildren(...note);note=null}
 {const c=choose(k),n=c[0].length+c[1].length;hard();$('dk-go').textContent=`Practise ${n} ${word(k)}s`}
 for(const[m,t]of[['find','Find all'],['type','Type all']]){const e=$('dk-'+m);e.replaceChildren(txt(`${t} ${k.i.length}`,'b'),txt(left(m)?`Continue, ${left(m)} to go`:b[m]!=null?`Best: ${b[m]}%`:m==='find'?fl?'Pick every flag':'Tap every place':'Type every name'))}}
const hard=()=>{$('dk-easy').setAttribute('aria-pressed',!P.hard);$('dk-hard').setAttribute('aria-pressed',P.hard)};for(const m of['easy','hard'])$('dk-'+m).onclick=()=>{P.hard=m==='hard';save();hard();tick()};
$('qz-i').oninput=()=>{if(A?.open&&Q().how==='type')$('qz-ok').textContent=$('qz-i').value.trim()?'Check':'I don’t know'};
$('dk-go').onclick=()=>practise(deck);$('dk-find').onclick=()=>test('find');$('dk-type').onclick=()=>test('type');$('al-due').onclick=()=>review();
const tell=(i,t)=>{const k=lv(i);$('dk-info').className='on';$('dk-info').textContent=`${t} ${k?isDue(i)?'Ready for review.':`Lit, back in ${count(P.p[i][1]-day(),'day')}.`:'Not lit yet.'}`},info=n=>{const e=M.it[n];look.sel=n;look.names=[[n,'']];dirty=true;wake();tell(e.id,e.h)};
// Flags: one picture holds them all, --s is how many screen pixels one flag pixel gets
document.documentElement.style.setProperty('--flags',`url(${FLAGS.img})`);
const flag=(i,tag='div')=>{const n=I[i].f,b=txt('',tag,'flag');b.style.setProperty('--x',n%14);b.style.setProperty('--y',n/14|0);return b};
function fitFlags(){const e=$('fl'),w=e.clientWidth-32,h=e.clientHeight-56,n=e.children.length;if(e.hidden||!e.classList.contains('quiz')||!n)return;const c=n>1?2:1,r=Math.ceil(n/c);e.style.setProperty('--s',Math.max(1,Math.min(n>1?4:6,Math.floor(Math.min((w-(c-1)*16)/c/72,(h-(r-1)*40)/r/54)*2)/2)))}
new ResizeObserver(()=>{fitFlags();tall()}).observe($('fl'));
function sheet(k){const e=$('fl');e.style.setProperty('--s',1);e.scrollTop=0;e.replaceChildren(...k.i.map((i,n)=>{const b=flag(i,'button');b.setAttribute('aria-label',I[i].n);if(lv(i))b.classList.add('lit');b.onclick=()=>{e.querySelector('.on')?.classList.remove('on');b.classList.add('on');tick();tell(i,`${I[i].n}. ${I[i].h}`)};return b}));tall()}
// Cut the list halfway a row, so you can see there is more
function tall(){const e=$('fl'),d=$('dk-map');if(e.hidden||!e.classList.contains('deck'))return;const rows=Math.ceil(e.children.length/getComputedStyle(e).gridTemplateColumns.split(' ').length),n=Math.floor((Math.max(280,Math.min(560,innerHeight*.48))-44)/74);d.style.height=(rows<=n?16+74*rows:44+74*n)+'px'}
// name: undefined hides it, so the picture does not give the answer away
const show=(ids,pick)=>{$('fl').replaceChildren(...ids.map((i,n)=>{const b=flag(i,pick?'button':'div');b.dataset.i=i;if(pick){b.setAttribute('aria-label',`Flag ${n+1}`);b.onclick=()=>pick(i)}else{b.setAttribute('role','img');b.setAttribute('aria-label','The flag to guess')}return b}));fitFlags()};
const reveal=(good,bad)=>{for(const b of $('fl').children){const i=b.dataset.i;b.append(txt(I[i].n.replace('Saint Vincent and the','St Vincent &'),'span',I[i].n.length>17?'long':''));b.classList.add(i===good?'good':i===bad?'bad':'rest');b.setAttribute('aria-label',I[i].n);if(b.tagName==='BUTTON')b.disabled=true}};
// Wrong answers that look like the right one, harder once you know the flag
function likeFlags(k,i){const ok=new Set(k.i),near=FLAGS.near[I[i].f].map(n=>'f.'+FLAGS.i[n]).filter(j=>ok.has(j)),rest=shuf(k.i.filter(j=>j!==i&&!near.includes(j))),o=[...near,...rest].filter(j=>j!==TWIN[i]).slice(0,lv(i)>2?5:12),r=[];for(const j of shuf(o)){if(r.length<3&&!r.includes(TWIN[j]))r.push(j)}return shuf([i,...r])}

// A round: up to 10 places. New ones are named first and found later, so you see each twice
function choose(k){const due=k.i.filter(isDue).sort((a,b)=>P.p[a][1]-P.p[b][1]).slice(0,ROUND),fresh=k.i.filter(i=>!lv(i)).slice(0,Math.min(NEW,ROUND-due.length)),rest=shuf(k.i.filter(i=>lv(i)&&!isDue(i))).sort((a,b)=>lv(a)-lv(b)).slice(0,ROUND-due.length-fresh.length);return[[...due,...rest],fresh]}
const practise=k=>begin(k,...choose(k));
function review(){begin(null,dueAll().slice(0,ROUND*2),[])}
function begin(k,known,fresh){window.tel?.('geography-started');const ask=i=>({i,how:Math.random()<.6?'find':'name'});A={deck:k,mode:'learn',st:{},done:0,all:known.length+fresh.length,lit0:litAll()};
 if(k)A.q=shuf([...known.map(ask),...fresh.map(i=>({i,how:'name',more:1}))]);else A.q=known.map(ask).sort((a,b)=>D.decks.indexOf(home[a.i])-D.decks.indexOf(home[b.i]));next()}
function test(m){window.tel?.('geography-started');const r=P.run[deck.id]?.[m],ok=r&&Array.isArray(r.ids)&&r.ids.every(i=>deck.i.includes(i))&&r.ids.length;const ids=ok?r.ids:shuf(deck.i);A={deck,mode:m,q:ids.map(i=>({i,how:m})),st:{},right:ok?r.right:0,all:deck.i.length,done:deck.i.length-ids.length,miss:ok?r.miss||[]:[]};next()}
const cap=()=>M.d.k==='cap',Q=()=>A.q[0];
function next(){clearTimeout(A?.t);if(!A.q.length)return finish();const q=Q(),k=A.deck||home[q.i];
 // Hard mode: nothing to choose from. Finding a place on the map stays, that is no multiple choice
 if(A.mode==='learn'&&P.hard&&(q.how==='name'||k.k==='flag'))q.how='type';
 const was=A.k,fl=k.k==='flag';if(!fl)load(k);look.reset();look.glow=false;A.n=k.i.indexOf(q.i);A.sel=null;A.open=true;A.k=k;dirty=true;if(at!=='quiz'||(was?.k==='flag')!==fl)screen('quiz');if(!A.deck)$('nm').textContent=k.n;
 const e=fl?I[q.i]:M.it[A.n],c=!fl&&cap();$('qz-c').textContent=`${A.done+1} of ${A.all}`;$('qz-bar').replaceChildren(bar(A.done,A.all));
 $('qz-l').textContent=fl?q.how==='find'?'Find the flag of':'Guess the flag':q.how==='find'?c?`Tap the ${k.m==='us'?'state':k.g==='Capitals'?'country':'province'} with this capital`:'Find this on the map':c?'What is the capital of':'Name this place';$('qz-t').textContent=q.how==='find'?e.n:fl?'Whose flag is this?':c?e.of+'?':'What is lit up here?';$('qz-t').className=$('qz-t').textContent.length>25?'long':'';
 $('qz-in').hidden=q.how!=='type';$('atlas').classList.toggle('typing',q.how==='type');for(const s of['find','name','done'])$('qz-'+s).classList.toggle('off',s!==(q.how==='type'?'find':q.how));
 $('qz-ok').disabled=q.how==='find';$('qz-ok').textContent=q.how==='type'?'I don’t know':'Light it up';$('qz-h').textContent=q.how==='type'?'English or local name. Small typos are fine.':fl?'Tap the right flag.':'Tap a place. Pinch or scroll to zoom.';$('qz-ok').hidden=fl&&q.how==='find';
 if(fl)show(q.how==='find'?likeFlags(k,q.i):[q.i],q.how==='find'&&(i=>{if(A.open&&!guard())answer(i===q.i,i)}));else if(q.how==='find')all();else{look.good=A.n;near(A.n)}
 if(q.how==='name')$('qz-name').replaceChildren(...(fl?likeFlags:options)(k,q.i).map(i=>{const b=txt(I[i].n,'button');b.onclick=()=>{if(A.open&&!guard())answer(i===q.i,i)};return b}));
 if(q.how==='type'){$('qz-i').value='';$('qz-i').readOnly=false;$('qz-i').focus({preventScroll:true})}
 A.since=performance.now();enter([$('qz-l'),$('qz-t')],40);wake()}
const guard=()=>performance.now()-A.since<250;
// Three wrong names from nearby, so the map has to help you
function options(k,i){const e=M.it[k.i.indexOf(i)],o=M.it.filter(q=>q.id!==i&&q.n!==e.n).sort((a,b)=>Math.hypot(a.x-e.x,a.y-e.y)-Math.hypot(b.x-e.x,b.y-e.y)).slice(0,lv(i)>2?5:9);return shuf([i,...shuf(o).slice(0,3).map(q=>q.id)])}
function tap(h){if(at==='deck'){if(h)info(h.n);else{look.reset();dirty=true;wake()}return}if(!A||!A.open||Q().how!=='find')return;if(!h)return;if(A.sel&&A.sel.n===h.n&&performance.now()-A.at>300)return confirm();A.sel=h;A.at=performance.now();look.sel=h.n;dirty=true;wake();tick();$('qz-ok').disabled=false}
function confirm(){if(!A?.open||guard())return;const q=Q();if(q.how==='find'){if(!A.sel)return;const ok=A.sel.ok.includes(A.n);answer(ok,ok?null:M.it[A.sel.n].id)}else if(q.how==='type'){const v=$('qz-i').value;const ok=!!v.trim()&&typed(v,q.i,A.k),n=norm(v);answer(ok,!ok&&n&&A.k.k==='flag'?A.k.i.find(j=>[I[j].n,...(I[j].a||[])].some(t=>norm(t)===n))||null:null,v.trim())}}
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/ø/g,'o').replace(/ł/g,'l').replace(/ı/g,'i').replace(/ß/g,'ss').replace(/æ/g,'ae').replace(/&/g,'and').replace(/\bst\b\.?/g,'saint').replace(/^the /,'').replace(/[^a-z]/g,'');
const lev=(a,b)=>{let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]!==b[j-1]));p=c}return p[b.length]};
function typed(v,i,k){v=norm(v);const dist=j=>Math.min(...[I[j].n,...(I[j].a||[])].map(s=>lev(v,norm(s)))),d=dist(i);if(!d||(TWIN[i]&&!dist(TWIN[i])))return true;return d<=(v.length>=9?2:v.length>=5?1:0)&&!k.i.some(j=>j!==i&&I[j].n!==I[i].n&&dist(j)<=d)}
function answer(ok,wrong,said){const q=Q(),fl=A.k.k==='flag',e=fl?I[q.i]:M.it[A.n],s=A.st[q.i]??={},was=lv(q.i),first=!s.seen;A.open=false;A.since=performance.now();snd(ok);
 if(fl){if(q.how!=='find')show(!ok&&wrong?[q.i,wrong]:[q.i]);reveal(q.i,ok?null:wrong)}else{look.sel=-1;look.good=A.n;look.bad=wrong&&wrong!==q.i?M.it.findIndex(m=>m.id===wrong):-1;look.names=[[A.n,ok?'':'']];if(look.bad>=0)look.names.push([look.bad,'no']);dirty=true}
 let msg=ok?'Right':'Not quite',sub='';A.q.shift();
 if(A.mode==='learn'){if(first){s.seen=1;s.clean=ok;if(!ok&&was)put(q.i,Math.max(1,was-2),1)}else if(!ok)s.clean=false;
  if(!ok){s.bad=1;A.q.splice(Math.min(3,A.q.length),0,{i:q.i,how:'name',more:1})}
  else if(q.more)A.q.splice(Math.min(4,A.q.length),0,{i:q.i,how:'find'});
  else{A.done++;if(!lv(q.i))put(q.i,s.clean?2:1);else if(s.clean&&isDue(q.i))put(q.i,Math.min(5,was+1));if(!was){msg='Lit up';sub=` Back in ${GAPS[lv(q.i)]===1?'1 day':GAPS[lv(q.i)]+' days'}.`}}}
 else{A.done++;if(ok){A.right++;if(!was)put(q.i,1);else if(isDue(q.i))put(q.i,Math.min(5,was+1))}else{A.miss.push(q.i);if(was)put(q.i,Math.max(1,was-2),1)}
  (P.run[A.deck.id]??={})[A.mode]={ids:A.q.map(z=>z.i),right:A.right,miss:A.miss};if(!A.q.length)delete P.run[A.deck.id][A.mode];save()}
 $('qz-r').className=ok?'':'bad';$('qz-r').textContent=ok?`${msg}: ${e.n}`:`${msg}: ${q.how==='find'?'here it is':(!fl&&cap()?'it is ':'this is ')+e.n}`;
 $('qz-f').textContent=(!ok&&said?`You typed ${said}. `:'')+e.h+sub;$('qz-go').textContent=A.q.length?'Next':'See result';
 for(const z of['find','name'])$('qz-'+z).classList.add('off');$('qz-done').classList.remove('off');$('qz-bar').replaceChildren(bar(A.done,A.all));if(q.how==='type')$('qz-i').readOnly=true;
 // Bring the answer into view if it is off screen or tiny
 if(!fl){const X=sx(e.x),Y=sy(e.y),tiny=small.some(z=>z[0]===A.n)&&!M.d.k;if(q.how==='find'&&(!ok||tiny)){const w=look.bad>=0?M.it[look.bad]:null;if(w&&!tiny){const dx=Math.abs(w.x-e.x)*fit()/W,dy=Math.abs(w.y-e.y)*fit()/H;go({x:(w.x+e.x)/2,y:(w.y+e.y)/2,z:Math.max(1,Math.min(3,.5/Math.max(dx,dy,.01)))})}else near(A.n)}else if(X<8||Y<8||X>W-8||Y>H-8)near(A.n)}
 wake();enter([$('qz-r'),$('qz-f')],50);if(q.how!=='type')$('qz-go').focus({preventScroll:true});
 // Tests move on by themselves after a right answer
 if(ok&&A.mode!=='learn'){const a=A;a.t=setTimeout(()=>{if(A===a&&!a.open)next()},900)}x.dirty()}
$('qz-ok').onclick=confirm;$('qz-go').onclick=()=>{if(A&&!A.open&&!guard())next()};
$('qz-in').onsubmit=e=>{e.preventDefault();if(!A)return;if(A.open)confirm();else if(!guard())next()};
document.addEventListener('keydown',e=>{if(at!=='quiz'||!A||e.target.closest?.('header,#qz-in')||document.querySelector('dialog[open]'))return;if(e.key==='Enter'&&A.open&&Q().how==='find'&&A.sel){e.preventDefault();confirm()}else if(/^[1-4]$/.test(e.key)&&A.open&&(Q().how==='name'||(Q().how==='find'&&A.k.k==='flag')))$(Q().how==='name'?'qz-name':'fl').children[e.key-1]?.click()});
function finish(){window.tel?.('geography-finished');const a=A,miss=a.mode==='learn'?Object.keys(a.st).filter(i=>a.st[i].bad):a.miss,n=a.all,ok=n-miss.length,head=[];
 if(a.mode==='learn'){const lit=litAll()-a.lit0;head.push(txt(`${ok} of ${n} right first time`,'strong'),txt(lit?a.deck?.k==='flag'?`${count(lit,'new flag')} lit up.`:`${count(lit,'new place')} lit up on your map.`:`Your ${a.deck?word(a.deck)+'s':'places and flags'} stay lit a little longer.`,'p'))}
 else{const p=Math.floor(a.right/n*100),b=P.best[a.deck.id]??={},was=b[a.mode];b[a.mode]=Math.max(p,was||0);save();head.push(txt(`${a.right} of ${n} right: ${p}%`,'strong'),txt(p===100?a.deck.k==='flag'?'All of them. You know every flag here.':'All of them. This map is yours.':was!=null&&p>was?`Better than your last best, ${was}%.`:was!=null?`Your best is ${b[a.mode]}%.`:'That is your first score here.','p'))}
 if(miss.length)head.push(txt('To remember: '+miss.map(i=>I[i].of?`${I[i].n} (${I[i].of})`:I[i].n).join(', ')+'.','p'));note=head;x.sync();const d=a.deck;if(d){open(d);enter([$('dk-note')])}else{list();enter([$('al-note')])}}
return{show:()=>{note=null;list()},on:()=>!!at,
 back(){clearTimeout(A?.t);if(at==='quiz'){const d=A.deck;x.sync();if(d)open(d);else list()}else if(at==='deck')list();else{screen(null);return true}},
 data:()=>({p:P.p,best:P.best}),merge(v){merge(v);if(at==='list')list()},wipe(){P={p:{},best:{},run:{},tab:0};save();if(at){A=null;list()}}}}
