/* ===== 長い旅 と クリア後 (game.js のあとに読む) ===== */
/* --- 色を変えた 新しいモンスター --- */
const recolor=(base,f)=>S[base].map(s=>{const c=cnv(s.w,s.h),g=c.getContext('2d');g.filter=f;g.drawImage(s.c,0,0);return{c,g:grayOf(c),w:s.w,h:s.h}});
const NEWK={
 dslime:['slime','hue-rotate(190deg) saturate(1.6) brightness(1.7)','スナムゴン',20,13,1],scorp:['rock','hue-rotate(150deg) saturate(2) brightness(1.5)','サソリイワ',34,16,1],dbat:['bat','hue-rotate(200deg) saturate(2) brightness(1.9)','スナコウモリ',18,13,2],
 frog:['slime','hue-rotate(260deg) saturate(1.8) brightness(1.3)','ヌマムゴン',24,13,1],mshroom:['shroom','hue-rotate(60deg) saturate(1.4)','ドクヌマダケ',26,13,2],wisp:['ghost','hue-rotate(250deg) saturate(2) brightness(.95)','ヌマビ',24,14,2],
 fslime:['slime','hue-rotate(110deg) saturate(3) brightness(1.6)','ホムラムゴン',30,17,2],magma:['rock','hue-rotate(120deg) saturate(3) brightness(1.4)','マグマイワ',50,20,2],fbat:['bat','hue-rotate(100deg) saturate(3) brightness(1.6)','ヒノコウモリ',26,17,2],
 harpy:['bat','hue-rotate(320deg) saturate(.6) brightness(2.4)','カゼハネ',32,18,2],cknight:['knight','hue-rotate(200deg) saturate(1.5) brightness(1.9)','てんくうのきし',56,20,3],cghost:['ghost','hue-rotate(200deg) saturate(1.5) brightness(1.4)','ソラボウレイ',36,19,3],
 dknight:['knight','hue-rotate(110deg) saturate(2) brightness(.85)','ナナシのこのえ',70,23,3],dcaster:['shroom','hue-rotate(200deg) saturate(.4) brightness(.6)','やみまどうし',48,22,3],shade:['ghost','saturate(0) brightness(.5)','カゲボウレイ',44,22,3]};
for(const k in NEWK){const[b,f,n,hp,d,t]=NEWK[k];S[k]=recolor(b,f);EK[k]={s:k,hp,d,t,sp:14,fade:b==='ghost'&&t>2?1:0};BN[k]=n;BIV[k]={slime:6.5,rock:7.5,bat:5.2,shroom:7,ghost:6,knight:5.6}[b];if(b==='shroom'||k==='wisp')MAGIC[k]=1;EK_S[k]=k;PETHUE[k]='brightness(1.2) saturate(1.3)'}
Object.assign(PETK,{dslime:{n:'サンディ',y:'すなむごん',hp:60,atk:12,iv:5,sk:'heal',sn:'すなのいやし'},scorp:{n:'サソリン',y:'さそりいわ',hp:100,atk:15,iv:6,sk:'guard',sn:'かばう'},dbat:{n:'サバト',y:'すなこうもり',hp:50,atk:12,iv:3.8,sk:'double',sn:'すなかみつき'},
 frog:{n:'ケロ',y:'ぬまむごん',hp:64,atk:12,iv:5,sk:'heal',sn:'ぬまのいやし'},mshroom:{n:'ドクキノ',y:'どくぬまだけ',hp:66,atk:13,iv:5.5,sk:'magic',sn:'どくのきり'},wisp:{n:'ヒュー',y:'ぬまび',hp:60,atk:14,iv:5,sk:'freeze',sn:'まよいび'},
 fslime:{n:'メラ',y:'ほむらむごん',hp:76,atk:17,iv:5,sk:'magic',sn:'ひのたま'},magma:{n:'マグ',y:'まぐまいわ',hp:140,atk:20,iv:6,sk:'guard',sn:'マグマのかべ'},fbat:{n:'ヒパタ',y:'ひのこうもり',hp:64,atk:17,iv:3.8,sk:'double',sn:'ほのおかみつき'},
 harpy:{n:'ピィ',y:'かぜはね',hp:80,atk:19,iv:3.6,sk:'double',sn:'かまいたち'},cknight:{n:'セイヤ',y:'てんくうのきし',hp:150,atk:26,iv:5,sk:'smash',sn:'てんくうぎり'},cghost:{n:'ソラリ',y:'そらぼうれい',hp:90,atk:22,iv:5,sk:'freeze',sn:'くものいき'},
 dknight:{n:'クロウ',y:'ななしのこのえ',hp:180,atk:30,iv:5,sk:'smash',sn:'やみぎり'},dcaster:{n:'ヤミィ',y:'やみまどうし',hp:110,atk:26,iv:5.5,sk:'magic',sn:'やみのいかずち'},shade:{n:'カゲ',y:'かげぼうれい',hp:100,atk:26,iv:5,sk:'freeze',sn:'かげしばり'}});
