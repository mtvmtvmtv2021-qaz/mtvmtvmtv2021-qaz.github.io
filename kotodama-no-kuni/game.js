/* ===== 基本 ===== */
const $=i=>document.getElementById(i),cv=$('cv'),cx=cv.getContext('2d');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ruby=s=>esc(s).replace(/\{(.+?)\|(.+?)\}/g,'<ruby>$1<rt>$2</rt></ruby>');
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const rand=a=>a[Math.random()*a.length|0],clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const pre=(a,b)=>a.startsWith(b)||b.startsWith(a);
/* ===== 音 ===== */
let AC=null,vol=1;
function tone(f,d=.1,type='square',v=.05,at=0,to){if(!AC||!vol)return;const t=AC.currentTime+at,o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+d)}
const PEN=[0,2,4,7,9],note=(b,i)=>b*2**((PEN[((i%5)+5)%5]+12*Math.floor(i/5))/12);
const sfx={key:n=>tone(note(523,n%10),.05,'square',.025),ok:c=>[0,1,2].forEach(i=>tone(note(523,Math.min(c,12)+i*2),.14,'triangle',.1,i*.05)),miss:()=>tone(130,.12,'sawtooth',.05),hit:()=>tone(220,.12,'square',.05,0,70),hurt:()=>tone(300,.25,'sawtooth',.07,0,60),spell:()=>[0,2,4,6,8].forEach((n,i)=>tone(note(392,n),.2,'triangle',.09,i*.04)),big:()=>{tone(90,.7,'sawtooth',.12,0,30);[0,3,5,8,10,13].forEach((n,i)=>tone(note(392,n),.35,'square',.05,i*.06))},get:()=>[0,2,4,5,7].forEach((n,i)=>tone(note(523,n),.22,'square',.05,i*.09))};
const SONG={field:[[0,2,4,7,4,2,4,7,9,7,5,4,2,4,0,-9],175,.2],battle:[[0,3,5,7,5,3,0,-2,0,3,5,8,7,5,3,2],165,.13],village:[[0,2,4,5,4,2,1,2,0,2,4,7,5,4,2,-9],196,.24],forest:[[0,-9,2,3,-9,2,0,-9,-1,-9,0,2,-9,3,2,-9],165,.21],cave:[[0,-9,-9,3,-9,-9,1,-9,-2,-9,-9,0,-9,-9,-9,-9],131,.3],snow:[[5,4,2,-9,4,2,0,-9,2,1,0,-9,-1,0,2,-9],220,.27],castle:[[0,0,3,0,0,4,3,1,0,0,3,0,5,4,3,1],123,.18],boss:[[0,0,3,0,5,0,4,3,0,0,3,0,6,5,4,3],147,.13]};
let mN=0,mT=0;
function music(){if(!AC||!vol||AC.state!=='running')return;const k=G.mode==='op'?Op.song():Battle.on()?(Battle.boss()?'boss':'battle'):(G.m?G.m.name:'village'),[s,b,d]=SONG[k]||SONG.cave;if(mT<AC.currentTime)mT=AC.currentTime+.05;while(mT<AC.currentTime+.2){const n=s[mN%16],o=mT-AC.currentTime;if(n>-9)tone(note(b*2,n),d*1.6,'triangle',.032,o);if(mN%4===0)tone(note(b/2*(1),[0,-2,-1,0][(mN>>4)&3]),d*3,'triangle',.05,o);mN++;mT+=d}}
/* ===== マップ ===== */
const ORDER=['village','forest','cave','snow','castle'],JN={field:'ことのは大陸',village:'よみの村',forest:'ささやきの森',cave:'しずくの洞窟',snow:'しろがね雪原',castle:'名無しの城'};
function build(name){if(name==='field')return mkField();
 const L2=typeof AREA2!=='undefined'&&AREA2[name]?genLayout(name):null,C=L2?[L2.w,L2.h,L2.seed]:{village:[34,26,11],forest:[48,32,22],cave:[46,32,33],snow:[48,30,44],castle:[28,46,55]}[name],[w,h,seed]=C,r=rng(seed);
 const m={name,w,h,t:new Uint8Array(w*h).fill(3),o:[],ex:[],rnd:r};
 const set=(x,y,v)=>{if(x>=0&&y>=0&&x<w&&y<h)m.t[y*w+x]=v};
 const R=(a,b,c,d,v=0)=>{for(let y=b;y<=d;y++)for(let x=a;x<=c;x++)set(x,y,v)};
 const E=(X,Y,A,B)=>{for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(((x-X)/A)**2+((y-Y)/B)**2<1&&x>0&&y>0&&x<w-1&&y<h-1)set(x,y,0)};
 const L=(a,b,c,d,v=1,q=1)=>{const n=Math.max(Math.abs(c-a),Math.abs(d-b));for(let i=0;i<=n;i++)R(Math.round(a+(c-a)*i/n)-q+(q?0:0),Math.round(b+(d-b)*i/n)-q,Math.round(a+(c-a)*i/n)+q-1,Math.round(b+(d-b)*i/n)+q-1,v)};
 const O=(k,x,y,p={})=>{const o={k,x:x*T+8,y:y*T+12,tx:x,ty:y,id:name+':'+k+x+'_'+y,solid:1,...p};m.o.push(o);return o};
 const gate=(x0,y0,x1,y1,s,spr,p={})=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)O('gate',x,y,{g:name+':g'+x0+'_'+y0,spell:s,spr,lead:x===x0+((x1-x0)>>1)&&y===y0+((y1-y0)>>1),...p})};
 const npc=(x,y,n,w,tk,s)=>O('npc',x,y,{n,w,tk,spr:s,s:1});
 const st=(x,y)=>O('statue',x,y,{w:'いのり'});
 if(name==='village'){E(12,13,11,11);R(18,10,33,16);L(12,14,33,14);L(12,6,12,20);R(25,0,26,25,2);
  O('gate',25,14,{g:'village:bridge',spell:'hashi',lead:1,bridge:1,spr:null});
  O('house',7,8,{v:0,w:'おうち',big:1});O('house',18,8,{v:1,w:'やどや',big:1});O('house',7,18,{v:2,w:'どうじょう',big:1});O('well',16,17,{w:'いど'});
  npc(12,9,'elder','ちょうろう','elder','elder');npc(18,11,'hana','はな','hana','hana');npc(4,14,'ban','ばんぞう','ban','ban');npc(10,19,'sensei','しはん','','sensei');npc(29,12,'yuu','ゆうた','yuu','yuu');npc(22,15,'shop','どうぐや','shop','shop');npc(5,11,'kaji','かじや','kaji','kaji');npc(31,15,'arena','うけつけ','','trav');st(15,12);
  m.ex.push([33,10,33,16,'field',0,0]);m.start=[12,16]}
 if(name==='forest'){E(8,16,7,6);E(20,8,8,6);E(20,25,8,5.5);E(34,16,8,7.5);R(0,15,4,17);L(0,16,8,16);L(8,16,20,8);L(8,16,20,25);L(20,8,34,16);L(20,25,34,16);L(34,16,47,16);R(40,15,47,17);E(39,4.5,4.5,3.5);R(38,5,39,11);
  gate(43,15,43,17,'moero','thorn');gate(38,8,39,8,'moero','thorn');O('chest',40,3,{w:'たからばこ',get:'acc3'});O('chest',20,28,{w:'たからばこ',get:'fude2'});st(6,13);npc(10,19,'koku','きこり','koku','ban');
  m.boss={k:'toad',x:35,y:16};m.ex.push([0,15,0,17,'field',0,0],[47,15,47,17,'field',0,0]);m.start=[2,16]}
 if(name==='cave'){R(0,15,4,17);E(8,16,7,6);E(21,6.5,8,5);E(21,25.5,8,5);E(20,16,5,3.5);L(0,16,27,16);L(8,16,21,7);L(8,16,21,25);E(35,16,7,6);R(24,15,30,17);R(40,15,45,17);L(28,16,45,16);E(39,27,4.5,3);R(38,20,39,27);
  gate(27,15,27,17,'','door',{door:1});gate(43,15,43,17,'kudake','boulder');gate(38,23,39,23,'kudake','boulder');
  O('candle',8,11,{w:'ひをともせ'});O('candle',21,4,{w:'ひをともせ'});O('candle',21,28,{w:'ひをともせ'});O('chest',40,28,{w:'たからばこ',get:'acc4'});st(6,13);npc(11,18,'miner','こうふ','miner','miner');
  m.dark=1;m.boss={k:'golem',x:35,y:16};m.ex.push([0,15,0,17,'field',0,0],[45,15,45,17,'field',0,0]);m.start=[2,16]}
 if(name==='snow'){R(0,14,4,16);E(9,15,8,7);E(23,7.5,8,5.5);E(24,23.5,8,5);E(36,15,8,7);L(0,15,9,15);L(9,15,23,8);L(9,15,24,23);L(23,8,36,15);L(24,23,36,15);L(36,15,47,15);R(41,14,47,16);E(24,15,3.5,2.5);R(23,10,24,15);
  gate(44,14,44,16,'todoro','seal');O('chest',24,16,{w:'たからばこ',get:'fude4'});O('chest',24,26,{w:'たからばこ',get:'coat4'});st(6,12);npc(5,17,'shop2','ぎょうしょうにん','shop2','shop2');npc(12,18,'yukiko','たびびと','yukiko','trav');
  m.boss={k:'queen',x:37,y:15};m.ex.push([0,14,0,16,'field',0,0],[47,14,47,16,'field',0,0]);m.start=[2,15]}
 if(name==='castle'){R(12,40,15,45);R(4,33,23,40);R(12,26,15,33);R(2,18,10,28);R(17,18,25,28);R(2,23,25,26);R(12,14,15,26);R(3,2,24,13);R(13,2,14,45,1);
  gate(12,16,15,16,'','seal',{lock:1});O('chest',4,20,{w:'おうのたからばこ',get:'bi'});O('chest',23,20,{w:'たからばこ',get:'fude5'});st(16,38);npc(8,36,'maid','しろもり','maid','maid');
  m.boss={k:'dkB',x:13.5,y:8};O('stairs',13,3,{to:'castle2',need:'dkB'});m.ex.push([12,45,15,45,'field',0,0]);m.start=[13,43]}
 if(L2)L2.carve({R,L,O,st,m});
 // 名前のない物をちりばめる (まわり8マスが空いた場所だけ = 道をふさがない)
 const taken=m.o.flatMap(o=>[[o.tx,o.ty]]),n={village:20,forest:30,cave:28,snow:28,castle:26}[name]??(L2?AREA2[name].deco:0);let tries=0,c=0;
 while(c<n&&tries++<4000){const x=2+r()*(w-4)|0,y=2+r()*(h-4)|0;let ok=1;for(let j=-1;j<2;j++)for(let i=-1;i<2;i++)if(m.t[(y+j)*w+x+i]!==0)ok=0;
  if(!ok||taken.some(([a,b])=>Math.abs(a-x)<3&&Math.abs(b-y)<3))continue;if(m.boss&&Math.hypot(x-m.boss.x,y-m.boss.y)<5)continue;
  const[k,ws]=DECO[name][r()*DECO[name].length|0];const i=r()*ws.length|0;taken.push([x,y]);O(k,x,y,{v:i,w:ws[i],deco:1});c++}
 const img=drawMap(m,rng(seed+1));m.c=img.c;m.gr=img.g;m.life=new Float64Array(w*h).fill(Infinity);
 m.tot=m.o.filter(o=>o.deco||o.k==='house'||o.k==='well'||o.k==='npc').length;return m}
/* ===== 状態 ===== */
const NEW=()=>({pets:[],mat:{},petb:0,ride:null,ship:null,bird:null,gold:0,crit:0,eq:{w:'fude0',a:'coat0',x:null},bag:['fude0','coat0'],look:{g:0,h:0,c:0,n:0},map:'village',x:12*T+8,y:16*T+8,lv:1,xp:0,hp:60,mh:60,mp:12,mm:20,atk:10,spd:68,df:0,lucky:0,sp:[],kk:[],done:{},f:{},bestT:0,diff:1,keys:0,miss:0,tt:0,time:0,ch:0,top:0});
let H=NEW(),G={mode:'title',m:null,en:[],sh:[],pt:[],fl:[],buf:'',combo:0,miss2:0,t:0,cam:{x:0,y:0},dir:'d',an:0,inv:0,slow:0,boss:null,light:0,shake:0,flash:0,q:[],lockT:0,swallow:0,lastKey:0,fade:0};
let opt={guide:true,kun:false};const KEY='kotodama-no-kuni-v1';
const store=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem(k));localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}};
let saved=store(KEY);const save=()=>{if(G.mode==='title')return;saved=JSON.parse(JSON.stringify(H));store(KEY,saved)};
const has=s=>H.sp.includes(s),isD=o=>!!H.done[o.g||o.id];
const paint=(x,y,r,now=G.t)=>{const m=G.m,tx=x/T|0,ty=y/T|0;for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){const d=Math.hypot(i,j),X=tx+i,Y=ty+j;if(d>r+.3||X<0||Y<0||X>=m.w||Y>=m.h)continue;const k=Y*m.w+X;m.life[k]=Math.min(m.life[k],now+d*.07)}};
const paintAll=(x,y)=>paint(x,y,60);
const radius=o=>o.k==='house'?5:o.k==='npc'?4:o.k==='gate'?3:4;
function enter(name,tx,ty,first){
 G.m=build(name);H.map=name;H.x=tx*T+8;H.y=ty*T+8;G.en=[];G.sh=[];G.pt=[];G.buf='';G.boss=null;G.light=0;G.tr=null;G.steps=0;trail.length=0;
 G.m.o.forEach(o=>{if(isD(o)){paint(o.x,o.y,radius(o),-99);if(o.k==='gate')openTile(o)}});if(H.f.clear||H.f['all'+name])G.m.life.fill(-99);
 if(name==='abyss')JN.abyss='うら世界 B'+(H.abF||1);
 H.f['seen'+name]||(toast(JN[name]),H.f['seen'+name]=1);
 if(name==='field'){if(!H.f.elder&&0)0;fieldColor();if(H.ride&&!H[H.ride])H.ride=null;if(H.ride){const p=H[H.ride]}syncRide()}else H.ride=null;
 const b=G.m.boss;if(b&&!H.f[b.k])G.boss=mkBoss(b);
 for(let i=0;i<limit();i++)spawn(true);G.fade=1;hud();save()}
const limit=()=>0,limit0=()=>H.map==='village'||H.f.clear||pct()>=100?0:{forest:7,cave:8,snow:9,castle:10}[H.map];
const pct=()=>{if(G.m.name==='field')return 0;const l=G.m.o.filter(o=>o.deco||o.k==='house'||o.k==='well'||o.k==='npc');return Math.floor(l.filter(isD).length/l.length*100)};
function openTile(o){o.open=1;if(o.bridge)for(let y=13;y<=15;y++)for(const x of[25,26])G.m.t[y*G.m.w+x]=4}
/* 当たり判定 */
let solidMap=null;
function blocked(x,y,ig){const m=G.m,tx=Math.floor(x/T),ty=Math.floor(y/T);if(tx<0||ty<0||tx>=m.w||ty>=m.h)return true;const t=m.t[ty*m.w+tx];if(m.name==='field'&&H.ride)return H.ride==='bird'?false:t!==2;if(t===2||t===3)return true;if(ig)return false;
 if(!m.grid){m.grid={};m.o.forEach(o=>{(m.grid[o.ty*m.w+o.tx]=o);if(o.big)for(let b=-2;b<=0;b++)for(let a=-2;a<=2;a++)m.grid[(o.ty+b)*m.w+o.tx+a]=o})}
 const o=m.grid[ty*m.w+tx];return!!(o&&!o.open&&!o.bridge)}
