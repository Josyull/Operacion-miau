// Operación Miau · Capítulo XI. Las pistas MP3 se pueden sustituir por las favoritas de Chemi.
const C11={exploreMusic:'avalancha-exploracion.mp3',battleMusic:'avalancha-combate.mp3',volume:.33,waves:[
 {name:'El primer deslizamiento',duration:16,speed:145,interval:1.30,count:1,description:'La nieve comienza a caer. Mantente entre los espacios libres.'},
 {name:'Rocas y hielo',duration:20,speed:195,interval:1.05,count:2,description:'El deslizamiento se acelera: vienen rocas y bloques de hielo.'},
 {name:'La última pendiente',duration:24,speed:245,interval:.85,count:3,description:'La montaña ruge. Mantén la calma y esquiva las ráfagas más rápidas.'}
]};
(()=>{
'use strict';
const $=id=>document.getElementById(id),KEY=(location.protocol==='file:'?'miau-preview-':'miau-level-')+'20-v1';
const fresh=()=>({room:0,stage:'explore',seen:[],wave:0,lives:5});
let s=fresh();
try{const v=JSON.parse(localStorage.getItem(KEY)||'null');if(v&&Array.isArray(v.seen)&&['explore','game','reward'].includes(v.stage)&&Number.isInteger(v.room)&&v.room>=0&&v.room<4&&Number.isInteger(v.wave)&&v.wave>=0&&v.wave<=3&&Number.isInteger(v.lives)&&v.lives>=0&&v.lives<=5)s={...fresh(),...v};}catch{}
function save(){try{localStorage.setItem(KEY,JSON.stringify(s));}catch{}}
const scenes=[
{name:'El mapa de los cuatro guardianes',image:'camino',speaker:'Chemi',text:'«¡Por fin reunimos el mapa! El castillo queda al otro lado de estas montañas. Vamos, amiguito. Fresita y Tigre nos esperan».',next:'Subir por la montaña →',spots:[
['p1','Mapa completo',48,24,'Los cuatro guardianes del Mundo del Vinilo señalaron el castillo. El camino atraviesa un paso de montaña.'],
['p2','Castillo lejano',87,22,'Entre las nubes se distingue una silueta de enormes torres oscuras. Allí se esconde el Enmascarado.'],
['p3','Huellas sobre la nieve',64,85,'El perrito reconoce un rastro que conduce hacia el paso nevado.']]},
{name:'La grieta de la montaña',image:'grieta',speaker:'Chemi',text:'«¡Espera! ¿Escuchaste ese ruido? ¡La nieve está empezando a moverse! Tenemos que salir de aquí».',next:'¡Escapar del deslizamiento! →',spots:[
['g1','La nieve se desprende',83,35,'Una gran masa de nieve comienza a bajar desde la pendiente. Aparecen grietas en el manto helado.'],
['g2','El perro está alerta',27,40,'El compañero de Chemi se prepara para atravesar la pendiente. Chemi se monta y sujeta bien su mochila.'],
['g3','Camino de salida',74,85,'El único camino hacia el castillo atraviesa la pendiente. Esquiva los trozos de nieve, las rocas y el hielo.']]},
{name:'En el bosque, a salvo',image:'bosque',speaker:'Chemi',text:'«¡Uf! Lo hicimos, amiguito. ¿Estás bien? La nieve ya se ha detenido. Creo que el castillo está más cerca».',next:'Seguir los faroles →',spots:[
['b1','Faroles del sendero',88,43,'Un sendero iluminado por viejos faroles conduce hasta un puente de piedra.'],
['b2','Perrito cubierto de nieve',56,63,'Su amigo mueve la cola y sacude la nieve de su pelaje. Está listo para seguir.'],
['b3','Rastro de las gatitas',73,83,'El perro vuelve a olfatear un rastro familiar. Fresita y Tigre deben estar al otro lado del puente.']]},
{name:'Las puertas del castillo',image:'castillo',speaker:'Chemi',text:'«¡Ahí está! El castillo del Enmascarado… Es mucho más grande de lo que imaginaba».',next:'Descubrir la sorpresa →',spots:[
['c1','La enorme puerta',72,49,'La puerta está cerrada con un mecanismo extraño. Encontrar cómo entrar será la próxima misión.'],
['c2','Las torres oscuras',48,22,'Las torres se elevan sobre el valle. Desde dentro llega un leve resplandor.'],
['c3','Una nota junto al camino',58,85,'Una pequeña nota del Enmascarado está junto a un regalo envuelto. Parece que alguien esperaba la llegada de Chemi.']]}
];
const missing=i=>scenes[i].spots.filter(x=>!s.seen.includes(x[0])),ready=i=>!missing(i).length;
function asset(key){return (window.C11_IMAGES&&window.C11_IMAGES[key])||'../assets/escenarios/c11-'+key+'.webp';}
function musicAsset(key){return (window.C11_MUSIC&&window.C11_MUSIC[key])||'../assets/musica/'+(key==='battle'?C11.battleMusic:C11.exploreMusic);}
const audio=$('audio');audio.volume=C11.volume;
let mode='explore',musicOn=false,audioVersion=0;
function playMusic(){const v=++audioVersion;audio.play().then(()=>{if(v===audioVersion)$('musicStatus').textContent='';}).catch(()=>{if(v===audioVersion&&musicOn)$('musicStatus').textContent='Música no disponible. Puedes seguir jugando; revisa los dos MP3.';});}
function setMode(newMode){if(mode===newMode&&audio.getAttribute('src'))return;mode=newMode;audioVersion++;audio.pause();audio.src=musicAsset(mode);if(musicOn)playMusic();}
$('music').onclick=()=>{musicOn=!musicOn;$('music').textContent=musicOn?'♫ Silenciar música':'♫ Activar música';$('music').setAttribute('aria-pressed',musicOn);if(musicOn){if(!audio.getAttribute('src'))audio.src=musicAsset(mode);playMusic();}else{audioVersion++;audio.pause();$('musicStatus').textContent='';}};

function view(id){for(const section of ['explore','challenge','reward'])$(section).hidden=section!==id;$('journal').hidden=true;}
function route(n){const host=$('route');host.replaceChildren();['Montaña','Grieta','Avalancha','Bosque','Castillo'].forEach((v,i)=>{const t=document.createElement('span');t.textContent=v;t.className=i===n?'active':'';host.append(t);});}
function addSeen(spot){if(!s.seen.includes(spot[0])){s.seen.push(spot[0]);save();}}
function buildSpots(id,spots,cb){const host=$(id);host.replaceChildren();for(const spot of spots){const [key,name,x,y]=spot,b=document.createElement('button'),icon=document.createElement('span');b.className='hot'+(s.seen.includes(key)?' seen':'');b.style.left=x+'%';b.style.top=y+'%';b.title=name;b.setAttribute('aria-label',name);icon.textContent=s.seen.includes(key)?'✓':'✧';b.append(icon);b.onclick=()=>{addSeen(spot);b.classList.add('seen');icon.textContent='✓';cb(spot);};host.append(b);}}
function exploreGate(){const left=missing(s.room).length;$('clueCount').textContent='Pistas: '+(scenes[s.room].spots.length-left)+'/'+scenes[s.room].spots.length+' · '+(left?'Faltan '+left:'¡Todas descubiertas!');$('clueCount').classList.toggle('complete',!left);$('next').disabled=!!left;}
function showRoom(){stopRun();s.stage='explore';save();const r=scenes[s.room];view('explore');route(s.room<2?s.room:s.room+1);setMode('explore');$('sceneNum').textContent='ESCENARIO '+(s.room+1)+' DE 4';$('sceneName').textContent=r.name;$('sceneImage').src=asset(r.image);$('sceneImage').alt=r.name;$('speaker').textContent=r.speaker;$('dialogue').textContent=r.text;$('next').textContent=r.next;$('back').disabled=s.room===0||s.room===2;buildSpots('hotspots',r.spots,spot=>{$('speaker').textContent=spot[1];$('dialogue').textContent=spot[4];exploreGate();});exploreGate();}
$('next').onclick=()=>{if(!ready(s.room))return;if(s.room===1&&s.wave<3){showChallenge();return;}if(s.room===3){showReward();return;}s.room++;showRoom();};
$('back').onclick=()=>{if(s.room===0||s.room===2)return;s.room--;showRoom();};
function renderJournal(){const host=$('entries');host.replaceChildren();let found=0;for(const r of scenes)for(const spot of r.spots)if(s.seen.includes(spot[0])){found++;const entry=document.createElement('div'),h=document.createElement('strong'),p=document.createElement('p');entry.className='entry';h.textContent=spot[1];p.textContent=spot[4];entry.append(h,p);host.append(entry);}if(s.wave===3){const p=document.createElement('p');p.textContent='Avalancha: ¡los tres tramos superados!';host.append(p);found++;}if(!found)host.textContent='Todavía no hay descubrimientos.';}
$('journalBtn').onclick=()=>{if($('journal').hidden){if(running)pauseRun();renderJournal();$('journal').hidden=false;$('journal').scrollIntoView({behavior:'smooth',block:'nearest'});}else $('journal').hidden=true;};$('closeJournal').onclick=()=>{$('journal').hidden=true;};
$('hint').onclick=()=>{if(s.stage==='explore'){$('speaker').textContent='Pista';$('dialogue').textContent=ready(s.room)?'Ya puedes continuar.':'Aún falta: '+missing(s.room).map(p=>p[1]).join(', ')+'.';}else if(s.stage==='game'){$('gameStatus').textContent='Observa las líneas de peligro y desplázate hacia un hueco antes del impacto. Tras recibir un golpe tienes un instante de protección.';}else{renderJournal();$('journal').hidden=false;}};

// Motor del deslizamiento: el personaje solo se mueve horizontalmente.
// Coordenadas virtuales fijas; el canvas se adapta al tamaño de cada pantalla.
const W=480,H=570,PLAYER_Y=500,LANES=[48,144,240,336,432],canvas=$('board'),ctx=canvas.getContext('2d');
const sprite=new Image();sprite.src=asset('personaje');
let targetX=240,playerX=240,elapsed=0,spawnTimer=0,objects=[],shield=0,particles=[],running=false,paused=false,frame=0,lastTime=0,action='start',keyDir=0,pressedDir=0,dragging=false,animationTime=0;
function setX(n){targetX=Math.min(W-29,Math.max(29,n));$('slider').value=String((targetX-29)/(W-58)*100);if(!running){playerX=targetX;render();}}
function pointerX(e){const r=canvas.getBoundingClientRect();return (e.clientX-r.left)*W/r.width;}
canvas.addEventListener('pointerdown',e=>{if(!running)return;dragging=true;try{canvas.setPointerCapture(e.pointerId);}catch{}setX(pointerX(e));e.preventDefault();});
canvas.addEventListener('pointermove',e=>{if(dragging&&running){setX(pointerX(e));e.preventDefault();}});
const endDrag=()=>{dragging=false;};canvas.addEventListener('pointerup',endDrag);canvas.addEventListener('pointercancel',endDrag);canvas.addEventListener('lostpointercapture',endDrag);
$('slider').addEventListener('input',e=>{if(s.stage==='game')setX(29+Number(e.target.value)/100*(W-58));});
for(const [id,d] of [['left',-1],['right',1]]){const b=$(id);b.addEventListener('pointerdown',e=>{pressedDir=d;setX(targetX+45*d);try{b.setPointerCapture(e.pointerId);}catch{}e.preventDefault();});for(const event of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(event,()=>{pressedDir=0;});b.addEventListener('click',e=>{if(e.detail===0)setX(targetX+45*d);});}
document.addEventListener('keydown',e=>{if(s.stage!=='game'||!running||e.target.id==='slider')return;if(['ArrowLeft','a','A'].includes(e.key)){keyDir=-1;e.preventDefault();}if(['ArrowRight','d','D'].includes(e.key)){keyDir=1;e.preventDefault();}});
document.addEventListener('keyup',e=>{if(['ArrowLeft','a','A','ArrowRight','d','D'].includes(e.key))keyDir=0;});
window.addEventListener('blur',()=>{keyDir=pressedDir=0;dragging=false;if(running)pauseRun();});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&running)pauseRun();});
function stopRun(){if(running||frame)cancelAnimationFrame(frame);frame=0;running=false;paused=false;keyDir=pressedDir=0;dragging=false;}
function showOverlay(kicker,title,description,label,nextAction){$('gameOverlay').hidden=false;$('overlayKicker').textContent=kicker;$('overlayTitle').textContent=title;$('overlayText').textContent=description;$('start').textContent=label;action=nextAction;$('pause').hidden=true;}
function hideOverlay(){$('gameOverlay').hidden=true;$('pause').hidden=false;}
function hud(){const wave=Math.min(s.wave,2),cfg=C11.waves[wave];$('lives').textContent='♥'.repeat(s.lives)+'♡'.repeat(5-s.lives);$('lives').setAttribute('aria-label',s.lives+' de 5 vidas');$('wave').textContent=(wave+1)+' / 3';$('time').textContent=Math.max(0,Math.ceil(cfg.duration-elapsed))+' s';$('progress').style.width=Math.min(100,(s.wave>=3?100:elapsed/cfg.duration*100))+'%';}
function showChallenge(){stopRun();if(s.wave>=3){s.room=2;showRoom();return;}s.stage='game';s.room=1;if(s.lives<=0)s.lives=5;save();view('challenge');route(2);setMode('battle');$('gameplay').style.backgroundImage='url("'+asset('pendiente')+'")';elapsed=0;objects=[];shield=0;particles=[];setX(W/2);hud();showOverlay('TRAMO '+(s.wave+1)+' DE 3',C11.waves[s.wave].name,C11.waves[s.wave].description+' Usa la barra para mover a Chemi.','Comenzar →','start');$('gameStatus').textContent='Arrastra hacia la izquierda o la derecha.';render();}
function beginRun(){stopRun();elapsed=0;spawnTimer=.8;objects=[];particles=[];shield=0;animationTime=0;if(s.lives<=0)s.lives=5;save();targetX=playerX=W/2;$('slider').value='50';running=true;paused=false;lastTime=0;hideOverlay();$('gameStatus').textContent='¡Busca los huecos entre los obstáculos!';hud();render();frame=requestAnimationFrame(tick);}
function pauseRun(){if(!running)return;cancelAnimationFrame(frame);frame=0;running=false;paused=true;keyDir=pressedDir=0;dragging=false;showOverlay('DESLIZAMIENTO PAUSADO','Toma un respiro','El tiempo y los obstáculos se han detenido.','Continuar →','resume');$('gameStatus').textContent='Pausa';}
function resumeRun(){if(!paused)return;paused=false;running=true;lastTime=0;hideOverlay();$('gameStatus').textContent='¡Sigue esquivando!';frame=requestAnimationFrame(tick);}
$('pause').onclick=pauseRun;
$('start').onclick=()=>{if(action==='resume'){resumeRun();return;}if(action==='exit'){s.room=2;showRoom();return;}beginRun();};
function spawn(){
 const cfg=C11.waves[s.wave],lanes=[...LANES];for(let i=lanes.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[lanes[i],lanes[j]]=[lanes[j],lanes[i]];}
 const count=s.wave===0?(Math.random()<.25?2:1):s.wave===1?(Math.random()<.25?3:2):(Math.random()<.32?3:2);
 for(let i=0;i<count;i++){
   const type=s.wave===0?(Math.random()<.78?'snow':'rock'):['snow','rock','ice'][Math.floor(Math.random()*3)];
   const radius=type==='snow'?26:type==='rock'?23:22;
   objects.push({x:lanes[i],y:-radius-6,radius,type,wait:.48,speed:cfg.speed*(.92+Math.random()*.16),spin:Math.random()*Math.PI*2,hit:false,seed:Math.random()});
 }
}
function failWave(){stopRun();s.lives=0;save();hud();showOverlay('TRAMO '+(s.wave+1)+' DE 3','¡Un descanso bajo la nieve!','Tu perrito ha protegido a Chemi. Repite este tramo con cinco vidas; conservarás los tramos anteriores.','Reintentar tramo →','start');$('gameStatus').textContent='Puedes volver a intentarlo.';}
function finishWave(){const old=s.wave;stopRun();s.wave++;s.lives=Math.min(5,s.lives+1);objects=[];shield=0;save();$('progress').style.width='100%';$('time').textContent='0 s';$('lives').textContent='♥'.repeat(s.lives)+'♡'.repeat(5-s.lives);if(s.wave>=3){showOverlay('¡AVALANCHA SUPERADA!','¡Lo lograron!','Chemi y su compañero han cruzado las tres pendientes. El castillo está al otro lado.','Seguir al castillo →','exit');$('gameStatus').textContent='¡Los tres tramos completados!';}else{$('wave').textContent=(old+1)+' / 3';showOverlay('TRAMO '+(old+1)+' COMPLETADO','¡Buen trabajo, Chemi!','Recuperas un corazón. El siguiente tramo será más rápido.','Siguiente tramo →','start');$('gameStatus').textContent='Tramo superado.';}render();}
function tick(t){if(!running)return;const dt=lastTime?Math.min(.045,(t-lastTime)/1000):0;lastTime=t;if(dt){update(dt);}if(running){render();frame=requestAnimationFrame(tick);}}
function update(dt){const cfg=C11.waves[s.wave];elapsed+=dt;animationTime+=dt;if(shield>0)shield=Math.max(0,shield-dt);
 const dir=pressedDir||keyDir;if(dir)setX(targetX+dir*560*dt);
 const diff=targetX-playerX;playerX+=Math.sign(diff)*Math.min(Math.abs(diff),880*dt);
 spawnTimer-=dt;if(spawnTimer<=0&&elapsed<cfg.duration-1.8){spawn();spawnTimer+=cfg.interval*(.92+Math.random()*.16);}
 for(const o of objects){if(o.wait>0){o.wait-=dt;continue;}o.y+=o.speed*dt;o.spin+=dt*(o.type==='ice'?.7:1.2);if(!o.hit&&Math.abs(o.x-playerX)<o.radius+22&&Math.abs(o.y-PLAYER_Y)<o.radius+22){o.hit=true;particles.push({x:playerX,y:PLAYER_Y,t:.4});if(shield<=0){s.lives=Math.max(0,s.lives-1);shield=1.1;save();$('gameStatus').textContent='¡Cuidado! Perdiste un corazón.';if(s.lives===0){failWave();render();return;}}}}
 objects=objects.filter(o=>o.y<H+70&&!o.hit);for(const p of particles)p.t-=dt;particles=particles.filter(p=>p.t>0);
 hud();if(elapsed>=cfg.duration){finishWave();return;}
}
function glowCircle(x,y,r,fill,stroke){ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=fill;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=1.7;ctx.stroke();}}
function drawSnow(o){ctx.save();ctx.translate(o.x,o.y);ctx.rotate(o.spin);const r=o.radius;const g=ctx.createRadialGradient(-r*.25,-r*.45,3,0,0,r*1.2);g.addColorStop(0,'#fcffff');g.addColorStop(.55,'#cfdfec');g.addColorStop(1,'#8daac1');ctx.beginPath();for(let i=0;i<12;i++){const a=i*Math.PI/6;const d=r*(.93+Math.sin(i*2.9+o.seed*8)*.09);const x=Math.cos(a)*d,y=Math.sin(a)*d;i?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.closePath();ctx.fillStyle=g;ctx.fill();ctx.strokeStyle='#e7f5ff';ctx.lineWidth=1.5;ctx.stroke();glowCircle(-7,-7,7,'#ffffff64');glowCircle(7,4,3,'#abc1d2');ctx.restore();}
function drawRock(o){ctx.save();ctx.translate(o.x,o.y);ctx.rotate(o.spin);const r=o.radius;ctx.beginPath();for(const [i,f] of [[0,1],[1,.72],[2,1.0],[3,.88],[4,.98],[5,.74]]){const a=i*Math.PI/3;const x=Math.cos(a)*r*f,y=Math.sin(a)*r*f;i?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.closePath();const g=ctx.createLinearGradient(-r,-r,r,r);g.addColorStop(0,'#aebdca');g.addColorStop(.45,'#68798c');g.addColorStop(1,'#354259');ctx.fillStyle=g;ctx.fill();ctx.strokeStyle='#344458';ctx.lineWidth=1.7;ctx.stroke();ctx.beginPath();ctx.moveTo(-r*.9,-r*.2);ctx.lineTo(-r*.35,-r*.85);ctx.lineTo(r*.5,-r*.64);ctx.lineTo(r*.75,-r*.22);ctx.lineTo(r*.22,-r*.25);ctx.lineTo(-r*.18,.03*r);ctx.closePath();ctx.fillStyle='#e6f1f8';ctx.fill();ctx.restore();}
function drawIce(o){ctx.save();ctx.translate(o.x,o.y);ctx.rotate(o.spin*.7);const r=o.radius;ctx.beginPath();ctx.moveTo(0,-r*1.45);ctx.lineTo(r*.93,-r*.2);ctx.lineTo(r*.48,r*.9);ctx.lineTo(-r*.5,r*1.1);ctx.lineTo(-r,-r*.26);ctx.closePath();const g=ctx.createLinearGradient(-r,-r,r,r);g.addColorStop(0,'#f0fbff');g.addColorStop(.5,'#9bd1ed');g.addColorStop(1,'#458cbf');ctx.fillStyle=g;ctx.fill();ctx.strokeStyle='#edfaff';ctx.lineWidth=1.7;ctx.stroke();ctx.beginPath();ctx.moveTo(0,-r*1.45);ctx.lineTo(1,r*.9);ctx.lineTo(r*.93,-r*.2);ctx.strokeStyle='#ffffffa0';ctx.lineWidth=1.6;ctx.stroke();ctx.restore();}
function render(){if(!ctx)return;ctx.clearRect(0,0,W,H);
 // Soft moving snowfall behind the obstacles.
 for(let i=0;i<38;i++){const x=(i*97+Math.sin(i)*22+animationTime*(8+i%5))%W;const y=(i*71+animationTime*(30+i%11))%H;glowCircle(x,y,(i%3===0?2.2:1.2),'#ffffff70');}
 // Horizontal movement lane and amber position marker.
 ctx.fillStyle='#14263748';ctx.fillRect(0,PLAYER_Y-38,W,78);ctx.strokeStyle='#eff7ff70';ctx.lineWidth=1.6;ctx.setLineDash([8,8]);ctx.beginPath();ctx.moveTo(0,PLAYER_Y+34);ctx.lineTo(W,PLAYER_Y+34);ctx.stroke();ctx.setLineDash([]);
 for(const o of objects){if(o.wait>0){ctx.fillStyle='#ec8c8538';ctx.fillRect(o.x-30,0,60,94);ctx.fillStyle='#ffcebe';ctx.font='bold 23px system-ui';ctx.textAlign='center';ctx.fillText('!',o.x,44);continue;}if(o.type==='snow')drawSnow(o);else if(o.type==='rock')drawRock(o);else drawIce(o);}
 // Chemi and her dog. The hitbox is intentionally smaller than the sprite.
 ctx.save();ctx.globalAlpha=shield>0&&Math.floor(shield*10)%2===0?.48:1;ctx.fillStyle='#1d31475c';ctx.beginPath();ctx.ellipse(playerX,PLAYER_Y+32,40,8,0,0,Math.PI*2);ctx.fill();
 if(sprite.complete&&sprite.naturalWidth>0){const maxW=103,maxH=110,scale=Math.min(maxW/sprite.naturalWidth,maxH/sprite.naturalHeight),w=sprite.naturalWidth*scale,h=sprite.naturalHeight*scale;ctx.drawImage(sprite,playerX-w/2,PLAYER_Y+29-h,w,h);}else{glowCircle(playerX,PLAYER_Y,24,'#aecbe2','#ece7d9');ctx.fillStyle='#182b43';ctx.textAlign='center';ctx.font='bold 18px system-ui';ctx.fillText('♡',playerX,PLAYER_Y+7);}
 ctx.restore();
 for(const p of particles){ctx.strokeStyle='rgba(255,181,174,'+Math.max(0,p.t*2)+')';ctx.lineWidth=4;ctx.beginPath();ctx.arc(p.x,p.y,28+(.4-p.t)*70,0,Math.PI*2);ctx.stroke();}
}
sprite.onload=()=>render();

function showReward(){stopRun();s.stage='reward';save();view('reward');route(4);setMode('explore');$('rewardArt').src=asset('victoria');if(location.protocol!=='file:'){try{finish(20);}catch{}}}
$('reset').onclick=()=>{if(!confirm('¿Reiniciar solo el capítulo 11?'))return;stopRun();s=fresh();save();if(location.protocol!=='file:')try{localStorage.setItem('miau-completed-v3',JSON.stringify(completed().filter(n=>n!==20)));}catch{}showRoom();};
if(!available(20)||!GAME.published.includes(20)){$('locked').hidden=false;return;}
$('level').hidden=false;
// Restore only valid stages and do not skip clues or the three mountain checkpoints.
if(s.stage==='reward'&&(s.wave<3||scenes.some((_,i)=>!ready(i)))){s.stage='explore';s.room=0;}
if(s.stage==='game'&&(!ready(0)||!ready(1))){s.stage='explore';s.room=ready(0)?1:0;}
if(s.stage==='explore'&&s.room>=2&&s.wave<3){s.room=1;}
for(let i=0;i<s.room;i++){if(!ready(i)){s.stage='explore';s.room=i;break;}}
if(s.stage==='reward')showReward();else if(s.stage==='game')showChallenge();else showRoom();
})();