Object.assign(HAB,{desert:['dslime','scorp','dbat','dslime'],swamp:['frog','mshroom','wisp','frog'],volcano:['fslime','magma','fbat','fslime'],sky1:['harpy','cghost','harpy'],sky2:['harpy','cghost','cknight'],sky3:['cknight','cghost','harpy'],castle:['dknight','shade','dcaster','knight'],castle2:['dknight','shade','dcaster']});
HAB.abyss=Object.keys(NEWK).concat(['knight','caster','rock']);
Object.assign(MAT,{dslime:'すなのけっしょう',scorp:'すなのけっしょう',dbat:'すなのけっしょう',frog:'ぬまのしずく',mshroom:'ぬまのしずく',wisp:'ぬまのしずく',fslime:'ほのおのいし',magma:'ほのおのいし',fbat:'ほのおのいし',harpy:'てんくうのはね',cknight:'てんくうのはね',cghost:'てんくうのはね',dknight:'やみのかけら',dcaster:'やみのかけら',shade:'やみのかけら',sphinx:'きょぞうのかく',gama2:'ぬしのおうかん',dragon:'りゅうのうろこ',skyd:'りゅうのうろこ',dkB:'やみのかけら'});
/* --- 竜の ドット絵 --- */
const drag=(R,W,E)=>[0,1].map(k=>{const p=new Px(70,58);p.t(30,24,4,k?2:14,14,30,W[1]).t(30,24,4,k?2:14,22,8,W[0]).t(40,24,66,k?2:14,56,30,W[1]).t(40,24,66,k?2:14,48,8,W[0]);
 p.e(35,38,15,12,R).t(22,42,2,54,10,40,R[0]).t(10,40,2,54,0,46,R[1]).e(46,20,6,9,R).e(50,12,8,6,R).t(54,8,66,14,56,16,R[1]).t(46,6,44,-2,49,6,'#fff8d0').t(52,6,54,-2,55,7,'#fff8d0').r(52,10,3,2,E).e(35,42,9,7,['#d8b060','#f4d890','#fff4c0']);
 for(let i=0;i<4;i++)p.r(28+i*4,30,2,2,R[2]);p.r(22,48,6,8,R[0]).r(42,48,6,8,R[0]).r(21,55,8,2,'#fff8d0').r(41,55,8,2,'#fff8d0');return p.o().done()});
