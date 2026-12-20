/* ===== ドラクエ風の たたかい (戦う時だけ ローマ字を打つ) ===== */
const BN={slime:'ムゴン',bat:'ヤミコウモリ',shroom:'ノロイダケ',rock:'イワオトコ',ghost:'ユキボウレイ',knight:'ナナシのきし',caster:'マドウダケ'};
const BIV={slime:7,bat:5.6,shroom:7.5,rock:8,ghost:6.5,knight:6,caster:7,toad:4.6,golem:5.4,queen:4.6,king:4.2};
const MAGIC={shroom:1,caster:1,toad:1,queen:1,king:1};
const BG={village:['#4aa8f0','#bfeaff','#3f8a52','#7cc95c'],forest:['#2f6f9a','#a8e0c8','#2f6e3a','#4ea653'],cave:['#0e0a1e','#2a2246','#3a3058','#5c5278'],snow:['#6f9ed0','#e6f2fc','#a9c6e8','#f4fbff'],castle:['#140e28','#3b2f6d','#2a2148','#6a6390']};
const DEFW=['よけろ','まもれ','かわせ','ふせげ','はじけ','たえろ','うけろ','さけろ'];
const ULTS=['やみよすべてをのみこめ','なまえなどきえてしまえ','いかりのほのおよもえあがれ','こおりのねむりにおちるがいい','だいちよくだけてしずめ','かぜよすべてをふきとばせ','ことばをまるのみにしてやる','おまえのなもうばってやる'];
const ELEM={fire:['ひのこ','ほのお','たいよう','かえん','やきいも'],water:['みず','あめ','なみ','しずく','たきつぼ'],wind:['かぜ','つむじ','あらし','そよかぜ','たつまき'],earth:['いわ','だいち','すなはま','がんせき','つちくれ'],light:['ひかり','あさひ','にじ','きらめき','ながれぼし']};
const EJ={fire:'ほのお',water:'みず',wind:'かぜ',earth:'つち',light:'ひかり'};
const WEAK={slime:'fire',bat:'wind',shroom:'fire',rock:'water',ghost:'light',knight:'light',caster:'wind',dslime:'water',scorp:'water',dbat:'wind',frog:'fire',mshroom:'fire',wisp:'light',fslime:'water',magma:'water',fbat:'water',harpy:'earth',cknight:'earth',cghost:'light',dknight:'light',dcaster:'light',shade:'light',toad:'fire',golem:'water',queen:'fire',sphinx:'water',gama2:'fire',dragon:'water',skyd:'earth',dkB:'light',king:'light'};
const BNAME={toad:'おおがま',golem:'ごーれむ',queen:'こおりのじょおう',sphinx:'すなのきょぞう',gama2:'ぬまのおおがま',dragon:'ほのおのりゅう',skyd:'てんくうのりゅう',dkB:'やみのきしだんちょう',king:'まおうななし'};
const SKL=[['q','はやうち名人',()=>(H.bestK||0)>=100,'はやうちボーナスが 1.4ばいに！'],['p','せいかく名人',()=>H.keys>=600&&H.keys/Math.max(1,H.keys+H.miss)>=.95,'パーフェクトボーナスが 1.25ばいに！'],['kb','ことだまの剣舞',()=>(H.bestK||0)>=160,'コンボの 力が 2ばいに！'],['nr','ねんりき',()=>(H.bestK||0)>=220,'詠唱ゲージが 1.5ばい たまる！']];
const Battle=(()=>{
 let B=null;const st=$=>document.getElementById($);
 const el=document.createElement('div');el.id='bt';el.hidden=true;el.innerHTML='<div id="ben"></div><div id="bst"></div><div id="btut" hidden></div><div id="bbt"><div id="bms"></div><div id="bcm"></div></div>';st('stage').append(el);
 const css=document.createElement('style');css.textContent=`#bt{position:absolute;inset:0;pointer-events:none;--pb:130px}
#ben{position:absolute;top:12px;left:12px;display:grid;gap:6px;width:min(300px,52vw)}
.eb,#bst{background:#fbfaf2;color:#25233a;border:3px solid #3d3a52;box-shadow:4px 4px 0 #0004;padding:5px 26px 6px 12px;clip-path:polygon(0 0,100% 0,calc(100% - 14px) 100%,0 100%);border-radius:6px 0 0 6px;font-size:16px;line-height:1.25}
.eb .nm,#bst .nm{display:flex;justify-content:space-between;gap:10px;white-space:nowrap}.eb .nm span,#bst .nm span{color:#6a6680}
.hb{display:flex;align-items:center;gap:5px;margin-top:3px}.hb em{font:700 11px/1 sans-serif;font-style:normal;background:#f0a030;color:#fff;padding:2px 4px;border-radius:3px}.hb div{flex:1;height:9px;background:#3d3a52;border-radius:5px;padding:2px}.hb b{display:block;height:100%;border-radius:3px;transition:width .3s}
#bst{position:absolute;right:12px;bottom:calc(var(--pb) + 12px);width:min(330px,60vw);clip-path:polygon(14px 0,100% 0,100% 100%,0 100%);padding:6px 12px 7px 26px;border-radius:0 6px 6px 0}
#bst .num{text-align:right;font-size:18px;letter-spacing:.05em}#bst .mp{height:6px;background:#3d3a52;border-radius:3px;margin-top:3px;overflow:hidden}#bst .mp b{display:block;height:100%;background:#4aa8ff}
#bst .bpt{display:flex;gap:8px;font-size:12px;margin-top:4px;flex-wrap:wrap}#bst .bpt img{width:20px;height:18px;image-rendering:pixelated;vertical-align:middle;margin-right:2px;object-fit:contain}#bst .dn{opacity:.35}
#bst.low .num{color:#d0302a}#bst.hit{animation:sh .3s}@keyframes sh{25%{transform:translate(-6px,2px)}75%{transform:translate(6px,-2px)}}
#bbt{position:absolute;left:0;right:0;bottom:0;display:flex;gap:10px;padding:10px;background:#2e2c40;border-top:4px solid #5a5674}
#bms{flex:1;background:#fff;color:#25233a;border:4px solid #4a4760;border-radius:10px;box-shadow:inset 0 0 0 3px #d6d4e4;padding:10px 18px;font-size:18px;line-height:1.6;min-height:104px}#bms p{margin:0}
#bcm{width:min(46%,400px);flex:none;display:grid;grid-template-columns:1fr 1fr;gap:6px}
.cb{border-radius:12px;border:3px solid #0005;box-shadow:inset 0 3px 0 #fff6,inset 0 -3px 0 #0003;color:#fff;text-shadow:1px 1px 0 #0007;padding:3px 8px;text-align:center;font-size:18px;line-height:1.15;min-height:46px;display:flex;flex-direction:column;justify-content:center;background:var(--c)}
.cb small{font-size:12px;opacity:.92}.cb i{font-style:normal;color:#ffec7a}.cb.no{filter:grayscale(.85) brightness(.75)}.cb.on{outline:3px solid #ffec7a;outline-offset:1px}
#btut{position:absolute;z-index:3;left:12px;bottom:calc(var(--pb) + 14px);width:min(440px,52vw);background:#fff8d8;color:#3a2a10;border:4px solid #ffb020;border-radius:14px;padding:12px 18px;font-size:18px;line-height:1.5;text-align:center;box-shadow:0 6px 0 #0005;animation:tb .5s}#btut small{display:block;color:#a07020;font-size:13px;margin-top:4px}@keyframes tb{from{transform:translateY(14px) scale(.9);opacity:0}}
@media(max-width:620px){#bbt{flex-direction:column;gap:6px;padding:6px}#bcm{width:100%}#bms{min-height:66px;font-size:15px;line-height:1.5;padding:6px 12px}.cb{font-size:15px;min-height:40px}.eb,#bst{font-size:13px}#ben{width:min(230px,58vw)}#btut{font-size:14px;width:auto;right:12px;padding:8px 12px}.eb{padding:2px 22px 3px 8px}.eb .hb{margin-top:1px}#ben{gap:3px}#bst{padding:3px 10px 4px 22px;width:min(250px,64vw)}#bst .num{font-size:14px}.inbt #dp{display:none!important}}`;document.head.append(css);
 const live=()=>B.en.filter(e=>e.hp>0),nm=()=>heroName(),rnd=(a,b)=>a+Math.random()*(b-a);
 const say=(...l)=>{B.msg.push(...l);B.msg=B.msg.slice(-4);B.dirty=1};
 function freeW(L){const u=[...Battle.words(),...Object.values(SPELL).map(s=>s.w)].filter(Boolean);const c=L.filter(w=>!u.some(x=>pre(x,w)));return c.length?rand(c):null}
 function word(e){const t=e.k==='king'&&e.hp>e.mh*.5?2:e.t;e.wk=0;e.chain=null;e.w=pick(t);e.vis=B.t;e.gold=!e.boss&&!B.practice&&Math.random()<.1;
  const el=WEAK[e.k.replace(/^ab\d+$/,'')]||WEAK[e.s];if(el&&!e.gold&&Math.random()<.25){const w=freeW(ELEM[el]);if(w){e.w=w;e.wk=1}}
  else if(!e.boss&&!e.gold&&G.combo>=4&&Math.random()<.15){const L=[];for(let i=0;i<3+(Math.random()<.4);i++){let w;do w=pick(0,true);while(L.some(x=>pre(x,w)));L.push(w)}e.chain=L;e.chainN=L.length;e.w=L[0]}}
 function mk(k,o={}){const d=EK[k]||{},lv=1+tier()*.14;const e={k,s:d.s||k,n:BN[k]||k,hp:Math.round((d.hp||10)*lv*1.7),d:(d.d||6)*(.9+tier()*.08),t:d.t||0,fade:d.fade,iv:BIV[k]||6,hit:0,slash:0,dy:0,px:null,...o};e.mh=e.hp;e.lv=Math.max(1,Math.round(tier()*5+(o.boss?6:1)+Math.random()*2));e.cd=e.iv*rnd(.55,.9)+1.2;return e}
 function start(o){for(const k in K)K[k]=0;G.buf='';
  B={ks:H.keys,tt0:H.tt,tut:H.f.btut2?null:{s:0,t:0},tips:{},pops:[],pt:[],fever:0,wm:0,k0:null,t:0,intro:.75,al:(H.pets||[]).filter(p=>p.on&&p.hp>0).slice(0,3).map(p=>({p,cd:rnd(2,4)})),drops:[],rec:null,en:[],msg:[],boss:o.boss||null,practice:o.practice,over:0,endT:0,xp:0,shake:0,flash:0,fc:'#fff',fl:[],dirty:1};
  if(o.boss){const b=o.boss,d=BK[b.k];B.en.push(mk(b.k,{s:b.k,n:d.n,hp:b.mh,d:d.d,t:d.t,fade:d.fade,boss:1}))}
  else{const c={};o.group.forEach(k=>c[k]=(c[k]||0)+1);const ix={};o.group.forEach(k=>{const e=mk(k);if(c[k]>1){ix[k]=(ix[k]||0)+1;e.n+='ABC'[ix[k]-1]}if(o.practice){e.hp=e.mh=12;e.n='わらにんぎょう'+(e.n.slice(-1)).replace(/[^ABC]/,'')}B.en.push(e)})}
  B.en.forEach(e=>{word(e);if(e.k==='golem')armor(e)});
  const f=B.en[0];say(o.practice?'けいこ はじめ！ わらにんぎょうを たおせ。':o.boss?`${f.n}が あらわれた！`:B.en.length>1?`${BN[f.k]}たちが あらわれた！`:`${f.n}が あらわれた！`);
  G.mode='battle';el.hidden=false;document.body.classList.add('inbt');document.getElementById('hud').hidden=true;['logo','md','dl','toast'].forEach(i=>document.getElementById(i).hidden=true);tone(880,.08,'square',.06);tone(660,.08,'square',.06,.08);tone(990,.15,'square',.06,.16);render()}
 function armor(e){e.parts=[];for(let i=0;i<3;i++){let w;do w=pick(H.diff===2&&i?1:0);while(e.parts.some(q=>pre(q.w,w)));e.parts.push({w,i})}e.w=''}
 const sl=e=>{e.slash=.2;e.hit=.32;sfx.hit()};
 function hit(e,d,crit,how){if(e.hp<=0)return;d=Math.max(1,Math.round(d));e.hp-=d;sl(e);B.fl.push({e,s:String(d),l:0,c:crit?'#ffd25e':'#fff'});if(crit)say('かいしんの いちげき！');say(`${e.n}に ${d}の ダメージ！`);
  if(e.hp<=0){e.dy=.01;H.dex=H.dex||{};H.dex[e.k]=(H.dex[e.k]||0)+1;if(e.cx){boom(e.cx,e.top+e.h*.5,e.boss?90:36);coins(e.cx,e.top+e.h*.5,e.boss?24:6)}if(!B.practice){const m=MAT[e.k];if(m&&(e.boss||Math.random()<.55))B.drops.push(m);if(!e.boss&&PETK[e.k]&&(H.pets||[]).length<12&&Math.random()<.15)B.rec=e.k}B.xp+=Math.round(6+e.mh*.25);B.gold=(B.gold||0)+Math.round(e.mh*.3+rnd(2,7));say(e.boss?`${e.n}を たおした！`:`${e.n}を やっつけた！`);sfx.ok(8);if(!live().length)win()}else if(!e.w&&!(e.parts&&e.parts.length))word(e)}
 function atk(e){if(e.chain&&e.chain.length>1){e.chain.shift();e.w=e.chain[0];fire0();B.lunge=.2;pop('れんぞく！',e.cx||cv.width/2,(e.top||200)-6*DPR,'#ff8a2a',.9,'praise');hit(e,power(e.w)*.45,0);return}
  const chainN=e.chain?e.chainN:0,wk=e.wk;H.wm=H.wm||{};const wc=H.wm[e.w]=(H.wm[e.w]||0)+1,mast=wc>=5;if(wc===5)pop('ことばマスター！ 「'+e.w+'」',cv.width/2,cv.height*.24,'#8ad06a',1,'mast');
  if(B.rush)B.rush.n++;
  const w=e.w,gold=e.gold,quick=B.k0!=null&&B.k0-e.vis<1.1,perf=!B.wm;let p=power(w)*(B.fever>0?2:1)*(quick?(H.sk?.q?1.4:1.25):1)*(perf?(H.sk?.p?1.25:1.1):1)*(wk?2:1)*(mast?1.3:1)*(chainN?1.4+chainN*.45:1)*(B.rush?1.5:1);const c=(G.combo>=8&&Math.random()<.3)||Math.random()<(H.crit||0);word(e);fire0();B.k0=null;B.wm=0;
  const C=G.combo,X=e.cx||cv.width/2,Y=Math.max(120*DPR,(e.top||200)-6*DPR);if(!(C>=25&&!B.fev0)&&!(C>0&&C%10===0))pop(rand(C>=30?['すごすぎ！！','神わざ！！','むてき！！']:C>=15?['すごい！','かっこいい！','いけいけ！']:['ナイス！','ズバッ！','いいね！','バシッ！']),X,Y-40*DPR,C>=30?'rainbow':C>=15?'#ff8a2a':'#5cf0ff',1+Math.min(C,40)*.012,'praise');
    if(wk)pop('こうかばつぐん！',cv.width/2,cv.height*.24,'#ff6a3a',1.3,'wk');if(chainN)pop('れんぞくぎり！！',cv.width/2,cv.height*.3,'rainbow',1.6,'big');
  if(e.boss&&BNAME[e.k]&&!e.fin&&(e.nr||0)<BNAME[e.k].length&&Math.random()<.55){e.nr=(e.nr||0)+1;const nm0=BNAME[e.k];say(`名前のかけら「${nm0[e.nr-1]}」を 見つけた！`);if(e.nr>=nm0.length){e.fin=nm0;say('名前が そろった！ 本当の名前を 打て！');pop('なまえを よべ！',cv.width/2,cv.height*.3,'rainbow',1.6,'big')}}
  const tg=[quick&&['はやうち！','#8ad06a'],perf&&['パーフェクト！','#ffd25e']].filter(Boolean);tg.forEach(([s,c],i)=>pop(s,cv.width-130*DPR,cv.height*.5+i*30*DPR-(tg.length-1)*15*DPR,c,.62,'tag'+i));
  if(gold){const g=10+Math.round(Math.random()*10)+tier()*6;B.gold=(B.gold||0)+g;pop('キラーン！ +'+g+'G',130*DPR,cv.height*.5,'#ffd25e',.75,'gold');coins(X,Y,14);[0,4,7,12].forEach((n,i)=>tone(note(1046,n),.18,'square',.05,i*.05))}
  if(C>=25&&!(B.fever>0)&&!B.fev0){B.fever=10;B.fev0=1;pop('フィーバー！！',cv.width/2,cv.height*.3,'rainbow',2,'big');sfx.big();[0,2,4,7,9,12,14,16].forEach((n,i)=>tone(note(523,n),.2,'square',.05,i*.06));say('フィーバー！ しばらく ダメージ 2ばい！')}
  if(C>0&&C%10===0&&!(B.fever>9.5))pop(C+' コンボ！！',cv.width/2,cv.height*.3,'rainbow',1.6,'big');
  say(`${nm()}の こうげき！`);B.lunge=.3;if(B.tut&&B.tut.s===0)tutNext();hit(e,p*(c?1.6:1)*rnd(.9,1.1),c);if(c){B.flash=.25;B.fc='#fff';B.shake=.25}}
 function pop(s,x,y,c,z=1,lane='x'+Math.random()){B.pops=B.pops.filter(p=>p.lane!==lane);B.pops.push({s,x,y,c,z,l:0,lane})}
 function coins(x,y,n){for(let i=0;i<n;i++){const a=Math.random()*6.28,v=(60+Math.random()*140)*DPR;B.pt.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-160*DPR,l:0,c:i%3?'#ffd25e':'#fff8c0',coin:1})}}
 function boom(x,y,n){for(let i=0;i<n;i++){const a=Math.random()*6.28,v=(80+Math.random()*260)*DPR;B.pt.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-120*DPR,l:0,c:rand(['#ff6f91','#ffd23a','#5cf0ff','#8ad06a','#fff','#b052ff'])})}}
 function key(){if(!B)return;if(B.k0==null)B.k0=B.t;const t=G.buf&&targets().find(t=>run(t.w,G.buf).length);if(t&&t.e&&t.e.lx!=null){for(let i=0;i<4;i++){const a=Math.random()*6.28,v=(40+Math.random()*90)*DPR;B.pt.push({x:t.e.lx,y:t.e.ly,vx:Math.cos(a)*v,vy:Math.sin(a)*v-60*DPR,l:0,c:G.combo>=20?rand(['#ff6f91','#ffd23a','#5cf0ff']):G.combo>=10?'#ff8a2a':'#fff',s:1})}}}
 function miss(){if(!B)return;B.wm=1;pop('おしい！',130*DPR,cv.height*.5,'#ff8a8a',.65,'miss')}
 function fire0(){sfx.ok(G.combo)}
 function part(e,p){e.parts=e.parts.filter(x=>x!==p);sfx.hit();B.fl.push({e,s:'バキッ',l:0,c:'#c0b8d4',dx:(p.i-1)*.9});say('岩の よろいを くだいた！');if(!e.parts.length){e.open=[20,15,10][H.diff];word(e);say(`${e.n}の 体が むきだしになった！`)}}
 function counter(e){const w=e.sp,big=e.big;e.sp=null;e.big=0;fire0();if(big){B.flash=.5;B.fc='#fff';B.shake=.4;pop('おおわざ はね返し！！',cv.width/2,cv.height*.3,'rainbow',1.7,'big');say(`${nm()}は 大わざを 打ち返した！`);hit(e,power(w)*1.2+e.mh*.1,1);return}say(`${nm()}は じゅもんを はね返した！`);hit(e,power(w)*1.4,0)}
 function guard(e){e.def=null;fire0();B.guards=(B.guards||0)+1;pop('ガード！',140*DPR,cv.height*.42,'#5cc8ff',1.1,'guard');say(`${nm()}は こうげきを ふせいだ！`);tone(1318,.08,'square',.05);tone(1760,.12,'square',.05,.06)}
 function finisher(e){const w=e.fin;e.fin=null;e.nr=0;e.named=1;fire0();B.flash=.8;B.fc='#ffd25e';B.shake=.6;sfx.big();pop('「'+w+'」！！',cv.width/2,cv.height*.3,'rainbow',2,'big');say(`${nm()}は ${e.n}の 本当の名前を よんだ！`);hit(e,Math.max(power(w)*2,e.mh*.3),1)}
 function spell(k){const s=SPELL[k],P=H.atk*(1+H.lv*.05);H.mp-=s.mp;sfx.spell();fire0();say(`${nm()}は ${s.w}と となえた！`);
  if(k==='iyase'){const h=Math.min(H.mh-H.hp,Math.round(H.mh*.45));H.hp+=h;B.flash=.3;B.fc='#8ad06a';say(`体力が ${h} かいふくした！`)}
  if(k==='moero'){B.flash=.35;B.fc='#ff8a2a';live().forEach(e=>hit(e,P*1.5*rnd(.9,1.1)))}
  if(k==='kudake'){const e=live().sort((a,b)=>(b.parts?.length||0)-(a.parts?.length||0)||b.mh-a.mh)[0];B.shake=.3;if(e.parts&&e.parts.length){e.parts=[];e.open=[20,15,10][H.diff];word(e);say('岩の よろいが まとめて くだけた！')}hit(e,P*3*rnd(.9,1.1))}
  if(k==='todoro'){B.flash=.5;B.fc='#fff8c0';B.shake=.4;sfx.big();live().forEach(e=>{if(e.parts)e.parts=e.parts.slice(1);hit(e,P*2.6*rnd(.9,1.1))})}
  render()}
 function flee(){if(Math.random()<.72){say(`${nm()}は にげだした！`,'うまく にげきれた！');B.over='run';B.endT=1}else{say(`${nm()}は にげだした！`,'しかし まわりこまれてしまった！');live().forEach(e=>e.cd=Math.min(e.cd,.6))}}
 function chant(q){const d=H.atk*(4+q*5);B.flash=.7;B.fc='#ffd25e';B.shake=.5;say(`${nm()}の 詠唱！ ことだまの 嵐が ふきあれる！`);live().forEach(e=>{e.sp=null;if(e.parts&&e.parts.length){e.parts=[];e.open=[20,15,10][H.diff];word(e)}hit(e,d*rnd(.9,1.1),1)});render()}
 function win(){B.over='win';B.endT=2.2;sfx.get();{const kk=H.keys-B.ks,tm=(H.tt-B.tt0)/60;if(kk>=25&&tm>0)H.bestK=Math.max(H.bestK||0,Math.round(kk/tm))}if(!opt.guide&&!B.practice){B.xp=Math.round(B.xp*1.3);B.gold=Math.round((B.gold||0)*1.3);say('ローマ字なし ボーナス！ +30%')}if(B.guards>=3)say(`ガード ${B.guards}回！ みごとな まもり！`);if(!B.practice){B.pops=[];pop(B.boss?'げきは！！':B.hurt0?'しょうり！':'かんぜん しょうり！',cv.width/2,cv.height*.3,'rainbow',1.8,'big');if(!B.hurt0&&!B.boss){const g=10+tier()*5;B.gold=(B.gold||0)+g;say(`ノーダメージ ボーナス！ +${g}G`)}coins(cv.width/2,cv.height*.4,30);[0,4,7,12,16].forEach((n,i)=>tone(note(523,n),.3,'square',.05,i*.09))}if(B.practice)say(`けいこ おわり！ ${B.t.toFixed(1)}秒`);else if(!B.boss)say(`まものたちを やっつけた！`,`${B.xp}の けいけんちと ${B.gold}ゴールドを 手に入れた！`);if(B.drops.length)say(`${[...new Set(B.drops)].join('、')}を 手に入れた！`);if(B.rec)say(`${BN[B.rec]}が なかまに なりたそうに こちらを みている！`);if(B.rec||B.drops.length)B.endT=3}
 function hurt(e,mul,txt){const d=B.practice?0:Math.max(1,Math.round((e.d*DF()*mul*rnd(.85,1.15)-H.df)*(B.guard>0?.5:1)));say(txt||`${e.n}の こうげき！`);G.combo=Math.floor(G.combo/2);B.shake=.35;B.hurtT=.6;sfx.hurt();st('bst').classList.remove('hit');void st('bst').offsetWidth;st('bst').classList.add('hit');
  if(!d){say('しかし ダメージは なかった。');return}B.hurt0=1;H.hp=Math.max(0,H.hp-d);say(`${nm()}は ${d}の ダメージを うけた！`);if(H.hp<=0){B.over='lose';B.endT=2.4;say(`${nm()}は ちからつきた……`);sfx.big()}}
 function petTurn(a){const p=a.p,P=PETK[p.k],L=live();if(!L.length)return;a.cd=P.iv*rnd(.9,1.3);a.n=(a.n||0)+1;const mul=1+(H.petb||0),pa=p.atk*mul,tg=L[Math.random()*L.length|0],sk=a.n%3===0;
  if(sk){say(`${p.n}の ${P.sn}！`);if(P.sk==='heal'){const h=Math.min(H.mh-H.hp,Math.round(H.mh*.18+p.lv*2));H.hp+=h;B.al.forEach(x=>x.p.hp=Math.min(x.p.mh,x.p.hp+10));say(`みんなの 体力が かいふくした！`);return}if(P.sk==='guard'){B.guard=6;say(`${p.n}は ${nm()}を まもっている！`);return}if(P.sk==='freeze'){tg.cd+=3;say(`${tg.n}は こおりついて うごけない！`);return}if(P.sk==='magic'){L.forEach(e=>hit(e,pa*.8*rnd(.9,1.1)));return}if(P.sk==='double'){hit(tg,pa*.8);if(tg.hp>0)hit(tg,pa*.8);return}if(P.sk==='smash'){hit(tg,pa*1.9);return}}
  say(`${p.n}の こうげき！`);if(tg.parts&&tg.parts.length){part(tg,tg.parts[0]);return}hit(tg,pa*rnd(.9,1.1))}
 function enemyTurn(e){const rage=e.boss&&e.hp<e.mh*.45;e.cd=e.iv*rnd(.9,1.25)*(rage?.75:1);
  if((e.k==='king'||e.k==='toad')&&live().length<3&&Math.random()<.35){const n=mk(e.k==='king'?'ghost':'slime');n.n=BN[n.k];word(n);B.en.push(n);say(`${e.n}は なかまを よびよせた！`);return}
  e.tn=(e.tn||0)+1;if(e.boss&&e.tn%3===0&&!e.sp){let w;do w=rand(ULTS);while(B.en.some(x=>x.sp&&pre(x.sp,w)));e.sp=w;e.big=1;e.spT=e.spM=w.length*[1.1,.8,.62][H.diff]+2.5;say(`${e.n}の 大わざ！`,'同じ ことばを 打って 打ち返せ！');tone(200,.6,'sawtooth',.05,0,700);return}
  if(MAGIC[e.k]&&!e.sp&&Math.random()<.42){let w;do w=pick(0,true);while(B.en.some(x=>x.sp&&pre(x.sp,w)));e.sp=w;e.spT=e.spM=[9,6,4.5][H.diff];say(`${e.n}は じゅもんを となえはじめた！`,'言葉を 打って はね返せ！');tone(300,.4,'sawtooth',.04,0,600);return}
  const al=B.al.filter(a=>a.p.hp>0);if(al.length&&Math.random()<.4){const a=al[Math.random()*al.length|0],d=Math.max(1,Math.round(e.d*DF()*rnd(.8,1.1)-a.p.lv*.5));say(`${e.n}の こうげき！`,`${a.p.n}は ${d}の ダメージを うけた！`);a.p.hp=Math.max(0,a.p.hp-d);sfx.hit();if(!a.p.hp)say(`${a.p.n}は たおれてしまった……`);return}
  const hv=e.boss&&Math.random()<.3;let w;do w=rand(DEFW);while(B.en.some(x=>x.def&&x.def.w===w));const tt=[3.2,2.3,1.7][H.diff]+w.length*.15;e.def={w,t:tt,m:tt,mul:hv?1.4:1,txt:hv?`${e.n}の はげしい こうげき！`:0};tone(500,.08,'square',.04)}
 function update(dt){if(!B)return;B.t+=dt;B.shake-=dt;B.flash-=dt;B.fever-=dt;B.pops=B.pops.filter(p=>(p.l+=dt)<1.1);B.pt=B.pt.filter(p=>{p.l+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=520*DPR*dt;return p.l<(p.coin?1.1:.8)});B.fl=B.fl.filter(f=>(f.l+=dt)<.9);
  for(const e of B.en){e.hit-=dt;e.slash-=dt;if(e.dy)e.dy+=dt;if(e.px==null)e.px=e.x0}
  B.en=B.en.filter(e=>!(e.dy>.7));
  if(B.over){B.endT-=dt;if(B.endT<=0)end();return}
  if(B.t<B.intro+.4||G.mode!=='battle')return;
  if(B.tut){B.tut.t+=dt;const T=TUT[B.tut.s];if(T.auto&&B.tut.t>T.auto)tutNext()}if(B.tip&&(B.tip.t+=dt)>5){B.tip=null;B.dirty=1}B.lunge-=dt;B.hurtT-=dt;
  if(B.tut&&TUT[B.tut.s].fr)return;
  if(H.ch>=CH)tip('ch');if(B.al.length)tip('pet');if(live().some(e=>e.sp))tip('sp');if(live().some(e=>e.gold))tip('gold');
  B.guard-=dt;for(const a of B.al)if(a.p.hp>0&&(a.cd-=dt)<=0){petTurn(a);if(B.over)break}if(B.over)return;
  if(B.rush){B.rush.t-=dt;if(B.rush.t<=0){H.f.rushN=Math.max(H.f.rushN||0,B.rush.n);say(`さいごの いちげき おわり！ ${B.rush.n}語 打った！`);B.rush=null}else{if(B.dirty||((B.t*6)|0)!==B.rf){B.rf=(B.t*6)|0;render()}return}}
  {const k=live().find(e=>e.k==='king');if(k&&k.hp<k.mh*.3&&!B.rush0){B.rush0=1;B.rush={t:20,n:0};live().forEach(e=>{e.sp=null;e.def=null});pop('さいごの いちげき！！',cv.width/2,cv.height*.3,'rainbow',2,'big');say('魔王が ひるんだ！ 20びょうで できるだけ 打ちこめ！');sfx.big()}}
  if(live().some(e=>e.def))tip('def');if(live().some(e=>e.wk))tip('wk');if(live().some(e=>e.chain))tip('chain');if(live().some(e=>e.nr))tip('nm');if(live().some(e=>e.big))tip('big');
  for(const e of live()){if(e.def){e.def.t-=dt;if(e.def.t<=0){const d=e.def;e.def=null;hurt(e,d.mul,d.txt);if(B.over)break}continue}
   if(e.sp){e.spT-=dt;if(e.spT<=0){const bg=e.big;e.sp=null;e.big=0;hurt(e,bg?2.6:1.9,bg?`${e.n}の 大わざが きまった！`:`${e.n}の じゅもんが はつどうした！`);if(B.over)break}continue}
   if(e.open>0&&(e.open-=dt)<=0){armor(e);say(`${e.n}は 岩の よろいを まとった！`)}
   if((e.cd-=dt*DF())<=0){enemyTurn(e);if(B.over)break}}
  if(B.dirty||((B.t*6)|0)!==B.rf){B.rf=(B.t*6)|0;render()}}
 function targets(){if(!B||B.over||B.t<B.intro)return[];const out=[],add=t=>{if(t.w&&!out.some(o=>pre(o.w,t.w)))out.push(t)};
  live().filter(e=>e.def).forEach(e=>add({w:e.def.w,e,df:1,fn:()=>guard(e)}));live().filter(e=>e.sp).forEach(e=>add({w:e.sp,e,sp0:1,fn:()=>counter(e)}));live().filter(e=>e.fin).forEach(e=>add({w:e.fin,e,fin:1,fn:()=>finisher(e)}));
  live().forEach(e=>{if(e.parts&&e.parts.length)e.parts.forEach(p=>add({w:p.w,e,p,fn:()=>part(e,p)}));else if(e.w&&!fadeOut(e))add({w:e.w,e,fn:()=>atk(e)})});
  H.sp.forEach(k=>{if(k!=='hashi'&&H.mp>=SPELL[k].mp&&!(k==='iyase'&&H.hp>=H.mh))add({w:SPELL[k].w,sp:k,fn:()=>spell(k)})});
  if(!B.boss&&!B.practice)add({w:'にげる',fn:flee});return out}
 const fadeOut=e=>e.fade&&H.diff>0&&((B.t-(e.vis||0))%4.2)>2.7&&!(G.buf&&run(e.w,G.buf).length);
 function end(){document.body.classList.remove('inbt');const o=B.over,x=B.xp,gd=B.gold||0,dr=B.drops,rc=B.rec,al=B.al,bs=B.boss,pr=B.practice,t=B.t;B=null;el.hidden=true;document.getElementById('hud').hidden=false;G.buf='';
  if(o==='lose'){(H.pets||[]).forEach(p=>p.hp=p.mh);if(bs){H.f['lose'+bs.k]=(H.f['lose'+bs.k]||0)+1;bs.on=0}choice('ちからつきた……','でも、きみの名前は きえていない。',[['たちあがる','体力を もどして このエリアの入口から',()=>{H.hp=H.mh;H.mp=Math.max(H.mp,10);const s=G.m.start;play();enter(H.map,s[0],s[1])}]]);return}
  if(o==='win'){dr.forEach(m=>H.mat[m]=(H.mat[m]||0)+1);al.forEach(a=>petXp(a.p,x))}
  if(o==='win')SKL.forEach(([k,n,f,d])=>{H.sk=H.sk||{};if(!H.sk[k]&&f()){H.sk[k]=1;G.q.push(()=>{sfx.big();window.say([['',`タイピングの 力で とくぎ「${n}」を おぼえた！`],['',d]])})}});
  play();G.lockT=.4;if(pr){G.tr={t};trainEnd();return}if(bs){bossDown(bs);return}if(o==='win'){H.gold=(H.gold||0)+gd;gain(x);if(rc)G.q.push(()=>recruit(rc))}hud();save()}
 function ok(){if(B&&B.tut&&!TUT[B.tut.s].fr){tutNext();return}if(B&&B.tip){B.tip=null;B.dirty=1;return}if(B&&B.over&&B.endT<1.6)B.endT=0;else if(B){G.buf='';render()}}
 /* チュートリアル */
 const TUT=[{t:'てきの 下に ある ことばを ローマ字で 打とう！<br>打つと こうげき できるよ！',to:'word',fr:1},{t:'ナイス！ ことばの下の ゲージが たまると、てきが こうげきしてくる。どんどん 打とう！',to:'gauge',auto:6},{t:'下の ボタンの ことばを 打つと、じゅもんを つかったり にげたり できるよ！',to:'cmd',auto:6},{t:'ミスしないで つづけると コンボ！ 25コンボで フィーバーだ！',to:'combo',auto:5}];
 const TIP={def:['あおい ことばは てきの こうげき！ すぐ 打てば ガードできる！','sp'],wk:['オレンジの わくは じゃくてんの ことば！ 打つと 2ばいダメージ！','word'],chain:['れんぞくの ことば！ ぜんぶ 打つと れんぞくぎり！','word'],nm:['ボスの 名前の かけらが 見つかった！ ぜんぶ そろうと とどめの わざ！','word'],big:['ボスの 大わざ！ 上の 長い ことばを 打ち返せ！','big'],sp:['むらさきの ことばは てきの じゅもん！ はやく 打てば はね返せる！','sp'],ch:['えいしょうゲージが たまった！ Enterキーで 大わざ！','cmd'],pet:['なかまは じぶんで たたかって くれるよ！','pet'],gold:['金色の ことばを 打つと ゴールドが もらえる！','word']};
 function tutNext(){B.tut.s++;B.tut.t=0;B.dirty=1;tone(880,.08,'square',.05);if(B.tut.s>=TUT.length){B.tut=null;H.f.btut2=1}}
 function tip(k){if(B.tut||H.f['tip'+k]||B.tip)return;H.f['tip'+k]=1;B.tip={k,t:0};B.dirty=1;tone(880,.08,'square',.05);tone(1175,.1,'square',.05,.08)}
 /* 表示 */
 const hpc=r=>r>.5?'#4ad06a':r>.2?'#f0c030':'#f04a3a';
 function render(){if(!B)return;B.dirty=0;el.style.setProperty('--pb',(st('bbt').offsetHeight||130)+'px');
  st('ben').innerHTML=live().slice(0,innerWidth<620?3:4).map(e=>`<div class="eb"><div class="nm">${esc(e.n)}<span>Lv${e.lv}</span></div><div class="hb"><em>HP</em><div><b style="width:${Math.max(0,e.hp/e.mh*100)}%;background:${hpc(e.hp/e.mh)}"></b></div></div></div>`).join('');
  const f=st('bst');f.innerHTML=`<div class="nm">${esc(nm())} ${H.look?.g?'♀':'♂'}<span>Lv${H.lv}</span></div><div class="hb"><em>HP</em><div><b style="width:${H.hp/H.mh*100}%;background:${hpc(H.hp/H.mh)}"></b></div></div><div class="num">${Math.ceil(H.hp)}/ ${H.mh}</div><div class="mp"><b style="width:${H.mp/H.mm*100}%"></b></div>`+(B.al.length?`<div class="bpt">${B.al.map(a=>{petSpr(a.p.k);return`<span class="${a.p.hp?'':'dn'}"><img src="${PIMG[a.p.k]}">${esc(a.p.n)} ${a.p.hp}</span>`}).join('')}</div>`:'')+(B.guard>0?'<small>まもり中</small>':'');f.classList.toggle('low',H.hp<H.mh*.25);
  const on=w=>G.buf&&run(w,G.buf).length,hw=w=>{const g=guide(w,on(w)?G.buf:'');return`<i>${w.slice(0,g.n)}</i>${w.slice(g.n)}`},CL=['#e8607a','#f0a030','#4aa050','#3a78c8','#8a5ad0','#2aa0a0'];
  const btn=[...[...new Set(H.sp)].filter(k=>k!=='hashi').map(k=>[SPELL[k].w,'MP'+SPELL[k].mp,H.mp<SPELL[k].mp]),...(B.boss||B.practice?[]:[['にげる','',0]])];let h=btn.map(([w,s,no],i)=>`<div class="cb ${no?'no':''} ${on(w)?'on':''}" style="--c:${CL[i%6]}">${hw(w)}<small>${s}</small></div>`).join('');
  const cg=Math.min(100,H.ch/CH*100);h+=`<div class="cb ${H.ch>=CH?'on':''}" style="--c:linear-gradient(90deg,#c08a10 ${cg}%,#55506e ${cg}%)">えいしょう<small>${H.ch>=CH?'Enterキー！':'ゲージ '+Math.floor(cg)+'%'}</small></div>`;st('bcm').innerHTML=h;
  st('bms').innerHTML=B.msg.slice(-3).map(m=>`<p>${ruby(m)}</p>`).join('');
  const tb=st('btut'),T=B.tut?TUT[B.tut.s]:B.tip?{t:TIP[B.tip.k][0]}:null;tb.hidden=!T;if(T){const s=T.t+`<small>${B.tut&&TUT[B.tut.s].fr?'ローマ字で 打ってみよう':'Spaceで つぎへ'}</small>`;if(tb.dataset.s!==s){tb.dataset.s=s;tb.innerHTML=s;tb.style.animation='none';void tb.offsetWidth;tb.style.animation=''}}}
 function draw(){const W=cv.width,Hh=cv.height,D=DPR;cx.imageSmoothingEnabled=false;cx.setTransform(1,0,0,1,0,0);
  if(B.t<.42){cx.fillStyle=((B.t*16)|0)%2?'#fff':'#000';cx.fillRect(0,0,W,Hh);return}
  let sx=0,sy=0;if(B.shake>0&&!calm){sx=(Math.random()-.5)*14*D;sy=(Math.random()-.5)*8*D}cx.fillStyle='#000';cx.fillRect(0,0,W,Hh);cx.translate(sx,sy);
  const nar=W<640*D,pb=((st('bbt').offsetHeight||130)+4)*D,A=Hh-pb,c=BG[H.map==='field'?(zone()?.bg||'village'):H.map]||BG.forest,hz=A*.42,bx=0,top=0,bw=W,bh=A;
  const ki=Math.min(1,Math.max(0,(B.t-.42)/.5)),sl=(1-ki)**2,EX=W*(nar?.62:.66)+sl*W,EY=A*(nar?.5:.47),EW=Math.min(W*(nar?.7:.5),560*D),HX=W*(nar?.22:.24)-sl*W;
  const gr=cx.createLinearGradient(0,0,0,hz);gr.addColorStop(0,c[0]);gr.addColorStop(1,c[1]);cx.fillStyle=gr;cx.fillRect(0,0,W,hz);
  for(let i=0;i<14;i++){const y=hz+(A-hz)*i/14;cx.fillStyle=i%2?c[3]:c[2];cx.globalAlpha=i%2?1:.55;cx.fillRect(0,y,W,(A-hz)/14+1)}cx.globalAlpha=1;
  const pad=(x,y,rx,ry)=>{cx.fillStyle='rgba(0,0,0,.18)';cx.beginPath();cx.ellipse(x,y+ry*.25,rx*1.02,ry,0,0,7);cx.fill();cx.fillStyle=c[2];cx.beginPath();cx.ellipse(x,y,rx,ry,0,0,7);cx.fill();cx.fillStyle=c[3];cx.beginPath();cx.ellipse(x,y-ry*.12,rx*.86,ry*.7,0,0,7);cx.fill();cx.fillStyle=c[2];for(let i=0;i<10;i++){const a=i/10*6.28;cx.fillRect(x+Math.cos(a)*rx*.7,y+Math.sin(a)*ry*.5-ry*.1,4*D,7*D)}};
  pad(EX,EY,EW*.5,EW*.1);pad(HX,A*.97,W*(nar?.34:.27),W*.045);
  if(B.t<.8){cx.fillStyle=`rgba(0,0,0,${1-(B.t-.42)/.38})`;cx.fillRect(0,0,W,Hh)}
  // 敵の位置
  const L=B.en,n=L.length,sp=Math.min(EW/Math.max(n,1),230*D);L.forEach((e,i)=>{e.x0=EX+(i-(n-1)/2)*sp*.92;e.px=e.px==null?e.x0:e.px+(e.x0-e.px)*.15});
  const labels=[];
  for(const e of L){const s=S[e.s][((B.t*(e.boss?2.2:3))|0)%2],z=Math.max(2,Math.round((e.boss?A*.42:A*(nar?.16:.2))/Math.max(s.h,16))),w=s.w*z,h=s.h*z,x=e.px-w/2,y=EY+EW*.02-h-(e.k==='bat'||e.k==='ghost'?A*.04+Math.sin(B.t*4)*4*D:0);
   e.cx=e.px;e.top=y;e.h=h;e.ww=w;if(e.hit>0&&((e.hit*24)|0)%2)continue;cx.globalAlpha=e.dy?Math.max(0,1-e.dy/.6):1;
   if(e.dy){const q=Math.min(1,e.dy/.6);cx.drawImage(s.c,0,0,s.w,s.h,x+w*q*.1,y+h*q,w*(1-q*.2),h*(1-q));}else{cx.fillStyle='rgba(0,0,0,.25)';cx.beginPath();cx.ellipse(e.px,EY+EW*.02,w*.38,h*.07+2*D,0,0,7);cx.fill();cx.drawImage(s.c,x,y,w,h)}
   cx.globalAlpha=1;if(e.parts)e.parts.forEach(p=>{const a=B.t*1.1+p.i*2.09,r=S.boulder[0],q=z*.9;cx.drawImage(r.c,e.px+Math.cos(a)*w*.55-r.w*q/2,y+h*.5+Math.sin(a)*h*.22-r.h*q/2,r.w*q,r.h*q);p.x=e.px+Math.cos(a)*w*.55});
   if(e.slash>0){const k=1-e.slash/.2;const CC=G.combo;cx.strokeStyle=CC>=30?`hsl(${B.t*700%360},100%,65%)`:CC>=20?'#ff6a1f':CC>=10?'#5cf0ff':EQ[H.eq?.w]?.c||'#fff';cx.lineWidth=(5+Math.min(CC,30)*.35)*D;for(let j=0;j<(CC>=20?5:3);j++){cx.beginPath();cx.moveTo(x+w*(.1+j*.25),y+h*.05);cx.lineTo(x+w*(.1+j*.25)+w*.45*k+10,y+h*.05+h*.8*k+10);cx.stroke()}}
   if(e.hp>0)labels.push(e)}
  {const s=SB.hero.u[0],zH=Math.max(3,Math.round(A*(nar?.4:.46)/40)),w=s.w*zH,h=s.h*zH,lg=B.lunge>0?Math.sin(B.lunge/.3*Math.PI):0;
   B.al.forEach((a,i)=>{const ps=petSpr(a.p.k)[((B.t*3+i)|0)%2],zp=Math.max(2,Math.round(A*.13/16)),px2=HX+w*.55+i*ps.w*zp*.8,py2=A*.97-ps.h*zp+(i%2)*6*D;cx.globalAlpha=a.p.hp?1:.35;cx.drawImage(ps.c,px2,py2,ps.w*zp,ps.h*zp);cx.globalAlpha=1});
   if(!(B.hurtT>0&&((B.hurtT*20)|0)%2))cx.drawImage(s.c,HX-w/2+lg*24*D,A-h*.82-lg*14*D+(Math.sin(B.t*2.5)>.7?zH:0),w,h)}
  cx.textAlign='center';cx.textBaseline='middle';
  for(const f of B.fl){const e=f.e;if(e.cx==null)continue;const zz=(f.c==='#ffd25e'?1.6:1.15)*(f.l<.1?1.6-f.l*6:1);cx.font=`${Math.round(28*D*zz)}px DotGothic16,monospace`;const y=e.top+e.h*.35-f.l*36*D;cx.lineWidth=5*D;cx.strokeStyle='#000';cx.strokeText(f.s,e.cx+(f.dx||0)*e.ww*.5,y);cx.fillStyle=f.c;cx.fillText(f.s,e.cx+(f.dx||0)*e.ww*.5,y)}
  if(B.flash>0&&!calm){cx.globalAlpha=Math.min(.6,B.flash);cx.fillStyle=B.fc;cx.fillRect(bx,top,bw,bh);cx.globalAlpha=1}
  // 言葉 (敵の下) と じゅもん (敵の上)
  const act=G.buf?targets().filter(t=>run(t.w,G.buf).length):[],FS=(nar?15:19)*D,RF=(nar?11:13)*D,lab=[];
  for(const e of labels){if(e.def)box(e.cx,Math.max(90*D,e.top-26*D),e.def.w,'#3a9cff',e.def.t/e.def.m,act.some(a=>a.e===e&&a.df),'ガード！');
   if(e.sp)box(e.big?W/2:e.cx,e.big?Math.max(96*D,A*.2):Math.max(90*D,e.top-26*D),e.sp,'#b052ff',e.spT/e.spM,act.some(a=>a.e===e&&a.sp0),e.big?'おおわざ！ 打ち返せ':'じゅもん');
   if(e.fin)box(W/2,Math.max(96*D,A*.2),e.fin,'gold',null,act.some(a=>a.e===e&&a.fin),'本当の名前を よべ！');else if(e.nr&&BNAME[e.k]){const s=BNAME[e.k],sh=[...s].map((c,i)=>i<e.nr?c:'□').join('');cx.font=`${15*D}px DotGothic16,monospace`;const ny=EY+EW*.1+(nar?62:76)*D;cx.fillStyle='#000c';const tw=cx.measureText('なまえ：'+sh).width+20*D;cx.fillRect(e.cx-tw/2,ny-13*D,tw,26*D);cx.fillStyle='#ffd25e';cx.fillText('なまえ：'+sh,e.cx,ny)}
   const ws=e.parts&&e.parts.length?e.parts.map(p=>[p.w,p.x,act.some(a=>a.p===p)]):[[e.w,e.cx,act.some(a=>a.e===e&&!a.sp0&&!a.p)]];
   ws.forEach(([w,x,on],j)=>lab.push({w,x,on,e,first:j===0,n:ws.length}))}
  const ly=EY+EW*.1+(nar?22:30)*D;lab.sort((a,b)=>a.x-b.x);let last=-1e9;lab.forEach(l=>{cx.font=`${FS}px DotGothic16,monospace`;l.bw=Math.max(cx.measureText(l.w).width,70*D)+22*D;l.x=Math.max(l.x,last+l.bw/2+6*D,l.bw/2+6*D);last=l.x+l.bw/2});
  const over=last-(W-6*D);if(over>0)lab.forEach(l=>l.x-=over);
  lab.forEach(l=>{const e=l.e,hide=fadeOut(e);if(l.first){e.lx=l.x;e.ly=ly}box(l.x,ly,hide?'……':l.w,l.first&&!e.parts?.length?(e.gold?'gold':e.chain?'#ff8a2a':e.wk?'#ff6a3a':'#fff'):'#fff',l.first&&!e.parts?.length?1-Math.max(0,e.cd)/(e.iv*1.25):null,l.on,l.first?(e.parts&&e.parts.length?e.n:e.chain?`れんぞく ${e.chainN-e.chain.length+1}/${e.chainN}`:e.wk?e.n+'　じゃくてん！':e.n+((H.wm||{})[l.w]>=5?' ★':'')):'',e.boss?e.hp/e.mh:null,hide)});
  function box(x,y,w,col,gauge,on,name,hp,hide){const g=hide?null:guide(w,on?G.buf:''),rs=g?g.done+g.rest:'';cx.font=`${FS}px DotGothic16,monospace`;const w1=cx.measureText(w).width;cx.font=`${RF}px DotGothic16,monospace`;const w2=opt.guide&&g?cx.measureText(rs).width:0,bw2=Math.max(w1,w2,60*D)+22*D,bh2=FS*1.3+(w2?RF*1.15:0)+(gauge!=null?6*D:0)+6*D;
   cx.globalAlpha=G.buf&&act.length&&!on?.45:1;if(col==='gold'){cx.shadowColor='#ffd25e';cx.shadowBlur=calm?0:(14+Math.sin(B.t*10)*6)*D}cx.fillStyle=col==='gold'?'#3a2a00':'#000';cx.strokeStyle=on?'#ffd25e':col==='gold'?`hsl(45,100%,${60+Math.sin(B.t*10)*15}%)`:col;cx.lineWidth=2.5*D;cx.beginPath();cx.roundRect(x-bw2/2,y-bh2/2,bw2,bh2,6*D);cx.fill();cx.stroke();cx.shadowBlur=0;
   if(name){cx.font=`${12*D}px DotGothic16,monospace`;cx.fillStyle='#000';const nw=cx.measureText(name).width+10*D;cx.fillRect(x-nw/2,y-bh2/2-9*D,nw,14*D);cx.fillStyle='#c8c2e8';cx.fillText(name,x,y-bh2/2-2*D)}
   cx.textAlign='left';let X=x-w1/2,Y=y-bh2/2+FS*.78+3*D;cx.font=`${FS}px DotGothic16,monospace`;if(g){const d=w.slice(0,g.n);cx.fillStyle='#ff6a4a';cx.fillText(d,X,Y);X+=cx.measureText(d).width;cx.fillStyle=col==='gold'?'#ffe9a0':col==='#b052ff'?'#e6c8ff':'#fff';cx.fillText(w.slice(g.n),X,Y)}else{cx.fillStyle='#888';cx.fillText(w,X,Y)}
   if(w2){cx.font=`${RF}px DotGothic16,monospace`;X=x-w2/2;Y+=RF*1.2;cx.fillStyle='#ff6a4a';cx.fillText(g.done,X,Y);X+=cx.measureText(g.done).width;cx.fillStyle='#a9a3c4';cx.fillText(g.rest,X,Y)}cx.textAlign='center';
   if(gauge!=null){const q=Math.max(0,Math.min(1,gauge));cx.fillStyle='#333';cx.fillRect(x-bw2/2+6*D,y+bh2/2-7*D,bw2-12*D,3*D);cx.fillStyle=col==='#3a9cff'?'#3a9cff':col==='#b052ff'?'#b052ff':q>.8?'#ff5a3c':'#5cc8ff';cx.fillRect(x-bw2/2+6*D,y+bh2/2-7*D,(bw2-12*D)*q,3*D)}
   if(hp!=null){cx.fillStyle='#333';cx.fillRect(x-bw2/2,y-bh2/2-13*D,bw2,3*D);cx.fillStyle='#ff5a3c';cx.fillRect(x-bw2/2,y-bh2/2-13*D,bw2*hp,3*D)}cx.globalAlpha=1}
  for(const p of B.pt){cx.fillStyle=p.c;const s=(p.coin?7:p.s?4:6)*D;if(p.coin){cx.beginPath();cx.ellipse(p.x,p.y,s*Math.abs(Math.cos(p.l*12)),s,0,0,7);cx.fill()}else cx.fillRect(p.x-s/2,p.y-s/2,s,s)}
  const C=G.combo;if(C>=2){const z=1+Math.max(0,.4-(B.t-(B.cT||0))*2),F=(C>=30?54:C>=15?44:36)*D*z,x=W-22*D,y=46*D;cx.textAlign='right';cx.font=`${F}px DotGothic16,monospace`;cx.lineWidth=7*D;cx.strokeStyle='#000';cx.strokeText(C+'',x,y);cx.fillStyle=C>=30?`hsl(${B.t*360%360},100%,65%)`:C>=15?'#ff8a2a':C>=10?'#ffd25e':'#fff';cx.fillText(C+'',x,y);cx.font=`${16*D}px DotGothic16,monospace`;cx.strokeText('コンボ',x,y+F*.62);cx.fillText('コンボ',x,y+F*.62);cx.textAlign='center'}
  if(B.cC!==C){B.cC=C;B.cT=B.t}
  if(B.rush){cx.font=`${48*D}px DotGothic16,monospace`;cx.lineWidth=8*D;cx.strokeStyle='#000';const s0=Math.ceil(B.rush.t)+'びょう　'+B.rush.n+'語';cx.strokeText(s0,W/2,A*.12);cx.fillStyle=`hsl(${B.t*400%360},100%,65%)`;cx.fillText(s0,W/2,A*.12)}
  if(B.fever>0){const a=.25+.15*Math.sin(B.t*12);cx.strokeStyle=`hsla(${B.t*400%360},100%,60%,${a+.4})`;cx.lineWidth=10*D;cx.strokeRect(bx,top,bw,bh);cx.font=`${20*D}px DotGothic16,monospace`;cx.fillStyle=`hsl(${B.t*400%360},100%,70%)`;cx.textAlign='left';cx.fillText('フィーバー '+Math.ceil(B.fever),bx+16*D,top+26*D);cx.textAlign='center'}
  for(const p of B.pops){const k=p.l,sc=p.z*(k<.12?.4+k/.12*.9:k<.22?1.3-(k-.12)*3:1),y=p.y-k*30*D;cx.globalAlpha=k>.8?(1.1-k)/.3:1;cx.font=`${Math.round(30*D*sc)}px DotGothic16,monospace`;cx.lineWidth=7*D;cx.strokeStyle='#000';cx.strokeText(p.s,p.x,y);cx.fillStyle=p.c==='rainbow'?`hsl(${(B.t*500+p.x)%360},100%,65%)`:p.c;cx.fillText(p.s,p.x,y);cx.globalAlpha=1}
  {const T=B.tut?TUT[B.tut.s].to:B.tip?TIP[B.tip.k][1]:null;if(T){const tb=st('btut').getBoundingClientRect(),sr=st('stage').getBoundingClientRect(),fx=(tb.left+tb.width/2-sr.left)*D,fy=(tb.top-sr.top)*D;let tx=null,ty=null;const e0=live()[0];
   if(T==='word'&&e0){const g0=live().find(e=>e.gold&&T==='word'&&B.tip)||e0;tx=g0.lx;ty=g0.ly-22*D}if(T==='gauge'&&e0){tx=e0.lx;ty=e0.ly+14*D}if(T==='big'){tx=W/2;ty=Math.max(96*D,A*.2)-20*D}if(T==='sp'){const e=live().find(e=>e.sp||e.def);if(e){tx=e.cx;ty=Math.max(90*D,e.top-26*D)-20*D}}
   if(T==='cmd'){const r=st('bcm').getBoundingClientRect();tx=(r.left+r.width/2-sr.left)*D;ty=(r.top-sr.top)*D}if(T==='pet'){const r=st('bst').getBoundingClientRect();tx=(r.left+r.width/2-sr.left)*D;ty=(r.top-sr.top)*D}if(T==='combo'){tx=W-60*D;ty=80*D}
   if(tx!=null){const bo=Math.sin(B.t*8)*6*D,a=Math.atan2(ty-fy,tx-fx),dx=tx-Math.cos(a)*(14*D+bo),dy=ty-Math.sin(a)*(14*D+bo);cx.strokeStyle='#ffb020';cx.lineWidth=5*D;cx.setLineDash([10*D,8*D]);cx.beginPath();cx.moveTo(fx,fy);cx.lineTo(dx,dy);cx.stroke();cx.setLineDash([]);cx.save();cx.translate(dx,dy);cx.rotate(a);cx.fillStyle='#ffb020';cx.strokeStyle='#3a2a10';cx.lineWidth=2*D;cx.beginPath();cx.moveTo(14*D,0);cx.lineTo(-8*D,-11*D);cx.lineTo(-8*D,11*D);cx.closePath();cx.fill();cx.stroke();cx.restore()}}}
  cx.setTransform(1,0,0,1,0,0);if(G.bad>0){cx.strokeStyle=`rgba(255,90,60,${G.bad*4})`;cx.lineWidth=12*D;cx.strokeRect(0,0,W,Hh)}}
 return{key,miss,start,update,draw,targets,chant,ok,render,on:()=>!!B,boss:()=>B&&B.boss,words:()=>B?[...B.en.flatMap(e=>[e.w,e.sp,e.fin,e.def&&e.def.w,...(e.chain||[]),...(e.parts||[]).map(p=>p.w)]),'にげる']:[],dbg:()=>B}})();
