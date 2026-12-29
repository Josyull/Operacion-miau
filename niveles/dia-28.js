// Cap. XIX · archivos MP3 opcionales, cámbialos en assets/musica/
const C19={explore:'vinilo-angeles-exploracion.mp3',battle:'vinilo-angeles-combate.mp3',volume:.32};
(()=>{
'use strict';
const $=id=>document.getElementById(id),DEMO=window.__MIAU_DEMO__===true||location.protocol==='file:',KEY=(DEMO?'miau-preview-':'miau-level-')+'28-vinilo-rpg-v1',W=700,H=480;
const scenes=[
{name:'La ruta de los discos',short:'Vinilo',img:'vinilo',speaker:'Narrador',intro:'Tras ser expulsados del castillo, Chemi, Rocket y Fresita descansan sobre un disco gigante. Los amigos del Mundo del Vinilo han trazado un camino con discos flotantes, pero tres ángeles enviados por AntiChemi custodian la ruta.',spots:[
 ['a1','OnlyOneOf',34,16,'«El primer ángel controla los ecos. Escucha su próximo ataque y cuida al equipo». Los guardianes preparan una ayuda musical.'],
 ['a2','DEAN',14,27,'«El segundo ángel utiliza cadenas para quitarles energía. Defiéndanse cuando anuncie ese ataque».'],
 ['a3','Hayley Williams',86,40,'«¡No se rindan! Si se cansan, podemos recuperar su energía y su vida una vez por batalla».'],
 ['a4','DPR IAN',66,23,'«El último ángel esconde su poder tras una barrera. El hielo puede romperla. Cuando lo derroten, estarán frente al castillo».']]},
{name:'El primer disco: el eco',short:'Eco',img:'eco',speaker:'Ángel del Eco',intro:'El primer ángel desciende sobre un vinilo que vibra. Sus alas plateadas y su halo de ondas iluminan el camino. «Si quieren continuar, escuchen cómo resuena el vacío».',spots:[
 ['b1','El halo del Eco',75,33,'El ángel puede repetir su ataque contra dos integrantes del equipo. Observa a quiénes va a atacar.'],
 ['b2','El disco',49,87,'Las ondas se reparten por el vinilo. Cuando el ángel anuncie una oleada, protege a todos.'],
 ['b3','Chemi y sus compañeros',30,64,'OnlyOneOf ha dejado un eco de ayuda. Podrán usarlo una vez durante esta pelea para recuperar vida y energía.']]},
{name:'El segundo disco: las cadenas',short:'Cadenas',img:'cadenas',speaker:'Ángel de las Cadenas',intro:'Un segundo disco se inmoviliza. De las alas carmesí del ángel emergen cadenas flotantes. «No darán un paso más». Rocket se adelanta para proteger al equipo.',spots:[
 ['c1','Las cadenas',62,65,'Las cadenas espectrales pueden quitar un punto de energía además de vida. Defender evita que te roben la energía.'],
 ['c2','El borde del disco',53,89,'El disco está sujeto por hilos de magia. Derrotar al ángel liberará el camino.'],
 ['c3','La ayuda de DEAN y Hayley',25,16,'Sus amigos los han recuperado después del primer combate. Una nueva ayuda musical está lista.']]},
{name:'El tercer disco: el silencio',short:'Silencio',img:'silencio',speaker:'Ángel del Silencio',intro:'El castillo parece estar al alcance de sus manos, pero un ángel de cuatro alas se interpone. A su alrededor, una barrera de vidrio espectral absorbe el sonido y la luz.',spots:[
 ['d1','La barrera espectral',91,34,'La barrera reduce a la mitad el daño físico. Los cristales atraviesan el escudo; Congelar lo rompe para todo el equipo.'],
 ['d2','La entrada del castillo',32,18,'El último disco los llevará hasta la puerta. Después de este combate podrán encontrar a Tigre.'],
 ['d3','Chemi y su equipo',30,65,'DPR IAN ha preparado la última ayuda. Chemi, Rocket y Fresita deberán coordinar ataques, curación y defensa.']]}
];
const fresh=()=>({room:0,stage:'explore',seen:[],beaten:0,battle:null,finished:false});
let s=fresh();
const allKeys=new Set(scenes.flatMap(sc=>sc.spots.map(p=>p[0])));
try{const v=JSON.parse(localStorage.getItem(KEY)||'null');if(v&&Number.isInteger(v.room)&&v.room>=0&&v.room<4&&['explore','battle','end'].includes(v.stage)){s={...fresh(),...v,seen:Array.isArray(v.seen)?[...new Set(v.seen.filter(x=>allKeys.has(x)))]:[],beaten:Number.isInteger(v.beaten)?Math.max(0,Math.min(3,v.beaten)):0,finished:v.finished===true};}}catch{}
function save(){try{localStorage.setItem(KEY,JSON.stringify(s));}catch{}}
const asset=n=>window.C19_ASSETS?.[n]||'../assets/escenarios/c19-'+n+'.webp?v=2';
function setImage(id,n,alt){const e=$(id);e.src=asset(n);e.alt=alt;const box=e.closest('.scene');if(box){const update=()=>{if(e.naturalWidth&&e.naturalHeight)box.style.aspectRatio=e.naturalWidth+'/'+e.naturalHeight;};e.onload=update;if(e.complete)update();}}
const audio=$('audio');audio.volume=C19.volume;let musicOn=false,track='explore',local={explore:null,battle:null},audioVersion=0;
function musicUrl(){return local[track]||'../assets/musica/'+C19[track];}
function playMusic(){const v=++audioVersion;audio.play().then(()=>{if(v===audioVersion)$('musicStatus').textContent='';}).catch(()=>{if(v===audioVersion&&musicOn)$('musicStatus').textContent=DEMO?'Elige la canción correspondiente en el control de prueba.':'Archivo de música no disponible. Puedes seguir jugando.';});}
function setTrack(next){if(track===next)return;track=next;audioVersion++;audio.pause();audio.src=musicUrl();if(musicOn)playMusic();}
$('music').onclick=()=>{musicOn=!musicOn;$('music').textContent=musicOn?'♫ Silenciar música':'♫ Activar música';$('music').setAttribute('aria-pressed',String(musicOn));if(musicOn){if(!audio.getAttribute('src'))audio.src=musicUrl();playMusic();}else{audioVersion++;audio.pause();$('musicStatus').textContent='';}};
for(const [id,k] of [['localExplore','explore'],['localBattle','battle']])$(id).onchange=e=>{const f=e.target.files[0];if(!f)return;if(local[k])URL.revokeObjectURL(local[k]);local[k]=URL.createObjectURL(f);if(track===k){audioVersion++;audio.pause();audio.src=musicUrl();if(musicOn)playMusic();}};
const missing=i=>scenes[i].spots.filter(p=>!s.seen.includes(p[0])),ready=i=>!missing(i).length,allReady=()=>scenes.every((_,i)=>ready(i));
function view(id){for(const k of ['explore','battle','end'])$(k).hidden=k!==id;$('journal').hidden=true;$('journalBtn').setAttribute('aria-expanded','false');setTrack(id==='battle'?'battle':'explore');}
function route(part){const host=$('route');host.replaceChildren();[...scenes.map(sc=>sc.short),'Castillo'].forEach((name,i)=>{const t=document.createElement('span');t.textContent=name;t.className=i===part?'active':i<part?'done':'';host.append(t);});}
function buildSpots(sc){const host=$('hotspots');host.replaceChildren();for(const [key,name,x,y,line] of sc.spots){const b=document.createElement('button'),ic=document.createElement('span');b.className='hot'+(s.seen.includes(key)?' seen':'');b.style.left=x+'%';b.style.top=y+'%';b.title=name;b.setAttribute('aria-label',name);b.setAttribute('aria-pressed',String(s.seen.includes(key)));ic.textContent=s.seen.includes(key)?'✓':'✧';b.append(ic);b.onclick=()=>{if(!s.seen.includes(key)){s.seen.push(key);save();}b.classList.add('seen');b.setAttribute('aria-pressed','true');ic.textContent='✓';$('speaker').textContent=name;$('dialogue').textContent=line;gate();};host.append(b);}}
function gate(){const n=missing(s.room).length,total=scenes[s.room].spots.length;$('clueCount').textContent='Pistas: '+(total-n)+'/'+total+' · '+(n?'Faltan '+n:'¡Todas descubiertas!');$('clueCount').classList.toggle('complete',!n);$('next').disabled=!!n;}
function showRoom(){stopEnemy();s.stage='explore';save();view('explore');route(s.room);const sc=scenes[s.room];$('sceneNum').textContent='ESCENA '+(s.room+1)+' DE 4';$('sceneName').textContent=sc.name;setImage('sceneImage',sc.img,sc.name);$('speaker').textContent=sc.speaker;$('dialogue').textContent=sc.intro;$('back').disabled=s.room===0;$('next').textContent=s.room===0?'Avanzar al primer disco →':s.room<=s.beaten?'Continuar →':'Enfrentar al ángel →';buildSpots(sc);gate();}
$('back').onclick=()=>{if(s.room>0){s.room--;showRoom();}};
$('next').onclick=()=>{if(!ready(s.room))return;if(s.room===0||s.room<=s.beaten){if(s.room===3){showEnd();return;}s.room++;showRoom();return;}if(s.room===s.beaten+1&&scenes.slice(0,s.room+1).every((_,i)=>ready(i)))showBattle();};
const TEAM=[
 {id:'chemi',name:'Chemi',symbol:'❄',maxHP:85,maxEN:5,moves:[
 {id:'ice',name:'Cristal de hielo',desc:'20 de daño; atraviesa la barrera.',cost:1},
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
const BOSSES=[
{id:'eco',name:'Ángel del Eco',hp:210,single:22,area:13,special:18,support:'OnlyOneOf · Eco de esperanza'},
{id:'cadenas',name:'Ángel de las Cadenas',hp:260,single:28,area:17,special:31,support:'DEAN y Hayley · Pulso de ánimo'},
{id:'silencio',name:'Ángel del Silencio',hp:310,single:34,area:21,special:40,support:'DPR IAN · Última resonancia'}
];
const cl=(x,a,b)=>Math.max(a,Math.min(b,x)),live=g=>g.party.some(p=>p.hp>0);
let g=null,enemyTimer=null;
function cfg(b=g){return BOSSES[b.index];}
function intentFor(b){const c=cfg(b),r=b.round,alive=b.party.map((p,i)=>p.hp>0?i:-1).filter(i=>i>=0),weak=alive.length?alive.reduce((a,i)=>b.party[i].hp/TEAM[i].maxHP<b.party[a].hp/TEAM[a].maxHP?i:a,alive[0]):-1;let target=alive.includes(Math.floor((r-1)/3)%3)?Math.floor((r-1)/3)%3:alive[0];
if(r%3===2)return {name:['Oleada resonante','Cepo de cadenas','Marea del silencio'][b.index],targets:[...alive],power:c.area,drain:b.index===1};
if(r%3===0&&b.index===0)return {name:'Eco doble',targets:[weak,...alive.filter(i=>i!==weak).slice(0,1)].filter(i=>i>=0),power:c.special,drain:false};
if(r%3===0)return {name:b.index===1?'Cadenas del vacío':'Juicio del silencio',targets:weak>=0?[weak]:[],power:c.special,drain:b.index===1};
return {name:['Garra resonante','Cadena espectral','Lanza del silencio'][b.index],targets:target===undefined?[]:[target],power:c.single,drain:false};}
function newBattle(){const index=s.room-1,c=BOSSES[index],b={index,boss:c.hp,round:1,turn:0,party:TEAM.map(t=>({hp:t.maxHP,en:t.maxEN,guard:false})),state:'party',shield:false,freeze:false,distract:false,protect:false,barrier:index===2,supportUsed:false,log:[],message:'Chemi: «¡Vamos juntos! Un disco más hacia el castillo».',intent:null};b.intent=intentFor(b);return b;}
function restoredBattle(v){const c=BOSSES[s.room-1];if(!c||!v||v.index!==s.room-1||!Array.isArray(v.party)||v.party.length!==3||!Number.isInteger(v.round)||v.round<1||v.round>999||!Number.isFinite(v.boss)||!['party','enemy','win','lose'].includes(v.state))return newBattle();
const b={...newBattle(),...v,boss:cl(Math.round(v.boss),0,c.hp),party:TEAM.map((t,i)=>({hp:cl(Math.round(Number(v.party[i]?.hp)||0),0,t.maxHP),en:cl(Math.round(Number(v.party[i]?.en)||0),0,t.maxEN),guard:v.party[i]?.guard===true})),log:Array.isArray(v.log)?v.log.filter(x=>typeof x==='string').slice(-16):[],message:typeof v.message==='string'?v.message:'Continúa el combate.',shield:!!v.shield,freeze:!!v.freeze,distract:!!v.distract,protect:!!v.protect,barrier:v.index===2&&v.barrier===true,supportUsed:v.supportUsed===true};
b.turn=Number.isInteger(v.turn)?cl(v.turn,0,3):0;if(b.boss<=0){b.state='win';return b;}if(!live(b)){b.state='lose';return b;}if(b.state==='win'||b.state==='lose')return newBattle();if(!b.intent||!Array.isArray(b.intent.targets)||!b.intent.targets.every(i=>Number.isInteger(i)&&i>=0&&i<3)||!Number.isFinite(b.intent.power)||b.intent.power<1||b.intent.power>45)b.intent=intentFor(b);if(b.state==='party'){while(b.turn<3&&b.party[b.turn].hp<=0)b.turn++;if(b.turn>=3)b.state='enemy';}return b;}
function stopEnemy(){if(enemyTimer!==null){clearTimeout(enemyTimer);enemyTimer=null;}}
function saveBattle(){s.battle=g;save();}
function log(line){g.message=line;g.log.push(line);g.log=g.log.slice(-16);}
function showBattle(){if(s.room<1||s.room!==s.beaten+1||!scenes.slice(0,s.room+1).every((_,i)=>ready(i)))return;stopEnemy();s.stage='battle';g=restoredBattle(s.battle);saveBattle();view('battle');route(s.room);const c=cfg();setImage('bossArt',c.id,'Chemi, Fresita y Rocket enfrentan al '+c.name);$('enemyPortrait').src=asset('perfil-'+c.id);$('stageFx').replaceChildren();renderBattle();$('battle').scrollIntoView({block:'start',behavior:'smooth'});if(g.state==='enemy')scheduleEnemy();}
function renderBattle(){if(!g)return;const c=cfg();$('phaseLabel').textContent='COMBATE '+(g.index+1)+' DE 3 · RUTA DEL VINILO';$('bossTitle').textContent=c.name;$('enemyName').textContent=c.name;$('bossHP').textContent=g.boss+' / '+c.hp+' PV';$('bossBar').style.width=(100*g.boss/c.hp)+'%';$('enemyHud').classList.toggle('barrier',g.barrier);$('battleArtBox').classList.toggle('barrier',g.barrier);
const attack=g.intent,target=attack.targets.length===3?'todo el equipo':attack.targets.map(i=>TEAM[i].name).join(' y ');
$('enemyIntent').textContent=g.state==='win'?'Ángel derrotado.':g.state==='lose'?'El equipo necesita recuperarse.':(g.barrier?'Barrera activa · daño físico reducido. ':'')+'Próximo: '+attack.name+' · '+target+' · '+attack.power+' de daño base'+(attack.drain?' y −1 EN (Defender evita el drenaje)':'');
$('supportName').textContent='◉ '+c.support;$('supportText').textContent=g.supportUsed?'Ayuda utilizada':'Una vez por combate · +22 PV y +1 EN al equipo';$('supportBtn').disabled=g.state!=='party'||g.supportUsed;
const party=$('party');party.replaceChildren();
TEAM.forEach((t,i)=>{const p=g.party[i],div=document.createElement('article'),data=document.createElement('div'),name=document.createElement('strong'),portrait=document.createElement('img'),state=document.createElement('small');
div.className='party-card'+(g.state==='party'&&g.turn===i?' active':'')+(p.hp<=0?' exhausted':'');data.className='party-data';name.className='party-name';name.textContent=t.name;portrait.className='party-portrait';portrait.src=asset('perfil-'+t.id);portrait.alt='Rostro de '+t.name;div.append(portrait,data);data.append(name);
for(const [label,n,max,energy] of [['PV',p.hp,t.maxHP,false],['EN',p.en,t.maxEN,true]]){const stat=document.createElement('div'),txt=document.createElement('span'),val=document.createElement('strong'),meter=document.createElement('div'),bar=document.createElement('div');stat.className='party-stat';txt.textContent=label;val.textContent=n+'/'+max;stat.append(txt,val);meter.className='party-meter'+(energy?' energy':'');bar.style.width=(100*n/max)+'%';if(!energy&&n<=max*.25)bar.className='low';meter.append(bar);data.append(stat,meter);}
state.className='party-state';state.textContent=p.hp<=0?(i===2?'Agotado':'Agotada'):p.guard?'Defendiendo':i===2&&g.protect?'Protegiendo':g.state==='party'&&g.turn===i?'Tu turno':'Listo';data.append(state);party.append(div);});
$('stageTurn').textContent=g.state==='party'?'Turno de '+TEAM[g.turn].name:g.state==='enemy'?'Turno del ángel':g.state==='win'?'¡Victoria!':'El equipo descansa';

$('roundLabel').textContent='RONDA '+g.round;const ord=$('turnOrder');ord.replaceChildren();[...TEAM.map(t=>t.name),'Ángel'].forEach((n,i)=>{const a=document.createElement('span');a.textContent=n;a.className=(g.state==='party'&&i===g.turn)||(g.state==='enemy'&&i===3)?'now':g.state==='party'&&i<g.turn||g.state==='enemy'&&i<3?'done':'';ord.append(a);});
const act=$('actions');act.replaceChildren();$('enemyContinue').hidden=g.state!=='enemy';$('retryFight').hidden=g.state!=='lose';$('victoryNext').hidden=g.state!=='win';$('victoryNext').textContent=g.index===2?'Llegar al castillo →':'Seguir hacia el siguiente disco →';
if(g.state==='party'){const t=TEAM[g.turn],p=g.party[g.turn];$('turnName').textContent='Turno de '+t.name;$('turnHint').textContent='Elige una acción. Energía disponible: '+p.en+'/'+t.maxEN+'.';for(const m of t.moves){const b=document.createElement('button'),title=document.createElement('strong'),desc=document.createElement('span'),cost=document.createElement('small');b.className='move';title.textContent=m.name;desc.textContent=g.barrier&&m.id==='freeze'?'Rompe la barrera; 9 de daño y reduce 45% el ataque.':g.barrier&&['strike','scratch','distract','charge','encourage'].includes(m.id)?m.desc+' (Daño reducido por barrera).':m.desc;cost.textContent=m.cost?'⚡ '+m.cost+' energía':'+1 energía';b.append(title,desc,cost);b.disabled=p.en<(m.cost||0);b.setAttribute('aria-label',m.name+' · '+desc.textContent);b.onclick=()=>action(m.id);act.append(b);}}
else{$('turnName').textContent=g.state==='enemy'?'Turno del ángel':g.state==='win'?'¡Ángel derrotado!':'¡Aún podemos lograrlo!';$('turnHint').textContent=g.state==='enemy'?'Las acciones de protección se aplican al ataque anunciado.':g.state==='win'?(g.index<2?'Los guardianes recuperarán al equipo antes del siguiente disco.':'El castillo está a nuestro alcance.'):'Chemi, Fresita y Rocket necesitan recuperarse. Puedes repetir el combate.';}
$('battleStatus').textContent=g.message;const logs=$('logs');logs.replaceChildren();for(const line of [...g.log].reverse()){const p=document.createElement('p');p.textContent=line;logs.append(p);}}
function heal(i,amount){const p=g.party[i];const prev=p.hp;p.hp=Math.min(TEAM[i].maxHP,p.hp+amount);return p.hp-prev;}
function damageBoss(n,pierce=false){const before=g.boss;if(g.barrier&&!pierce)n=Math.max(1,Math.round(n*.5));g.boss=Math.max(0,g.boss-n);return before-g.boss;}
function action(id){if(s.stage!=='battle'||!g||g.state!=='party')return;const i=g.turn,t=TEAM[i],p=g.party[i],m=t.moves.find(a=>a.id===id);if(!m||p.hp<=0||p.en<(m.cost||0))return;const previousBoss=g.boss,previousHP=g.party.map(p=>p.hp);p.en=cl(p.en-(m.cost||0)+(m.gain||0),0,t.maxEN);let line=t.name+' usa '+m.name+'.';
switch(id){
case 'ice':line+=' −'+damageBoss(20,true)+' PV del ángel.';break;
case 'strike':line+=' −'+damageBoss(13)+' PV del ángel.';break;
case 'shield':g.shield=true;line+=' Escudo para el equipo.';break;
case 'freeze':g.freeze=true;if(g.barrier){g.barrier=false;line+=' ¡Barrera rota!';}line+=' −'+damageBoss(9,true)+' PV y debilita el ataque.';break;
case 'scratch':line+=' −'+damageBoss(11)+' PV del ángel.';break;
case 'purr':{let gained=g.party.reduce((sum,_,j)=>sum+heal(j,14),0);line+=' El equipo recupera '+gained+' PV en total.';break;}
case 'distract':g.distract=true;line+=' −'+damageBoss(8)+' PV y distrae al ángel.';break;
case 'charge':line+=' −'+damageBoss(21)+' PV del ángel.';break;
case 'protect':g.protect=true;line+=' Rocket cubre al equipo.';break;
case 'encourage':{const j=g.party.reduce((a,b,k)=>b.hp/TEAM[k].maxHP<g.party[a].hp/TEAM[a].maxHP?k:a,0);line+=' −'+damageBoss(15)+' PV del ángel; '+TEAM[j].name+' recupera '+heal(j,18)+' PV.';break;}
case 'guard':p.guard=true;line+=' Se prepara para recibir el ataque.';break;
}
log(line);if(g.boss<=0){g.state='win';log('¡Chemi, Fresita y Rocket han derrotado al ángel!');saveBattle();renderBattle();showActionFx(i,id,previousBoss-g.boss,previousHP);flashBoss();return;}let next=i+1;while(next<3&&g.party[next].hp<=0)next++;g.turn=next;if(next>=3)g.state='enemy';saveBattle();renderBattle();showActionFx(i,id,previousBoss-g.boss,previousHP);if(g.boss<previousBoss)flashBoss();if(g.state==='enemy')scheduleEnemy();}
// Visual attack feedback laid over the original illustrated battlefield.
const FX_POINTS=[[[30,68],[41,77],[15,61],[79,34]],[[30,68],[41,77],[15,61],[72,35]],[[30,68],[41,77],[15,61],[70,42]]];
const fxPoint=i=>FX_POINTS[g?.index??0][i];
function fxEl(cls,i,text=''){const el=document.createElement('div'),host=$('stageFx');el.className=cls;el.style.left=fxPoint(i)[0]+'%';el.style.top=fxPoint(i)[1]+'%';if(text)el.textContent=text;el.addEventListener('animationend',()=>{if(el.parentNode)el.remove();});if(host.children.length>24)host.replaceChildren();host.append(el);return el;}
function floatAt(i,text,type=''){const e=fxEl('fx-float '+type,i,text);e.style.animationDelay='.25s';}
function projectile(from,to,symbol,shadow=false){const e=fxEl('fx-projectile'+(shadow?' shadow':''),from,symbol);e.style.setProperty('--to-x',fxPoint(to)[0]+'%');e.style.setProperty('--to-y',fxPoint(to)[1]+'%');}
function showActionFx(i,id,damage,previousHP){if(damage){projectile(i,3,i===0?'❄':i===1?'✦':'✧');floatAt(3,'−'+damage);}
else fxEl('fx-pulse',i);for(let k=0;k<3;k++)if(g.party[k].hp>previousHP[k]){fxEl('fx-pulse',k);floatAt(k,'+'+(g.party[k].hp-previousHP[k]),'heal');}
if(id==='shield')for(let k=0;k<3;k++)if(k!==i)fxEl('fx-pulse',k);}
function flashBoss(){const el=$('enemyHud');el.classList.toggle('hit',false);void el.offsetWidth;el.classList.add('hit');}
function scheduleEnemy(){stopEnemy();enemyTimer=setTimeout(()=>{enemyTimer=null;enemyTurn();},1000);}
function enemyTurn(){if(s.stage!=='battle'||!g||g.state!=='enemy')return;stopEnemy();const previousHP=g.party.map(p=>p.hp),it=g.intent,alive=g.party.map((p,i)=>p.hp>0?i:-1).filter(i=>i>=0);let targets=it.targets.filter(i=>g.party[i].hp>0),intercept=false;if(!targets.length&&alive.length)targets=[alive[0]];
if(g.protect&&g.party[2].hp>0&&it.targets.length===1){targets=[2];intercept=true;}
const report=[];for(const i of targets){const p=g.party[i];let factor=1;if(g.shield)factor*=.45;if(g.freeze)factor*=.55;if(g.distract)factor*=.70;if(g.protect)factor*=intercept?.55:.75;if(p.guard)factor*=.5;const loss=Math.min(p.hp,Math.max(1,Math.round(it.power*factor)));p.hp-=loss;let drained=0;if(it.drain&&!p.guard&&p.en>0){p.en--;drained=1;}report.push(TEAM[i].name+' −'+loss+' PV'+(drained?' y −1 EN':'')+(p.hp===0?' (agotado/a)':''));}
log(cfg().name+': '+it.name+'. '+(intercept?'Rocket intercepta. ':'')+report.join(' · ')+'.');g.shield=g.freeze=g.distract=g.protect=false;g.party.forEach(p=>p.guard=false);if(!live(g)){g.state='lose';log('El equipo se queda sin energía. Reintenta solamente esta batalla.');}else{g.round++;g.turn=g.party.findIndex(p=>p.hp>0);g.state='party';if(g.index===2&&g.round%3===1){g.barrier=true;log('El Ángel del Silencio vuelve a formar su barrera.');}g.intent=intentFor(g);}saveBattle();renderBattle();for(const i of targets){const card=$('party').children[i];if(card)card.classList.add('hit');if(previousHP[i]>g.party[i].hp){projectile(3,i,'✦',true);floatAt(i,'−'+(previousHP[i]-g.party[i].hp),'enemy-dmg');}}}
$('supportBtn').onclick=()=>{if(g?.state!=='party'||g.supportUsed)return;g.supportUsed=true;let total=0;const previous=g.party.map(p=>p.hp);for(let i=0;i<3;i++){total+=heal(i,22);g.party[i].en=Math.min(TEAM[i].maxEN,g.party[i].en+1);}log(cfg().support+': el equipo recupera '+total+' PV y hasta 1 EN cada uno.');saveBattle();renderBattle();for(let i=0;i<3;i++){fxEl('fx-pulse',i);if(g.party[i].hp>previous[i])floatAt(i,'+'+(g.party[i].hp-previous[i]),'heal');}};
$('enemyContinue').onclick=enemyTurn;$('retryFight').onclick=()=>{stopEnemy();g=newBattle();saveBattle();renderBattle();};
$('victoryNext').onclick=()=>{if(g?.state!=='win'||g.boss!==0||s.room!==s.beaten+1)return;s.beaten=s.room;s.battle=null;save();if(s.beaten===3){showEnd();return;}g=null;s.room++;showRoom();};
function showEnd(){if(!allReady()||s.beaten!==3)return;stopEnemy();s.stage='end';s.finished=true;save();view('end');route(4);setImage('endArt','castillo','Chemi, Fresita y Rocket regresan al castillo');if(!DEMO){try{finish(28);localStorage.setItem('miau-regreso-castillo-v1','true');localStorage.setItem('miau-angeles-derrotados-v1','true');}catch{}}}
function renderJournal(){const host=$('entries');host.replaceChildren();let n=0;const add=(title,line)=>{n++;const d=document.createElement('div'),h=document.createElement('strong'),p=document.createElement('p');d.className='entry';h.textContent=title;p.textContent=line;d.append(h,p);host.append(d);};for(const sc of scenes)for(const p of sc.spots)if(s.seen.includes(p[0]))add(p[1],p[4]);for(let i=0;i<s.beaten;i++)add(BOSSES[i].name+' derrotado','El siguiente disco queda libre.');if(!n)host.textContent='Todavía no hay descubrimientos.';}
$('journalBtn').onclick=()=>{if($('journal').hidden){renderJournal();$('journal').hidden=false;$('journalBtn').setAttribute('aria-expanded','true');$('journal').scrollIntoView({behavior:'smooth',block:'nearest'});}else{$('journal').hidden=true;$('journalBtn').setAttribute('aria-expanded','false');}};$('closeJournal').onclick=()=>{$('journal').hidden=true;$('journalBtn').setAttribute('aria-expanded','false');};
$('hint').onclick=()=>{if(s.stage==='explore'){$('speaker').textContent='Pista';$('dialogue').textContent=ready(s.room)?'Todas las pistas descubiertas. Puedes continuar.':'Investiga: '+missing(s.room).map(p=>p[1]).join(', ')+'.';}else if(s.stage==='battle'){$('battleStatus').textContent='Lee el próximo ataque. Rocket intercepta ataques individuales, Chemi protege al equipo y Fresita cura. Defender recupera energía. Usa la ayuda del Vinilo cuando la necesites.';}else $('journalBtn').click();};
function restart(ask=true){if(ask&&!confirm('¿Reiniciar solo el capítulo 19?'))return;stopEnemy();s=fresh();g=null;save();if(!DEMO){try{localStorage.removeItem('miau-regreso-castillo-v1');localStorage.removeItem('miau-angeles-derrotados-v1');localStorage.setItem('miau-completed-v3',JSON.stringify(completed().filter(n=>n!==28)));}catch{}}showRoom();window.scrollTo({top:0,behavior:'smooth'});}
$('reset').onclick=()=>restart(true);$('replayDemo').onclick=()=>restart(false);
if(DEMO){$('calendar').hidden=true;$('return').hidden=true;$('replayDemo').hidden=false;$('demoMusic').hidden=false;}else if(!available(28)||!GAME.published.includes(28)){$('locked').hidden=false;return;}
$('level').hidden=false;
for(let i=0;i<scenes.length;i++){if((i<s.room||(s.stage==='battle'&&i===s.room)||s.stage==='end')&&!ready(i)){s.room=i;s.stage='explore';s.finished=false;s.battle=null;s.beaten=Math.min(s.beaten,Math.max(0,i-1));break;}}
if(s.room>s.beaten+1){s.room=s.beaten+1;s.stage='explore';s.battle=null;}
if(s.stage==='end'&&(!allReady()||s.beaten!==3)){s.stage='explore';s.room=Math.min(3,s.beaten+1);}
if(s.stage==='battle'&&(s.room===0||s.room!==s.beaten+1))s.stage='explore';
if(s.stage==='end')showEnd();else if(s.stage==='battle')showBattle();else showRoom();
})();