function move(e,dx,dy,r=5,fly){const t=(x,y)=>blocked(x-r,y-2,fly)||blocked(x+r,y-2,fly)||blocked(x-r,y+4,fly)||blocked(x+r,y+4,fly);if(!t(e.x+dx,e.y))e.x+=dx;if(!t(e.x,e.y+dy))e.y+=dy}
/* ===== 敵 ===== */
const EK={slime:{s:'slime',hp:9,sp:17,d:6,t:0},bat:{s:'bat',hp:8,sp:27,d:5,t:0,fly:1},shroom:{s:'shroom',hp:16,sp:9,d:6,t:1,shot:3.6},rock:{s:'rock',hp:34,sp:12,d:11,t:1},ghost:{s:'ghost',hp:26,sp:17,d:9,t:1,fly:1,fade:1},knight:{s:'knight',hp:52,sp:19,d:13,t:2},caster:{s:'shroom',hp:34,sp:11,d:10,t:2,shot:2.8}};
const HAB={forest:['slime','slime','bat','shroom'],cave:['bat','rock','slime','shroom'],snow:['ghost','ghost','rock','bat','caster'],castle:['knight','ghost','caster','knight','bat']};
const DF=()=>[.6,1,1.35][H.diff];
function pick(t,short){const used=[...Battle.words(),...G.en.map(e=>e.w),...G.sh.map(e=>e.w),...(G.boss?[G.boss.w]:[]),...Object.values(SPELL).map(s=>s.w),'いのり','たからばこ'].filter(Boolean);
 const ini=used.map(w=>w[0]);const pool=short?SHOT:W[clamp(t+(H.diff===2?1:H.diff===0&&t>1?-1:0),0,3)];
 for(let i=0;i<60;i++){const w=rand(pool);if(used.some(u=>pre(u,w)))continue;if(i<35&&ini.includes(w[0]))continue;return w}return rand(pool)}
function spawn(init){const m=G.m;for(let i=0;i<60;i++){const x=1+Math.random()*(m.w-2)|0,y=1+Math.random()*(m.h-2)|0;if(blocked(x*T+8,y*T+8)||m.t[y*m.w+x]===4)continue;const p={x:x*T+8,y:y*T+10};if(dist(p,H)<(init?110:150))continue;if(m.boss&&Math.hypot(x-m.boss.x,y-m.boss.y)<8&&!H.f[m.boss.k])continue;
  const k=rand(HAB[m.name]);return addEnemy(k,p.x,p.y)}}
function addEnemy(k,x,y){const d=EK[k],lvb=1+ORDER.indexOf(H.map)*.12;const e={k,...d,x,y,hp:d.hp*lvb,mh:d.hp*lvb,w:'',t0:Math.random()*9,hit:0,cd:2+Math.random()*2,st:0};G.en.push(e);e.w=pick(d.t);return e}
const BK={toad:{n:'森の主 オオガマ',hp:130,d:10,t:1,sp:12},golem:{n:'巨岩のゴーレム',hp:210,d:12,t:2,sp:10},queen:{n:'氷の女王',hp:290,d:14,t:2,sp:16,fade:1},king:{n:'魔王 ナナシ',hp:520,d:16,t:3,sp:12}};
function mkBoss(b){const d={...BK[b.k]};d.hp=Math.round(d.hp*Math.max(.5,1-.12*(H.f['lose'+b.k]||0)));return{k:b.k,boss:1,s:b.k,...d,x:b.x*T+8,y:b.y*T+8,hx:b.x*T+8,hy:b.y*T+8,mh:d.hp,w:'',on:0,t0:0,hit:0,cd:3,st:0,parts:[]}}
function shoot(e,n=1,sp=34){for(let i=0;i<n;i++){const a=Math.atan2(H.y-e.y,H.x-e.x)+(i-(n-1)/2)*.5;G.sh.push({x:e.x,y:e.y-8,vx:Math.cos(a)*sp*DF(),vy:Math.sin(a)*sp*DF(),w:pick(0,true),d:e.d*.8,src:e,life:9,shot:1})}}
function hurt(d,from){if(G.inv>0||G.mode!=='play')return;if(G.tr){G.inv=1;G.combo=0;sfx.hurt();return}d=Math.max(1,Math.round(d*DF()-H.df));H.hp-=d;G.inv=1.3;G.shake=.3;G.combo=0;sfx.hurt();txt(H.x,H.y-38,'-'+d,'#ff5a6e');if(from){const a=Math.atan2(H.y-from.y,H.x-from.x);for(let i=0;i<6;i++)move(H,Math.cos(a)*3,Math.sin(a)*3)}
 if(H.hp<=0){H.hp=0;G.buf='';if(G.boss&&G.boss.on)H.f['lose'+G.boss.k]=(H.f['lose'+G.boss.k]||0)+1;choice('ちからつきた……','でも、きみの名前は きえていない。',[['たちあがる','体力を もどして このエリアの入口から',()=>{H.hp=H.mh;H.mp=Math.max(H.mp,10);const s=G.m.start;play();enter(H.map,s[0],s[1])}]])}hud()}
const spd=()=>clamp((performance.now()-G.lastStart)/1000,.1,99);
function power(w){const t=Math.max(.4,spd()),kps=w.length/t;return H.atk*clamp(.55+w.length*.13,.75,2.2)*(1+Math.min(G.combo,40)*.02*(H.sk&&H.sk.kb?2:1))*(kps>3?1.35:kps>1.8?1.15:1)}
function fire(e,w,cb){sfx.ok(G.combo);G.sl=.22;G.sa=Math.atan2(e.y-H.y,e.x-H.x);if(cb&&e.hp)G.dir=Math.abs(e.x-H.x)>Math.abs(e.y-H.y)?(e.x>H.x?'r':'l'):e.y>H.y?'d':'u';[...w].forEach((c,i)=>G.pt.push({k:'ltr',c,x:H.x+(i-w.length/2)*6,y:H.y-24,e,d:-.05*i,l:0,last:i===w.length-1,cb}))}
function damage(e,d,crit){if(e.dead)return;e.hp-=d;e.hit=.25;e.st=.7;sfx.hit();txt(e.x,e.y-(e.boss?44:18),String(Math.round(d)),crit?'#ffd25e':'#fff');burst(e.x,e.y-8,8,['#3a2f69','#6656a8','#fff']);
 if(e.boss){if(e.hp<=0)bossDown(e);hud();return}
 if(e.hp<=0){e.dead=1;G.en=G.en.filter(x=>x!==e);burst(e.x,e.y-8,22,['#ff6f91','#ffd23a','#5cf0ff','#8ad06a','#fff']);paint(e.x,e.y,2);gain(6+Math.round(e.mh*.35))}}
function gain(x){H.xp+=x;const need=()=>28+H.lv*22;while(H.xp>=need()){H.xp-=need();H.lv++;H.atk+=1;H.mh+=4;H.hp=Math.min(H.mh,H.hp+20);G.q.push(levelUp)}hud()}
const nextXp=()=>28+H.lv*22;
function levelUp(){sfx.get();G.flash=.6;burst(H.x,H.y-12,60,['#ff6f91','#ffd23a','#5cf0ff','#8ad06a','#fff'],140);[0,4,7,12,16,19].forEach((n,i)=>tone(note(523,n),.3,'square',.05,i*.08));const A=[['ちから','攻撃 +3',()=>H.atk+=3],['いのち','最大体力 +18',()=>{H.mh+=18;H.hp+=18}],['ことだま','最大MP +8',()=>{H.mm+=8;H.mp+=8}],['はやあし','歩く速さアップ',()=>H.spd=Math.min(110,H.spd+9)],['まもり','うけるダメージ -1',()=>H.df+=1],['ひらめき','詠唱ゲージが たまりやすい',()=>H.lucky+=.25]].sort(()=>Math.random()-.5).slice(0,3);
 choice('レベルアップ！！ レベル '+H.lv,'ほしい力を えらぼう',A.map(([w,d,f])=>[w,d,()=>{f();play();hud();save()}]))}
/* ボスの動き */
function bossW(b){b.w=b.k==='king'&&b.hp>b.mh*.5?pick(2):pick(b.t);b.vis=G.t}
function bossDown(b){if(b.dead)return;b.dead=1;G.sh=[];G.en=[];G.buf='';burst(b.x,b.y-20,70,['#ff6f91','#ffd23a','#5cf0ff','#fff']);G.flash=.6;G.shake=.8;sfx.big();
 if(b.k==='king'){H.f.king0=1;say([['ナナシ','まだだ…… 名前のない わたしは、だれにも たおせない！'],['','かけらが光りだした！ 4つの文字を ならべかえて、{魔王|まおう}の 本当の名前を 打とう。']],()=>trueName(b));return}
 H.f[b.k]=1;G.boss=null;paint(b.x,b.y,9);H.hp=H.mh;H.mp=H.mm;
 const g={toad:['moero','と'],golem:['kudake','も'],queen:['todoro','し']}[b.k];if(!g){bossRew(b);gain(60+b.mh*.3);save();return}H.sp.push(g[0]);H.kk.push(g[1]);G.q.push(()=>{sfx.get();say([['',`言葉「${SPELL[g[0]].w}」を おぼえた！（${SPELL[g[0]].d}）`],['',`名前のかけら「${g[1]}」を 手に入れた。（${H.kk.length} / 4）`]])});gain(60+b.mh*.3);save()}
function trueName(b){challenge({t:'魔王の 本当の名前は？',s:'かけら： し ・ と ・ び ・ も　／　ヒント：夜道を てらす 小さなあかり',words:[['？？？？','ともしび']],time:0,hide:1,end(){b.s='tomo';b.free=1;paintAll(b.x,b.y);G.flash=1;sfx.big();H.f.king=1;H.f.clear=1;play();setTimeout(()=>say(TALK.end,ending),1800)}})}
function ending(){G.boss=null;H.f.clear=1;save();const a=Math.round(H.keys/Math.max(1,H.keys+H.miss)*100),k=kpm(),r=k>=240&&a>=95?'ことだまの{神|かみ}':k>=160&&a>=90?'ことだまの{達人|たつじん}':k>=90?'ことだまの{使|つか}い手':'ことだまの たまご';
 choice('世界に 色がもどった',`<span style="font-size:22px">称号：${ruby(r)}</span><br>1分あたり ${k}打　正確さ ${a}%　最大コンボ ${H.top}<br>打った数 ${H.keys}　冒険時間 ${Math.floor(H.time/60)}分<br>さいごの いちげき：${H.f.rushN||0}語　${(H.f.rushN||0)>=15?'<b style="color:var(--gold)">かんぺきな けつまつ！ 魔王は 光に つつまれ、ほほえんだ。</b>':'（15語 以上で かんぺきな けつまつ）'}<br>クリア後：うら世界・闘技場・ずかんで やりこもう！`,[['旅をつづける','のこりの名前も さがしに行く',()=>{play();enter('village',12,16)}]])}
const kpm=()=>H.tt>1?Math.round(H.keys/H.tt*60):0;
/* ===== 文字入力の的 ===== */
const inView=(e,p=0)=>{const v=G.view;return v&&e.x>v.x-p&&e.x<v.x+v.w+p&&e.y>v.y-p&&e.y-10<v.y+v.h+p};
const foes=()=>{const l=G.en.filter(e=>inView(e,-4)&&dist(e,H)<170),b=G.boss;if(b&&b.on&&!b.dead)l.push(b);return l};
function targets(){ // 文字を打つのは 戦いと 名前をよぶ時
 if(G.mode==='call')return G.call?[{w:G.call.o.w,fn:callDone}]:[];
 if(G.mode==='play'&&H.ride){if(!G.vw)G.vw=pick(0);return[{w:G.vw,fn:()=>{G.boost=4;G.vw=pick(0);sfx.ok(4);burst(H.x,H.y-10,12,['#5cf0ff','#fff'])}}]}
 if(G.mode==='battle')return Battle.targets();
 if(G.mode==='chal'){const c=G.cl;return c&&!c.over?[{w:c.words[c.i][1],fn:()=>chalNext()}]:[]}
 if(G.mode==='chant')return[{w:G.ct.w,fn:()=>chantHit()}];
 if(G.mode!=='play')return[];
 const out=[],add=t=>{if(t.w&&!out.some(o=>pre(o.w,t.w)))out.push(t)},near=(a,b)=>dist(a,H)-dist(b,H),fo=foes();
 G.sh.filter(s=>inView(s)).sort(near).forEach(s=>add({w:s.w,o:s,fn:()=>{const w=s.w;G.sh=G.sh.filter(x=>x!==s);fire(s.src.dead?{x:s.x,y:s.y,dummy:1}:s.src,w,e=>{if(!e.dummy)damage(e,power(w)*.8)});burst(s.x,s.y,10,['#fff','#5cf0ff'])}}));
 const b=G.boss;if(b&&b.on&&!b.dead){b.parts.forEach(p=>add({w:p.w,o:p,fn:()=>{b.parts=b.parts.filter(x=>x!==p);fire(p,p.w,()=>burst(p.x,p.y,16,['#b59a82','#fff']));if(!b.parts.length){b.open=[20,15,10][H.diff];bossW(b)}}}));if(b.w)add({w:b.w,o:b,fn:()=>hitWord(b)})}
 fo.filter(e=>!e.boss).sort(near).forEach(e=>add({w:e.w,o:e,fn:()=>hitWord(e)}));
 if(fo.length)H.sp.forEach(k=>{if(k!=='hashi'&&H.mp>=SPELL[k].mp)add({w:SPELL[k].w,sp:k,fn:()=>cast(k)})});
 return out}
/* 歩いている時は Space ひとつで 調べる・話す・開ける */
function act(o){const d=isD(o);
 if(o.k==='gate'){if(d)return null;if(o.riddle)return o.lead?{lab:'ことばの とびら',fn:()=>riddle(()=>{openGate(o);sfx.big();toast('とびらが ひらいた！')},1)}:null;if(o.door)return{lab:'しょくだい '+G.m.o.filter(x=>x.k==='candle'&&isD(x)).length+' / 3',info:1};
  if(o.lock)return H.kk.includes('び')?{lab:'封印を とく',fn:()=>{openGate(o);sfx.big();G.shake=.5;toast('封印が とけた！')}}:{lab:'かけらが 足りない',info:1};
  return has(o.spell)?{lab:'「'+SPELL[o.spell].w+'」',fn:()=>{say1(SPELL[o.spell].w,o);sfx.spell();openGate(o)}}:{lab:'この言葉は まだ知らない',info:1}}
 if(o.k==='candle')return d?null:{lab:'火をともす',fn:()=>callName(o,()=>light(o))};
 if(o.k==='loc')return null;
 if(o.k==='stairs'){if(o.need&&!H.f[o.need])return null;return{lab:o.to==='@up'?'うら世界を 出る':o.abn?'おくへ すすむ':o.dn?'おりる':'のぼる',fn:()=>useStairs(o)}}
 if(o.k==='ride'){if(!d)return{lab:'名前をよぶ',fn:()=>callName(o,()=>{if(o.n==='bird')say(TALK.bird)})};return{lab:'のる',fn:()=>board(o)}}
 if(o.k==='chest')return d?null:{lab:'あける',fn:()=>openChest(o)};
 if(o.k==='statue')return{lab:'いのる',fn:()=>{H.hp=H.mh;H.mp=H.mm;(H.pets||[]).forEach(p=>p.hp=p.mh);sfx.get();burst(o.x,o.y-14,30,['#5cc8ff','#fff']);toast('全回復！ ここまでを 記録した');hud();save()}};
 if(o.k==='npc')return{lab:d?'はなす':'名前をよぶ',fn:()=>{G.dir=Math.abs(o.x-H.x)>Math.abs(o.y-H.y)?(o.x>H.x?'r':'l'):o.y>H.y?'d':'u';if(!d)callName(o,()=>{if(G.mode==='play')talk(o)});else talk(o)}};
 return d?null:{lab:'名前をよぶ',fn:()=>callName(o)}}
