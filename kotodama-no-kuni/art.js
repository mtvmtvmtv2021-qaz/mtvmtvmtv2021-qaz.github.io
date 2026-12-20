/* ===== ドット絵 ===== */
const T=16;
const cnv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const hex=c=>{c=c.slice(1);if(c.length===3)c=[...c].map(x=>x+x).join('');return[0,2,4].map(i=>parseInt(c.substr(i,2),16))};
class Px{constructor(w,h){this.w=w;this.h=h;this.d=new Array(w*h).fill(null)}
 p(x,y,c){x=Math.round(x);y=Math.round(y+(this.oy||0));if(x>=0&&y>=0&&x<this.w&&y<this.h)this.d[y*this.w+x]=c;return this}
 r(x,y,w,h,c){for(let j=0;j<h;j++)for(let i=0;i<w;i++)this.p(x+i,y+j,c);return this}
 e(cx,cy,rx,ry,c){const[a,b,l]=Array.isArray(c)?c:[c,c,c];for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let x=Math.floor(cx-rx);x<=cx+rx;x++){const u=(x-cx)/rx,v=(y-cy)/ry;if(u*u+v*v>1)continue;const q=u*.6+v*.9;this.p(x,y,q>.42?a:q<-.5?l:b)}return this}
 t(x1,y1,x2,y2,x3,y3,c){const f=(ax,ay,bx,by,x,y)=>(bx-ax)*(y-ay)-(by-ay)*(x-ax);for(let y=-(this.oy||0);y<this.h;y++)for(let x=0;x<this.w;x++){const a=f(x1,y1,x2,y2,x,y),b=f(x2,y2,x3,y3,x,y),d=f(x3,y3,x1,y1,x,y);if((a>=0&&b>=0&&d>=0)||(a<=0&&b<=0&&d<=0))this.p(x,y,c)}return this}
 o(c='#1c1530'){const s=this.d.slice();for(let y=0;y<this.h;y++)for(let x=0;x<this.w;x++)if(!s[y*this.w+x])for(const[i,j]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+i,Y=y+j;if(X>=0&&Y>=0&&X<this.w&&Y<this.h&&s[Y*this.w+X]){this.d[y*this.w+x]=c;break}}return this}
 rows(a,pal,mir=true,ox=0,oy=0){a.forEach((s,y)=>[...s].forEach((ch,x)=>{if(pal[ch]){this.p(ox+x,oy+y,pal[ch]);if(mir)this.p(this.w-1-ox-x,oy+y,pal[ch])}}));return this}
 done(){const c=cnv(this.w,this.h),g=c.getContext('2d'),m=g.createImageData(this.w,this.h);this.d.forEach((k,i)=>{if(k){const[r,q,b]=hex(k);m.data.set([r,q,b,255],i*4)}});g.putImageData(m,0,0);return{c,g:grayOf(c),w:this.w,h:this.h}}}
function grayOf(c){ // 名前をなくした世界 = 白い紙と薄墨
 const o=cnv(c.width,c.height),g=o.getContext('2d');g.drawImage(c,0,0);const m=g.getImageData(0,0,o.width,o.height),d=m.data;
 for(let i=0;i<d.length;i+=4){const l=(d[i]*.3+d[i+1]*.59+d[i+2]*.11)/255,q=Math.min(1,.12+l*.95);d[i]=62+q*160;d[i+1]=58+q*158;d[i+2]=84+q*146}
 g.putImageData(m,0,0);return o}
const flip=s=>{const f=c=>{const o=cnv(c.width,c.height),g=o.getContext('2d');g.translate(c.width,0);g.scale(-1,1);g.drawImage(c,0,0);return o};return{c:f(s.c),g:f(s.g),w:s.w,h:s.h}};
const S={};
/* 人物 : 設定から 立ち絵(28x38) と 顔(64x64) を描く
   hair/coat/acc/pants = [影, 基本, 光]  st = 髪型 */
const CH_={
 hero:{hair:['#141a3a','#26336b','#5a78d8'],streak:'#eaf4ff',eye:['#0a5a86','#2fd0ff'],coat:['#10142e','#1f2850','#3c4b8c'],trim:'#e9c46a',acc:['#9c1730','#e8304a','#ff7a7a'],pants:['#14121f','#2a2638','#453f5c'],in:'#eef2ff',st:'spiky',scarf:1,brush:1},
 elder:{hair:['#8f95b8','#d5d9ee','#ffffff'],eye:['#5a3a9a','#a888ff'],coat:['#2c1f55','#4b3691','#7d63cf'],trim:'#f0c75a',acc:['#b88a2a','#f0c75a','#fff0b0'],pants:['#1f173a','#3a2c66','#5a478f'],in:'#efe6ff',st:'long',beard:1,robe:1,staff:1},
 hana:{hair:['#8a2c2c','#e0603c','#ffa566'],eye:['#1f7a50','#4fe09a'],coat:['#b8466e','#ff7fa6','#ffc2d4'],trim:'#fff',acc:['#2c8a8a','#46d0c4','#b0fff0'],pants:['#5a2a4a','#8a4470','#b8699a'],in:'#fff5ea',st:'twin',skirt:1,blush:1},
 ban:{hair:['#3a241c','#6b4430','#a8734c'],eye:['#5a3a1a','#c98a3a'],coat:['#23402f','#3c6b4a','#69a070'],trim:'#d9b06a',acc:['#7a4a24','#c07a3a','#eab070'],pants:['#2a2230','#4a3d50','#6e5f78'],in:'#e8dcc0',st:'short',stubble:1,wide:1},
 sensei:{hair:['#0f0f18','#23232f','#4e4e68'],eye:['#7a1f1f','#ff5a4a'],coat:['#b8bccf','#f2f3fa','#ffffff'],trim:'#1a1a26',acc:['#9c1730','#e8304a','#ff8a8a'],pants:['#141422','#26263c','#42425f'],in:'#26263c',st:'pony',band:1,katana:1},
 yuu:{hair:['#6a4a1a','#d8a03a','#ffe08a'],eye:['#1f4fa8','#5aa0ff'],coat:['#b06a14','#f7a928','#ffd67a'],trim:'#2a4a8a',acc:['#1f4fa8','#3f86f0','#9cc8ff'],pants:['#1f2c50','#35487a','#5670aa'],in:'#fff',st:'short',goggles:1,blush:1},
 trav:{hair:['#5a4a8a','#a892e0','#e6dcff'],eye:['#6a2a8a','#d070ff'],coat:['#1a4650','#2f7f8a','#66c4c4'],trim:'#f4f8ff',acc:['#a9b8d0','#eaf2ff','#fff'],pants:['#20283a','#39455f','#5b6a8a'],in:'#f4f8ff',st:'bob',scarf:1,fur:1},
 miner:{hair:['#2a1c1c','#54383a','#8a6060'],eye:['#8a5a14','#ffc04a'],coat:['#6a3a1a','#b0682c','#e0a05a'],trim:'#ffd25e',acc:['#4a4a5a','#7a7a92','#b4b4cc'],pants:['#23283c','#3a4468','#5a6a98'],in:'#d8d0c0',st:'short',helm:1},
 shop:{hair:['#3a241c','#8a5a34','#c89060'],eye:['#5a3a1a','#c98a3a'],coat:['#8a4a14','#d8862a','#ffc06a'],trim:'#fff4d8',acc:['#2a6a3a','#46a058','#8ad06a'],pants:['#3a2c20','#5a4630','#7a6248'],in:'#fff4d8',st:'short',band:1,wide:1},
 shop2:{hair:['#20283a','#39455f','#5b6a8a'],eye:['#6a2a8a','#d070ff'],coat:['#4a1f5a','#7a3a90','#b070c8'],trim:'#ffd25e',acc:['#a8802a','#e8c050','#fff0a0'],pants:['#20283a','#39455f','#5b6a8a'],in:'#ffe9c0',st:'bob',fur:1,stubble:1},
 kaji:{hair:['#2a1c1c','#5a3a2a','#8a5a3a'],eye:['#8a3a14','#ff8a3a'],coat:['#4a3a3a','#6e5a5a','#9a8484'],trim:'#c98a1f',acc:['#8a2a14','#d0501f','#ff9a5a'],pants:['#2a2230','#4a3d50','#6e5f78'],in:'#d8a070',st:'short',band:1,wide:1,stubble:1},
 maid:{hair:['#1a1a24','#363646','#6c6c88'],eye:['#1f6a7a','#50e0e0'],coat:['#2a2e48','#4b5280','#8890c8'],trim:'#dfe6ff',acc:['#5a1f6a','#9a40b4','#d88af0'],pants:['#1a1c30','#30365a','#4c5688'],in:'#c8d2ff',st:'long',robe:1}};
