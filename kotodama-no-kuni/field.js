/* ===== ことのは大陸 (ドラクエ式フィールド) =====
   地形 0草原 1砂浜/道 2海 3山 5森 6雪 7雪の森 8黒い大地 */
const FW=96,FH=64;
const LOC={village:{x:27,y:44,area:'village',spr:'town',n:'よみの村'},forest:{x:53,y:41,area:'forest',spr:'fgate',n:'ささやきの森'},cave:{x:40,y:31,area:'cave',spr:'cmouth',n:'しずくの洞窟'},
 snow:{x:33,y:12,area:'snow',spr:'igate',n:'しろがね雪原'},castle:{x:66,y:11,area:'castle',spr:'castleL',n:'名無しの城'}};
const RIDE0={ship:{x:28,y:56},bird:{x:9,y:30}};
function buildField(){const w=FW,h=FH,r=rng(77),t=new Uint8Array(w*h).fill(2),z=new Uint8Array(w*h);
 const set=(x,y,v)=>{if(x>=0&&y>=0&&x<w&&y<h)t[y*w+x]=v},get=(x,y)=>x<0||y<0||x>=w||y>=h?2:t[y*w+x];
 const blob=(X,Y,A,B,v,n=.18,zz=0)=>{for(let y=0;y<h;y++)for(let x=0;x<w;x++){const a=Math.atan2(y-Y,x-X),k=1+Math.sin(a*3+X)*n+Math.sin(a*7+Y)*n*.5;if(((x-X)/A)**2+((y-Y)/B)**2<k*k){set(x,y,v);if(zz)z[y*w+x]=zz}}};
 const ring=(X,Y,R,v,gap)=>{for(let y=0;y<h;y++)for(let x=0;x<w;x++){const d=Math.hypot(x-X,y-Y);if(d>=R-1.2&&d<=R+.6&&!(gap&&gap(x,y)))set(x,y,v)}};
 const line=(a,b,c,d,v,th=0)=>{const n=Math.max(Math.abs(c-a),Math.abs(d-b));for(let i=0;i<=n;i++){const x=Math.round(a+(c-a)*i/n),y=Math.round(b+(d-b)*i/n);for(let j=-th;j<=th;j++)set(x,y+j,v)}};
 // 大陸
 blob(38,41,27,14,0);blob(20,47,10,8,0);blob(55,44,12,10,0);
 blob(54,43,8,6,5,.25);blob(60,38,4,3,5);blob(32,50,3,2,5);
 for(let x=16;x<=60;x++){const y=29+Math.round(Math.sin(x*.5)*1.2);if(x>=38&&x<=42)continue;set(x,y,3);set(x,y-1,3);if(x%3)set(x,y+1,3)}
 line(38,30,42,30,3);set(40,30,3);
 ring(14,42,4,3);blob(14,42,2.6,2.6,0,0); // かくれ谷
 // 北の雪の島
 blob(34,13,21,7,6,.2,1);blob(24,10,6,3,7,.3,1);blob(44,15,6,3,7,.3,1);for(let x=16;x<=52;x++)if(get(x,7)===6||get(x,6)===6){set(x,6,3);if(x%2)set(x,7,3)}
 // 西の小島 (風の鳥) と 北東の城の島
 blob(8,30,4,3,0,0);blob(66,13,10,8,8,.15,2);ring(66,12,4.4,3,(x,y)=>false);blob(66,12,3,3,8,0,2);
 // 東の海の 島じま と ぬま
 blob(16,52,5,3,10,.2,4);blob(86,50,8,6,9,.2,3);blob(86,14,7,6,11,.2,5);ring(86,13,4.6,3,(x,y)=>y>15&&Math.abs(x-86)<2);blob(84,32,4,3.6,0,0,6);ring(84,32,3.3,3);
 // 海辺を砂に / 道
 const s=t.slice();for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(s[y*w+x]===0&&[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>(s[(y+b)*w+x+a]??2)===2))t[y*w+x]=1;
 const road=(a,b,c,d)=>{let x=a,y=b;while(x!==c||y!==d){if(t[y*w+x]===0||t[y*w+x]===5)t[y*w+x]=1;if(x!==c&&(y===d||r()<.5))x+=Math.sign(c-x);else y+=Math.sign(d-y)}};
 road(27,45,40,32);road(28,45,52,42);road(27,45,28,52);
 for(const k in LOC){const l=LOC[k];const fl=q=>[1,6,8,9,10,11,0][z[q]]??1;set(l.x,l.y,fl(l.y*w+l.x));set(l.x,l.y+1,fl((l.y+1)*w+l.x))}
 set(28,52,1);set(8,31,0);
 return{w,h,t,z}}