function callName(o,cb){G.dir=Math.abs(o.x-H.x)>Math.abs(o.y-H.y)?(o.x>H.x?'r':'l'):o.y>H.y?'d':'u';for(const k in K)K[k]=0;G.mode='call';G.call={o,cb,t:0,sh:0,n:0};G.buf='';G.lockT=.2;tone(392,.5,'triangle',.05);tone(587,.6,'triangle',.04,.12)}
function callDone(){const{o,cb}=G.call;G.call=null;G.mode='play';restore(o,cb)}
function callKey(){const c=G.call,g=guide(c.o.w,G.buf);if(g.n>c.n){for(let i=c.n;i<g.n;i++)G.pt.push({k:'ltr',c:c.o.w[i],x:H.x,y:H.y-24,e:{x:c.o.x,y:c.o.y-6},d:-.04*(i-c.n),l:0});burst(c.o.x,c.o.y-10,6,['#ffd25e','#fff','#5cf0ff'],40);c.n=g.n}}
function nearest(){let b=null,bd=1e9;if(G.m&&H.ride!=='bird')for(const o of G.m.o){if(o.hide)continue;const r=o.k==='house'?54:o.k==='gate'?30:29,d=o.k==='house'?Math.hypot(Math.max(0,Math.abs(o.x-H.x)-30),o.y-H.y)+20:dist(o,H);if(d>r||d>=bd)continue;const a=act(o);if(a){b={o,...a};bd=d}}return b}
function interact(){const n=nearest();if(n&&n.fn){G.buf='';n.fn();hud();return true}if(n){sfx.miss();return true}return false}
const say1=(w,o)=>{fire({x:o.x,y:o.y-8},w,null)};
function light(o){H.done[o.id]=1;paint(o.x,o.y,5);burst(o.x,o.y-20,20,['#ff6a1f','#ffb03a','#fff3b0']);if(G.m.o.filter(x=>x.k==='candle').every(isD)){openGate(G.m.o.find(x=>x.door));toast('どこかで とびらが 開いた！')}save()}
function hitWord(e){const w=e.w,p=power(w),c=G.combo;e.w=e.boss?'':pick(e.t);if(e.boss)setTimeout(()=>{if(!e.dead&&!e.parts.length)bossW(e)},350);fire(e,w,()=>damage(e,p,c>=10))}
function restore(o,cb){H.done[o.id]=1;paint(o.x,o.y,radius(o));o.pop=.5;G.nm={s:o.w,x:o.x,y:o.y-(objSpr(o)?.h||20)-6,l:0};G.flash=.35;burst(o.x,o.y-10,40,['#ff6f91','#ffd23a','#5cf0ff','#8ad06a','#fff'],110);G.pt.push({k:'ring',x:o.x,y:o.y-6,l:0,c:'#ffd25e',r:radius(o)*16},{k:'ring',x:o.x,y:o.y-6,l:-.12,c:'#fff',r:radius(o)*11});[0,2,4,7,9,12,14].forEach((n,i)=>tone(note(523,n),.35,'triangle',.07,i*.06));cb&&setTimeout(cb,1100);H.hp=Math.min(H.mh,H.hp+3);gain(9);
 if(pct()>=100&&!H.f['all'+H.map]){H.f['all'+H.map]=1;G.q.push(()=>{paintAll(H.x,H.y);G.en=[];sfx.big();H.atk+=2;say([['',JN[H.map]+'の 名前を すべて取りもどした！ 敵は もう現れない。（攻撃 +2）']])})}hud();save()}
function openGate(o){const sp0=o;H.done[o.g]=1;G.m.o.filter(x=>x.g===o.g).forEach(x=>{openTile(x);burst(x.x,x.y-8,14,['#ffd23a','#ff8a2a','#fff']);paint(x.x,x.y,3)});save()}
function cast(k){const s=SPELL[k];H.mp-=s.mp;sfx.spell();const P=H.atk*(1+H.lv*.05);
 const area=(r,d)=>{const l=[...G.en,...(G.boss&&G.boss.on&&!G.boss.dead&&!G.boss.parts.length?[G.boss]:[])].filter(e=>dist(e,H)<r);l.forEach(e=>damage(e,d,1))};
 if(k==='iyase'){H.hp=Math.min(H.mh,H.hp+Math.round(H.mh*.45));burst(H.x,H.y-8,26,['#8ad06a','#fff'])}
 if(k==='moero'){G.light=14;G.pt.push({k:'ring',x:H.x,y:H.y,l:0,c:'#ff8a2a',r:72});burst(H.x,H.y,40,['#ff6a1f','#ffb03a','#fff3b0'],110);area(72,P*1.5);}
 if(k==='kudake'){G.shake=.4;G.pt.push({k:'ring',x:H.x,y:H.y,l:0,c:'#c0b8d4',r:56});area(58,P*3)}
 if(k==='todoro'){G.flash=.5;G.shake=.5;sfx.big();G.en.slice().concat(G.boss&&G.boss.on&&!G.boss.dead&&!G.boss.parts.length?[G.boss]:[]).filter(e=>inView(e)).forEach(e=>{G.pt.push({k:'bolt',x:e.x,y:e.y,l:0});damage(e,P*2.6,1)})}
 hud()}
function openChest(o){if(o.get!=='bi'&&!o.solved){riddle(()=>{o.solved=1;openChest(o)});return}H.done[o.id]=1;paint(o.x,o.y,4);burst(o.x,o.y-10,24,['#ffd25e','#fff']);sfx.get();save();
 if(o.get==='bi'){H.kk.push('び');say([['','名前のかけら「び」を 手に入れた！（'+H.kk.length+' / 4）']]);return}
 got(o.get,play)}
function got(id,back){H.bag.push(id);const e=EQ[id];say([['',`「${e.n}」を 手に入れた！（${eqDesc(id)}）`]],()=>choice('そうびする？',`${SLOT[e.s]}：${EQ[H.eq[e.s]]?.n||'なし'}　→　${e.n}`,[['そうびする',eqDesc(id),()=>{equip(e.s,id);sfx.ok(4);back()}],['あとで','メニューの「そうび」で つけかえられる',()=>{back()}]]))}
function equip(s,id){const old=H.eq[s];const ap=(i,m)=>{const e=EQ[i];if(!e)return;for(const k in STAT)if(e[k])H[k]=(H[k]||0)+e[k]*m};ap(old,-1);ap(id,1);H.eq[s]=id;H.hp=Math.min(H.hp,H.mh);H.mp=Math.min(H.mp,H.mm);hud();save()}
function eqMenu(){choice('そうび',`攻撃 ${H.atk}　守り ${H.df}　体力 ${H.mh}　MP ${H.mm}　所持金 ${H.gold}G`,[...Object.keys(SLOT).map(s=>[SLOT[s],EQ[H.eq[s]]?.n||'なし',()=>slot(s)]),['もどる','メニューへ',()=>{G.mode='play';pause()}]])}
function slot(s){const l=[...new Set(H.bag)].filter(i=>EQ[i].s===s);choice(SLOT[s]+'を えらぶ','',[...l.map(i=>[EQ[i].n+(H.eq[s]===i?' ★':''),eqDesc(i),()=>{equip(s,i);sfx.ok(4);eqMenu()}]),...(s==='x'&&H.eq.x?[['はずす','かざりを はずす',()=>{equip('x',null);eqMenu()}]]:[]),['もどる','',eqMenu]])}
function shop(list,who){choice(who,`所持金 ${H.gold}G`,[...list.map(i=>[EQ[i].n+(H.bag.includes(i)?' ✓':''),`${EQ[i].p}G　${eqDesc(i)}`,()=>{if(H.gold<EQ[i].p){sfx.miss();toast('ゴールドが たりない');shop(list,who);return}H.gold-=EQ[i].p;sfx.get();play();got(i,()=>shop(list,who))}]),['やめる','',play]])}
function talk(o){const f=H.f,n=o.n;if(QUEST[n]&&!f['q'+n]&&isD(o)&&G.qskip!==n){quest(n,o);return}G.qskip=null;
 if(n==='elder'){if(f.clear&&f.elder)say([['ちょうろう','村の 北西に「うら世界」への 入口が ひらいた。30かいの おくに、ことだまの化身が いるそうじゃ。'],['ちょうろう','村の 闘技場や、メニューの「ずかん」でも 腕を みがくがよい。']]);else if(!f.elder)say(TALK.elder,()=>{f.elder=1;H.sp.push('iyase','hashi');sfx.get();toast('「はしよかかれ」「いやせ」を おぼえた');hud();save()});else say(TALK.elder2)}
 else if(n==='hana')say(f.msg===2?TALK.hana3:f.msg?TALK.hana2:TALK.hana,()=>{f.msg=f.msg||1});
 else if(n==='ban'){if(f.msg===1)choice('はなからの 伝言','何と 伝える？',[['「おふろがわいたよ」','',()=>{play();f.msg=2;H.mh+=10;H.hp=H.mh;sfx.get();say([['ばんぞう','おお、風呂か！ ありがとうよ。'],['','お礼に 最大体力が 10 ふえた！']]);hud();save()}],['「ごはんがたけたよ」','',ngB],['「おちゃがはいったよ」','',ngB]].sort(()=>Math.random()-.5));else say(f.msg===2?TALK.ban2:TALK.ban)}
 else if(n==='kaji')say(TALK.kaji,smith);
 else if(n==='arena')say([['うけつけ','ようこそ タイピング闘技場へ！ ランクを あげて メダルを あつめよう。']],arena);
 else if(n==='shop'||n==='shop2')say(TALK[n],()=>shop(n==='shop'?SHOP1:SHOP2,n==='shop'?'どうぐや':'ぎょうしょうにん'));
 else if(n==='sensei')choice('すみ相手の けいこ','わらにんぎょう 3体と 戦って 打つ練習ができる'+(H.bestT?'　最速 '+H.bestT.toFixed(1)+'秒':''),[['やってみる','体力は 減らない',train],['苦手キー修行','よく ミスする キーを 特訓',weakTrain],['やめておく','',play]]);
 else say(TALK[o.tk])}
const ngB=()=>{play();say([['ばんぞう','うーん、そんな用だったかのう？ はなに もう一度 聞いてきてくれ。']])};
function train(){play();Battle.start({group:['slime','slime','bat'],practice:1})}
function trainEnd(){const t=G.tr.t;const nw=!H.bestT||t<H.bestT;G.tr=null;H.bestT=nw?t:H.bestT;let m=t.toFixed(1)+'秒！'+(nw?' 新記録だ。':'');if(!H.f.dojo){H.f.dojo=1;H.atk+=3;m+=' みごと！ 攻撃が 3 上がった！'}G.q.push(()=>{say([['しはん',m]]);save()})}
/* 詠唱 */
const CH=100;
function chant(){if(G.mode!=='battle'||H.ch<CH||!Battle.on()||Battle.dbg().over)return;H.ch=0;G.buf='';const c=rand(CHANT);G.ct={d:c[0],w:c[1],t:[26,16,11][H.diff],mx:[26,16,11][H.diff],s:performance.now()};G.mode='chant';sfx.spell();panel(`<div class="box big chant" id="pn"></div>`);drawPanel()}
function endChant(){if(!Battle.on()){play();return}G.mode='battle';$('md').hidden=true;G.buf='';G.lockT=.2;Battle.render()}
function chantHit(){const c=G.ct,q=c.t/c.mx;sfx.big();endChant();Battle.chant(q)}
/* ===== パネル ===== */
function panel(h,cl=''){$('toast').hidden=true;const m=$('md');m.hidden=false;m.className=cl;m.innerHTML=h}
function play(){G.mode='play';G.ch=null;G.cl=null;$('md').hidden=true;$('dl').hidden=true;G.buf='';G.lockT=.25;hud()}
function choice(t,s,cs,cl=''){G.mode=cl==='ti'?'title':'choice';G.ch=cs;G.sel=0;G.buf='';G.lockT=.35;for(const k in K)K[k]=0;panel(`<div class="box">${t?`<h2>${ruby(t)}</h2>`:''}${s?`<p>${s.includes('<')?s:ruby(s)}</p>`:''}<div class="cs">${cs.map((c,i)=>`<button id="c${i}"><span class="w">${ruby(c[0])}</span><small>${ruby(c[1]).replace(/&lt;br&gt;/g,'<br>')}</small></button>`).join('')}</div><p class="hint">矢印キーで えらんで Space で 決定</p></div>`,cl);cs.forEach((c,i)=>{$('c'+i).onclick=()=>{audio();sfx.ok(2);c[2]()};$('c'+i).onmouseenter=()=>{G.sel=i;drawPanel()}});drawPanel()}
const pickSel=()=>{if(G.lockT>0)return;sfx.ok(2);G.ch[G.sel][2]()};
const word=(w,buf,d,hide)=>{const g=guide(w,buf);return`<div class="w">${d||`<i>${w.slice(0,g.n)}</i>${w.slice(g.n)}`}</div>${hide?`<span class="r"><i>${esc(g.done)||'&nbsp;'}</i></span>`:opt.guide||G.mode==='title'?`<span class="r"><i>${g.done}</i>${g.rest}</span>`:`<span class="r"><i>${g.done||'&nbsp;'}</i></span>`}`};
function drawPanel(){
 const cu=()=>{const c=document.querySelector('.cut');if(c&&!c.firstChild)c.append(face('hero'))};queueMicrotask(cu);
 if(G.ch)G.ch.forEach((c,i)=>{const b=$('c'+i);if(b)b.className=i===G.sel?'on':''});
 const p=$('pn');if(!p)return;
 if(G.mode==='chant'){const c=G.ct;p.innerHTML=`<div class="cut"></div><h2>詠唱</h2><p>${c.d}</p>${word(c.w,G.buf)}<div class="bar"><i id="tm" style="background:var(--gold);transition:none"></i></div>`}
 if(G.mode==='chal'&&G.cl){const c=G.cl,w=c.words[c.i];p.innerHTML=`<h2>${ruby(c.t)}</h2><p>${ruby(c.s)}${c.score?`<br><span style="font-size:24px;color:var(--gold)">${c.i} 語</span>`:c.words.length>1?`　${c.i+1} / ${c.words.length}`:''}</p>${c.hide?word(w[1],G.buf,[...w[1]].map((k,i)=>i<guide(w[1],G.buf).n?`<i>${k}</i>`:c.hint>i?k:'□').join(''),1):(w[0]!==w[1]?`<p>${w[0]}</p>`:'')+word(w[1],G.buf)}${c.time?`<div class="bar"><i id="tm" style="background:var(--gold);transition:none"></i></div>`:''}`}}