S.dragon=drag(['#8a1a1a','#d8402a','#ff9a5a'],['#6a1010','#b8302a'],'#ffe24a');S.skyd=drag(['#5a7ab0','#c8dcff','#ffffff'],['#4a6aa0','#9ac0f0'],'#5cf0ff');
S.sphinx=recolor('golem','sepia(.6) saturate(1.8) brightness(1.45)');S.gama2=recolor('toad','hue-rotate(230deg) saturate(1.6)');S.dkB=recolor('knight','hue-rotate(110deg) saturate(2.2) brightness(.8)');S.kingS=recolor('king','hue-rotate(160deg) saturate(2.5) brightness(1.6)');
Object.assign(BK,{sphinx:{n:'砂の巨像',hp:420,d:15,t:2,sp:8},gama2:{n:'ぬまの大ガマ王',hp:400,d:15,t:2,sp:12,fade:1},dragon:{n:'ほのおの竜',hp:560,d:18,t:3,sp:12},skyd:{n:'てんくうの竜',hp:660,d:19,t:3,sp:14,fade:1},dkB:{n:'やみの騎士団長',hp:620,d:20,t:3,sp:12}});
BK.king.hp=950;BK.king.d=21;
Object.assign(BIV,{sphinx:5.2,gama2:4.6,dragon:4.4,skyd:4.2,dkB:4.4});Object.assign(MAGIC,{gama2:1,dragon:1,skyd:1});
const BOSSTALK={sphinx:'……ナモナキ モノヨ。コノ 砂ノ 下デ ネムレ。',gama2:'ゲロロ…… 兄者を たおしたのは おまえか！',dragon:'ゴオオ…… 言葉など、炎で 焼きつくしてくれる！',skyd:'天にまで のぼってくるとは。その 言葉の力、ためしてやろう。',dkB:'魔王さまの もとへは 行かせぬ！'};
/* --- 宝玉 --- */
const ORB={sphinx:['すな','砂の宝玉'],gama2:['みず','水の宝玉'],dragon:['ほのお','炎の宝玉'],skyd:['かぜ','風の宝玉']};
const castleOK2=()=>['と','も','し'].every(k=>H.kk.includes(k))&&(H.orb||[]).length>=4;
/* --- 新しい 装備 --- */
Object.assign(EQ,{fude9:{s:'w',n:'さばくの剣',atk:22,c:'#ffd27a'},fude10:{s:'w',n:'りゅうの剣',atk:30,c:'#ff6a3a'},fude11:{s:'w',n:'てんくうの剣',atk:36,c:'#bfe6ff'},fude12:{s:'w',n:'にじの剣',atk:48,crit:.12,c:'rainbow'},fude13:{s:'w',n:'ちゃんぴおんの剣',atk:40,crit:.08,c:'#ffd25e'},
 coat10:{s:'a',n:'すなのよろい',df:11,mh:35},coat11:{s:'a',n:'りゅうのよろい',df:15,mh:50},coat12:{s:'a',n:'てんくうの羽衣',df:13,mh:40,spd:10},coat13:{s:'a',n:'やみのよろい',df:18,mh:60},
 acc9:{s:'x',n:'すなのお守り',mh:30,lucky:.3},acc10:{s:'x',n:'やみの指輪',atk:6,crit:.18},acc11:{s:'x',n:'はやうちの腕輪',atk:8,crit:.1},acc12:{s:'x',n:'ことだまのかんむり',mm:30,lucky:.45},acc13:{s:'x',n:'ぬまのペンダント',mh:40,petb:.3}});
