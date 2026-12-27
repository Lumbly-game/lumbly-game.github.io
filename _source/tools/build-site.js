// Makes the public version of Lumbly in ../public. The source files stay the only place to edit the game.
const fs=require('fs'),path=require('path'),R=path.join(__dirname,'..'),O=path.resolve(process.argv[3]||path.join(R,'public')),T=__dirname,URL_=process.argv[2]||''; // node build-site.js https://lumbly.io/ once there is a domain
const BASE=URL_?new URL(URL_).pathname:'/';
fs.mkdirSync(path.join(O,'fonts'),{recursive:true});
let s=fs.readFileSync(path.join(R,'index.html'),'utf8');
const r=(a,b)=>{const n=typeof a==='string'?s.split(a).length-1:(s.match(new RegExp(a.source,'g'+a.flags))||[]).length;if(n!==1)throw Error(n+' x '+a);s=s.replace(a,()=>b)};
const D='A free daily trivia game where every answer is a number. Guess with a range, keep your oil burning, and learn countries, capitals and flags in the Atlas.',TI='Lumbly: daily trivia game, map and flag quiz';
r('<title>Lumbly</title>',`<title>${TI}</title>\n<meta name="description" content="${D}">${URL_?`\n<link rel="canonical" href="${URL_}"><meta property="og:url" content="${URL_}">`:''}\n<meta name="google-site-verification" content="UT9VPPjB89NgFLRotDTACoPZTqv4lt2e32noaGVHAhY">\n<meta name="theme-color" content="#0a151c">\n<link rel="icon" href="icon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="icon-180.png"><link rel="manifest" href="site.webmanifest">\n<meta property="og:type" content="website"><meta property="og:site_name" content="Lumbly"><meta property="og:title" content="${TI}"><meta property="og:description" content="${D}"><meta property="og:image" content="${URL_}share.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">\n<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'WebApplication',name:'Lumbly',...(URL_&&{url:URL_}),description:D,applicationCategory:'GameApplication',operatingSystem:'Any',inLanguage:'en',isAccessibleForFree:true,offers:{'@type':'Offer',price:'0',priceCurrency:'EUR'}})}</script>`);
r(/<meta name="claude:search"[^>]*>\n/,'');
r(/<link rel="preconnect" href="https:\/\/fonts\.googleapis\.com">.*rel="stylesheet">/,'<link rel="stylesheet" href="fonts/fonts.css">');
r('<claude-share></claude-share>','');
// There are no accounts here yet, so nothing may point to a leaderboard
r(/<button id="bTop"/,'<button id="bTop" hidden');
r(/<p><b>Leaderboard<\/b>.*?<\/p>/,'<p><b>Your progress</b>Your scores and your Atlas are kept in this browser, on this device. Clearing your browser data clears them too.</p><p><a href="privacy.html">Privacy and credits</a></p>');
r('litres left`;',URL_?'litres left\\n${location.origin+location.pathname}`;':'litres left`;');
r('</head><body>','<style>#bTop[hidden]{display:none}#start #site{text-align:center;margin:20px 0 0;color:var(--soft);text-transform:none;letter-spacing:0}#site a,dialog a{color:inherit;display:inline-block;padding:12px}dialog a{padding-left:0}</style>\n</head><body><noscript><p style="padding:24px">Lumbly needs JavaScript to run.</p></noscript>');
r('<span id="atN"></span></button></div>','<span id="atN"></span></button><p id="site"><a href="privacy.html">Privacy and credits</a></p></div>');
if(/claude/.test(s.replace(/window\.claude\?\.use\?await Promise\.all\(\[claude\.use\('db'\),claude\.use\('user'\)\]\)/,'')))throw Error('claude left');
fs.writeFileSync(path.join(O,'index.html'),s);
for(const f of['atlas-data.js','atlas.js','flags.js','questions.js','themes.js'])fs.copyFileSync(path.join(R,f),path.join(O,f));
let css='';for(const f of['press-start-2p','jersey-15','vt323'])for(const b of fs.readFileSync(path.join(T,'fonts',f+'.css'),'utf8').match(/@font-face \{[^}]*\}/g)){const m=b.match(/files\/([\w-]+-latin(-ext)?-400-normal\.woff2)/);if(!m)continue;css+=b.replace(/src:[^;]*;/,`src: url(${m[1]}) format("woff2");`)+'\n';fs.copyFileSync(path.join(T,'fonts',m[1]),path.join(O,'fonts',m[1]))}
fs.writeFileSync(path.join(O,'fonts/fonts.css'),css);
fs.writeFileSync(path.join(O,'licenses.txt'),['FLAG-ICONS',fs.readFileSync(path.join(T,'flag-icons-LICENSE.txt'),'utf8'),...['press-start-2p','jersey-15','vt323'].flatMap(f=>['\n'+f.toUpperCase(),fs.readFileSync(path.join(T,'fonts',f+'-LICENSE.txt'),'utf8')])].join('\n\n'));
fs.writeFileSync(path.join(O,'robots.txt'),`User-agent: *\nAllow: /\n${URL_?`Sitemap: ${URL_}sitemap.xml\n`:''}`);
fs.rmSync(path.join(O,'sitemap.xml'),{force:true});if(URL_)fs.writeFileSync(path.join(O,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${URL_}</loc></url></urlset>\n`);
fs.writeFileSync(path.join(O,'site.webmanifest'),JSON.stringify({name:'Lumbly',short_name:'Lumbly',start_url:'./',display:'standalone',background_color:'#0a151c',theme_color:'#0a151c',icons:[{src:'icon-512.png',sizes:'512x512',type:'image/png'}]}));
fs.writeFileSync(path.join(O,'_headers'),"/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; frame-ancestors 'none'; base-uri 'none'; form-action 'none'\n");
const px=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;
fs.writeFileSync(path.join(O,'icon.svg'),`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges">${px(0,0,16,16,'#071d29')}${px(9,3,2,1,'#c9a043')}${px(11,2,2,3,'#a48d45')}${px(13,1,3,5,'#74804a')}${px(5,1,4,1,'#f2574b')}${px(5,2,4,3,'#ffd65c')}${px(4,5,6,1,'#f2574b')}${px(5,6,4,7,'#fff3d6')}${px(5,8,4,2,'#f2574b')}${px(4,11,6,2,'#f2574b')}${px(2,13,11,1,'#4f8268')}${px(0,14,16,2,'#1c5460')}</svg>`);
fs.writeFileSync(path.join(O,'404.html'),`<!DOCTYPE html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Page not found, Lumbly</title><link rel="stylesheet" href="${BASE}fonts/fonts.css"><body style="background:#0a151c;color:#fff3d6;font:24px/28px 'Jersey 15',monospace;text-align:center;padding:20vh 20px"><h1>This page is lost at sea</h1><p><a href="${BASE}" style="color:#ffd65c">Back to Lumbly</a></p></body></html>`);
const L=(u,t)=>`<a href="${u}">${t}</a>`;
fs.writeFileSync(path.join(O,'privacy.html'),`<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Privacy and credits, Lumbly</title><link rel="icon" href="icon.svg"><link rel="stylesheet" href="fonts/fonts.css">
<style>body{margin:0;background:#0a151c;color:#fff3d6;font:22px/28px VT323,monospace}main{max-width:640px;margin:0 auto;padding:32px 20px 64px}h1,h2{font-family:"Jersey 15",monospace;font-weight:400;color:#ffd65c;margin:32px 0 8px}h1{font-size:40px;line-height:40px}h2{font-size:28px}p,ul{margin:0 0 12px}ul{padding-left:20px}a{color:#ffd65c}</style></head><body><main>
<a href="./">Back to the game</a><h1>Privacy and credits</h1>
<h2>Privacy</h2><p>Lumbly has no accounts, no ads and no tracking. It sets no cookies.</p><p>Your scores, your progress and your sound setting are saved in your own browser. They stay on your device and are not sent to us. To remove them, clear the data of this site in your browser.</p><p>The company that hosts this site handles technical data, such as your IP address, to deliver the pages and keep them secure.</p>
<h2>Credits</h2><ul>
<li>Maps: ${L('https://www.naturalearthdata.com/','Natural Earth')} and the US Census Bureau, public domain</li>
<li>City positions: ${L('https://www.geonames.org/','GeoNames')}, ${L('https://creativecommons.org/licenses/by/4.0/','CC BY 4.0')}</li>
<li>Country data: ${L('https://github.com/mledoze/countries','world-countries')}, ${L('https://opendatacommons.org/licenses/odbl/1-0/','ODbL')}. Our adapted version is in ${L('atlas-data.js','atlas-data.js')} under the same licence.</li>
<li>Flags: ${L('https://github.com/lipis/flag-icons','flag-icons')}, MIT, redrawn as pixels</li>
<li>Fonts: Press Start 2P, Jersey 15 and VT323, SIL Open Font License</li></ul><p>${L('licenses.txt','Full licence texts')}</p>
</main></body></html>`);