const FDECK={ /* 地形を描く */};
function drawField(F,rnd){const{w,h,t,z}=F,c=cnv(w*T,h*T),g=c.getContext('2d'),R=(x,y,W,H,k)=>{g.fillStyle=k;g.fillRect(x,y,W,H)},at=(x,y)=>x<0||y<0||x>=w||y>=h?2:t[y*w+x];
 const GR={0:['#7cc95c','#6ab84f','#94d96e'],1:['#ecd49a','#d9bc7e','#f7e6bc'],5:['#5aa858','#4a9448','#74c070'],6:['#eef6ff','#d5e6f6','#ffffff'],7:['#e6f2fc','#d5e6f6','#fff'],8:['#5a4a7a','#4a3c68','#6e5e92'],9:['#e8c870','#d4b05a','#f4dc90'],10:['#4a6a4a','#3c5a3c','#5a7a50'],11:['#5a4a4a','#4a3c3c','#6e5a5a'],3:['#7cc95c','#6ab84f','#94d96e']};
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const v=t[y*w+x],X=x*T,Y=y*T;
  if(v===2){R(X,Y,T,T,'#2f7fd8');for(let i=0;i<2;i++)R(X+rnd()*12,Y+rnd()*14,4,1,'#7cc0ff');
   for(const[a,b,q]of[[0,-1,(k)=>R(X,Y,T,2,k)],[0,1,(k)=>R(X,Y+14,T,2,k)],[-1,0,(k)=>R(X,Y,2,T,k)],[1,0,(k)=>R(X+14,Y,2,T,k)]])if(at(x+a,y+b)!==2)q('#d8f2ff');continue}
  const base=v===3?([0,6,8,9,10,11,0][z[y*w+x]]??0):v,k=GR[base]||GR[0];R(X,Y,T,T,k[0]);for(let i=0;i<4;i++){R(X+rnd()*14,Y+rnd()*13,1,2,k[1]);R(X+rnd()*14,Y+rnd()*13,1,1,k[2])}}
 // 森・山は 下へ 重ねて描く
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const v=t[y*w+x],X=x*T,Y=y*T;
  if(v===5||v===7){const sn=v===7;for(const[ox,oy]of[[3,7],[10,3],[11,10]]){if(sn){g.fillStyle='#2f6e62';g.beginPath();g.moveTo(X+ox,Y+oy-6);g.lineTo(X+ox-4,Y+oy+3);g.lineTo(X+ox+4,Y+oy+3);g.fill();R(X+ox-2,Y+oy-3,3,2,'#fff')}else{R(X+ox-1,Y+oy+1,2,3,'#6b4436');g.fillStyle='#2f7a44';g.beginPath();g.arc(X+ox,Y+oy-1,4,0,7);g.fill();R(X+ox-2,Y+oy-4,2,2,'#8ad06a')}}}
  if(v===3){const zz=z[y*w+x],m1=zz===2?['#2a2148','#4a3d70','#7a6aa8']:zz===5?['#3a2422','#5a3a34','#8a5a4a']:['#6b5a4a','#9a8470','#c8b49a'],cap=zz===5?'#ff6a1f':zz===1||(y<=8)?'#fff':zz===2?'#b052ff':null;
   g.fillStyle=m1[1];g.beginPath();g.moveTo(X+8,Y-5);g.lineTo(X-2,Y+15);g.lineTo(X+18,Y+15);g.fill();g.fillStyle=m1[0];g.beginPath();g.moveTo(X+8,Y-5);g.lineTo(X+8,Y+15);g.lineTo(X+18,Y+15);g.fill();g.fillStyle=m1[2];g.fillRect(X+4,Y+4,2,2);
   if(cap){g.fillStyle=cap;g.beginPath();g.moveTo(X+8,Y-5);g.lineTo(X+4.5,Y+2);g.lineTo(X+11.5,Y+2);g.fill()}}}
 return{c,g:grayOf(c)}}