const R2=[['coat10',{すなのけっしょう:4,きょぞうのかく:1},200],['acc9',{すなのけっしょう:3},150],['acc13',{ぬまのしずく:3,ぬしのおうかん:1},220],['fude10',{りゅうのうろこ:2,ほのおのいし:3},320],['coat11',{りゅうのうろこ:2,ほのおのいし:2},340],['coat12',{てんくうのはね:4},300],['fude11',{てんくうのはね:3,りゅうのうろこ:1},420],['coat13',{やみのかけら:4},420],['acc10',{やみのかけら:3},380]];
for(const rc of R2){RECIPE.push(rc);const[id]=rc,e=EQ[id],p={...e,n:e.n+'＋'};for(const k of['atk','df','mh','mm'])if(e[k])p[k]=e[k]+(k==='mh'?15:k==='mm'?5:3);if(e.crit)p.crit=e.crit+.04;if(e.lucky)p.lucky=e.lucky+.1;if(e.petb)p.petb=e.petb+.15;EQ[id+'p']=p}
/* --- エリアの 名前・地形・音 --- */
Object.assign(JN,{desert:'砂の遺跡',swamp:'ぬまの神殿',volcano:'ほのおの火山',sky1:'天空の塔 1かい',sky2:'天空の塔 2かい',sky3:'天空の塔 さいじょうかい',castle2:'名無しの城 玉座の間',abyss:'うら世界'});
const TT=(f,p,wall,top,face)=>({f,p,wall,top,face});
Object.assign(TH,{desert:TT(['#e8c870','#d4b05a','#f4dc90'],['#c89a5a','#b4864a','#dcb070'],'rock','#6a4a2a',['#a8783a','#8a5e2a']),swamp:TT(['#4a6a4a','#3c5a3c','#5a7a50'],['#6a5a3a','#5a4a2e','#7a6a48'],'tree'),
 volcano:TT(['#5a4040','#4a3434','#6e5050'],['#8a3a2a','#7a2e22','#a84a30'],'rock','#2a1414',['#5a2a22','#3a1a16']),sky:TT(['#d8e6ff','#c8d8f4','#f0f6ff'],['#ffe9a0','#f0d880','#fff4c8'],'rock','#6a7ab0',['#a8b8e8','#8898cc']),
 abyss:TT(['#2a1a3a','#22142e','#3a2450'],['#4a2a6a','#3a2056','#5a3a7a'],'rock','#0a0612',['#2a1a40','#1a1030'])});
TH.sky1=TH.sky2=TH.sky3=TH.sky;TH.castle2=TH.castle;
Object.assign(DECO,{desert:[['stone',['すなのいわ','いしのはしら','こわれたぞう']],['crystal',['すなのけっしょう','こはく']],['vase',['つぼ','すなのつぼ']]],swamp:[['mush',['ぬまだけ','ひかりだけ']],['bush',['ぬまぐさ','あし']],['flower',['はす','すいれん']],['stone',['こけいし']]],
 volcano:[['crystal',['ようがんせき','ほのおのいし','ひのけっしょう']],['stone',['くろいし','かざんだん']]],sky:[['lamp',['てんくうのあかり','ほしのとうろう']],['flag',['かぜのはた']],['crystal',['くものけっしょう']]],abyss:[['crystal',['やみのけっしょう','わすれいし']],['lamp',['あおいひ']]]});
