// Operación Miau · Capítulo X. Cambia las pistas MP3 por tus propias canciones.
// Fuentes discográficas consultadas para la trivia:
// https://music.apple.com/us/album/moodswings-in-this-order/1555436307
// https://open.spotify.com/embed?uri=spotify%3Aalbum%3A2hPHncbZRuWiCBauEUJxyA
// https://open.spotify.com/album/7vp2iMEQzhNX4sEIUbHpiJ
// https://music.apple.com/us/album/dear-insanity/1699081035
// https://music.apple.com/us/album/saint-ep/1749272470
// https://audiomack.com/dprian/album/saint
const C10={exploreMusic:'dpr-ian-exploracion.mp3',battleMusic:'dpr-ian-combate.mp3',volume:.28,duck:.09,rounds:6,lengths:[5,6,7,8,9,10],speeds:[520,465,420,370,320,280]};
(()=>{
'use strict';
const $=id=>document.getElementById(id), KEY=(location.protocol==='file:'?'miau-preview-':'miau-level-')+'19-v1',MAP='miau-vinilo-map-v1';
const fresh=()=>({room:0,stage:'explore',seen:[],round:0,lives:5,seq:[],echo:false,qi:0,errors:0,wrong:[]});
let s=fresh();try{const v=JSON.parse(localStorage.getItem(KEY)||'null');if(v&&Array.isArray(v.seen)&&Array.isArray(v.seq)&&Array.isArray(v.wrong)&&['explore','duel','quiz','reward'].includes(v.stage)&&Number.isInteger(v.room)&&v.room>=0&&v.room<3&&Number.isInteger(v.round)&&v.round>=0&&v.round<=6&&Number.isInteger(v.lives)&&v.lives>=0&&v.lives<=5&&Number.isInteger(v.qi)&&v.qi>=0&&v.qi<=10&&Number.isInteger(v.errors)&&v.errors>=0&&v.seq.every(n=>Number.isInteger(n)&&n>=0&&n<4))s={...fresh(),...v};}catch{}
function save(){try{localStorage.setItem(KEY,JSON.stringify(s));}catch{}}
const scenes=[
{name:'La estación del eclipse',image:'portal',speaker:'Chemi',text:'«¡El fragmento de Hayley nos trajo al último reino! Vamos, amiguito. Fresita y Tigre deben estar cada vez más cerca».',next:'Entrar a la estación →',spots:[
['p1','Portal de vinilo',79,33,'Un eclipse inmóvil gira dentro de un enorme disco. Los tres fragmentos del mapa resonaron al llegar.'],
['p2','Sendero de pétalos',72,83,'Pétalos oscuros apuntan a un edificio atravesado por vías antiguas.'],
['p3','Compañero fiel',48,55,'El perrito huele un rastro conocido: Fresita y Tigre pasaron por algún lugar cercano.']]},
{name:'La biblioteca de los ecos',image:'biblioteca',speaker:'Chemi',text:'«Cuántos discos… parece que este lugar guarda los recuerdos de un artista. ¡Miremos bien!»',next:'Seguir la melodía →',spots:[
['b1','Gramófono',32,53,'El gramófono emite cuatro notas originales. Su dueño parece guardar un secreto musical.'],
['b2','Archivo de vinilos',13,28,'Las estanterías separan cuatro épocas de su discografía. El último guardián conoce todas.'],
['b3','Vitrales',66,15,'La luna de los vitrales apunta a un teatro. Una inscripción: la memoria es la llave.']]},
{name:'El encuentro con DPR IAN',image:'encuentro',speaker:'DPR IAN',text:'«Bienvenida, Chemi. Los otros guardianes me hablaron de ti. Si quieres el último fragmento, demuestra que conoces el sonido y la historia de este reino».',next:'Aceptar el duelo →',spots:[
['e1','DPR IAN',71,38,'«Soy el último guardián. Primero superarás seis secuencias musicales. Luego habrá diez preguntas sobre mis canciones».'],
['e2','Escenario lunar',35,12,'La luz del eclipse iluminará el vinilo. Una nota puede encenderse dos veces seguidas.'],
['e3','Chemi y su perrito',25,61,'Chemi está emocionadísima de conocerlo. Su perrito le dará un eco de ayuda en cada ronda.']]}
];
const duelSpots=[
['d1','Guardián del eclipse',25,30,'«Las rondas serán más rápidas y largas. No hace falta pulsar al ritmo exacto: solo conserva el orden».'],
['d2','Vinilo de cuatro colores',56,77,'Rojo, azul, dorado y verde. Cada destello es una nota; ojo con las repeticiones.'],
['d3','Eco fiel',88,65,'Tu compañero puede repetir una vez toda la secuencia de cada ronda, sin perder vidas.']
];
const questions=[
{q:'¿Con qué artistas colabora DPR IAN en «No Blueberries»?',a:['DPR LIVE y CL','DPR CREAM y DEAN','CL y Jackson Wang','DPR LIVE y BIBI'],c:0,h:'Son dos artistas: uno pertenece al colectivo DPR y la otra fue integrante de 2NE1.',ex:'La colaboración reúne a DPR IAN, DPR LIVE y CL.'},
{q:'¿Qué pista abre Moodswings In This Order (2021)?',a:['So Beautiful','MITO','Nerves','No Silhouette'],c:1,h:'El nombre también abrevia el título del proyecto.',ex:'MITO es la primera pista del disco de 2021.'},
{q:'En la edición original de Moodswings In This Order, ¿qué canción aparece inmediatamente después de «Nerves»?',a:['Dope Lovers','Welcome To The Show','Scaredy Cat','No Silhouette'],c:2,h:'El título alude a alguien muy asustadizo.',ex:'Nerves es la quinta pista y Scaredy Cat la sexta.'},
{q:'¿En qué álbum se encuentra «Ballroom Extravaganza»?',a:['Dear Insanity...','Moodswings In This Order','SAINT','Moodswings In To Order'],c:3,h:'Se publicó en 2022.',ex:'Ballroom Extravaganza pertenece al álbum Moodswings In To Order de 2022.'},
{q:'¿Qué canción sigue a «Ribbon» en el orden de Moodswings In To Order?',a:['Winterfall','Calico','Avalon','Merry Go'],c:0,h:'Su título evoca una estación fría.',ex:'Ribbon es la séptima canción y Winterfall la octava.'},
{q:'¿Cuál es la última canción de Moodswings In To Order?',a:['Ballroom Extravaganza','Sometimes I\'m','Mr. Insanity','Seraph'],c:1,h:'Es un título breve que termina en una contracción de “I am”.',ex:'Sometimes I\'m es la pista 12, con la que cierra el álbum.'},
{q:'¿Cuál de estos es el título correcto de una canción de Dear Insanity...?',a:['Peanut Butter & Honey','Peanut Butter & Dreams','Peanut Butter & Tears','Peanut Butter & Roses'],c:2,h:'La segunda parte del título está relacionada con llorar.',ex:'El título es Peanut Butter & Tears.'},
{q:'¿A qué proyecto de 2023 pertenece «Don\'t Go Insane»?',a:['SAINT','Moodswings In This Order','Moodswings In To Order','Dear Insanity...'],c:3,h:'En el título del proyecto hay una palabra relacionada con la locura.',ex:'Don\'t Go Insane aparece en Dear Insanity..., publicado en 2023.'},
{q:'¿Qué tres canciones componen la parte vocal del EP SAINT de 2024 (sin contar las instrumentales)?',a:['SKINS, SAINT y LIMBO','SKINS, Nerves y Mood','SAINT, Calico y Ribbon','LIMBO, Seraph y Avalon'],c:0,h:'El EP contiene tres temas vocales y sus tres instrumentales.',ex:'SKINS, SAINT y LIMBO tienen cada una su versión instrumental en el EP.'},
{q:'¿En qué orden se publicaron estas tres canciones, de la más antigua a la más reciente?',a:['Don\'t Go Insane → So Beautiful → Ballroom Extravaganza','So Beautiful → Ballroom Extravaganza → Don\'t Go Insane','Ballroom Extravaganza → Don\'t Go Insane → So Beautiful','So Beautiful → Don\'t Go Insane → Ballroom Extravaganza'],c:1,h:'Piensa en los años 2020, 2022 y 2023.',ex:'So Beautiful salió como sencillo en 2020, Ballroom Extravaganza en 2022 y Don\'t Go Insane en 2023.'}
];
// Fixed shuffled alternatives keep saved retry states stable.
const optionOrder=[[2,1,0,3],[1,2,0,3],[1,3,0,2],[3,2,1,0],[2,0,3,1],[0,3,1,2],[2,0,1,3],[2,1,3,0],[1,2,0,3],[3,1,2,0]];
questions.forEach((q,i)=>{const order=optionOrder[i],answers=q.a;q.a=order.map(j=>answers[j]);q.c=order.indexOf(q.c);});
const all=[...scenes.map(x=>x.spots),duelSpots],missing=i=>all[i].filter(x=>!s.seen.includes(x[0])),ready=i=>!missing(i).length;
const pads=[...document.querySelectorAll('.pad')],wait=ms=>new Promise(r=>setTimeout(r,ms));
const audio=$('audio');audio.volume=C10.volume;
let mode='explore',musicOn=false,audioVersion=0,ctx,phase='idle',cursor=0,token=0,flash=0,quizSolved=false;

function asset(key){return (window.C10_IMAGES&&window.C10_IMAGES[key])||'../assets/escenarios/c10-'+key+'.webp';}
function musicAsset(key){return (window.C10_MUSIC&&window.C10_MUSIC[key])||'../assets/musica/'+(key==='battle'?C10.battleMusic:C10.exploreMusic);}
function setMode(newMode){if(mode===newMode&&audio.getAttribute('src'))return;mode=newMode;audioVersion++;audio.pause();audio.src=musicAsset(mode);audio.volume=phase==='show'?C10.duck:C10.volume;if(musicOn)playMusic();}
function playMusic(){const v=++audioVersion;audio.play().then(()=>{if(v===audioVersion){$('musicStatus').textContent='';}}).catch(()=>{if(v===audioVersion&&musicOn)$('musicStatus').textContent='Música no disponible. Puedes seguir jugando; revisa los MP3 del capítulo.';});}
$('music').onclick=()=>{musicOn=!musicOn;unlockAudio();$('music').textContent=musicOn?'♫ Silenciar música':'♫ Activar música';$('music').setAttribute('aria-pressed',musicOn);if(musicOn){if(!audio.getAttribute('src'))audio.src=musicAsset(mode);playMusic();}else{audioVersion++;audio.pause();$('musicStatus').textContent='';}};
function unlockAudio(){try{ctx=ctx||new(window.AudioContext||window.webkitAudioContext)();if(ctx.state==='suspended')ctx.resume().catch(()=>{});}catch{}}
function tone(n){if(!musicOn)return;unlockAudio();if(!ctx)return;try{const osc=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime;osc.type='sine';osc.frequency.value=[261.63,329.63,392,523.25][n];g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.16,t+.018);g.gain.exponentialRampToValueAtTime(.0001,t+.19);osc.connect(g);g.connect(ctx.destination);osc.start(t);osc.stop(t+.2);}catch{}}

function view(id){for(const section of ['explore','duel','quiz','reward'])$(section).hidden=section!==id;$('journal').hidden=true;}
function route(n){const host=$('route');host.replaceChildren();['Estación','Biblioteca','DPR IAN','Duelo','Trivia','Castillo'].forEach((v,i)=>{const t=document.createElement('span');t.textContent=v;t.className=i===n?'active':'';host.append(t);});}
function addSeen(spot){if(!s.seen.includes(spot[0]))s.seen.push(spot[0]);save();}
function count(i,id){const left=missing(i).length,el=$(id);el.textContent='Pistas: '+(all[i].length-left)+'/'+all[i].length+' · '+(left?'Faltan '+left:'¡Todas descubiertas!');el.classList.toggle('complete',!left);}
function buildSpots(id,spots,cb){const host=$(id);host.replaceChildren();for(const spot of spots){const [key,name,x,y]=spot,b=document.createElement('button'),icon=document.createElement('span');b.className='hot'+(s.seen.includes(key)?' seen':'');b.style.left=x+'%';b.style.top=y+'%';b.title=name;b.setAttribute('aria-label',name);icon.textContent=s.seen.includes(key)?'✓':'✧';b.append(icon);b.onclick=()=>{addSeen(spot);b.classList.add('seen');icon.textContent='✓';cb(spot);};host.append(b);}}
function renderJournal(){const host=$('entries');host.replaceChildren();let found=0;for(const list of all)for(const spot of list)if(s.seen.includes(spot[0])){found++;const entry=document.createElement('div'),h=document.createElement('strong'),p=document.createElement('p');entry.className='entry';h.textContent=spot[1];p.textContent=spot[4];entry.append(h,p);host.append(entry);}if(!found)host.textContent='Todavía no hay descubrimientos.';}
$('journalBtn').onclick=()=>{if($('journal').hidden){renderJournal();$('journal').hidden=false;$('journal').scrollIntoView({behavior:'smooth',block:'nearest'});}else $('journal').hidden=true;};$('closeJournal').onclick=()=>{$('journal').hidden=true;};
function exploreGate(){count(s.room,'clueCount');$('next').disabled=!ready(s.room);}
function showRoom(){stopSequence();s.stage='explore';save();const r=scenes[s.room];view('explore');route(s.room);setMode('explore');$('sceneNum').textContent='ESCENARIO '+(s.room+1)+' DE 4';$('sceneName').textContent=r.name;$('sceneImage').src=asset(r.image);$('sceneImage').alt=r.name;$('speaker').textContent=r.speaker;$('dialogue').textContent=r.text;$('next').textContent=r.next;$('back').disabled=s.room===0;buildSpots('hotspots',r.spots,spot=>{$('speaker').textContent=spot[1];$('dialogue').textContent=spot[4];exploreGate();});exploreGate();}
$('next').onclick=()=>{if(!ready(s.room))return;if(s.room<2){s.room++;showRoom();}else showDuel();};
$('back').onclick=()=>{s.room=Math.max(0,s.room-1);showRoom();};
$('leave').onclick=()=>{s.room=2;showRoom();};
$('hint').onclick=()=>{if(s.stage==='explore'){$('speaker').textContent='Pista';$('dialogue').textContent=ready(s.room)?'Ya puedes continuar.':'Aún falta: '+missing(s.room).map(p=>p[1]).join(', ')+'.';}else if(s.stage==='duel'){message(ready(3)?'Observa todos los destellos y repite el orden. El Eco fiel puede mostrarlo otra vez.':'Falta investigar: '+missing(3).map(x=>x[1]).join(', ')+'.');}else if(s.stage==='quiz'&&!quizSolved&&s.qi<questions.length){feedback('Pista: '+questions[s.qi].h,'');}else{renderJournal();$('journal').hidden=false;}};

function message(t){$('duelStatus').textContent=t;}
function clearPads(){pads.forEach(p=>p.classList.remove('lit'));}
function stopSequence(){token++;phase='idle';cursor=0;clearPads();pads.forEach(p=>p.disabled=true);audio.volume=C10.volume;}
function status(){const remaining=Math.max(0,s.lives);$('lives').textContent='♥'.repeat(remaining)+'♡'.repeat(5-remaining);$('lives').setAttribute('aria-label',remaining+' de 5 vidas');$('round').textContent='Ronda '+Math.min(s.round+1,C10.rounds)+' / '+C10.rounds;$('progress').style.width=(s.round/C10.rounds*100)+'%';$('noteCount').textContent=phase==='input'?'Notas correctas: '+cursor+'/'+s.seq.length:'Longitud: '+(C10.lengths[s.round]||10)+' destellos';$('start').disabled=phase==='show'||phase==='input'||!ready(3);$('echo').disabled=phase!=='input'||s.echo;count(3,'duelClueCount');}
function showDuel(){if(s.round>=C10.rounds){showQuiz();return;}stopSequence();s.stage='duel';save();view('duel');route(3);setMode('battle');$('duelArt').src=asset('duelo');buildSpots('duelHotspots',duelSpots,spot=>{message(spot[4]);status();});if(s.lives<=0){$('start').textContent='Reintentar duelo';message('Las luces se apagaron. Vuelve a intentar el duelo sin perder tus pistas.');}else{$('start').textContent=s.seq.length?'Repetir ronda':'Iniciar ronda';message('El eclipse espera. Lee las tres pistas y comienza la secuencia.');}status();}
function newSequence(){const len=C10.lengths[s.round],a=[];for(let i=0;i<len;i++){let n=Math.floor(Math.random()*4);if(i&&n===a[i-1])n=(n+1+Math.floor(Math.random()*3))%4;a.push(n);}if(s.round>=1){let p=1+Math.floor(Math.random()*(len-1));a[p]=a[p-1];if(s.round>=3){let q=(p+2)%len;if(q===0)q=1;a[q]=a[q-1];}}return a;}
async function playSequence(){if(!ready(3))return;if(!s.seq.length){s.seq=newSequence();save();}const t=++token;phase='show';cursor=0;pads.forEach(p=>p.disabled=true);clearPads();audio.volume=C10.duck;message('Observa con atención…');status();await wait(420);if(t!==token)return;const beat=C10.speeds[s.round];for(const n of s.seq){if(t!==token)return;clearPads();pads[n].classList.add('lit');tone(n);await wait(beat);if(t!==token)return;clearPads();await wait(Math.max(120,Math.round(beat*.28)));}if(t!==token)return;phase='input';audio.volume=C10.volume;pads.forEach(p=>p.disabled=false);message('¡Tu turno, Chemi! Repite la secuencia.');status();}
$('start').onclick=()=>{if(!ready(3)||phase==='show'||phase==='input')return;unlockAudio();if(s.lives<=0){s.round=0;s.lives=5;s.seq=[];s.echo=false;save();}$('start').textContent='Repetir ronda';playSequence();};
$('echo').onclick=()=>{if(phase!=='input'||s.echo)return;s.echo=true;save();playSequence();};
function press(n){if(phase!=='input')return;const t=token,f=++flash;clearPads();pads[n].classList.add('lit');tone(n);setTimeout(()=>{if(t===token&&f===flash)pads[n].classList.remove('lit');},140);
if(n!==s.seq[cursor]){s.lives--;save();stopSequence();message(s.lives<=0?'Perdiste todos tus corazones. Puedes reiniciar el duelo; conservarás las pistas.':'Ese eco era distinto. Pierdes un corazón, pero puedes repetir la misma secuencia.');$('start').textContent=s.lives<=0?'Reintentar duelo':'Repetir ronda';status();return;}
cursor++;if(cursor===s.seq.length){stopSequence();s.round++;s.seq=[];s.echo=false;save();if(s.round===C10.rounds){message('¡Has superado todas las rondas!');status();$('start').disabled=true;const tk=token;setTimeout(()=>{if(token===tk&&s.stage==='duel')showQuiz();},500);return;}message('¡Perfecto! El eclipse se debilita. Prepárate para una secuencia más rápida.');$('start').textContent='Siguiente ronda';}status();}
pads.forEach((p,i)=>p.onclick=()=>press(i));
document.addEventListener('keydown',e=>{if(s.stage==='duel'&&!e.repeat&&['1','2','3','4'].includes(e.key)&&!['INPUT','TEXTAREA'].includes(e.target.tagName)){e.preventDefault();press(Number(e.key)-1);}});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&s.stage==='duel'&&phase==='show'){stopSequence();message('La secuencia se pausó. Pulsa repetir ronda para volver a verla.');status();}});

