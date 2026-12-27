// One look per topic, in the order of QUESTIONS. Every look keeps the sea, the beam and the lighthouse.
// sky/sea: dithered from top to bottom. Skies stay dark at the top, where the question is.
// far(d): drawn once on the horizon. move(d,T): drawn on every tick, T is still 0 without motion.
// d has: R(color,x,y,w,h), disc(x,y,radius,color), r() random, cw/hy canvas size, L/M side centres,
// up: height for things in the sky, wide: there is room beside the question.
const LOOKS=(()=>{
const hull=['kkkkkkkkkkkkkkkkkkkkk.','.krrrrrrrrrrrrrrrrrk..','..kddddddddddddddddk..'];
const tri=(d,c,x,h,y=d.hy,k=1)=>{for(let i=0;i<h;i++){const w=Math.round((h-i)*k);d.R(c,x-w,y-i-1,w*2+1,1)}};
const range=(d,c,f)=>{for(let x=0;x<d.cw;x++){const h=Math.round(f(x/d.cw,x));if(h>0)d.R(c,x,d.hy-h,1,h)}};
// 1 at the edges, 0 behind the lighthouse
const side=q=>Math.min(1,Math.max(0,Math.abs(q-.5)-.1)*4);
const swing=(d,x,y,a,len,c)=>{for(let i=0;i<len;i++){const w=1+Math.floor(i/6),X=Math.round(x+Math.sin(a)*i),Y=y-i;for(let j=-w;j<=w;j++)if((X+j+Y)%2===0)d.R(c,X+j,Y,1,1)}};
return[
{ // Nature: a forest, birds
 sky:['#071c1a','#0b2b24','#123f30','#1e583a','#3f7d4a'],sea:['#1f6150','#14493d','#0d342d','#082420'],cloud:'#2c6b47',foam:'#6bb583',coast:'#123c2a',edge:'#2f5136',fog:'#c4e0c4b0',clouds:true,
 far(d){for(const[c,n,lo,hi]of[['#1f5538',3,9,17],['#0c2c20',4,5,12]])for(let x=0;x<d.cw;x+=n+Math.floor(d.r()*4)){const s=side(x/d.cw),h=Math.round((lo+d.r()*(hi-lo))*s);if(h>3){tri(d,c,x,h,d.hy-1,.3);tri(d,c,x,Math.round(h*.55),d.hy-1,.75)}}},
 move(d,T){for(let i=0;i<3;i++){const x=(T*.5+i*9)%(d.cw+40)-20,y=d.up+[0,3,1][i],f=(T+i)%4<2;d.R('#d7ecc8',x,y,1,1);for(const s of[-1,1]){d.R('#d7ecc8',x+s,y-(f?1:0),1,1);d.R('#d7ecc8',x+2*s,y-(f?2:-1),1,1)}}},
 boat:['..............b.b.....','...............b......','...............b......','..b.b....kkkkkkkk.....','.kbkbk.kkbbbbbbbbkk...','..kbbkkbbbbbbbbbbbbk..','...kbbbbbbbbbbbbkbbk..','....kbbbbbbbbbbbbbbk..','.....kkwwwwwwwwwwwk...','.......kkkkkkkkkkk....']},
{ // Body: warm and red, a heartbeat above the horizon
 sky:['#1c0914','#35101f','#53182a','#762735','#a04349'],sea:['#7a2636','#5a1b2b','#3f1321','#2a0d18'],cloud:'#8a3340',foam:'#d8757a',coast:'#4a1626',edge:'#5b2b34',fog:'#f0b9b0a0',
 far(d){range(d,'#6b2132',q=>side(q)*(4+Math.sin(q*31)*3));for(let i=0;i<(d.wide?14:7);i++){const x=d.r()*d.cw,y=d.up-5+d.r()*12;if(Math.abs(x/d.cw-.5)<.16)continue;d.disc(x,y,2,'#b8404a');d.R('#7d2634',x-1,y,2,1)}},
 move(d,T){const beat=x=>{x=((x%46)+46)%46;return x<20?0:[0,-1,-2,-1,0,0,2,-6,-11,-5,3,5,1,0,-1,-3,-3,-1,0,0,0,0,0,0,0,0][x-20]},head=(T*3)%(d.cw+30),y=d.hy-9;
  for(let x=0;x<d.cw;x++){const a=T?(head-x+d.cw+30)%(d.cw+30):0;if(a>d.cw*.7)continue;const h=beat(x),p=beat(x-1),t=Math.min(h,p),n=Math.abs(h-p)+1;d.R(a<14?'#ffe3cf':a<d.cw*.4?'#ff9a8f':'#c9565c',x,y+t,1,n)}},
 boat:['..........kk..........','..........kkkk........','.........kkkkk........','.........kyyyk........','..k...kkkkyyykkkkk....','.kk.kkyyyyyyyyyyyykk..','.kkkyyykwkyykwkyykwkk.','.kkkyyykkkyykkkyykkkyk','.kk.kkoooooooooooookk.','..k...kkkkkkkkkkkkk...']},
{ // Space: planets, more stars, a rocket
 sky:['#060517','#0c0a28','#15113f','#231a5a','#3c2d7a'],sea:['#322f78','#24225c','#181741','#0f0e2c'],cloud:'#2f256b',foam:'#7f7bd0',coast:'#1b1748',edge:'#3a3568',fog:'#c2bdf0a0',stars:2,
 far(d){range(d,'#2a2262',(q,x)=>side(q)*(4+Math.sin(x*.16)*2));for(const x of[.07,.2,.31,.72,.9])d.R('#151039',x*d.cw,d.hy-3,7,1);
  const x=d.M,y=d.up,q=d.wide?7:5;d.disc(x,y,q,'#e39a5b');d.R('#b86a4a',x-q+1,y-2,q*2-2,1);d.R('#b86a4a',x-q+1,y+2,q*2-2,1);d.R('#f6d9a0',x-q-5,y,q*2+11,1);d.R('#f6d9a0',x-q-3,y+1,4,1);d.R('#f6d9a0',x+q,y-1,4,1);
  d.disc(d.L,d.up-1,d.wide?4:3,'#6fb7c9');d.R('#3f7f9c',d.L-1,d.up,3,1)},
 move(d,T){const p=(T%150)/150,x=d.cw*(.1+p*.3),y=d.hy-8-p*22;if(p<.8&&T){d.R('#fff3d6',x,y,2,4);d.R('#e8483f',x,y-1,2,1);d.R('#e8483f',x-1,y+3,4,1);d.R(T%2?'#ffd23f':'#f0953c',x,y+4,2,2+T%2)}},
 boat:['........kkkkkk........','......kkwwwwwwkk......','.....kwwbbbbbbwwk.....','.....kwbbkbbkbbwk.....','..kkkkkkkkkkkkkkkkkk..','.kggggggggggggggggggk.','kgyyggyyggyyggyyggyygk','.kkddddddddddddddddkk.','...kkkkkkkkkkkkkkkk...']},
{ // History: a castle at dusk
 sky:['#1a131f','#2e1f2a','#4a3036','#70483f','#a07049'],sea:['#565457','#3f4149','#2b2f39','#1c2029'],cloud:'#855646',foam:'#c9a682',coast:'#3b2a33',edge:'#55443f',fog:'#ead9c0a0',clouds:true,
 far(d){range(d,'#4a343a',q=>side(q)*5);const c='#2a1e29',w='#f7c566',keep=(x,n,h)=>{d.R(c,x,d.hy-h,n,h);for(let i=0;i<n;i+=2)d.R(c,x+i,d.hy-h-1,1,1)};
  const x=d.L-15;keep(x,31,8);keep(x,6,14);keep(x+25,6,14);keep(x+10,10,18);d.R(w,x+2,d.hy-11,1,2);d.R(w,x+28,d.hy-11,1,2);d.R(w,x+13,d.hy-14,1,2);d.R(w,x+16,d.hy-14,1,2);d.R('#150e16',x+13,d.hy-5,4,5);
  keep(d.M+2,7,13);keep(d.M-9,18,5);d.R(w,d.M+5,d.hy-10,1,2)},
 move(d,T){for(const[x,y]of[[d.L,d.hy-19],[d.M+5,d.hy-14]]){d.R('#2a1e29',x,y-6,1,6);const f=(T>>1)%2;d.R('#d8483f',x+1,y-6,3,2);d.R('#d8483f',x+4,y-6+f,2,2)}},
 boat:['..........k...........','.....kkkkkkkkkkk......','.....krwrwrwrwrk......','.....krwrwrwrwrk......','.....krwrwrwrwrk......','.....kkkkkkkkkkk......','.kk.......k.......kk..','kok.......k.......kok.','.kok......k......kok..','.knnkkkkkkkkkkkkknnk..','..knynrnynrnynrnynk...','..knnnnnnnnnnnnnnnk...','...kkkkkkkkkkkkkkk....']},
{ // Earth: snowy mountains and a volcano
 sky:['#0a1930','#0f2b48','#194563','#2c657d','#5a919b'],sea:['#256c84','#18506a','#0f384e','#092536'],cloud:'#4b8390',foam:'#a5dbe0',coast:'#1a4256',edge:'#2f4f5c',fog:'#d6ecf0b0',clouds:true,
 far(d){for(const[x,h,c]of[[d.L-11,14,'#2b5a70'],[d.L+13,12,'#2b5a70'],[d.L+1,20,'#1a4256'],[d.M+15,11,'#2b5a70']]){tri(d,c,x,h,d.hy,.85);for(let i=0;i<Math.round(h*.35);i++){const w=Math.round(i*.85);d.R('#eaf6f2',x-w,d.hy-h+i,w*2+1-(i>2&&i%2),1)}}
  const x=d.M-3;for(let i=0;i<14;i++){const w=4+Math.round((14-i)*.95);d.R('#3b2c3b',x-w,d.hy-i-1,w*2+1,1)}d.R('#ff8a3c',x-3,d.hy-14,7,1);for(const[a,b,n]of[[-1,-13,4],[0,-10,4],[2,-13,3]])d.R('#f0603a',x+a,d.hy+b,1,n)},
 move(d,T){const x=d.M-3;for(let i=0;i<6;i++){const a=(T*.5+i*3)%18;d.R(a<4?'#ffb14a':a<9?'#8d7f8a':'#6b7c88',x-1+Math.sin(i*2+a*.3)*2+a*.25,d.hy-16-a*.8,a>8?3:2,a>8?2:1)}},
 boat:['.........kkk..........','........kkkkk.........','........kwkwk.........','........kwyok.........','.......kkwwwkk........','.......kkwwwkk........','........kwwwk..kk.....','....kkkkkyokkkkwwkk...','..kkwwwwwwwwwwwwwwwkk.','.kwwwwwwwwwwwwwwwwwwk.','..kbbwwbbbwwbbbwwbbk..','...kkbbbbbbbbbbbbkk...']},
{ // Music: stage lights and an equaliser
 sky:['#12071d','#230e34','#3b1750','#5b256b','#87397f'],sea:['#5c2a78','#431f5c','#2d1541','#1d0d2b'],cloud:'#6f2f78',foam:'#d483c9',coast:'#2a1140',edge:'#4b3057',fog:'#f0c4ec90',
 far(d){d.R('#2a1140',0,d.hy-2,d.cw,2)},
 move(d,T){const n=d.wide?6:4;for(const s of[d.L,d.M])for(let i=0;i<9;i++){const h=3+Math.round((Math.sin(i*1.7+s+T*.45)+Math.sin(i*.9+T*.27)+2)*2.6);for(let y=0;y<h;y+=2)d.R(y>9?'#ff6f91':y>5?'#ffc857':'#5fd0c0',s-18+i*4,d.hy-3-y,3,1)}
  for(let i=0;i<n;i++){const a=(T*.35+i*13)%30,x=(i%2?d.M:d.L)+Math.sin(a*.35+i)*6+(i-n/2)*2,y=d.hy-14-a*.7;if(a<26){d.R('#ffe3f4',x,y,2,2);d.R('#ffe3f4',x+1,y-4,1,5);d.R('#ffe3f4',x+2,y-4,1,1);d.R('#ffe3f4',x+3,y-3,1,1)}}},
 boat:['...kkkkk..............','..kyyyyykk............','..kyooyyyykk..........','..kyoooyyyyyk.........','..kyooyyyykkyk........','..kyyyyykk..kyk.......','...kkkkk....kyk.......','........kkkkkykk......','........knnnnnnk......',...hull]},
{ // Film and TV: a skyline, searchlights, a big screen
 sky:['#0b0e1d','#141931','#20264a','#363a62','#66547a'],sea:['#3b4274','#2a3058','#1c203f','#12152a'],cloud:'#4a4470',foam:'#a79bc8',coast:'#1c2140',edge:'#3d3f58',fog:'#d8d0ea90',
 far(d){for(let x=-2;x<d.cw;){const w=4+Math.floor(d.r()*6),h=Math.round((5+d.r()*11)*side((x+w/2)/d.cw));if(h>3&&!(x+w>d.M-13&&x<d.M+13)){d.R('#1c2140',x,d.hy-h,w,h);for(let a=x+1;a<x+w-1;a+=2)for(let b=2;b<h-1;b+=3)if(d.r()>.45)d.R('#ffd887',a,d.hy-h+b,1,1)}x+=w+Math.floor(d.r()*2)}
  const x=d.M-11,y=d.hy-17;d.R('#0b0e1d',x+3,y,2,17);d.R('#0b0e1d',x+18,y,2,17);d.R('#0b0e1d',x-1,y-1,25,14);d.R('#cfe3ec',x,y,23,12)},
 move(d,T){const a=d.L-8;swing(d,a,d.hy-8,Math.sin(T*.05)*.7,24,'#fff3d655');swing(d,a+18,d.hy-8,Math.sin(T*.04+2)*.7,24,'#fff3d655');
  const x=d.M-11,y=d.hy-17,p=(T>>2)%8;d.R('#e8b04a',x,y+7,23,5);d.disc(x+17,y+4,2,'#f0603a');d.R('#5a3a2a',x+2+p,y+6,4,3);d.R('#5a3a2a',x+5+p,y+4,2,2);d.R('#5a3a2a',x+2+p+(T>>2)%2,y+9,1,1);d.R('#5a3a2a',x+5+p-(T>>2)%2,y+9,1,1)},
 boat:['......kkk..kkkk.......','.....kgggkkggggk......','.....kgwgkkgwwgk......','......kkkkkkkkk.......','......kgggggggkkk.....','......kgrggggggwk.....','......kkkkkkkkkkk.....','.......k..k..k........','......k...k...k.......',...hull]},
{ // Sport: a stadium with floodlights
 sky:['#071a29','#0a2b3e','#114556','#1e6566','#4c8c70'],sea:['#1f6a72','#154f59','#0e3842','#08252d'],cloud:'#2f6f6a',foam:'#8fd0b4',coast:'#113c44',edge:'#2f5050',fog:'#d0ead8a0',clouds:true,
 far(d){for(const x of[d.L,d.M]){for(let i=0;i<9;i++)d.R(i%3===2?'#0b2b34':'#123f47',x-13-i*.5,d.hy-1-i,27+i,1);for(let i=0;i<46;i++)d.R(['#e8483f','#ffd23f','#fff3d6','#5fb0c8'][i%4],x-12+d.r()*25,d.hy-2-Math.floor(d.r()*7),1,1);
  for(const s of[-19,18]){d.R('#0b2b34',x+s,d.hy-18,1,18);d.R('#0b2b34',x+s-3,d.hy-21,7,4);for(const a of[-2,0,2])for(const b of[-20,-18])d.R('#fffbe0',x+s+a,d.hy+b,1,1)}}},
 move(d,T){for(const x of[d.L,d.M]){if(T)for(let i=0;i<3;i++)if((T*7+i*5)%11<3)d.R('#ffffff',x-11+(T*13+i*17)%23,d.hy-3-(T*3+i*2)%6,1,1);d.R('#0b2b34',x,d.hy-16,1,7);const f=(T>>1)%2;d.R('#ffd23f',x+1,d.hy-16,3,2);d.R('#ffd23f',x+4,d.hy-16+f,2,2)}},
 boat:['...nn...nn...nn.......','...ss...ss...ss...yy..','...ss...ss...ss...ss..','..rrr..rrr..rrr...rr..','..rrsssrrsssrrss..rr..','kkkkkkkkkkkkkkkkkkkkkk','.kwwwwwwwwwwwwwwwwwwk.','..kkkkkkkkkkkkkkkkkk..','.n....n....n..........','n....n....n...........']},
{ // Food and drink: harbour stalls, lanterns, a moon made of cheese
 sky:['#220e17','#3c1820','#5c2727','#87402d','#b86f3f'],sea:['#7a4238','#592f2f','#3e2126','#29161b'],cloud:'#9a5334',foam:'#e8a86c',coast:'#46221f',edge:'#5d3b30',fog:'#ffdcb0a0',clouds:true,
 far(d){range(d,'#5a2c26',q=>side(q)*3);const x=d.wide?d.cw*.9:d.M+13,y=d.wide?d.up:d.up-3,q=d.wide?8:5;d.disc(x,y,q,'#ffd75e');for(const[a,b,n]of[[-.4,-.3,2],[.3,.1,2],[-.2,.5,1],[.4,-.5,1]])d.R('#d99a35',x+a*q,y+b*q,n,n);
  const stall=(x,c)=>{d.R('#2b1518',x-8,d.hy-10,1,10);d.R('#2b1518',x+8,d.hy-10,1,10);d.R('#ffcf7a',x-7,d.hy-9,15,5);d.R('#2b1518',x-8,d.hy-4,17,4);for(let i=0;i<9;i++)d.R(i%2?'#fff0d0':c,x-9+i*2,d.hy-13,2,4);d.R('#7d3a2a',x-5,d.hy-5,2,1);d.R('#4d8f4a',x-1,d.hy-5,2,1);d.R('#e8483f',x+3,d.hy-5,3,1)};
  stall(d.L-10,'#d8433f');stall(d.L+10,'#3f8f6b');stall(d.M-4,'#d8433f')},
 move(d,T){for(let i=0;i<7;i++){const x=d.L-19+i*6.4,y=d.hy-17+Math.round(Math.sin(i/6*Math.PI)*2);d.R('#2b1518',x-3,y-1,7,1);d.R((T>>2)%7===i?'#fffbe0':'#ffb347',x,y,2,2)}
  for(let i=0;i<3;i++){const a=(T*.5+i*5)%14;d.R('#ffe9cf80',d.M-4+Math.round(Math.sin(a*.6)*1.5),d.hy-15-a,1,2)}},
 boat:['.......g...g..........','......g...g...........','.......g...g..........','...kkkkkkkkkkkkkk.....','...knnnnnnnnnnnnkkkk..','...kwwwwwwwwwwwwk..k..','...krrwwrrwwrrwwk..k..','...kwwwwwwwwwwwwkkk...','....kwwwwwwwwwwk......','.kkkkkkkkkkkkkkkkkkk..','..kwwwwwwwwwwwwwwwk...']},
{ // Technology: a neon city and a circuit board sky
 sky:['#050919','#08112c','#0c1e47','#123768','#1c638b'],sea:['#123a6c','#0d2a52','#091d3b','#061328'],cloud:'#154a78',foam:'#48d6e0',coast:'#0b1c3c',edge:'#25506a',fog:'#a8e8f090',
 far(d){for(let x=-1;x<d.cw;){const w=5+Math.floor(d.r()*5),h=Math.round((7+d.r()*12)*side((x+w/2)/d.cw));if(h>3){d.R('#0b1734',x,d.hy-h,w,h);d.R(d.r()>.5?'#48d6e0':'#e85fb0',x,d.hy-h,w,1);for(let b=3;b<h-1;b+=2)d.R('#2d8fb0',x+1,d.hy-h+b,1+Math.floor(d.r()*(w-2)),1)}x+=w+1}
  if(d.wide)for(const[x,s]of[[d.cw*.06,1],[d.cw*.94,-1],[d.cw*.13,1],[d.cw*.87,-1]]){const y=d.up-3+d.r()*8,n=9+d.r()*8;d.R('#1f6f94',x,y,1,8);for(let i=0;i<n;i++)d.R('#1f6f94',x+i*s,y,1,1);d.R('#48d6e0',x+n*s,y-1,2,3)}},
 move(d,T){for(let i=0;i<4;i++){const x=(i%2?d.M:d.L)-14+i*8;if((T>>2)%4!==i)d.R('#ff5c6e',x,d.hy-20,1,1)}const x=(T*1.2)%(d.cw+30)-15,y=d.up+3;if(T){d.R('#0b1734',x-3,y,7,2);d.R('#48d6e0',x-3,y+2,7,1);d.R(T%2?'#fffbe0':'#ff5c6e',x+4,y,1,1)}},
 boat:['..........y...........','..........k...........','.......kkkkkkk........','.......kgggggk........','.......kgygygk........','.......kgggggk........','.......kgkkkgk........','.......kkkkkkk........','.....kkgggggggkk......','.....k.kgrgbgk.k......',...hull]},
{ // Art and language: swirls in the sky, a cypress and a village
 sky:['#0a1130','#101f4c','#1a356e','#2b558c','#5786a8'],sea:['#2b5f94','#1f4775','#153256','#0d213c'],cloud:'#6fa3bd',foam:'#b9d6c8',coast:'#16294e',edge:'#3b4f63',fog:'#d8e6dc90',
 far(d){range(d,'#1c3a68',q=>side(q)*(5+Math.sin(q*14)*3));
  const swirl=(x,y,q,c,c2)=>{for(let a=0;a<q*7;a++){const t=a/(q*7),n=t*q,u=t*11;d.R(a%5<3?c:c2,x+Math.cos(u)*n*1.5,y+Math.sin(u)*n*.8,2,1)}};
  if(d.wide){swirl(d.cw*.17,d.up+2,9,'#a8cdd0','#6fa3bd');swirl(d.cw*.86,d.up+4,7,'#a8cdd0','#6fa3bd')}else swirl(d.M-1,d.up+1,7,'#a8cdd0','#6fa3bd');
  for(let i=0;i<(d.wide?9:3);i++){const x=d.wide?d.cw*(i%2?.7+d.r()*.27:.03+d.r()*.27):d.cw*[.3,.6,.95][i],y=d.up-4+d.r()*12;d.disc(x,y,2,'#d9b64a');d.R('#fff3b0',x-1,y-1,3,3)}
  const x=d.wide?d.cw*.06:7;for(let i=0;i<24;i++){const w=Math.round(Math.sin((i+2)/26*Math.PI)*3.2+(i%3===0?1:0));d.R(i%4?'#0f2a2a':'#1c4238',x-w,d.hy-1-i,w*2+1,1)}
  const v=d.M-10;for(let i=0;i<5;i++){d.R('#22335a',v+i*6,d.hy-5,5,5);d.R('#8a4a4a',v+i*6-1,d.hy-6,7,1);d.R('#8a4a4a',v+i*6+1,d.hy-7,3,1);d.R('#ffd65c',v+i*6+2,d.hy-3,1,1)}d.R('#22335a',v+13,d.hy-11,3,8);for(let i=0;i<6;i++)d.R('#22335a',v+14,d.hy-17+i,1,1);d.R('#22335a',v+13,d.hy-13,3,2)},
 move(d,T){for(let i=0;i<4;i++){const x=d.L-4+i*6,y=d.up-1+[2,-2,3,0][i];if((T>>2)%4===i)d.R('#fff3b0',x-1,y,3,1),d.R('#fff3b0',x,y-1,1,3);else d.R('#d9b64a',x,y,1,1)}},
 boat:['..........k...........','.........kwk..........','........kwwgk.........','.......kwwwggk........','......kwwwwgggk.......','kk...kwwwwwggggk...kk.','kwkkkkkkkkkkkkkkkkkwk.','.kwwwwwwwwwwwwwwwwwk..','..kwwgwwgwwgwwgwwwk...','...kwwwwwwwwwwwwwk....','....kkkkkkkkkkkkk.....']}
]})();