DECO.sky1=DECO.sky2=DECO.sky3=DECO.sky;DECO.castle2=DECO.castle;
Object.assign(BG,{desert:['#f0a060','#ffe0a0','#c89a5a','#e8c870'],swamp:['#3a4a3a','#8aa880','#3c5a3c','#4a6a4a'],volcano:['#2a0a0a','#a8402a','#4a3434','#6e5050'],sky:['#5aa8f0','#e8f4ff','#c8d8f4','#f0f6ff'],abyss:['#05030a','#3a1a5a','#22142e','#3a2450']});
BG.sky1=BG.sky2=BG.sky3=BG.sky;BG.castle2=BG.castle;
Object.assign(SONG,{desert:[[0,1,4,5,7,5,4,1,0,-9,1,4,5,4,1,-9],165,.22],swamp:[[0,-9,3,-9,2,0,-9,-2,0,-9,3,5,3,2,0,-9],131,.26],volcano:[[0,0,3,0,6,5,3,0,0,0,3,0,7,6,5,3],110,.16],sky:[[7,9,12,9,7,4,2,4,7,9,12,14,12,9,7,-9],262,.2],abyss:[[0,-9,-9,1,-9,-9,6,-9,-9,5,-9,-9,1,-9,0,-9],98,.3]});
SONG.sky1=SONG.sky2=SONG.sky3=SONG.sky;SONG.castle2=SONG.castle;
const AREA_T={village:0,forest:1,cave:2,snow:3,desert:3.2,swamp:3,volcano:4.2,sky1:5,sky2:5.3,sky3:5.6,castle:6.2,castle2:6.6};
/* --- ダンジョンを つくる --- */
const AREA2={desert:{seed:301,rooms:6,boss:'sphinx',exit:1,bridge:1,door:1,deco:26,chest:['fude9','mat:すなのけっしょう']},swamp:{seed:401,rooms:6,boss:'gama2',exit:1,door:1,deco:28,dark:1,chest:['acc13','mat:ぬまのしずく']},volcano:{seed:501,rooms:7,boss:'dragon',exit:1,bridge:1,door:1,deco:28,chest:['mat:ほのおのいし','mat:りゅうのうろこ']},
 sky1:{seed:601,rooms:5,exit:1,next:'sky2',deco:16,chest:['mat:てんくうのはね']},sky2:{seed:611,rooms:6,bridge:1,door:1,prev:'sky1',next:'sky3',deco:18,chest:['acc11']},sky3:{seed:621,rooms:5,prev:'sky2',boss:'skyd',deco:18,chest:['mat:てんくうのはね','coat12']},
 castle2:{seed:701,rooms:6,prev:'castle',boss:'king',deco:22,chest:['mat:やみのかけら','acc10']},abyss:{seed:801,rooms:5,bridge:1,door:1,prev:'@up',next:'abyss',deco:14,chest:['mat:やみのかけら']}};
function genLayout(name){const A=AREA2[name],ab=name==='abyss',fl=ab?(H.abF||1):0,r=rng(A.seed+fl*37),rooms=[],n=A.rooms+(ab?Math.min(3,fl/10|0):0);let x=2,y=10;
 const bk=ab?(fl%5===0?'ab'+fl:null):A.boss;
 for(let i=0;i<n;i++){const last=i===n-1,rw=last&&bk?12:5+(r()*5|0),rh=last&&bk?9:4+(r()*4|0);y=Math.max(3,Math.min(22-rh,y+((r()-.5)*12|0)));rooms.push({x,y,w:rw,h:rh});x+=rw+3+(r()*4|0)}
 const w=x+2,h=28,side=[];for(let i=1;i<n-1;i++)if(r()<.6){const R0=rooms[i],up=R0.y>12;side.push({x:R0.x+1,y:up?R0.y-7:R0.y+R0.h+3,w:4,h:4,from:R0})}
 if(ab&&bk&&!BK[bk]){const L=['sphinx','gama2','dragon','skyd','dkB','golem','queen','toad'],k=fl===30?'kingS':L[(fl/5|0)%L.length];S[bk]=S[k];BK[bk]=fl===30?{n:'ことだまの化身',hp:3200,d:30,t:3,sp:12,fade:1}:{n:'うらの '+(BK[k]||{n:k}).n,hp:Math.round((BK[k].hp||400)*(1+fl*.09)),d:Math.round((BK[k].d||15)+fl*.5),t:3,sp:12};BIV[bk]=fl===30?3.8:4.4;MAGIC[bk]=1;MAT[bk]='やみのかけら'}
 return{w,h,seed:A.seed+fl,carve({R,L,O,st,m}){const c=q=>[q.x+(q.w>>1),q.y+(q.h>>1)];rooms.forEach(q=>R(q.x,q.y,q.x+q.w-1,q.y+q.h-1));
  for(let i=1;i<n;i++){const[a,b]=c(rooms[i-1]),[cc,d]=c(rooms[i]);L(a,b,cc,b,1);L(cc,b,cc,d,1)}
  side.forEach((s,i)=>{R(s.x,s.y,s.x+s.w-1,s.y+s.h-1);const[a,b]=c(s.from);L(s.x+1,b,s.x+1,s.y+2,1);const it=A.chest[i%A.chest.length];O('chest',s.x+1,s.y+1,{w:'たからばこ',get:it})});
  const f0=rooms[0],[sx,sy]=c(f0);
  if(A.exit){R(0,sy-1,f0.x,sy+1,1);m.ex.push([0,sy-1,0,sy+1,'field',0,0]);m.start=[1,sy]}else{O('stairs',f0.x+1,f0.y+1,{to:A.prev,dn:1});m.start=[f0.x+2,sy]}
  st(f0.x+f0.w-2,f0.y+1);const lr=rooms[n-1],[ex,ey]=c(lr);
  if(bk){m.boss={k:bk,x:ex,y:ey};if(A.next||ab)O('stairs',ex,lr.y+1,{to:ab?'abyss':A.next,need:bk,abn:ab})}else if(A.next)O('stairs',ex,ey,{to:A.next,abn:ab});
  if(A.door&&n>=4){const R1=rooms[1],[,b1]=c(R1),gx=R1.x+R1.w;if(rooms[2].x-gx>=2){const id=name+fl+':rd';O('gate',gx,b1-1,{g:id,riddle:1,lead:1,spr:'door'});O('gate',gx,b1,{g:id,riddle:1,spr:'door'})}}
  if(A.bridge&&n>=5){const i=2,R0=rooms[i],R1=rooms[i+1],[,by]=c(R0),x0=R0.x+R0.w,x1=R1.x-1;if(x1-x0>=2){const id=name+fl+':br';m.br={x0,x1,y:by,id};if(!H.done[id])for(let x=x0+1;x<x1;x++)for(const y of[by-1,by])m.t[y*m.w+x]=2}}
  if(A.dark)m.dark=1}}}
