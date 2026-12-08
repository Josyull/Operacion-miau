// ==================== CONFIGURACIÓN EDITABLE ====================
// Cambia aquí diálogos, imágenes, ubicaciones y premio del capítulo.
const CONFIG = {
  day: 10,
  cats: [{name:'Fresita',image:'../assets/gatas/gata-1.jpg',sprite:'../assets/gatas/fresita.webp'},{name:'Tigre',image:'../assets/gatas/gata-2.jpg',sprite:'../assets/gatas/tigre.webp'}],
  villain: 'El Malvado Desconocido',
  reward: { name: 'Tu propio árbol de Navidad', image: '../assets/regalos/arbol.svg', text: '¡Has ganado un árbol de Navidad de verdad! Reclama tu recompensa en el mundo real.' },
  clues: { red: '4', gold: '7', green: '2' },
  rooms: {
    dormitorio: {name:'Dormitorio', image:'../assets/escenarios/dormitorio.svg', description:'¡Fresita y Tigre han desaparecido! Investiga la habitación y busca pistas.', exits:['pasillo','cocina'], objects:[
      {id:'letter',name:'Carta sobre la mesa',x:53.5,y:51,w:14,h:12},
      {id:'photos',name:'Retratos de las gatas',x:18,y:37.5,w:25,h:13},
      {id:'pillow',name:'Almohada',x:15,y:54,w:18,h:13},
      {id:'stocking',name:'Calcetín navideño',x:75,y:29,w:13,h:16},
      {id:'bedtracks',name:'Huellas junto a la cama',x:47,y:79,w:18,h:14}
    ]},
    pasillo: {name:'Pasillo',image:'../assets/escenarios/pasillo.svg',description:'Unas huellas diminutas atraviesan el pasillo. La puerta de la sala está cerrada.',exits:['dormitorio','sala'],objects:[
      {id:'frame',name:'Cuadro de estrella',x:50,y:33,w:24,h:24},
      {id:'tracks',name:'Huellas en el suelo',x:49,y:80,w:35,h:17},
      {id:'door',name:'Puerta de la sala',x:85,y:43,w:19,h:43}
    ]},
    cocina:{name:'Cocina',image:'../assets/escenarios/cocina.svg',description:'Huele a galletas. Alguien dejó varios objetos sobre la encimera.',exits:['dormitorio'],objects:[
      {id:'spoon',name:'Cuchara',x:23,y:46,w:15,h:15},
      {id:'jar',name:'Frasco de galletas',x:71,y:44,w:14,h:16},
      {id:'green',name:'Tarjeta en la ventana',x:51,y:32,w:11,h:13},
      {id:'cup',name:'Taza navideña',x:88,y:43,w:12,h:13}
    ]},
    sala:{name:'Sala',image:'../assets/escenarios/sala.svg',description:'Una chimenea encendida y un cofre misterioso. ¡Estás cerca!',exits:['pasillo'],objects:[
      {id:'chest',name:'Cofre misterioso',x:50,y:67,w:24,h:23},
      {id:'fire',name:'Chimenea',x:75,y:53,w:24,h:25},
      {id:'gift',name:'Caja decorativa',x:88,y:78,w:13,h:15}
    ]}
  }
};
// ==================== MOTOR DEL CAPÍTULO ====================
const $ = id => document.getElementById(id);
const storageKey='miau-level-10-v3';
const initial=()=>({room:'dormitorio',items:[],door:false,won:false});
let state=initial(), selected=null;
try {const saved=JSON.parse(localStorage.getItem(storageKey));if(saved && CONFIG.rooms[saved.room] && Array.isArray(saved.items))state={...initial(),...saved};}catch{}
const labels={photo:'🖼️ Fotos restauradas',letter:'💌 Carta',red:'🔴 Estrella roja',gold:'🟡 Estrella dorada',green:'🟢 Estrella verde',spoon:'🥄 Cuchara',key:'🗝️ Llave'};
function save(){try{localStorage.setItem(storageKey,JSON.stringify(state));}catch{}}
function has(id){return state.items.includes(id);}
function add(id){if(!has(id))state.items.push(id);save();inventory();}
function say(text){$('message').textContent=text;}
function inventory(){const el=$('inventory');el.replaceChildren();if(!state.items.length){el.textContent='Todavía no hay objetos.';return;}
  for(const item of state.items){const b=document.createElement('button');b.className='item'+(selected===item?' selected':'');b.type='button';b.textContent=labels[item]+(CONFIG.clues[item]?' · '+CONFIG.clues[item]:'');b.setAttribute('aria-pressed',String(selected===item));b.addEventListener('click',()=>{selected=selected===item?null:item;inventory();if(selected)say(CONFIG.clues[item]?`La tarjeta indica el número ${CONFIG.clues[item]}.`:`Objeto seleccionado: ${labels[item]}. Toca un lugar para usarlo.`);});el.append(b);}}
