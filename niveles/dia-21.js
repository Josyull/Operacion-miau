// Operación Miau · Capítulo XII. El timing se genera de forma independiente del MP3.
const C12={exploreMusic:'antichemi-exploracion.mp3',battleMusic:'antichemi-combate.mp3',volume:.29,phases:[
 {name:'Primer reflejo',notes:10,required:7,interval:1.28,lead:.93,window:.24,perfect:.105,desc:'Diez sellos. Aprende a tocar cuando el contorno alcance el núcleo dorado.'},
 {name:'Sombras quebradas',notes:12,required:9,interval:1.07,lead:.78,window:.19,perfect:.088,desc:'Doce sellos más rápidos. Los reflejos aparecen en posiciones diferentes.'},
 {name:'El espejo oscuro',notes:14,required:10,interval:.88,lead:.64,window:.155,perfect:.073,desc:'Catorce sellos y un pulso más preciso. ¡Concéntrate, Chemi!'}
]};
(()=>{
'use strict';
const $=id=>document.getElementById(id),KEY=(location.protocol==='file:'?'miau-preview-':'miau-level-')+'21-v1',MARK='miau-chemi-marca-x-v1';
const fresh=()=>({room:0,stage:'explore',seen:[],phase:0,results:[]});
let s=fresh();try{const v=JSON.parse(localStorage.getItem(KEY)||'null');if(v&&Array.isArray(v.seen)&&Array.isArray(v.results)&&['explore','duel','mark','reward'].includes(v.stage)&&Number.isInteger(v.room)&&v.room>=0&&v.room<3&&Number.isInteger(v.phase)&&v.phase>=0&&v.phase<=3)s={...fresh(),...v};}catch{}
function save(){try{localStorage.setItem(KEY,JSON.stringify(s));}catch{}}
const scenes=[
{name:'Una luz en la torre',image:'torre',speaker:'Chemi',text:'«La entrada principal está cerrada… ¡Mira! Hay una luz en esa torre. Parece que alguien nos está pidiendo ayuda».',next:'Acercarse a la torre →',spots:[
['t1','Ventana iluminada',81,15,'Una luz violeta parpadea en lo alto de la torre. Parece que alguien está encerrado allí.'],
['t2','Puerta lateral',78,65,'Una vieja escalera conduce a la torre desde el patio. La puerta lateral está entreabierta.'],
['t3','Compañero fiel',49,63,'El perrito se detiene alerta. No reconoce el olor de quien está en la torre.']]},
{name:'La prisionera de la torre',image:'celda',speaker:'Chemi',text:'«¿Hola? ¿Hay alguien ahí? Tranquila, voy a ayudarte». La figura, acurrucada tras los barrotes, levanta lentamente la cabeza.',next:'Abrir la celda →',spots:[
['c1','Silueta prisionera',82,54,'La prisionera tiene el cabello ondulado y una figura extrañamente familiar.'],
['c2','Cerradura',66,59,'La cerradura está cubierta de una magia oscura. Un símbolo en forma de espejo comienza a brillar.'],
['c3','Escalera de piedra',35,64,'Los escalones conducen a una sala circular. Hay fragmentos de cristal por el suelo.']]},
{name:'Un rostro imposible',image:'reflejo',speaker:'Antichemi',text:'«¡Gracias por abrirme la puerta, querida Chemi! ¿Sorprendida? Yo soy Antichemi. No somos tan diferentes, ¿verdad?»',next:'Enfrentar a Antichemi →',spots:[
['r1','Antichemi',72,43,'Es casi idéntica a Chemi, aunque su cabello es oscuro y sus ojos tienen un brillo extraño. Su sonrisa parece esconder algo.'],
['r2','Espejo quebrado',89,25,'El cristal proyecta destellos que se cierran alrededor de pequeños sellos. Habrá que tocarlos cuando coincidan.'],
['r3','Chemi',38,53,'«¡Tú tienes mi rostro! ¿Dónde están Fresita y Tigre?». Antichemi levanta la mano y conjura su extraño pulso mágico.']]}
];
const missing=i=>scenes[i].spots.filter(x=>!s.seen.includes(x[0])),ready=i=>!missing(i).length;
function asset(key){return (window.C12_IMAGES&&window.C12_IMAGES[key])||'../assets/escenarios/c12-'+key+'.webp';}
function musicAsset(key){return (window.C12_MUSIC&&window.C12_MUSIC[key])||'../assets/musica/'+(key==='battle'?C12.battleMusic:C12.exploreMusic);}
const audio=$('audio');audio.volume=C12.volume;
let mode='explore',musicOn=false,audioVersion=0,ctx;
function playMusic(){const v=++audioVersion;audio.play().then(()=>{if(v===audioVersion)$('musicStatus').textContent='';}).catch(()=>{if(v===audioVersion&&musicOn)$('musicStatus').textContent='Música no disponible. Puedes seguir jugando; revisa los dos MP3.';});}
function setMode(next){if(mode===next&&audio.getAttribute('src'))return;mode=next;audioVersion++;audio.pause();audio.src=musicAsset(mode);if(musicOn)playMusic();}
function unlockAudio(){try{ctx=ctx||new(window.AudioContext||window.webkitAudioContext)();if(ctx.state==='suspended')ctx.resume().catch(()=>{});}catch{}}
function beep(kind){if(!musicOn)return;unlockAudio();if(!ctx)return;try{const o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime;o.type='sine';o.frequency.value=kind==='cue'?620:kind==='perfect'?880:kind==='hit'?740:170;g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(.09,t+.015);g.gain.exponentialRampToValueAtTime(.001,t+.12);o.connect(g);g.connect(ctx.destination);o.start(t);o.stop(t+.13);}catch{}}
$('music').onclick=()=>{musicOn=!musicOn;unlockAudio();$('music').textContent=musicOn?'♫ Silenciar música':'♫ Activar música';$('music').setAttribute('aria-pressed',musicOn);if(musicOn){if(!audio.getAttribute('src'))audio.src=musicAsset(mode);playMusic();}else{audioVersion++;audio.pause();$('musicStatus').textContent='';}};

function view(id){for(const k of ['explore','challenge','mark','reward'])$(k).hidden=k!==id;$('journal').hidden=true;}
function route(n){const host=$('route');host.replaceChildren();['Torre','Celda','Reflejo','Duelo','Marca','Misterio'].forEach((v,i)=>{const t=document.createElement('span');t.textContent=v;t.className=i===n?'active':'';host.append(t);});}
function addSeen(spot){if(!s.seen.includes(spot[0])){s.seen.push(spot[0]);save();}}
function buildSpots(id,spots,cb){const host=$(id);host.replaceChildren();for(const spot of spots){const [key,name,x,y]=spot,b=document.createElement('button'),icon=document.createElement('span');b.className='hot'+(s.seen.includes(key)?' seen':'');b.style.left=x+'%';b.style.top=y+'%';b.title=name;b.setAttribute('aria-label',name);icon.textContent=s.seen.includes(key)?'✓':'✧';b.append(icon);b.onclick=()=>{addSeen(spot);b.classList.add('seen');icon.textContent='✓';cb(spot);};host.append(b);}}
function exploreGate(){const left=missing(s.room).length;$('clueCount').textContent='Pistas: '+(scenes[s.room].spots.length-left)+'/'+scenes[s.room].spots.length+' · '+(left?'Faltan '+left:'¡Todas descubiertas!');$('clueCount').classList.toggle('complete',!left);$('next').disabled=!!left;}
function showRoom(){stop();s.stage='explore';save();const r=scenes[s.room];view('explore');route(s.room);setMode('explore');$('sceneNum').textContent='ESCENARIO '+(s.room+1)+' DE 3';$('sceneName').textContent=r.name;$('sceneImage').src=asset(r.image);$('sceneImage').alt=r.name;$('speaker').textContent=r.speaker;$('dialogue').textContent=r.text;$('next').textContent=r.next;$('back').disabled=s.room===0;buildSpots('hotspots',r.spots,spot=>{$('speaker').textContent=spot[1];$('dialogue').textContent=spot[4];exploreGate();});exploreGate();}
$('next').onclick=()=>{if(!ready(s.room))return;if(s.room===2){showDuel();return;}s.room++;showRoom();};
$('back').onclick=()=>{s.room=Math.max(0,s.room-1);showRoom();};
$('retreat').onclick=()=>{if(running)return;s.room=2;showRoom();};
function renderJournal(){const host=$('entries');host.replaceChildren();let found=0;for(const r of scenes)for(const spot of r.spots)if(s.seen.includes(spot[0])){found++;const entry=document.createElement('div'),h=document.createElement('strong'),p=document.createElement('p');entry.className='entry';h.textContent=spot[1];p.textContent=spot[4];entry.append(h,p);host.append(entry);}if(s.phase===3){const p=document.createElement('p');p.textContent='Antichemi: las tres fases superadas. Una X mágica permanece en la mano de Chemi.';host.append(p);found++;}if(!found)host.textContent='Todavía no hay descubrimientos.';}
$('journalBtn').onclick=()=>{if($('journal').hidden){if(running)pause();renderJournal();$('journal').hidden=false;$('journal').scrollIntoView({behavior:'smooth',block:'nearest'});}else $('journal').hidden=true;};$('closeJournal').onclick=()=>{$('journal').hidden=true;};
$('hint').onclick=()=>{if(s.stage==='explore'){$('speaker').textContent='Pista';$('dialogue').textContent=ready(s.room)?'Ya puedes continuar.':'Aún falta: '+missing(s.room).map(p=>p[1]).join(', ')+'.';}else if(s.stage==='duel'){$('status').textContent='Mira el contorno del sello y la barra: cuando entre en la franja dorada, toca el centro. No necesitas seguir la canción.';}else{renderJournal();$('journal').hidden=false;}};

// Original rhythm challenge: glowing diamond-shaped seals at changing coordinates.
// A deterministic hit window around each timed beat, independent of the song file.
let running=false,paused=false,frame=0,last=0,elapsed=0,schedule=[],index=0,hits=0,perfect=0,lives=5,combo=0,bestCombo=0,active=false,cue=false,action='start',feedbackUntil=0;
const target=$('target'),positions=[[22,29],[50,24],[78,29],[27,65],[51,70],[74,65],[36,44],[65,46]];
function cfg(){return C12.phases[Math.min(s.phase,2)];}
function status(text){$('status').textContent=text;}
function feedback(text,kind=''){const el=$('feedback');el.textContent=text;el.className='feedback '+kind;feedbackUntil=elapsed+.55;}
function overlay(k,t,d,label,a){$('overlay').hidden=false;$('overlayKicker').textContent=k;$('overlayTitle').textContent=t;$('overlayText').textContent=d;$('start').textContent=label;action=a;$('pause').hidden=true;$('retreat').disabled=false;}
function hideOverlay(){$('overlay').hidden=true;$('pause').hidden=false;$('retreat').disabled=true;}
function hideTarget(){active=false;cue=false;target.hidden=true;target.classList.remove('lucky');}
function stop(){cancelAnimationFrame(frame);frame=0;running=false;paused=false;last=0;hideTarget();}
function hud(){const c=cfg();$('lives').textContent='♥'.repeat(Math.max(0,lives))+'♡'.repeat(Math.max(0,5-lives));$('lives').setAttribute('aria-label',lives+' de 5 vidas');$('phase').textContent=(Math.min(s.phase+1,3))+' / 3';$('hits').textContent=hits+' / '+c.notes;$('combo').textContent=combo;$('goal').textContent='Necesitas '+c.required+' aciertos';$('enemyProgress').style.width=Math.max(0,100*(1-hits/c.required))+'%';const half=c.window/c.lead*50;$('timingZone').style.left=(50-half)+'%';$('timingZone').style.width=(2*half)+'%';}
function showDuel(){stop();if(s.phase>=3){showMark();return;}s.stage='duel';s.room=2;save();view('challenge');route(3);setMode('battle');$('arena').style.backgroundImage='url("'+asset('duelo')+'")';hits=perfect=combo=bestCombo=0;lives=5;index=0;elapsed=0;hud();$('timingMarker').style.left='0%';feedback('');overlay('FASE '+(s.phase+1)+' DE 3',cfg().name,cfg().desc,'Comenzar →','start');status('Toca el sello cuando se ilumine en dorado.');}
function newSchedule(){const c=cfg(),out=[];let prev=-1;for(let i=0;i<c.notes;i++){let p=Math.floor(Math.random()*positions.length);if(p===prev)p=(p+1+Math.floor(Math.random()*(positions.length-1)))%positions.length;prev=p;out.push({at:1.30+i*c.interval,x:positions[p][0],y:positions[p][1]});}return out;}
function begin(){stop();if(s.phase>=3){showMark();return;}running=true;paused=false;elapsed=0;last=0;index=0;hits=perfect=combo=bestCombo=0;lives=5;schedule=newSchedule();hideOverlay();feedback('');$('timingMarker').style.left='0%';status('Observa el primer sello…');hud();unlockAudio();frame=requestAnimationFrame(tick);}
function pause(){if(!running)return;running=false;paused=true;cancelAnimationFrame(frame);frame=0;last=0;target.hidden=true;overlay('DUELO PAUSADO','El reflejo espera','La secuencia está detenida. Continúa cuando estés lista.','Continuar →','resume');status('Pausa');}
function resume(){if(!paused)return;paused=false;running=true;last=0;hideOverlay();if(active)target.hidden=false;status('¡Sigue el pulso!');frame=requestAnimationFrame(tick);}
$('pause').onclick=pause;
$('start').onclick=()=>{if(action==='resume')resume();else if(action==='mark')showMark();else begin();};
window.addEventListener('blur',()=>{if(running)pause();});document.addEventListener('visibilitychange',()=>{if(document.hidden&&running)pause();});
function showNote(n){active=true;cue=false;target.hidden=false;target.style.left=n.x+'%';target.style.top=n.y+'%';}
function finishPhase(){const c=cfg(),old=s.phase,passed=hits>=c.required&&lives>0;stop();target.hidden=true;if(!passed){overlay('FASE '+(old+1)+' DE 3','El espejo resiste','Conseguiste '+hits+' de '+c.notes+' sellos. Necesitas '+c.required+' y al menos un corazón. Repite esta fase con cinco vidas.','Reintentar fase →','start');status('Puedes intentarlo otra vez.');return;}
s.results[old]={hits,perfect,total:c.notes,bestCombo};s.phase++;save();$('enemyProgress').style.width='0%';$('goal').textContent='¡Magia quebrada!';const result=hits+'/'+c.notes+' aciertos · '+perfect+' perfectos · combo máximo '+bestCombo;
if(s.phase===3){overlay('¡ANTICHEMI DERROTADA!','El reflejo se apaga',result+'. Antichemi detiene el duelo y se acerca a Chemi.','Continuar la historia →','mark');status('¡Las tres fases superadas!');}else{overlay('FASE '+(old+1)+' SUPERADA','¡Bien hecho, Chemi!',result+'. El siguiente pulso será más rápido.','Siguiente fase →','start');status('Has quebrado parte de la magia.');}}
function consume(hit,delta){if(!running||!active)return;const c=cfg();hideTarget();index++;if(hit){hits++;combo++;bestCombo=Math.max(bestCombo,combo);if(Math.abs(delta)<=c.perfect){perfect++;feedback('¡Perfecto! ✦','good');beep('perfect');}else{feedback('¡A tiempo!','good');beep('hit');}status('Sigue el siguiente destello.');}else{lives--;combo=0;feedback(delta<0?'Demasiado pronto':delta>0?'Demasiado tarde':'Sello perdido','bad');beep('miss');status('Perdiste un corazón. Espera la luz dorada.');}hud();if(lives<=0||index>=schedule.length)finishPhase();}
function tap(){if(!running||!active)return;const n=schedule[index];if(!n)return;const t=elapsed+(last?Math.max(0,Math.min(.085,(performance.now()-last)/1000)):0);const delta=t-n.at;consume(Math.abs(delta)<=cfg().window,delta);}
target.addEventListener('pointerdown',e=>{if(e.isPrimary===false)return;e.preventDefault();tap();});
target.addEventListener('click',e=>{if(e.detail===0)tap();});
document.addEventListener('keydown',e=>{if(running&&(e.code==='Space'||e.key===' ')&&!e.repeat&&!['INPUT','TEXTAREA'].includes(e.target.tagName)){e.preventDefault();tap();}});
function update(d){if(!running)return;elapsed+=d;const n=schedule[index];if(!n)return;const c=cfg(),delta=elapsed-n.at;
 if(feedbackUntil>0&&elapsed>feedbackUntil){$('feedback').textContent='';feedbackUntil=0;}
 if(delta>c.window){if(!active)showNote(n);consume(false,delta);return;}
 if(delta>=-c.lead){if(!active)showNote(n);const pulse=Math.max(.5,.78-1.45*delta/c.lead);target.style.setProperty('--pulse',String(pulse));target.classList.toggle('lucky',Math.abs(delta)<=c.window);$('timingMarker').style.left=Math.max(0,Math.min(100,50+50*delta/c.lead))+'%';if(!cue&&delta>=0){cue=true;beep('cue');}if(Math.abs(delta)<=c.window)status('¡Ahora! Toca el sello dorado.');}
 else{$('timingMarker').style.left='0%';}
}
function tick(t){if(!running)return;const d=last?Math.max(0,Math.min(.15,(t-last)/1000)):0;last=t;if(d)update(d);if(running)frame=requestAnimationFrame(tick);}

function setMark(on){if(location.protocol==='file:')return;try{if(on)localStorage.setItem(MARK,'true');else localStorage.removeItem(MARK);}catch{}}
function showMark(){stop();s.stage='mark';s.phase=3;save();setMark(true);view('mark');route(4);setMode('explore');$('markArt').src=asset('marca');}
$('markNext').onclick=()=>showReward();
function showReward(){stop();s.stage='reward';save();setMark(true);view('reward');route(5);setMode('explore');$('rewardArt').src=asset('victoria');if(location.protocol!=='file:'){try{finish(21);}catch{}}}
$('reset').onclick=()=>{if(!confirm('¿Reiniciar solo el capítulo 12?'))return;stop();s=fresh();save();setMark(false);if(location.protocol!=='file:')try{localStorage.setItem('miau-completed-v3',JSON.stringify(completed().filter(n=>n!==21)));}catch{}showRoom();};

if(!available(21)||!GAME.published.includes(21)){$('locked').hidden=false;return;}
$('level').hidden=false;
// Validate saved stage: clues and phases cannot be bypassed after a reload.
for(let i=0;i<3;i++){if((s.stage!=='explore'||i<s.room)&&!ready(i)){s.stage='explore';s.room=i;break;}}
if((s.stage==='mark'||s.stage==='reward')&&s.phase<3)s.stage='duel';
if(s.stage==='reward')showReward();else if(s.stage==='mark')showMark();else if(s.stage==='duel')showDuel();else showRoom();
})();