const SK=['#d98f72','#ffd3ae','#ffead2'];
function figure(c,dir,fr){ // dir: d u r / fr: 0..3
 const p=new Px(34,40);p.oy=3;const X=16,up=dir==='u',sd=dir==='r',step=[0,1,0,-1][fr],bob=step?0:1,y0=bob,[hd,hm,hl]=c.hair,[cd,cm,cl]=c.coat,[ad,am,al]=c.acc,[pd,pm,pl]=c.pants;
 const back=()=>{ // マフラーのなびき・背の武器
  if(c.scarf){const w=[0,1,2,1][fr];if(sd){p.r(5,17+y0+w%2,7,2,am).r(2,18+y0+w,5,2,ad).r(0,20+y0+w,3,2,am)}else if(up){p.r(18,18+y0,3,10+w,am).r(20,20+y0,1,9+w,ad).r(14,18+y0,2,8,ad)}else{p.r(22,17+y0,4,2,am).r(25,18+y0+w,4,2,ad).r(28,20+y0+w%2,3,2,am)}}
  if(c.brush&&!up&&!sd){for(let i=0;i<15;i++)p.r(24-i,12+i+y0-2,2,1,i<11?'#8a5a34':'#e9c46a');p.r(24,7+y0,3,4,'#f4f8ff').r(25,5+y0,2,3,'#39d6ff')}
  if(c.staff&&!up)p.r(sd?23:25,9,1,27,'#8a5a34').e(sd?23:25,8,2.4,2.4,[ad,am,al]);
  if(c.katana&&!up)p.t(sd?4:22,28,sd?13:27,22,sd?13:27,23,'#1a1a26').r(sd?12:22,23+y0,2,2,c.trim)};
 back();
 // 髪の後ろ
 if(c.st==='long')p.r(X-7,9+y0,14,up?17:14,hd);if(c.st==='twin'){if(sd)p.e(6,15+y0,2.4,6,[hd,hm,hl]);else p.e(X-9.5,15+y0+step*.4,2.3,6.5,[hd,hm,hl]).e(X+8.5,15+y0-step*.4,2.3,6.5,[hd,hm,hl])}
 if(c.st==='pony'){if(sd)p.t(9,6+y0,1,10+y0+Math.abs(step),5,19+y0,hm);else if(up)p.r(X-2,7+y0,4,14,hm).r(X-2,7+y0,1,14,hl);else p.t(X+4,4+y0,X+11,6+y0,X+8,15+y0,hd)}
 // 足
 const leg=(x,d)=>{const l=d>0?2:0;p.r(x,27,3,8-l,pm).r(x+2,27,1,8-l,pd).r(x,27,1,5,pl).r(x-(sd?0:0),33-l,sd?4:3,3,'#1a1626').r(x,33-l,sd?3:2,1,c.trim)};
 if(sd){if(step){leg(X-4-1,step>0?1:0);leg(X+1+1,step>0?0:1)}else{leg(X-3,0);leg(X,0)}}else{leg(X-4,step);leg(X+1,-step)}
 // からだ
 const top=17+y0,hem=c.robe?33:c.skirt?28:29,w0=sd?4:5+(c.wide?1:0);
 for(let y=top;y<=hem;y++){const k=(y-top)/(hem-top),w=Math.round(w0+(k>.45?(k-.45)*(c.skirt?7:c.robe?3:4.4):0)-(k>.3&&k<.5?.6:0));p.r(X-w,y,w*2,1,cm).r(X-w,y,1,1,cl).r(X+w-(sd?1:2),y,sd?1:2,1,cd);if(y===hem){for(let i=-w;i<w;i++)p.p(X+i,y,c.trim)}}
 if(!up&&!sd){p.r(X-1,top,2,c.robe?14:6,c.in).r(X-2,top,1,8,cl).r(X+1,top,1,8,cd);if(!c.robe&&!c.skirt)p.t(X-.5,24+y0,X-2.5,hem,X+1.5,hem,pd);p.r(X-5,23+y0,10,1,c.trim).r(X-1,23+y0,2,2,al)}
 else if(up)p.r(X-5,23+y0,10,1,c.trim).r(X,24+y0,1,hem-24-y0,cd);else p.r(X-4,23+y0,8,1,c.trim);
 // うで
 const arm=(x,s,sh)=>{const d=s*2;p.r(x,18+y0,3,7,sh?cd:cm).r(x,18+y0,1,6,sh?cd:cl).r(x+(sd?d:0),24+y0-(s&&!sd?1:0),3,1,c.trim).r(x+(sd?d:0),25+y0-(s&&!sd?1:0),3,2,SK[1])};
 if(sd)arm(X-2,step,0);else{arm(X-8+(c.wide?-1:0),step>0?1:0,0);arm(X+5+(c.wide?1:0),step<0?1:0,1)}
 // 首もと
 if(c.fur)p.e(X-.5,17+y0,6.5,2.4,[ad,am,al]);else if(c.scarf)p.r(X-5,15+y0,10,3,am).r(X-5,17+y0,10,1,ad).r(X-4,15+y0,4,1,al);else p.r(X-3,16+y0,6,1,SK[0]).r(X-4,17+y0,3,1,cl).r(X+1,17+y0,3,1,cl);
 // 顔
 const fy=10.5+y0;if(up)p.e(X-.5,fy,6.5,6.2,[hd,hm,hl]);
 else{p.e(X-.5+(sd?1:0),fy,6,5.8,SK[1]).r(X-3+(sd?1:0),fy+4.5,6,1,SK[0]);
  const ey=fy+.5;if(sd)p.r(X+3,ey-1,2,1,'#1a1226').r(X+3,ey,2,1,c.eye[0]).r(X+3,ey+1,2,1,c.eye[1]).p(X+4,ey,'#fff');
  else for(const x of[X-4,X+2])p.r(x-(x<X?1:0),ey-1,3,1,'#1a1226').r(x,ey,2,1,c.eye[0]).r(x,ey+1,2,1,c.eye[1]).p(x,ey,'#fff');
  if(c.blush&&!sd)p.r(X-5,ey+3,2,1,'#ff9a9a').r(X+3,ey+3,2,1,'#ff9a9a');if(c.beard)sd?p.t(X,14+y0,X+6,14+y0,X+4,22+y0,hm):p.t(X-5,14+y0,X+4,14+y0,X-.5,24+y0,hm).r(X-4,14+y0,3,1,hl);
  if(c.stubble)p.r(X-3+(sd?2:0),15+y0,6,1,'#a86a58')}
 // 前髪
 const h=(...a)=>p.t(...a),hy=y0;p.e(X-.5,5+hy,7.2,4.2,[hm,hm,hl]);
 if(!up){if(sd){p.r(X-7,6+hy,6,8,hm).r(X-7,12+hy,4,4,hd);h(X-2,7+hy,X+6,7+hy,X+5,11+hy,hm);h(X-3,8+hy,X+1,8+hy,X-1,14+hy,hm)}
  else{h(X-7,6+hy,X-3,6+hy,X-6,14+hy,hm);h(X+2,6+hy,X+6,6+hy,X+5,14+hy,hd);h(X-5,6+hy,X,6+hy,X-3,9+hy,hm);h(X-1,6+hy,X+4,6+hy,X+1,9+hy,hm)}}
 else p.r(X-7,8+hy,14,6,hm).r(X-6,13+hy,12,3,hd);
 p.r(X-4,3+hy,5,1,hl).r(X-5,4+hy,3,1,hl);
 if(c.st==='spiky'){h(X-7,8+hy,X-3,3+hy,X-11,2+hy,hm);h(X-6,5+hy,X,2+hy,X-5,-2+hy,hm);h(X-2,3+hy,X+4,3+hy,X+3,-3+hy,hm);h(X+3,4+hy,X+7,8+hy,X+11,1+hy,hd);h(X-7,12+hy,X-6,7+hy,X-11,11+hy,hd);if(!sd)h(X+6,12+hy,X+6,7+hy,X+10,11+hy,hd);if(!up)h(X+(sd?1:0),4+hy,X+3+(sd?1:0),5+hy,X+(sd?3:1),9+hy,c.streak)}
 if(c.st==='bob')p.r(X-8,7+hy,3,9,hm).r(X-8,15+hy,3,1,hd),sd||p.r(X+5,7+hy,3,9,hd);
 if(c.st==='long'&&!up)p.r(X-8,7+hy,2,14,hm),sd||p.r(X+6,7+hy,2,14,hd);
 if(c.st==='twin')p.r(X-8,8+hy,2,2,al),sd||p.r(X+6,8+hy,2,2,al);
 if(c.band)p.r(X-7,6+hy,14,2,am).r(X-6,6+hy,5,1,al),up&&p.r(X+2,8+hy,2,6,am);
 if(c.goggles)p.r(X-7,4+hy,14,1,ad),up||p.r(X-5,3+hy,4,3,am).r(X+1,3+hy,4,3,am).p(X-4,3+hy,'#fff').p(X+2,3+hy,'#fff');
 if(c.helm)p.e(X-.5,4.5+hy,8,4.6,[cd,c.trim,'#fff0b0']).r(X-9,7+hy,18,2,'#c98a1f'),up||p.r(X-1,2+hy,3,3,'#fff8d0');
 return p.o('#0d0a1c').done()}