/* フィールドの 絵 */
S.town=[(()=>{const p=new Px(34,30);const hs=(x,y,c)=>{p.r(x,y+6,10,8,'#efe2cc').r(x+7,y+6,3,8,'#d6c2a8').t(x+5,y,x-1,y+7,x+11,y+7,c).r(x+4,y+9,3,5,'#7a4a34').r(x+1,y+8,2,2,'#ffd98a')};p.r(1,22,32,6,'#9a8f78').r(1,22,32,1,'#c8bc9e');hs(2,8,'#d0405a');hs(19,6,'#3a7cc8');hs(10,14,'#d89a2a');p.r(15,26,4,3,'#7a4a34');return p.o().done()})()];
S.fgate=[(()=>{const p=new Px(34,32);p.e(9,12,8,8,['#2f7a44','#4ea653','#8ad06a']).e(25,12,8,8,['#2f7a44','#4ea653','#8ad06a']).e(17,8,9,8,['#2f7a44','#4ea653','#8ad06a']).r(5,16,6,14,'#6b4436').r(23,16,6,14,'#6b4436').r(11,18,12,12,'#1c2a1c').e(17,18,6,4,'#1c2a1c').r(5,16,2,14,'#8a5a3c');return p.o().done()})()];
S.cmouth=[(()=>{const p=new Px(32,26);p.e(16,16,15,10,['#5a4a3c','#8a7460','#b8a088']).e(16,20,7,6,'#120c1a').r(9,20,14,6,'#120c1a').r(6,9,4,1,'#5a4a3c').r(22,11,4,1,'#5a4a3c');return p.o().done()})()];
S.igate=[(()=>{const p=new Px(32,30);p.t(16,0,2,28,30,28,'#a9d8ff').t(16,0,16,28,30,28,'#6aaee8').e(16,22,6,8,'#1d2a44').r(10,22,12,6,'#1d2a44').t(5,12,2,28,9,28,'#e6f7ff').t(27,10,24,28,30,28,'#e6f7ff');return p.o('#1d2a44').done()})()];
S.castleL=[(()=>{const p=new Px(42,44);p.r(6,18,30,24,'#3b2f6d').r(6,18,30,2,'#6a5aa8').r(2,10,10,32,'#2a2148').r(30,10,10,32,'#2a2148').r(15,6,12,36,'#4b3d8a');for(const x of[2,6,10,30,34,38,15,19,23])p.r(x,x>14&&x<28?4:8,2,3,'#2a2148');p.r(18,30,6,12,'#0b0718').e(21,30,3,3,'#0b0718').r(19,13,4,5,'#ff4b33').r(5,22,3,4,'#ff4b33').r(34,22,3,4,'#ff4b33').t(21,-2,16,6,26,6,'#1d1735');return p.o().done()})()];
S.ship=[0,1].map(k=>{const p=new Px(28,26);p.t(4,15,24,15,20,22,'#8a5a34').t(4,15,8,22,20,22,'#6b4436').r(4,14,20,2,'#c98a4a').r(13,1,2,14,'#6b4436').t(15,2,15,13,25,12-k,'#fff').t(15,2,15,13,23,7,'#e6eefc').t(12,3,12,12,5,11+k,'#e6eefc').r(13,0,4,2,'#ff4b33');return p.o().done()});
S.bird=[0,1].map(k=>{const p=new Px(40,30);const W=['#1f8f8f','#3fd0c4','#b0fff0'];k?p.t(14,13,0,3,8,17,W[1]).t(26,13,40,3,32,17,W[1]):p.t(14,13,0,24,9,14,W[1]).t(26,13,40,24,31,14,W[1]);p.e(20,15,8,6,W).e(28,10,4.5,4,W).t(31,10,37,11,31,13,'#ffd25e').r(28,8,2,2,'#1c1530').t(12,15,2,12,4,20,W[0]).r(17,13,6,2,'#fff');return p.o().done()});
S.shrine=[(()=>{const p=new Px(26,24);p.r(3,20,20,3,'#8a86a8').r(5,10,16,10,'#c8404a').t(13,2,1,11,25,11,'#3a2a4a').r(9,13,8,7,'#2a1a2a').r(4,10,2,10,'#8a2a30').r(20,10,2,10,'#8a2a30');return p.o().done()})()];