function challenge(c){G.mode='chal';G.ch=null;G.cl={i:0,left:c.time,hint:0,age:0,...c};G.buf='';G.lockT=.45;panel('<div class="box big" id="pn"></div>');drawPanel()}
function chalNext(){const c=G.cl;c.i++;sfx.ok(c.i);if(c.i>=c.words.length){c.over=1;c.end(true,c)}else drawPanel()}
let dq=[],dcb=null;
function say(l,cb){dq=l.slice();dcb=cb;G.mode='talk';G.buf='';G.lockT=.25;$('md').hidden=true;nextTalk(true)}
const WHO={'ちょうろう':'elder','ちょうろうの声':'elder','はな':'hana','ばんぞう':'ban','しはん':'sensei','ゆうた':'yuu','きこり':'ban','こうふ':'miner','たびびと':'trav','しろもり':'maid','どうぐや':'shop','かじや':'kaji','うけつけ':'trav','ぎょうしょうにん':'shop2','ナナシ':'#king','ともしび':'#tomo','森の主 オオガマ':'#toad','巨岩のゴーレム':'#golem','氷の女王':'#queen','魔王 ナナシ':'#king'};
function face(k){const s=k[0]==='#'?S[k.slice(1)][0].c:PT[k],c=cnv(64,72),x=c.getContext('2d');x.drawImage(s,(64-s.width)/2|0,k[0]==='#'?Math.max(4,(72-s.height)/2)|0:0);return c}
function nextTalk(f){if(!f&&G.lockT>0)return;if(!dq.length){const c=dcb;dcb=null;play();c&&c();return}const[n,t]=dq.shift();$('dl').hidden=false;$('dl').innerHTML=`<div class="pf"></div><div><b>${ruby(n)}</b><p>${ruby(t)}</p></div><span>▼</span>`;$('dl').classList.toggle('nop',!n);if(n&&WHO[n])$('dl').firstChild.append(face(WHO[n]));tone(660,.04,'square',.03)}
$('dl').onclick=()=>nextTalk();
let toT;function toast(s){const e=$('toast');e.innerHTML=ruby(s);e.hidden=false;clearTimeout(toT);toT=setTimeout(()=>e.hidden=true,2400)}
function pause(){if(G.mode!=='play')return;const k=kpm(),a=Math.round(H.keys/Math.max(1,H.keys+H.miss)*100);choice('ひとやすみ',`1分あたり ${k}打　正確さ ${a}%　最大コンボ ${H.top}<br>名前のかけら：${H.kk.join('・')||'なし'}（${H.kk.length} / 4）　攻撃 ${H.atk}`,[['もどる','冒険に もどる（Esc）',play],['そうび',`所持金 ${H.gold}G`,eqMenu],['なかま',`${(H.pets||[]).length}ひき`,petMenu],['そざい','あつめた そざい',matMenu],['ずかん','まもの・じっせき',dexMenu],['ちず','ことのは大陸の 地図',worldMap],...(has('iyase')&&!foes().length?[['いやせ',`MP6で 体力回復　今 ${Math.ceil(H.hp)}/${H.mh}`,()=>{if(H.mp>=6&&H.hp<H.mh){H.mp-=6;H.hp=Math.min(H.mh,H.hp+Math.round(H.mh*.45));sfx.spell();hud()}back()}]]:[]),['音',vol?'今：オン':'今：オフ',()=>{vol=vol?0:1;back()}],['ローマ字の表示','今：'+(opt.guide?'オン':'オフ（戦いの ごほうび +30%）'),()=>{opt.guide=!opt.guide;back()}],['つづり','今：'+(opt.kun?'si / ti / tu':'shi / chi / tsu'),()=>{opt.kun=!opt.kun;kunrei=opt.kun;back()}],['難しさ','今：'+['やさしい','ふつう','達人'][H.diff],()=>{H.diff=(H.diff+1)%3;back()}],['タイトルへ','セーブして 終わる',()=>{save();title()}]])}
const back=()=>{const s=G.sel;store(KEY+'-opt',{...opt,vol});G.mode='play';pause();G.sel=s;drawPanel()};
function goal(){const f=H.f,m=G.m,o=(k,n)=>m.o.find(x=>x.k===k&&(!n||x.n===n)),ex=()=>m.ex[0]&&{x:(m.ex[0][0]+m.ex[0][2])/2*T+8,y:(m.ex[0][1]+m.ex[0][3])/2*T+8},bp=m.boss&&{x:m.boss.x*T,y:m.boss.y*T},g=s=>m.o.find(x=>x.g===s&&x.lead),lc=k=>({x:LOC[k].x*T+8,y:LOC[k].y*T+8}),upst=()=>m.o.find(x=>x.k==='stairs'&&!x.dn&&x.to!=='@up'&&!(x.need&&!f[x.need]));
 if(m.name==='abyss'){const dr=m.o.find(o=>o.riddle&&o.lead&&!isD(o));if(dr)return['ことばの とびらを ひらこう',dr];if(m.br&&!H.done[m.br.id])return['つり橋を わたろう',{x:m.br.x0*T+8,y:m.br.y*T}];const b=m.boss;return b&&!f[b.k]?[BK[b.k].n+'を たおそう',bp]:['おくへ すすもう（さいこう B'+(f.abBest||1)+'）',upst()]}
 if(f.clear)return['うら世界・闘技場・ずかんで やりこもう'];
 const BOSSES=[['forest','toad','森の主',0],['cave','golem','洞窟のゴーレム',0],['swamp','gama2','ぬまの大ガマ王',0],['snow','queen','雪原の女王',1],['desert','sphinx','砂の巨像',1],['volcano','dragon','ほのおの竜',1],['sky','skyd','てんくうの竜',2]];
 const left=BOSSES.filter(x=>!f[x[1]]),done=7-left.length,near=L=>L.slice().sort((a,b)=>dist(lc(a[0]),H)-dist(lc(b[0]),H))[0];
 if(m.name==='field'){if(!f.elder)return['よみの村へ 行こう',lc('village')];
  const ship=o('ride','ship'),bird=o('ride','bird'),walk=left.filter(x=>x[3]===0);
  if(walk.length&&!H.ride){const n=near(walk);return[n[2]+'を たおそう（'+done+'/7）',lc(n[0])]}
  if(!isD(bird)){if(!H.ride&&dist(bird,H)<10*T)return['風の鳥の 名前を よぼう',bird];if(!isD(ship))return['南の浜の 船に 名前を あたえよう',ship];return H.ride==='ship'?['西の小島へ 船で行こう',bird]:['船で 海へ 出よう',ship]}
  if(left.length){if(H.ride==='bird'){const n=near(left);return[LOC[n[0]].n+'へ 飛ぼう（'+done+'/7）',lc(n[0])]}const n2=left.find(x=>x[3]<2&&dist(lc(x[0]),H)<14*T)||left.find(x=>dist(lc(x[0]),H)<5*T);if(n2)return[LOC[n2[0]].n+'へ 入ろう',lc(n2[0])];return['風の鳥に のって 次の 場所へ（'+done+'/7）',bird]}
  return[castleOK()?'名無しの城へ（山に かこまれている）':'かけらと 宝玉を 集めよう',H.ride==='bird'||dist(lc('castle'),H)<5*T?lc('castle'):bird]}
 if(m.name==='village')return!f.elder?['村の長老の 名前をよぼう',o('npc','elder')]:!H.done['village:bridge']?['川に 橋をかけよう',g('village:bridge')]:['村を 出て 大陸へ',ex()];
 if(m.name==='cave'){const c=m.o.find(x=>x.k==='candle'&&!isD(x));if(c&&!f.golem)return['しょくだいに 火をともそう',c]}
 if(m.name==='castle')return!H.kk.includes('び')?['「び」の かけらを さがそう',m.o.find(x=>x.get==='bi')]:!H.done['castle:g12_16']?['封印の とびらを 開けよう',g('castle:g12_16')]:!f.dkB?['やみの騎士団長を たおそう',bp]:['かいだんを のぼって 玉座の間へ',upst()];
 if((m.name==='sky1'||m.name==='sky2')&&!f.skyd){const dr=m.o.find(o=>o.riddle&&o.lead&&!isD(o));if(dr)return['ことばの とびらを ひらこう',dr];if(m.br&&!H.done[m.br.id])return['つり橋を わたろう',{x:m.br.x0*T+8,y:m.br.y*T}]}
 if(m.name==='sky1'||m.name==='sky2')return f.skyd?['塔を おりよう',m.o.find(x=>x.dn)||ex()]:['かいだんを のぼろう',upst()];
 if(m.name==='sky3'||m.name==='castle2'){const b=m.boss;if(b&&!f[b.k])return[BK[b.k].n+'を たおそう',bp];return['かいだんを おりよう',m.o.find(x=>x.dn)]}
 const b=m.boss;if(b&&!f[b.k]){const dr=m.o.find(o=>o.riddle&&o.lead&&!isD(o));if(dr)return['ことばの とびらを ひらこう',dr];if(m.br&&!H.done[m.br.id])return['つり橋を わたろう',{x:m.br.x0*T+8,y:m.br.y*T}]}return b&&!f[b.k]?[BK[b.k].n+'を たおそう',bp]:['大陸へ もどろう',ex()]}
/* ===== HUD ===== */
function hud(){if(!G.m||G.mode==='title')return;$('lv').textContent=`レベル${H.lv}　体力 ${Math.ceil(H.hp)}/${H.mh}`;$('hpb').style.width=H.hp/H.mh*100+'%';$('mpt').textContent=`MP ${Math.floor(H.mp)}/${H.mm}`;$('mpb').style.width=H.mp/H.mm*100+'%';$('xpb').style.width=H.xp/nextXp()*100+'%';
 $('ar').innerHTML=`<b>${JN[H.map]}</b>　${H.map==='field'?'かけら '+H.kk.length+'/4':'色 '+pct()+'%'}<br>${ruby(goal()[0])}`;
 $('low').classList.toggle('peace',!foes().length);$('sp').innerHTML=H.sp.filter(k=>k!=='hashi').map(k=>{const s=SPELL[k],on=G.buf&&run(s.w,G.buf).length,g=guide(s.w,on?G.buf:'');return`<div class="box ${H.mp<s.mp?'no':''}" title="${s.d}"><i style="font-style:normal;color:var(--red)">${s.w.slice(0,g.n)}</i>${s.w.slice(g.n)} <small style="display:inline">MP${s.mp}</small></div>`}).join('');
 $('cht').textContent=H.ch>=CH?'Enterで 詠唱！':'詠唱ゲージ';$('chb').style.width=Math.min(100,H.ch/CH*100)+'%';$('ch').classList.toggle('ok',H.ch>=CH);
 $('bs').hidden=true;$('cb').textContent=G.combo>1?G.combo+' コンボ':'';const b=G.boss;$('bs').hidden=!(b&&b.on);if(b&&b.on){$('bn').textContent=b.n;$('bh').style.width=Math.max(0,b.hp/b.mh*100)+'%'}}
/* ===== キー入力 ===== */
const K={};
function audio(){if(!AC)try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}if(AC&&AC.state==='suspended')AC.resume()}
function letter(k){audio();if(G.lockT>0)return;const now=performance.now();if(k==='n'&&now<G.swallow){G.swallow=0;return}
 const tg=targets();if(!tg.length)return;let alive=tg.filter(t=>run(t.w,G.buf+k).length);
 if(!alive.length&&G.buf&&!tg.some(t=>run(t.w,G.buf).length)){G.buf='';alive=tg.filter(t=>run(t.w,k).length)}
 if(!alive.length){H.miss++;G.miss2++;sfx.miss();if(G.mode==='battle'||G.mode==='chal'){const t0=tg.find(t=>G.buf&&run(t.w,G.buf).length)||tg[0];const ex=t0&&guide(t0.w,run(t0.w,G.buf).length?G.buf:'').rest[0];if(ex){H.mk=H.mk||{};H.mk[ex]=(H.mk[ex]||0)+1}}if(G.mode==='call'&&G.call)G.call.sh=.25;if(G.mode==='chal'&&G.cl&&G.cl.nomiss&&!G.cl.over){G.cl.over=1;G.cl.end(true,G.cl);ui();return}if(G.mode==='battle'){G.combo=Math.floor(G.combo/2);G.bad=.2;Battle.miss()}else G.bad=.2;if(G.miss2>=3&&(G.mode==='battle'||G.ch))G.buf='';ui();return}
 if(!G.buf)G.lastStart=now;else H.tt+=Math.min(2,(now-G.lastKey)/1000);G.lastKey=now;
 G.buf+=k;G.miss2=0;H.keys++;sfx.key(G.mode==='battle'?G.buf.length+Math.min(G.combo,20):G.buf.length);if(G.mode==='battle')Battle.key();if(G.mode==='call')callKey();if(G.mode==='battle')H.ch=Math.min(CH,H.ch+(1+H.lucky)*(H.sk&&H.sk.nr?1.5:1));if(G.mode==='battle'||G.mode==='chal'){H.kc=H.kc||{};H.kc[k]=(H.kc[k]||0)+1}
 const d=alive.find(t=>isDone(t.w,run(t.w,G.buf)));
 if(d){if(d.w.endsWith('ん')&&G.buf.at(-1)==='n'&&G.buf.at(-2)!=='n')G.swallow=now+200;
  if(G.mode==='battle'){G.combo++;H.top=Math.max(H.top,G.combo);H.mp=Math.min(H.mm,H.mp+1);d.fn&&0}
  const f=d.fn;const w=G.buf;f&&f();G.buf=G.buf===w?'':G.buf;Battle.render()}
 ui()}
const ui=()=>{hud();drawPanel()};
function arrow(a,rep){if(G.mode==='make'){Mk.arrow(a);return}if(G.ch){const n=G.ch.length;G.sel=(G.sel+(a==='ArrowRight'||a==='ArrowDown'?1:n-1))%n;tone(520,.03,'square',.03);drawPanel()}else K[a]=1}
function okKey(enter,rep){audio();if(G.mode==='play'&&H.ride==='bird'&&!rep&&G.lockT<=0){land();return}if(G.mode==='call'){G.buf='';return}if(G.mode==='make'){if(!rep)Mk.ok();return}if(G.mode==='battle'){if(rep)return;if(enter&&H.ch>=CH)chant();else Battle.ok();return}if(G.mode==='op'){if(!rep)Op.end();return}if(G.mode==='talk'){if(!rep)nextTalk();return}if(G.ch){if(!rep)pickSel();return}if(G.mode!=='play')return;if(enter&&H.ch>=CH&&foes().length){chant();return}if(rep||G.lockT>0)return;if(!interact()){G.buf='';ui()}}
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;const ar=e.key.startsWith('Arrow')?e.key:/^Arrow/.test(e.code)?e.code:'';if(ar){e.preventDefault();arrow(ar,e.repeat);return}
 let k=e.key;if(e.code&&/^Key[A-Z]$/.test(e.code)&&!/^[a-zA-Z]$/.test(k))k=e.code[3];if(k==='ー'||(e.code==='Minus'&&k.length!==1))k='-';
 if(k==='Escape'){if(G.mode==='call'){G.call=null;G.buf='';play();return}if(G.mode==='chal'&&G.cl&&G.cl.esc&&!G.cl.over){G.cl.over=1;G.cl=null;G.buf='';play();toast('また こんど');return}if(G.mode==='op')Op.end();else if(G.mode==='play')pause();else if(G.mode==='choice'&&G.ch[0][0]==='もどる')play();return}
 if(k===' '||k==='Enter'||e.code==='Space'||e.code==='Enter'){e.preventDefault();okKey(k==='Enter'||e.code==='Enter',e.repeat);return}
 if(k==='Backspace'||k==='Tab'){e.preventDefault();G.buf='';ui();return}
 if(/^[a-zA-Z-]$/.test(k)&&!e.repeat){e.preventDefault();letter(k.toLowerCase())}});
