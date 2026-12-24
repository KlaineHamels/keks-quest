const duo=(()=>{
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const ink='#30283c';
function box(c,x,y,w,h,color){c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),w,h)}
function line(c,x,y,X,Y,color){let n=Math.max(Math.abs(X-x),Math.abs(Y-y),1);for(let i=0;i<=n;i++)box(c,x+(X-x)*i/n,y+(Y-y)*i/n,1,1,color)}
function poly(c,points,color){c.fillStyle=color;c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill()}
function stamp(c,rows,x,y,palette){
 rows.forEach((s,j)=>[...s].forEach((ch,i)=>{if(ch in palette)box(c,x+2*i,y+2*j,2,2,palette[ch])}));
}
const catRows=['..kk...kk..','..kokkkok..','..kooyoook.','.kowyowwok.','.kooyooyok.','..koyyyok.k','..koooookok','..kk..kkkk.'];
const catPalette={k:ink,o:'#e29b63',y:'#ffce93',w:'#fff5cc'};
function cake(c,x,y){box(c,x,y,13,7,'#c46787');box(c,x,y,13,2,'#ffe7c0');box(c,x+2,y-2,9,2,'#fff2dc');box(c,x+6,y-5,2,3,'#f99e68')}
function kitchen(){
 let x=25,t=.4,homeward=false,trips=0,held=false;
 const chairs=[60,121,182];
 const bot=()=>131+47*Math.sin(t*.8);
 const aim=()=>bot()+105*Math.sin(t*(.95+trips*.12));
 return {press(){held=true},release(){held=false},step(dt,g){t+=dt;
  if(held)x+=dt*(homeward?-1:1)*86;
  x=clamp(x,22,261);const hidden=x<=26||x>=257||chairs.some(n=>Math.abs(x-n)<14);
  if(!hidden&&Math.abs(x-aim())<13){g.end(false);return}
  if(!homeward&&x>=258){homeward=true;g.note('Кусочек добыт! Возвращайся к окну.')}
  if(homeward&&x<=24){homeward=false;trips++;g.add(100);if(trips===3){g.end(true);return}g.note('Следующий кусочек ждёт в холодильнике.')}
 },draw(c,bg){c.drawImage(bg,0,0);
 const bx=bot(),end=aim();poly(c,[[bx,109],[end-13,134],[end+13,134]],'rgba(255,220,131,.48)');
 box(c,bx-9,105,19,7,ink);box(c,bx-8,103,16,6,'#a8b7b2');box(c,bx-5,102,10,3,'#d7cdb5');box(c,bx+1,107,4,2,'#ffec92');
 cake(c,249,110);stamp(c,catRows,x-10,115,catPalette);if(homeward)cake(c,x-4,109);
 chairs.forEach(n=>{box(c,n-3,105,6,26,'#845967');box(c,n-3,106,2,22,'#cd9278')});
 }};
}
const crabRows=['rr......rr','rwr....rwr','.rr.kk.rr.','..krwwrk..','.kroooork.','rrkrrrrkrr','r..krrk..r','.rr....rr.'];
function crab(){
 const span=57,first=46,anchor=i=>({x:first+i*span,y:47+6*Math.sin(i*1.7)});
 let index=0,highest=0,latched=true,theta=-.85,omega=.65,len=50,x=0,y=0,vx=0,vy=0,cam=0;
 const shells=new Set();
 function pose(){const a=anchor(index);x=a.x+Math.sin(theta)*len;y=a.y+Math.cos(theta)*len}
 pose();
 function next(){return anchor(index+1)}
 function ready(){let a=next();return Math.hypot(a.x-x,a.y-y)<=61}
 return {press(g){if(latched||!ready())return;
  index++;const a=anchor(index);len=clamp(Math.hypot(x-a.x,y-a.y),30,58);
  theta=Math.atan2(x-a.x,Math.max(4,y-a.y));omega=clamp((vx*Math.cos(theta)-vy*Math.sin(theta))/len,.65,2.7);latched=true;pose();
  if(index>highest){highest=index;g.add(20);g.note('Зацепился! Раскачайся для следующего прыжка.');if(g.score>=300)g.end(true)}
 },release(){if(!latched)return;latched=false;vx=Math.max(16,Math.cos(theta)*len*omega);vy=-Math.sin(theta)*len*omega-34},
 step(dt,g){if(latched){omega+=(-4.9*Math.sin(theta)+.25*Math.sign(omega))*dt;omega=clamp(omega,-2.8,2.8);theta+=omega*dt;pose()}
 else{x+=vx*dt;vy+=136*dt;y+=vy*dt;const s=next();if(!shells.has(index)&&Math.hypot(x-(s.x-16),y-(s.y+26))<11){shells.add(index);g.add(30);if(g.score>=300){g.end(true);return}}
 if(y>145){g.end(false);return}}
 cam=Math.max(0,x-72);
 },draw(c,bg){const offset=Math.floor(cam*.35)%288;c.drawImage(bg,-offset,0);c.drawImage(bg,288-offset,0);
 for(let i=Math.max(0,index-2);i<index+7;i++){const a=anchor(i),xx=a.x-cam,col=i===index+1&&ready()?'#ffeaa2':'#a2bfba';
 for(let j=0;j<a.y-8;j+=6)box(c,xx-1,j,3,4,'#778c90');
 box(c,xx-2,a.y-7,4,12,col);box(c,xx-9,a.y+2,18,3,col);box(c,xx-9,a.y-2,3,5,col);box(c,xx+6,a.y-2,3,5,col);
 if(i>index&&!shells.has(i-1))stamp(c,['.yyy.','yywy.','.yoy.'],xx-19,a.y+23,{y:'#ffcb74',w:'#fff3ae',o:'#d88965'})}
 if(latched){const a=anchor(index);line(c,a.x-cam,a.y,x-cam,y-4,'#ffe4a0')}
 stamp(c,crabRows,x-cam-10,y-7,{r:'#ed805b',o:'#ffad72',w:'#fff1d2',k:ink});
 box(c,x-cam+8,y+7,9,7,'#ad83ba');box(c,x-cam+11,y+7,2,7,'#ffe190');
 }};
}