function feedback(text,kind){$('quizFeedback').textContent=text;$('quizFeedback').className='feedback '+kind;}
function showQuiz(){stopSequence();s.stage='quiz';save();view('quiz');route(4);setMode('explore');$('quizArt').src=asset('archivo');if(s.qi>=questions.length){showReward();return;}renderQuestion();}
function quizMeter(){const current=s.qi;$('quizCount').textContent='Aciertos: '+current+' / 10';$('quizErrors').textContent='Intentos fallidos: '+s.errors;$('quizProgress').style.width=(current*10)+'%';const host=$('quizStars');host.replaceChildren();for(let i=0;i<10;i++){const t=document.createElement('span');t.textContent=i<current?'✦':String(i+1);t.className=i<current?'lit':i===current?'current':'';host.append(t);}}
function renderQuestion(){quizSolved=false;const q=questions[s.qi];$('question').textContent=(s.qi+1)+'. '+q.q;quizMeter();$('nextQuestion').hidden=true;feedback(s.wrong.length?'Prueba otra opción.':'Elige una respuesta.',s.wrong.length?'bad':'');const host=$('answers');host.replaceChildren();q.a.forEach((v,i)=>{const b=document.createElement('button');b.textContent=String.fromCharCode(65+i)+'. '+v;b.disabled=s.wrong.includes(i);if(b.disabled)b.className='wrong';b.onclick=()=>answer(i,b);host.append(b);});}
function answer(i,b){if(quizSolved||s.qi>=questions.length||s.wrong.includes(i))return;const q=questions[s.qi];if(i!==q.c){s.errors++;s.wrong.push(i);save();b.className='wrong';b.disabled=true;quizMeter();feedback(s.wrong.length>=2?'No es esa. Pista: '+q.h:'No es esa, Chemi. ¡Vuelve a intentarlo!','bad');return;}quizSolved=true;b.className='correct';[...$('answers').children].forEach(el=>el.disabled=true);s.qi++;s.wrong=[];save();quizMeter();feedback('¡Correcto! '+q.ex,'good');$('nextQuestion').textContent=s.qi===10?'Recibir el último fragmento →':'Siguiente pregunta →';$('nextQuestion').hidden=false;}
$('nextQuestion').onclick=()=>{if(!quizSolved)return;if(s.qi>=questions.length)showReward();else renderQuestion();};