addEventListener('keyup',e=>{K[e.code||e.key]=0});addEventListener('blur',()=>{for(const k in K)K[k]=0});
$('ch').onclick=()=>{audio();chant();$('ch').blur()};$('mbtn').onclick=()=>{audio();pause();$('mbtn').blur()};
/* タッチ */
if(matchMedia('(pointer:coarse)').matches)document.body.classList.add('touch');
$('dp').innerHTML=['','ArrowUp','','ArrowLeft','A','ArrowRight','','ArrowDown',''].map(k=>k?`<button data-a="${k}" aria-label="${k}">${{ArrowUp:'↑',ArrowDown:'↓',ArrowLeft:'←',ArrowRight:'→',A:'A'}[k]}</button>`:'<span></span>').join('');
$('kb').innerHTML=['qwertyuiop','asdfghjkl-','zxcvbnm⌫'].map(r=>'<div>'+[...r].map(k=>`<button data-k="${k}">${k}</button>`).join('')+'</div>').join('');
$('tc').addEventListener('pointerdown',e=>{const b=e.target.closest('button');if(!b)return;e.preventDefault();if(b.dataset.a==='A')okKey(false);else if(b.dataset.a){arrow(b.dataset.a);const up=()=>{K[b.dataset.a]=0;removeEventListener('pointerup',up);removeEventListener('pointercancel',up)};addEventListener('pointerup',up);addEventListener('pointercancel',up)}else if(b.dataset.k==='⌫'){G.buf='';ui()}else letter(b.dataset.k)});
/* ===== 更新 ===== */
function txt(x,y,s,c){G.fl.push({x,y,s,c,l:0})}
function burst(x,y,n,cs,v=70){if(calm)n=n>>2;for(let i=0;i<n;i++){const a=Math.random()*6.28,s=Math.random()*v;G.pt.push({k:'p',x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-20,l:0,m:.4+Math.random()*.5,c:rand(cs)})}}
function update(dt){G.t+=dt;G.lockT-=dt;G.shake-=dt;G.flash-=dt*1.6;G.fade=Math.max(0,G.fade-dt*2);if(G.bad>0)G.bad-=dt;
 const ps=G.mode==='chant'?.12:1;
 G.fl=G.fl.filter(f=>(f.l+=dt,f.y-=dt*22,f.l<.8));if(G.m)for(const o of G.m.o)if(o.pop>0)o.pop-=dt;if(G.nm&&(G.nm.l+=dt)>2.2)G.nm=null;if(G.call){G.call.t+=dt;G.call.sh-=dt}
 G.pt=G.pt.filter(p=>{p.l+=dt;if(p.k==='p'){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=120*dt;return p.l<p.m}if(p.k==='fly'){p.x+=p.vx*dt;p.y+=p.vy*dt;return p.l<1.1}if(p.k==='ring')return p.l<.5;if(p.k==='bolt')return p.l<.35;
  if(p.k==='ltr'){p.d+=dt;if(p.d<0)return true;const ty=p.e.y-(p.e.boss?18:8),a=Math.atan2(ty-p.y,p.e.x-p.x),s=230*dt,d=Math.hypot(ty-p.y,p.e.x-p.x);if(d<=s+2||p.d>1.5){if(p.last&&p.cb)p.cb(p.e);return false}p.x+=Math.cos(a)*s;p.y+=Math.sin(a)*s;return true}return true});
 if(G.mode==='chal'&&G.cl&&!G.cl.over){const c=G.cl;c.age+=dt;if(c.hide){const h=Math.floor(Math.max(0,c.age-12)/7);if(h!==c.hint){c.hint=h;drawPanel()}}if(c.time){c.left-=dt;const b=$('tm');if(b)b.style.width=Math.max(0,c.left/c.time*100)+'%';if(c.left<=0){c.over=1;c.end(!!c.score,c)}}}
 if((G.mode==='battle'||G.mode==='chant')&&!Battle.on()){play()}
 if(G.mode==='chant'){const c=G.ct;c.t-=dt;const b=$('tm');if(b)b.style.width=c.t/c.mx*100+'%';if(c.t<=0){endChant();toast('詠唱 失敗……')}}
 if(Battle.on()){H.time+=dt;Battle.update(G.mode==='chant'?dt*.15:dt);return}
 if(G.mode!=='play'&&G.mode!=='chant')return;
 if(G.tr&&G.mode==='play'){G.tr.t+=dt;if(!G.en.length)trainEnd()}
 if(G.mode==='play'){const fo=foes().length>0;if(fo!==G.bt){G.bt=fo;if(!fo)G.buf='';else if(!H.f.tut){H.f.tut=1;toast('敵だ！ 頭の上の言葉を ローマ字で打て')}hud()}}
 G.sl-=dt;G.boost-=dt;
 H.time+=dt;G.inv-=dt;G.light-=dt;dt*=ps;
 if(G.mode==='play'&&G.q.length&&G.lockT<=0&&!G.pt.some(p=>p.k==='ltr')){G.q.shift()();return}
 let vx=(K.ArrowRight?1:0)-(K.ArrowLeft?1:0),vy=(K.ArrowDown?1:0)-(K.ArrowUp?1:0);
 if(vx||vy){const n=Math.hypot(vx,vy),ox=H.x,oy=H.y,q=H.spd*dt*(H.ride==='bird'?2.4:H.ride==='ship'?1.6:1)*(H.ride&&G.boost>0?1.9:1);move(H,vx/n*q,vy/n*q);if(n===1&&!H.ride&&H.x===ox&&H.y===oy){/* 角にひっかかったら すきまへ寄せる */for(const k of[1,-1]){const c=vx?!blocked(H.x+vx*9,H.y+k*8):!blocked(H.x+k*8,H.y+vy*9);if(c){vx?move(H,0,k*q*.8):move(H,k*q*.8,0);break}}}if(H.ride==='ship'&&H.x===ox&&H.y===oy){const nx=H.x+vx/n*12,ny=H.y+vy/n*12,tt=G.m.t[(ny/T|0)*G.m.w+(nx/T|0)];if(tt!==2&&tt!==3&&tt!==undefined){H.ship={x:H.x,y:H.y};H.ride=null;H.x=(nx/T|0)*T+8;H.y=(ny/T|0)*T+8;syncRide();sfx.ok(2)}}
 trailPush();if(G.m.br&&!H.ride&&bridgeCheck())return;G.steps=(G.steps||0)+Math.hypot(H.x-ox,H.y-oy);if(G.steps>(G.nextE||=rndE())&&encOK()){G.steps=0;G.nextE=rndE();encounter();return}G.an+=dt*9;G.dir=vx>0?'r':vx<0?'l':vy>0?'d':'u'}else G.an=0;
 const e0=G.m.ex.find(([a,b,c,d])=>{const x=H.x/T|0,y=H.y/T|0;return x>=a&&x<=c&&y>=b&&y<=d});if(e0){const l=Object.values(LOC).find(l=>l.area===H.map)||LOC.village;enter('field',l.x,l.y+1);return}
 if(H.map==='field'&&!H.ride){const tx=H.x/T|0,ty=H.y/T|0;for(const k in LOC){const l=LOC[k];if(l.post&&!H.f.clear)continue;if(l.x===tx&&l.y===ty){if(l.area==='abyss')H.abF=H.abCk||1;if(k==='castle'&&!castleOK()){H.y+=10;for(const kk in K)K[kk]=0;say([['','黒い {結界|けっかい}が 城を つつんでいる……'],['','名前のかけら（と・も・し）と、4つの 宝玉（すな・みず・ほのお・かぜ）を 集めれば、とけそうだ。　いま：かけら '+['と','も','し'].filter(k=>H.kk.includes(k)).length+'/3　宝玉 '+(H.orb||[]).length+'/4']]);return}const m0=build(l.area);enter(l.area,m0.start[0],m0.start[1]);return}}}
 G.spT=(G.spT||0)+dt;if(G.spT>13){G.spT=0;if(G.en.length<limit()&&!(G.boss&&G.boss.on))spawn()}
 const lock=G.buf?targets().find(t=>t.o&&run(t.w,G.buf).length):null;
 for(const e of G.en){e.t0+=dt;e.hit-=dt;e.st-=dt;const d=dist(e,H);if(d<150&&e.st<=0){const a=Math.atan2(H.y-e.y,H.x-e.x),s=e.sp*DF()*(lock&&lock.o===e?.5:1);let vx=Math.cos(a)*s,vy=Math.sin(a)*s;if(e.k==='bat')vy+=Math.sin(e.t0*5)*22;for(const o of G.en)if(o!==e){const q=dist(o,e);if(q<20&&q>0){vx+=(e.x-o.x)/q*12;vy+=(e.y-o.y)/q*12}}if(!(e.shot&&d<80))move(e,vx*dt,vy*dt,5,e.fly)}else if(e.st<=0)move(e,Math.sin(e.t0*.7+e.mh)*6*dt,Math.cos(e.t0*.5)*6*dt,5,e.fly);
  if(e.shot&&inView(e)&&(e.cd-=dt)<0){e.cd=e.shot/DF()+Math.random();if(G.sh.length<4)shoot(e)}
  if(d<13)hurt(e.d,e)}
 for(const s of G.sh){s.x+=s.vx*dt;s.y+=s.vy*dt;s.life-=dt;if(Math.hypot(s.x-H.x,s.y-H.y+6)<9){s.life=0;hurt(s.d,s)}}G.sh=G.sh.filter(s=>s.life>0);
 boss(dt)}
const rndE=()=>T*(13+Math.random()*16);
const tier=()=>H.map==='field'?(zone()?.lv||0):H.map==='abyss'?6+(H.abF||1)*.2:AREA_T[H.map]??Math.max(0,ORDER.indexOf(H.map));
function zone(){const x=H.x/T,y=H.y/T,F=G.m;if(!F||F.name!=='field')return null;const zz=F.z[(y|0)*F.w+(x|0)];if(Math.hypot(x-LOC.village.x,y-LOC.village.y)<7)return{bg:'village'};if(zz===3)return{hab:HAB.desert,lv:3.2,bg:'desert'};if(zz===4)return{hab:HAB.swamp,lv:3,bg:'swamp'};if(zz===5)return{hab:HAB.volcano,lv:4.2,bg:'volcano'};if(zz===6)return{bg:'sky'};if(zz===2)return{hab:HAB.castle,lv:3.5,bg:'castle'};if(zz===1)return{hab:HAB.snow,lv:3,bg:'snow'};if(x<13&&y<36)return{bg:'village'};if(y<36)return{hab:HAB.cave,lv:2,bg:'cave'};if(Math.hypot(x-LOC.forest.x,y-LOC.forest.y)<11)return{hab:HAB.forest,lv:1,bg:'forest'};return{hab:['slime','slime','bat'],lv:.4,bg:'village'}}
const castleOK=()=>castleOK2();
const encOK=()=>H.map!=='village'&&!H.ride&&(H.map!=='field'||zone()?.hab)&&!H.f.clear&&!H.f['all'+H.map]&&!G.q.length&&!(G.boss&&dist(G.boss,H)<120);
function encounter(){const h=H.map==='field'?zone().hab:HAB[H.map],a=tier(),n=1+(Math.random()<.5)+(a>=2&&Math.random()<.3)-(H.diff===0&&Math.random()<.5);sfx.big();Battle.start({group:[...Array(Math.max(1,n))].map(()=>rand(h))})}
function boss(dt){const b=G.boss;if(!b||b.dead)return;b.t0+=dt;if(!b.on&&G.mode==='play'&&dist(b,H)<62){b.on=1;G.buf='';for(const k in K)K[k]=0;const s={toad:'ゲコォ…… ことば、うまい。おまえの名前も くわせろ。',golem:'グゴゴ…… 岩の よろいを 先に こわさねば、わたしには とどかぬ。',queen:'静かになさい。言葉など、{凍|こお}って 消えればよいのです。',king:'よくきたな、言霊つかい。名前など あるから、失うのが こわいのだ。'}[b.k]||BOSSTALK[b.k]||'…………';say([[b.n,s]],()=>Battle.start({boss:b}))}}
function bossOld(dt){const b=G.boss;if(!b||b.dead)return;b.t0+=dt;b.hit-=dt;b.st-=dt;const d=dist(b,H);
 if(!b.on){if(d<98){b.on=1;G.en=G.en.filter(e=>dist(e,b)>170);bossW(b);if(b.k==='golem'){armor(b)}G.buf='';const s={toad:'ゲコォ…… ことば、うまい。おまえの名前も くわせろ。',golem:'グゴゴ…… 岩の よろいを 先に こわさねば、わたしには とどかぬ。',queen:'静かになさい。言葉など、{凍|こお}って 消えればよいのです。',king:'よくきたな、言霊つかい。名前など あるから、失うのが こわいのだ。'}[b.k]||BOSSTALK[b.k]||'…………';say([[b.n,s]],hud)}return}
 const R=b.mh-b.hp,rage=b.hp<b.mh*.45;
 const tx=b.hx+Math.sin(b.t0*.5)*34,ty=b.hy+Math.cos(b.t0*.37)*22,a=Math.atan2(ty-b.y,tx-b.x);if(b.st<=0){b.x+=Math.cos(a)*b.sp*dt;b.y+=Math.sin(a)*b.sp*dt}
 if(b.open>0&&(b.open-=dt)<=0&&b.k==='golem'&&!b.dead)armor(b);
 b.parts.forEach((p,i)=>{const q=b.t0*.8+i*2.09;p.x=b.x+Math.cos(q)*46;p.y=b.y-14+Math.sin(q)*30});
 if((b.cd-=dt)<0){b.cd=(rage?3.6:5)/DF();if(G.sh.length<4)shoot(b,b.k==='toad'?(rage?2:1):b.k==='golem'?1:b.k==='queen'?2:(rage?3:2),b.k==='queen'?40:32);if((b.k==='king'||b.k==='toad')&&G.en.length<(rage?2:1)&&Math.random()<.45)addEnemy(b.k==='king'?'ghost':'slime',b.x+(Math.random()<.5?-50:50),b.y+20)}
 if(d<26)hurt(b.d,b);if(d>230){b.on=0;b.hp=Math.min(b.mh,b.hp+b.mh*.3);G.sh=[];b.parts=[];hud()}}
