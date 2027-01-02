// Capítulo XXI · RPG original por turnos. Cada héroe tiene exactamente 4 habilidades.
const C21={explore:'corazon-final-exploracion.mp3',battle:'corazon-final-batalla.mp3',ending:'corazon-final-revelacion.mp3',video:'ataque-final-enmascarado.mp4'};
const C21RPG=(()=>{
const TEAM=[
{id:'chemi',name:'Chemi',symbol:'❄',maxHP:125,maxEN:10,color:'#9ad9ff',moves:[
{id:'ice',name:'Cristal de hielo',desc:'28 daño · recupera 2 EN.',gain:2,damage:28},
{id:'blizzard',name:'Ventisca real',desc:'60 de daño a la máscara.',cost:4,damage:60},
{id:'wall',name:'Muro glacial',desc:'Reduce un 42% el próximo daño a todo el equipo.',cost:3,wall:true},
{id:'crystal',name:'Cristal restaurador',desc:'Cura 48 PV al aliado vivo más herido.',cost:3,healWeak:48}]},
{id:'fresita',name:'Fresita',symbol:'♡',maxHP:105,maxEN:10,color:'#ffcae2',moves:[
{id:'scratch',name:'Zarpazo lunar',desc:'22 daño · recupera 2 EN.',gain:2,damage:22},
{id:'purr',name:'Ronroneo sanador',desc:'Cura 43 PV a cada compañero vivo.',cost:4,healAll:43},
{id:'revive',name:'Luz de vida',desc:'Resucita al aliado caído con el 55% de sus PV y 3 EN.',cost:5,revive:true},
{id:'warmth',name:'Vínculo cálido',desc:'+22 PV a todos y +2 EN a los otros aliados vivos.',cost:3,healAll:22,energizeAll:2}]},
{id:'tigre',name:'Tigre',symbol:'✧',maxHP:115,maxEN:10,color:'#f4b86d',moves:[
{id:'claw',name:'Garra veloz',desc:'27 daño · recupera 2 EN.',gain:2,damage:27},
{id:'double',name:'Doble zarpazo',desc:'61 de daño a la máscara.',cost:4,damage:61},
{id:'dodge',name:'Danza ágil',desc:'32 daño; Tigre esquiva el 65% del próximo golpe.',cost:2,damage:32,dodge:true},
{id:'mark',name:'Marca del cazador',desc:'18 daño. Los próximos 4 golpes hacen un 35% más.',cost:3,damage:18,mark:4}]},
{id:'rocket',name:'Rocket',symbol:'◆',maxHP:175,maxEN:10,color:'#f1d3a0',moves:[
{id:'charge',name:'Embestida leal',desc:'32 daño · recupera 2 EN.',gain:2,damage:32},
{id:'bite',name:'Colmillo guardián',desc:'56 daño y Rocket recupera 18 PV.',cost:4,damage:56,healSelf:18},
{id:'guard',name:'Escudo de manada',desc:'30% menos daño al equipo; Rocket absorbe 55% de los golpes dirigidos a otros (no los de área).',cost:3,guard:true},
{id:'howl',name:'Aullido de valor',desc:'18 daño; debilita un 30% el siguiente ataque enemigo.',cost:2,damage:18,weak:true}]},
{id:'anti',name:'AntiChemi',symbol:'☾',maxHP:125,maxEN:10,color:'#c69cf5',moves:[
{id:'shadow',name:'Corte sombrío',desc:'31 daño · recupera 2 EN.',gain:2,damage:31},
{id:'eclipse',name:'Eclipse púrpura',desc:'68 de daño a la máscara.',cost:4,damage:68},
{id:'break',name:'Romper hechizo',desc:'Elimina el escudo espectral y luego hace 36 daño.',cost:3,damage:36,breakWard:true},
{id:'nexus',name:'Nexo umbrío',desc:'30 daño y +3 EN al otro aliado vivo con menos energía.',cost:3,damage:30,energyWeak:3}]}
];
const PHASES=[
{title:'El Enmascarado',sub:'La primera grieta',hp:560,art:'fase-1',intro:'La máscara se ríe del equipo. Su armadura parece invulnerable.',clear:'Una primera grieta cruza el marfil. Joaquín consigue recuperar el control unos segundos y restaura a todo el equipo.',attacks:[{name:'Doble filo de sombra',kind:'pair',targets:[0,2],power:49},{name:'Lluvia de estrellas rotas',kind:'all',power:34},{name:'Garra del vacío',kind:'focus',power:82}]},
{title:'El Enmascarado · Espejos',sub:'La prisión de los reflejos',hp:720,art:'fase-2',intro:'La máscara fragmenta las ilusiones. Sus reflejos pueden secuestrar la energía y levantar barreras.',clear:'Una segunda grieta alcanza los ojos del kitsune. Joaquín logra sanar las heridas y devuelve toda la energía al equipo.',attacks:[{name:'Espejos cruzados',kind:'pair',targets:[1,4],power:58,drain:1},{name:'Lluvia de cristales',kind:'all',power:40},{name:'Sello del reflejo',kind:'focus',power:93,ward:65},{name:'Ruptura de luz',kind:'all',power:45}]},
{title:'El Enmascarado · Abismo',sub:'La tormenta de la máscara',hp:810,art:'fase-3',intro:'La máscara extiende raíces espectrales; el control de Joaquín se debilita. Hay que coordinarse.',clear:'La tercera grieta deja escapar una luz morada. Joaquín extiende una mano y devuelve por completo la vida y energía de sus compañeros.',attacks:[{name:'Tormenta de fragmentos',kind:'all',power:49},{name:'Cadenas del abismo',kind:'pair',targets:[0,1],power:77},{name:'Pulso de desesperación',kind:'all',power:54,drain:1},{name:'Lanza espectral',kind:'focus',power:108,ward:82}]},
{title:'El Enmascarado · Forma final',sub:'El último eclipse',hp:850,art:'fase-4',intro:'El kitsune, a punto de romperse, desata todo su poder. Sus ataques se vuelven más fuertes con el paso de las rondas.',clear:'La máscara queda llena de grietas. Joaquín encuentra una última oportunidad para recuperar a todos por completo. Los cinco están listos para liberar su poder combinado.',attacks:[{name:'Colmillos del eclipse',kind:'pair',targets:[1,2],power:83},{name:'Réquiem de las sombras',kind:'all',power:53},{name:'Último rostro del vacío',kind:'focus',power:112,drain:2},{name:'Colapso de realidades',kind:'all',power:60,ward:82}]}
];
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v)), living=g=>g.party.map((p,i)=>p.hp>0?i:-1).filter(i=>i>=0);
function heal(g,i,n){let p=g.party[i];if(p.hp<=0)return 0;const old=p.hp;p.hp=Math.min(TEAM[i].maxHP,p.hp+n);return p.hp-old;}
function restoreAll(g){g.party=TEAM.map(t=>({hp:t.maxHP,en:t.maxEN}));g.wall=g.guard=g.weak=g.dodge=false;g.mark=0;}
function weakest(g,exclude=-1){return living(g).filter(i=>i!==exclude).sort((a,b)=>g.party[a].hp/TEAM[a].maxHP-g.party[b].hp/TEAM[b].maxHP||a-b)[0];}
function lowEnergy(g,exclude=-1){return living(g).filter(i=>i!==exclude).sort((a,b)=>g.party[a].en-g.party[b].en||a-b)[0];}
function chooseIntent(g){
 const ph=PHASES[g.phase],a=ph.attacks[(g.round-1)%ph.attacks.length],live=living(g);let targets=[];
 if(a.kind==='all')targets=live;
 if(a.kind==='pair'){for(const i of a.targets){let k=live.includes(i)&&!targets.includes(i)?i:live.filter(n=>!targets.includes(n)).sort((x,y)=>g.party[x].hp/TEAM[x].maxHP-g.party[y].hp/TEAM[y].maxHP)[0];if(k!==undefined)targets.push(k);}}
 if(a.kind==='focus'){const k=weakest(g);if(k!==undefined)targets=[k];}
 const rage=Math.min(38,Math.max(0,g.round-5)*(g.phase+3));return {...a,power:a.power+rage,targets,rage};
}
function newBattle(phase=0){
 const g={phase,round:1,turn:0,mode:'player',boss:PHASES[phase].hp,ward:phase===3?45:0,party:[],wall:false,guard:false,weak:false,dodge:false,mark:0,intent:null,message:PHASES[phase].intro,log:[],stats:{received:0,damage:0}};
 restoreAll(g);g.intent=chooseIntent(g);return g;
}
function note(g,line){g.message=line;g.log.push(line);if(g.log.length>22)g.log.shift();}
function canUse(g,idx,m){return g.mode==='player'&&g.turn===idx&&g.party[idx].hp>0&&g.party[idx].en>=(m.cost||0)&&(!m.revive||g.party.some(p=>p.hp===0));}
function addEN(g,i,n){if(g.party[i].hp>0)g.party[i].en=clamp(g.party[i].en+n,0,TEAM[i].maxEN);}
function hitBoss(g,damage,breakWard=false){
 let stripped=0;if(breakWard){stripped=g.ward;g.ward=0;}
 let hit=damage;if(g.mark>0){hit=Math.round(hit*1.35);g.mark--;}
 const absorb=Math.min(g.ward,hit);g.ward-=absorb;hit-=absorb;
 const old=g.boss;g.boss=Math.max(0,old-hit);g.stats.damage+=old-g.boss;return {damage:old-g.boss,absorb,stripped};
}
function perform(g,id){
 const i=g.turn,t=TEAM[i],m=t?.moves.find(x=>x.id===id);if(!m||!canUse(g,i,m))return null;
 const actor=g.party[i],events=[],parts=[];actor.en-=m.cost||0;if(m.gain)addEN(g,i,m.gain);
 if(m.damage){const h=hitBoss(g,m.damage,m.breakWard);if(h.stripped)parts.push('escudo disuelto');if(h.absorb)parts.push(h.absorb+' absorbidos');if(h.damage){parts.push('−'+h.damage+' PV al jefe');events.push({type:'damage',target:'boss',value:h.damage});}}
 if(m.healWeak){const k=weakest(g);const n=heal(g,k,m.healWeak);parts.push(TEAM[k].name+' +'+n+' PV');if(n)events.push({type:'heal',target:k,value:n});}
 if(m.healSelf){const n=heal(g,i,m.healSelf);parts.push('+'+n+' PV');if(n)events.push({type:'heal',target:i,value:n});}
 if(m.healAll){let total=0;for(const k of living(g)){const n=heal(g,k,m.healAll);total+=n;if(n)events.push({type:'heal',target:k,value:n});}parts.push('+'+total+' PV repartidos');}
 if(m.energizeAll){for(const k of living(g))if(k!==i)addEN(g,k,m.energizeAll);parts.push('energía para los aliados');}
 if(m.energyWeak){const k=lowEnergy(g,i);if(k!==undefined){addEN(g,k,m.energyWeak);parts.push(TEAM[k].name+' recupera energía');}}
 if(m.revive){const k=g.party.findIndex(p=>p.hp===0);if(k>=0){g.party[k].hp=Math.ceil(TEAM[k].maxHP*.55);g.party[k].en=3;events.push({type:'heal',target:k,value:g.party[k].hp});parts.push(TEAM[k].name+' vuelve al combate');}}
 if(m.wall){g.wall=true;parts.push('muro de hielo preparado');}
 if(m.guard){g.guard=true;parts.push('Rocket protege al equipo');}
 if(m.weak){g.weak=true;parts.push('ataque enemigo debilitado');}
 if(m.dodge){g.dodge=true;parts.push('Tigre se prepara para esquivar');}
 if(m.mark){g.mark=m.mark;parts.push('máscara marcada, 4 golpes potenciados');}
 note(g,t.name+' · '+m.name+' — '+(parts.join(' · ')||'¡Habilidad realizada!')+'.');
 if(g.boss<=0){g.mode='phaseClear';g.ward=0;restoreAll(g);note(g,PHASES[g.phase].clear+' ¡Todo el equipo recupera el 100% de PV y EN!');return {actor:i,move:m,events,clear:true};}
 do{g.turn++;}while(g.turn<TEAM.length&&g.party[g.turn].hp<=0);
 if(g.turn>=TEAM.length)g.mode='enemy';
 return {actor:i,move:m,events,clear:false};
}
function enemyTurn(g){
 if(g.mode!=='enemy')return null;
 const a=g.intent,damage=Array(5).fill(0),events=[],live=living(g);let targets=a.kind==='all'?live:[...a.targets.filter(i=>g.party[i].hp>0)];
 if(!targets.length&&live.length)targets=[weakest(g)];
 const common=(g.wall?.58:1)*(g.guard?.70:1)*(g.weak?.70:1);
 for(const k of targets){
  let d=Math.max(1,Math.round(a.power*common*(k===2&&g.dodge?.35:1)));
  if(g.guard&&a.kind!=='all'&&k!==3&&g.party[3].hp>0){const shifted=Math.round(d*.55);damage[3]+=shifted;d-=shifted;}
  damage[k]+=d;
 }
 for(let i=0;i<TEAM.length;i++)if(damage[i]){const got=Math.min(g.party[i].hp,damage[i]);g.party[i].hp=Math.max(0,g.party[i].hp-damage[i]);if(!g.party[i].hp)g.party[i].en=0;g.stats.received+=got;events.push({type:'enemy',target:i,value:got});}
 if(a.drain)for(const i of targets)if(g.party[i].hp>0)g.party[i].en=Math.max(0,g.party[i].en-a.drain);
 if(a.ward)g.ward=Math.max(g.ward,a.ward);
 g.wall=g.guard=g.weak=g.dodge=false;
 const rec=events.map(e=>TEAM[e.target].name+' −'+e.value).join(' · ');
 note(g,a.name+' — '+rec+(a.drain?' · pérdida de energía':'')+(a.ward?' · escudo +'+a.ward:'')+'.');
 if(living(g).length===0){g.mode='defeat';note(g,'El equipo ha caído. Puedes reintentar esta fase desde el principio, con todas tus fuerzas.');return {events,defeat:true};}
 for(const i of living(g))addEN(g,i,1);
 g.round++;g.turn=living(g)[0];g.intent=chooseIntent(g);g.mode='player';
 return {events,defeat:false};
}
function valid(g){return g&&Number.isInteger(g.phase)&&g.phase>=0&&g.phase<4&&Array.isArray(g.party)&&g.party.length===5&&g.party.every((p,i)=>Number.isFinite(p.hp)&&p.hp>=0&&p.hp<=TEAM[i].maxHP&&Number.isFinite(p.en)&&p.en>=0&&p.en<=TEAM[i].maxEN)&&Number.isInteger(g.round)&&g.round>=1&&Number.isInteger(g.turn)&&g.turn>=0&&g.turn<=5&&(g.mode!=='player'||g.turn<5&&g.party[g.turn].hp>0)&&['player','enemy','defeat','phaseClear'].includes(g.mode)&&Number.isFinite(g.boss)&&g.boss>=0&&g.boss<=PHASES[g.phase].hp&&Number.isFinite(g.ward)&&g.ward>=0&&g.intent&&Array.isArray(g.intent.targets)&&g.stats&&Number.isFinite(g.stats.damage)&&Array.isArray(g.log);}
return {TEAM,PHASES,newBattle,perform,enemyTurn,canUse,valid,living,weakest,lown:lowEnergy};
})();