const configs={
 kitchen:{make:kitchen,file:'kitchen',button:'Красться'},
 crab:{make:crab,file:'sea',button:'Держать якорь'}
};
function cover(canvas,id){
 const scene=configs[id].make(),img=new Image();
 canvas.width=288;canvas.height=168;
 img.onload=()=>scene.draw(canvas.getContext('2d'),img);
 img.src='covers/'+configs[id].file+'.png';
}
function play(index){
 const level=levels[index],config=configs[level.id],game=config.make();
 display(level.name,'<div id="score"></div><canvas class="retro-screen" width="288" height="168"></canvas><p class="duo-note" aria-live="polite"></p><div class="actions"><button class="pad"></button></div>');
 const btn=panel.querySelector('.pad'),note=panel.querySelector('.duo-note'),c=panel.querySelector('canvas').getContext('2d');
 btn.textContent=config.button;btn.disabled=true;note.textContent=level.tip;
 const abort=new AbortController(),sources=new Set(),img=new Image();
 const state={score:0,add(n){this.score+=n;showPoints(index,this.score)},note(msg){note.textContent=msg},
 end(win){finish(index,this.score,level.id==='crab'?'Краб упал в воду!':'Луч заметил кота!')}};
 function press(key){if(btn.disabled||sources.has(key))return;const first=!sources.size;sources.add(key);if(first)game.press(state)}
 function release(key){if(sources.delete(key)&&!sources.size)game.release()}
 btn.onpointerdown=e=>{e.preventDefault();btn.setPointerCapture(e.pointerId);press(e.pointerId)};
 btn.onlostpointercapture=e=>release(e.pointerId);
 for(const type of ['keydown','keyup'])document.addEventListener(type,e=>{
   if(e.code!=='Space'&&!(e.code==='Enter'&&e.target===btn))return;e.preventDefault();
   if(type==='keyup')release(e.code);else if(!e.repeat)press(e.code);
 },{signal:abort.signal});
 active={dispose(){abort.abort();img.onload=null;img.onerror=null}};
 if(supported('7.7'))tg.disableVerticalSwipes();
 showPoints(index,0);
 let last=performance.now();
 function frame(now){
   if(abort.signal.aborted)return;
   if(!document.hidden&&tg?.isActive!==false){game.step(Math.min(.035,(now-last)/1000),state);if(abort.signal.aborted)return;game.draw(c,img)}
   last=now;raf=requestAnimationFrame(frame);
 }
 img.onload=()=>{btn.disabled=false;game.draw(c,img);last=performance.now();raf=requestAnimationFrame(frame)};
 img.onerror=()=>{note.textContent='Не удалось загрузить фон. Закрой игру и открой снова.'};
 img.src='covers/'+config.file+'.png';
}
return {configs,cover,play};
})();