function armor(b){b.w='';b.parts=[];for(let i=0;i<3;i++){const p={x:b.x,y:b.y,part:1,w:''};b.parts.push(p);let w;do w=pick(H.diff===2&&i?1:0);while(b.parts.some(q=>q.w&&pre(q.w,w)));p.w=w}}
/* ===== 描画 ===== */
let SC=3,FS=15,DPR=1,dk=null,hudRects=[];
function hudBoxes(){const b=$('stage').getBoundingClientRect();hudRects=['st','ar','mbtn','bs','ch'].map(i=>$(i).getBoundingClientRect()).filter(r=>r.width).map(r=>({x:(r.x-b.x+r.width/2)*DPR,y:(r.y-b.y+r.height/2)*DPR,w:r.width*DPR+6,h:r.height*DPR+6}))}
setInterval(hudBoxes,400);
function size(){const r=$('stage').getBoundingClientRect();DPR=Math.min(2,window.devicePixelRatio||1);cv.width=Math.max(1,r.width*DPR|0);cv.height=Math.max(1,r.height*DPR|0);SC=clamp(Math.round(Math.max(cv.width/330,cv.height/230)),2,9);FS=Math.round((r.width<560?14:17)*DPR)}
new ResizeObserver(size).observe($('stage'));size();
const spr=(s,x,y,gray,w=s.w,h=s.h)=>cx.drawImage(gray?s.g:s.c,Math.round((x-G.cam.x)*SC),Math.round((y-G.cam.y)*SC),w*SC,h*SC);
const lifeAt=(x,y)=>{const m=G.m,v=m.life[(y/T|0)*m.w+(x/T|0)];return v===Infinity?0:clamp((G.t-v)*3,0,1)};
function objSpr(o){const d=isD(o);if(o.k==='stairs')return o.need&&!H.f[o.need]?null:o.dn?S.stairsD[0]:S.stairs[0];if(o.k==='loc')return S[o.spr][0];if(o.k==='shrine')return S.shrine[0];if(o.k==='ride')return o.n==='ship'?S.ship[(G.t*1.5|0)%2]:S.bird[(G.t*2|0)%2];return{npc:()=>S[o.spr].d[0],statue:()=>S.statue[0],chest:()=>S.chest[d?1:0],candle:()=>S.candle[d?1:0],house:()=>S.house[o.v],well:()=>S.well[0]}[o.k]?.()||(o.k==='gate'?(o.open||o.bridge?null:S[o.spr][0]):S[o.k][(o.v||0)%S[o.k].length])}
function draw(){const m=G.m;if(!m)return;if(Battle.on()){Battle.draw();return}const vw=cv.width/SC,vh=cv.height/SC;cx.imageSmoothingEnabled=false;
 let tx=H.x-vw/2,ty=H.y-vh/2-4;if(G.mode==='title'){tx=m.w*T/2-vw/2-40+Math.sin(G.t*.1)*24;ty=m.h*T/2-vh/2+10}
 const mw=m.w*T,mh=m.h*T;G.cam.x=vw>mw?(mw-vw)/2:clamp(tx,0,mw-vw);G.cam.y=vh>mh?(mh-vh)/2:clamp(ty,0,mh-vh);if(G.shake>0&&!calm){G.cam.x+=(Math.random()-.5)*5;G.cam.y+=(Math.random()-.5)*5}
 G.cam.x=Math.round(G.cam.x*SC)/SC;G.cam.y=Math.round(G.cam.y*SC)/SC;G.view={x:G.cam.x,y:G.cam.y,w:vw,h:vh};
 cx.fillStyle='#17122b';cx.fillRect(0,0,cv.width,cv.height);const px=x=>Math.round((x-G.cam.x)*SC),py=y=>Math.round((y-G.cam.y)*SC);
 cx.drawImage(m.gr,px(0),py(0),mw*SC,mh*SC);
 const x0=Math.max(0,G.cam.x/T|0),y0=Math.max(0,G.cam.y/T|0),x1=Math.min(m.w-1,(G.cam.x+vw)/T|0),y1=Math.min(m.h-1,(G.cam.y+vh)/T|0);
 for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const v=m.life[y*m.w+x];if(v===Infinity||v>G.t)continue;const a=clamp((G.t-v)*3,0,1);cx.globalAlpha=a;cx.drawImage(m.c,x*T,y*T,T,T,px(x*T),py(y*T),T*SC,T*SC);if(a<1){cx.globalAlpha=(1-a)*.8;cx.fillStyle='#fff';cx.fillRect(px(x*T),py(y*T),T*SC,T*SC)}}cx.globalAlpha=1;
 if(m.name==='village'&&H.done['village:bridge']){cx.fillStyle='#7a4a34';cx.fillRect(px(24.6*T),py(13*T-2),2.8*T*SC,3*T*SC+4*SC);for(let i=0;i<9;i++){cx.fillStyle=i%2?'#c98a4a':'#b87a3e';cx.fillRect(px(24.7*T+i*4.8),py(13*T),4*SC,3*T*SC)}}
 // 立っている物を奥から
 const L=[];m.o.forEach(o=>{const s=objSpr(o);if(s&&inView(o,40))L.push({y:o.y,f(){if(o.hide)return;const d=o.k==='npc'||o.k==='ride'?isD(o):o.deco||o.k==='house'||o.k==='well'?isD(o):true,b=(o.k==='npc'&&d?Math.round(Math.sin(G.t*3+o.x)*.6):0)-(o.pop>0?Math.sin((1-o.pop/.5)*Math.PI)*7:0);shadow(o.x,o.y+3,Math.min(s.w*.38,18));spr(s,o.x-s.w/2,o.y+5-s.h+b,!d||(d&&(o.deco||o.tint)&&!lifeAt(o.x,o.y)))}})});
 const shadow=(x,y,r)=>{cx.fillStyle='#17122b55';cx.beginPath();cx.ellipse(px(x),py(y),r*SC,r*.4*SC,0,0,7);cx.fill()};
 G.en.forEach(e=>L.push({y:e.y,f(){const s=S[e.s][(e.t0*4|0)%2],fy=e.fly?6+Math.sin(e.t0*4)*2:0;shadow(e.x,e.y+3,6);if(e.hit>0&&(e.hit*20|0)%2)cx.filter='brightness(3)';spr(s,e.x-s.w/2,e.y+5-s.h-fy);cx.filter='none'}}));
 const b=G.boss;if(b)L.push({y:b.y,f(){const s=S[b.s][((b.t0||G.t)*2.5|0)%2];shadow(b.x,b.y+3,s.w*.36);if(b.hit>0&&(b.hit*20|0)%2)cx.filter='brightness(2.5)';spr(s,b.x-s.w/2,b.y+6-s.h);cx.filter='none';b.parts.forEach(p=>spr(S.boulder[0],p.x-10,p.y-14))}});
 if(G.mode!=='title'&&!H.ride)(H.pets||[]).filter(p=>p.on).slice(0,3).forEach((p,i)=>{const q=trail[(i+1)*8]||trail[trail.length-1];if(!q)return;const s=petSpr(p.k)[((G.t*3+i)|0)%2],fl=p.k==='bat'||p.k==='ghost'?6:0;L.push({y:q.y,f(){shadow(q.x,q.y+3,5);spr(s,q.x-s.w/2,q.y+5-s.h-fl)}})});
 if(G.mode!=='title')L.push({y:H.y+1,f(){const fs=S.hero[G.dir],fr=fs[G.an?(G.an|0)%4:0];if(!H.ride)shadow(H.x,H.y+3,6);if(!(G.inv>0&&(G.inv*14|0)%2)){const lx=G.sl>0?Math.cos(G.sa)*4:0,ly=G.sl>0?Math.sin(G.sa)*3:0;if(H.ride==='ship'){const s=S.ship[(G.t*2|0)%2],bb=Math.sin(G.t*3);spr(fr,H.x-10,H.y-30+bb);spr(s,H.x-14,H.y-16+bb)}else if(H.ride==='bird'){const s=S.bird[(G.t*5|0)%2],fy=14+Math.sin(G.t*3)*2;cx.fillStyle='#17122b44';cx.beginPath();cx.ellipse(px(H.x),py(H.y+4),12*SC,4*SC,0,0,7);cx.fill();spr(fr,H.x-10,H.y-30-fy);spr(s,H.x-20,H.y-24-fy)}else spr(fr,H.x-10,H.y+5-26)}
  if(0){const k=1-G.sl/.22;cx.save();cx.translate(px(H.x),py(H.y-14));cx.rotate(G.sa-1.5+k*2.2);for(const[r0,w0,c0]of[[25,9,'#1b6fa8'],[25,6,'#39d6ff'],[26,2.5,'#fff']]){cx.strokeStyle=c0;cx.lineWidth=w0*SC*(1-k*.7);cx.beginPath();cx.arc(0,0,r0*SC,-.9,.9);cx.stroke()}cx.restore()}}});
 L.sort((a,c)=>a.y-c.y).forEach(o=>o.f());
 G.sh.forEach(s=>{const r=5+Math.sin(G.t*9);cx.fillStyle='#1c1530';cx.beginPath();cx.arc(px(s.x),py(s.y),(r+1.5)*SC,0,7);cx.fill();cx.fillStyle='#b052ff';cx.beginPath();cx.arc(px(s.x),py(s.y),r*SC,0,7);cx.fill();cx.fillStyle='#f3d9ff';cx.beginPath();cx.arc(px(s.x-1.5),py(s.y-1.5),r*.4*SC,0,7);cx.fill()});
 if(m.name==='field'&&!castleOK()){const l=LOC.castle,X=px(l.x*T+8),Y=py(l.y*T+2),r=(30+Math.sin(G.t*2)*2)*SC;const q=cx.createRadialGradient(X,Y,r*.2,X,Y,r);q.addColorStop(0,'rgba(40,10,70,.15)');q.addColorStop(.8,'rgba(120,40,200,.35)');q.addColorStop(1,'rgba(176,82,255,.6)');cx.fillStyle=q;cx.beginPath();cx.ellipse(X,Y,r,r*.8,0,0,7);cx.fill()}
 if(m.dark&&!H.f['all'+m.name]&&!H.f.clear)darkness(vw,vh);
 cx.textAlign='center';cx.textBaseline='middle';
 for(const p of G.pt){if(p.k==='p'){cx.fillStyle=p.c;cx.fillRect(px(p.x),py(p.y),2*SC,2*SC)}else if(p.k==='ring'&&p.l>0){cx.strokeStyle=p.c;cx.lineWidth=(1-p.l*2)*9*SC+1;cx.beginPath();cx.arc(px(p.x),py(p.y),p.r*Math.min(1,p.l*2.4)*SC,0,7);cx.stroke()}else if(p.k==='bolt'){cx.strokeStyle='#fff8c0';cx.lineWidth=3*SC;cx.beginPath();let x=p.x+8,y=G.cam.y;cx.moveTo(px(x),py(y));for(let i=1;i<7;i++){cx.lineTo(px(p.x+(i%2?-7:7)),py(y+(p.y-y)*i/7))}cx.lineTo(px(p.x),py(p.y));cx.stroke()}
  else if(p.k==='ltr'||p.k==='fly'){if(p.d<0)continue;cx.font=`${11*SC}px DotGothic16,monospace`;cx.lineWidth=3*SC;cx.strokeStyle='#17122b';cx.strokeText(p.c,px(p.x),py(p.y));cx.fillStyle=p.k==='fly'?'#ffd25e':'#fff';cx.fillText(p.c,px(p.x),py(p.y))}}
 if(G.mode==='play'&&!foes().length){const g=goal()[1];if(g&&!inView(g,-20)){const a=Math.atan2(g.y-H.y,g.x-H.x),X=px(H.x+Math.cos(a)*34),Y=py(H.y-8+Math.sin(a)*34);cx.save();cx.translate(X,Y);cx.rotate(a);cx.fillStyle='#17122b';cx.beginPath();cx.moveTo(11*SC,0);cx.lineTo(-5*SC,-8*SC);cx.lineTo(-5*SC,8*SC);cx.fill();cx.fillStyle='#ffd25e';cx.beginPath();cx.moveTo(8*SC,0);cx.lineTo(-3*SC,-5*SC);cx.lineTo(-3*SC,5*SC);cx.fill();cx.restore()}}
 if(G.mode==='play'||G.mode==='chant'||G.mode==='talk')labels(px,py);
 if(G.call)drawCall(px,py);if(H.ride&&G.mode==='play'&&G.vw)drawTurbo(px,py);if(m.br)drawBridge(px,py);if(G.nm)drawNm(px,py);
 cx.font=`${FS*1.2}px DotGothic16,monospace`;G.fl.forEach(f=>{cx.lineWidth=4*DPR;cx.strokeStyle='#17122b';cx.strokeText(f.s,px(f.x),py(f.y));cx.fillStyle=f.c;cx.fillText(f.s,px(f.x),py(f.y))});
 if(G.flash>0&&!calm){cx.fillStyle=`rgba(255,255,255,${G.flash*.8})`;cx.fillRect(0,0,cv.width,cv.height)}
 if(G.bad>0){cx.strokeStyle=`rgba(255,90,60,${G.bad*4})`;cx.lineWidth=14*DPR;cx.strokeRect(0,0,cv.width,cv.height)}
 if(G.fade>0){cx.fillStyle=`rgba(23,18,43,${G.fade})`;cx.fillRect(0,0,cv.width,cv.height)}}
function darkness(vw,vh){const W2=Math.ceil(vw/2),H2=Math.ceil(vh/2);if(!dk||dk.width!==W2||dk.height!==H2)dk=cnv(W2,H2);const g=dk.getContext('2d');g.globalCompositeOperation='source-over';g.clearRect(0,0,W2,H2);g.fillStyle='rgba(12,8,28,.88)';g.fillRect(0,0,W2,H2);g.globalCompositeOperation='destination-out';
 const lt=(x,y,r)=>{x=(x-G.cam.x)/2;y=(y-G.cam.y)/2;r/=2;if(x<-r||y<-r||x>W2+r||y>H2+r)return;const q=g.createRadialGradient(x,y,r*.3,x,y,r);q.addColorStop(0,'#000');q.addColorStop(1,'#0000');g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2)};
 lt(H.x,H.y-6,G.light>0?130:74);G.m.o.forEach(o=>{if(isD(o)&&(o.deco||o.k==='candle'||o.k==='npc'))lt(o.x,o.y-6,o.k==='candle'?95:64);if(o.k==='statue')lt(o.x,o.y-6,50)});G.en.forEach(e=>lt(e.x,e.y-6,26));G.sh.forEach(e=>lt(e.x,e.y,24));if(G.boss&&G.boss.on)lt(G.boss.x,G.boss.y-14,120);
 cx.imageSmoothingEnabled=true;cx.drawImage(dk,0,0,vw*SC,vh*SC);cx.imageSmoothingEnabled=false}
/* 頭の上の言葉 */
const TCH=matchMedia('(pointer:coarse)').matches;
function labels(px,py){const tg=G.mode==='play'?targets():G.frozen||[],rc=hudRects.slice();if(G.mode==='play')G.frozen=tg;const act=G.buf&&G.mode==='play'?tg.filter(t=>run(t.w,G.buf).length):[];
 const it=tg.filter(t=>t.o);const nr=G.mode==='play'&&!G.nm&&!(foes().length&&G.buf)?nearest():null;if(nr)it.push({o:nr.o,lab:(nr.info?'':TCH?'A　':'Space　')+nr.lab,pr:!nr.info});
 // 遠くの名なしには「？」
 cx.font=`${9*SC}px DotGothic16,monospace`;G.m.o.forEach(o=>{if((o.deco||o.k==='npc'||o.k==='house'||o.k==='well'||o.k==='chest')&&!isD(o)&&inView(o)&&!(nr&&nr.o===o)){const y=py(o.y-(objSpr(o)?.h||20)-2+Math.sin(G.t*3+o.x)*1.5);cx.lineWidth=3*SC;cx.strokeStyle='#17122b';cx.strokeText('？',px(o.x),y);cx.fillStyle='#fff';cx.fillText('？',px(o.x),y)}});
 it.sort((a,b)=>(act.includes(a)?1:0)-(act.includes(b)?1:0)||a.o.y-b.o.y).reverse();
 const out=[];for(const t of it){const o=t.o,on=act.includes(t),big=o.boss;const w=t.lab||t.w,g=t.lab?null:guide(w,on?G.buf:'');let a=1;const fade=o.fade&&!t.lab&&!(H.diff===0);if(fade&&!on){const c=((G.t-(o.vis||0))%4.2);a=c<2.4?1:c<2.7?1-(c-2.4)/.3:0}
  const fs=big?FS*1.35:o.boss||o.part||o.hp?FS*1.12:FS,rf=Math.max(12*DPR,fs*.76),guideOn=g&&opt.guide;cx.font=`${fs}px DotGothic16,monospace`;const w1=cx.measureText(w).width;cx.font=`${rf}px DotGothic16,monospace`;const rs=g?g.done+g.rest:'',w2=guideOn?cx.measureText(rs).width:0,bw=Math.max(w1,w2)+fs*.9,bh=fs*1.25+(guideOn?rf*1.12:0)+fs*.2;
  const h=o.boss?S[o.s][0].h:o.part?14:o.shot&&!o.hp?8:o.s&&S[o.s]&&S[o.s][0]?S[o.s][0].h:objSpr(o)?.h||14;
  let x=clamp(px(o.x),bw/2+4,cv.width-bw/2-4),y=clamp(py(o.y-h+(o.hp||o.boss?2:3))-bh/2-(o.fly?6*SC:0),bh/2+4,cv.height-bh/2-4);
  for(let i=0;i<14;i++){const q=rc.find(r=>Math.abs(r.x-x)<(r.w+bw)/2+2&&Math.abs(r.y-y)<(r.h+bh)/2+2);if(!q)break;y=q.y-(q.h+bh)/2-3;if(y<bh/2){y=q.y+(q.h+bh)/2+3+i*8}}
  rc.push({x,y,w:bw,h:bh});out.push({t,o,on,w,g,a,fs,rf,guideOn,x,y,bw,bh,rs,w1,w2})}
 for(const q of out.reverse()){const{o,on,w,g,fs,rf,x,y,bw,bh}=q;cx.globalAlpha=(G.buf&&act.length&&!on?.5:1)*(q.a||.35);const foe=o.hp||o.part,sh=o.shot&&!o.hp;cx.fillStyle=on||q.t.pr?'#ffd25e':foe?'#ff5a3c':sh?'#b052ff':'#6f62a8';cx.beginPath();cx.roundRect(x-bw/2-2*DPR,y-bh/2-2*DPR,bw+4*DPR,bh+4*DPR,6*DPR);cx.fill();cx.fillStyle='#17122bf5';cx.beginPath();cx.roundRect(x-bw/2,y-bh/2,bw,bh,5*DPR);cx.fill();if(q.a<.1&&!on){cx.fillStyle='#fff';cx.font=`${fs}px DotGothic16,monospace`;cx.fillText('……',x,y);cx.globalAlpha=1;continue}
  cx.textAlign='left';cx.font=`${fs}px DotGothic16,monospace`;let X=x-q.w1/2;const Y=q.guideOn?y-bh/2+fs*.8:y+1;if(g){const d=w.slice(0,g.n);cx.fillStyle='#ff8a5c';cx.fillText(d,X,Y);X+=cx.measureText(d).width;cx.fillStyle='#fff';cx.fillText(w.slice(g.n),X,Y)}else{cx.fillStyle='#d8d0f5';cx.fillText(w,X,Y)}
  if(q.guideOn){cx.font=`${rf}px DotGothic16,monospace`;X=x-q.w2/2;const Z=y+bh/2-rf*.72;cx.fillStyle='#ff8a5c';cx.fillText(g.done,X,Z);X+=cx.measureText(g.done).width;cx.fillStyle='#b9afdb';cx.fillText(g.rest,X,Z)}
  cx.textAlign='center';if(o.hp&&!o.boss&&o.hp<o.mh){cx.fillStyle='#000';cx.fillRect(x-bw/2,y+bh/2-3*DPR,bw,3*DPR);cx.fillStyle='#ff5a6e';cx.fillRect(x-bw/2,y+bh/2-3*DPR,bw*o.hp/o.mh,3*DPR)}cx.globalAlpha=1}}