(()=>{
'use strict';
const $=id=>document.getElementById(id),DEMO=window.__MIAU_DEMO__===true||location.protocol==='file:', KEY=(DEMO?'miau-preview-':'miau-level-')+'30-corazon-rpg-v3', OLDKEY=(DEMO?'miau-preview-':'miau-level-')+'30-corazon-final-v1';
const {TEAM,PHASES,newBattle,perform,enemyTurn,valid,canUse,living}=C21RPG;
const scenes=[
{name:'La última celda',img:'celda',speaker:'Rocket',intro:'Tras recorrer el castillo, Rocket se detiene ante una reja. ¡Reconoce el olor de Tigre! Tres sellos mantienen cerrada la puerta.', spots:[
['a','El sello de hielo',47,28,'Chemi toca el primer sello con su collar. El hielo se derrite y la primera cerradura cede.'],
['b','El sello de las sombras',76,37,'AntiChemi reconoce la magia de la máscara. Deshace el hechizo que mantiene cerrada la segunda cerradura.'],
['c','El sello de las huellas',52,76,'Fresita maúlla hacia el interior. Rocket empuja la última palanca con el hocico. ¡Ya se puede abrir la puerta!']]},
{name:'¡Tigre!',img:'rescate',speaker:'Chemi',intro:'«¡Tigre, mi bebita!» Chemi corre a abrazarla. Tigre estaba asustada, pero por fin vuelve a estar con Fresita. Los cinco están juntos.',spots:[
['d','Tigre',56,69,'Tigre se acurruca contra Chemi. Ha extrañado su compañía.'],
['e','Fresita',45,63,'Fresita se acerca a Tigre y las dos se reconocen. No tendrán que separarse otra vez.'],
['f','AntiChemi y Rocket',77,56,'AntiChemi sonríe al verlas juntas. Rocket encuentra el rastro del Enmascarado; su magia viene del salón del trono.']]},
{name:'El trono del Enmascarado',img:'trono',speaker:'Enmascarado',intro:'«Así que lograste reunirlas…» El hombre se levanta. Una voz extraña resuena detrás de su voz. Chemi se coloca delante de sus amigos.',spots:[
['g','La máscara',79,19,'Una máscara de kitsune de porcelana marfil, con dibujos morados y dorados. Su magia late como un corazón ajeno.'],
['h','La voz',83,48,'Por un instante la voz suena familiar. Después vuelve a deformarse. ¿Quién está realmente controlando este cuerpo?'],
['i','Los cinco juntos',28,69,'Chemi toma aire. Rocket, Fresita, Tigre y AntiChemi se preparan. No dejarán que el Enmascarado los separe.']]}
];
const finalLines=[
{k:'LA MÁSCARA',title:'La verdad detrás de las sombras',img:'revelacion',html:'<strong>Máscara</strong><p>«Yo soy quien ha creado todo este miedo. Necesitaba que os separaseis para mantener mi poder.»</p><strong>Chemi</strong><p>«Nuestro poder no era para hacerte daño a ti, Joaquín. Era para liberarte.»</p>'},
{k:'EL ENMASCARADO',title:'Joaquín',img:'revelacion',html:'<strong>Joaquín</strong><p>«Chemi… soy yo. Perdóname. La máscara me controlaba. Cada vez que intentaba detenerla, se aferraba más a mí.»</p><strong>Chemi</strong><p>«Ya terminó. Estamos juntos. Ya no tienes que luchar solo.»</p>'},
{k:'CINCO CORAZONES · UN HOGAR',title:'Por fin, todos juntos',img:'reunion',html:'<strong>AntiChemi</strong><p>«No puedo cambiar lo que perdí. Pero quizá sí pueda empezar de nuevo.»</p><p>Rocket se acerca moviendo la cola. Tigre y Fresita se acomodan junto a Chemi. El castillo deja de temblar. La máscara, inerte, ya no puede separarlos.</p><p>El amanecer trae una última promesa. Mañana todavía queda algo por celebrar…</p>'}
];
const fresh=()=>({room:0,seen:[],stage:'explore',battle:null,endStep:0,finished:false});
let s=fresh();try{const v=JSON.parse(localStorage.getItem(KEY)||'null');if(v&&['explore','battle','special','end'].includes(v.stage)){s={...fresh(),...v};s.room=Math.max(0,Math.min(2,Number(s.room)||0));s.seen=Array.isArray(s.seen)?s.seen.filter(k=>scenes.some(sc=>sc.spots.some(p=>p[0]===k))):[];s.endStep=Math.max(0,Math.min(2,Math.floor(+s.endStep||0)));if(s.stage==='battle'&&!valid(s.battle))s.battle=newBattle();}else{const old=JSON.parse(localStorage.getItem(OLDKEY)||'null');if(old&&Array.isArray(old.seen)){s.seen=old.seen.filter(k=>scenes.some(sc=>sc.spots.some(p=>p[0]===k)));s.room=Math.max(0,Math.min(2,Math.floor(+old.room||0)));if(old.stage!=='explore'&&scenes.every(sc=>sc.spots.every(p=>s.seen.includes(p[0])))){s.room=2;s.stage='battle';s.battle=newBattle();}}}}catch{}
let g=s.battle;
function save(){try{localStorage.setItem(KEY,JSON.stringify(s));}catch{}}
const asset=n=>window.C21_ASSETS?.[n]||'../assets/escenarios/c21-'+n+'.webp?v=3';
function setImage(id,n,alt){const e=$(id);e.src=asset(n);e.alt=alt;const box=e.parentElement;if(box&&box.classList.contains('scene')){const fit=()=>{if(e.naturalWidth&&e.naturalHeight)box.style.aspectRatio=e.naturalWidth+'/'+e.naturalHeight;};e.onload=fit;if(e.complete)fit();}}
const audio=$('audio'),local={};let track='explore',musicOn=false,audioSeq=0;audio.volume=.36;
function play(){let q=++audioSeq;audio.play().then(()=>{if(q===audioSeq)$('musicStatus').textContent='';}).catch(()=>{if(q===audioSeq&&musicOn)$('musicStatus').textContent=DEMO?'Puedes elegir tus canciones arriba.':'Música no disponible; puedes jugar en silencio.';});}
function setTrack(k){if(track!==k||!audio.getAttribute('src')){track=k;audio.pause();audio.src=local[k]||'../assets/musica/'+C21[k];if(musicOn)play();}}
$('music').onclick=()=>{musicOn=!musicOn;$('music').textContent=musicOn?'♫ Silenciar música':'♫ Activar música';$('music').setAttribute('aria-pressed',String(musicOn));if(musicOn){if(!audio.getAttribute('src'))setTrack(track);else play();}else{audioSeq++;audio.pause();}};
for(const [id,k] of [['localExplore','explore'],['localBattle','battle'],['localEnd','ending']])$(id).onchange=e=>{const f=e.target.files[0];if(!f)return;if(local[k])URL.revokeObjectURL(local[k]);local[k]=URL.createObjectURL(f);if(k===track){audio.pause();audio.src=local[k];if(musicOn)play();}};
function route(i){$('route').replaceChildren(...['Celda','Tigre','Trono','Batalla final','Reencuentro'].map((n,j)=>{const t=document.createElement('span');t.textContent=n;t.className=j===i?'active':j<i?'done':'';return t;}));}
function view(id){for(const k of ['explore','battle','special','end'])$(k).hidden=k!==id;$('hint').hidden=id==='end'||id==='special';setTrack(id==='explore'?'explore':id==='end'?'ending':'battle');}
const missing=()=>scenes[s.room].spots.filter(p=>!s.seen.includes(p[0]));
function gate(){const n=missing().length;$('next').disabled=!!n;$('clueCount').textContent=(3-n)+'/3 pistas · '+(n?'Descubre los símbolos que faltan.':'Todas descubiertas.');}
function showRoom(){s.stage='explore';save();view('explore');route(s.room);const sc=scenes[s.room];$('sceneNum').textContent='ESCENA '+(s.room+1)+' DE 3';$('sceneName').textContent=sc.name;setImage('sceneImage',sc.img,sc.name);$('speaker').textContent=sc.speaker;$('dialogue').textContent=sc.intro;$('back').disabled=s.room===0;$('next').textContent=['Liberar a Tigre →','Seguir el rastro →','Enfrentarse al Enmascarado →'][s.room];$('hotspots').replaceChildren(...sc.spots.map(([key,name,x,y,line])=>{const b=document.createElement('button'),icon=document.createElement('span');b.className='hot'+(s.seen.includes(key)?' seen':'');icon.textContent=s.seen.includes(key)?'✓':'✧';b.append(icon);b.style.left=x+'%';b.style.top=y+'%';b.title=name;b.setAttribute('aria-label',name);b.onclick=()=>{if(!s.seen.includes(key))s.seen.push(key);save();b.classList.add('seen');icon.textContent='✓';$('speaker').textContent=name;$('dialogue').textContent=line;gate();};return b;}));gate();}
$('back').onclick=()=>{if(s.room>0){s.room--;showRoom();}};
$('next').onclick=()=>{if(missing().length)return;if(s.room<2){s.room++;showRoom();}else if(scenes.every(sc=>sc.spots.every(p=>s.seen.includes(p[0])))){g=newBattle();showBattle();}};
$('hint').onclick=()=>{if(s.stage==='explore'){const p=missing()[0];$('speaker').textContent='Pista';$('dialogue').textContent=p?'Busca: '+p[1]:'Ya puedes avanzar.';}else if(s.stage==='battle')$('battleStatus').textContent='Lee el próximo ataque. Muro glacial y Escudo de manada se pueden combinar. Fresita debe mantener al equipo vivo; la marca de Tigre potencia cuatro golpes, y AntiChemi rompe escudos.';};
const ctx=$('maskCanvas').getContext('2d');
const crackLines=[[[0,-47],[-11,-30],[8,-10],[-5,13]],[[53,-57],[20,-29],[28,-5],[5,17]],[[-49,-4],[-22,5],[-31,23],[-2,48]],[[5,-53],[22,-21],[6,-3],[34,25]],[[47,17],[30,31],[4,20],[-3,58]]];
function mask(x,y,scale,n){
 ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);
 ctx.shadowBlur=18;ctx.shadowColor='#9260d0';
 const g=ctx.createLinearGradient(-60,-65,52,68);g.addColorStop(0,'#fff5de');g.addColorStop(.48,'#ecdfd6');g.addColorStop(1,'#9f7f9f');
 ctx.fillStyle=g;ctx.strokeStyle='#d8b16b';ctx.lineWidth=2.2;
 ctx.beginPath();ctx.moveTo(-25,-43);ctx.lineTo(-51,-68);ctx.quadraticCurveTo(-57,-65,-54,-47);ctx.lineTo(-50,-12);
 ctx.bezierCurveTo(-57,10,-40,27,-28,38);ctx.quadraticCurveTo(-11,55,0,63);ctx.quadraticCurveTo(11,55,28,38);
 ctx.bezierCurveTo(40,27,57,10,50,-12);ctx.lineTo(54,-47);ctx.quadraticCurveTo(57,-65,51,-68);ctx.lineTo(25,-43);
 ctx.quadraticCurveTo(0,-52,-25,-43);ctx.closePath();ctx.fill();ctx.stroke();
 ctx.shadowBlur=0;ctx.fillStyle='#5c326e';
 for(const sign of [-1,1]){
  ctx.beginPath();ctx.moveTo(sign*31,-39);ctx.lineTo(sign*47,-56);ctx.lineTo(sign*44,-25);ctx.closePath();ctx.fill();
  // Small sweeping ceremonial markings above and below the narrow fox eyes.
  ctx.beginPath();ctx.moveTo(sign*8,-25);ctx.quadraticCurveTo(sign*21,-40,sign*39,-27);ctx.quadraticCurveTo(sign*25,-30,sign*16,-19);ctx.closePath();ctx.fill();
  ctx.beginPath();ctx.moveTo(sign*17,8);ctx.quadraticCurveTo(sign*39,14,sign*42,4);ctx.quadraticCurveTo(sign*35,25,sign*17,14);ctx.closePath();ctx.fill();
  ctx.strokeStyle='#c09756';ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(sign*30,23);ctx.quadraticCurveTo(sign*15,29,sign*10,42);ctx.stroke();
  ctx.fillStyle='#281232';ctx.beginPath();ctx.moveTo(sign*8,-11);ctx.quadraticCurveTo(sign*23,-22,sign*43,-17);ctx.quadraticCurveTo(sign*29,1,sign*8,-11);ctx.closePath();ctx.fill();
  ctx.fillStyle='#cf9dff';ctx.shadowBlur=7;ctx.shadowColor='#b981ff';ctx.beginPath();ctx.moveTo(sign*11,-11);ctx.quadraticCurveTo(sign*24,-15,sign*37,-15);ctx.quadraticCurveTo(sign*26,-7,sign*11,-11);ctx.fill();
  ctx.shadowBlur=0;ctx.fillStyle='#5c326e';
 }
 ctx.fillStyle='#6c397f';ctx.beginPath();ctx.moveTo(0,-37);ctx.lineTo(-6,-26);ctx.lineTo(0,-16);ctx.lineTo(6,-26);ctx.closePath();ctx.fill();
 ctx.fillStyle='#301831';ctx.beginPath();ctx.moveTo(-8,38);ctx.quadraticCurveTo(0,35,8,38);ctx.quadraticCurveTo(4,46,0,47);ctx.quadraticCurveTo(-4,46,-8,38);ctx.fill();
 ctx.strokeStyle='#633c6e';ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(0,46);ctx.lineTo(0,51);ctx.quadraticCurveTo(-7,54,-14,48);ctx.moveTo(0,51);ctx.quadraticCurveTo(7,54,14,48);ctx.stroke();
 for(let i=0;i<Math.min(5,n);i++){ctx.strokeStyle='#4b245c';ctx.shadowColor='#ba80ff';ctx.shadowBlur=9;ctx.lineWidth=2.6;ctx.beginPath();for(let j=0;j<crackLines[i].length;j++){const [a,b]=crackLines[i][j];j?ctx.lineTo(a,b):ctx.moveTo(a,b);}ctx.stroke();ctx.strokeStyle='#fbf3ff';ctx.shadowBlur=0;ctx.lineWidth=.8;ctx.stroke();}
 ctx.restore();
}
function drawMask(){if(!ctx)return;ctx.clearRect(0,0,190,190);mask(95,95,1.3,Math.min(4,g.phase+(g.mode==='phaseClear'?1:0)));}
const portrait=id=>asset('perfil-'+id);
function saveBattle(){s.battle=g;s.stage='battle';save();}
function showBattle(){if(!valid(g))g=newBattle();saveBattle();view('battle');route(3);setImage('bossArt',PHASES[g.phase].art,PHASES[g.phase].title);$('stageFx').replaceChildren();renderBattle();}
function setMeter(el,p,max){el.style.width=Math.max(0,Math.min(100,p/max*100))+'%';el.classList.toggle('low',p/max<.3);}
function el(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e;}
function partyCard(t,i){const p=g.party[i],card=el('div','party-card'+(g.mode==='player'&&g.turn===i?' active':'')+(p.hp===0?' exhausted':''));card.dataset.i=i;const art=el('img','party-portrait');art.src=portrait(t.id);art.alt=t.name;const data=el('div','party-data');data.append(el('p','party-name',t.name));for(const [label,cur,max,energy] of [['PV',p.hp,t.maxHP,false],['EN',p.en,t.maxEN,true]]){const stat=el('div','party-stat');stat.append(el('span','',label),el('strong','',cur+'/'+max));const bar=el('div','party-meter'+(energy?' energy':'')),fill=el('div');bar.append(fill);setMeter(fill,cur,max);data.append(stat,bar);}const flags=p.hp===0?'Caído':g.mode==='phaseClear'?'Recuperado':g.mode==='player'&&g.turn===i?'Tu turno':g.mode==='enemy'?'En guardia':g.turn>i?'Listo':'Espera';data.append(el('span','party-state',flags));card.append(art,data);return card;}
function renderBattle(){const ph=PHASES[g.phase],clear=g.mode==='phaseClear',dead=g.mode==='defeat',player=g.mode==='player';
 $('phaseLabel').textContent='FASE '+(g.phase+1)+' / 4 · '+ph.sub.toUpperCase();$('bossTitle').textContent=ph.title;$('phaseDots').replaceChildren(...PHASES.map((_,i)=>el('span','phase-dot'+(i<g.phase||i===g.phase&&clear?' cleared':i===g.phase?' current':''),i<g.phase||i===g.phase&&clear?'✓':String(i+1))));
 $('bossHP').textContent=g.boss+' / '+ph.hp;setMeter($('bossBar'),g.boss,ph.hp);$('wardWrap').hidden=g.ward===0;$('wardHP').textContent=String(g.ward);setMeter($('wardBar'),g.ward,Math.max(95,g.ward));$('maskDamage').textContent='Grietas: '+(g.phase+(clear?1:0))+'/4'+(g.mark?' · Marca: '+g.mark+' golpes':'');
 drawMask();
 const a=g.intent;const target=a.kind==='all'?'Todo el equipo':a.targets.map(i=>TEAM[i].name).join(' y ');const buffs=[g.wall?'Muro glacial':null,g.guard?'Escudo de Rocket':null,g.weak?'Jefe debilitado':null,g.dodge?'Tigre esquiva':null].filter(Boolean).join(' · ');
 $('enemyIntent').textContent=clear?'La máscara se ha agrietado. Joaquín restaura el equipo.':dead?'El equipo ha caído. Reintenta esta fase.':'Próximo: '+a.name+' · '+target+' · '+a.power+' PV base'+(a.drain?' · −'+a.drain+' EN':'')+(a.ward?' · escudo +'+a.ward:'')+(a.rage?' · furia +'+a.rage:'')+(buffs?' | '+buffs:'');
 $('roundLabel').textContent='RONDA '+g.round;
 $('turnName').textContent=clear?'Equipo recuperado':dead?'Derrota':player?'Turno de '+TEAM[g.turn].name:'Turno del Enmascarado';
 $('stageTurn').textContent=clear?'MÁSCARA AGRIETADA':dead?'EL EQUIPO HA CAÍDO':player?'✦ '+TEAM[g.turn].name:'✦ EL ENMASCARADO';
 $('turnOrder').replaceChildren(...TEAM.map((t,i)=>el('span',(player&&i===g.turn?'now ':i<g.turn?'done ':'')+(g.party[i].hp===0?'down':''),t.name)));
 $('party').replaceChildren(...TEAM.map(partyCard));$('battleStatus').textContent=g.message;$('battleStatus').classList.toggle('phase-clear',clear);
 const hint=clear?(g.phase===3?'Los cinco están listos para su ataque especial.':'Todas las vidas y energía están al máximo. Prepárate para una fase más difícil.'):dead?'No pierdes las fases anteriores.':player?'Elige una habilidad. Los ataques básicos recuperan energía.':'Los cinco han actuado. El Enmascarado ejecutará el ataque anunciado.';
 $('turnHint').textContent=hint;$('actions').replaceChildren();
 if(player)for(const m of TEAM[g.turn].moves){const b=el('button','move');b.append(el('strong','',m.name),el('span','',m.desc),el('small','',m.cost?'Coste: '+m.cost+' EN':'+'+m.gain+' EN'));b.disabled=!canUse(g,g.turn,m);b.onclick=()=>{if(g.mode!=='player')return;const r=perform(g,m.id);if(!r)return;saveBattle();renderBattle();animate(r);};$('actions').append(b);}
 $('enemyContinue').hidden=g.mode!=='enemy';$('phaseNext').hidden=!clear;$('phaseNext').textContent=g.phase===3?'Preparar el ataque especial →':'Comenzar la fase '+(g.phase+2)+' →';$('retryFight').hidden=!dead;
 $('logs').replaceChildren(...g.log.slice(-14).reverse().map(t=>el('p','',t)));
}
function pulse(target,color){let node=el('div','fx-pulse');node.style.left=target[0]+'%';node.style.top=target[1]+'%';if(color){node.style.borderColor=color;node.style.background=color+'30';}return node;}
const positions=[[31,58],[44,83],[54,83],[14,45],[40,53]];
function animate(r){const host=$('stageFx');host.replaceChildren();$('battleArtBox').classList.remove('effects-hit','effects-heal','crackFlash');void $('battleArtBox').offsetWidth;
 if(r.clear){$('battleArtBox').classList.add('crackFlash');host.append(pulse([77,29],'#e8c4ff'));for(const p of positions)host.append(pulse(p,'#b7f1ca'));return;}
 if(r.actor!==undefined&&r.move.damage){const p=positions[r.actor],orb=el('span','fx-projectile',TEAM[r.actor].symbol);orb.style.left=p[0]+'%';orb.style.top=p[1]+'%';orb.style.color=TEAM[r.actor].color;orb.style.setProperty('--to-x','77%');orb.style.setProperty('--to-y','35%');host.append(orb);}
 for(const e of r.events){const p=e.target==='boss'?[77,33]:positions[e.target];if(!p)continue;const n=el('span','fx-float '+(e.type==='heal'?'heal':e.type==='enemy'?'enemy-dmg':''),(e.type==='heal'?'+':'−')+e.value);n.style.left=p[0]+'%';n.style.top=p[1]+'%';host.append(n);if(e.type==='heal')host.append(pulse(p,'#bcf3c3'));else host.append(pulse(p,'#e3bafa'));}
 $('battleArtBox').classList.add(r.events.some(e=>e.type==='heal')?'effects-heal':'effects-hit');
}
$('enemyContinue').onclick=()=>{const r=enemyTurn(g);if(!r)return;saveBattle();renderBattle();animate(r);};
$('phaseNext').onclick=()=>{if(g.mode!=='phaseClear')return;if(g.phase===3){s.stage='special';save();showSpecial();}else{g=newBattle(g.phase+1);showBattle();}};
$('retryFight').onclick=()=>{if(g.mode!=='defeat')return;g=newBattle(g.phase);showBattle();};
let videoURL=null,cinemaToken=0,cinemaActive=false,cinemaFallback=false,fallbackTimer=null,videoTimer=null;
const video=$('specialVideo');
$('localVideo').onchange=e=>{const f=e.target.files[0];if(!f)return;if(videoURL)URL.revokeObjectURL(videoURL);videoURL=URL.createObjectURL(f);$('specialStatus').textContent='Vídeo de prueba seleccionado. Presiona el ataque especial.';};
function showSpecial(){s.stage='special';save();view('special');route(3);setImage('specialArt','ataque-especial','Los cinco corazones concentran su poder ante la máscara agrietada');$('specialFX').replaceChildren();video.hidden=true;$('videoPickWrap').hidden=!DEMO;$('specialStart').hidden=false;$('specialStart').disabled=false;$('skipVideo').hidden=true;$('specialStatus').textContent=DEMO?'Puedes elegir tu vídeo MP4 o jugar con la animación integrada.':'Los cinco personajes han recuperado toda su energía.';cinemaActive=false;cinemaFallback=false;$('specialTeam').replaceChildren(...TEAM.map(t=>{const c=el('div','special-friend'),im=el('img');im.src=portrait(t.id);im.alt=t.name;c.append(im,el('span','',t.name));return c;}));}
function clearCinemaTimers(){if(fallbackTimer!==null)clearTimeout(fallbackTimer);if(videoTimer!==null)clearTimeout(videoTimer);fallbackTimer=videoTimer=null;}
function fallback(token){if(token!==cinemaToken||!cinemaActive||!video.hidden||cinemaFallback)return;cinemaFallback=true;clearCinemaTimers();video.onplaying=null;video.onerror=null;video.onended=null;video.pause();video.removeAttribute('src');video.hidden=true;const host=$('specialFX');host.replaceChildren();const points=[[26,52],[36,75],[44,75],[14,35],[36,42]];
 TEAM.forEach((t,i)=>{const n=el('i','special-charge');n.style.setProperty('--x',points[i][0]+'%');n.style.setProperty('--y',points[i][1]+'%');n.style.setProperty('--color',t.color);n.style.setProperty('--delay',(i*.09)+'s');host.append(n);});
 host.append(el('i','special-flash'));for(let i=0;i<17;i++){let a=i*2*Math.PI/17,n=el('i','shard-particle');n.style.setProperty('--dx',Math.round(Math.cos(a)*100)+'px');n.style.setProperty('--dy',Math.round(Math.sin(a)*81)+'px');n.style.setProperty('--r',i*37+'deg');n.style.setProperty('--r2',i*61+'deg');host.append(n);}
 $('specialStage').classList.add('rumble');$('specialStatus').textContent='Las cinco energías se unen. Una sola luz atraviesa el hechizo…';fallbackTimer=setTimeout(()=>{if(token!==cinemaToken)return;cinemaActive=false;$('specialStatus').textContent='La máscara de kitsune estalla y cae al suelo. Joaquín es libre.';$('skipVideo').hidden=false;},3200);
}
$('specialStart').onclick=()=>{
 if(cinemaActive)return;cinemaActive=true;cinemaFallback=false;const token=++cinemaToken;$('specialStart').disabled=true;$('specialStart').hidden=true;$('videoPickWrap').hidden=true;$('specialStatus').textContent='Preparando ataque combinado…';$('skipVideo').hidden=true;
 if(DEMO&&!videoURL){fallback(token);return;}
 video.hidden=true;video.muted=true;video.src=videoURL||'../assets/escenarios/'+C21.video;
 video.onplaying=()=>{if(token!==cinemaToken||!cinemaActive||cinemaFallback){video.pause();return;}clearCinemaTimers();video.hidden=false;$('specialFX').replaceChildren();$('specialStatus').textContent='Ataque especial en curso.';$('skipVideo').hidden=false;};
 video.onerror=()=>fallback(token);video.onended=()=>{if(token!==cinemaToken)return;cinemaActive=false;$('specialStatus').textContent='La máscara se rompe. Joaquín ha recuperado su libertad.';$('skipVideo').hidden=false;};
 videoTimer=setTimeout(()=>fallback(token),6500);try{const p=video.play();if(p&&p.catch)p.catch(()=>fallback(token));}catch{fallback(token);}
};
$('skipVideo').onclick=()=>{cinemaToken++;cinemaActive=false;clearCinemaTimers();video.pause();video.hidden=true;s.stage='end';s.endStep=0;save();showEnd();};
function showEnd(){s.stage='end';save();view('end');route(4);const line=finalLines[s.endStep];$('endKicker').textContent=line.k;$('endTitle').textContent=line.title;setImage('endArt',line.img,line.title);$('endDialog').innerHTML=line.html;$('endNext').hidden=s.finished;$('endNext').textContent=['Acercarte al Enmascarado →','Reunir a todos →','Guardar este recuerdo ♡'][s.endStep];$('reward').hidden=!s.finished;$('return').hidden=DEMO||!s.finished;$('replayDemo').hidden=!DEMO||!s.finished;}
$('endNext').onclick=()=>{if(s.endStep<2){s.endStep++;save();showEnd();}else{if(!s.finished){s.finished=true;save();if(!DEMO){finish(30);try{for(const f of ['miau-tigre-rescatada-v1','miau-mascara-rota-v1','miau-enmascarado-liberado-v1'])localStorage.setItem(f,'true');}catch{}}}showEnd();}};
function reset(){if(!confirm('¿Reiniciar solamente el capítulo del 30?'))return;cinemaToken++;clearCinemaTimers();video.pause();s=fresh();g=null;save();showRoom();}
$('reset').onclick=$('replayDemo').onclick=reset;
if(DEMO){$('demoMusic').hidden=false;$('calendar').hidden=true;}if(!DEMO&&!available(30)){$('locked').hidden=false;$('hint').hidden=true;return;}
$('level').hidden=false;if(s.stage==='battle')showBattle();else if(s.stage==='special')showSpecial();else if(s.stage==='end')showEnd();else showRoom();
})();