function mapSet(add){if(location.protocol==='file:')return;try{let p=JSON.parse(localStorage.getItem(MAP)||'[]');if(!Array.isArray(p))p=[];p=p.filter(n=>n!==4);if(add)p.push(4);localStorage.setItem(MAP,JSON.stringify(p));}catch{}}
function renderMap(){let p=[];try{p=JSON.parse(localStorage.getItem(MAP)||'[]');if(!Array.isArray(p))p=[];}catch{}if(location.protocol==='file:')p=[1,2,3,4];const host=$('mapPieces');host.replaceChildren();['I','II','III','IV'].forEach((v,i)=>{const t=document.createElement('span'),has=p.includes(i+1);t.className=has?'found':'';t.textContent=v+(has?' ✦':' 🔒');host.append(t);});$('mapStatus').textContent=p.includes(1)&&p.includes(2)&&p.includes(3)&&p.includes(4)?'¡Los cuatro fragmentos del mapa reunidos!':'Has conseguido el fragmento IV. Los anteriores se guardan al completar sus respectivos capítulos.';}
function showReward(){stopSequence();s.stage='reward';save();view('reward');route(5);setMode('explore');$('rewardArt').src=asset('victoria');mapSet(true);renderMap();if(location.protocol!=='file:'){try{finish(19);}catch{}}}
$('reset').onclick=()=>{if(!confirm('¿Reiniciar solo el capítulo 10?'))return;stopSequence();s=fresh();save();mapSet(false);if(location.protocol!=='file:')try{localStorage.setItem('miau-completed-v3',JSON.stringify(completed().filter(n=>n!==19)));}catch{}showRoom();};

if(!available(19)||!GAME.published.includes(19)){$('locked').hidden=false;return;}
$('level').hidden=false;
// Protection against incomplete saved stages.
for(let i=0;i<3;i++){if((s.stage!=='explore'||i<s.room)&&!ready(i)){s.stage='explore';s.room=i;break;}}
if(s.stage==='reward'&&s.qi<10)s.stage='quiz';
if((s.stage==='quiz'||s.stage==='reward')&&(s.round<6||!ready(3)))s.stage='duel';
if(s.stage==='reward')showReward();else if(s.stage==='quiz')showQuiz();else if(s.stage==='duel')showDuel();else showRoom();
})();