function portrait(c){const p=new Px(64,72);p.oy=8;const [hd,hm,hl]=c.hair,[cd,cm,cl]=c.coat,[ad,am,al]=c.acc;
 if(c.st==='long'||c.st==='twin'||c.st==='bob')p.e(31.5,30,c.st==='bob'?20:21,c.st==='bob'?20:24,hd);if(c.st==='long')p.r(11,30,42,30,hd);if(c.st==='twin')p.e(8,42,7,17,[hd,hm,hl]).e(55,42,7,17,[hd,hm,hd]);if(c.st==='pony')p.t(40,10,62,14,52,48,hd).t(42,12,58,16,52,40,hm);
 if(c.st==='spiky')for(const[a,b,x,y,q]of[[14,30,2,26,hd],[14,20,4,8,hm],[48,30,61,25,hd],[48,20,60,7,hd]])p.t(a,b-7,a+2,b+7,x,y,q);
 p.e(31.5,66,27,16,cm).t(8,66,14,52,20,66,cl).t(44,52,58,60,50,66,cd).r(27,44,10,12,SK[0]).t(22,52,42,52,32,64,c.in);p.t(14,54,26,48,28,64,cl).t(50,54,38,48,36,64,cd);for(let i=0;i<14;i++)p.p(26+i*.2|0,49+i,c.trim).p(38-i*.2|0,49+i,c.trim);
 if(c.scarf||c.fur){p.e(31.5,51,18,6.5,[ad,am,al]);if(!c.fur)p.t(16,52,28,50,12,64,am).t(12,64,28,50,22,64,ad);else for(let i=0;i<11;i++)p.e(15+i*3.3,47+((i*7)%3),2.5,2.5,al)}
 p.e(31.5,29,14.5,13.5,SK[1]).t(18,33,45,33,31.5,48,SK[1]).t(40,30,45,33,33,47,SK[0]).e(31,20,11,4,SK[0]);
 for(const[x,m]of[[20,0],[36,1]]){const q=(i,j,w,h,k)=>p.r(m?x+8-i-w:x+i,j,w,h,k);q(0,28,8,2,'#140e22');q(-1,29,2,2,'#140e22');q(1,30,6,6,'#fff');p.r(x+2,30,4,6,c.eye[0]).r(x+2,33,4,3,c.eye[1]).r(x+3,31,2,3,'#0c0a18').r(x+2,30,2,2,'#fff').p(x+5,34,'#fff');q(2,36,4,1,SK[0]);q(0,24,7,c.st==='spiky'||c.band||c.stubble?2:1,hd)}
 p.p(31,38,SK[0]).p(32,38,SK[0]).r(c.st==='spiky'?30:29,42,c.st==='spiky'?5:6,1,'#8a3a3a').p(c.st==='spiky'?35:34,41,'#8a3a3a');
 if(c.blush)p.r(19,38,5,1,'#ff9a9a').r(40,38,5,1,'#ff9a9a').r(20,39,3,1,'#ff9a9a').r(41,39,3,1,'#ff9a9a');
 if(c.beard)p.t(19,40,44,40,31.5,63,hm).t(21,40,32,40,29,60,hl).r(25,40,13,2,hd);if(c.stubble)for(let i=0;i<16;i++)p.p(26+(i*7)%12,43+i%3,'#b87a64');
 // 前髪
 p.e(31.5,15,18,11,[hm,hm,hm]).t(13,14,24,14,15,40,hm).t(50,14,39,14,48,40,hd).t(16,16,30,14,23,29,hm).t(26,14,40,14,31,28,hm).t(36,14,48,16,43,28,hd);
 if(c.st==='spiky'){p.t(16,12,30,8,12,-2,hm).t(26,9,42,9,35,-6,hm).t(38,10,48,16,54,0,hd).t(29,10,36,12,33,31,c.streak).t(20,12,27,9,17,1,hl)}else p.e(31.5,11,17,8.5,[hm,hm,hl]);
 for(let i=0;i<16;i++){const x=17+i*1.1;p.r(x,14-Math.sin(i/15*3.1)*4,2,2,hl)}
 if(c.st==='bob')p.r(11,16,8,28,hm).r(45,16,8,28,hd).r(12,18,2,20,hl);if(c.st==='long')p.r(11,18,7,40,hm).r(46,18,7,40,hd).r(12,20,2,30,hl);if(c.st==='twin')p.e(12,24,4,4,[ad,am,al]).e(51,24,4,4,[ad,am,al]);
 if(c.band)p.r(13,18,37,4,am).r(14,18,18,1,al).r(13,21,37,1,ad).t(46,19,62,24,50,24,ad);
 if(c.goggles)p.r(13,12,37,3,ad).e(23,12,7,5,[ad,am,al]).e(40,12,7,5,[ad,am,al]).e(23,12,4.5,3,'#bfe6ff').e(40,12,4.5,3,'#bfe6ff').r(20,10,3,2,'#fff').r(37,10,3,2,'#fff');
 if(c.helm)p.e(31.5,11,20,11,['#c98a1f','#ffd25e','#fff0b0']).r(9,18,45,4,'#c98a1f').r(10,18,43,1,'#fff0b0').e(31.5,9,5,5,['#8a8aa0','#fff8d0','#fff']);
 return p.o('#0d0a1c').done()}
