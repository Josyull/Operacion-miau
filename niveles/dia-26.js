// Cap. XVII · archivos MP3 opcionales, cámbialos en assets/musica/
const C17={explore:'laberinto-exploracion.mp3',battle:'laberinto-combate.mp3',volume:.32};
(()=>{
'use strict';
const $=id=>document.getElementById(id),DEMO=window.__MIAU_DEMO__===true||location.protocol==='file:',KEY=(DEMO?'miau-preview-':'miau-level-')+'26-rpg-v1',W=700,H=480;
const scenes=[
{name:'El espejo abandonado',short:'Espejo',img:'espejo',speaker:'Narrador',intro:'Chemi cruza el espejo que la había llevado a aquella Navidad. La cálida luz se apaga a su espalda y un laberinto de piedra la recibe. Una X violeta brilla en su mano. El collar de hielo responde con un tenue resplandor azul.',spots:[
['a1','El espejo',21,43,'El espejo se ha oscurecido. Chemi no puede regresar por donde vino.'],
['a2','La marca',53,45,'La X de Antichemi vuelve a brillar. Parece atraer las sombras del laberinto.'],
['a3','El arco',77,40,'Una corriente de aire procede del arco. Chemi decide adentrarse en el castillo.']]},
{name:'El pasillo de las sombras',short:'Pasillo',img:'pasillo',speaker:'Chemi',intro:'«¿Rocket? ¿Estás por aquí?» Las paredes parecen moverse cuando Chemi deja de mirarlas. Entonces descubre unas huellas conocidas.',spots:[
['b1','Las huellas de Rocket',67,81,'¡Son las huellas de Rocket! Hay marcas recientes. Chemi no está tan lejos de él.'],
['b2','Sombras vivas',91,39,'Las sombras se apartan un instante cuando el collar brilla. El hielo puede detener su movimiento.'],
['b3','La señal',19,28,'Un relieve de un perro custodia la pared. Bajo la escultura, Chemi descubre tres runas que indican un camino de hielo. El collar puede crear caminos donde no los hay.']]},
{name:'El abismo congelado',short:'Abismo',img:'abismo',speaker:'Narrador',intro:'El pasillo acaba en un precipicio. Al otro lado, una puerta conduce a una sala del castillo. Chemi recuerda el regalo que recibió en Navidad.',spots:[
['c1','El collar de hielo',28,43,'El cristal está más frío que antes. Chemi siente su magia reuniéndose en la palma.'],
['c2','El vacío',57,87,'La distancia es demasiado grande para saltar, pero los cristales podrían sostenerla.'],
['c3','La puerta',88,24,'La puerta está abierta. Si Chemi crea un camino de hielo, podrá cruzar.']]},
 {name:'El reencuentro',short:'Reencuentro',img:'reencuentro',speaker:'Narrador',intro:'Al cruzar el abismo, Chemi escucha un ladrido y un maullido. ¡Rocket está aquí! La magia del collar debilitó la cerradura de la jaula y él logró abrirla. Fresita corre hacia Chemi.',spots:[
 ['r1','Rocket',23,29,'Rocket mueve la cola. Chemi abraza a su compañero: ya no está sola.'],
 ['r2','Fresita',63,61,'¡Fresita está libre! Chemi la abraza emocionada. Las dos podrán cuidar la una de la otra.'],
 ['r3','La jaula abierta',85,42,'El sello de sombras se rompió. Tigre todavía está en algún lugar del castillo. Los tres seguirán juntos.']]},
 {name:'El guardián del laberinto',short:'Guardián',img:'equipo',speaker:'Guardián de las sombras',intro:'«Quienes desafían la sombra no saldrán de este lugar». El guardián aparece y bloquea el paso. Rocket protege a las dos, Fresita se prepara para luchar y Chemi levanta su collar. Esta vez combatirán como equipo.',spots:[
 ['d1','Chemi y el collar',35,60,'Chemi puede atacar con cristales, proteger al equipo con un escudo o congelar al enemigo.'],
 ['d2','Rocket y Fresita',49,76,'Rocket tiene mucha fuerza y puede cubrir a sus compañeras. Fresita puede atacar, distraer al enemigo o curar al grupo.'],
 ['d3','El guardián',76,26,'El guardián anuncia el próximo ataque. Chemi, Fresita y Rocket actúan primero, después él responde.']] }
];
const fresh=()=>({room:0,stage:'explore',seen:[],bridge:0,battle:null,finished:false});
let s=fresh(),armed=false;
const allKeys=new Set(scenes.flatMap(sc=>sc.spots.map(p=>p[0])));
try{const v=JSON.parse(localStorage.getItem(KEY)||'null');if(v&&Number.isInteger(v.room)&&v.room>=0&&v.room<5&&['explore','bridge','battle','end'].includes(v.stage)){s={...fresh(),...v,seen:Array.isArray(v.seen)?[...new Set(v.seen.filter(x=>allKeys.has(x)))]:[],bridge:Number.isInteger(v.bridge)?Math.min(3,Math.max(0,v.bridge)):0,finished:v.finished===true};}}catch{}
function save(){try{localStorage.setItem(KEY,JSON.stringify(s));}catch{}}
const asset=n=>window.C17_ASSETS?.[n]||'../assets/escenarios/c17-'+n+'.webp';
function setImage(id,n,alt){const e=$(id);e.src=asset(n);e.alt=alt;const box=e.closest('.scene');if(box){const update=()=>{if(e.naturalWidth&&e.naturalHeight)box.style.aspectRatio=e.naturalWidth+'/'+e.naturalHeight;};e.onload=update;if(e.complete)update();}}
const audio=$('audio');audio.volume=C17.volume;let musicOn=false,track='explore',local={explore:null,battle:null},audioVersion=0;
function musicUrl(){return local[track]||'../assets/musica/'+C17[track];}
function playMusic(){const v=++audioVersion;audio.play().then(()=>{if(v===audioVersion)$('musicStatus').textContent='';}).catch(()=>{if(v===audioVersion&&musicOn)$('musicStatus').textContent=DEMO?'Elige la canción correspondiente en el control de prueba.':'Archivo de música no disponible. Puedes seguir jugando.';});}
function setTrack(next){if(track===next)return;track=next;audioVersion++;audio.pause();audio.src=musicUrl();if(musicOn)playMusic();}
$('music').onclick=()=>{musicOn=!musicOn;$('music').textContent=musicOn?'♫ Silenciar música':'♫ Activar música';$('music').setAttribute('aria-pressed',String(musicOn));if(musicOn){if(!audio.getAttribute('src'))audio.src=musicUrl();playMusic();}else{audioVersion++;audio.pause();$('musicStatus').textContent='';}};
for(const [id,k] of [['localExplore','explore'],['localBattle','battle']])$(id).onchange=e=>{const f=e.target.files[0];if(!f)return;if(local[k])URL.revokeObjectURL(local[k]);local[k]=URL.createObjectURL(f);if(track===k){audioVersion++;audio.pause();audio.src=musicUrl();if(musicOn)playMusic();}};
const missing=i=>scenes[i].spots.filter(p=>!s.seen.includes(p[0])),ready=i=>!missing(i).length,allReady=()=>scenes.every((_,i)=>ready(i))&&s.bridge===3;
function view(id){for(const k of ['explore','bridge','battle','end'])$(k).hidden=k!==id;$('journal').hidden=true;$('journalBtn').setAttribute('aria-expanded','false');setTrack(id==='battle'?'battle':'explore');}
function route(part){const host=$('route');host.replaceChildren();[...scenes.map(sc=>sc.short),'Victoria'].forEach((name,i)=>{const t=document.createElement('span');t.textContent=name;t.className=i===part?'active':i<part?'done':'';host.append(t);});}
function buildSpots(sc){const host=$('hotspots');host.replaceChildren();for(const [key,name,x,y,line] of sc.spots){const b=document.createElement('button'),ic=document.createElement('span');b.className='hot'+(s.seen.includes(key)?' seen':'');b.style.left=x+'%';b.style.top=y+'%';b.title=name;b.setAttribute('aria-label',name);b.setAttribute('aria-pressed',String(s.seen.includes(key)));ic.textContent=s.seen.includes(key)?'✓':'✧';b.append(ic);b.onclick=()=>{if(!s.seen.includes(key)){s.seen.push(key);save();}b.classList.add('seen');b.setAttribute('aria-pressed','true');ic.textContent='✓';$('speaker').textContent=name;$('dialogue').textContent=line;gate();};host.append(b);}}
function gate(){const n=missing(s.room).length;$('clueCount').textContent='Pistas: '+(3-n)+'/3 · '+(n?'Faltan '+n:'¡Todas descubiertas!');$('clueCount').classList.toggle('complete',!n);$('next').disabled=!!n;}
function showRoom(){stopEnemy();s.stage='explore';save();view('explore');route(s.room);const sc=scenes[s.room];$('sceneNum').textContent='ESCENA '+(s.room+1)+' DE 5';$('sceneName').textContent=sc.name;setImage('sceneImage',sc.img,sc.name);$('speaker').textContent=sc.speaker;$('dialogue').textContent=sc.intro;$('back').disabled=s.room===0;$('next').textContent=s.room===2?'Crear un camino de hielo →':s.room===4?'Enfrentar al guardián →':'Continuar →';buildSpots(sc);gate();}
$('back').onclick=()=>{if(s.room>0){s.room--;showRoom();}};
$('next').onclick=()=>{if(!ready(s.room))return;if(s.room===2){showBridge();return;}if(s.room===4){if(allReady())showBattle();return;}s.room++;showRoom();};
const bridgePoints=[[45,63],[62,53],[74,45]];
function showBridge(){if(!ready(2))return;s.stage='bridge';armed=false;save();view('bridge');route(2);setImage('bridgeArt','abismo','Chemi crea un puente de cristales de hielo');$('bridgeText').textContent=s.bridge===3?'«¡El camino está completo!»':'«El collar puede construir un puente. Invocaré los cristales uno por uno, desde esta orilla hasta la otra». ';renderBridge();}
function renderBridge(){const host=$('bridgeSpots');host.replaceChildren();for(let i=0;i<3;i++){const b=document.createElement('button'),sp=document.createElement('span');b.className='rune'+(i<s.bridge?' placed':armed&&i===s.bridge?' available':'');b.style.left=bridgePoints[i][0]+'%';b.style.top=bridgePoints[i][1]+'%';sp.textContent=i<s.bridge?'❄':String(i+1);b.append(sp);b.disabled=i<s.bridge;b.setAttribute('aria-label','Cristal '+(i+1));b.onclick=()=>{if(!armed){$('bridgeText').textContent='Pulsa Invocar cristal primero.';return;}if(i!==s.bridge){$('bridgeText').textContent='Coloca los cristales en orden, empezando por el más cercano.';return;}s.bridge++;armed=false;save();$('bridgeText').textContent=s.bridge===3?'«¡Lo logré! Ya puedo cruzar el abismo».':'Un cristal de hielo se solidifica. Invoca el siguiente.';renderBridge();};host.append(b);}$('bridgeCount').textContent='Camino: '+s.bridge+'/3 cristales';$('bridgeCount').classList.toggle('complete',s.bridge===3);$('bridgeCast').disabled=armed||s.bridge===3;$('bridgeNext').disabled=s.bridge!==3;}
$('bridgeCast').onclick=()=>{if(s.bridge===3)return;armed=true;$('bridgeText').textContent='El collar está cargado. Toca el punto '+(s.bridge+1)+' para colocar el cristal.';renderBridge();};$('bridgeBack').onclick=showRoom;$('bridgeNext').onclick=()=>{if(s.bridge!==3)return;s.room=3;showRoom();};
// RPG por turnos: cada aliado actúa una vez, luego responde el guardián.
const TEAM=[
 {id:'chemi',name:'Chemi',symbol:'❄',maxHP:85,maxEN:5,moves:[
 {id:'ice',name:'Cristal de hielo',desc:'20 de daño al guardián.',cost:1},
 {id:'shield',name:'Escudo glacial',desc:'Reduce 55% del daño al equipo esta ronda.',cost:2},
 {id:'freeze',name:'Congelar',desc:'9 de daño; reduce 45% el siguiente ataque.',cost:2},
 {id:'strike',name:'Golpe de báculo',desc:'13 de daño y recupera 1 energía.',gain:1},
 {id:'guard',name:'Defender',desc:'Mitad de daño recibido y +1 energía.',gain:1}]},
 {id:'fresita',name:'Fresita',symbol:'🐾',maxHP:62,maxEN:4,moves:[
 {id:'scratch',name:'Zarpazo rápido',desc:'11 de daño y recupera 1 energía.',gain:1},
 {id:'purr',name:'Ronroneo sanador',desc:'Recupera 14 PV a todos; despierta agotados.',cost:2},
 {id:'distract',name:'Distracción',desc:'8 de daño; reduce 30% el ataque rival.',cost:1},
 {id:'guard',name:'Defender',desc:'Mitad de daño recibido y +1 energía.',gain:1}]},
 {id:'rocket',name:'Rocket',symbol:'🐕',maxHP:110,maxEN:4,moves:[
 {id:'charge',name:'Embestida',desc:'21 de daño y recupera 1 energía.',gain:1},
 {id:'protect',name:'Proteger',desc:'Intercepta ataque individual con 45% menos daño; ante un área, reduce 25% al equipo.',cost:1},
 {id:'encourage',name:'Ladrido de ánimo',desc:'15 de daño y cura 18 PV al aliado con menor proporción de vida.',cost:2},
 {id:'guard',name:'Defender',desc:'Mitad de daño recibido y +1 energía.',gain:1}]}
];
const MAX_BOSS=310, cl=(x,a,b)=>Math.max(a,Math.min(b,x)),live=g=>g.party.some(p=>p.hp>0);
let g=null,enemyTimer=null;
const phaseOf=hp=>hp>207?1:hp>103?2:3;
function intentFor(b){const phase=phaseOf(b.boss),round=b.round,alive=b.party.map((p,i)=>p.hp>0?i:-1).filter(i=>i>=0);if(round%3===2)return {name:'Oleada oscura',target:-1,power:[0,15,20,24][phase],phase};let target=round%3===1?((round-1)/3|0)%3:alive.reduce((a,i)=>b.party[i].hp/TEAM[i].maxHP<b.party[a].hp/TEAM[a].maxHP?i:a,alive[0]);if(!alive.includes(target))target=alive[0];return{name:round%3===1?'Garra de sombra':'Aguja del vacío',target,power:[0,25,32,39][phase],phase};}
function newBattle(){const b={boss:MAX_BOSS,round:1,turn:0,party:TEAM.map(t=>({hp:t.maxHP,en:t.maxEN,guard:false})),state:'party',shield:false,freeze:false,distract:false,protect:false,log:[],message:'Chemi: «¡Juntos podremos lograrlo!»',intent:null};b.intent=intentFor(b);return b;}
function restoredBattle(v){if(!v||!Array.isArray(v.party)||v.party.length!==3||!Number.isInteger(v.round)||v.round<1||v.round>999||!Number.isFinite(v.boss)||!['party','enemy','win','lose'].includes(v.state))return newBattle();const b={...newBattle(),...v,boss:cl(Math.round(v.boss),0,MAX_BOSS),party:TEAM.map((t,i)=>({hp:cl(Math.round(Number(v.party[i]?.hp)||0),0,t.maxHP),en:cl(Math.round(Number(v.party[i]?.en)||0),0,t.maxEN),guard:v.party[i]?.guard===true})),log:Array.isArray(v.log)?v.log.filter(x=>typeof x==='string').slice(-16):[],message:typeof v.message==='string'?v.message:'Continúa la batalla.',shield:!!v.shield,freeze:!!v.freeze,distract:!!v.distract,protect:!!v.protect};b.turn=Number.isInteger(v.turn)?cl(v.turn,0,3):0;if(b.boss<=0){b.state='win';return b;}if(!live(b)){b.state='lose';return b;}if(b.state==='win'||b.state==='lose')return newBattle();if(!b.intent||!Number.isInteger(b.intent.target)||b.intent.target< -1||b.intent.target>2||!Number.isFinite(b.intent.power)||b.intent.power<1||b.intent.power>40)b.intent=intentFor(b);if(b.state==='party'){while(b.turn<3&&b.party[b.turn].hp<=0)b.turn++;if(b.turn>=3)b.state='enemy';}return b;}
function stopEnemy(){if(enemyTimer!==null){clearTimeout(enemyTimer);enemyTimer=null;}}
function saveBattle(){s.battle=g;save();}
function log(line){g.message=line;g.log.push(line);g.log=g.log.slice(-16);}
function showBattle(){if(!allReady())return;stopEnemy();s.stage='battle';g=restoredBattle(s.battle);saveBattle();view('battle');route(4);setImage('bossArt','campo','Chemi, Fresita y Rocket enfrentan al guardián');$('enemyPortrait').src=asset('perfil-guardian');$('stageFx').replaceChildren();renderBattle();$('battle').scrollIntoView({block:'start',behavior:'smooth'});if(g.state==='enemy')scheduleEnemy();}
function renderBattle(){if(!g)return;const phase=phaseOf(g.boss);$('phaseLabel').textContent='COMBATE POR TURNOS · FASE '+phase+' / 3';$('bossHP').textContent=g.boss+' / '+MAX_BOSS+' PV';$('bossBar').style.width=(100*g.boss/MAX_BOSS)+'%';
const attack=g.intent,target=attack.target<0?'todo el equipo':TEAM[attack.target].name;
$('enemyIntent').textContent=g.state==='win'?'El guardián ha sido derrotado.':g.state==='lose'?'El equipo necesita descansar.':'Próximo ataque: '+attack.name+' · '+target+' · '+attack.power+' de daño base';
const party=$('party');party.replaceChildren();
TEAM.forEach((t,i)=>{const p=g.party[i],div=document.createElement('article'),data=document.createElement('div'),name=document.createElement('strong'),portrait=document.createElement('img'),state=document.createElement('small');
div.className='party-card'+(g.state==='party'&&g.turn===i?' active':'')+(p.hp<=0?' exhausted':'');data.className='party-data';name.className='party-name';name.textContent=t.name;portrait.className='party-portrait';portrait.src=asset('perfil-'+t.id);portrait.alt='Rostro de '+t.name;div.append(portrait,data);data.append(name);
for(const [label,n,max,energy] of [['PV',p.hp,t.maxHP,false],['EN',p.en,t.maxEN,true]]){const stat=document.createElement('div'),txt=document.createElement('span'),val=document.createElement('strong'),meter=document.createElement('div'),bar=document.createElement('div');stat.className='party-stat';txt.textContent=label;val.textContent=n+'/'+max;stat.append(txt,val);meter.className='party-meter'+(energy?' energy':'');bar.style.width=(100*n/max)+'%';if(!energy&&n<=max*.25)bar.className='low';meter.append(bar);data.append(stat,meter);}
state.className='party-state';state.textContent=p.hp<=0?(i===2?'Agotado':'Agotada'):p.guard?'Defendiendo':i===2&&g.protect?'Protegiendo':g.state==='party'&&g.turn===i?'Tu turno':'Listo';data.append(state);party.append(div);});
$('stageTurn').textContent=g.state==='party'?'Turno de '+TEAM[g.turn].name:g.state==='enemy'?'Turno del guardián':g.state==='win'?'¡Victoria!':'El equipo descansa';

$('roundLabel').textContent='RONDA '+g.round;const ord=$('turnOrder');ord.replaceChildren();[...TEAM.map(t=>t.name),'Guardián'].forEach((n,i)=>{const a=document.createElement('span');a.textContent=n;a.className=(g.state==='party'&&i===g.turn)||(g.state==='enemy'&&i===3)?'now':g.state==='party'&&i<g.turn||g.state==='enemy'&&i<3?'done':'';ord.append(a);});
const act=$('actions');act.replaceChildren();$('enemyContinue').hidden=g.state!=='enemy';$('retryFight').hidden=g.state!=='lose';$('victoryNext').hidden=g.state!=='win';
if(g.state==='party'){const t=TEAM[g.turn],p=g.party[g.turn];$('turnName').textContent='Turno de '+t.name;$('turnHint').textContent='Elige una acción. Energía disponible: '+p.en+'/'+t.maxEN+'.';for(const m of t.moves){const b=document.createElement('button'),title=document.createElement('strong'),desc=document.createElement('span'),cost=document.createElement('small');b.className='move';title.textContent=m.name;desc.textContent=m.desc;cost.textContent=m.cost?'⚡ '+m.cost+' energía':'+1 energía';b.append(title,desc,cost);b.disabled=p.en<(m.cost||0);b.setAttribute('aria-label',m.name+' · '+m.desc);b.onclick=()=>action(m.id);act.append(b);}}
else{$('turnName').textContent=g.state==='enemy'?'Turno del guardián':g.state==='win'?'¡Victoria del equipo!':'¡Aún podemos lograrlo!';$('turnHint').textContent=g.state==='enemy'?'Las acciones de protección se aplican al ataque anunciado.':g.state==='win'?'El camino está libre.':'Chemi, Fresita y Rocket necesitan recuperarse. Puedes repetir el combate.';}
$('battleStatus').textContent=g.message;const logs=$('logs');logs.replaceChildren();for(const line of [...g.log].reverse()){const p=document.createElement('p');p.textContent=line;logs.append(p);}}
function heal(i,amount){const p=g.party[i];const prev=p.hp;p.hp=Math.min(TEAM[i].maxHP,p.hp+amount);return p.hp-prev;}
function damageBoss(n){const before=g.boss;g.boss=Math.max(0,g.boss-n);return before-g.boss;}
function action(id){if(s.stage!=='battle'||!g||g.state!=='party')return;const i=g.turn,t=TEAM[i],p=g.party[i],m=t.moves.find(a=>a.id===id);if(!m||p.hp<=0||p.en<(m.cost||0))return;const previousBoss=g.boss,previousHP=g.party.map(p=>p.hp);p.en=cl(p.en-(m.cost||0)+(m.gain||0),0,t.maxEN);let line=t.name+' usa '+m.name+'.';
switch(id){
case 'ice':line+=' −'+damageBoss(20)+' PV del guardián.';break;
case 'strike':line+=' −'+damageBoss(13)+' PV del guardián.';break;
case 'shield':g.shield=true;line+=' Escudo para el equipo.';break;
case 'freeze':g.freeze=true;line+=' −'+damageBoss(9)+' PV y debilita el ataque.';break;
case 'scratch':line+=' −'+damageBoss(11)+' PV del guardián.';break;
case 'purr':{let gained=g.party.reduce((sum,_,j)=>sum+heal(j,14),0);line+=' El equipo recupera '+gained+' PV en total.';break;}
case 'distract':g.distract=true;line+=' −'+damageBoss(8)+' PV y distrae al guardián.';break;
case 'charge':line+=' −'+damageBoss(21)+' PV del guardián.';break;
case 'protect':g.protect=true;line+=' Rocket cubre al equipo.';break;
case 'encourage':{const j=g.party.reduce((a,b,k)=>b.hp/TEAM[k].maxHP<g.party[a].hp/TEAM[a].maxHP?k:a,0);line+=' −'+damageBoss(15)+' PV del guardián; '+TEAM[j].name+' recupera '+heal(j,18)+' PV.';break;}
case 'guard':p.guard=true;line+=' Se prepara para recibir el ataque.';break;
}
log(line);if(g.boss<=0){g.state='win';log('¡Chemi, Fresita y Rocket han derrotado al guardián!');saveBattle();renderBattle();showActionFx(i,id,previousBoss-g.boss,previousHP);flashBoss();return;}let next=i+1;while(next<3&&g.party[next].hp<=0)next++;g.turn=next;if(next>=3)g.state='enemy';saveBattle();renderBattle();showActionFx(i,id,previousBoss-g.boss,previousHP);if(g.boss<previousBoss)flashBoss();if(g.state==='enemy')scheduleEnemy();}
// Visual attack feedback laid over the original illustrated battlefield.
const FX_POINTS=[[30,57],[40,65],[22,45],[74,32]];
function fxEl(cls,i,text=''){const el=document.createElement('div'),host=$('stageFx');el.className=cls;el.style.left=FX_POINTS[i][0]+'%';el.style.top=FX_POINTS[i][1]+'%';if(text)el.textContent=text;el.addEventListener('animationend',()=>{if(el.parentNode)el.remove();});if(host.children.length>24)host.replaceChildren();host.append(el);return el;}
function floatAt(i,text,type=''){const e=fxEl('fx-float '+type,i,text);e.style.animationDelay='.25s';}
function projectile(from,to,symbol,shadow=false){const e=fxEl('fx-projectile'+(shadow?' shadow':''),from,symbol);e.style.setProperty('--to-x',FX_POINTS[to][0]+'%');e.style.setProperty('--to-y',FX_POINTS[to][1]+'%');}
function showActionFx(i,id,damage,previousHP){if(damage){projectile(i,3,i===0?'❄':i===1?'✦':'✧');floatAt(3,'−'+damage);}
else fxEl('fx-pulse',i);for(let k=0;k<3;k++)if(g.party[k].hp>previousHP[k]){fxEl('fx-pulse',k);floatAt(k,'+'+(g.party[k].hp-previousHP[k]),'heal');}
if(id==='shield')for(let k=0;k<3;k++)if(k!==i)fxEl('fx-pulse',k);}
function flashBoss(){const el=$('enemyHud');el.classList.toggle('hit',false);void el.offsetWidth;el.classList.add('hit');}
function scheduleEnemy(){stopEnemy();enemyTimer=setTimeout(()=>{enemyTimer=null;enemyTurn();},1000);}
function enemyTurn(){if(s.stage!=='battle'||!g||g.state!=='enemy')return;stopEnemy();const previousHP=g.party.map(p=>p.hp);let it=g.intent,targets=it.target===-1?g.party.map((p,i)=>p.hp>0?i:-1).filter(i=>i>=0):[it.target],intercept=false;if(it.target!==-1&&g.party[it.target].hp<=0){const n=g.party.findIndex(p=>p.hp>0);targets=[n];}
if(g.protect&&g.party[2].hp>0&&it.target!==-1){targets=[2];intercept=true;}
const report=[];for(const i of targets){if(i<0||g.party[i].hp<=0)continue;const p=g.party[i];let factor=1;if(g.shield)factor*=.45;if(g.freeze)factor*=.55;if(g.distract)factor*=.70;if(g.protect)factor*=intercept?.55:.75;if(p.guard)factor*=.5;const loss=Math.min(p.hp,Math.max(1,Math.round(it.power*factor)));p.hp-=loss;report.push(TEAM[i].name+' −'+loss+' PV'+(p.hp===0?' (agotado/a)':''));}
log('Guardián: '+it.name+'. '+(intercept?'Rocket intercepta. ':'')+report.join(' · ')+'.');g.shield=g.freeze=g.distract=g.protect=false;g.party.forEach(p=>p.guard=false);if(!live(g)){g.state='lose';log('El equipo se queda sin energía. ¡Puedes reintentarlo!');}else{g.round++;g.turn=g.party.findIndex(p=>p.hp>0);g.state='party';g.intent=intentFor(g);}saveBattle();renderBattle();for(const i of targets){const card=$('party').children[i];if(card)card.classList.add('hit');if(i>=0&&previousHP[i]>g.party[i].hp){projectile(3,i,'✦',true);floatAt(i,'−'+(previousHP[i]-g.party[i].hp),'enemy-dmg');}}}
$('enemyContinue').onclick=enemyTurn;$('retryFight').onclick=()=>{stopEnemy();g=newBattle();saveBattle();renderBattle();};$('victoryNext').onclick=()=>{if(g?.state==='win')showEnd();};
function showEnd(){if(!allReady()||!s.battle||s.battle.boss!==0||s.battle.state!=='win')return;stopEnemy();s.stage='end';s.finished=true;save();view('end');route(5);setImage('endArt','victoria','Chemi, Fresita y Rocket continúan hacia Tigre');if(!DEMO){try{finish(26);localStorage.setItem('miau-fresita-rescatada-v1','true');localStorage.setItem('miau-rocket-reunido-v1','true');localStorage.setItem('miau-collar-hielo-v1','true');localStorage.setItem('miau-poderes-hielo-v1',JSON.stringify(['escudo-glacial','congelacion','cristal-de-hielo']));}catch{}}}
function renderJournal(){const host=$('entries');host.replaceChildren();let n=0;const add=(title,line)=>{n++;const d=document.createElement('div'),h=document.createElement('strong'),p=document.createElement('p');d.className='entry';h.textContent=title;p.textContent=line;d.append(h,p);host.append(d);};for(const sc of scenes)for(const p of sc.spots)if(s.seen.includes(p[0]))add(p[1],p[4]);if(s.bridge===3)add('Puente de hielo','Chemi aprendió a crear un camino mágico.');if(s.battle?.state==='win')add('Guardián derrotado','Rocket y Fresita están a salvo con Chemi.');if(!n)host.textContent='Todavía no hay descubrimientos.';}
$('journalBtn').onclick=()=>{if($('journal').hidden){renderJournal();$('journal').hidden=false;$('journalBtn').setAttribute('aria-expanded','true');$('journal').scrollIntoView({behavior:'smooth',block:'nearest'});}else{$('journal').hidden=true;$('journalBtn').setAttribute('aria-expanded','false');}};$('closeJournal').onclick=()=>{$('journal').hidden=true;$('journalBtn').setAttribute('aria-expanded','false');};
$('hint').onclick=()=>{if(s.stage==='explore'){$('speaker').textContent='Pista';$('dialogue').textContent=ready(s.room)?'Todas las pistas descubiertas. Puedes continuar.':'Investiga: '+missing(s.room).map(p=>p[1]).join(', ')+'.';}else if(s.stage==='bridge'){$('bridgeText').textContent='Pulsa Invocar cristal y toca el siguiente número, del 1 al 3.';}else if(s.stage==='battle'){$('battleStatus').textContent='Lee el próximo ataque. Rocket puede interceptar ataques individuales, Chemi puede proteger a todos y Fresita puede recuperar vida. Los ataques básicos recargan energía.';}else $('journalBtn').click();};
function restart(ask=true){if(ask&&!confirm('¿Reiniciar solo el capítulo 17?'))return;stopEnemy();s=fresh();g=null;save();if(!DEMO){try{localStorage.removeItem('miau-fresita-rescatada-v1');localStorage.removeItem('miau-rocket-reunido-v1');localStorage.setItem('miau-completed-v3',JSON.stringify(completed().filter(n=>n!==26)));}catch{}}showRoom();window.scrollTo({top:0,behavior:'smooth'});}
$('reset').onclick=()=>restart(true);$('replayDemo').onclick=()=>restart(false);
if(DEMO){$('calendar').hidden=true;$('return').hidden=true;$('replayDemo').hidden=false;$('demoMusic').hidden=false;}else if(!available(26)||!GAME.published.includes(26)){$('locked').hidden=false;return;}
$('level').hidden=false;for(let i=0;i<scenes.length;i++){if((i<s.room||['battle','end'].includes(s.stage))&&(!ready(i)||(i===2&&s.bridge<3))){s.room=i;s.stage='explore';s.finished=false;s.battle=null;break;}}
if(s.stage==='bridge'&&(!ready(2)||s.room!==2))s.stage='explore';if(s.stage==='end'&&(!s.battle||s.battle.state!=='win'||s.battle.boss!==0))s.stage='battle';
if(s.stage==='end')showEnd();else if(s.stage==='battle')showBattle();else if(s.stage==='bridge')showBridge();else showRoom();
})();
