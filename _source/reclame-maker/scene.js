// Pixel scenes, 180x320, drawn with t in seconds. Runs in the page.
window.SCENE=(g,name,t)=>{const r=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))},rnd=i=>{const s=Math.sin(i*127.1)*43758.5;return s-Math.floor(s)};
if(name==='titanic'){r(0,0,180,320,'#16304c');['#050b18','#07101f','#0a1628','#0d1d33','#11263f','#16304c'].forEach((c,i)=>r(0,i*32,180,33,c));
 for(let i=0;i<70;i++){const y=rnd(i+9)*170;if((i+Math.floor(t*3))%9)r(rnd(i)*180,y,1,1,i%4?'#8fa9c4':'#fff3d6')}
 // iceberg
 const B=[[158,9],[153,14],[149,15],[145,16],[141,12],[139,17],[134,22],[131,27],[127,33],[124,38],[120,44],[117,50]];B.forEach(([x,w],i)=>{const y=112+i*7;r(x,y,i<2?w+i*8:180-x,7,'#cfe6ee');r(x,y,4,7,'#fff');r(x+w*.55,y,i<2?w*.45+i*8:180,7,'#8fb6c9')});
 // ship: stern up, bow under water
 const sea=196,a=-(.16+t*.022),px=84,py=sea+2+t*1.1,co=Math.cos(a),si=Math.sin(a);const put=(x,y,c)=>{const X=px-(x*co-y*si),Y=py+(x*si+y*co);if(Y<sea+2)r(X,Y,1.6,1.6,c)};
 for(let x=-62;x<=74;x++){const top=x>66?-13:-10;for(let y=top;y<=14-(x>60?(x-60)*.7:0);y++)put(x,y,y<top+2?'#fff3d6':y>9?'#7c2f2a':'#10141c');if(x>-44&&x<52)for(let y=-19;y<-10;y++)put(x,y,(y===-16||y===-13)&&x%3===0?'#ffd65c':'#e9dfc6');if(x%4===0&&x>-56&&x<64){put(x,-5,'#ffd65c');put(x,0,'#ffd65c')}}
 for(const f of[-32,-10,12,34])for(let x=f;x<f+9;x++)for(let y=-37;y<-19;y++)put(x,y,y<-32?'#10141c':x<f+3?'#f0a24a':'#d07a2c');
 for(let y=-52;y<-10;y++){put(58,y,'#6b5236');put(-50,y,'#6b5236')}
 // sea, over the bow
 for(let y=sea;y<320;y+=2)for(let x=0;x<180;x+=6){const q=(y-sea)/124,o=Math.sin(x*.11+y*.6+t*2.4);r(x,y,6,2,o>.55?(q<.35?'#1d5570':'#123d55'):o<-.6?'#071d2c':'#0b2a3d')}
 for(let i=0;i<16;i++)r(20+rnd(i+40)*100+Math.sin(t*3+i)*2,sea+4+i*5,6-(i>>2),1,'#c99b3f');
 for(let i=0;i<9;i++)r(112+i*7+Math.sin(t*3+i)*3,sea+3+i*4,9,1,'#6f9bb0');
 // lifeboat
 const by=250+Math.round(Math.sin(t*2.2)*1.5);r(26,by,44,3,'#fff3d6');r(29,by+3,38,4,'#b9874f');r(33,by+7,30,2,'#7a5330');for(let i=0;i<5;i++){r(32+i*7,by-6,4,6,['#a8483c','#3f6f8a','#6b5236','#4f8268','#8a4a22'][i]);r(32+i*7,by-10,4,4,'#e8b98d')}r(64,by-14,1,14,'#6b5236');r(62,by-15,5,5,(t*4|0)%2?'#ffd65c':'#fff0ad')}
if(name==='moon'){r(0,0,180,320,'#04060c');for(let i=0;i<90;i++)r(rnd(i)*180,rnd(i+7)*190,1,1,i%5?'#7d8794':'#fff3d6');
 for(let y=-19;y<=19;y++)for(let x=-19;x<=19;x++)if(x*x+y*y<362){const l=Math.sin((x+3)*.42)+Math.cos((y-x*.4)*.38);r(138+x,96+y,1,1,x-y*.3<-9?'#0b1c33':Math.abs(y+Math.sin(x*.5)*2-4)<1.6||l<-1.25?'#e8f2f4':l>.75?'#5b9a63':'#2f7fb8')}
 for(let x=0;x<180;x++){const y=205+Math.sin(x*.045)*5+Math.sin(x*.13)*2;r(x,y,1,320-y,'#8d9096');r(x,y,1,2,'#c9ccd0')}
 for(let i=0;i<22;i++){const x=rnd(i+3)*180,y=222+rnd(i+60)*92,w=5+rnd(i+20)*16;r(x,y,w,2,'#6d7077');r(x+1,y+2,w-2,1,'#b4b7bc')}
 // lander
 const X=20,Y=136;r(X+14,Y,30,6,'#cfd3d8');r(X+9,Y+6,40,20,'#b9bec5');r(X+9,Y+6,6,20,'#e6e9ec');r(X+16,Y+11,8,7,'#10141c');r(X+34,Y+11,8,7,'#10141c');r(X+27,Y-9,2,9,'#cfd3d8');r(X+22,Y-11,12,3,'#cfd3d8');r(X+3,Y+26,52,20,'#d9a441');for(let i=0;i<7;i++)r(X+4+i*8,Y+27+(i%2)*8,5,6,i%2?'#f0c768':'#b27d28');
 for(const[s,o]of[[-1,5],[1,53]])for(let i=0;i<36;i++)r(X+o+s*i*.42,Y+40+i,2,1.5,'#cfd3d8');r(X-16,Y+75,14,3,'#9aa0a8');r(X+61,Y+75,14,3,'#9aa0a8');for(let i=0;i<8;i++)r(X+25,Y+46+i*4,9,1,'#cfd3d8');r(X+25,Y+46,1,30,'#cfd3d8');r(X+34,Y+46,1,30,'#cfd3d8');
 // astronaut
 const b=Math.abs(Math.sin(t*2.6))*5,A=112,C=206-b;r(A-3,C+3,6,17,'#aab0b8');r(A,C-12,15,13,'#f4f6f8');r(A+4,C-9,11,7,'#d9a441');r(A+6,C-8,3,2,'#fff0ad');r(A,C+1,15,17,'#e3e7eb');r(A+4,C+6,6,4,'#a8483c');r(A+1,C+18,5,10,'#d0d5da');r(A+9,C+18,5,10,'#d0d5da');r(A-1,C+28,8,3,'#8d949c');r(A+8,C+28,8,3,'#8d949c');const u=Math.sin(t*7)*3;r(A+15,C-3+u,4,8,'#e3e7eb');r(A+16,C-7+u,4,4,'#f4f6f8');r(A-4,C+4,4,10,'#e3e7eb');
 for(let i=0;i<7;i++)r(84-i*9,250+i*9,5,3,'#5f6269')}};