function figS(c,dir,fr){ // マップ用 (1マスに おさまる)
 const p=new Px(20,26);p.oy=2;const X=10,up=dir==='u',sd=dir==='r',st=[0,1,0,-1][fr],[hd,hm,hl]=c.hair,[cd,cm,cl]=c.coat,[ad,am,al]=c.acc,[pd,pm,pl]=c.pants,sk=SK[1];
 if(c.brush&&!sd){for(let i=0;i<8;i++)p.p(up?X-4+i*.5:X+5-i*.6,9+i,'#8a5a34');p.r(up?X-4:X+5,7,2,2,'#39d6ff')}
 if(c.staff)p.r(sd?X+3:X+5,4,1,19,'#8a5a34').r(sd?X+2:X+4,2,3,3,am);
 if(c.katana&&!sd)p.t(X-6,20,X+4,11,X+5,12,'#1a1a26');
 if(c.st==='long')p.r(X-5,7,10,up?9:7,hd);if(c.st==='pony')sd?p.r(X-6,5,2,6,hm):p.r(X-1,9,2,5,hm);
 if(c.st==='twin'){p.r(X-7,6+(st>0?1:0),2,6,hm).r(X+5,6+(st<0?1:0),2,6,hd)}
 if(c.scarf){const w=fr%2;sd?p.r(X-6,13+w,4,1,am).r(X-8,14,3,1,ad):up?p.r(X,13,2,6+w,am):p.r(X+4,13,3,1,am).r(X+6,14+w,2,1,ad)}
 // 足
 const L=(x,l)=>{p.r(x,19,2,3-l,pm).r(x,22-l,2,1,'#1a1626')};if(sd){L(X-2+(st>0?-1:0),st>0?1:0);L(X+(st<0?1:0),st<0?1:0)}else{L(X-3,st>0?1:0);L(X+1,st<0?1:0)}
 // からだ
 const hem=c.robe?21:19;for(let y=12;y<=hem;y++){const w=(sd?3:4)+(y>16&&(c.skirt||c.robe)?1:0)+(c.wide?1:0)-(y===12?1:0);p.r(X-w,y,w*2,1,cm).p(X-w,y,cl).p(X+w-1,y,cd);if(y===hem)p.r(X-w,y,w*2,1,c.trim)}
 if(!up&&!sd){p.r(X-1,12,2,c.robe?8:4,c.in);p.r(X-4,16,8,1,c.trim)}else p.r(X-3,16,6,1,c.trim);
 // うで
 if(sd)p.r(X-1+st,13,2,4,cl).r(X-1+st,17,2,1,sk);else{p.r(X-5-(c.wide?1:0),13+(st>0?1:0),1,4,cl).p(X-5-(c.wide?1:0),17+(st>0?1:0),sk);p.r(X+4+(c.wide?1:0),13+(st<0?1:0),1,4,cd).p(X+4+(c.wide?1:0),17+(st<0?1:0),sk)}
 if(c.fur)p.r(X-4,11,8,2,al);else if(c.scarf)p.r(X-4,11,8,2,am).r(X-3,11,3,1,al);
 // 頭
 if(up)p.e(X-.5,6.5,4.6,4.6,[hd,hm,hl]);else{p.e(X-.5+(sd?1:0),7.5,4,3.6,sk);
  if(sd)p.r(X+2,7,1,2,c.eye[0]).p(X+2,7,'#1a1226');else{p.r(X-3,7,1,2,c.eye[0]).p(X-3,7,'#1a1226').r(X+2,7,1,2,c.eye[0]).p(X+2,7,'#1a1226')}
  if(c.blush&&!sd)p.p(X-4,9,'#ff9a9a').p(X+3,9,'#ff9a9a');if(c.beard)p.t(X-4,9,X+3,9,X-.5,14,hm);
  p.e(X-.5,4.6,4.8,2.8,[hm,hm,hl]);if(sd)p.r(X-5,4,4,7,hm).r(X-5,9,2,2,hd);else{p.r(X-5,4,1,6,hm).r(X+4,4,1,6,hd);p.r(X-4,6,2,1,hm).r(X+1,6,2,1,hd).p(X-1,6,hm)}}
 p.r(X-3,2,4,1,hl);
 if(c.st==='spiky'){p.t(X-4,4,X-1,2,X-8,-1,hm).t(X-2,3,X+2,2,X,-3,hm).t(X+1,3,X+4,4,X+7,-1,hd);up||p.t(X-5,6,X-4,3,X-8,6,hd);if(!up)p.r(X,3,1,3,c.streak)}
 if(c.st==='bob')p.r(X-5,5,2,6,hm),sd||p.r(X+3,5,2,6,hd);if(c.st==='long'&&!up&&!sd)p.r(X-5,6,1,8,hm).r(X+4,6,1,8,hd);
 if(c.band)p.r(X-5,4,10,1,am);if(c.goggles)p.r(X-5,3,10,1,ad),up||p.r(X-3,2,2,2,'#bfe6ff').r(X+1,2,2,2,'#bfe6ff');
 if(c.helm)p.e(X-.5,3.5,5.4,3,[cd,c.trim,'#fff0b0']).r(X-6,5,11,1,'#c98a1f');
 return p.o('#0d0a1c').done()}