/* ===== 開始 ===== */
function title(){applyLook(saved?.look);H=NEW();G.m=build('village');G.en=[];G.sh=[];G.boss=null;G.q=[];G.combo=0;G.tr=null;H.f.seenvillage=1;$('hud').hidden=true;$('logo').hidden=false;$('dl').hidden=true;$('toast').hidden=true;G.t=0;paint(17*T,10*T,9,1);
 const c=[['はじめから','新しい冒険',()=>choice('難しさを えらぼう','いつでも メニューで 変えられます',[['やさしい','敵が ゆっくり。はじめての人に',()=>Mk.open(0)],['ふつう','おすすめ',()=>Mk.open(1)],['達人','長い言葉と すばやい敵',()=>Mk.open(2)]],'ti')],['オープニング','物語の はじまりを見る',()=>opening()]];
 if(saved)c.unshift(['つづきから',JN[saved.map]+'　レベル'+saved.lv,()=>{H={...NEW(),...JSON.parse(JSON.stringify(saved))};applyLook(H.look);go(()=>{const x=H.x,y=H.y;enter(H.map,x/T|0,y/T|0);if(blocked(H.x,H.y)){const s=G.m.start;H.x=s[0]*T+8;H.y=s[1]*T+8}})}]);
 choice('','',c,'ti');G.mode='title'}
function opening(){$('md').hidden=true;$('logo').hidden=true;$('hud').hidden=true;$('dl').hidden=true;G.ch=null;G.mode='op';$('skip').hidden=false;Op.start(()=>{$('skip').hidden=true;title()})}
function go(f){$('logo').hidden=true;$('hud').hidden=false;play();f();hud()}
function start(d,L){H=NEW();H.diff=d;H.look=L;applyLook(L);H.f.seenvillage=1;go(()=>{enter('village',12,16);say(TALK.intro,()=>toast('{矢印|やじるし}キーで 歩く　Space で 調べる'))})}
const o0=store(KEY+'-opt');if(o0){opt.guide=o0.guide;opt.kun=kunrei=o0.kun;vol=o0.vol}
let lt=0;function frame(t){const dt=Math.min(.05,(t-lt)/1000||0);lt=t;try{if(G.mode==='op')Op.frame(dt);else{update(dt);draw()}music()}catch(e){console.error(e)}requestAnimationFrame(frame)}
const boot=d=>{if(d&&d.save)saved=d.save;saved?title():opening();requestAnimationFrame(frame)};
window.claude?.hot?.snapshot?.(()=>({save:G.mode==='title'?saved:H}));
window.claude?.hot?.ready?window.claude.hot.ready(boot):boot(window.claude?.hot?.data);

/* ===== キャラ作成 ===== */
const Mk=(()=>{let L,row=0,d=1;const R=[['せいべつ','g'],['かみがた','h'],['かみのいろ','c'],['なまえ','n'],['これで はじめる','ok']];
 const name=(k,v)=>k==='g'?LOOK.g[v]:k==='h'?LOOK.h[v][0]:k==='c'?LOOK.c[v][0]:LOOK.n[L.g][v];const len=k=>k==='g'?2:k==='h'?LOOK.h.length:k==='c'?LOOK.c.length:4;
 function open(df){d=df;L={g:0,h:0,c:0,n:0};row=0;G.mode='make';G.ch=null;G.lockT=.3;panel(`<div class="box mk"><h2>主人公を つくろう</h2><div class="mkg"><div class="mkp"><canvas id="mkf" width="64" height="72"></canvas><canvas id="mks" width="20" height="26"></canvas></div><div id="mkr"></div></div><p class="hint">↑↓で えらんで ←→で かえる　Space で 決定</p></div>`,'ti');draw0()}
 function draw0(){applyLook(L);const f=$('mkf').getContext('2d');f.clearRect(0,0,64,72);f.drawImage(PT.hero,0,0);const s=$('mks').getContext('2d');s.clearRect(0,0,20,26);s.drawImage(S.hero[['d','r','u','l'][(G.t*1.2|0)%4]][(G.t*5|0)%4].c,0,0);
  $('mkr').innerHTML=R.map(([t,k],i)=>k==='ok'?`<button class="mkb ${i===row?'on':''}" data-i="${i}">${t}</button>`:`<div class="mkrow ${i===row?'on':''}" data-i="${i}"><span>${t}</span><button data-i="${i}" data-v="-1">◀</button><b>${name(k,L[k])}</b><button data-i="${i}" data-v="1">▶</button></div>`).join('');
  $('mkr').querySelectorAll('[data-i]').forEach(b=>b.onclick=e=>{e.stopPropagation();row=+b.dataset.i;if(b.dataset.v)chg(+b.dataset.v);else if(R[row][1]==='ok')ok();else draw0()})}
 function chg(v){const k=R[row][1];if(k==='ok')return;L[k]=(L[k]+v+len(k))%len(k);if(k==='g'){L.h=L.g?3:0;L.n=0}tone(520,.03,'square',.03);draw0()}
 function arrow(a){if(a==='ArrowUp'||a==='ArrowDown'){row=(row+(a==='ArrowDown'?1:R.length-1))%R.length;tone(520,.03,'square',.03);draw0()}else chg(a==='ArrowRight'?1:-1)}
 function ok(){if(G.lockT>0)return;if(R[row][1]!=='ok'){row++;draw0();return}sfx.get();start(d,{...L})}
 setInterval(()=>{if(G.mode==='make'&&$('mks'))draw0()},250);
 return{open,arrow,ok}})();

/* 名前をよぶ 演出 */
function drawCall(px,py){const c=G.call,o=c.o,s=objSpr(o),W=cv.width,Hh=cv.height,k=Math.min(1,c.t*4),g=guide(o.w,G.buf),pr=g.n/o.w.length;
 const ox=px(o.x),oy=py(o.y-(s?s.h/2:10)),mx=(ox+px(H.x))/2,my=(oy+py(H.y-10))/2,r=(Math.max(46,dist(o,H)/2+30)+Math.sin(c.t*4)*2)*SC;
 cx.save();cx.fillStyle=`rgba(10,6,24,${.62*k})`;cx.beginPath();cx.rect(0,0,W,Hh);cx.moveTo(mx+r,my);cx.arc(mx,my,r,0,Math.PI*2,true);cx.fill('evenodd');for(let i=1;i<4;i++){cx.strokeStyle=`rgba(10,6,24,${.2*k})`;cx.lineWidth=6*SC;cx.beginPath();cx.arc(mx,my,r-i*5*SC,0,7);cx.stroke()}cx.restore();
 if(s){cx.globalAlpha=pr;spr(s,o.x-s.w/2,o.y+5-s.h);cx.globalAlpha=1}
 cx.strokeStyle=`rgba(255,210,94,${.5+.5*Math.sin(c.t*6)})`;cx.lineWidth=2*SC;cx.beginPath();cx.ellipse(ox,py(o.y+3),(s?s.w*.55:10)*SC,(s?s.w*.2:4)*SC,0,0,7);cx.stroke();
 for(let i=0;i<6;i++){const a=c.t*1.6+i*1.05,R=(s?s.w*.7:14)+Math.sin(c.t*3+i)*3;cx.fillStyle=i%2?'#ffd25e':'#fff';cx.fillRect(ox+Math.cos(a)*R*SC,oy+Math.sin(a)*R*.6*SC,2*SC,2*SC)}
 const F=Math.round(Math.max(24*DPR,Math.min(42*DPR,W/18))),RF=Math.round(F*.5),hd=Math.round(F*.42);cx.font=`${F}px DotGothic16,monospace`;const w1=cx.measureText(o.w).width;cx.font=`${RF}px DotGothic16,monospace`;const rs=g.done+g.rest,w2=cx.measureText(rs).width,bw=Math.max(w1,w2,200*DPR)+40*DPR,bh=F*1.2+RF*1.4+hd*1.6+22*DPR;
 let bx=W/2,by=Math.min(Hh-bh/2-16*DPR-hd*1.6,Hh*.76);if(c.sh>0)bx+=Math.sin(c.sh*80)*8*DPR;
 cx.globalAlpha=k;cx.fillStyle='#17122bf2';cx.strokeStyle=c.sh>0?'#ff5a3c':'#ffd25e';cx.lineWidth=3*DPR;cx.beginPath();cx.roundRect(bx-bw/2,by-bh/2,bw,bh,10*DPR);cx.fill();cx.stroke();
 cx.textAlign='center';cx.textBaseline='middle';cx.font=`${hd}px DotGothic16,monospace`;cx.fillStyle='#b9afdb';cx.fillText(o.k==='npc'?'この人の 名前を よぼう':'この名前を よぼう',bx,by-bh/2+hd*.9+4*DPR);
 cx.textAlign='left';let X=bx-w1/2,Y=by-bh/2+hd*1.6+F*.7+8*DPR;cx.font=`${F}px DotGothic16,monospace`;const dn=o.w.slice(0,g.n);cx.shadowColor='#ffd25e';cx.shadowBlur=calm?0:14*DPR;cx.fillStyle='#ffd25e';cx.fillText(dn,X,Y);cx.shadowBlur=0;X+=cx.measureText(dn).width;cx.fillStyle='#fff';cx.fillText(o.w.slice(g.n),X,Y);
 if(opt.guide){cx.font=`${RF}px DotGothic16,monospace`;X=bx-w2/2;Y+=F*.62+RF*.6;cx.fillStyle='#ff8a5c';cx.fillText(g.done,X,Y);X+=cx.measureText(g.done).width;cx.fillStyle='#b9afdb';cx.fillText(g.rest,X,Y)}
 cx.textAlign='center';cx.font=`${Math.round(hd*.85)}px DotGothic16,monospace`;cx.fillStyle='#7d73a8';cx.fillStyle='#d8d0f5';cx.fillText('Esc で やめる',bx,by+bh/2+hd*1.1);cx.globalAlpha=1}
function drawNm(px,py){const n=G.nm,a=n.l<.25?n.l/.25:n.l>1.7?Math.max(0,(2.2-n.l)/.5):1,F=Math.round(15*SC*.9);cx.globalAlpha=a;cx.textAlign='center';cx.textBaseline='middle';cx.font=`${F}px "Yuji Boku",serif`;const x=px(n.x),y=py(n.y)-Math.min(1,n.l*3)*10*SC;cx.lineWidth=F*.22;cx.strokeStyle='#17122b';cx.strokeText(n.s,x,y);cx.fillStyle='#ffd25e';cx.fillText(n.s,x,y);cx.globalAlpha=1}

/* ===== フィールド ===== */
function mkField(){const F=buildField(),m={name:'field',w:F.w,h:F.h,t:F.t,z:F.z,o:[],ex:[],grid:{},start:[LOC.village.x,LOC.village.y+1]};
 for(const k in LOC){const l=LOC[k];if(l.post&&!H.f.clear)continue;m.o.push({k:'loc',id:'field:'+k,x:l.x*T+8,y:l.y*T+12,tx:l.x,ty:l.y,spr:l.spr,tint:1,area:k})}
 const sh=H.ship||{x:RIDE0.ship.x*T+8,y:RIDE0.ship.y*T+8},bd=H.bird||{x:RIDE0.bird.x*T+8,y:RIDE0.bird.y*T+8};
 m.o.push({k:'ride',n:'ship',id:'field:ship',w:'ことのはまる',x:sh.x,y:sh.y,tx:sh.x/T|0,ty:sh.y/T|0},{k:'ride',n:'bird',id:'field:bird',w:'かぜのとり',x:bd.x,y:bd.y,tx:bd.x/T|0,ty:bd.y/T|0},{k:'shrine',id:'field:shrine',x:7*T+8,y:29*T+12,tx:7,ty:29,tint:1},
  {k:'chest',id:'field:chest1',w:'たからばこ',get:'acc6',x:14*T+8,y:42*T+12,tx:14,ty:42},{k:'chest',id:'field:chest2',w:'たからばこ',get:'coat5',x:66*T+8,y:14*T+12,tx:66,ty:14});
 const img=drawField(F,rng(5));m.c=img.c;m.gr=img.g;m.life=new Float64Array(m.w*m.h).fill(Infinity);m.tot=0;return m}
function fieldColor(){const m=G.m;paint(LOC.village.x*T+8,LOC.village.y*T+8,9,-99);for(const[k,b]of[['forest','toad'],['cave','golem'],['snow','queen'],['castle','king'],['swamp','gama2'],['desert','sphinx'],['volcano','dragon'],['sky','skyd']])if(H.f[b]){const l=LOC[k];if(H.f['fc'+b])paint(l.x*T+8,l.y*T+8,15,-99);else{H.f['fc'+b]=1;paint(l.x*T+8,l.y*T+8,15,G.t+.8)}}if(H.f.clear)m.life.fill(-99)}
function syncRide(){const m=G.m;if(!m||m.name!=='field')return;for(const o of m.o)if(o.k==='ride'){const p=H[o.n];if(p){o.x=p.x;o.y=p.y}o.hide=H.ride===o.n}}
function board(o){H.ride=o.n;H[o.n]={x:o.x,y:o.y};H.x=o.x;H.y=o.y;syncRide();sfx.get();toast(o.n==='bird'?'空へ！ Space で 着地':'出航！ 陸に ぶつかると おりる');hud()}
function land(){const m=G.m,tx=H.x/T|0,ty=H.y/T|0,t=m.t[ty*m.w+tx];if(t===2||t===3||Object.values(LOC).some(l=>Math.abs(l.x-tx)<1&&Math.abs(l.y-ty)<1)){sfx.miss();toast('ここには 着地できない');return}H.bird={x:tx*T+8,y:ty*T+8+6};H.ride=null;H.x=tx*T+8;H.y=ty*T+8;syncRide();sfx.ok(3);hud();save()}

function worldMap(){const F=buildField(),img=drawField(F,rng(5)),c=cnv(F.w*4,F.h*4),x=c.getContext('2d');x.imageSmoothingEnabled=true;x.drawImage(img.c,0,0,c.width,c.height);
 const here=H.map==='field'?{x:H.x/T,y:H.y/T}:LOC[H.map]?{x:LOC[H.map].x,y:LOC[H.map].y}:null;x.font='13px DotGothic16';x.textAlign='center';
 for(const k in LOC){const l=LOC[k];if(l.post&&!H.f.clear)continue;x.fillStyle='#17122b';x.fillRect(l.x*4-3,l.y*4-3,7,7);x.fillStyle=H.f[{forest:'toad',cave:'golem',snow:'queen',castle:'king',swamp:'gama2',desert:'sphinx',volcano:'dragon',sky:'skyd'}[k]]?'#ffd25e':'#fff';x.fillRect(l.x*4-2,l.y*4-2,5,5);x.lineWidth=3;x.strokeStyle='#17122b';x.strokeText(l.n,l.x*4,l.y*4-7);x.fillStyle='#fff';x.fillText(l.n,l.x*4,l.y*4-7)}
 if(here){x.fillStyle='#ff4b33';x.beginPath();x.arc(here.x*4,here.y*4,5,0,7);x.fill();x.strokeStyle='#fff';x.lineWidth=2;x.stroke()}
 choice('ことのは大陸','',[['とじる','',()=>{G.mode='play';pause()}]]);const d=document.createElement('div');d.style.cssText='margin:0 auto 10px;max-width:100%';c.style.cssText='width:min(100%,480px);image-rendering:auto;border:3px solid var(--line);border-radius:6px';d.append(c);$('md').querySelector('.cs').before(d)}

