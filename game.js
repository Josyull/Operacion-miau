const GAME={year:2026, published:[10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29], timezone:'America/Lima'};
const titles=['Una Navidad sin gatas','El bosque encantado','La cabaña del abuelo gato','Isha, la guardiana del puente','El amigo entre los árboles','La biblioteca prohibida','El jardín de los ecos','La ciudad de la medianoche','El reino de las llamas','El reino de los eclipses','El paso de la avalancha','La torre del reflejo','El salón de las realidades','El mundo olvidado','La misión de Rocket','Una Navidad en otra realidad','El laberinto de las sombras','El ángel del vacío','Los ángeles del Vinilo','El corazón del castillo','El duelo contra el desconocido','El secreto del villano'];
const preview=location.protocol==='file:';
function today(){return new Intl.DateTimeFormat('en-CA',{timeZone:GAME.timezone,year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date()).filter(p=>p.type!=='literal').reduce((a,p)=>(a[p.type]=p.value,a),{});} 
function available(day){const d=today();return preview||Number(d.year+d.month+d.day)>=Number(`${GAME.year}12${day}`);} 
function completed(){try{return JSON.parse(localStorage.getItem('miau-completed-v3')||'[]').filter(n=>Number.isInteger(n));}catch{return [];}}
function finish(day){try{localStorage.setItem('miau-completed-v3',JSON.stringify([...new Set([...completed(),day])]));}catch{}}