/* --- 階段 --- */
S.stairs=[(()=>{const p=new Px(18,18);for(let i=0;i<5;i++)p.r(2+i,2+i*3,14-i*2,3,['#d8d4e8','#b8b4cc','#9894b0','#78748f','#5a566f'][i]);p.r(1,1,16,1,'#5a566f');return p.o().done()})()];
S.stairsD=[(()=>{const p=new Px(18,18);p.r(1,1,16,16,'#1a1426');for(let i=0;i<4;i++)p.r(3+i*1,3+i*3,12-i*2,2,['#78748f','#5a566f','#3e3a52','#2a2640'][i]);return p.o().done()})()];
function useStairs(o){if(o.to==='@up'){choice('うら世界から 出る？',`いまは B${H.abF}。5かいごとの 記録から また はじめられる`,[['出る','大陸へ もどる',()=>{play();const l=LOC.abyss;enter('field',l.x,l.y+1)}],['やめる','',play]]);return}
 if(o.abn&&!o.dn){H.abF=(H.abF||1)+1;H.f.abBest=Math.max(H.f.abBest||0,H.abF);if(H.abF%5===1)H.abCk=H.abF}
 sfx.ok(6);const m0=build(o.to);let s=m0.start;if(o.dn){const up=m0.o.find(x=>x.k==='stairs'&&!x.dn);if(up)s=[up.tx,up.ty+1]}enter(o.to,s[0],s[1]);if(o.to==='abyss'){toast('うら世界 B'+H.abF);if(H.abF===30)toast('さいごの かいそう…… 何かが いる')}}