function enter(room){if(room==='sala'&&!state.door){say('La sala está cerrada. Busca una llave y úsala en la puerta del pasillo.');return;}state.room=room;selected=null;save();render();}
function render(){const room=CONFIG.rooms[state.room];$('roomName').textContent=room.name;$('background').src=room.image;$('background').alt='Ilustración de '+room.name;$('hotspots').replaceChildren();$('codePanel').hidden=true;$('photoPanel').hidden=true;$('photoFrames').replaceChildren();if(state.room==='dormitorio'){CONFIG.cats.forEach((cat,i)=>{const img=document.createElement('img');img.src=cat.image;img.alt=cat.name;img.className='framed-cat';img.style.left=(i===0?7.03:18.9)+'%';$('photoFrames').append(img);});}for(const obj of room.objects){const b=document.createElement('button');b.type='button';b.className='hotspot subtle';b.style.cssText=`left:${obj.x}%;top:${obj.y}%;width:${obj.w}%;height:${obj.h}%`;b.setAttribute('aria-label',obj.name);b.title=obj.name;b.dataset.object=obj.id;b.addEventListener('click',()=>interact(obj.id));$('hotspots').append(b);}
const nav=$('navigation');nav.replaceChildren();for(const roomId of room.exits){const b=document.createElement('button');b.type='button';b.className='secondary';b.textContent='→ '+CONFIG.rooms[roomId].name+(roomId==='sala'&&!state.door?' 🔒':'');b.addEventListener('click',()=>enter(roomId));nav.append(b);}say(room.description);inventory();if(state.won)showReward(false);}
function interact(id){switch(id){
case 'letter':add('letter');say(`«¡Jo, jo, jo! Me he llevado a Fresita y Tigre. Están bien, aunque Tigre ya inspeccionó mi castillo y Fresita me mira como si yo fuera el prisionero. Restaura las fotografías y busca las tres estrellas por la casa: roja, dorada y verde. Sus números abren mi cofre. — ${CONFIG.villain}»`);break;
case 'photos':if(has('photo')){say('Las fotos están restauradas. ¡Qué ganas de volver a verlas!');}else{openPhoto();}break;
case 'pillow':say('Dos montoncitos de pelo. Parece que durmieron aquí antes de desaparecer.');break;
case 'stocking':add('red');say('¡Dentro del calcetín hay una tarjeta con una estrella roja y el número '+CONFIG.clues.red+'!');break;
case 'bedtracks':say('Las huellas parecen dirigirse al pasillo. También puedes investigar la cocina.');break;
case 'frame':add('gold');say('Detrás del cuadro hay una tarjeta dorada con el número '+CONFIG.clues.gold+'.');break;
case 'tracks':say('Hay huellas de ambas gatas. Una parece haber arrastrado algo hasta la cocina.');break;
case 'spoon':add('spoon');say('Encontraste una cuchara larga. Podría servir para alcanzar algo.');break;
case 'jar':if(has('key')){say('Ya recuperaste la llave del frasco.');}else if(selected==='spoon'){add('key');selected=null;inventory();say('¡Sacaste una llave del fondo del frasco con la cuchara!');}else{say('Ves una llave en el fondo del frasco, pero tu mano no cabe. Usa un objeto del inventario.');}break;
case 'green':add('green');say('En la ventana hay una tarjeta verde con el número '+CONFIG.clues.green+'.');break;
case 'cup':say('Chocolate caliente... con una huellita de gato en el borde.');break;
case 'door':if(state.door){enter('sala');}else if(selected==='key'){state.door=true;save();enter('sala');say('¡La llave encaja! La sala está abierta.');}else{say('Necesitas seleccionar la llave del inventario y tocar la puerta.');}break;
case 'chest':if(state.won){showReward(true);}else if(!has('photo')){say('El cofre tiene una ranura con forma de fotografía. Restaura las fotos de tus gatas en el dormitorio.');}else if(!['red','gold','green'].every(has)){say('El cofre tiene tres estrellas. Encuentra las tres tarjetas antes de intentar abrirlo.');}else{$('codePanel').hidden=false;$('codePanel').scrollIntoView({behavior:'smooth',block:'nearest'});}break;
case 'fire':say('El fuego está calentito. Las gatas estarían encantadas aquí.');break;
case 'gift':say('Es una caja decorativa vacía. El verdadero regalo está en el cofre.');break;
}}
function showReward(scroll){$('rewardImage').src=CONFIG.reward.image;$('rewardName').textContent=CONFIG.reward.name;$('rewardText').textContent=CONFIG.reward.text;$('villainFinal').textContent=`«¡Así que lograste abrir mi cofre! Disfruta tu recompensa. Fresita y Tigre siguen conmigo, sanas y salvas. Mañana busca mis huellas en el bosque encantado.» — ${CONFIG.villain}`;$('reward').hidden=false;if(scroll)$('reward').scrollIntoView({behavior:'smooth',block:'nearest'});}
$('codeForm').addEventListener('submit',e=>{e.preventDefault();const answer=[...e.currentTarget.querySelectorAll('input')].map(i=>i.value).join('');if(answer===['red','gold','green'].map(k=>CONFIG.clues[k]).join('')&&['red','gold','green'].every(has)&&state.door&&has('photo')){state.won=true;save();finish(CONFIG.day);$('codePanel').hidden=true;say('¡Clic! El cofre se ha abierto. Dentro hay un mapa hacia el bosque encantado.');showReward(true);}else{$('codeFeedback').textContent='No encaja. Revisa las tarjetas y su orden.';}});
$('closeCode').addEventListener('click',()=>{$('codePanel').hidden=true;});
$('hint').addEventListener('click',()=>{const hints={dormitorio:'Revisa la carta, los retratos y el calcetín colgado en la pared.',pasillo:'Mira el cuadro. La llave de la sala está en otra habitación.',cocina:'Hay una cuchara y un frasco. Selecciona la cuchara en el inventario antes de tocar el frasco.',sala:'Reúne las tarjetas y toca el cofre. El orden de los colores importa.'};say(hints[state.room]);});
// Rompecabezas de fotos: intercambia dos fragmentos tocándolos.
let pieces=[3,0,1,2], picked=null;
function openPhoto(){pieces=[3,0,1,2];picked=null;$('photoPanel').hidden=false;drawPhoto();$('photoPanel').scrollIntoView({behavior:'smooth',block:'nearest'});}
function drawPhoto(){const grid=$('photoGrid');grid.replaceChildren();pieces.forEach((piece,i)=>{const b=document.createElement('button');b.type='button';b.className='photo-tile'+(picked===i?' picked':'');b.style.backgroundImage=`url('${CONFIG.cats[piece%2].image}')`;b.style.backgroundPosition=piece<2?'center top':'center bottom';b.setAttribute('aria-label',`Fragmento ${i+1}: ${CONFIG.cats[piece%2].name}, ${piece<2?'mitad superior':'mitad inferior'}`);b.setAttribute('aria-pressed',String(picked===i));b.addEventListener('click',()=>{if(picked===null){picked=i;}else{[pieces[picked],pieces[i]]=[pieces[i],pieces[picked]];picked=null;}if(pieces.every((n,j)=>n===j)){add('photo');$('photoPanel').hidden=true;say('¡Fotos de Fresita y Tigre restauradas! Conserva este recuerdo para abrir el cofre.');}else drawPhoto();});grid.append(b);});}
$('closePhoto').addEventListener('click',()=>{$('photoPanel').hidden=true;});
$('editZones').hidden=!preview;$('editZones').addEventListener('click',()=>{$('scene').classList.toggle('editor');$('editZones').textContent=$('scene').classList.contains('editor')?'Ocultar zonas':'Ver zonas';});
$('reset').addEventListener('click',()=>{if(!confirm('¿Reiniciar este capítulo y su inventario?'))return;state=initial();selected=null;save();try{localStorage.setItem('miau-completed-v3',JSON.stringify(completed().filter(d=>d!==CONFIG.day)));}catch{}$('reward').hidden=true;$('codeForm').reset();$('codeFeedback').textContent='';render();});
if(!available(CONFIG.day)){$('locked').hidden=false;}else{$('level').hidden=false;render();}
