// Capítulo XX · coloca las canciones en assets/musica/ con estos nombres.
const C20={explore:'castillo-corazon-exploracion.mp3',battle:'castillo-antichemi-combate.mp3',volume:.32};
(()=>{
'use strict';
const $=id=>document.getElementById(id),DEMO=window.__MIAU_DEMO__===true||location.protocol==='file:',KEY=(DEMO?'miau-preview-':'miau-level-')+'29-corazon-rpg-v1',MAX_BARRIER=185;
const scenes=[
{name:'El regreso al castillo',short:'Entrada',img:'entrada',speaker:'Narrador',intro:'Los tres amigos cruzan de nuevo las puertas del castillo. Detrás quedan los discos que los trajeron de vuelta. Chemi aprieta el collar de hielo: esta vez no quiere perder a nadie.',spots:[
 ['a1','La puerta del castillo',70,32,'El camino del Vinilo ha quedado atrás; por fin están dentro. No pueden dejar a Tigre aquí.'],
 ['a2','La marca en la mano',51,51,'La X que AntiChemi dejó en la mano de Chemi vuelve a brillar. El vínculo entre sus realidades sigue abierto.'],
 ['a3','Huellas de gatita',69,69,'Rocket olfatea unas huellas pequeñas. Fresita maúlla, inquieta. ¿Será el rastro de Tigre?']]},
{name:'La habitación de los recuerdos',short:'Recuerdos',img:'recuerdos',speaker:'Narrador',intro:'El corredor lleva a una habitación abandonada. Chemi reconoce objetos de un mundo muy parecido al suyo. Comprende que AntiChemi no nació siendo malvada: perdió todo lo que amaba.',spots:[
 ['b1','El espejo agrietado',77,27,'Chemi recuerda la sala de los espejos y la foto quemada. La parte arrancada no está aquí; nunca la encontró.'],
 ['b2','El recuerdo del hogar',56,55,'Una silla vacía y una cinta olvidada. A veces lo que duele no es la soledad, sino recordar cómo era tener a alguien.'],
 ['b3','Fresita y Rocket',21,54,'Fresita se acurruca junto a Chemi. Rocket no necesita palabras para protegerla. Tal vez AntiChemi también necesita a alguien que no la abandone.']]},
{name:'La última barrera',short:'Enfrentamiento',img:'maxima',speaker:'AntiChemi Máxima',intro:'Las puertas del salón se cierran. AntiChemi desciende entre cuatro alas de sombra y levanta una tormenta. «¡Vuelves a insistir! ¿Por qué a ti sí te permiten tenerlo todo?» Chemi se prepara para defender a sus compañeros.',spots:[
 ['c1','La armadura del vacío',57,24,'Su coraza de energía morada protege a AntiChemi. Romper esa armadura no significa hacerle daño a ella.'],
 ['c2','El collar de hielo',30,65,'Chemi puede usar hielo para debilitar los ataques y proteger a todos. Rocket puede interceptar ataques individuales; Fresita puede sanar.'],
 ['c3','La mirada de AntiChemi',70,17,'Detrás de la furia hay tristeza. Chemi decide que, cuando caiga la barrera, no levantará otra vez su arma.']]}
];
const fresh=()=>({room:0,stage:'explore',seen:[],battle:null,checkpoint:1,talkStep:0,endStep:0,finished:false});
let s=fresh();
const allKeys=new Set(scenes.flatMap(sc=>sc.spots.map(p=>p[0])));
try{const v=JSON.parse(localStorage.getItem(KEY)||'null');if(v&&Number.isInteger(v.room)&&v.room>=0&&v.room<3&&['explore','battle','talk','end'].includes(v.stage))s={...fresh(),...v,seen:Array.isArray(v.seen)?[...new Set(v.seen.filter(x=>allKeys.has(x)))]:[],checkpoint:v.checkpoint===2?2:1,talkStep:Math.max(0,Math.min(3,Number.isInteger(v.talkStep)?v.talkStep:0)),endStep:v.endStep===1?1:0,finished:v.finished===true};}catch{}
function save(){try{localStorage.setItem(KEY,JSON.stringify(s));}catch{}}
const asset=n=>window.C20_ASSETS?.[n]||'../assets/escenarios/c20-'+n+'.webp?v=1';
function setImage(id,n,alt){const e=$(id);e.src=asset(n);e.alt=alt;const box=e.closest('.scene');if(box){const update=()=>{if(e.naturalWidth&&e.naturalHeight)box.style.aspectRatio=e.naturalWidth+'/'+e.naturalHeight;};e.onload=update;if(e.complete)update();}}
const audio=$('audio');audio.volume=C20.volume;let musicOn=false,track='explore',local={explore:null,battle:null},audioVersion=0;
function musicUrl(){return local[track]||'../assets/musica/'+C20[track];}
function playMusic(){const v=++audioVersion;audio.play().then(()=>{if(v===audioVersion)$('musicStatus').textContent='';}).catch(()=>{if(v===audioVersion&&musicOn)$('musicStatus').textContent=DEMO?'Elige una canción en el control de prueba.':'Archivo de música no disponible. Puedes seguir jugando.';});}
function setTrack(next){if(track===next)return;track=next;audioVersion++;audio.pause();audio.src=musicUrl();if(musicOn)playMusic();}
$('music').onclick=()=>{musicOn=!musicOn;$('music').textContent=musicOn?'♫ Silenciar música':'♫ Activar música';$('music').setAttribute('aria-pressed',String(musicOn));if(musicOn){if(!audio.getAttribute('src'))audio.src=musicUrl();playMusic();}else{audioVersion++;audio.pause();$('musicStatus').textContent='';}};
for(const [id,k] of [['localExplore','explore'],['localBattle','battle']])$(id).onchange=e=>{const f=e.target.files[0];if(!f)return;if(local[k])URL.revokeObjectURL(local[k]);local[k]=URL.createObjectURL(f);if(track===k){audioVersion++;audio.pause();audio.src=musicUrl();if(musicOn)playMusic();}};
const missing=i=>scenes[i].spots.filter(p=>!s.seen.includes(p[0])),ready=i=>!missing(i).length,allReady=()=>scenes.every((_,i)=>ready(i));
function view(id){for(const k of ['explore','battle','talk','end'])$(k).hidden=k!==id;$('journal').hidden=true;$('journalBtn').setAttribute('aria-expanded','false');setTrack(id==='battle'?'battle':'explore');}
function route(part){const host=$('route');host.replaceChildren();[...scenes.map(sc=>sc.short),'Comprensión','Alianza'].forEach((name,i)=>{const t=document.createElement('span');t.textContent=name;t.className=i===part?'active':i<part?'done':'';host.append(t);});}
function buildSpots(sc){const host=$('hotspots');host.replaceChildren();for(const [key,name,x,y,line] of sc.spots){const b=document.createElement('button'),ic=document.createElement('span');b.className='hot'+(s.seen.includes(key)?' seen':'');b.style.left=x+'%';b.style.top=y+'%';b.title=name;b.setAttribute('aria-label',name);b.setAttribute('aria-pressed',String(s.seen.includes(key)));ic.textContent=s.seen.includes(key)?'✓':'✧';b.append(ic);b.onclick=()=>{if(!s.seen.includes(key)){s.seen.push(key);save();}b.classList.add('seen');b.setAttribute('aria-pressed','true');ic.textContent='✓';$('speaker').textContent=name;$('dialogue').textContent=line;gate();};host.append(b);}}
function gate(){const n=missing(s.room).length,total=scenes[s.room].spots.length;$('clueCount').textContent='Pistas: '+(total-n)+'/'+total+' · '+(n?'Faltan '+n:'¡Todas descubiertas!');$('clueCount').classList.toggle('complete',!n);$('next').disabled=!!n;}
function showRoom(){stopEnemy();s.stage='explore';save();view('explore');route(s.room);const sc=scenes[s.room];$('sceneNum').textContent='ESCENA '+(s.room+1)+' DE 3';$('sceneName').textContent=sc.name;setImage('sceneImage',sc.img,sc.name);$('speaker').textContent=sc.speaker;$('dialogue').textContent=sc.intro;$('back').disabled=s.room===0;$('next').textContent=s.room===2?'Enfrentar a AntiChemi →':'Continuar →';buildSpots(sc);gate();}
$('back').onclick=()=>{if(s.room>0){s.room--;showRoom();}};
$('next').onclick=()=>{if(!ready(s.room))return;if(s.room<2){s.room++;showRoom();}else if(allReady())showBattle();};
const cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const TEAM=[
 {id:'chemi',name:'Chemi',symbol:'❄',maxHP:95,maxEN:6,moves:[
  {id:'ice',name:'Cristal de hielo',desc:'24 de daño a la armadura.',cost:1},
  {id:'shield',name:'Escudo glacial',desc:'Reduce un 55% del daño al equipo.',cost:2},
  {id:'freeze',name:'Congelar sombra',desc:'14 de daño a la armadura; debilita el próximo ataque un 45%.',cost:2},
  {id:'strike',name:'Pulso de hielo',desc:'15 de daño a la armadura y +1 EN.',gain:1},
  {id:'guard',name:'Defender',desc:'Reduce a la mitad el daño recibido; +1 EN.',gain:1}],peace:[
  {id:'listen',name:'Escuchar su dolor',desc:'La haces sentir escuchada. +22 confianza la primera vez; luego +8.',gain:1,kind:true},
  {id:'remember',name:'Recordar lo que perdió',desc:'Reconoce su historia sin juzgarla. +24 confianza la primera vez; luego +8.',cost:1,kind:true},
  {id:'promise',name:'Ofrecerle compañía',desc:'No tiene que luchar sola. +20 confianza la primera vez; luego +8.',cost:1,kind:true},
  {id:'shield',name:'Escudo glacial',desc:'Protege al equipo sin contraatacar.',cost:2},
  {id:'guard',name:'Defender',desc:'Reduce a la mitad el daño recibido; +1 EN.',gain:1}]},
 {id:'fresita',name:'Fresita',symbol:'🐾',maxHP:72,maxEN:5,moves:[
  {id:'scratch',name:'Zarpazo a la sombra',desc:'13 de daño a la coraza; +1 EN.',gain:1},
  {id:'purr',name:'Ronroneo sanador',desc:'Recupera 16 PV a todos; despierta agotados.',cost:2},
  {id:'distract',name:'Distracción',desc:'10 de daño; reduce 30% el ataque.',cost:1},
  {id:'guard',name:'Defender',desc:'Mitad de daño y +1 EN.',gain:1}],peace:[
  {id:'nuzzle',name:'Acurrucarse junto a ella',desc:'Fresita le muestra afecto. +15 confianza; luego +5.',gain:1,kind:true},
  {id:'purr',name:'Ronroneo sanador',desc:'Recupera 16 PV a todos; despierta agotados.',cost:2},
  {id:'calm',name:'Maullido tranquilo',desc:'Reduce 30% el ataque y añade 5 de confianza.',cost:1,kind:true},
  {id:'guard',name:'Defender',desc:'Mitad de daño y +1 EN.',gain:1}]},
 {id:'rocket',name:'Rocket',symbol:'🐕',maxHP:120,maxEN:5,moves:[
  {id:'charge',name:'Embestir la barrera',desc:'23 de daño a la barrera; +1 EN.',gain:1},
  {id:'protect',name:'Proteger',desc:'Intercepta ataques individuales con 45% menos daño; en área protege al equipo un 25%.',cost:1},
  {id:'encourage',name:'Ladrido de ánimo',desc:'16 de daño y cura 20 PV al aliado más débil.',cost:2},
  {id:'guard',name:'Defender',desc:'Mitad de daño y +1 EN.',gain:1}],peace:[
  {id:'paw',name:'Ofrecer su patita',desc:'Rocket se acerca sin miedo. +15 confianza; luego +5.',gain:1,kind:true},
  {id:'protect',name:'Proteger',desc:'Intercepta ataques individuales; reduce el daño en área.',cost:1},
  {id:'comfort',name:'Acompañar en silencio',desc:'Cura 20 PV al aliado más débil y suma 5 confianza.',cost:2,kind:true},
  {id:'guard',name:'Defender',desc:'Mitad de daño y +1 EN.',gain:1}]}
];
let g=null,enemyTimer=null;
const live=b=>b.party.some(p=>p.hp>0),movesFor=(i,b=g)=>b.phase===1?TEAM[i].moves:TEAM[i].peace;
function intentFor(b){const alive=b.party.map((p,i)=>p.hp>0?i:-1).filter(i=>i>=0),weak=alive.length?alive.reduce((a,i)=>b.party[i].hp/TEAM[i].maxHP<b.party[a].hp/TEAM[a].maxHP?i:a,alive[0]):-1,r=b.round,phase=b.phase,calm=phase===2?Math.max(.38,1-b.trust*.006):1;
 let targets,name,power;if(r%3===2){targets=alive;name=phase===1?'Tormenta de plumas':'Oleada de tristeza';power=phase===1?18:15;}
 else if(r%3===0){targets=weak<0?[]:[weak];name=phase===1?'Juicio de la sombra':'Recuerdo doloroso';power=phase===1?38:24;}
 else{const t=alive.includes(Math.floor((r-1)/3)%3)?Math.floor((r-1)/3)%3:alive[0];targets=t===undefined?[]:[t];name=phase===1?'Lanza del vacío':'Último reflejo';power=phase===1?30:20;}
 return {name,targets,power:Math.max(1,Math.round(power*calm))};}
function newBattle(phase=s.checkpoint,party=null){const b={phase,boss:phase===1?MAX_BARRIER:0,trust:0,gestures:[],round:1,turn:0,party:TEAM.map((t,i)=>({hp:party?Math.min(t.maxHP,party[i].hp+32):t.maxHP,en:party?Math.min(t.maxEN,party[i].en+2):t.maxEN,guard:false})),state:'party',shield:false,freeze:false,distract:false,protect:false,supportUsed:false,log:[],message:phase===1?'Chemi: «¡No voy a dejar que los lastimes! Vamos a romper esa barrera, no a ti».':'Chemi baja su arma. «Ya basta de luchar. Sé que algo te está haciendo daño. ¿Podemos hablar?»',intent:null};b.intent=intentFor(b);return b;}
function restoredBattle(v){if(!v||v.phase!==s.checkpoint||!Array.isArray(v.party)||v.party.length!==3||!Number.isInteger(v.round)||v.round<1||!['party','enemy','transition','peace','lose'].includes(v.state))return newBattle();
 const b={...newBattle(),...v,phase:s.checkpoint,boss:s.checkpoint===1?cl(Number(v.boss)||0,0,MAX_BARRIER):0,trust:cl(Number(v.trust)||0,0,100),party:TEAM.map((t,i)=>({hp:cl(Number(v.party[i]?.hp)||0,0,t.maxHP),en:cl(Number(v.party[i]?.en)||0,0,t.maxEN),guard:!!v.party[i]?.guard})),gestures:Array.isArray(v.gestures)?[...new Set(v.gestures.filter(x=>['listen','remember','promise','nuzzle','paw'].includes(x)))]:[],log:Array.isArray(v.log)?v.log.filter(x=>typeof x==='string').slice(-16):[],turn:Number.isInteger(v.turn)?cl(v.turn,0,3):0};
 if(!b.intent||!Array.isArray(b.intent.targets)||!b.intent.targets.every(i=>Number.isInteger(i)&&i>=0&&i<3)||!Number.isFinite(b.intent.power))b.intent=intentFor(b);
 if(b.phase===1&&b.boss===0)b.state='transition';else if(b.phase===2&&b.trust>=100&&b.gestures.includes('listen')&&b.gestures.includes('remember'))b.state='peace';else if(!live(b))b.state='lose';else if(!['party','enemy'].includes(b.state))return newBattle();
 if(b.state==='party'){while(b.turn<3&&b.party[b.turn].hp<=0)b.turn++;if(b.turn>=3)b.state='enemy';}return b;}
function stopEnemy(){if(enemyTimer!==null){clearTimeout(enemyTimer);enemyTimer=null;}}
function saveBattle(){s.battle=g;save();}
function log(line){g.message=line;g.log.push(line);g.log=g.log.slice(-16);}
function showBattle(){if(s.room!==2||!allReady())return;stopEnemy();s.stage='battle';g=restoredBattle(s.battle);saveBattle();view('battle');paintBattle();$('battle').scrollIntoView({block:'start',behavior:'smooth'});if(g.state==='enemy')scheduleEnemy();}
function paintBattle(){route(g.phase===1?2:3);setImage('bossArt',g.phase===1?'maxima':'dolor',g.phase===1?'AntiChemi Máxima ante el equipo':'AntiChemi arrodillada, con las alas caídas');$('enemyPortrait').src=asset(g.phase===1?'perfil-maxima':'perfil-dolor');$('stageFx').replaceChildren();renderBattle();}
function renderBattle(){if(!g)return;const peace=g.phase===2;
 $('phaseLabel').textContent=peace?'FASE 2 DE 2 · GANAR SU CONFIANZA':'FASE 1 DE 2 · ROMPER LA ARMADURA';$('bossTitle').textContent=peace?'El dolor de AntiChemi':'AntiChemi Máxima';$('enemyName').textContent=peace?'Armadura disuelta':'Armadura del vacío';$('bossHP').textContent=g.boss+' / '+MAX_BARRIER;$('bossBar').style.width=(100*g.boss/MAX_BARRIER)+'%';$('enemyHud').classList.toggle('peaceful',peace);$('trustWrap').hidden=!peace;$('trustValue').textContent=g.trust+' / 100';$('trustBar').style.width=g.trust+'%';
 const a=g.intent,target=a.targets.length===3?'todo el equipo':a.targets.map(i=>TEAM[i].name).join(' y ');
 $('enemyIntent').textContent=g.state==='transition'?'La armadura se ha roto. Es momento de bajar las armas.':g.state==='peace'?'Su corazón está dispuesto a escucharte.':g.state==='lose'?'El equipo necesita recuperarse.':('Próximo: '+a.name+' · '+target+' · '+a.power+' de daño base'+(peace?' (disminuye con la confianza)':''));
 $('supportName').textContent='♡ '+(peace?'Recuerdo del cariño':'Fuerza del equipo');$('supportText').textContent=g.supportUsed?'Ayuda utilizada':'Una vez por fase · +24 PV y +2 EN al equipo';$('supportBtn').disabled=g.state!=='party'||g.supportUsed;
 const party=$('party');party.replaceChildren();TEAM.forEach((t,i)=>{const p=g.party[i],div=document.createElement('article'),data=document.createElement('div'),name=document.createElement('strong'),portrait=document.createElement('img'),state=document.createElement('small');div.className='party-card'+(g.state==='party'&&g.turn===i?' active':'')+(p.hp<=0?' exhausted':'');data.className='party-data';name.className='party-name';name.textContent=t.name;portrait.className='party-portrait';portrait.src=asset('perfil-'+t.id);portrait.alt='Rostro de '+t.name;div.append(portrait,data);data.append(name);
 for(const [label,n,max,energy] of [['PV',p.hp,t.maxHP,false],['EN',p.en,t.maxEN,true]]){const stat=document.createElement('div'),txt=document.createElement('span'),val=document.createElement('strong'),meter=document.createElement('div'),bar=document.createElement('div');stat.className='party-stat';txt.textContent=label;val.textContent=n+'/'+max;stat.append(txt,val);meter.className='party-meter'+(energy?' energy':'');bar.style.width=(100*n/max)+'%';if(!energy&&n<=max*.25)bar.className='low';meter.append(bar);data.append(stat,meter);}
 state.className='party-state';state.textContent=p.hp<=0?(i===2?'Agotado':'Agotada'):p.guard?'Defendiendo':i===2&&g.protect?'Protegiendo':g.state==='party'&&g.turn===i?'Tu turno':'Listo';data.append(state);party.append(div);});
 $('stageTurn').textContent=g.state==='party'?'Turno de '+TEAM[g.turn].name:g.state==='enemy'?'Turno de AntiChemi':g.state==='transition'?'Armadura rota':g.state==='peace'?'La sombra se disuelve':'El equipo descansa';
 $('roundLabel').textContent='RONDA '+g.round;const ord=$('turnOrder');ord.replaceChildren();[...TEAM.map(t=>t.name),'AntiChemi'].forEach((n,i)=>{const el=document.createElement('span');el.textContent=n;el.className=(g.state==='party'&&i===g.turn)||(g.state==='enemy'&&i===3)?'now':g.state==='party'&&i<g.turn||g.state==='enemy'&&i<3?'done':'';ord.append(el);});
 const act=$('actions');act.replaceChildren();$('enemyContinue').hidden=g.state!=='enemy';$('retryFight').hidden=g.state!=='lose';$('victoryNext').hidden=!['transition','peace'].includes(g.state);$('victoryNext').textContent=g.state==='transition'?'Acercarse sin atacar →':'Hablar con AntiChemi →';
 if(g.state==='party'){const t=TEAM[g.turn],p=g.party[g.turn];$('turnName').textContent='Turno de '+t.name;$('turnHint').textContent=peace?'Elige un gesto de cariño o protección. Energía: '+p.en+'/'+t.maxEN+'.':'Elige una acción. Energía: '+p.en+'/'+t.maxEN+'.';for(const m of movesFor(g.turn)){const b=document.createElement('button'),title=document.createElement('strong'),desc=document.createElement('span'),cost=document.createElement('small');b.className='move'+(m.kind?' affection':'');title.textContent=m.name;desc.textContent=m.desc;cost.textContent=m.cost?'⚡ '+m.cost+' energía':'+1 energía';b.append(title,desc,cost);b.disabled=p.en<(m.cost||0);b.setAttribute('aria-label',m.name+' · '+m.desc);b.onclick=()=>action(m.id);act.append(b);}}
 else{$('turnName').textContent=g.state==='enemy'?'Turno de AntiChemi':g.state==='transition'?'¡Armadura rota!':g.state==='peace'?'¡Confianza recuperada!':'¡Aún podemos lograrlo!';$('turnHint').textContent=g.state==='enemy'?'La amenaza anunciada está a punto de resolverse.':g.state==='transition'?'Chemi no hará más daño. Empieza la fase del cariño y recupera parte de sus fuerzas.':g.state==='peace'?'No ha sido una derrota: AntiChemi por fin quiere escuchar.':'Puedes repetir esta fase sin perder las pistas ni el otro combate.';}
 $('battleHelp').textContent=peace?'El afecto reduce sus ataques. Chemi debe escuchar su dolor y recordar lo que perdió, además de llenar la barra de confianza. No hay ataques ofensivos en esta fase.':'Rompe los 185 puntos de la armadura espectral. Ataca la sombra, no a AntiChemi. Usa los turnos de protección y sanación para resistir.';
 $('battleStatus').textContent=g.message;const logs=$('logs');logs.replaceChildren();for(const line of [...g.log].reverse()){const p=document.createElement('p');p.textContent=line;logs.append(p);}
}
function heal(i,n){const p=g.party[i],prev=p.hp;p.hp=Math.min(TEAM[i].maxHP,p.hp+n);return p.hp-prev;}
function hurt(n){const before=g.boss;g.boss=Math.max(0,g.boss-n);return before-g.boss;}
function affection(id,n,small){const before=g.trust,used=g.gestures.includes(id);if(!used)g.gestures.push(id);g.trust=cl(g.trust+(used?small:n),0,100);return g.trust-before;}
function weakAlly(){return g.party.reduce((a,p,i)=>p.hp/TEAM[i].maxHP<g.party[a].hp/TEAM[a].maxHP?i:a,0);}
function action(id){if(s.stage!=='battle'||g?.state!=='party')return;const i=g.turn,p=g.party[i],t=TEAM[i],m=movesFor(i).find(a=>a.id===id);if(!m||p.hp<=0||p.en<(m.cost||0))return;p.en=cl(p.en-(m.cost||0)+(m.gain||0),0,t.maxEN);const bh=g.boss,bt=g.trust,prev=g.party.map(p=>p.hp);let line=t.name+' usa '+m.name+'.';
 switch(id){case 'ice':line+=' −'+hurt(24)+' de armadura.';break;case 'strike':line+=' −'+hurt(15)+' de armadura.';break;case 'freeze':g.freeze=true;line+=' −'+hurt(14)+' de armadura y debilita el ataque.';break;case 'shield':g.shield=true;line+=' Protege a los tres.';break;case 'scratch':line+=' −'+hurt(13)+' de armadura.';break;case 'distract':g.distract=true;line+=' −'+hurt(10)+' de armadura y distrae a AntiChemi.';break;case 'charge':line+=' −'+hurt(23)+' de armadura.';break;case 'purr':line+=' Recupera '+g.party.reduce((a,_,j)=>a+heal(j,16),0)+' PV en total.';break;case 'protect':g.protect=true;line+=' Rocket cubre al equipo.';break;case 'encourage':{const j=weakAlly();line+=' −'+hurt(16)+' de armadura; '+TEAM[j].name+' recupera '+heal(j,20)+' PV.';break;}case 'guard':p.guard=true;line+=' Se prepara para el ataque.';break;
 case 'listen':line='Chemi: «No puedo cambiar lo que pasó, pero sí puedo escucharte». +'+affection(id,22,8)+' confianza.';break;
 case 'remember':line='Chemi: «Perdiste algo muy importante. No voy a decirte que lo olvides». +'+affection(id,24,8)+' confianza.';break;
 case 'promise':line='Chemi: «No tienes por qué cargar con todo tú sola». +'+affection(id,20,8)+' confianza.';break;
 case 'nuzzle':line='Fresita se acurruca a su lado, sin miedo. +'+affection(id,15,5)+' confianza.';break;
 case 'paw':line='Rocket le ofrece su patita y mueve la cola. +'+affection(id,15,5)+' confianza.';break;
 case 'calm':g.distract=true;g.trust=cl(g.trust+5,0,100);line='Fresita maúlla suavemente. La sombra se debilita. +'+(g.trust-bt)+' confianza.';break;
 case 'comfort':{g.trust=cl(g.trust+5,0,100);const j=weakAlly();line='Rocket permanece a su lado. +'+(g.trust-bt)+' confianza; '+TEAM[j].name+' recupera '+heal(j,20)+' PV.';break;}
 }
 log(line);
 if(g.phase===1&&g.boss===0){g.state='transition';log('La armadura se rompe. AntiChemi cae de rodillas, aferrada a una foto quemada. Chemi baja el arma.');}
 else if(g.phase===2&&g.trust>=100&&g.gestures.includes('listen')&&g.gestures.includes('remember')){g.state='peace';log('AntiChemi: «¿De verdad… no vas a abandonarme?» Sus alas dejan de temblar.');}
 else {let next=i+1;while(next<3&&g.party[next].hp<=0)next++;g.turn=next;if(next>=3)g.state='enemy';}
 saveBattle();renderBattle();if(bh>g.boss){projectile(i,3,t.symbol);floatAt(3,'−'+(bh-g.boss));}if(g.trust>bt){projectile(i,3,'♡',true);floatAt(3,'+'+(g.trust-bt)+' ♡','heart');}for(let j=0;j<3;j++)if(g.party[j].hp>prev[j])floatAt(j,'+'+(g.party[j].hp-prev[j]),'heal');if(g.state==='enemy')scheduleEnemy();
}
const points=()=>g.phase===1?[[25,68],[38,83],[13,72],[72,35]]:[[26,65],[42,76],[14,50],[75,36]];
function fxEl(cls,i,text=''){const e=document.createElement('div'),host=$('stageFx'),p=points()[i];e.className=cls;e.style.left=p[0]+'%';e.style.top=p[1]+'%';if(text)e.textContent=text;e.addEventListener('animationend',()=>{if(e.parentNode)e.remove();});if(host.children.length>24)host.replaceChildren();host.append(e);return e;}
function floatAt(i,text,extra=''){fxEl('fx-float '+extra,i,text);}
function projectile(from,to,symbol,heart=false){const e=fxEl('fx-projectile'+(heart?' heart':''),from,symbol),p=points()[to];e.style.setProperty('--to-x',p[0]+'%');e.style.setProperty('--to-y',p[1]+'%');}
function scheduleEnemy(){stopEnemy();enemyTimer=setTimeout(resolveEnemy,950);}
function resolveEnemy(){stopEnemy();if(g?.state!=='enemy')return;const a=g.intent,active=a.targets.filter(i=>g.party[i].hp>0),targets=active.length?active:[g.party.findIndex(p=>p.hp>0)].filter(i=>i>=0),before=g.party.map(p=>p.hp);const protection=g.protect&&g.party[2].hp>0;let parts=[];
 for(const orig of targets){const target=protection&&targets.length===1?2:orig;let n=a.power;if(g.phase===2)n=Math.min(n,Math.max(1,Math.round((a.name==='Oleada de tristeza'?15:a.name==='Recuerdo doloroso'?24:20)*Math.max(.38,1-g.trust*.006))));if(g.shield)n*=.45;if(g.freeze)n*=.55;if(g.distract)n*=.7;if(protection)n*=targets.length===1?.55:.75;if(g.party[target].guard)n*=.5;n=Math.max(1,Math.round(n));g.party[target].hp=Math.max(0,g.party[target].hp-n);parts.push(TEAM[target].name+' −'+(before[target]-g.party[target].hp)+' PV');}
 log(a.name+': '+parts.join(' · ')+'.');g.party.forEach(p=>p.guard=false);g.shield=g.freeze=g.distract=g.protect=false;if(!live(g)){g.state='lose';log('El equipo está agotado. Tomad aire y volved a intentarlo.');}else{g.round++;g.turn=g.party.findIndex(p=>p.hp>0);g.state='party';g.intent=intentFor(g);}saveBattle();renderBattle();for(let i=0;i<3;i++)if(before[i]>g.party[i].hp){projectile(3,i,'✦');floatAt(i,'−'+(before[i]-g.party[i].hp),'enemy-dmg');}}
$('enemyContinue').onclick=resolveEnemy;
$('supportBtn').onclick=()=>{if(g?.state!=='party'||g.supportUsed)return;g.supportUsed=true;let n=0;g.party.forEach((p,i)=>{n+=heal(i,24);p.en=Math.min(TEAM[i].maxEN,p.en+2);});log('El vínculo del equipo les devuelve '+n+' PV y hasta 2 EN.');saveBattle();renderBattle();for(let i=0;i<3;i++)floatAt(i,'♡','heal');};
$('retryFight').onclick=()=>{if(g?.state!=='lose')return;g=newBattle(s.checkpoint);saveBattle();paintBattle();};
$('victoryNext').onclick=()=>{if(g?.state==='transition'){s.checkpoint=2;g=newBattle(2,g.party);saveBattle();paintBattle();}else if(g?.state==='peace'){s.talkStep=0;showTalk();}};
const talk=[
 {speaker:'AntiChemi',line:'«No entiendes lo que es despertar y que tu mundo ya no exista. Yo tenía a alguien… y ya no está. ¿Por qué tú mereces ser feliz y yo no?»',choices:['«Nunca deberías sentir tristeza. Olvida todo».','«Tu dolor importa. No puedo borrar lo que pasó, pero puedo quedarme contigo».','«Eso no me importa, solo dime dónde está Tigre».'],answer:1,reply:'«No necesitas tener las respuestas para escucharla. Reconoce primero lo que siente».'},
 {speaker:'AntiChemi',line:'Saca del bolsillo la fotografía quemada y la aprieta contra su pecho. No deja ver la parte que falta. «Tengo miedo de volver a perderlo todo. ¿Y si también me abandonas?»',choices:['«No necesito ver esa foto. Puedes guardarla. No tienes que demostrarme nada».','«Muéstrame quién está en la foto o no te ayudaré».','«Mejor no hables de eso».'],answer:0,reply:'«Su recuerdo le pertenece. Dale espacio para contarlo cuando quiera».'},
 {speaker:'Chemi',line:'AntiChemi levanta la mirada. Fresita se frota contra su falda y Rocket se sienta a su lado. Las alas se convierten en luces pequeñas. «¿Y qué hago ahora?»',choices:['«Vete del castillo y no vuelvas».','«Solo puedes venir si prometes no llorar nunca».','«Ven con nosotros. Podemos buscar a Tigre juntas, paso a paso. ¿Te puedo abrazar?»'],answer:2,reply:'«No tiene que estar bien para merecer compañía. Ofrécele caminar a tu lado».'}
];
function showTalk(){stopEnemy();s.stage='talk';save();view('talk');route(3);setImage('talkArt','dolor','AntiChemi escucha a Chemi');const q=talk[s.talkStep];const host=$('talkChoices');host.replaceChildren();$('talkFeedback').textContent='';
 if(!q){$('talkSpeaker').textContent='AntiChemi';$('talkLine').textContent='«Sí… por favor. No quiero seguir sola». La forma Máxima se disuelve y una pequeña mano se extiende hacia Chemi.';const b=document.createElement('button');b.className='gold wide';b.textContent='Abrazar a AntiChemi ♡';b.onclick=()=>{s.endStep=0;showEnd();};host.append(b);return;}
 $('talkSpeaker').textContent=q.speaker;$('talkLine').textContent=q.line;q.choices.forEach((line,i)=>{const b=document.createElement('button');b.textContent=line;b.onclick=()=>{if(i!==q.answer){$('talkFeedback').textContent=q.reply;return;}s.talkStep++;save();showTalk();};host.append(b);});}
function endLine(who,line){const p=document.createElement('p'),a=document.createElement('strong');a.className='speaker';a.textContent=who;p.append(a,document.createTextNode(' — '+line));$('endDialog').append(p);}
function showEnd(){stopEnemy();s.stage='end';save();view('end');route(4);const last=s.endStep===1;$('endKicker').textContent=last?'UNA NUEVA COMPAÑERA':'LA SOMBRA YA NO ESTÁ SOLA';$('endTitle').textContent=last?'El rastro de Tigre':'Dos corazones, una misma esperanza';setImage('endArt',last?'busqueda':'abrazo',last?'Chemi y AntiChemi buscan a Tigre con Rocket y Fresita':'Chemi y AntiChemi se abrazan');$('endDialog').replaceChildren();
 if(!last){endLine('Narrador','Chemi la abraza. Las alas de sombra se apagan como estrellas al amanecer. AntiChemi llora por todo lo perdido, sin tener que esconderse.');endLine('AntiChemi','«Gracias… Pensé que si destruía tu felicidad, dejaría de dolerme la mía. Perdón por lo que hice».');endLine('Chemi','«Lo que hiciste nos lastimó. Pero hoy puedes elegir algo diferente. Ven, vamos a encontrar a Tigre juntas».');}
 else{endLine('AntiChemi','«Vi que llevaron a una gatita hacia las habitaciones del fondo. Creo que sé por dónde ir».');endLine('Narrador','Los cuatro recorren el castillo. Rocket sigue un rastro; Fresita maúlla frente a una puerta cerrada, desde la que llega un sonido muy leve.');endLine('Chemi','«Tigre… estamos cada vez más cerca. Mañana abriremos esta puerta».');}
 $('alliance').hidden=false;$('reward').hidden=!last;$('endNext').hidden=last;$('return').hidden=!last||DEMO;$('replayDemo').hidden=!last||!DEMO;
 if(last){s.finished=true;save();if(!DEMO){try{finish(29);localStorage.setItem('miau-antichemi-aliada-v1','true');localStorage.setItem('miau-rastro-tigre-v1','true');}catch{}}}}
$('endNext').onclick=()=>{if(s.stage!=='end'||s.endStep===1)return;s.endStep=1;showEnd();};
function renderJournal(){const host=$('entries');host.replaceChildren();let count=0;for(const sc of scenes)for(const p of sc.spots)if(s.seen.includes(p[0])){count++;const d=document.createElement('div'),h=document.createElement('strong'),line=document.createElement('p');d.className='entry';h.textContent=p[1];line.textContent=p[4];d.append(h,line);host.append(d);}if(s.checkpoint===2){const d=document.createElement('div');d.className='entry';d.textContent='La armadura de AntiChemi se ha roto. El cariño es el camino.';host.append(d);}if(s.stage==='end'){const d=document.createElement('div');d.className='entry';d.textContent='AntiChemi se une a la búsqueda de Tigre.';host.append(d);}if(!count)host.textContent='Todavía no hay descubrimientos.';}
$('journalBtn').onclick=()=>{if($('journal').hidden){renderJournal();$('journal').hidden=false;$('journalBtn').setAttribute('aria-expanded','true');$('journal').scrollIntoView({behavior:'smooth',block:'nearest'});}else{$('journal').hidden=true;$('journalBtn').setAttribute('aria-expanded','false');}};$('closeJournal').onclick=()=>{$('journal').hidden=true;$('journalBtn').setAttribute('aria-expanded','false');};
$('hint').onclick=()=>{if(s.stage==='explore'){$('speaker').textContent='Pista';$('dialogue').textContent=ready(s.room)?'Todas las pistas descubiertas. Puedes continuar.':'Investiga: '+missing(s.room).map(p=>p[1]).join(', ')+'.';}else if(s.stage==='battle'){$('battleStatus').textContent=g.phase===1?'Ataca la armadura con hielo y embestidas. Fresita cura, Rocket protege y Chemi puede reducir el daño.':'Escucha y recuerda al menos una vez con Chemi. Los gestos diferentes dan más confianza; protege a tus amigos mientras la recuperas.';}else if(s.stage==='talk')$('talkFeedback').textContent='Reconoce su dolor, respeta sus recuerdos y ofrécele compañía sin condiciones.';else $('journalBtn').click();};
function restart(ask=true){if(ask&&!confirm('¿Reiniciar solo el capítulo 20?'))return;stopEnemy();s=fresh();g=null;save();if(!DEMO){try{localStorage.removeItem('miau-antichemi-aliada-v1');localStorage.removeItem('miau-rastro-tigre-v1');localStorage.setItem('miau-completed-v3',JSON.stringify(completed().filter(n=>n!==29)));}catch{}}showRoom();window.scrollTo({top:0,behavior:'smooth'});}
$('reset').onclick=()=>restart(true);$('replayDemo').onclick=()=>restart(false);
if(DEMO){$('calendar').hidden=true;$('demoMusic').hidden=false;}else if(!available(29)||!GAME.published.includes(29)){$('locked').hidden=false;return;}
$('level').hidden=false;
for(let i=0;i<scenes.length;i++){if((i<s.room||s.stage!=='explore')&&!ready(i)){s.room=i;s.stage='explore';s.battle=null;s.checkpoint=1;s.finished=false;s.talkStep=0;s.endStep=0;break;}}
if(s.stage==='battle'&&s.room!==2)s.stage='explore';
if(['talk','end'].includes(s.stage)&&s.checkpoint!==2){s.stage='explore';s.room=2;}
if(s.stage==='end')showEnd();else if(s.stage==='talk')showTalk();else if(s.stage==='battle')showBattle();else showRoom();
})();
