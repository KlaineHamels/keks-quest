function showPoints(index, points) {
  document.querySelector('#score').textContent = 'Очки: ' + points + ' / ' + levels[index].target;
}
function shuffled(items) {
  const result = [...items];
  for (let i=result.length-1;i>0;i--) {
    const j=Math.floor(Math.random()*(i+1));
    [result[i],result[j]]=[result[j],result[i]];
  }
  return result;
}
function playChallenge(index) {
  const level=levels[index];
  display(level.name,'<p id="score"></p><div class="prompt" aria-live="polite"></div><div class="visual"></div><div class="board"></div>');
  const board=panel.querySelector('.board'),prompt=panel.querySelector('.prompt'),visual=panel.querySelector('.visual');
  const controller=new AbortController();
  let elapsed=0,previous=performance.now(),points=0,update=null;
  active={dispose:()=>controller.abort()};
  const playing=()=>!controller.signal.aborted;
  function tick(now) {
    if(!playing())return;
    if(!document.hidden && tg?.isActive!==false) {
      elapsed+=Math.min(now-previous,80);
      update?.();
    }
    previous=now;
    if(playing())raf=requestAnimationFrame(tick);
  }
  function tiles(labels,columns,onPick) {
    board.replaceChildren();
    board.style.setProperty('--cols',columns);
    return labels.map((label,i)=>{
      const b=document.createElement('button');b.className='tile';b.textContent=label;
      b.onclick=()=>{if(playing())onPick(i,b)};
      board.append(b);return b;
    });
  }
  function award() {
    points+=level.points;
    showPoints(index,points);
    if(points<level.target)return true;
    finish(index,points);
    return false;
  }
  function lose(){finish(index,points)}
  function pairs() {
    const photos=Array.from({length:12},(_,i)=>String(i+1).padStart(2,'0'));
    const deck=shuffled([...photos,...photos]);
    const matched=new Set();
    let first=null,busy=false;
    prompt.textContent='Найди 12 пар котиков';
    board.classList.add('cat-board');
    const cards=tiles(deck.map(()=>''),4,(i,card)=>{
      if(busy||matched.has(i)||i===first)return;
      card.classList.add('flipped');
      card.setAttribute('aria-label','Фото котика '+deck[i]);
      if(first===null){first=i;return}
      const other=first;
      first=null;
      busy=true;
      const match=deck[i]===deck[other];
      const revealUntil=elapsed+(match?460:1100);
      update=()=>{
        if(elapsed<revealUntil)return;
        update=null;
        if(match){
          for(const n of [other,i]){
            matched.add(n);
            cards[n].disabled=true;
            cards[n].classList.add('matched');
          }
          busy=false;
          if(award() && matched.size===deck.length)pairs();
        }else{
          for(const n of [other,i]){
            cards[n].classList.remove('flipped');
            cards[n].setAttribute('aria-label','Открыть карточку '+(n+1));
          }
          const closedAt=elapsed+320;
          update=()=>{if(elapsed>=closedAt){busy=false;update=null}};
        }
      };
    });
    cards.forEach((card,i)=>{
      card.setAttribute('aria-label','Открыть карточку '+(i+1));
      card.innerHTML='<span class="cat-flipper" aria-hidden="true"><span class="cat-back">🐾</span><span class="cat-face"><img alt="" src="cats/'+deck[i]+'.jpg"></span></span>';
    });
  }
  function order() {
    const values=shuffled(Array.from({length:29},(_,i)=>i));
    const deadline=performance.now()+30000;
    let next=0;
    visual.setAttribute('role','timer');
    let shown=-1;
    function checkTime(){
      const remaining=Math.ceil((deadline-performance.now())/1000);
      if(remaining<=0){finish(index,points,'Время вышло!');return false}
      if(remaining!==shown){
        visual.textContent='Осталось '+remaining+' с';
        shown=remaining;
      }
      return true;
    }
    update=checkTime;
    checkTime();
    prompt.textContent='Найди 0';
    tiles(values,5,(i,b)=>{
      if(!checkTime())return;
      if(values[i]!==next){lose();return}
      b.disabled=true;
      b.classList.add('lit');
      if(award())prompt.textContent='Найди '+(++next);
    });
  }
  function lights() {
    const lamps=[true,true,true,true,true];
    const flip=i=>{for(let n=Math.max(0,i-1);n<=Math.min(4,i+1);n++)lamps[n]=!lamps[n]};
    shuffled([0,1,2,3,4]).slice(0,1+(points/level.points)%3).forEach(flip);
    board.classList.add('lamp-board');
    const colors=['#ffc86e','#fc899e','#83debf','#a5baff','#fbc282'];
    const paint=()=>buttons.forEach((b,i)=>{
      b.classList.toggle('lit',lamps[i]);
      b.setAttribute('aria-pressed',String(lamps[i]));
      b.setAttribute('aria-label','Лампочка '+(i+1)+(lamps[i]?' горит':' погашена'));
    });
    prompt.textContent='Зажги всю гирлянду';
    const buttons=tiles(lamps,5,i=>{flip(i);paint();if(lamps.every(Boolean)&&award())lights()});
    buttons.forEach((b,i)=>{
      b.style.setProperty('--bulb',colors[i]);b.innerHTML='<span class="lamp-wire"></span><span class="lamp-cap"></span><span class="lamp-glass"></span><span class="lamp-number">'+(i+1)+'</span>';
    });
    paint();
  }
  function tower() {
    visual.innerHTML='<canvas class="tower-field" width="160" height="154" aria-label="Башня из цветных деталей"></canvas>';
    const canvas=visual.querySelector('canvas'),ctx=canvas.getContext('2d');
    const unit=8,left=8,baseY=137,height=10;
    const stack=[{x:5,width:8}];
    const colors=['#50b7a4','#ff797c','#ffcb5c','#8b9bff','#e894d1','#6ec5eb'];
    let turnStart=elapsed,movingX=0,drop=null;
    prompt.textContent='Поставь деталь на выступы башни';
    function brick(x,y,width,n) {
      const px=left+x*unit,w=width*unit;
      ctx.fillStyle='#353044';ctx.fillRect(px,y,w,height);
      ctx.fillStyle=colors[n%colors.length];ctx.fillRect(px+1,y+1,w-2,height-3);
      for(let j=0;j<width;j++){
        ctx.fillRect(px+j*unit+2,y-3,4,3);
        ctx.fillStyle='#ffffff88';ctx.fillRect(px+j*unit+2,y-3,4,1);
        ctx.fillStyle=colors[n%colors.length];
      }
    }
    function draw(){
      ctx.fillStyle='#c9dded';ctx.fillRect(0,0,160,154);
      ctx.fillStyle='#f6f1db';ctx.fillRect(15,21,28,4);ctx.fillRect(21,17,14,4);ctx.fillRect(102,36,33,4);
      const camera=Math.max(0,stack.length-8)*height;
      ctx.fillStyle='#81879d';ctx.fillRect(4,baseY+height+camera,152,6);
      stack.forEach((b,n)=>brick(b.x,baseY-n*height+camera,b.width,n));
      const top=stack[stack.length-1],dest=baseY-stack.length*height+camera;
      const span=18-top.width;
      const speed=7.2+stack.length*0.512;
      const path=(elapsed-turnStart)*speed/1000%(2*span);
      const pos=path<span?path:2*span-path;
      movingX=Math.round(stack.length%2?pos:span-pos);
      const t=drop?Math.min(1,(elapsed-drop.start)/240):0;
      brick(drop?drop.x:movingX,Math.round(dest-17*(1-t*t)),top.width,stack.length);
      if(drop && t>=1){
        const x=Math.max(drop.x,top.x);
        const width=Math.min(drop.x+top.width,top.x+top.width)-x;
        if(width<=0){lose();return}
        stack.push({x,width});
        if(!award())return;
        drop=null;turnStart=elapsed;
        draw();
      }
    }
    function place(){if(playing()&&!drop){drop={x:movingX,start:elapsed}}}
    tiles(['Поставить деталь'],1,place);
    canvas.onclick=place;
    update=draw;draw();
  }
  showPoints(index,points);
  ({pairs,order,lights,timing:tower})[level.id]();
  raf=requestAnimationFrame(tick);
}
