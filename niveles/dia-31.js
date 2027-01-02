// Capítulo XXII · las dos canciones pueden elegirse libremente.
const C22={farewell:'ultimo-deseo-despedida.mp3',party:'ultimo-deseo-cumpleanos.mp3',video:'despertar-fresita.mp4'};
(()=>{
'use strict';
const $=id=>document.getElementById(id),DEMO=window.__MIAU_DEMO__===true||location.protocol==='file:',KEY=(DEMO?'miau-preview-':'miau-level-')+'31-ultimo-deseo-v1';
const scenes=[
{name:'Lo que quedó de aquel mundo',img:'foto-rota',speaker:'AntiChemi',intro:'El castillo vuelve a respirar. Mientras Joaquín acaricia a las gatitas, AntiChemi se acerca a Chemi. Tiene algo guardado en el bolsillo de su vestido. «Hay algo que todavía no te he contado…»',spots:[
['a','El bolsillo de su vestido',72,67,'AntiChemi saca un pequeño trozo de papel quemado. Es la parte que faltaba en la fotografía del espejo roto. Siempre la llevó consigo.'],
['b','La fotografía quemada',68,58,'Junto a la otra mitad de la foto, el fragmento encaja perfectamente. AntiChemi se esfuerza por contener las lágrimas.'],
['c','La mirada de AntiChemi',77,34,'«Yo también tuve a alguien que me hacía feliz. Lo perdí cuando desapareció mi mundo. Durante mucho tiempo creí que solo me quedaba el odio.»']
],next:'Ver la fotografía →'},
{name:'Dos mitades de un recuerdo',img:'recuerdo',speaker:'Chemi',intro:'Chemi sostiene una mitad de la foto y AntiChemi la otra. Coloca ambas juntas para descubrir el recuerdo que nunca pudo ver en el salón de los espejos.',type:'photo',next:'Escuchar a AntiChemi →'},
{name:'Un corazón que no se perderá',img:'despedida',speaker:'AntiChemi',intro:'«Antes creía que tu felicidad me quitaba algo. Ahora entiendo que no tengo que destruir otros mundos para que el mío importe. Gracias por enseñarme lo que significa volver a querer.»',type:'farewell',next:'Volver a casa →'},
{name:'Un hogar para todos',img:'casa',speaker:'Joaquín',intro:'El camino los lleva a una casa lujosa y cálida, llena de adornos navideños. Chemi lleva el pequeño corazón negro en su pecho. Fresita y Tigre corren hacia las luces, y Rocket mueve feliz la cola. «Todavía queda una sorpresa», le dice Joaquín.',spots:[
['d','El árbol de Navidad',77,43,'Chemi recuerda el primer regalo de su aventura. El árbol brilla entre esferas y luces, como si cada una guardara un día de la historia.'],
['e','Los regalos',77,54,'Hay cajas de regalos preparadas junto al árbol. Todas esperan a una persona muy especial.'],
['f','El hogar',92,40,'La chimenea calienta la casa. Después de tantos peligros, por fin pueden estar juntos y tranquilos.']
],next:'Descubrir la sorpresa →'},
{name:'¡Feliz cumpleaños, Chemi!',img:'cumpleanos',speaker:'Joaquín',intro:'Al entrar en el salón, Chemi descubre una torta de cumpleaños y un montón de regalos. «¡Feliz cumpleaños, mi vida!» Rocket salta de alegría, las dos gatitas se acomodan a su lado y el corazón negro descansa junto a ella. Es hora de pedir un deseo.',type:'party',next:'Guardar este momento →'},
{name:'El último eco',img:'despertar',speaker:'Narrador',intro:'La celebración se vuelve lejana. Las luces, los regalos, el castillo y hasta el collar empiezan a desvanecerse. Se escucha un pequeño ronroneo…',type:'wake',next:'El último recuerdo →'}
];
const fresh=()=>({room:0,seen:[],pieces:[false,false],farewell:0,birthday:0,wake:0,finished:false});
let s=fresh();try{const v=JSON.parse(localStorage.getItem(KEY)||'null');if(v&&Number.isInteger(v.room)&&v.room>=0&&v.room<6){s={...fresh(),...v};s.seen=Array.isArray(v.seen)?v.seen.filter(x=>['a','b','c','d','e','f'].includes(x)):[];s.pieces=[!!v.pieces?.[0],!!v.pieces?.[1]];s.farewell=Math.min(2,Math.max(0,Math.floor(+v.farewell||0)));s.birthday=Math.min(2,Math.max(0,Math.floor(+v.birthday||0)));s.wake=v.wake===1?1:0;s.finished=v.finished===true;}}catch{}
function save(){try{localStorage.setItem(KEY,JSON.stringify(s));}catch{}}
const asset=n=>window.C22_ASSETS?.[n]||'../assets/escenarios/c22-'+n+'.webp?v=2';
function image(id,n,alt){const el=$(id);el.src=asset(n);el.alt=alt;const fit=()=>{if(el.naturalWidth&&el.naturalHeight)el.parentElement.style.aspectRatio=el.naturalWidth+'/'+el.naturalHeight;};el.onload=fit;if(el.complete)fit();}
const audio=$('audio');audio.volume=.35;let track='farewell',musicOn=false,audioVersion=0;const local={farewell:null,party:null};
function musicUrl(){return local[track]||'../assets/musica/'+C22[track];}
function playMusic(){const v=++audioVersion;audio.play().then(()=>{if(v===audioVersion)$('musicStatus').textContent='';}).catch(()=>{if(v===audioVersion&&musicOn)$('musicStatus').textContent=DEMO?'Elige tus canciones en los controles de prueba.':'Música no disponible. Puedes jugar en silencio.';});}
function setTrack(t){if(t===track&&audio.getAttribute('src'))return;track=t;audio.pause();audioVersion++;audio.src=musicUrl();if(musicOn)playMusic();}
$('music').onclick=()=>{musicOn=!musicOn;$('music').textContent=musicOn?'♫ Silenciar música':'♫ Activar música';$('music').setAttribute('aria-pressed',String(musicOn));if(musicOn){if(!audio.getAttribute('src'))audio.src=musicUrl();playMusic();}else{audioVersion++;audio.pause();$('musicStatus').textContent='';}};
for(const [id,k] of [['localFarewell','farewell'],['localParty','party']])$(id).onchange=e=>{const f=e.target.files[0];if(!f)return;if(local[k])URL.revokeObjectURL(local[k]);local[k]=URL.createObjectURL(f);if(k===track){audio.pause();audio.src=musicUrl();if(musicOn)playMusic();}};
const video=$('cinemaVideo');let cinemaActive=false,cinemaToken=0,cinemaTimers=[],cinemaFallback=false;
function cinemaTimer(fn,ms){const id=setTimeout(fn,ms);cinemaTimers.push(id);return id;}
function stopCinema(){cinemaToken++;cinemaActive=false;cinemaFallback=false;cinemaTimers.forEach(clearTimeout);cinemaTimers=[];video.onended=video.onerror=video.onplaying=null;video.pause();video.hidden=true;$('cinemaTools').hidden=true;$('cinemaSkip').hidden=true;$('cinemaReplay').hidden=true;$('collarGlow').hidden=true;}
function finishCinema(token){if(token!==cinemaToken||!cinemaActive)return;stopCinema();s.wake=1;save();image('sceneImage','collar','El corazón negro sobre la mesa junto a Chemi y Josyull');$('collarGlow').hidden=false;renderAction();gate();}
function fallbackCinema(token){if(token!==cinemaToken||!cinemaActive||cinemaFallback)return;cinemaFallback=true;video.onended=video.onerror=video.onplaying=null;video.pause();video.hidden=true;cinemaTimers.forEach(clearTimeout);cinemaTimers=[];function shot(n,line){image('sceneImage',n,line);say('Narrador',line);flash('cinema-fade');}
shot('dormida','Un pequeño ronroneo rompe el silencio de la habitación.');
cinemaTimer(()=>shot('despertar','Fresita abre los ojos… ¿había sido todo un sueño?'),2500);
cinemaTimer(()=>shot('collar','Pero, sobre la mesa, algo permanece…'),5100);
cinemaTimer(()=>{$('collarGlow').hidden=false;},6700);
cinemaTimer(()=>finishCinema(token),9500);}
function startCinema(){if(s.room!==5||cinemaActive)return;stopCinema();const token=cinemaToken;cinemaActive=true;$('actionWrap').hidden=true;$('cinemaTools').hidden=false;$('cinemaSkip').hidden=false;say('Narrador','Un ronroneo en la oscuridad…');image('sceneImage','dormida','Fresita duerme junto a su familia');gate();video.hidden=false;video.muted=true;
video.onended=()=>finishCinema(token);video.onerror=()=>fallbackCinema(token);const timeout=cinemaTimer(()=>fallbackCinema(token),7000);video.onplaying=()=>{clearTimeout(timeout);if(token===cinemaToken&&!cinemaFallback){say('Narrador','');}};
video.src=window.C22_VIDEO_DATA||'../assets/escenarios/'+C22.video+'?v=2';try{video.play().catch(()=>fallbackCinema(token));}catch{fallbackCinema(token);}}
$('cinemaReplay').onclick=startCinema;$('cinemaSkip').onclick=()=>finishCinema(cinemaToken);
function say(who,line){$('speaker').textContent=who;$('dialogue').textContent=line;}
function route(){const list=['Recuerdo','Fotografía','Promesa','Hogar','Fiesta','Final'];$('route').replaceChildren(...list.map((n,i)=>{const e=document.createElement('span');e.textContent=n;e.className=s.finished||i<s.room?'done':i===s.room?'active':'';return e;}));}
function ready(i=s.room){const sc=scenes[i];if(sc.spots)return sc.spots.every(p=>s.seen.includes(p[0]));if(i===1)return s.pieces.every(Boolean);if(i===2)return s.farewell===2;if(i===4)return s.birthday===2;if(i===5)return s.wake===1;return false;}
function gate(){let n='';if(scenes[s.room].spots){let total=scenes[s.room].spots.length,count=scenes[s.room].spots.filter(p=>s.seen.includes(p[0])).length;n='Pistas: '+count+'/'+total+(count===total?' · Todas descubiertas':' · Toca los símbolos');}else if(s.room===1)n='Fragmentos unidos: '+s.pieces.filter(Boolean).length+'/2';else if(s.room===2)n=s.farewell<2?'Escucha a AntiChemi.':'Corazón de AntiChemi guardado.';else if(s.room===4)n=s.birthday===2?'Deseo pedido.':'Pide tu deseo de cumpleaños.';else n=cinemaActive?'Escena final en reproducción…':s.wake?'El último recuerdo.':'';$('progressText').textContent=n;$('next').disabled=cinemaActive||!ready();$('prev').disabled=cinemaActive||s.room===0;$('next').textContent=scenes[s.room].next;}
function effect(kind){const host=$('effects');host.replaceChildren();const nodes=[];for(let j=0;j<(kind==='confetti'?33:21);j++){const d=document.createElement('i');d.className=kind==='confetti'?'confetti':'particle';d.style.setProperty('--left',(kind==='confetti'?Math.random()*100:35+Math.random()*30)+'%');d.style.setProperty('--top',25+Math.random()*45+'%');d.style.setProperty('--sz',3+Math.random()*7+'px');d.style.setProperty('--color',(kind==='confetti'?['#f2c97c','#e8a3b7','#c3b4ec','#c2e3d1']:['#cc9dfb','#efe2ff','#f6ceaa'])[j% (kind==='confetti'?4:3)]);d.style.setProperty('--delay',Math.random()*.35+'s');d.style.setProperty('--dx',(Math.random()*170-85)+'px');d.style.setProperty('--dy',(-40-Math.random()*100)+'px');d.style.setProperty('--r',(Math.random()*180)+'deg');nodes.push(d);}host.append(...nodes);}
function flash(className){const b=$('sceneBox');b.classList.remove(className);void b.offsetWidth;b.classList.add(className);}
function points(){const sc=scenes[s.room];$('hotspots').replaceChildren();if(!sc.spots)return;for(const [key,title,x,y,line] of sc.spots){const b=document.createElement('button');b.className='hot'+(s.seen.includes(key)?' seen':'');b.style.left=x+'%';b.style.top=y+'%';b.textContent=s.seen.includes(key)?'✓':'✧';b.title=title;b.setAttribute('aria-label',title);b.setAttribute('aria-pressed',String(s.seen.includes(key)));b.onclick=()=>{if(!s.seen.includes(key))s.seen.push(key);save();b.classList.add('seen');b.textContent='✓';b.setAttribute('aria-pressed','true');say(title,line);gate();};$('hotspots').append(b);}}
function updatePhoto(){const solved=s.pieces.every(Boolean);$('photoPuzzle').classList.toggle('solved',solved);for(let i=0;i<2;i++){const el=$(i?'photoRight':'photoLeft');el.style.backgroundImage='url("'+asset('recuerdo')+'")';el.classList.toggle('joined',s.pieces[i]);const b=$(i?'rightPiece':'leftPiece');b.disabled=s.pieces[i];b.textContent=s.pieces[i]?'✓ Fragmento colocado':i?'Unir foto derecha':'Unir foto izquierda';}
if(solved)say('AntiChemi','«Es él… Se parece a tu Joaquín, ¿verdad? En mi mundo tenía el cabello del color del cielo. Era la persona más especial para mí. Cuando desapareció mi realidad, todo lo que me quedó fue esta fotografía.»\nChemi se acerca a ella. «Él fue importante para ti. Tu mundo y lo que viviste siempre tendrán valor.»');else if(s.pieces.some(Boolean))say('Chemi','Una de las piezas está en su sitio. Falta la otra mitad.');}
$('leftPiece').onclick=()=>{if(s.room!==1||s.pieces[0])return;s.pieces[0]=true;save();updatePhoto();gate();};
$('rightPiece').onclick=()=>{if(s.room!==1||s.pieces[1])return;s.pieces[1]=true;save();updatePhoto();gate();};
function renderAction(){
 $('actionWrap').hidden=true;
 if(s.room===2){
 if(s.farewell===0){say('AntiChemi',scenes[2].intro);$('action').textContent='Tomar su mano ♡';}
 if(s.farewell===1){say('AntiChemi','«Puedo descansar. Pero me gustaría quedarme contigo de otra manera, para no olvidar que también fui feliz.»\nChemi siente una luz cálida en sus manos. «Te prometo que cuidaré de ti.»');$('action').textContent='Aceptar el corazón negro';}
 if(s.farewell===2){say('Chemi','AntiChemi sonríe por última vez. Su vestido se deshace en pequeñas luces violetas que se unen en un collar con un corazón negro. Chemi lo sostiene con ternura y se lo coloca al cuello.\n«Descansa. Siempre llevaré tu recuerdo conmigo.»');$('heartInventory').hidden=false;}
 else $('actionWrap').hidden=false;
 }else if(s.room===4){
 if(s.birthday===0){say('Joaquín',scenes[4].intro);$('action').textContent='Acercarse a la torta';}
 if(s.birthday===1){say('Joaquín','«Cierra los ojos, mi Chemi. Pide un deseo. No tienes que decirlo en voz alta.»');$('action').textContent='Pedir un deseo y soplar las velas';}
 if(s.birthday===2){say('Narrador','¡Las velas se apagan entre aplausos! Chemi abraza a Joaquín. Rocket ladra de emoción, Fresita y Tigre ronronean. Todos están juntos, compartiendo un momento que parece perfecto.');}else $('actionWrap').hidden=false;
 }else if(s.room===5){
 if(cinemaActive)return;
 if(!s.wake){say('Narrador',scenes[5].intro);$('action').textContent='Ver la última escena ▶';$('actionWrap').hidden=false;}
 else{say('Narrador','Fresita abre los ojos. Tigre y Rocket descansan; Chemi y Josyull duermen juntos. Parecía que toda aquella aventura había sido un sueño de Fresita…\nPero, en la mesa, el corazón negro emite un pequeño destello.\n¿O no?');$('cinemaTools').hidden=false;$('cinemaReplay').hidden=false;}
 }
}
$('action').onclick=()=>{if(s.room===2&&s.farewell<2){s.farewell++;save();renderAction();if(s.farewell===2){$('heartFx').hidden=false;effect('heart');}gate();}
else if(s.room===4&&s.birthday<2){s.birthday++;save();renderAction();if(s.birthday===2){effect('confetti');flash('celebration');}gate();}
else if(s.room===5&&!s.wake)startCinema();};
function showRoom(){
 stopCinema();if(s.finished){showEnd();return;}save();$('story').hidden=false;$('ending').hidden=true;const sc=scenes[s.room];route();document.body.classList.toggle('warm',s.room===3||s.room===4);document.body.classList.toggle('dawn',s.room===5);setTrack(s.room>=3?'party':'farewell');
 $('sceneNum').textContent='ESCENA '+(s.room+1)+' DE 6';$('sceneName').textContent=sc.name;$('sceneBox').classList.remove('memoryFade','celebration');$('effects').replaceChildren();
 // Hide the waking image until the player actively uncovers the reveal.
 image('sceneImage',s.room===5?(s.wake?'collar':'cumpleanos'):sc.img,s.room===5&&!s.wake?'El último momento de la celebración':sc.name);$('collarGlow').hidden=!(s.room===5&&s.wake);
 $('hotspots').replaceChildren();$('photoPuzzle').hidden=s.room!==1;$('photoActions').hidden=s.room!==1;$('actionWrap').hidden=true;$('heartFx').hidden=true;$('candleFx').hidden=true;$('heartInventory').hidden=!(s.farewell===2&&(s.room===2||s.room===3||s.room===4));
 say(sc.speaker,sc.intro);points();if(s.room===1)updatePhoto();if([2,4,5].includes(s.room))renderAction();gate();
}
$('prev').onclick=()=>{if(!cinemaActive&&s.room>0){s.room--;showRoom();}};
$('next').onclick=()=>{if(cinemaActive||!ready())return;if(s.room<5){s.room++;showRoom();}else if(scenes.every((_,i)=>ready(i))){s.finished=true;save();if(!DEMO){finish(31);try{localStorage.setItem('miau-historia-completada-v1','true');}catch{}}showEnd();}};
$('hint').onclick=()=>{if(s.finished||cinemaActive)return;const sc=scenes[s.room];if(sc.spots){const p=sc.spots.find(p=>!s.seen.includes(p[0]));say('Pista',p?'Busca: '+p[1]:'Ya puedes continuar.');}else if(s.room===1)say('Pista','Toca los botones de los dos fragmentos para reconstruir la foto.');else say('Pista',ready()?'Ya puedes continuar.':'Pulsa el botón que aparece debajo del diálogo.');};
function showEnd(){stopCinema();s.finished=true;save();route();$('story').hidden=true;$('ending').hidden=false;$('hint').hidden=true;document.body.classList.remove('warm');document.body.classList.add('dawn');setTrack('party');image('endArt','collar','El corazón negro de AntiChemi en la mesa, junto a la cama');$('return').hidden=DEMO;$('replay').hidden=!DEMO;}
function resetChapter(){if(!confirm('¿Reiniciar solamente el capítulo del 31?'))return;s=fresh();save();$('hint').hidden=false;showRoom();}
$('reset').onclick=$('replay').onclick=resetChapter;
$('endReplayCinema').onclick=()=>{s.finished=false;s.room=5;$('hint').hidden=false;showRoom();startCinema();};
if(DEMO){$('demoMusic').hidden=false;$('calendar').hidden=true;}
if(!DEMO&&!available(31)){$('locked').hidden=false;$('hint').hidden=true;return;}
$('level').hidden=false;showRoom();
})();