const SB={};
const PT={};
function makeChar(k,c){const f=(d,F)=>[0,1,2,3].map(i=>F(c,d,i)),r=f('r',figS);S[k]={d:f('d',figS),u:f('u',figS),r,l:r.map(flip)};SB[k]={d:f('d',figure),r:f('r',figure),u:f('u',figure)};PT[k]=portrait(c).c}
for(const k in CH_)makeChar(k,CH_[k]);
/* 主人公の見た目 */
const LOOK={g:['男の子','女の子'],h:[['とげとげ','spiky'],['みじかめ','short'],['ボブ','bob'],['ポニーテール','pony'],['ツインテール','twin'],['ロング','long']],
 c:[['こん',['#141a3a','#26336b','#5a78d8']],['くろ',['#0f0f18','#2a2a3a','#5e5e7c']],['ちゃ',['#3a241c','#7a4a30','#b8834c']],['きん',['#8a5a14','#e0a83a','#ffe08a']],['あか',['#7a1a24','#d0404a','#ff8a7a']],['ぎん',['#8f95b8','#d5d9ee','#ffffff']],['もも',['#a8406a','#f080a8','#ffd0e0']]],
 n:[['カナタ','ソラ','ハヤト','レン'],['ハルカ','ミコト','ユイ','アカリ']]};
