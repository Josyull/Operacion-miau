// Cap. XVIII · archivos MP3 opcionales, cámbialos en assets/musica/
const C18={explore:'antichemi-angel-exploracion.mp3',battle:'antichemi-angel-combate.mp3',volume:.32};
(()=>{
'use strict';
const $=id=>document.getElementById(id),DEMO=window.__MIAU_DEMO__===true||location.protocol==='file:',KEY=(DEMO?'miau-preview-':'miau-level-')+'27-angel-v1',W=700,H=480;
const scenes=[
{name:'El corazón del castillo',short:'Castillo',img:'castillo',speaker:'Narrador',intro:'Después de vencer al guardián del laberinto, Chemi, Rocket y Fresita avanzan hacia las salas más profundas del castillo. Tigre sigue desaparecida. La X en la mano de Chemi vuelve a brillar.',spots:[
 ['a1','Chemi',44,58,'Chemi siente que el collar de hielo reacciona a la magia de la X.'],
 ['a2','Rocket y Fresita',20,68,'Rocket y Fresita no piensan abandonar a Chemi. Los tres seguirán buscando a Tigre.'],
 ['a3','El arco del castillo',79,24,'Más allá del arco se escucha una voz conocida.']]},
{name:'La marca despierta',short:'La marca',img:'marca',speaker:'Chemi',intro:'«Otra vez… ¿qué significa esta marca?» La X ilumina el corredor. Unas plumas oscuras se desprenden de un espejo roto y se deshacen en la piedra.',spots:[
 ['b1','La X brillante',54,55,'La marca parece conectarla con Antichemi. Chemi no puede borrarla.'],
 ['b2','El espejo',81,28,'El reflejo del espejo muestra por un instante unas alas espectrales, pero desaparecen.'],
 ['b3','Rocket',20,67,'Rocket gruñe suavemente. Fresita se acerca a Chemi y le hace compañía.']]},
{name:'El regreso de AntiChemi',short:'Antichemi',img:'encuentro',speaker:'AntiChemi',intro:'«Has vuelto. Pensé que al enviarte al vacío dejarías de buscar esa felicidad». AntiChemi aparece en lo alto de la escalera, con el puño cerrado junto a su vestido.',spots:[
 ['c1','AntiChemi',75,18,'«¿Por qué puedes recuperar lo que amas mientras yo no pude salvar mi mundo?»'],
 ['c2','El fragmento escondido',63,43,'AntiChemi aprieta un pedacito de papel quemado. Chemi no logra ver a quién pertenece. Lo vuelve a guardar en su vestido.'],
 ['c3','Chemi y sus compañeros',26,76,'«No quiero destruir tu felicidad, AntiChemi. Solo quiero recuperar a Tigre y volver a casa».']]},
{name:'Un encuentro inevitable',short:'Desafío',img:'duelo',speaker:'AntiChemi',intro:'«No. No dejaré que salgas de aquí con todo lo que amas». La magia violeta crece bajo los pies de AntiChemi. Chemi se coloca delante de sus compañeros y levanta el collar de hielo.',spots:[
 ['d1','El collar',22,49,'Chemi recuerda los poderes que recibió durante la Navidad. Puede usar el cristal, el escudo y la congelación.'],
 ['d2','El equipo',36,76,'Fresita puede curar al equipo y Rocket puede protegerlas. Esta vez lucharán juntos.'],
 ['d3','AntiChemi',80,30,'La magia de AntiChemi es más intensa que antes. Sus ojos violetas no apartan la mirada de Chemi.']]}
];
const rescueClues=[
 ['v1','OnlyOneOf',34,16,'Los guardianes del Jardín de los Ecos hacen girar los primeros discos: «¡No te preocupes, Chemi! Te sostendremos».'],
 ['v2','DEAN',14,27,'DEAN sincroniza los discos con una luz suave y estabiliza el camino: «La música te ayudará a encontrar el ritmo».'],
 ['v3','Hayley Williams',86,40,'Hayley anima al grupo: «¡No se rindan! Si el castillo está allí arriba, encontraremos una manera de regresar».'],
 ['v4','DPR IAN',66,23,'DPR IAN señala una ruta de discos hacia el castillo: «Pero cuidado. Tres ángeles se acercan. Tendrán que abrir paso».']
];
const fresh=()=>({room:0,stage:'explore',seen:[],rescued:[],battle:null,finished:false});
let s=fresh();
const allKeys=new Set(scenes.flatMap(sc=>sc.spots.map(p=>p[0]))),rescueKeys=new Set(rescueClues.map(p=>p[0]));
try{const v=JSON.parse(localStorage.getItem(KEY)||'null');if(v&&Number.isInteger(v.room)&&v.room>=0&&v.room<4&&['explore','battle','banished','rescue','end'].includes(v.stage)){s={...fresh(),...v,seen:Array.isArray(v.seen)?[...new Set(v.seen.filter(x=>allKeys.has(x)))]:[],rescued:Array.isArray(v.rescued)?[...new Set(v.rescued.filter(x=>rescueKeys.has(x)))]:[],finished:v.finished===true};}}catch{}
function save(){try{localStorage.setItem(KEY,JSON.stringify(s));}catch{}}
const asset=n=>window.C18_ASSETS?.[n]||'../assets/escenarios/c18-'+n+'.webp';
function setImage(id,n,alt){const e=$(id);e.src=asset(n);e.alt=alt;const box=e.closest('.scene');if(box){const update=()=>{if(e.naturalWidth&&e.naturalHeight)box.style.aspectRatio=e.naturalWidth+'/'+e.naturalHeight;};e.onload=update;if(e.complete)update();}}
const audio=$('audio');audio.volume=C18.volume;let musicOn=false,track='explore',local={explore:null,battle:null},audioVersion=0;
function musicUrl(){return local[track]||'../assets/musica/'+C18[track];}
function playMusic(){const v=++audioVersion;audio.play().then(()=>{if(v===audioVersion)$('musicStatus').textContent='';}).catch(()=>{if(v===audioVersion&&musicOn)$('musicStatus').textContent=DEMO?'Elige la canción correspondiente en el control de prueba.':'Archivo de música no disponible. Puedes seguir jugando.';});}
function setTrack(next){if(track===next)return;track=next;audioVersion++;audio.pause();audio.src=musicUrl();if(musicOn)playMusic();}
$('music').onclick=()=>{musicOn=!musicOn;$('music').textContent=musicOn?'♫ Silenciar música':'♫ Activar música';$('music').setAttribute('aria-pressed',String(musicOn));if(musicOn){if(!audio.getAttribute('src'))audio.src=musicUrl();playMusic();}else{audioVersion++;audio.pause();$('musicStatus').textContent='';}};
for(const [id,k] of [['localExplore','explore'],['localBattle','battle']])$(id).onchange=e=>{const f=e.target.files[0];if(!f)return;if(local[k])URL.revokeObjectURL(local[k]);local[k]=URL.createObjectURL(f);if(track===k){audioVersion++;audio.pause();audio.src=musicUrl();if(musicOn)playMusic();}};
const missing=i=>scenes[i].spots.filter(p=>!s.seen.includes(p[0])),ready=i=>!missing(i).length,allReady=()=>scenes.every((_,i)=>ready(i));
function view(id){for(const k of ['explore','battle','banished','rescue','end'])$(k).hidden=k!==id;$('journal').hidden=true;$('journalBtn').setAttribute('aria-expanded','false');setTrack(id==='battle'||id==='banished'?'battle':'explore');}
function route(part){const host=$('route');host.replaceChildren();[...scenes.map(sc=>sc.short),'Vinilo'].forEach((name,i)=>{const t=document.createElement('span');t.textContent=name;t.className=i===part?'active':i<part?'done':'';host.append(t);});}
function buildSpots(sc){const host=$('hotspots');host.replaceChildren();for(const [key,name,x,y,line] of sc.spots){const b=document.createElement('button'),ic=document.createElement('span');b.className='hot'+(s.seen.includes(key)?' seen':'');b.style.left=x+'%';b.style.top=y+'%';b.title=name;b.setAttribute('aria-label',name);b.setAttribute('aria-pressed',String(s.seen.includes(key)));ic.textContent=s.seen.includes(key)?'✓':'✧';b.append(ic);b.onclick=()=>{if(!s.seen.includes(key)){s.seen.push(key);save();}b.classList.add('seen');b.setAttribute('aria-pressed','true');ic.textContent='✓';$('speaker').textContent=name;$('dialogue').textContent=line;gate();};host.append(b);}}
function gate(){const n=missing(s.room).length;$('clueCount').textContent='Pistas: '+(3-n)+'/3 · '+(n?'Faltan '+n:'¡Todas descubiertas!');$('clueCount').classList.toggle('complete',!n);$('next').disabled=!!n;}
function showRoom(){stopEnemy();s.stage='explore';save();view('explore');route(s.room);const sc=scenes[s.room];$('sceneNum').textContent='ESCENA '+(s.room+1)+' DE 4';$('sceneName').textContent=sc.name;setImage('sceneImage',sc.img,sc.name);$('speaker').textContent=sc.speaker;$('dialogue').textContent=sc.intro;$('back').disabled=s.room===0;$('next').textContent=s.room===3?'Enfrentar a AntiChemi →':'Continuar →';buildSpots(sc);gate();}
$('back').onclick=()=>{if(s.room>0){s.room--;showRoom();}};
$('next').onclick=()=>{if(!ready(s.room))return;if(s.room===3){if(allReady())showBattle();return;}s.room++;showRoom();};
const TEAM=[
 {id:'chemi',name:'Chemi',symbol:'❄',maxHP:85,maxEN:5,moves:[
 {id:'ice',name:'Cristal de hielo',desc:'20 de daño a AntiChemi en forma normal.',cost:1},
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
const MAX_BOSS=285, cl=(x,a,b)=>Math.max(a,Math.min(b,x)),live=g=>g.party.some(p=>p.hp>0);
let g=null,enemyTimer=null,shownForm='';
function intentFor(b){const angel=b.form==='angel',r=b.formRound,alive=b.party.map((p,i)=>p.hp>0?i:-1).filter(i=>i>=0);
if(r===2)return {name:angel?'Lluvia de plumas espectrales':'Oleada del vacío',target:-1,power:angel?25:15};
let target=r===1?(angel?2:0):(alive.length?alive.reduce((a,i)=>b.party[i].hp/TEAM[i].maxHP<b.party[a].hp/TEAM[a].maxHP?i:a,alive[0]):-1);if(!alive.includes(target))target=alive[0]??-1;return {name:r===1?(angel?'Lanza espectral':'Garra de sombra'):(angel?'Juicio del ángel':'Marca del vacío'),target,power:r===1?(angel?38:25):(angel?45:30)};}
function newBattle(){const b={boss:MAX_BOSS,round:1,form:'normal',formRound:1,turn:0,party:TEAM.map(t=>({hp:t.maxHP,en:t.maxEN,guard:false})),state:'party',shield:false,freeze:false,distract:false,protect:false,log:[],message:'Chemi: «¡No podemos rendirnos ahora!»',intent:null};b.intent=intentFor(b);return b;}
function restoredBattle(v){if(!v||!Array.isArray(v.party)||v.party.length!==3||!Number.isInteger(v.round)||v.round<1||v.round>6||!Number.isFinite(v.boss)||!['party','enemy','transform','defeat'].includes(v.state)||!['normal','angel'].includes(v.form))return newBattle();
const b={...newBattle(),...v,boss:cl(Math.round(v.boss),1,MAX_BOSS),formRound:cl(Math.round(v.formRound)||1,1,3),party:TEAM.map((t,i)=>({hp:cl(Math.round(Number(v.party[i]?.hp)||0),0,t.maxHP),en:cl(Math.round(Number(v.party[i]?.en)||0),0,t.maxEN),guard:v.party[i]?.guard===true})),log:Array.isArray(v.log)?v.log.filter(x=>typeof x==='string').slice(-16):[],message:typeof v.message==='string'?v.message:'Continúa la batalla.',shield:!!v.shield,freeze:!!v.freeze,distract:!!v.distract,protect:!!v.protect};
b.turn=Number.isInteger(v.turn)?cl(v.turn,0,3):0;if(b.state==='defeat')return b;if(!b.intent||!Number.isInteger(b.intent.target)||b.intent.target< -1||b.intent.target>2||!Number.isFinite(b.intent.power)||b.intent.power<1||b.intent.power>50)b.intent=intentFor(b);
if(!live(b)&&b.state!=='transform'){if(b.form==='normal'){b.form='angel';b.formRound=1;b.state='transform';}else b.state='defeat';return b;}
if(b.state==='party'){while(b.turn<3&&b.party[b.turn].hp<=0)b.turn++;if(b.turn>=3)b.state='enemy';}return b;}
function stopEnemy(){if(enemyTimer!==null){clearTimeout(enemyTimer);enemyTimer=null;}}
function saveBattle(){s.battle=g;save();}
function log(line){g.message=line;g.log.push(line);g.log=g.log.slice(-16);}
function showBattle(){if(!allReady())return;stopEnemy();s.stage='battle';g=restoredBattle(s.battle);saveBattle();view('battle');route(3);shownForm='';$('stageFx').replaceChildren();renderBattle();$('battle').scrollIntoView({block:'start',behavior:'smooth'});if(g.state==='enemy')scheduleEnemy();}
function renderBattle(){if(!g)return;const angel=g.form==='angel';
if(shownForm!==g.form){shownForm=g.form;setImage('bossArt',angel?'angel':'campo','Chemi, Fresita y Rocket enfrentan a '+(angel?'AntiChemi como ángel espectral':'AntiChemi'));$('enemyPortrait').src=asset(angel?'perfil-angel':'perfil-antichemi');}
$('bossTitle').textContent=angel?'AntiChemi · Ángel espectral':'AntiChemi';$('enemyName').textContent=angel?'Ángel espectral':'AntiChemi';$('phaseLabel').textContent=angel?'FORMA FINAL · RESISTIR':'COMBATE POR TURNOS · PRIMERA FORMA';$('bossHP').textContent=angel?'∞ · Invulnerable':g.boss+' / '+MAX_BOSS+' PV';$('bossBar').style.width=angel?'100%':(100*g.boss/MAX_BOSS)+'%';$('enemyHud').classList.toggle('spectral',angel);$('battleArtBox').classList.toggle('spectral',angel);
const attack=g.intent,target=attack.target<0?'todo el equipo':TEAM[attack.target].name;
$('enemyIntent').textContent=g.state==='defeat'?'La magia de AntiChemi expulsa al equipo.':g.state==='transform'?'La X despierta su forma final. Ningún ataque puede herirla.':'Próximo ataque: '+attack.name+' · '+target+' · '+attack.power+' de daño base';
const party=$('party');party.replaceChildren();
TEAM.forEach((t,i)=>{const p=g.party[i],div=document.createElement('article'),data=document.createElement('div'),name=document.createElement('strong'),portrait=document.createElement('img'),state=document.createElement('small');
div.className='party-card'+(g.state==='party'&&g.turn===i?' active':'')+(p.hp<=0?' exhausted':'');data.className='party-data';name.className='party-name';name.textContent=t.name;portrait.className='party-portrait';portrait.src=asset('perfil-'+t.id);portrait.alt='Rostro de '+t.name;div.append(portrait,data);data.append(name);
for(const [label,n,max,energy] of [['PV',p.hp,t.maxHP,false],['EN',p.en,t.maxEN,true]]){const stat=document.createElement('div'),txt=document.createElement('span'),val=document.createElement('strong'),meter=document.createElement('div'),bar=document.createElement('div');stat.className='party-stat';txt.textContent=label;val.textContent=n+'/'+max;stat.append(txt,val);meter.className='party-meter'+(energy?' energy':'');bar.style.width=(100*n/max)+'%';if(!energy&&n<=max*.25)bar.className='low';meter.append(bar);data.append(stat,meter);}
state.className='party-state';state.textContent=p.hp<=0?(i===2?'Agotado':'Agotada'):p.guard?'Defendiendo':i===2&&g.protect?'Protegiendo':g.state==='party'&&g.turn===i?'Tu turno':'Listo';data.append(state);party.append(div);});
$('stageTurn').textContent=g.state==='party'?'Turno de '+TEAM[g.turn].name:g.state==='enemy'?'Turno de AntiChemi':g.state==='transform'?'Forma espectral':'El hechizo final';

$('roundLabel').textContent='RONDA '+g.round;const ord=$('turnOrder');ord.replaceChildren();[...TEAM.map(t=>t.name),'AntiChemi'].forEach((n,i)=>{const a=document.createElement('span');a.textContent=n;a.className=(g.state==='party'&&i===g.turn)||(g.state==='enemy'&&i===3)?'now':g.state==='party'&&i<g.turn||g.state==='enemy'&&i<3?'done':'';ord.append(a);});
const act=$('actions');act.replaceChildren();$('enemyContinue').hidden=g.state!=='enemy';$('transformNext').hidden=g.state!=='transform';$('defeatNext').hidden=g.state!=='defeat';
if(g.state==='party'){const t=TEAM[g.turn],p=g.party[g.turn];$('turnName').textContent='Turno de '+t.name;$('turnHint').textContent='Elige una acción. Energía disponible: '+p.en+'/'+t.maxEN+'.';for(const m of t.moves){const b=document.createElement('button'),title=document.createElement('strong'),desc=document.createElement('span'),cost=document.createElement('small');b.className='move';title.textContent=m.name;desc.textContent=angel&&['ice','strike','freeze','scratch','distract','charge','encourage'].includes(m.id)?({ice:'El cristal no daña al ángel.',strike:'Sin daño; recupera 1 energía.',freeze:'Reduce 45% el siguiente ataque; sin daño.',scratch:'Sin daño; recupera 1 energía.',distract:'Reduce 30% el ataque rival; sin daño.',charge:'Sin daño; recupera 1 energía.',encourage:'Cura 18 PV al aliado más débil; sin daño.'})[m.id]:m.desc;cost.textContent=m.cost?'⚡ '+m.cost+' energía':'+1 energía';b.append(title,desc,cost);b.disabled=p.en<(m.cost||0);b.setAttribute('aria-label',m.name+' · '+desc.textContent);b.onclick=()=>action(m.id);act.append(b);}}
else{$('turnName').textContent=g.state==='enemy'?'Turno de AntiChemi':g.state==='transform'?'¡Ángel espectral!':'El equipo ha sido expulsado';$('turnHint').textContent=g.state==='enemy'?'Las acciones de protección se aplican al ataque anunciado.':g.state==='transform'?'No es posible derrotarla. Protege a tus compañeros y resiste.':'La historia continúa: esta derrota forma parte de la aventura.';}
$('battleStatus').textContent=g.message;const logs=$('logs');logs.replaceChildren();for(const line of [...g.log].reverse()){const p=document.createElement('p');p.textContent=line;logs.append(p);}}
function heal(i,amount){const p=g.party[i];const prev=p.hp;p.hp=Math.min(TEAM[i].maxHP,p.hp+amount);return p.hp-prev;}
function damageBoss(n){if(g.form==='angel')return 0;const before=g.boss;g.boss=Math.max(1,g.boss-n);return before-g.boss;}
function attackText(n){const d=damageBoss(n);return d?' −'+d+' PV de AntiChemi.':' La forma espectral no recibe daño.';}
function action(id){if(s.stage!=='battle'||!g||g.state!=='party')return;const i=g.turn,t=TEAM[i],p=g.party[i],m=t.moves.find(a=>a.id===id);if(!m||p.hp<=0||p.en<(m.cost||0))return;const previousBoss=g.boss,previousHP=g.party.map(p=>p.hp);p.en=cl(p.en-(m.cost||0)+(m.gain||0),0,t.maxEN);let line=t.name+' usa '+m.name+'.';
switch(id){
case 'ice':line+=attackText(20);break;
case 'strike':line+=attackText(13);break;
case 'shield':g.shield=true;line+=' Escudo para el equipo.';break;
case 'freeze':g.freeze=true;line+=attackText(9)+' Debilita el ataque.';break;
case 'scratch':line+=attackText(11);break;
case 'purr':{let gained=g.party.reduce((sum,_,j)=>sum+heal(j,14),0);line+=' El equipo recupera '+gained+' PV en total.';break;}
case 'distract':g.distract=true;line+=attackText(8)+' Distrae a AntiChemi.';break;
case 'charge':line+=attackText(21);break;
case 'protect':g.protect=true;line+=' Rocket cubre al equipo.';break;
case 'encourage':{const j=g.party.reduce((a,b,k)=>b.hp/TEAM[k].maxHP<g.party[a].hp/TEAM[a].maxHP?k:a,0);line+=attackText(15)+' '+TEAM[j].name+' recupera '+heal(j,18)+' PV.';break;}
case 'guard':p.guard=true;line+=' Se prepara para recibir el ataque.';break;
}
log(line);let next=i+1;while(next<3&&g.party[next].hp<=0)next++;g.turn=next;if(next>=3)g.state='enemy';saveBattle();renderBattle();showActionFx(i,id,previousBoss-g.boss,previousHP);if(g.boss<previousBoss)flashBoss();if(g.state==='enemy')scheduleEnemy();}
// Visual attack feedback laid over the original illustrated battlefield.
const FX_POINTS=[[29,56],[40,65],[19,42],[75,28]];
function fxEl(cls,i,text=''){const el=document.createElement('div'),host=$('stageFx');el.className=cls;el.style.left=FX_POINTS[i][0]+'%';el.style.top=FX_POINTS[i][1]+'%';if(text)el.textContent=text;el.addEventListener('animationend',()=>{if(el.parentNode)el.remove();});if(host.children.length>24)host.replaceChildren();host.append(el);return el;}
function floatAt(i,text,type=''){const e=fxEl('fx-float '+type,i,text);e.style.animationDelay='.25s';}
function projectile(from,to,symbol,shadow=false){const e=fxEl('fx-projectile'+(shadow?' shadow':''),from,symbol);e.style.setProperty('--to-x',FX_POINTS[to][0]+'%');e.style.setProperty('--to-y',FX_POINTS[to][1]+'%');}
function showActionFx(i,id,damage,previousHP){if(damage){projectile(i,3,i===0?'❄':i===1?'✦':'✧');floatAt(3,'−'+damage);}
else if(g.form==='angel'&&['ice','strike','freeze','scratch','distract','charge','encourage'].includes(id)){projectile(i,3,i===0?'❄':'✦');floatAt(3,'INMUNE','immune');}else fxEl('fx-pulse',i);for(let k=0;k<3;k++)if(g.party[k].hp>previousHP[k]){fxEl('fx-pulse',k);floatAt(k,'+'+(g.party[k].hp-previousHP[k]),'heal');}
if(id==='shield')for(let k=0;k<3;k++)if(k!==i)fxEl('fx-pulse',k);}
function flashBoss(){const el=$('enemyHud');el.classList.toggle('hit',false);void el.offsetWidth;el.classList.add('hit');}
function scheduleEnemy(){stopEnemy();enemyTimer=setTimeout(()=>{enemyTimer=null;enemyTurn();},1000);}
function enemyTurn(){if(s.stage!=='battle'||!g||g.state!=='enemy')return;stopEnemy();const previousHP=g.party.map(p=>p.hp);let it=g.intent,targets=it.target===-1?g.party.map((p,i)=>p.hp>0?i:-1).filter(i=>i>=0):[it.target],intercept=false;if(it.target!==-1&&g.party[it.target].hp<=0){const n=g.party.findIndex(p=>p.hp>0);targets=[n];}
if(g.protect&&g.party[2].hp>0&&it.target!==-1){targets=[2];intercept=true;}
const report=[];for(const i of targets){if(i<0||g.party[i].hp<=0)continue;const p=g.party[i];let factor=1;if(g.shield)factor*=.45;if(g.freeze)factor*=.55;if(g.distract)factor*=.70;if(g.protect)factor*=intercept?.55:.75;if(p.guard)factor*=.5;const loss=Math.min(p.hp,Math.max(1,Math.round(it.power*factor)));p.hp-=loss;report.push(TEAM[i].name+' −'+loss+' PV'+(p.hp===0?' (agotado/a)':''));}
log('AntiChemi: '+it.name+'. '+(intercept?'Rocket intercepta. ':'')+report.join(' · ')+'.');g.shield=g.freeze=g.distract=g.protect=false;g.party.forEach(p=>p.guard=false);
if(g.form==='normal'&&(g.formRound>=3||!live(g))){g.form='angel';g.formRound=1;g.state='transform';g.round=Math.min(4,g.round+1);g.intent=intentFor(g);log('AntiChemi: «¡Ya basta!» La X resplandece y un inmenso ángel espectral aparece. Sus alas ocultan la luz del castillo.');}
else if(g.form==='angel'&&(g.formRound>=3||!live(g))){g.state='defeat';log('AntiChemi: «¡Fuera del reino!» El ángel espectral abre un portal con un hechizo imposible de detener.');}
else{g.round++;g.formRound++;g.turn=g.party.findIndex(p=>p.hp>0);g.state='party';g.intent=intentFor(g);}
saveBattle();renderBattle();for(const i of targets){const card=$('party').children[i];if(card)card.classList.add('hit');if(i>=0&&previousHP[i]>g.party[i].hp){projectile(3,i,'✦',true);floatAt(i,'−'+(previousHP[i]-g.party[i].hp),'enemy-dmg');}}}
$('enemyContinue').onclick=enemyTurn;
$('transformNext').onclick=()=>{if(g?.state!=='transform')return;if(!live(g)){g.state='defeat';log('El ángel espectral abre el portal y expulsa al equipo.');}else{g.state='party';g.turn=g.party.findIndex(p=>p.hp>0);g.intent=intentFor(g);log('Chemi: «¡Protéjanse! No podemos herirla, pero podemos resistir juntos».');}saveBattle();renderBattle();};
$('defeatNext').onclick=()=>{if(g?.state==='defeat')showBanished();};
function showBanished(){if(!allReady()||s.battle?.state!=='defeat')return;stopEnemy();s.stage='banished';save();view('banished');route(3);setImage('banishArt','expulsion','AntiChemi expulsa a Chemi, Rocket y Fresita del castillo');$('banished').scrollIntoView({block:'start',behavior:'smooth'});}
$('rescueNext').onclick=()=>showRescue();
function showRescue(){if(!allReady()||s.battle?.state!=='defeat')return;s.stage='rescue';save();view('rescue');route(4);setImage('rescueArt','vinilo','Los discos mágicos del Vinilo sostienen al equipo');$('rescueSpeaker').textContent='Chemi';$('rescueText').textContent='Un enorme disco de vinilo aparece debajo del equipo y detiene su caída. Chemi reconoce varias voces. ¡Sus amigos del Mundo del Vinilo han venido a ayudarlos!';buildRescueSpots();$('rescue').scrollIntoView({block:'start',behavior:'smooth'});}
function buildRescueSpots(){const host=$('rescueSpots');host.replaceChildren();for(const [key,name,x,y,line] of rescueClues){const b=document.createElement('button'),ic=document.createElement('span');b.className='hot'+(s.rescued.includes(key)?' seen':'');b.style.left=x+'%';b.style.top=y+'%';b.title=name;b.setAttribute('aria-label',name);b.setAttribute('aria-pressed',String(s.rescued.includes(key)));ic.textContent=s.rescued.includes(key)?'✓':'✧';b.append(ic);b.onclick=()=>{if(!s.rescued.includes(key)){s.rescued.push(key);save();}b.classList.add('seen');ic.textContent='✓';b.setAttribute('aria-pressed','true');$('rescueSpeaker').textContent=name;$('rescueText').textContent=line;rescueGate();};host.append(b);}rescueGate();}
function rescueGate(){const n=s.rescued.length;$('rescueCount').textContent='Guardianes escuchados: '+n+'/4';$('rescueCount').classList.toggle('complete',n===4);$('finishRescue').disabled=n!==4;}
$('finishRescue').onclick=()=>showEnd();
function showEnd(){if(!allReady()||s.battle?.state!=='defeat'||s.rescued.length!==4)return;stopEnemy();s.stage='end';s.finished=true;save();view('end');route(4);setImage('endArt','vinilo','Los guardianes del Vinilo rescatan a Chemi y sus compañeros');if(!DEMO){try{finish(27);localStorage.setItem('miau-ruta-vinilo-v1','true');localStorage.setItem('miau-antichemi-angel-v1','true');}catch{}}}
function renderJournal(){const host=$('entries');host.replaceChildren();let n=0;const add=(title,line)=>{n++;const d=document.createElement('div'),h=document.createElement('strong'),p=document.createElement('p');d.className='entry';h.textContent=title;p.textContent=line;d.append(h,p);host.append(d);};for(const sc of scenes)for(const p of sc.spots)if(s.seen.includes(p[0]))add(p[1],p[4]);if(s.battle?.form==='angel')add('El ángel espectral','AntiChemi ha revelado su forma final.');for(const p of rescueClues)if(s.rescued.includes(p[0]))add(p[1],p[4]);if(!n)host.textContent='Todavía no hay descubrimientos.';}
$('journalBtn').onclick=()=>{if($('journal').hidden){renderJournal();$('journal').hidden=false;$('journalBtn').setAttribute('aria-expanded','true');$('journal').scrollIntoView({behavior:'smooth',block:'nearest'});}else{$('journal').hidden=true;$('journalBtn').setAttribute('aria-expanded','false');}};$('closeJournal').onclick=()=>{$('journal').hidden=true;$('journalBtn').setAttribute('aria-expanded','false');};
$('hint').onclick=()=>{if(s.stage==='explore'){$('speaker').textContent='Pista';$('dialogue').textContent=ready(s.room)?'Todas las pistas descubiertas. Puedes continuar.':'Investiga: '+missing(s.room).map(p=>p[1]).join(', ')+'.';}else if(s.stage==='rescue'){$('rescueSpeaker').textContent='Pista';$('rescueText').textContent='Habla con los cuatro guardianes del Vinilo: '+rescueClues.filter(p=>!s.rescued.includes(p[0])).map(p=>p[1]).join(', ')+'.';}else if(s.stage==='battle'){$('battleStatus').textContent='Lee el próximo ataque. Rocket puede interceptar ataques individuales, Chemi puede proteger a todos y Fresita puede recuperar vida. Los ataques básicos recargan energía.';}else $('journalBtn').click();};
function restart(ask=true){if(ask&&!confirm('¿Reiniciar solo el capítulo 18?'))return;stopEnemy();s=fresh();g=null;save();if(!DEMO){try{localStorage.removeItem('miau-ruta-vinilo-v1');localStorage.removeItem('miau-antichemi-angel-v1');localStorage.setItem('miau-completed-v3',JSON.stringify(completed().filter(n=>n!==27)));}catch{}}showRoom();window.scrollTo({top:0,behavior:'smooth'});}
$('reset').onclick=()=>restart(true);$('replayDemo').onclick=()=>restart(false);
if(DEMO){$('calendar').hidden=true;$('return').hidden=true;$('replayDemo').hidden=false;$('demoMusic').hidden=false;}else if(!available(27)||!GAME.published.includes(27)){$('locked').hidden=false;return;}
$('level').hidden=false;for(let i=0;i<scenes.length;i++){if((i<s.room||s.stage!=='explore')&&!ready(i)){s.room=i;s.stage='explore';s.finished=false;s.battle=null;s.rescued=[];break;}}
if(['banished','rescue','end'].includes(s.stage)&&s.battle?.state!=='defeat')s.stage='battle';
if(s.stage==='end'&&s.rescued.length!==4)s.stage='rescue';
if(s.stage==='end')showEnd();else if(s.stage==='rescue')showRescue();else if(s.stage==='banished')showBanished();else if(s.stage==='battle')showBattle();else showRoom();
})();
