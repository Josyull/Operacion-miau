// ===== CAMBIA TU MÚSICA AQUÍ =====
const MENU_FILE = 'ElCascanuecesMarcha.mp3'; // Fragmento incluido; reemplázalo por la grabación completa si quieres
const MENU_ONLINE = 'https://upload.wikimedia.org/wikipedia/commons/1/13/Dance_of_the_Sugar_Plum_Fairies_%28ISRC_USUAN1100270%29.mp3';
const LEVEL_FILE = 'ElCascanuecesDanzadelHada.mp3';
const MUSIC_VOLUME = 0.40;
const audio = document.getElementById('music');
const musicToggle = document.getElementById('musicToggle');
const musicStatus = document.getElementById('musicStatus');
if (audio && musicToggle) {
  const base = document.currentScript.src;
  const local = name => new URL('assets/musica/' + name, base).href;
  const sources = audio.dataset.track==='menu' ? [local(MENU_FILE), MENU_ONLINE, local(LEVEL_FILE)].filter(Boolean) : [local(LEVEL_FILE)];
  let track=0, playing=false, busy=false;
  audio.loop=true; audio.volume=MUSIC_VOLUME;
  function status(t){if(musicStatus)musicStatus.textContent=t;}
  function setTrack(){audio.src=sources[track];}
  setTrack();
  async function start(){
    if(busy)return; busy=true;
    for(;track<sources.length;track++){
      try{setTrack();await audio.play();playing=true;musicToggle.textContent='Ⅱ Pausar música';status(audio.dataset.track==='menu'?(track===2?'Suena la pista alternativa local.':'El cascanueces · Danza del Hada de Azúcar'):'');busy=false;return;}
      catch(e){if(e.name==='NotAllowedError'){status('Toca nuevamente para activar el sonido.');busy=false;return;}}
    }
    track=0;setTrack();playing=false;musicToggle.textContent='♫ Reintentar música';status('No se pudo reproducir la música.');busy=false;
  }
  musicToggle.addEventListener('click',()=>{if(playing&&!audio.paused){audio.pause();playing=false;musicToggle.textContent='♫ Activar música';}else start();});
}
