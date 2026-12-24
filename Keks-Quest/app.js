'use strict';
const sdk=window.Telegram?.WebApp;
const tg=sdk?.platform && sdk.platform!=='unknown' ? sdk : null;
const supported=v=>!!tg?.isVersionAtLeast?.(v);
if(supported('6.9')) tg.setHeaderColor('#191720');
if(supported('6.1')) tg.setBackgroundColor('#191720');
const cloudStore=supported('6.9') ? tg.CloudStorage : null;
function persist(){try{localStorage.setItem(storageKey,JSON.stringify([...done]))}catch{}}
function syncProgress(){
 if(!cloudStore)return;
 cloudStore.getItems(levels.map(l=>'won_'+l.id),(error,values)=>{
  if(error||!values)return;
  for(const l of levels){
   const key='won_'+l.id;
   if(values[key]==='1')done.add(l.id);
   else if(done.has(l.id))cloudStore?.setItem(key,'1',()=>{});
  }
  persist();render();
 });
}
let storageKey='keks-quest.v1.'+(tg?.initDataUnsafe?.user?.id||'guest'),done=new Set();
try{done=new Set(JSON.parse(localStorage.getItem(storageKey)||'[]').filter(id=>levels.some(l=>l.id===id)))}catch{}
const $=s=>document.querySelector(s), main=$('#main'),modal=$('#modal'),panel=$('#panel');
let tab='games',raf=0,active=null;
const ink='#362b40';
function rect(c,x,y,w,h,color){c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),w,h)}
function sprite(c,rows,x,y,size,palette){rows.forEach((row,j)=>[...row].forEach((p,i)=>{if(palette[p])rect(c,x+i*size,y+j*size,size,size,palette[p])}))}
const cake=['......y.......y......','......o.......o......','......p.......p......','......w.......w......','....kkkkkkkkkkkkk....','..kkwwwwwwwwwwwwwkk..','.kwwwwrwwwwwrwwwwwwk.','.kwwwwwwwwwwwwwwwwwk.','.kppwwpppwwwpppwwppk.','.kppwwppppwppppwpppk.','.kpppppppppppppppppk.','.krrrkrkrrrrrkrkrrrk.','.kppppppppkppppppppk.','.krrrrrrrrrrrrrrrrrk.','..kkkkkkkkkkkkkkkkk..','kklllllllllllllllllkk','.kkkkkkkkkkkkkkkkkkk.'];
const bird=['...kkkk....','..kyyyykk..','.kyyyywkwk.','kkoyyywkwkk','koyyoyyyook','.kkoyyykk..','...kkkk....'];
const cat=['.kk...kk.','.kpkkkpk.','.kyyyyyk.','kykwyykwk','kyyyyyyyk','.kyypyyk.','..kkkkk..'];
const frog=['.kk...kk.','kwwk.kwwk','kwkkwkkwk','.kgggggk.','kgggggggk','kggkkkggk','.kkkkkkk.'];
const pal={k:ink,y:'#ffc860',o:'#ed874c',w:'#fff4dc',p:'#f59dbb',r:'#df729e',l:'#a9a0ff',g:'#a9e49b'};
function star(c,x,y,k,col){rect(c,x+k,y,k,k*3,col);rect(c,x,y+k,k*3,k,col)}
function cloud(c,x,y,s){rect(c,x+3*s,y,8*s,2*s,'#fff6df');rect(c,x,y+2*s,15*s,3*s,'#fff6df')}
function scene(c,i,w,h){const bg=['#b5dfc2','#afd5ee','#a899cf'][i];rect(c,0,0,w,h,bg);
 for(let j=0;j<20;j++){let x=(j*59+8)%w,y=(j*31+4)%(h*.72);if(i===2)star(c,x,y,1,'#ffecb3');else if(j%4===0)cloud(c,x,y,1)}
 if(i===0){for(let j=0;j<w;j+=8){let y=h-18-Math.round(9*Math.sin(j/20));rect(c,j,y,8,h-y,'#8dc397')}rect(c,0,h-10,w,10,'#708956');rect(c,0,h-10,w,3,'#d7e99d')}
}
function art(canvas,i){
 if(duo.configs[levels[i].id]){duo.cover(canvas,levels[i].id);return}
 const cartridge=retroGames[levels[i].id];if(cartridge){retroCover(canvas,cartridge);return}
 if(i>=3){
  canvas.width=192;canvas.height=96;
  const cover=new Image();
  cover.onload=()=>canvas.getContext('2d').drawImage(cover,0,0,192,96);
  cover.src='covers/'+levels[i].id+'.png';
  return;
 }
canvas.width=176;canvas.height=84;let c=canvas.getContext('2d');scene(c,i,176,84);
 if(i===0){sprite(c,cat,72,48,3,pal);candy(c,122,55);sprite(c,sprintWings[0],38,38,2,swiftColors)}
 if(i===1){sprite(c,bird,66,33,3,pal);for(let x of [30,137]){rect(c,x,0,12,16,ink);rect(c,x+2,0,8,14,'#678da9');rect(c,x,62,12,22,ink);rect(c,x+2,64,8,20,'#678da9')}}
 if(i===2){sprite(c,frog,76,25,3,pal);for(let [x,y] of [[68,50],[119,25],[28,69]])platform(c,x,y,37)}}