/* --- フィールドの 新しい 場所 --- */
const icon=(f)=>{const p=new Px(34,34);f(p);return[p.o().done()]};
S.ruins=icon(p=>{p.r(2,26,30,6,'#c89a5a');for(const x of[4,12,20,28])p.r(x,8+(x%3)*3,4,18,'#e8d0a0').r(x,8+(x%3)*3,1,18,'#fff0c8');p.r(2,6,30,3,'#d8b880');p.r(14,18,6,8,'#4a2a1a')});
S.swampT=icon(p=>{p.r(4,16,26,16,'#5a6a5a').t(17,2,1,17,33,17,'#3a5a4a').r(13,22,8,10,'#1a2a1a');for(const x of[6,26])p.r(x,16,3,16,'#7a8a7a');p.e(8,30,4,2,'#3a6a8a').e(28,31,5,2,'#3a6a8a')});
S.volc=icon(p=>{p.t(17,4,0,32,34,32,'#5a3a34').t(17,4,17,32,34,32,'#3a2420').r(13,4,8,3,'#ff6a1f').t(17,6,12,16,22,16,'#ff8a2a');for(let i=0;i<4;i++)p.r(10+i*4,1-i%2,2,2,'#ffb03a')});
S.tower=icon(p=>{p.r(11,4,12,28,'#e8eefc').r(11,4,3,28,'#fff').r(20,4,3,28,'#b8c4e0').t(17,-4,9,5,25,5,'#5a7ab0');for(let y=9;y<30;y+=6)p.r(15,y,4,3,'#5cf0ff');p.r(8,30,18,3,'#a8b8d8')});
S.abyssG=icon(p=>{p.e(17,22,15,9,['#1a0a2a','#3a1a5a','#7a3ab0']).e(17,22,10,6,'#05030a');for(let i=0;i<5;i++)p.r(8+i*4,10+(i%2)*4,2,3,'#b052ff')});
Object.assign(LOC,{swamp:{x:16,y:52,area:'swamp',spr:'swampT',n:'ぬまの神殿'},desert:{x:86,y:50,area:'desert',spr:'ruins',n:'砂の遺跡'},volcano:{x:86,y:13,area:'volcano',spr:'volc',n:'ほのおの火山'},sky:{x:84,y:32,area:'sky1',spr:'tower',n:'天空の塔'},abyss:{x:21,y:40,area:'abyss',spr:'abyssG',n:'うら世界',post:1}});
/* --- 闘技場 --- */
const ARENA={speed:['スピード','30秒で 何語 打てる？',[8,12,16,21]],nomiss:['ノーミス','1回でも ミスしたら おわり',[5,10,15,22]],long:['ながい文','60秒で ながい文を 何本？',[2,4,6,8]]};
const RANKN=['C','B','A','S'];
function arena(){H.ar=H.ar||{};choice('タイピング闘技場',`メダル ${H.medal||0}まい　ランクを あげると メダルが もらえる`,[...Object.entries(ARENA).map(([k,[n,d]])=>[n,`${d}<br>さいこう：${H.ar[k]!=null?H.ar[k]+'（'+rankOf(k,H.ar[k])+'）':'まだ'}`,()=>arenaGo(k)]),['メダルこうかん','とくべつな そうびと こうかん',medalShop],['やめる','',play]])}
const rankOf=(k,v)=>{const t=ARENA[k][2];let r='-';t.forEach((x,i)=>{if(v>=x)r=RANKN[i]});return r};
function arenaGo(k){const L=[];let last='';const pool=k==='long'?[...CHANT,...LOCK].map(c=>[c[0],c[1]]).concat(W[3].map(w=>[w,w])):null;
 for(let i=0;i<120;i++){let w;do w=pool?rand(pool):(x=>[x,x])(rand(W[i%4===3?2:i%2]));while(w[1]===last);last=w[1];L.push(w)}
 say([['うけつけ',`${ARENA[k][0]}コース、はじめ！`]],()=>challenge({t:ARENA[k][0]+'コース',s:ARENA[k][1],words:L,time:k==='nomiss'?0:k==='long'?60:30,score:1,nomiss:k==='nomiss',end(ok,c){play();const v=c.i,old=H.ar[k],r=rankOf(k,v),or=old!=null?rankOf(k,old):'-';H.ar[k]=Math.max(old||0,v);
  const ri=RANKN.indexOf(r),oi=RANKN.indexOf(or);let md=0;for(let i=oi+1;i<=ri;i++)md+=[1,2,3,5][i];H.medal=(H.medal||0)+md;if(r==='S')H.f.arS=1;
  sfx.get();say([['うけつけ',`${v}！ ランク ${r}`+(v>(old||0)?'　しんきろく！':'')+(md?`　メダルを ${md}まい もらった！`:'')]],arena);save()}}))}
