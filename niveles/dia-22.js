// Operación Miau · Capítulo XIII. Música independiente para explorar y para la revelación.
const C13={exploreMusic:'espejos-exploracion.mp3',revelationMusic:'espejos-antichemi.mp3',volume:.30};
(()=>{
'use strict';
const $=id=>document.getElementById(id),KEY=(location.protocol==='file:'?'miau-preview-':'miau-level-')+'22-v1',PHOTO='miau-antichemi-foto-v1',SEPARATION='miau-rocket-separado-v1';
const fresh=()=>({room:0,stage:'explore',seen:[],photoRaised:false,photoSeen:[],talkIndex:0,choice:null});
let s=fresh();try{const v=JSON.parse(localStorage.getItem(KEY)||'null');if(v&&Array.isArray(v.seen)&&Array.isArray(v.photoSeen)&&['explore','photo','talk','push','void'].includes(v.stage)&&Number.isInteger(v.room)&&v.room>=0&&v.room<4&&Number.isInteger(v.talkIndex)&&v.talkIndex>=0&&v.talkIndex<=9&&[null,'a','b'].includes(v.choice))s={...fresh(),...v};}catch{}
function save(){try{localStorage.setItem(KEY,JSON.stringify(s));}catch{}}
function storyFlag(key,on){if(location.protocol==='file:')return;try{if(on)localStorage.setItem(key,'true');else localStorage.removeItem(key);}catch{}}
const scenes=[
{name:'El salón de los espejos',image:'salon',speaker:'Chemi',text:'«Rocket, espera… ¿qué lugar es este? Hay cientos de espejos, pero ninguno nos devuelve nuestro reflejo». La pequeña X de su mano reacciona al cruzar el umbral.',next:'Examinar el primer espejo →',spots:[
['s1','El espejo más cercano',81,37,'En lugar de copiar la sala, cada espejo muestra una realidad diferente. Algunas parecen cálidas y tranquilas; otras resultan extrañas.'],
['s2','La marca de Chemi',55,55,'La X violeta tiene un brillo muy tenue cuando Chemi se acerca a los espejos, como si reconociera este lugar.'],
['s3','Rocket',24,65,'Rocket pega su hocico a la mano de Chemi. No se separa de ella ni un momento.']]},
{name:'Una vida entre libros',image:'biblioteca',speaker:'Chemi',text:'«¡Esa soy yo! Pero… está leyendo tranquilamente. No hay castillos ni nadie a quien rescatar».',next:'Observar otro reflejo →',spots:[
['b1','La Chemi bibliotecaria',76,44,'Una versión de Chemi lleva gafas y pasa sus tardes entre libros. Tiene el mismo rostro, pero una vida distinta.'],
['b2','Los libros y la luz',83,20,'Las estanterías están repletas de historias. Fuera del cristal, no existe esa luz cálida. Es un mundo aparte, no una habitación a la que puedan entrar.'],
['b3','El marco',52,79,'Al acercar la mano al marco, la X parpadea. Rocket permanece a su lado.']]},
{name:'Una vida sobre el escenario',image:'musica',speaker:'Chemi',text:'«¡Es otra yo! Está tocando música ante una multitud… parece tan segura de sí misma».',next:'Observar el último reflejo →',spots:[
['m1','La Chemi guitarrista',73,49,'Esta Chemi ha elegido una vida de música. Toca su guitarra con una sonrisa enorme.'],
['m2','El escenario',77,16,'Luces y amplificadores iluminan su concierto. En esa realidad parece haber encontrado su propia manera de ser feliz.'],
['m3','Rocket',28,31,'Rocket ladea la cabeza, como si escuchara la canción. Chemi sonríe al reconocer algo de sí misma.']]},
{name:'La vida que Chemi añora',image:'hogar',speaker:'Chemi',text:'«¡Fresita! ¡Tigre!…». En el cristal aparece otra Chemi, en casa, acariciando a sus dos gatitas. Durante un instante, la voz de Chemi se quiebra.',next:'Ir al espejo roto →',spots:[
['h1','La otra Chemi',77,37,'Esa versión de Chemi descansa en su hogar, sin una misión pendiente. Se parece a ella, pero vive en otra realidad.'],
['h2','Fresita y Tigre del reflejo',78,62,'Las dos gatas del reflejo están a salvo. Chemi intenta acercarse, pero el cristal se interpone. No son las gatitas desaparecidas de su propio mundo.'],
['h3','La mano de Chemi',39,59,'Chemi apoya la mano en el cristal. «Me alegra que estén a salvo allí… pero las mías todavía me esperan». Rocket se acerca a consolarla.']]}
];
const missing=i=>scenes[i].spots.filter(x=>!s.seen.includes(x[0])),ready=i=>!missing(i).length;
const chosen={a:'Tu dolor no tiene que destruir otros mundos. Las demás Chemis no tienen la culpa de lo que te pasó.',b:'No sé todo lo que perdiste, pero quiero escucharte. No tienes que cargar con todo ese dolor tú sola.'};
const dialogue=[
{speaker:'Antichemi',text:'«¿De dónde sacaste eso?»\n\nUna voz conocida suena a espaldas de Chemi. Antichemi está allí. Esta vez no sonríe.'},
{speaker:'Chemi',text:'«Encontré la foto junto al espejo roto. Eres tú, ¿verdad? ¿Quién estaba a tu lado?»'},
{speaker:'Antichemi',text:'«Era alguien muy especial para mí. A su lado tenía un hogar, una vida que quería vivir. En ese entonces… yo también podía sonreír».'},
{speaker:'Antichemi',text:'«Pero mi mundo quedó destruido. Todo lo que conocía desapareció. Todo lo que amaba. Esta fotografía quemada fue lo único que pude conservar de aquella vida».'},
{speaker:'Antichemi',text:'«Descubrí estos espejos. Vi a otras Chemis leyendo, cantando, abrazando a quienes aman. Todas tienen algo que yo perdí. Tú tienes a Rocket… y todavía puedes buscar a Fresita y Tigre».'},
{speaker:'Antichemi',text:'«¿Por qué ellas sí? ¿Por qué todas pueden tener una oportunidad de ser felices y yo no?»\n\nSu voz tiembla. El reflejo del espejo roto comienza a oscurecerse.'},
{speaker:'Antichemi',text:'«Si yo no puedo ser feliz, entonces no quiero que ninguna de ellas lo sea. Voy a destruir estas realidades. Todas. No dejaré que ninguna Chemi tenga aquello que a mí me quitaron».'},
{speaker:'Chemi',text:'Chemi la mira. No siente deseos de pelear. Por un instante, ve en Antichemi a alguien profundamente herido. ¿Qué le responde?'},
{speaker:'Antichemi',text:''},
{speaker:'Narración',text:'Antichemi aprieta la fotografía entre sus manos. La luz de la X en la mano de Chemi se intensifica. El espejo a sus espaldas comienza a ondularse.\n\nRocket gruñe, alerta.'}
];
function asset(key){return (window.C13_IMAGES&&window.C13_IMAGES[key])||'../assets/escenarios/c13-'+key+'.webp';}
function musicAsset(key){return (window.C13_MUSIC&&window.C13_MUSIC[key])||'../assets/musica/'+(key==='revelation'?C13.revelationMusic:C13.exploreMusic);}
const audio=$('audio');audio.volume=C13.volume;let mode='explore',musicOn=false,audioVersion=0;
function playMusic(){const v=++audioVersion;audio.play().then(()=>{if(v===audioVersion)$('musicStatus').textContent='';}).catch(()=>{if(v===audioVersion&&musicOn)$('musicStatus').textContent='Música no disponible. Puedes seguir jugando; revisa los archivos MP3.';});}
function setMode(next){if(mode===next&&audio.getAttribute('src'))return;mode=next;audioVersion++;audio.pause();audio.src=musicAsset(mode);if(musicOn)playMusic();}
$('music').onclick=()=>{musicOn=!musicOn;$('music').textContent=musicOn?'♫ Silenciar música':'♫ Activar música';$('music').setAttribute('aria-pressed',musicOn);if(musicOn){if(!audio.getAttribute('src'))audio.src=musicAsset(mode);playMusic();}else{audioVersion++;audio.pause();$('musicStatus').textContent='';}};

function view(id){for(const k of ['explore','photo','talk','push','void'])$(k).hidden=k!==id;$('journal').hidden=true;}
function route(n){const host=$('route');host.replaceChildren();['Salón','Libros','Música','Hogar','Foto','Confesión','Espejo','Vacío'].forEach((v,i)=>{const t=document.createElement('span');t.textContent=v;t.className=i===n?'active':'';host.append(t);});}
function addSeen(spot){if(!s.seen.includes(spot[0])){s.seen.push(spot[0]);save();}}
function buildSpots(id,spots,cb){const host=$(id);host.replaceChildren();for(const spot of spots){const [key,name,x,y]=spot,b=document.createElement('button'),icon=document.createElement('span');b.className='hot'+(s.seen.includes(key)?' seen':'');b.style.left=x+'%';b.style.top=y+'%';b.title=name;b.setAttribute('aria-label',name);icon.textContent=s.seen.includes(key)?'✓':'✧';b.append(icon);b.onclick=()=>{addSeen(spot);b.classList.add('seen');icon.textContent='✓';cb(spot);};host.append(b);}}
function exploreGate(){const left=missing(s.room).length;$('clueCount').textContent='Pistas: '+(scenes[s.room].spots.length-left)+'/'+scenes[s.room].spots.length+' · '+(left?'Faltan '+left:'¡Todas descubiertas!');$('clueCount').classList.toggle('complete',!left);$('next').disabled=!!left;}
function showRoom(){s.stage='explore';save();const r=scenes[s.room];view('explore');route(s.room);setMode('explore');$('sceneNum').textContent='REFLEJO '+(s.room+1)+' DE 4';$('sceneName').textContent=r.name;$('sceneImage').src=asset(r.image);$('sceneImage').alt=r.name;$('speaker').textContent=r.speaker;$('dialogue').textContent=r.text;$('next').textContent=r.next;$('back').disabled=s.room===0;buildSpots('hotspots',r.spots,spot=>{$('speaker').textContent=spot[1];$('dialogue').textContent=spot[4];exploreGate();});exploreGate();}
$('next').onclick=()=>{if(!ready(s.room))return;if(s.room===3){showPhoto();return;}s.room++;showRoom();};
$('back').onclick=()=>{s.room=Math.max(0,s.room-1);showRoom();};
function renderJournal(){const host=$('entries');host.replaceChildren();let found=0;for(const r of scenes)for(const spot of r.spots)if(s.seen.includes(spot[0])){found++;const entry=document.createElement('div'),h=document.createElement('strong'),p=document.createElement('p');entry.className='entry';h.textContent=spot[1];p.textContent=spot[4];entry.append(h,p);host.append(entry);}if(s.photoSeen.includes('left')){let p=document.createElement('p');p.textContent='Fotografía: el lado intacto muestra a Antichemi sonriendo.';host.append(p);found++;}if(s.photoSeen.includes('right')){let p=document.createElement('p');p.textContent='La identidad de la otra persona se perdió en la parte quemada.';host.append(p);found++;}if(s.stage==='push'||s.stage==='void'){let p=document.createElement('p');p.textContent='Antichemi reveló que su mundo fue destruido. Su dolor se convirtió en el deseo de destruir los otros reflejos.';host.append(p);found++;}if(s.stage==='void'){let p=document.createElement('p');p.textContent='Rocket quedó separado de Chemi por el espejo. Chemi cayó en el vacío.';host.append(p);found++;}if(!found)host.textContent='Todavía no hay descubrimientos.';}
$('journalBtn').onclick=()=>{if($('journal').hidden){renderJournal();$('journal').hidden=false;$('journal').scrollIntoView({behavior:'smooth',block:'nearest'});}else $('journal').hidden=true;};$('closeJournal').onclick=()=>{$('journal').hidden=true;};
$('hint').onclick=()=>{if(s.stage==='explore'){$('speaker').textContent='Pista';$('dialogue').textContent=ready(s.room)?'Ya puedes continuar.':'Aún falta: '+missing(s.room).map(p=>p[1]).join(', ')+'.';}else if(s.stage==='photo'){$('photoSpeaker').textContent='Pista';$('photoText').textContent=!s.photoRaised?'Levanta la fotografía.':photoReady()?'Ya puedes escuchar los pasos.':'Examina el lado intacto y el lado quemado de la foto.';}else{renderJournal();$('journal').hidden=false;}};

const photoReady=()=>s.photoRaised&&['left','right'].every(x=>s.photoSeen.includes(x));
function photoGate(){const n=['left','right'].filter(x=>s.photoSeen.includes(x)).length;$('raisePhoto').hidden=s.photoRaised;$('photoInspect').hidden=!s.photoRaised;$('photoLeft').classList.toggle('seen',s.photoSeen.includes('left'));$('photoRight').classList.toggle('seen',s.photoSeen.includes('right'));$('photoLeft').setAttribute('aria-pressed',s.photoSeen.includes('left'));$('photoRight').setAttribute('aria-pressed',s.photoSeen.includes('right'));$('photoCount').textContent='Detalles examinados: '+n+'/2';$('photoCount').classList.toggle('complete',photoReady());$('hear').hidden=!photoReady();if(photoReady())storyFlag(PHOTO,true);}
function showPhoto(){s.stage='photo';save();view('photo');route(4);setMode('explore');$('photoArt').src=asset('foto');$('photoDetail').src=asset('foto-detalle');$('photoSpeaker').textContent='Chemi';$('photoText').textContent=s.photoRaised?'La fotografía está quemada y partida. Chemi distingue una figura familiar, pero necesita mirar con más atención.':'El espejo del fondo no muestra ninguna realidad. Está roto. En el suelo, entre trozos de cristal y ceniza, hay una fotografía vieja.';photoGate();}
$('raisePhoto').onclick=()=>{s.photoRaised=true;save();$('photoSpeaker').textContent='Chemi';$('photoText').textContent='Chemi levanta la foto con cuidado. Una de sus esquinas se deshace en ceniza. El pequeño retrato parece guardar un recuerdo perdido.';photoGate();};
function inspectPhoto(side){if(!s.photoRaised)return;if(!s.photoSeen.includes(side)){s.photoSeen.push(side);save();}$('photoSpeaker').textContent='Chemi';$('photoText').textContent=side==='left'?'«¿Antichemi… sonriendo?» La parte intacta de la foto muestra a Antichemi junto a otra persona. Parece feliz de una manera que Chemi nunca había visto.':'El resto ha sido arrancado y quemado. De la otra persona apenas queda una sombra, sin rostro ni pista que permita identificarla. Chemi no puede saber quién era.';photoGate();}
$('photoLeft').onclick=()=>inspectPhoto('left');$('photoRight').onclick=()=>inspectPhoto('right');$('photoBack').onclick=()=>{s.room=3;showRoom();};
$('hear').onclick=()=>{if(!photoReady())return;s.talkIndex=0;showTalk();};
function showTalk(){s.stage='talk';save();view('talk');route(5);setMode('revelation');$('talkArt').src=asset('confesion');renderTalk();}
function renderTalk(){const i=s.talkIndex,d=dialogue[i];$('talkSpeaker').textContent=d.speaker;let line=d.text;if(i===7&&s.choice)line='«'+chosen[s.choice]+'»';if(i===8)line=s.choice==='a'?'«¿La culpa? No me hables de culpa. No puedes devolverme lo que perdí. Ya es demasiado tarde».':'«¿Escucharme? No quiero que me tengas lástima. Quiero que entiendas lo que se siente cuando tu mundo desaparece».';$('talkText').textContent=line;$('choices').hidden=i!==7;$('choiceA').classList.toggle('selected',s.choice==='a');$('choiceB').classList.toggle('selected',s.choice==='b');$('choiceA').setAttribute('aria-pressed',s.choice==='a');$('choiceB').setAttribute('aria-pressed',s.choice==='b');$('talkProgress').textContent='Conversación '+(i+1)+' / '+dialogue.length;$('talkBack').disabled=i===0;$('talkNext').disabled=i===7&&!s.choice;$('talkNext').textContent=i===dialogue.length-1?'Dar un paso atrás →':'Continuar →';}
function selectChoice(c){if(s.talkIndex!==7)return;s.choice=c;save();renderTalk();}
$('choiceA').onclick=()=>selectChoice('a');$('choiceB').onclick=()=>selectChoice('b');$('talkBack').onclick=()=>{if(s.talkIndex>0){s.talkIndex--;save();renderTalk();}};$('talkNext').onclick=()=>{if(s.talkIndex===7&&!s.choice)return;if(s.talkIndex===dialogue.length-1){showPush();return;}s.talkIndex++;save();renderTalk();};
function showPush(){s.stage='push';save();view('push');route(6);setMode('revelation');$('pushArt').src=asset('empujon');}
$('fall').onclick=()=>showVoid();
function showVoid(){s.stage='void';save();view('void');route(7);setMode('revelation');$('voidArt').src=asset('vacio');storyFlag(SEPARATION,true);storyFlag(PHOTO,true);if(location.protocol!=='file:'){try{finish(22);}catch{}}}
$('reset').onclick=()=>{if(!confirm('¿Reiniciar solo el capítulo 13?'))return;s=fresh();save();storyFlag(PHOTO,false);storyFlag(SEPARATION,false);if(location.protocol!=='file:')try{localStorage.setItem('miau-completed-v3',JSON.stringify(completed().filter(n=>n!==22)));}catch{}showRoom();};
if(!available(22)||!GAME.published.includes(22)){$('locked').hidden=false;return;}$('level').hidden=false;
// A reload retains the discovered clues, photo, selected reply and ending.
for(let i=0;i<4;i++){if((s.stage!=='explore'||i<s.room)&&!ready(i)){s.stage='explore';s.room=i;break;}}
if(['talk','push','void'].includes(s.stage)&&!photoReady())s.stage='photo';
if(s.stage==='talk'&&s.talkIndex>7&&!s.choice)s.talkIndex=7;
if(['push','void'].includes(s.stage)&&(s.talkIndex!==9||!s.choice)){s.stage='talk';s.talkIndex=s.choice?9:7;}
if(s.stage==='void')showVoid();else if(s.stage==='push')showPush();else if(s.stage==='talk')showTalk();else if(s.stage==='photo')showPhoto();else showRoom();
})();