const sprintWings=[
 ['....vv.....','...vppv....','...vppvv...','..vvpppvv..','.vwwpppppvv','oykwppppvv.','..vvppvv...','....vv.....'],
 ['...........','...........','...........','..vvvvvv...','.vwwpppppvv','oykwppppvv.','..vvpppvv..','....vppv...','.....vv....']
];
const swiftColors={v:'#53374e',p:'#cb5287',w:'#ffebdf',o:'#ef9d4f',y:'#ffce68',k:ink};
const crouchedCat=['.kk...kk..','.kykkkyk.k','kywywyykkk','.kyypyykk.','..kkkkkk..'];
function candy(c,x,y){rect(c,x+4,y+6,3,14,ink);sprite(c,['.kkk.','krwwk','kwwrk','kwrrk','.kkk.'],x,y,2,pal)}
function platform(c,x,y,w){rect(c,x,y,w,5,ink);rect(c,x+2,y,w-4,2,'#ffd9a8')}
function hero(canvas){canvas.width=196;canvas.height=100;let c=canvas.getContext('2d');for(let j=0;j<27;j++){let x=(j*53)%196,y=(j*37)%95;if(j%3===0)star(c,x,y,2,'#fff4d8');else rect(c,x,y,2,4,j%2?'#b16c99':'#ffe095')}sprite(c,cake,60,13,4,pal)}
function finaleOpen(){return levels.every(l=>done.has(l.id))}
function render(){const game=tab==='games';$('#gamesTab').className=game?'active':'';$('#videosTab').className=game?'':'active';
 main.innerHTML=(game?'<section class="hero"><canvas aria-hidden="true"></canvas><h1>Кекс-квест</h1><p>Проходи аркады и открывай<br>видео с поздравлениями.</p></section>':'<div class="videohead"><h1>Видео-поздравления</h1><p class="sub">Пройди все '+levels.length+' игр, чтобы открыть финальное поздравление.</p></div>')+'<div class="section"><h2>'+(game?'Игротека':'Коллекция')+'</h2><span class="count">'+(game?'Пройдено ':'Открыто ')+(done.size+Number(!game&&finaleOpen()))+' / '+(levels.length+Number(!game))+'</span></div><div class="grid"></div>';
 if(game)hero($('.hero canvas'));levels.forEach((l,i)=>{let open=done.has(l.id),card=document.createElement('article');card.className='card';card.style.setProperty('--accent',l.color);card.innerHTML='<div class="art '+(!game&&!open?'locked':'')+'"><canvas aria-hidden="true"></canvas><span class="tag">УРОВЕНЬ '+String(i+1).padStart(2,'0')+'</span></div><div class="info"><h3>'+(game?l.name:'Поздравление №'+(i+1))+'</h3><p>'+(game?l.goal:'За игру «'+l.name+'»')+'<br><b>'+l.target+' очков</b>'+'</p><button '+(!game&&!open?'disabled':'')+'>'+(game?(open?'✓ Играть снова':'▶ Играть'):open?'▷ Смотреть':'🔒 Закрыто')+'</button></div>';$('.grid').append(card);art(card.querySelector('canvas'),i);card.querySelector('button').onclick=()=>game?intro(i):watch(i)});
 if(!game){
  const open=finaleOpen(),card=document.createElement('article');
  card.className='card';card.style.setProperty('--accent','#ffb8ce');
  card.innerHTML='<div class="art '+(open?'':'locked')+'"><canvas aria-hidden="true"></canvas><span class="tag">ФИНАЛ</span></div><div class="info"><h3>Финальное поздравление</h3><p>За все '+levels.length+' игр · пройдено '+done.size+' из '+levels.length+'</p><button '+(open?'':'disabled')+'>'+(open?'▷ Смотреть':'🔒 Закрыто')+'</button></div>';
  $('.grid').append(card);hero(card.querySelector('canvas'));card.querySelector('button').onclick=()=>watch(levels.length);
 }
}
function stop(){
 active?.dispose?.();
 cancelAnimationFrame(raf);
 if(active && supported('7.7'))tg.enableVerticalSwipes();
 active=null;
}
function close(){stop();panel.querySelector('video')?.pause?.();modal.close();panel.innerHTML='';tg?.BackButton?.hide()}
function display(name,content){stop();panel.innerHTML='<div class="top"><strong>'+name+'</strong><button class="close" aria-label="Закрыть">×</button></div>'+content;panel.querySelector('.close').onclick=close;if(!modal.open)modal.showModal();tg?.BackButton?.show()}
modal.oncancel=e=>{e.preventDefault();close()};tg?.BackButton?.onClick(close);
function intro(i){const l=levels[i];display(l.name,'<div class="art"><canvas></canvas></div><h2>'+l.goal+'</h2><p>Цель — '+l.target+' очков. За успех +'+l.points+'.</p><p>'+l.tip+'</p><button class="primary">Начать игру</button>');art(panel.querySelector('canvas'),i);panel.querySelector('.primary').onclick=()=>play(i)}
function watch(i){const finale=i===levels.length;if(finale?!finaleOpen():!done.has(levels[i].id))return;display(finale?'Финальное поздравление':'Поздравление №'+(i+1),'<video controls playsinline autoplay src="'+(finale?'videos/final.mp4':levels[i].video)+'"></video>')}
function finish(i,points,lossTitle='Ещё попытка?'){const win=points>=levels[i].target;const wasComplete=finaleOpen();if(win){done.add(levels[i].id);persist();cloudStore?.setItem('won_'+levels[i].id,'1',()=>{});render()}
 display(levels[i].name,'<h2>'+(win?'Уровень пройден!':lossTitle)+'</h2><p>'+('Очки: '+points+' / '+levels[i].target+'. '+(win?'Поздравление открыто.':'Попробуй ещё раз.'))+'</p><div class="actions"><button class="primary">'+(win?'Смотреть видео':'Играть снова')+'</button><button class="secondary">В игротеку</button></div>');panel.querySelector('.primary').onclick=()=>win?watch(i):play(i);panel.querySelector('.secondary').onclick=close;
 if(win&&!wasComplete&&finaleOpen()){
   const bonus=document.createElement('button');bonus.className='secondary';bonus.textContent='Финальное поздравление';bonus.onclick=()=>watch(levels.length);panel.querySelector('.actions').append(bonus);
 }
}
function play(i){if(duo.configs[levels[i].id]){duo.play(i);return}const cartridge=retroGames[levels[i].id];if(cartridge){playRetro(i,cartridge);return}if(i>=3){playChallenge(i);return}display(levels[i].name,'<p class="sub" id="score"></p><canvas id="game" width="200" height="240" aria-label="Игровое поле"></canvas><div class="actions">'+(i===2?'<button class="pad" aria-label="Влево">◀</button><button class="pad" aria-label="Вправо">▶</button>':'<button class="pad">'+(i===0?'Прыгнуть':'Взмах')+'</button>'+(i===0?'<button class="pad duck">Пригнуться</button>':''))+'</div>');
 const cv=$('#game'),c=cv.getContext('2d'),target=Math.ceil(levels[i].target/levels[i].points);
 let x=i===2?94:36,y=i===0?192:i===1?110:189,vy=i===2?-148:0,dx=0,count=0,time=0,ground=true,last=performance.now(),camera=0;
 const duckSources=new Set();
 const duck=(source,held)=>held?duckSources.add(source):duckSources.delete(source);
 const obstacles=Array.from({length:target},(_,k)=>({swift:i===0&&[3,7,10].includes(k%12),x:225+k*(i===0?137:118),cy:118+20*Math.sin(k*1.6),halfGap:46-6*Math.max(0,(k-31)/18),passed:false}));
 const landings=[84,32,1,65,136,171,105,38,0];
 const stepWidth=29;
 const steps=Array.from({length:target+1},(_,k)=>({x:landings[k%landings.length],y:204-32*k}));
 function score(){showPoints(i,count*levels[i].points)}score();
 function action(dir){if(i===0&&ground&&!duckSources.size){ground=false;vy=-210}else if(i===1)vy=-110;else if(i===2)dx=dir*106}
 if(supported('7.7'))tg.disableVerticalSwipes();
 active={action,release:()=>dx=0,duck:i===0?duck:null};
 panel.querySelectorAll('.pad').forEach((b,k)=>{
 if(i===0&&k===1){
   b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);duck(e.pointerId,true)};
   b.onlostpointercapture=e=>duck(e.pointerId,false);
   b.onkeydown=e=>{if(['Space','Enter'].includes(e.code)){e.preventDefault();e.stopPropagation();duck('button',true)}};
   b.onkeyup=e=>{if(['Space','Enter'].includes(e.code)){e.preventDefault();duck('button',false)}};
   b.onblur=()=>duck('button',false);
   return;
 }
 b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);action(k===0?-1:1)};b.onlostpointercapture=()=>dx=0;b.onclick=e=>{if(e.detail===0)action(k===0?-1:1)}});
 cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);action(e.clientX<cv.getBoundingClientRect().left+cv.clientWidth/2?-1:1)};cv.onlostpointercapture=()=>dx=0;
 function frame(now){if(document.hidden || tg?.isActive===false){dx=0;duckSources.clear();last=now;raf=requestAnimationFrame(frame);return}let dt=Math.min(.028,(now-last)/1000);last=now;time+=dt;scene(c,i,200,240);
 if(i<2){vy+=(i===0?510:186)*dt;y+=vy*dt;if(i===0){rect(c,0,208,200,32,'#91a36a');rect(c,0,207,200,3,'#eff0b3');if(y>=192){y=192;vy=0;ground=true}}else if(y<0||y+14>240){finish(i,count*levels[i].points);return}
 const crouching=i===0&&ground&&duckSources.size>0;
 const speed=i===0?98+count:67;
 for(const o of obstacles){o.x-=speed*dt;if(o.x>200||o.passed)continue;let w=o.swift?22:i===0?10:17;
 if(o.swift)sprite(c,sprintWings[Math.floor(time*7)%2],o.x,183,2,swiftColors);
 else if(i===0)candy(c,o.x,188);else{for(let [a,b] of [[0,o.cy-o.halfGap],[o.cy+o.halfGap,240]]){rect(c,o.x,a,w,b-a,ink);rect(c,o.x+2,a+2,w-4,b-a-4,'#70a4a1')}}
 if(x+15>o.x+2&&x+2<o.x+w-2&&(o.swift?(crouching?y+8:y+1)<198&&y+14>189:i===0?y+14>190:y+2<o.cy-o.halfGap||y+12>o.cy+o.halfGap)){finish(i,count*levels[i].points);return}
 if(!o.passed&&o.x+w<x){o.passed=true;count++;score()}}sprite(c,crouching?crouchedCat:i===0?cat:bird,x,crouching?y+6:y,2,pal);
 }else{const old=y;vy+=285*dt;y+=vy*dt;x=Math.min(182,Math.max(0,x+dx*dt));for(let k=0;k<steps.length;k++){let s=steps[k];if(vy>0&&old+14<=s.y&&y+14>=s.y&&x+16>s.x&&x<s.x+stepWidth){y=s.y-14;vy=-159;count=Math.max(count,k);score();break}}
 camera=Math.max(camera,115-y);for(let s of steps)platform(c,s.x,s.y+camera,stepWidth);sprite(c,frog,x,y+camera,2,pal);if(y+camera>240){finish(i,count*levels[i].points);return}}
 if(count>=target){finish(i,count*levels[i].points);return}raf=requestAnimationFrame(frame)}raf=requestAnimationFrame(frame)}
window.addEventListener('blur',()=>active?.duck?.('keyboard',false));
document.addEventListener('keydown',e=>{if(e.code==='ArrowDown'&&active?.duck){e.preventDefault();active.duck('keyboard',true);return}if(active?.action&&['Space','ArrowUp','ArrowLeft','ArrowRight'].includes(e.code)){e.preventDefault();if(!e.repeat)active.action(e.code==='ArrowLeft'?-1:e.code==='ArrowRight'?1:0)}});document.addEventListener('keyup',e=>{if(e.code==='ArrowDown')active?.duck?.('keyboard',false);if(e.code==='ArrowRight'||e.code==='ArrowLeft')active?.release?.()});
$('#gamesTab').onclick=()=>{tab='games';render()};$('#videosTab').onclick=()=>{tab='videos';render()};render();

tg?.expand();tg?.ready();syncProgress();