function medalShop(){const L=[['acc11',5],['acc12',10],['fude13',15]];choice('メダルこうかん',`メダル ${H.medal||0}まい`,[...L.map(([id,p])=>[EQ[id].n+(H.bag.includes(id)?' ✓':''),`メダル${p}まい　${eqDesc(id)}`,()=>{if((H.medal||0)<p){sfx.miss();toast('メダルが たりない');medalShop();return}H.medal-=p;play();got(id,medalShop)}]),['もどる','',arena]])}
/* --- 図鑑と じっせき --- */
const ACH=[['はじめての しょうり',()=>dexSum()>=1],['まもの 100たい',()=>dexSum()>=100],['まもの 500たい',()=>dexSum()>=500],['50コンボ',()=>H.top>=50],['100コンボ',()=>H.top>=100],['仲間 5しゅるい',()=>petKinds()>=5],['仲間 15しゅるい',()=>petKinds()>=15],['仲間 ぜんしゅるい',()=>petKinds()>=Object.keys(PETK).length],
 ['宝玉を 4つ',()=>(H.orb||[]).length>=4],['魔王を たおす',()=>!!H.f.clear],['うら世界 B10',()=>(H.f.abBest||0)>=10],['うら世界 B20',()=>(H.f.abBest||0)>=20],['ことだまの化身を たおす',()=>!!H.f.ab30],['闘技場で ランクS',()=>!!H.f.arS],['名品を つくる',()=>!!H.f.meihin],['レベル 30',()=>H.lv>=30],['ゴールド 3000',()=>(H.gold||0)>=3000]];
const mastN=()=>Object.values(H.wm||{}).filter(v=>v>=5).length;
ACH.push(['ことばマスター 30こ',()=>mastN()>=30],['とくぎを ぜんぶ',()=>SKL.every(([k])=>H.sk&&H.sk[k])],['おねがいを 6つ',()=>Object.keys(QUEST).every(n=>H.f['q'+n])]);
const dexSum=()=>Object.values(H.dex||{}).reduce((a,b)=>a+b,0),petKinds=()=>new Set((H.pets||[]).map(p=>p.k).concat(H.petSeen||[])).size;
function dexMenu(){H.ach=H.ach||{};let nw=0;ACH.forEach(([n,f])=>{if(f()&&!H.ach[n]){H.ach[n]=1;nw++}});if(nw){H.medal=(H.medal||0)+nw*2;sfx.get()}
 const ks=Object.keys(EK),seen0=0,seen=ks.filter(k=>(H.dex||{})[k]).length,got=ACH.filter(([n])=>H.ach[n]).length;
 choice('ずかん と じっせき',`まもの ${seen}/${ks.length}しゅるい　たおした数 ${dexSum()}　仲間 ${petKinds()}/${Object.keys(PETK).length}しゅるい　じっせき ${got}/${ACH.length}<br>ことばマスター ${mastN()}こ　とくぎ ${SKL.filter(([k])=>H.sk&&H.sk[k]).map(x=>x[1]).join('・')||'なし'}　さいこう ${H.bestK||0}打/分`+(nw?`<br>あたらしい じっせき ${nw}こ！ メダル +${nw*2}`:''),[['まもの図鑑','見つけた まもの',()=>{choice('まもの図鑑',ks.map(k=>(H.dex||{})[k]?`${BN[k]||k}×${H.dex[k]}（じゃくてん：${EJ[WEAK[k]]||'なし'}）`:'？？？').join('　'),[['もどる','',dexMenu]])}],['じっせき','たっせいした もの',()=>{choice('じっせき',ACH.map(([n])=>(H.ach[n]?'★':'☆')+n).join('　'),[['もどる','',dexMenu]])}],['もどる','',()=>{G.mode='play';pause()}]])}