function heroCfg(L={}){const g=L.g|0,h=LOOK.h[L.h|0][1],c=LOOK.c[L.c|0][1];return{...CH_.hero,hair:c,streak:(L.c|0)<2?'#eaf4ff':c[2],st:h,skirt:g?1:0,blush:g?1:0,coat:g?['#10142e','#1f2850','#3c4b8c']:CH_.hero.coat}}
const heroName=()=>LOOK.n[H.look?.g|0][H.look?.n|0];
function applyLook(L){makeChar('hero',heroCfg(L))}
/* 敵 (すみの怪物「無言」) */
const D=['#241c45','#3a2f69','#6656a8'];
const eye=(p,x,y,x2,c='#fff')=>p.r(x,y,2,3,c).r(x2,y,2,3,c).p(x+1,y+1,'#ff4b33').p(x2,y+1,'#ff4b33');
S.slime=[0,1].map(k=>{const p=new Px(18,16);p.e(8.5,9+k,7.2+k*.4,6-k,D);eye(p,4,7+k,11);return p.r(8,11+k,2,1,'#fff').o().done()});
S.bat=[0,1].map(k=>{const p=new Px(22,16);k?p.t(8,7,0,1,4,10,D[1]).t(13,7,21,1,17,10,D[1]):p.t(8,6,0,13,7,12,D[1]).t(13,6,21,13,14,12,D[1]);p.e(10.5,8,4.5,4.5,D).t(7,5,7,1,10,4,D[1]).t(14,5,14,1,11,4,D[1]);eye(p,7,7,12);return p.o().done()});
S.shroom=[0,1].map(k=>{const p=new Px(20,20);p.r(6,10,8,7+k*0,'#8d7fc4').e(9.5,8+k,8.6,6-k*.6,['#5a1f4a','#a2346a','#e0609a']).r(1,10+k,18,1,'#5a1f4a').p(5,5+k,'#fff').r(11,4+k,2,2,'#fff').p(15,8+k,'#fff');p.r(7,12,2,2,'#1c1530').r(11,12,2,2,'#1c1530').r(5,17,4,1,D[1]).r(11,17,4,1,D[1]);return p.o().done()});
S.rock=[0,1].map(k=>{const p=new Px(22,22),R=['#463c5c','#6b5f86','#9a8fb5'];p.e(10.5,10+k,7,7,R).e(3,13-k,2.5,3.5,R).e(18,13+k,2.5,3.5,R).r(6,17,4,3,R[0]).r(12,17,4,3,R[0]);p.r(6,8+k,3,2,'#ffd25e').r(12,8+k,3,2,'#ffd25e').p(9,13+k,R[0]).p(10,14+k,R[0]);return p.o().done()});
S.ghost=[0,1].map(k=>{const p=new Px(18,20),R=['#5a86c9','#9cc9f2','#e6f7ff'];p.e(8.5,8,6.5,6.5,R).r(2,8,14,7,R[1]);for(let i=0;i<4;i++)p.r(2+i*4-(k?1:0),15,2,2,R[1]);p.r(5,7,2,3,'#1c1530').r(11,7,2,3,'#1c1530').r(8,11,2,2,'#1c1530');return p.o().done()});
S.knight=[0,1].map(k=>{const p=new Px(22,24),R=['#1b1733','#3b3566','#7b74b8'];p.e(10,6,5,5.5,R).r(6,6,9,2,'#ff4b33').t(10,1,16,-2,12,4,'#c22c3a').e(10,14,5.5,5,R).r(6,18+k,3,3-k,R[1]).r(12,18,3,3,R[1]).r(18,4+k,2,11,'#dfe6ff').r(16,14+k,6,1,'#ffd25e').e(3,14,2.5,4,['#7a1f36','#b8324f','#ff7a8c']);return p.o().done()});
/* ボス */
S.toad=[0,1].map(k=>{const p=new Px(52,42),R=['#27543b','#3f8a52','#7cc96a'];p.e(25.5,26+k,20,14-k,R).e(25.5,30+k,14,9-k,['#b9a35a','#e6d68a','#fff3b8']).e(14,11+k,6,6,R).e(37,11+k,6,6,R).e(14,10+k,4,4,'#fff').e(37,10+k,4,4,'#fff').r(13,9+k,3,4,'#1c1530').r(36,9+k,3,4,'#1c1530').r(14,20+k,24,1,'#1c3a28').p(13,19+k,'#1c3a28').p(38,19+k,'#1c3a28').e(7,36,6,4,R).e(44,36,6,4,R).e(8,22,2,2,R[0]).e(43,24,2,2,R[0]).e(25,9+k,2,1,R[0]);return p.o().done()});
S.golem=[0,1].map(k=>{const p=new Px(56,50),R=['#4a3a34','#7d6658','#b59a82'];p.e(27.5,24+k,15,14,R).e(27.5,9+k,9,8,R).e(6,26-k,6,10,R).e(49,26+k,6,10,R).e(19,42,6,6,R).e(36,42,6,6,R).r(21,8+k,5,3,'#5cf0ff').r(30,8+k,5,3,'#5cf0ff').e(27.5,25+k,5,5,['#1f7fa8','#5cf0ff','#fff']);for(const[a,b]of[[16,18],[38,30],[20,34],[35,16]])p.r(a,b+k,4,1,R[0]).p(a+4,b+1+k,R[0]);p.r(23,1+k,9,2,'#5d9a4a');return p.o().done()});
S.queen=[0,1].map(k=>{const p=new Px(46,54),R=['#4f7fd0','#8fc4ff','#dff4ff'];p.t(23,16,4,50-k,41,50-k,R[1]).t(23,16,18,50-k,41,50-k,R[0]).t(23,18,15,50-k,27,50-k,R[2]).e(22.5,11,8,8,['#b9d6f5','#e9f5ff','#fff']).r(13,10,4,20,'#fff').r(29,10,4,20,'#fff').e(22.5,12,5.5,5.5,'#ffe9e0').r(18,11,2,3,'#2a4fb0').r(25,11,2,3,'#2a4fb0').r(21,16,3,1,'#e0567a');for(const x of[14,18,22,26,30])p.t(x-2,5,x+3,5,x+.5,-1+Math.abs(22-x)/3,'#5cf0ff');p.e(6,28+k*2,3,3,R[2]).e(39,28-k*2,3,3,R[2]).r(8,24+k,8,3,R[1]).r(30,24+k,8,3,R[1]);return p.o().done()});
S.king=[0,1].map(k=>{const p=new Px(64,62),R=['#120c26','#2a1f52','#4d3d8c'];p.t(32,14,2,58-k*2,61,58-k*2,R[1]).t(32,14,34,58,61,58-k*2,R[0]).e(31.5,20,13,12,R).t(20,14,10,-1,27,10,'#ece4ff').t(43,14,53,-1,36,10,'#ece4ff').e(31.5,22,9,8,'#0b0718').r(25,19,5,4,'#ff4b33').r(34,19,5,4,'#ff4b33').p(27,20,'#ffd25e').p(36,20,'#ffd25e').e(9,36+k*2,5,5,R).e(54,36-k*2,5,5,R).t(26,34,37,34,31.5,46,'#ff4b33').e(31.5,39,3,3,['#c98a1f','#ffd25e','#fff']);for(let i=0;i<7;i++)p.t(4+i*8,56,12+i*8,56,8+i*8,61,R[1]);return p.o().done()});
S.tomo=[0,1].map(k=>{const p=new Px(26,34);p.e(12.5,9,6,7+k,['#ff8a2a','#ffc04a','#fff3b0']).t(7,8,18,8,12+k,0,'#ffc04a').r(9,8,2,3,'#5a2a1a').r(15,8,2,3,'#5a2a1a').r(11,12,4,1,'#ff5a3c').r(7,17,12,3,'#c8443a').r(9,20,8,9,'#7a3f2e').r(6,29,14,3,'#c8443a');return p.o().done()});
/* 物 */
const tree=(a,b)=>{const p=new Px(30,36);p.r(12,24,6,10,'#7a4a34').r(12,24,2,10,'#a06a48').r(16,24,2,10,'#54303a').e(8,18,7,7,a).e(21,18,7,7,a).e(14.5,11,10,9.5,a).e(14.5,20,9,6,a);[[9,9],[16,6],[20,13],[7,17],[14,17],[23,19]].forEach(([x,y])=>p.p(x,y,b).p(x+1,y,b).p(x,y+1,b));return p.o('#2a2140').done()};
S.tree=[tree(['#c95d8a','#f291b5','#ffc7da'],'#fff'),tree(['#2f7a44','#4ea653','#8ad06a'],'#c6ee8c'),tree(['#b8582a','#e8893a','#ffc05a'],'#ffe9a0')];
const pine=sn=>{const p=new Px(26,36);p.r(11,28,4,6,'#6b4436');[[27,11],[20,9],[13,7]].forEach(([y,w],i)=>{p.t(12.5,y-12,12.5-w,y,12.5+w,y,'#2f6e62').t(12.5,y-12,12.5,y,12.5+w,y,'#215049');if(sn)p.t(12.5,y-12,12.5-w*.55,y-5,12.5+w*.45,y-6,'#f4fbff')});return p.o('#1d2a44').done()};
S.pine=[pine(true)];
S.flower=[['#ffd23a','#ff9a1f'],['#ff6f91','#ffe27a'],['#8d7bff','#fff']].map(([a,b])=>{const p=new Px(16,16);[[4,6],[11,5],[8,10]].forEach(([x,y])=>{p.r(x,y+2,1,4,'#3f9a4a').p(x+1,y+4,'#3f9a4a');p.r(x-1,y-1,3,3,a).p(x,y-2,a).p(x,y+2,a).p(x-2,y,a).p(x+2,y,a).p(x,y,b)});return p.o('#2a4030').done()});
S.stone=[0].map(()=>new Px(18,14).e(8.5,7,7.5,5.5,['#6e6a86','#a09cb8','#dcd9ea']).r(6,6,3,1,'#6e6a86').p(9,7,'#6e6a86').o().done());
S.bush=['#6f8cff','#ff5a6e'].map(c=>{const p=new Px(20,16);p.e(9.5,8,8.5,6.5,['#2f7a44','#4ea653','#8ad06a']);[[5,6],[10,4],[14,7],[8,10],[13,11]].forEach(([x,y])=>p.r(x,y,2,2,c).p(x,y,'#fff'));return p.o('#22402f').done()});
S.mush=[['#b23a3a','#e8604a','#ff9a7a'],['#3a8fa0','#5cd0d8','#c0fff4']].map(c=>new Px(16,16).r(6,8,4,6,'#f3e6cf').e(7.5,6,6.5,4.6,c).r(1,8,13,1,c[0]).p(5,4,'#fff').p(10,5,'#fff').o().done());
S.crystal=[['#4f3ac0','#8a74ff','#e0d8ff'],['#1f8fa8','#5cf0ff','#fff'],['#c07a1f','#ffc04a','#fff3b0']].map(c=>new Px(20,24).t(9.5,0,4,20,10,21,c[2]).t(9.5,0,10,21,15,20,c[1]).t(3,9,0,21,6,21,c[1]).t(16,7,13,21,19,21,c[0]).o().done());
S.yuki=[new Px(20,24).e(9.5,16,7.5,6.5,['#a9c6e8','#e8f4ff','#fff']).e(9.5,7,5.5,5,['#a9c6e8','#e8f4ff','#fff']).r(6,6,2,2,'#1c1530').r(11,6,2,2,'#1c1530').t(9,9,9,11,14,10,'#ff8a2a').r(5,11,9,2,'#ff4b33').r(12,13,2,4,'#ff4b33').o().done()];
S.ice=[new Px(18,20).t(8.5,0,3,18,14,18,'#9fe0ff').t(8.5,0,9,18,14,18,'#5aa8e8').t(3,8,0,18,5,18,'#d8f6ff').o('#2a4a80').done()];
S.lamp=[new Px(16,26).r(6,10,4,13,'#8a6a3a').r(3,23,10,2,'#c99a4a').r(4,8,8,3,'#c99a4a').e(7.5,4.5,3.4,4.4,['#ff6a1f','#ffb03a','#fff3b0']).o().done()];
S.armor=[new Px(18,28).e(8.5,6,4.5,5,['#6a7ab0','#a8b8e8','#f0f4ff']).r(5,6,8,2,'#1c1530').e(8.5,15,6,6,['#6a7ab0','#a8b8e8','#f0f4ff']).r(5,20,3,5,'#8a9ad0').r(10,20,3,5,'#8a9ad0').r(2,25,14,2,'#7a3f2e').o().done()];
S.vase=[new Px(16,20).e(7.5,12,6,6.5,['#2a5ab0','#4a8ae8','#c0e0ff']).r(5,2,6,4,'#4a8ae8').r(4,1,8,2,'#c0e0ff').r(2,11,12,1,'#fff').o().done()];
S.flag=[new Px(18,30).r(1,1,16,2,'#ffd25e').r(3,3,12,20,'#c22c4a').t(3,23,9,23,3,28,'#c22c4a').t(8,23,14,23,14,28,'#c22c4a').e(8.5,12,3.5,3.5,'#ffd25e').o().done()];
S.house=[['#8a2438','#d0405a','#ff8090'],['#1f4a86','#3a7cc8','#86c0ff'],['#3a2c66','#6a52a8','#a890e0']].map(([d,m,l])=>{const p=new Px(84,78);p.r(8,34,68,42,'#efe2cc').r(58,34,18,42,'#d6c2a8').r(8,70,68,6,'#7d7690').r(8,70,68,1,'#b0a8c4');for(const x of[8,40,73])p.r(x,34,3,36,'#54362e').r(x,34,1,36,'#86594a');p.r(8,50,68,2,'#54362e');
 p.t(20,4,0,38,84,38,m).t(20,4,64,4,84,38,m).t(64,4,52,38,84,38,d);for(let y=9;y<38;y+=5){const k=(y-4)/34;for(let x=20-20*k+2|0;x<64+20*k-1;x+=6)p.r(x+(y%2?3:0),y,5,1,x>54+k*6?'#1d1430':d)}p.r(19,3,46,2,l).r(0,37,84,2,'#2a1c30');
 p.r(24,48,14,28,'#54362e').r(26,50,10,26,'#8a5a3c').r(26,50,3,26,'#a8744e').r(34,62,2,2,'#ffd25e').r(22,75,18,2,'#b0a8c4');for(const x of[46,62])p.r(x,53,11,12,'#54362e').r(x+1,54,9,10,'#ffd98a').r(x+1,54,9,3,'#fff0c0').r(x+5,54,1,10,'#54362e').r(x+1,59,9,1,'#54362e').r(x-1,65,13,2,'#7a4a34').r(x,63,3,2,'#ff6f91').r(x+5,63,3,2,'#ffd23a');p.r(12,53,9,10,'#54362e').r(13,54,7,8,'#ffd98a').r(66,-1,8,16,'#8a7f9c').r(66,-1,3,16,'#b8aec8').r(40,40,1,4,'#2a1c30').e(40.5,44,2.5,3,['#c03a2a','#ff8a4a','#ffe0a0']);return p.o('#150f26').done()});