/* ===== 仲間モンスター ===== */
function recruit(k){const P=PETK[k];choice(`${BN[k]}が なかまに なりたそうに こちらを みている！`,'名前を よんで むかえれば、色を とりもどして 仲間になる',[['なかまにする',`「${P.y}」と 打って よぶ`,()=>challenge({t:'名前を よぼう',s:BN[k]+'の 本当の名前',words:[[P.y,P.y]],time:0,end(){play();const c=H.pets.filter(p=>p.k===k).length,p={k,n:P.n+(c?c+1:''),lv:1,xp:0,mh:P.hp,hp:P.hp,atk:P.atk,on:H.pets.filter(p=>p.on).length<3};H.pets.push(p);petSpr(k);G.flash=.4;sfx.big();burst(H.x,H.y-10,40,['#ff6f91','#ffd23a','#5cf0ff','#8ad06a','#fff'],110);say([['',`${BN[k]}に 色が もどった！`],['',`${p.n}が 仲間に くわわった！`+(p.on?'':'（メニューの「なかま」で 入れかえられる）')]]);save()}})],['やめておく','',play]])}
function petXp(p,x){p.xp+=Math.round(x*.8);while(p.xp>=20+p.lv*18){p.xp-=20+p.lv*18;p.lv++;const P=PETK[p.k];p.mh+=Math.round(P.hp*.12);p.hp=Math.min(p.mh,p.hp+10);p.atk+=Math.max(1,Math.round(P.atk*.12))}}
const back2=()=>{G.mode='play';pause()};
function petMenu(){const L=H.pets;if(!L.length){choice('なかま','まだ 仲間は いない。戦いで 仲間に なりたがる モンスターが いるよ。',[['もどる','',back2]]);return}
 choice('なかま','★が いっしょに 戦う（3ひきまで）',[...L.map(p=>[(p.on?'★ ':'')+p.n,`Lv${p.lv}　HP ${p.hp}/${p.mh}　攻撃 ${p.atk}<br>とくぎ：${PETK[p.k].sn}`,()=>petOne(p)]),['もどる','',back2]]);
 L.forEach((p,i)=>{const b=$('c'+i);if(b){petSpr(p.k);const im=new Image();im.src=PIMG[p.k];im.style.cssText='width:44px;height:40px;image-rendering:pixelated;object-fit:contain;display:block;margin:0 auto';b.prepend(im)}})}
function petOne(p){const on=H.pets.filter(x=>x.on).length;choice(p.n,`Lv${p.lv}　HP ${p.hp}/${p.mh}　攻撃 ${p.atk}`,[[p.on?'つれていかない':'つれていく',p.on?'馬車で 休む':on>=3?'3ひきまで（だれかを 休ませて）':'いっしょに 戦う',()=>{if(!p.on&&on>=3){sfx.miss();petMenu();return}p.on=!p.on;sfx.ok(3);save();petMenu()}],['わかれる','野原に かえす',()=>choice(p.n+'と わかれる？','もう もどってこない',[['わかれる','',()=>{H.pets=H.pets.filter(x=>x!==p);save();petMenu()}],['やめる','',petMenu]])],['もどる','',petMenu]])}
/* ===== 鍛冶屋 ===== */
const matTxt=m=>Object.entries(m).map(([k,v])=>`${k} ${(H.mat[k]||0)}/${v}`).join('　');
const canMake=([,m,gp])=>H.gold>=gp&&Object.entries(m).every(([k,v])=>(H.mat[k]||0)>=v);
function smith(){choice('かじや',`所持金 ${H.gold}G　そざいを もってくれば 作ってやる`,[...RECIPE.map(rc=>[EQ[rc[0]].n+(canMake(rc)?' ◎':''),`${eqDesc(rc[0])}<br>${matTxt(rc[1])}　${rc[2]}G`,()=>{if(!canMake(rc)){sfx.miss();toast('そざいか ゴールドが たりない');smith();return}forge(rc)}]),['やめる','',play]],'smith')}
function forge([id,m,gp]){H.gold-=gp;for(const[k,v]of Object.entries(m))H.mat[k]-=v;const L=[];let last='';for(let i=0;i<4;i++){let w;do w=rand(HAMMER);while(w===last);last=w;L.push([w,w])}
 say([['かじや','よし、打つぞ！ ハンマーに あわせて 言葉を 打て。はやく 正確に 打てば、名品に なる！']],()=>challenge({t:'カン！ カン！ 鍛えろ！',s:'時間内に 4つ 打てば「＋」の名品',words:L,time:[30,20,14][H.diff],hammer:1,end(ok){play();G.shake=.3;sfx.big();const it=ok?id+'p':id;if(ok)H.f.meihin=1;say([['かじや',ok?'みごとな うでまえだ！ 名品が できたぞ！':'うむ、なかなかの できだ。']],()=>got(it,smith));save()}}))}
function matMenu(){const e=Object.entries(H.mat||{}).filter(([,v])=>v>0);choice('そざい',e.length?e.map(([k,v])=>`${k} ×${v}`).join('　'):'まだ 何も ない。モンスターを たおすと 手に入る。',[['もどる','',back2]])}
/* マップで 仲間が ついてくる */
const trail=[];
function trailPush(){const l=trail[0];if(!l||Math.hypot(l.x-H.x,l.y-H.y)>3){trail.unshift({x:H.x,y:H.y});if(trail.length>40)trail.pop()}}

function bossRew(b){const o=ORB[b.k];if(o){H.orb=H.orb||[];if(!H.orb.includes(o[0]))H.orb.push(o[0]);G.q.push(()=>{sfx.get();say([['',`${o[1]}を 手に入れた！（${H.orb.length} / 4）`],...(castleOK2()?[['','かけらと 宝玉が すべて そろった！ 名無しの城の 結界が とけた！']]:[])])});return}
 if(b.k==='dkB'){G.q.push(()=>say([['','おくに かいだんが あらわれた！ 玉座の間へ すすもう。']]));return}
 if(b.k==='ab30'){H.f.ab30=1;G.q.push(()=>say([['','ことだまの化身を たおした！'],['','きみこそ 真の ことだまつかいだ！']],()=>got('fude12',play)));return}
 G.q.push(()=>say([['','おくへの かいだんが あらわれた！']]))}

/* ===== なぞなぞ ===== */
const RIDDLES=[['あかくて まるい くだもの。おとすと コロコロ','りんご'],['そらに うかぶ しろい ふわふわ','くも'],['よるの そらで まるく ひかる','つき'],['あめの あとに でる なないろの はし','にじ'],['はなが ながい おおきな どうぶつ','ぞう'],['つめたくて しろい。ふゆに ふってくる','ゆき'],['あさに なく。コケコッコー','にわとり'],['じかんを おしえてくれる','とけい'],['かおを うつす ひかる いた','かがみ'],['うみに すんでいて すみを はく','たこ'],['きいろくて ながい。さるが すき','ばなな'],['ほんを たくさん かりられる ところ','としょかん'],['てを いれて あたためる ふゆの もの','てぶくろ'],['みずを いれて はなを かざる','かびん'],['さむい ひに のむと あったまる しろい のみもの','ぎゅうにゅう'],['かみを きる どうぐ','はさみ'],['ぐるぐる まいて かたつむりの いえ','から'],['しずかに しろ！ を 3もじで','しーっ'],['なつの よる そらに さく','はなび'],['ねるときに あたまを のせる','まくら']];
function riddle(cb,door){const[q0,a]=rand(RIDDLES);challenge({t:door?'ことばの とびら':'なぞなぞ たからばこ',s:'「'+q0+'」　こたえを 打とう（Escで やめる）',words:[['？',a]],time:0,hide:1,esc:1,end(){play();sfx.get();toast('せいかい！');cb()}})}
/* ===== 村人の おねがい (書きうつし など) ===== */
const QUEST={yuu:['ゆうた','おじいちゃんに 手紙を 書いたんだけど、きれいに 書きうつして くれない？',[['おげんきですか','おげんきですか'],['ぼくはまいにちげんきです','ぼくはまいにちげんきです'],['またあそびにいくね','またあそびにいくね']],90,['gold',120]],
 koku:['きこり','森の 木の 名前を おぼえる 練習を してるんだ。いっしょに 打ってくれ！',['くすのき','けやき','くりのき','もみのき','さくら','かしのき','まつ','すぎ'].map(w=>[w,w]),40,['mat','てっこうせき',3]],
 miner:['こうふ','鉱石の 名前を 早口で 言えるかな？ 打てたら ほうびを やろう。',['てっこうせき','すいしょう','こはく','ぎんこうせき','きんこうせき','ひすい'].map(w=>[w,w]),40,['gold',200]],
 yukiko:['たびびと','じゅもんの 練習を 手伝って。ながい じゅもんを 2つ 打ってね。',CHANT.slice(0,2),70,['eq','acc2']],
 maid:['しろもり','魔王さまに 聞かれないように、ちかいの ことばを 書いておきたいの。',LOCK,60,['mat','やみのかけら',2]],
 shop2:['ぎょうしょうにん','売りものの ねふだを 書いてくれたら おまけするよ。',['はがねのよろい','ほのおのふで','かいしんのゆびわ','いのりのおまもり'].map(w=>[w,w]),50,['gold',250]]};
function quest(n,o){const[who,txt,words,time,rew]=QUEST[n];say([[who,txt]],()=>choice('おねがい',who+'の おねがいを きく？',[['ひきうける',`${words.length}つ 打つ　${time}びょう`,()=>challenge({t:who+'の おねがい',s:'時間内に ぜんぶ 打とう',words,time,end(ok){play();if(!ok){say([[who,'ざんねん…… また 手伝ってね。']]);return}H.f['q'+n]=1;sfx.big();
  if(rew[0]==='gold'){H.gold+=rew[1];say([[who,'ありがとう！'],['',`${rew[1]}ゴールドを もらった！`]])}else if(rew[0]==='mat'){H.mat[rew[1]]=(H.mat[rew[1]]||0)+rew[2];say([[who,'ありがとう！'],['',`${rew[1]}を ${rew[2]}こ もらった！`]])}else say([[who,'ありがとう！ これ あげる！']],()=>got(rew[1],play));save()}})],['あとで','',()=>{play();talk0(o)}]]))}
function talk0(o){G.qskip=o.n;talk(o)}
/* ===== 苦手キー修行 ===== */
function weakTrain(){const mk=H.mk||{},kc=H.kc||{},ks=Object.keys(mk).filter(k=>mk[k]>=2).sort((a,b)=>mk[b]/(mk[b]+(kc[b]||0))-mk[a]/(mk[a]+(kc[a]||0))).slice(0,3);
 if(!ks.length){say([['しはん','まだ 苦手な キーが 見つからん。たくさん 戦ってから おいで。']]);return}
 const all=[...W[0],...W[1],...W[2]],sc=w=>{const r=guide(w,'').rest;return ks.reduce((a,k)=>a+r.split(k).length-1,0)},pool=all.filter(w=>sc(w)>=2);const L=[];for(let i=0;i<60;i++){const w=rand(pool.length>8?pool:all);L.push([w,w])}
 say([['しはん',`おぬしの 苦手は「${ks.join('・')}」の キーじゃ。それが たくさん 入った ことばで 30びょう 特訓じゃ！`]],()=>challenge({t:'苦手キー修行：'+ks.join(' '),s:'30びょうで 何語 打てる？',words:L,time:30,score:1,end(ok,c){play();const n=c.i,good=n>=10;if(good){H.medal=(H.medal||0)+1;H.gold+=50;ks.forEach(k=>H.mk[k]=Math.floor(H.mk[k]/2))}say([['しはん',n+'語！'+(good?' よく がんばった！ メダル1まいと 50ゴールドを やろう。苦手が すこし へったぞ。':' 10語を めざして また 来い！')]]);save()}}))}
/* ===== のりもの ターボ ===== */
function drawTurbo(px,py){const g0=guide(G.vw,run(G.vw,G.buf).length?G.buf:''),F=15*DPR,x=px(H.x),y=py(H.y-(H.ride==='bird'?62:46));cx.font=`${F}px DotGothic16,monospace`;const w1=cx.measureText(G.vw).width+20*DPR;cx.fillStyle='#17122bf0';cx.strokeStyle=G.boost>0?'#5cf0ff':'#ffd25e';cx.lineWidth=2*DPR;cx.beginPath();cx.roundRect(x-w1/2,y-F,w1,F*2.2,6*DPR);cx.fill();cx.stroke();cx.textAlign='left';cx.textBaseline='middle';let X=x-w1/2+10*DPR;const d=G.vw.slice(0,g0.n);cx.fillStyle='#ff8a5c';cx.fillText(d,X,y-F*.2);X+=cx.measureText(d).width;cx.fillStyle='#fff';cx.fillText(G.vw.slice(g0.n),X,y-F*.2);cx.textAlign='center';cx.font=`${11*DPR}px DotGothic16,monospace`;cx.fillStyle=G.boost>0?'#5cf0ff':'#b9afdb';cx.fillText(G.boost>0?'ターボ中！':'打つと ターボ',x,y+F*.75)}
/* ===== つり橋 ===== */
function bridgeCheck(){const b=G.m.br;if(H.done[b.id])return false;const tx=H.x/T|0,ty=H.y/T|0;if((ty!==b.y&&ty!==b.y-1)||(tx!==b.x0&&tx!==b.x1))return false;const dir=tx===b.x0?1:-1;for(const k in K)K[k]=0;
 const L=[];let last='';for(let i=0;i<6;i++){let w;do w=pick(i<3?0:1);while(w===last);last=w;L.push([w,w])}
 challenge({t:'つり橋を わたれ！',s:'ゆれる つり橋。時間内に 6つ 打たないと おちてしまう！',words:L,time:6*[4.2,3,2.3][H.diff],end(ok){play();if(ok){H.done[b.id]=1;for(let x=b.x0+1;x<b.x1;x++)for(const y of[b.y-1,b.y])G.m.t[y*G.m.w+x]=4;H.x=(dir>0?b.x1+1:b.x0-1)*T+8;sfx.get();toast('わたりきった！');save()}else{H.x=(dir>0?b.x0-1:b.x1+1)*T+8;H.hp=Math.max(1,H.hp-Math.round(H.mh*.1));G.shake=.5;sfx.hurt();toast('おちてしまった…… もう一度！');hud()}}});return true}
function drawBridge(px,py){const b=G.m.br;for(let x=b.x0+1;x<b.x1;x++){const X=px(x*T),Y=py((b.y-1)*T);cx.fillStyle='#6b4436';cx.fillRect(X,Y+3*SC,T*SC,1*SC);cx.fillRect(X,Y+(T*2-4)*SC,T*SC,1*SC);for(let i=0;i<4;i++){cx.fillStyle=i%2?'#a8744e':'#c98a4a';cx.fillRect(X+i*4*SC,Y+5*SC,3*SC,(T*2-10)*SC)}}
 if(!H.done[b.id])for(const x of[b.x0,b.x1]){cx.fillStyle='#ffd25e';cx.font=`${9*SC}px DotGothic16,monospace`;cx.textAlign='center';cx.fillText('つり橋',px(x*T+8),py((b.y-1)*T-2))}}
