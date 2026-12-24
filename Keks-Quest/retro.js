'use strict';
// Each cartridge runs in a 192 × 160 pixel playfield.
const retroGames={echo:highway,math:crane,odd:lagoon,maze:drums,react:orbit};
const retroInk='#19162f';
const paint=(c,x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),w,h)};
function pixels(c,rows,x,y,palette){
 rows.forEach((row,j)=>[...row].forEach((ch,i)=>{if(palette[ch])paint(c,x+i*2,y+j*2,2,2,palette[ch])}));
}
function disc(c,x,y,r,color){
 for(let dy=-r;dy<=r;dy++){const dx=Math.floor(Math.sqrt(r*r-dy*dy));paint(c,x-dx,y+dy,dx*2+1,1,color)}
}
function skyline(c,t,night){
 paint(c,0,0,192,160,night?'#30224c':'#eda99f');
 disc(c,151,31,16,night?'#ff8b76':'#ffdc97');
 for(let i=0;i<16;i++){
  const h=12+(i*19)%35,x=((i*19-Math.floor(t*4))%234+234)%234-20;
  paint(c,x,77-h,17,h,night?'#503760':'#ac7494');
  for(let j=4;j<h-3;j+=7)paint(c,x+3,77-j,3,2,'#ffcb94');
 }
}
function car(c,x,y,body){
 pixels(c,['..bbbb..','.bbbbbb.','kbccccbk','kbccccbk','.bbddbb.','.bbddbb.','kbbbbbbk','kybbbbyk','.kkkkkk.'],x-8,y-9,{b:body,k:retroInk,c:'#7cdde0',d:'#f1e7a5',y:'#ff985e'});
}
function highway(){
 const lanes=[47,96,145];
 let lane=1,x=96,t=0;
 const spacing=72,traffic=[{lane:0,y:76},{lane:1,y:4},{lane:2,y:-68}];
 return {buttons:[['left','◀'],['right','▶']],press(k){lane=Math.max(0,Math.min(2,lane+(k==='left'?-1:1)))},
 step(dt,g){
   t+=dt;x+=(lanes[lane]-x)*Math.min(1,dt*15);
   const advance=(108+g.score*.21)*dt;
   for(const rival of traffic){
     const oldY=rival.y;rival.y+=advance;
     if(Math.abs(x-lanes[rival.lane])<15 && Math.abs(rival.y-132)<16){g.lose();return}
     if(oldY<=149&&rival.y>149){g.hit();if(g.ended)return}
     if(rival.y>174){rival.y-=traffic.length*spacing;rival.lane=(rival.lane+1+Math.floor(Math.random()*2))%3}
   }
 },
 draw(c){skyline(c,t,true);paint(c,0,76,192,84,'#584362');paint(c,19,77,154,83,'#303346');
 for(let col of [21,71,120,168])for(let n=-1;n<5;n++)paint(c,col,77+((n*24+t*108)%96+96)%96,2,11,col===21||col===168?'#f68c93':'#c3afe6');
 for(const rival of traffic)if(rival.y>=0)car(c,lanes[rival.lane],rival.y,'#fa844f');car(c,x,132,'#56e0c3') }};
}
function crane(){
 let time=0,round=0,fall=null,landing=0,flash=0;
 const pads=[112,50,151,73,129,42,99,155];
 const hook=()=>96+68*Math.sin(time*(1.3+round*.055));
 const pad=()=>pads[round%pads.length]+8*Math.sin(time*.85);
 return {buttons:[['action','Сбросить груз']],press(){if(!fall && flash===0)fall={x:hook(),y:31,vy:0}},
 step(dt,g){time+=dt;
 if(flash>0){flash=Math.max(0,flash-dt);return}
 if(!fall)return;
 fall.vy+=220*dt;fall.y+=fall.vy*dt;
 if(fall.y>=111){landing=pad();if(Math.abs(fall.x-landing)>13){g.lose();return}
 fall=null;flash=.4;round++;g.hit()}},
 draw(c){skyline(c,time,true);paint(c,0,88,192,72,'#28526a');
 for(let n=0;n<28;n++)paint(c,(n*37+time*8)%192,92+n*13%65,8,2,'#477b8a');
 paint(c,0,5,192,6,'#efaa63');for(let n=0;n<16;n++)paint(c,n*13,6,6,3,'#493847');
 const hx=hook();paint(c,hx-7,10,14,6,'#fdc458');paint(c,hx-1,15,2,12,'#e1c4a0');paint(c,hx-5,25,10,4,'#ffa35e');
 const dock=flash?landing:pad();
 paint(c,dock-24,124,48,8,'#de8660');paint(c,dock-19,132,38,5,'#53384c');paint(c,dock-16,121,32,3,'#ffe19a');
 const bx=flash?dock:fall?fall.x:hx,by=flash?111:fall?fall.y:30;
 paint(c,bx-9,by,18,11,'#f1bc72');paint(c,bx-7,by+2,14,7,'#ad684b');for(let j=0;j<6;j++){paint(c,bx-6+j*2,by+2+j,2,2,'#ffd991');paint(c,bx+4-j*2,by+2+j,2,2,'#ffd991')}
 }};
}
function lagoon(){
 let x=24,y=88,t=0,n=0;const pearls=[[38,122],[153,110],[55,52],[146,39],[50,99],[158,128]];
 const swarm=()=>[[95+22*Math.sin(t*.9),79+27*Math.sin(t*1.35)],[41+15*Math.sin(t*1.3),67+12*Math.cos(t*.8)],[150+13*Math.cos(t),79+18*Math.sin(t*1.1)]];
 return {buttons:[['left','◀'],['up','▲'],['down','▼'],['right','▶']],
 step(dt,g){t+=dt;const v=g.keys;
 x=Math.max(10,Math.min(181,x+((v.has('right')?1:0)-(v.has('left')?1:0))*76*dt));
 y=Math.max(15,Math.min(137,y+((v.has('down')?1:0)-(v.has('up')?1:0))*76*dt));
 if(swarm().some(([jx,jy])=>Math.hypot(x-jx,y-jy)<10)){g.lose();return}
 const [px,py]=pearls[n%pearls.length];if(Math.hypot(x-px,y-py)<11){n++;g.hit()}},
 draw(c){['#408ca2','#306f8a','#23546f','#24425c'].forEach((v,i)=>paint(c,0,i*40,192,40,v));
 for(let j=0;j<28;j++)paint(c,j*37%190,((j*23-t*(4+j%4))%158+158)%158,2,2,'#75bfbc');
 for(let j=0;j<19;j++){let h=6+j*13%19;paint(c,j*11,155-h,4,h,'#398b86');paint(c,j*11+3,150-h,3,9,'#52aaa0')}
 paint(c,0,154,192,6,'#a8a38e');let [px,py]=pearls[n%pearls.length];disc(c,px,py,5,'#e29dc4');disc(c,px-1,py-1,3,'#fff8cc');
 for(const [jx,jy] of swarm()){disc(c,Math.round(jx),Math.round(jy),6,'#ed83ab');for(let d=-5;d<=5;d+=4)paint(c,jx+d,jy+3,2,7,'#eab3da');}
 pixels(c,['...yy....','..yccyy..','kyyyyyyy.','kkycccyyy','..yyyyyy.','...kkkk..'],x-9,y-6,{y:'#ffba53',c:'#8df0ee',k:retroInk})}};
}
function drums(){
 const phrase=[0,1,0,0,1,1,0,1,1,0,1,0];
 const level=levels.find(entry=>entry.id==='maze');
 const pattern=Array.from({length:Math.ceil(level.target/level.points)},(_,n)=>
   phrase[n%phrase.length] ^ (Math.floor(n/phrase.length)%2));
 let t=0,next=0,queued=null,flash=0,audio=null;
 function drumSound(side){
   if(!audio||audio.state!=='running')return;
   const now=audio.currentTime,osc=audio.createOscillator(),gain=audio.createGain();
   osc.type=side?'sine':'triangle';osc.frequency.setValueAtTime(side?190:300,now);
   osc.frequency.exponentialRampToValueAtTime(side?64:115,now+.12);
   gain.gain.setValueAtTime(.15,now);gain.gain.exponentialRampToValueAtTime(.001,now+.15);
   osc.connect(gain);gain.connect(audio.destination);osc.start(now);osc.stop(now+.16);
 }
 const due=n=>1.9+n*.58;
 const laneX=[63,129];
 return {buttons:[['left','◀ Малый'],['right','Том ▶']],
 start(){const Audio=window.AudioContext||window.webkitAudioContext;if(Audio){try{audio=new Audio();audio.resume().catch(()=>{})}catch{}}},
 dispose(){audio?.close().catch(()=>{})},
 press(k){if(queued===null){queued=k==='left'?0:1;drumSound(queued)}},

 step(dt,g){t+=dt;flash=Math.max(0,flash-dt);
 const offset=t-due(next);
 if(queued!==null){
 const side=queued;queued=null;
 if(side!==pattern[next]||Math.abs(offset)>.23){g.lose();return}
 flash=.18;next++;g.hit();return
 }
 if(offset>.23)g.lose()},
 draw(c){paint(c,0,0,192,160,'#292043');
 for(let i=0;i<2;i++){const x=laneX[i];paint(c,x-21,0,42,160,i?'#383460':'#44304d');
 for(let j=0;j<7;j++)paint(c,x-20,(j*27+t*66)%162,40,1,'#574465');
 paint(c,x-19,115,38,16,flash?'#fff0c3':'#796e91');paint(c,x-16,118,32,10,'#241f39');
 disc(c,x,145,11,i?'#60cfca':'#f18fb5');paint(c,x-10,149,20,5,'#815176')}
 for(let n=next;n<pattern.length;n++){const y=123-(due(n)-t)*80;if(y<-8||y>160)continue;
 const x=laneX[pattern[n]];paint(c,x-13,y-4,26,8,pattern[n]?'#79e5ce':'#ff9bba');paint(c,x-10,y-3,20,2,'#ffecce')}
 for(let i=0;i<12;i++){const h=5+Math.round(11*(1+Math.sin(t*7+i)));for(const x of [6,175])paint(c,x+i%3*3,151-h,2,h,i%2?'#e796bf':'#82c5c6')}
 }};
}
function orbit(){
 let x=96,t=0,cool=0,shots=[],downed=0;
 const planes=[{lane:0,y:29},{lane:1,y:54},{lane:2,y:16}];
 const flightX=p=>32+p.lane*64+13*Math.sin(t*1.35+p.lane*2);
 return {buttons:[['left','◀'],['action','Огонь'],['right','▶']],
 press(k){if(k==='action'&&cool<=0){shots.push({x,y:133});cool=.22}},
 step(dt,g){
   t+=dt;cool-=dt;x=Math.min(181,Math.max(11,x+((g.keys.has('right')?1:0)-(g.keys.has('left')?1:0))*100*dt));
   for(const plane of planes)plane.y+=(9+plane.lane*.6+downed*.24)*dt;
   for(const shot of shots){
     shot.y-=165*dt;
     const plane=planes.find(p=>Math.abs(shot.x-flightX(p))<12&&Math.abs(shot.y-p.y)<10);
     if(plane){shot.y=-10;plane.y=9;downed++;g.hit();if(g.ended)return}
   }
   shots=shots.filter(s=>s.y>0);
   if(planes.some(p=>p.y>140))g.lose();
 },
 draw(c){paint(c,0,0,192,160,'#191a39');for(let j=0;j<65;j++)paint(c,j*71%192,(j*29+t*(9+j%12))%160,1+j%2,2,j%3?'#777aa9':'#c8afed');
 disc(c,154,34,16,'#4d456f');paint(c,131,36,45,2,'#9275a6');
 for(const plane of planes){
   pixels(c,['p.......p','pp..a..pp','.ppaaapp.','..ppppp..','...pyp...','....p....'],flightX(plane)-9,plane.y-5,{p:'#e782ba',a:'#a1f3eb',y:'#efab78'});
 }
 for(const s of shots)paint(c,s.x-1,s.y,3,7,'#fff1a1');
 pixels(c,['....c....','...ccc...','...aya...','..ccycc..','.accycca.','ccc...ccc','...o.o...'],x-9,133,{c:'#84d9e7',a:'#706dc7',y:'#ffe48a',o:'#ff9377'})}};
}
function retroCover(canvas,make){
 canvas.width=192;canvas.height=100;
 const c=canvas.getContext('2d');c.save();c.scale(1,.625);make().draw(c);c.restore();
}
function playRetro(index,make){
 const level=levels[index],game=make();
 display(level.name,'<div id="score"></div><canvas class="retro-screen" width="192" height="160" aria-label="'+level.name+'"></canvas><div class="retro-controls"></div>');
 const c=panel.querySelector('canvas').getContext('2d'),buttons=panel.querySelector('.retro-controls');
 const controller=new AbortController(),keys=new Set(),sources=new Map();
 const state={score:0,ended:false,keys,hit(){
   this.score+=level.points;showPoints(index,this.score);
   if(this.score>=level.target){this.ended=true;finish(index,this.score)}
 },lose(){this.ended=true;finish(index,this.score)}};
 function press(source,k){if(sources.has(source))return;sources.set(source,k);keys.add(k);game.press?.(k)}
 function release(source){const k=sources.get(source);sources.delete(source);if(![...sources.values()].includes(k))keys.delete(k)}
 for(const [k,label] of game.buttons){
   const b=document.createElement('button');b.textContent=label;b.className='pad';b.type='button';
   b.setAttribute('aria-label',({left:'Влево',right:'Вправо',up:'Вверх',down:'Вниз'})[k]||label);
   b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);press(e.pointerId,k)};
   b.onlostpointercapture=e=>release(e.pointerId);
   b.onclick=e=>{if(e.detail===0){game.press?.(k)}};
   buttons.append(b);
 }
 const bindings={ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down',Space:game.buttons.some(([k])=>k==='jump')?'jump':'action',KeyX:'trick'};
 const valid=new Set(game.buttons.map(([k])=>k));
 function input(e){const k=bindings[e.code];if(!valid.has(k))return;e.preventDefault();
   if(e.type==='keyup')release(e.code);else if(!e.repeat)press(e.code,k)}
 for(const type of ['keydown','keyup'])document.addEventListener(type,input,{signal:controller.signal});
 function clear(){sources.clear();keys.clear()}
 window.addEventListener('blur',clear,{signal:controller.signal});
 game.start?.();
 active={dispose(){controller.abort();clear();game.dispose?.()}};
 if(supported('7.7'))tg.disableVerticalSwipes();
 let last=performance.now();showPoints(index,0);game.draw(c);
 function frame(now){
   const dt=Math.min(.04,(now-last)/1000);last=now;
   if(document.hidden||tg?.isActive===false)clear();
   else {game.step(dt,state);if(state.ended)return;game.draw(c)}
   raf=requestAnimationFrame(frame);
 }
 raf=requestAnimationFrame(frame);
}