S.well=[new Px(26,30).t(13,0,1,10,25,10,'#c8543a').r(4,10,2,12,'#7a4a34').r(20,10,2,12,'#7a4a34').e(12.5,23,10,5.5,['#6e6a86','#a09cb8','#dcd9ea']).e(12.5,21,7,3,'#2a5ab0').r(12,10,1,9,'#f3e3c4').o().done()];
S.statue=[new Px(20,30).r(2,24,16,5,'#8a86a8').r(4,22,12,2,'#c8c4e0').e(9.5,14,5.5,8,['#8a86a8','#c8c4e0','#fff']).e(9.5,6,4.5,4.5,['#8a86a8','#c8c4e0','#fff']).r(7,6,2,1,'#5cc8ff').r(11,6,2,1,'#5cc8ff').e(9.5,16,2.5,2.5,['#1f7fa8','#5cc8ff','#fff']).o().done()];
const chest=op=>{const p=new Px(20,18);p.r(2,8,16,8,'#a8602f').r(2,8,16,2,'#d8924a');op?p.r(2,1,16,5,'#7a4024').r(3,6,14,3,'#1c1530').r(5,7,10,2,'#ffd25e'):p.r(2,3,16,5,'#c87a3a').r(2,3,16,1,'#f0b060').r(8,7,4,4,'#ffd25e');return p.r(2,15,16,1,'#6a3820').o().done()};
S.chest=[chest(0),chest(1)];
const candle=on=>{const p=new Px(16,26);p.r(6,10,4,12,'#6e6a86').r(3,22,10,3,'#8a86a8').r(3,8,10,3,'#a09cb8');if(on)p.e(7.5,4,3,4,['#ff6a1f','#ffb03a','#fff3b0']);return p.o().done()};
S.candle=[candle(0),candle(1)];
S.thorn=[new Px(18,20).e(8.5,11,8,7,['#3a4a2a','#5a7a34','#8aa84a']).r(2,6,14,2,'#2a3420').r(1,12,16,2,'#2a3420').t(4,6,7,6,5,1,'#e8e0c0').t(11,6,14,6,13,1,'#e8e0c0').t(2,12,5,12,3,8,'#e8e0c0').t(9,12,12,12,10,8,'#e8e0c0').o().done()];
S.boulder=[new Px(20,20).e(9.5,10,9,8.5,['#463c5c','#857a9e','#c0b8d4']).r(6,6,5,1,'#463c5c').r(10,7,1,4,'#463c5c').r(5,12,4,1,'#463c5c').o().done()];
S.door=[new Px(18,24).r(1,1,16,22,'#6b5f86').r(3,3,12,20,'#8f84aa').r(8,3,2,20,'#463c5c').e(8.5,11,3,3,'#5cf0ff').o().done()];
S.seal=[new Px(18,24).t(9,0,1,12,17,12,'#ffe27a').t(9,23,1,12,17,12,'#e8a02a').t(9,4,5,12,13,12,'#fff').o().done()];
/* 地面 */
const TH={village:{f:['#7cc95c','#6ab84f','#94d96e'],p:['#e3c389','#cfab6e','#f1d8a6'],wall:'tree'},forest:{f:['#4fa058','#428d4e','#67b866'],p:['#b99a68','#a38456','#ccb07e'],wall:'tree2'},
 cave:{f:['#5c5278','#524869','#6b6089'],p:['#6f6690','#635a82','#8179a3'],wall:'rock',top:'#2a2342',face:['#453a63','#372e52']},snow:{f:['#e6f2fc','#d5e6f6','#fff'],p:['#c3d9ee','#b2cbe4','#d8e9f8'],wall:'pine'},
 castle:{f:['#6a6390','#5d5681','#7a73a2'],p:['#a8304a','#942740','#c04560'],wall:'rock',top:'#1d1735',face:['#4a4373','#393260']}};
function drawMap(m,rnd){const c=cnv(m.w*T,m.h*T),g=c.getContext('2d'),th=TH[m.name],R=(x,y,w,h,k)=>{g.fillStyle=k;g.fillRect(x,y,w,h)};
 for(let y=0;y<m.h;y++)for(let x=0;x<m.w;x++){const t=m.t[y*m.w+x],X=x*T,Y=y*T;
  if(t===2){R(X,Y,T,T,'#3f8fe0');for(let i=0;i<3;i++)R(X+rnd()*12,Y+rnd()*15,4,1,'#8fd0ff');continue}
  const k=t===1?th.p:th.f;R(X,Y,T,T,k[0]);
  if(m.name==='castle'){R(X,Y,T,1,k[1]);R(X,Y,1,T,k[1]);R(X+1,Y+1,T-1,1,k[2]);if(t===1&&m.t[y*m.w+x-1]!==1)R(X+1,Y,2,T,'#ffd25e');if(t===1&&m.t[y*m.w+x+1]!==1)R(X+13,Y,2,T,'#ffd25e')}
  else for(let i=0;i<5;i++){const a=X+rnd()*14|0,b=Y+rnd()*13|0;if(t===1||m.name==='cave')R(a,b,2,1,rnd()<.5?k[1]:k[2]);else{R(a,b,1,2,k[rnd()<.6?1:2]);R(a+1,b+1,1,2,k[1])}}
 }
 for(let y=0;y<m.h;y++)for(let x=0;x<m.w;x++)if(m.t[y*m.w+x]===3){const X=x*T,Y=y*T;
  if(th.wall==='rock'){const fl=y+1<m.h&&m.t[(y+1)*m.w+x]!==3;R(X,Y,T,T,th.top);if(fl){R(X,Y,T,T,th.face[0]);R(X,Y,T,2,'#8f84b8');if(m.name==='castle'){R(X,Y+6,T,1,th.face[1]);R(X,Y+11,T,1,th.face[1]);R(X+8,Y+2,1,4,th.face[1]);R(X+3,Y+7,1,4,th.face[1]);R(X+11,Y+12,1,4,th.face[1])}else{R(X+rnd()*10,Y+5,5,1,th.face[1]);R(X+rnd()*10,Y+10,5,2,th.face[1])}R(X,Y+14,T,2,th.face[1])}else if(rnd()<.3)R(X+rnd()*12,Y+rnd()*12,3,1,th.face[1])}
  else R(X,Y,T,T,th.wall==='pine'?'#3a6a78':'#2c6a40')}
 if(th.wall!=='rock')for(let y=0;y<m.h;y++)for(let x=0;x<m.w;x++)if(m.t[y*m.w+x]===3){const s=th.wall==='pine'?S.pine[0]:S.tree[1];g.drawImage(s.c,x*T+8-s.w/2+(y%2?3:-3),y*T+T-s.h+2)}
 return{c,g:grayOf(c)}}

/* 仲間になったモンスター : 色を とりもどした すがた */
const PETHUE={slime:'hue-rotate(150deg) saturate(2.4) brightness(1.9)',bat:'hue-rotate(250deg) saturate(2) brightness(1.7)',shroom:'hue-rotate(90deg) saturate(1.6) brightness(1.4)',rock:'hue-rotate(200deg) saturate(1.5) brightness(1.3)',ghost:'saturate(1.6) brightness(1.15)',knight:'hue-rotate(180deg) saturate(2) brightness(1.8)',caster:'hue-rotate(300deg) saturate(1.6) brightness(1.5)'};
const PS={},PIMG={};function petSpr(k){if(PS[k])return PS[k];PS[k]=S[EK_S[k]].map(s=>{const c=cnv(s.w,s.h),g=c.getContext('2d');g.filter=PETHUE[k]||'none';g.drawImage(s.c,0,0);return{c,g:c,w:s.w,h:s.h}});PIMG[k]=PS[k][0].c.toDataURL();return PS[k]}
const EK_S={slime:'slime',bat:'bat',shroom:'shroom',rock:'rock',ghost:'ghost',knight:'knight',caster:'shroom'};
