'use strict';

/* Nochebuena: 00:00 del 24 de diciembre de 2026 en Guadalajara (UTC−06:00).
   Este reloj es una espera visual; no constituye autenticación ni embargo de contenido. */
const OPEN_AT = new Date('2026-12-24T00:00:00-06:00').getTime();
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const STORAGE_KEY = 'un-mar-de-navidad-v1';
const safeStore = {
  read() { try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; } catch { return {}; } },
  write(value) { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(value)); return true; } catch { return false; } }
};
const savedState = safeStore.read();
const state = {
  opened: Array.isArray(savedState.opened) ? savedState.opened : [],
  coupons: savedState.coupons && typeof savedState.coupons === 'object' ? savedState.coupons : {},
  motion: Boolean(savedState.motion),
};
function persist() { return safeStore.write(state); }

const qualities = [
  ['☀','Tu sonrisa','De esas sonrisas que dan ganas de guardar en un rincón bonito de la memoria. Me gusta lo mucho que puede alegrar un momento.'],
  ['♫','Tu amor por la música','Me encanta que tengas un universo de canciones y sonidos. Que nunca te falte esa emoción de escuchar tu favorita.'],
  ['☾','La tranquilidad','Hay algo muy bonito en hablar contigo. Me hace sentir como si por un ratito pudiera bajar el volumen del mundo.'],
  ['♡','Tu ternura','Tu forma de ser tiene pequeños detalles encantadores. Me gusta que lo bonito no tenga que ser exagerado.'],
  ['🌷','Lo hermosa que eres','Bonita, linda, preciosa, hermosa. Y no solo cuando sonríes: también cuando eres tú, sin tener que esforzarte por impresionar.'],
  ['✧','Tu esencia','Lo que más me gusta de conocerte es descubrir que cada día hay más detalles que te hacen única.'],
  ['🌊','Mi caballita de mar','Un apodo tan peculiar como adorable, para alguien capaz de hacer que un día normal se sienta especial.'],
  ['✦','Tus pequeñas ocurrencias','Me encantan los ratitos en que una tontería termina provocando una risa genuina. Nunca subestimes el poder de divertirte.'],
  ['🍯','Tu dulzura','Deseo que recibas tanta amabilidad como la que eres capaz de transmitir en los momentos pequeños.'],
  ['🦋','Tu libertad','Me gusta que tengas tus propios gustos, tus ideas y tus tiempos. Ojalá nunca renuncies a lo que te hace feliz.'],
  ['❀','Tu forma de estar','A veces no hace falta hacer algo extraordinario. La buena compañía, la conversación y un ratito en paz pueden ser suficientes.'],
  ['✨','Todo lo que aún descubrirás','Tienes un mundo de posibilidades delante de ti. Me da alegría pensar en todas las cosas hermosas que todavía puedes vivir.'],
];

const gifts = [
  {id:'tranquility',icon:'☾',title:'Un ratito de paz',hint:'Para cuando quieras descansar',text:'Caballita de mar, este regalito es una pausa. Hoy no tienes que demostrar nada, no necesitas resolver todo y no tienes que ser fuerte a cada instante. Ojalá puedas encontrar un silloncito cómodo, una canción tranquila y unos minutos que sean solo tuyos.'},
  {id:'smile',icon:'🌷',title:'Una sonrisa bonita',hint:'Para iluminar cualquier día',text:'Si pudiera envolver una de tus sonrisas para guardarla entre las luces de Navidad, creo que sería de mis adornos favoritos. Hay algo en ellas que me hace recordar que las mejores cosas de la vida suelen ser las más sencillas.'},
  {id:'strength',icon:'✦',title:'Un poquito de ánimo',hint:'Para los días complicados',text:'Recuerda que los días pesados no dicen nada malo sobre quién eres. Date permiso de aprender, equivocarte, volver a empezar y pedir ayuda. Eres valiosa incluso cuando no te sientes brillante. Y cada pequeño paso merece ser reconocido.'},
  {id:'music',icon:'🎶',title:'Una canción imaginaria',hint:'Para tu universo musical',text:'Si pudiera dedicarte una canción hecha de pequeños momentos, tendría una melodía dulce, un poquito de timidez, risas de fondo y un silencio que se sintiera bien. Que la música te siga acompañando y te haga bailar hasta cuando estés solita.'},
  {id:'stars',icon:'🌟',title:'Un puñado de estrellas',hint:'Para tus deseos',text:'Deseo que todos esos sueños que guardas en tu corazón encuentren un camino. Tal vez no todos sucedan de la manera que imaginas, pero que tengas la paciencia de descubrir nuevas posibilidades y la valentía de perseguir las que de verdad te emocionan.'},
  {id:'chocolate',icon:'🍫',title:'Un chocolatito virtual',hint:'Porque la vida también es dulce',text:'Este chocolate imaginario viene con extra de cariño. Para que te des un gustito, para que una tarde normal se convierta en una tarde bonita y para recordarte que mereces regalarte pequeñas alegrías sin tener que ganártelas.'},
  {id:'seahorse',icon:'🐚',title:'Un mar de calma',hint:'Para mi caballita de mar',text:'Que tus días tengan la serenidad del mar cuando está tranquilo. Que encuentres tus propias corrientes, tus propios destinos y esos rincones donde puedas respirar sin sentir prisa. Me encanta el apodo de caballita de mar porque me recuerda a algo delicado, extraordinario y libre.'},
  {id:'laughter',icon:'😄',title:'Un poquito de risa',hint:'Para reír sin tanta seriedad',text:'Espero que nunca te falte la capacidad de reírte de una tontería, de hacer bromas inesperadas, de disfrutar una comida rica y de encontrar felicidad en cosas tan absurdas como un cereal de colores. A veces esas son las mejores historias.'},
  {id:'kindness',icon:'♡',title:'Un recordatorio bonito',hint:'Para ser amable contigo',text:'Cristina, lo hermoso de ti no depende de tener un día perfecto, de estar siempre arreglada, de sonreír todo el tiempo o de complacer a nadie. Tu valor no desaparece cuando estás cansada. Háblate bonito y cuídate con la misma ternura con la que cuidarías a alguien que quieres.'},
  {id:'hope',icon:'🕯️',title:'Una lucecita',hint:'Para lo que viene',text:'Ojalá el año que comienza esté lleno de nuevas canciones, oportunidades, descubrimientos, conversaciones que te hagan bien y planes que te ilusionen. Que cada pequeño logro te recuerde lo mucho que has avanzado. Y que los momentos difíciles también te encuentren rodeada de cariño.'},
  {id:'hug',icon:'🧸',title:'Un abrazo en palabras',hint:'Para que lo leas cuando quieras',text:'Imagina un abrazo suave, de esos que no piden ninguna explicación. Eso es este regalo: un ratito de calidez a la distancia. Si hoy necesitas descansar de todo, está bien. Si hoy quieres celebrar, también. Que tu Navidad sea exactamente tan tranquila o tan alegre como tú la quieras.'},
  {id:'thanks',icon:'💌',title:'Un gracias sincero',hint:'Para cerrar con cariño',text:'Gracias por los ratitos compartidos, por las conversaciones, las sonrisas y las bromas. Me hace feliz conocerte. No hace falta convertir lo bonito en algo complicado; basta con apreciar esos pequeños momentos, respetar nuestros tiempos y seguir siendo nosotros mismos. Feliz Navidad, preciosa.'}
];

const starMessages = [
  'Respira. No necesitas tener todas las respuestas hoy.',
  'Tu sonrisa es bonita, pero también es válido descansar de sonreír.',
  'El día se hace más ligero cuando te tratas con cariño.',
  'Que encuentres canciones que te hagan sentir en casa.',
  'A veces el mejor plan es no tener ningún plan.',
  'Eres más que una lista de pendientes.',
  'Tus sueños merecen tiempo, así como tú mereces descanso.',
  'Haz lo que te haga bien, aunque sea algo pequeño.',
  'Una taza de algo rico y una canción pueden salvar una tarde.',
  'Nunca es tarde para volver a empezar despacito.',
  'Que la vida te regale motivos para sentirte orgullosa de ti.',
  'La calma también es una forma de felicidad.',
  'Lo bonito no siempre tiene que ser perfecto.',
  'No necesitas compararte con nadie para saber que vales.',
  'Ojalá hoy te encuentres con una sorpresa que te haga reír.',
  'Pequeña caballita de mar: nada a tu ritmo.',
  'Que los días difíciles no te hagan olvidar los bonitos.',
  'Celebra tus logros, aunque nadie más los vea.',
  'Tu historia merece capítulos llenos de paz y libertad.',
  'Si quieres llorar, reír o descansar, puedes hacer espacio para todo eso.',
  'Quédate con las personas y los momentos que te hacen sentir tranquila.',
  'Nunca subestimes la magia de disfrutar un pequeño gustito.',
  'No olvides que puedes cambiar de opinión; tus decisiones son tuyas.',
  'Que esta Navidad te regale exactamente lo que tu corazón necesita.'
];
const heroMessages = [
  'Que tu sonrisa encuentre muchísimos motivos para aparecer. ♡',
  'Caballita de mar, que tengas una Nochebuena tan bonita como tú.',
  'Bonita: no olvides guardar un ratito del día solo para ti.',
  'Preciosa, que las luces de Navidad iluminen todos tus planes.',
  'Que hoy suene bonito, que huela a hogar y que se sienta a paz.'
];

const coupons = [
  {id:'food',emoji:'🍽️',title:'Cupón para comer',description:'Tú eliges el lugar, el antojo y hasta el postre. Desde unos taquitos hasta una comida especial, lo que te haga ilusión.',detail:'¿Desayuno, comida, cena o postrecito? Elige lo que se te antoje. Si queremos usarlo, acordaremos el día y nos daremos tiempo para disfrutarlo.',code:'NAV-01'},
  {id:'outing',emoji:'🌷',title:'Cupón para una salida',description:'Una vuelta, un billar, un cafecito, una caminata o una aventura espontánea. Tú decides el plan.',detail:'Puedes proponer ese lugar al que siempre has querido ir, o elegir algo sencillo y tranquilo. Planearemos todo entre los dos, sin prisas.',code:'NAV-02'},
  {id:'cinema',emoji:'🍿',title:'Cupón para ir al cine',description:'La película la eliges tú. Palomitas, boletos y un ratito sin pensar en los pendientes.',detail:'Una comedia, algo musical, de aventuras o terror, ¡lo que tú quieras! Escogemos juntos el horario que nos quede cómodo.',code:'NAV-03'},
  {id:'travel',emoji:'🗺️',title:'Cupón para un viaje',description:'Un destino que te ilusione. Un paseo de un día o una escapada planeada con calma y de común acuerdo.',detail:'Tú propones a dónde te gustaría ir. Si ambos queremos, buscaremos una fecha, presupuesto e itinerario que nos vengan bien. No hay compromiso ni prisa.',code:'NAV-04'}
];

const wishes = [
  'Que el próximo año te encuentre sonriendo por cosas simples y viviendo las cosas bonitas a tu propio ritmo.',
  'Que tu mundo esté lleno de aventuras que elijas, música que ames y gente que respete tu corazón.',
  'Que la vida te regale una Navidad muy dulce y un año donde se cumplan pequeños sueños.',
  'Que siempre encuentres un lugar donde sentirte tranquila, libre y querida.'
];

let launched = false;
let timer = null;
let activeGift = null;
let activeCoupon = null;
let lastStar = -1;
let lastHero = -1;
let lastWish = -1;

function formatTime(n) { return String(n).padStart(2, '0'); }
function checkCountdown() {
  const remaining = OPEN_AT - Date.now();
  if (remaining <= 0) {
    clearInterval(timer);
    launch();
    return;
  }
  const total = Math.ceil(remaining / 1000);
  $('#days').textContent = formatTime(Math.floor(total / 86400));
  $('#hours').textContent = formatTime(Math.floor(total / 3600) % 24);
  $('#minutes').textContent = formatTime(Math.floor(total / 60) % 60);
  $('#seconds').textContent = formatTime(total % 60);
}
function launch() {
  if (launched) return;
  launched = true;
  $('#locked').hidden = true;
  $('#celebration').hidden = false;
  renderQualities();
  renderGifts();
  renderStars();
  renderCoupons();
  renderPiano();
  installScrollEffects();
  updateProgress();
  if (location.hash) requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView());
}

function renderQualities() {
  const grid = $('#qualities');
  qualities.forEach(([icon,title,description]) => {
    const article = document.createElement('article');
    article.className = 'quality';
    const mark = document.createElement('div');
    mark.className = 'quality-icon'; mark.textContent = icon; mark.setAttribute('aria-hidden','true');
    const h = document.createElement('h3'); h.textContent = title;
    const p = document.createElement('p'); p.textContent = description;
    article.append(mark,h,p); grid.append(article);
  });
}
function renderGifts() {
  const colors = [['#bd8189','#d6a0a0'],['#63958b','#a2bfa6'],['#987da2','#b6a0bc'],['#ac8d6c','#c5a98b']];
  $('#gift-grid').replaceChildren();
  gifts.forEach((gift,i) => {
    const button = document.createElement('button');
    button.type = 'button'; button.className = 'gift-card';
    button.dataset.id = gift.id;
    button.style.setProperty('--gift',colors[i % colors.length][0]);
    button.style.setProperty('--lid',colors[i % colors.length][1]);
    button.innerHTML = '<span class="tag"></span><div class="gift-box" aria-hidden="true"><i></i><b></b></div><h3></h3><p></p>';
    $('h3',button).textContent = gift.title;
    $('p',button).textContent = gift.hint;
    button.addEventListener('click', () => openGift(gift,button));
    $('#gift-grid').append(button);
  });
  updateProgress();
}
function openGift(gift,button) {
  activeGift = gift;
  const fresh = !state.opened.includes(gift.id);
  if (fresh) { state.opened.push(gift.id); persist(); }
  updateProgress();
  $('#gift-dialog-label').textContent = 'Un regalito navideño';
  $('#gift-dialog-icon').textContent = gift.icon;
  $('#gift-dialog-title').textContent = gift.title;
  $('#gift-dialog-text').textContent = gift.text;
  $('#gift-dialog').showModal();
  if (fresh) burst(button);
}
function updateProgress() {
  const count = gifts.filter(g => state.opened.includes(g.id)).length;
  $('#gift-count').textContent = count+' de '+gifts.length+' regalos';
  $('#gift-progress-label').textContent = count+' de '+gifts.length+' descubiertos';
  $('#gift-progress').style.width = (count/gifts.length*100)+'%';
  $('.progress-track').setAttribute('aria-valuenow',String(count));
  $('#all-gifts').hidden = count !== gifts.length;
  $$('.gift-card').forEach(button => {
    const opened = state.opened.includes(button.dataset.id);
    button.classList.toggle('opened',opened);
    $('.tag',button).textContent = opened ? '✓ Abierto' : '✧';
    button.setAttribute('aria-label', (opened ? 'Volver a abrir ' : 'Abrir ') + $('h3',button).textContent);
  });
}
function renderStars() {
  const places = [[26,22],[55,13],[81,30],[47,36],[16,43],[69,51],[43,62],[85,71],[24,76],[61,84],[38,87],[78,14]];
  places.forEach(([x,y],i) => {
    const button = document.createElement('button');
    button.type = 'button'; button.className = 'star-button';
    button.style.left=x+'%'; button.style.top=y+'%';
    button.style.setProperty('--star-size',(19 + i%4*5)+'px');
    button.style.setProperty('--star-delay',(i*.33)+'s');
    button.textContent = i%3===1?'✧':'✦';
    button.setAttribute('aria-label','Descubrir estrella '+(i+1));
    button.addEventListener('click',()=>showStar((i + Math.floor(Math.random()*2)*12)%starMessages.length,button));
    $('#star-field').append(button);
  });
}
function randomIndex(length,last) {
  if (length < 2) return 0;
  let next = Math.floor(Math.random()*length);
  if (next===last) next=(next+1)%length;
  return next;
}
function showStar(index,button) {
  if (index===lastStar) index=randomIndex(starMessages.length,lastStar);
  lastStar=index;
  $$('.star-button').forEach(x=>x.classList.toggle('selected',x===button));
  const target=$('#star-message'); $('p',target).textContent=starMessages[index];
  target.classList.remove('flash'); requestAnimationFrame(()=>target.classList.add('flash'));
  if(button) burst(button,12);
}
function renderCoupons() {
  const grid=$('#coupon-grid'); grid.replaceChildren();
  coupons.forEach((coupon,i)=>{
    const article=document.createElement('article');
    article.className='coupon'; article.dataset.id=coupon.id;
    article.innerHTML='<div class="coupon-content"><div class="coupon-emoji" aria-hidden="true"></div><h3></h3><p></p><button class="coupon-button" type="button"></button></div><div class="coupon-stub" aria-hidden="true"><span></span><span>Vale por un momento</span></div>';
    $('.coupon-emoji',article).textContent=coupon.emoji;
    $('h3',article).textContent=coupon.title;
    $('p',article).textContent=coupon.description;
    $('.coupon-stub span',article).textContent=String(i+1).padStart(2,'0');
    $('.coupon-button',article).addEventListener('click',()=>openCoupon(coupon));
    grid.append(article);
  });
  updateCoupons();
}
function updateCoupons() {
  $$('.coupon').forEach(card=>{
    const isSaved=Object.prototype.hasOwnProperty.call(state.coupons,card.dataset.id);
    card.classList.toggle('saved',isSaved);
    $('.coupon-button',card).textContent=isSaved?'✓ Ver o editar mi idea':'Abrir mi cupón →';
  });
}
function openCoupon(coupon) {
  activeCoupon=coupon;
  $('#coupon-dialog-icon').textContent=coupon.emoji;
  $('#coupon-dialog-title').textContent=coupon.title;
  $('#coupon-dialog-text').textContent=coupon.detail;
  $('#coupon-idea').value=typeof state.coupons[coupon.id]==='string'?state.coupons[coupon.id]:'';
  $('#copy-fallback').hidden=true;
  $('#coupon-status').textContent='Nada se envía automáticamente.';
  $('#coupon-dialog').showModal();
}
function saveCoupon(event) {
  event.preventDefault();
  if(!activeCoupon) return;
  state.coupons[activeCoupon.id]=$('#coupon-idea').value.trim().slice(0,400);
  const stored=persist();
  updateCoupons();
  $('#coupon-status').textContent=stored?'¡Idea guardada en este dispositivo! ♡':'Idea guardada solo durante esta visita. ♡';
  burst($('#coupon-dialog'),15);
}
async function copyCoupon() {
  if(!activeCoupon) return;
  const idea=$('#coupon-idea').value.trim();
  const text='🎟️ '+activeCoupon.title+' · '+activeCoupon.code+'\nUn mar de Navidad\n'+(idea?'Mi idea: '+idea+'\n':'')+'Cuando ambos podamos y queramos, lo planeamos. ♡';
  try {
    if(!navigator.clipboard?.writeText) throw Error('Clipboard no disponible');
    await navigator.clipboard.writeText(text);
    $('#coupon-status').textContent='¡Cupón copiado! Tú decides si lo compartes.';
  } catch {
    // Una alternativa manual conserva el control en el dispositivo.
    $('#copy-fallback').hidden=false;
    $('#copy-fallback').value=text;
    $('#copy-fallback').focus(); $('#copy-fallback').select();
    $('#coupon-status').textContent='El cupón está seleccionado. Puedes copiarlo manualmente.';
  }
}

const noteInfo = [
  ['Do',261.6256,'A'],['Re',293.6648,'S'],['Mi',329.6276,'D'],['Fa',349.2282,'F'],
  ['Sol',391.9954,'G'],['La',440.0,'H'],['Si',493.8833,'J'],['Do',523.2511,'K']
];
// Melodía original: cinco pequeños motivos diferentes, no corresponde a una canción existente.
const melody = [
  [0,0,.53],[2,.62,.38],[4,1.11,.48],[5,1.72,.65],[4,2.48,.37],[2,2.97,.57],
  [1,3.71,.42],[3,4.23,.43],[5,4.76,.56],[7,5.52,.75],[6,6.42,.38],[4,6.91,.68],
  [2,7.69,.43],[4,8.23,.43],[7,8.77,.50],[5,9.39,.45],[3,9.95,.43],[1,10.49,.75],
  [0,11.40,.55],[3,12.05,.44],[2,12.62,.44],[4,13.19,.66],[1,14.00,.48],[0,14.59,1.6]
];
let audioContext = null;
let master = null;
let playing = false;
let endTimer = null;
let displayTimers = [];
let scheduledNodes = [];
let recording = false;
let recStart = 0;
let recorded = [];
async function getAudio() {
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!Audio) { $('#music-status').textContent='Este navegador no admite el audio interactivo.'; return false; }
  try {
    if (!audioContext) {
      audioContext = new Audio();
      master = audioContext.createGain();
      master.gain.value = .35;
      master.connect(audioContext.destination);
    }
    if (audioContext.state === 'suspended') await audioContext.resume();
    return true;
  } catch {
    $('#music-status').textContent='No pudimos iniciar el sonido. Intenta nuevamente tocando una tecla.';
    return false;
  }
}
function bell(index,start,duration=.65) {
  const frequency=noteInfo[index][1];
  const o=audioContext.createOscillator(),over=audioContext.createOscillator(),gain=audioContext.createGain(),overGain=audioContext.createGain();
  o.type='sine'; o.frequency.value=frequency;
  over.type='sine'; over.frequency.value=frequency*2.002;
  overGain.gain.value=.18;
  gain.gain.setValueAtTime(.0002,start);
  gain.gain.exponentialRampToValueAtTime(.28,start+.015);
  gain.gain.exponentialRampToValueAtTime(.0001,start+duration);
  o.connect(gain); over.connect(overGain); overGain.connect(gain); gain.connect(master);
  scheduledNodes.push(o,over);
  const disconnect=()=>{try{o.disconnect();over.disconnect();gain.disconnect();overGain.disconnect();}catch{}scheduledNodes=scheduledNodes.filter(x=>x!==o&&x!==over);};
  o.onended=disconnect;
  o.start(start); over.start(start); o.stop(start+duration+.02);over.stop(start+duration+.02);
}
function highlightNote(i) {
  const key=$('.piano-key[data-index="'+i+'"]');
  if(!key) return;
  key.classList.add('active'); $('#note-indicator').textContent=noteInfo[i][0]+' ♫';
  setTimeout(()=>key.classList.remove('active'),170);
}
async function pressNote(i) {
  highlightNote(i);
  if(recording&&recorded.length<64) {
    recorded.push([i,(performance.now()-recStart)/1000,.55]);
    updateRecordStatus();
  }
  if(await getAudio()) bell(i,audioContext.currentTime+.015,.63);
}
function renderPiano() {
  noteInfo.forEach(([label,_,letter],i)=>{
    const key=document.createElement('button');
    key.type='button';key.className='piano-key';key.dataset.index=String(i);
    key.setAttribute('aria-label',label+(i===7?' agudo':'')+' ('+letter+')');
    key.innerHTML='<strong></strong><small></small>';
    $('strong',key).textContent=label;$('small',key).textContent=letter;
    key.addEventListener('click',()=>pressNote(i));
    $('#piano-keys').append(key);
  });
}
function clearSong(silent=false) {
  if(endTimer) clearTimeout(endTimer);
  displayTimers.forEach(clearTimeout);displayTimers=[];
  scheduledNodes.forEach(node=>{try{node.stop();}catch{}});
  scheduledNodes=[];
  playing=false;$('#play-song').disabled=false;$('#stop-song').disabled=true;$('#replay-notes').disabled=recorded.length===0||recording;
  if(!silent) $('#music-status').textContent='Melodía detenida. Puedes escucharla cuando quieras.';
}
async function playSequence(sequence, label, accompaniment=false) {
  if(playing||!sequence.length) return;
  if(!await getAudio()) return;
  playing=true;$('#play-song').disabled=true;$('#stop-song').disabled=false;$('#replay-notes').disabled=true;
  $('#music-status').textContent='Escuchando: '+label+' ♫';
  const start=audioContext.currentTime+.12;
  const offset=sequence[0][1];
  let total=0;
  sequence.forEach(([index,time,duration])=>{
    const t=time-offset; bell(index,start+t,duration);
    displayTimers.push(setTimeout(()=>highlightNote(index),Math.max(0,(t+.12)*1000)));
    total=Math.max(total,t+duration);
  });
  if(accompaniment) {
    [[0,0,1.8],[4,1.9,1.42],[1,3.75,1.8],[4,5.9,1.4],[2,7.7,1.8],[3,9.5,1.4],[0,11.4,1.85],[4,13.4,1.25],[0,14.7,1.5]].forEach(([i,t,d])=>bell(i,start+t,d));
  }
  endTimer=setTimeout(()=>{clearSong(true);$('#music-status').textContent='♫ Fin de la melodía. ¡Gracias por escuchar!';},(total+.33)*1000);
}
function updateRecordStatus(){
  $('#record-notes').textContent=recording?'■ Terminar grabación':'● Grabar notas';
  $('#replay-notes').disabled=recording||playing||!recorded.length;
  $('#clear-notes').disabled=recording||!recorded.length;
  $('#record-status').textContent=recording?'Grabando '+recorded.length+' de 64 notas…':recorded.length?'Grabaste '+recorded.length+' notas. No se envían a ningún servidor.':'Tus notas se quedan en este dispositivo durante tu visita.';
}
function toggleRecord(){
  if(recording){recording=false;updateRecordStatus();return;}
  if(playing) clearSong();
  recorded=[];recording=true;recStart=performance.now();updateRecordStatus();
}

function makeSnow() {
  for (let i=0;i<38;i++) {
    const flake=document.createElement('span'); flake.className='snowflake';
    flake.style.setProperty('--size',(1+Math.random()*3)+'px');
    flake.style.setProperty('--left',Math.random()*100+'%');
    flake.style.setProperty('--delay',(-Math.random()*20)+'s');
    flake.style.setProperty('--duration',(12+Math.random()*18)+'s');
    flake.style.setProperty('--drift',(-35+Math.random()*70)+'px');
    $('#snow').append(flake);
  }
}
function burst(element,amount=21) {
  if(state.motion||matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const rect=element.getBoundingClientRect();
  const colors=['#f0c587','#f4b3bc','#b9e2ce','#ffefce'];
  for(let i=0;i<amount;i++){
    const particle=document.createElement('span');particle.className='particle';particle.textContent=['✦','✧','♡'][i%3];
    particle.style.setProperty('--particle-color',colors[i%4]);
    particle.style.setProperty('--particle-size',(12+Math.random()*13)+'px');
    particle.style.setProperty('--particle-x',rect.left+rect.width/2+'px');
    particle.style.setProperty('--particle-y',Math.min(innerHeight-30,rect.top+rect.height/2)+'px');
    particle.style.setProperty('--particle-dx',(-110+Math.random()*220)+'px');
    particle.style.setProperty('--particle-dy',(-145+Math.random()*210)+'px');
    particle.style.setProperty('--particle-turn',(-150+Math.random()*300)+'deg');
    $('#confetti').append(particle);
    particle.addEventListener('animationend',()=>particle.remove(),{once:true});
    setTimeout(()=>particle.remove(),1350);
  }
}
function installScrollEffects() {
  if(!('IntersectionObserver' in window))return;
  document.body.classList.add('js-animation');
  const revealObserver=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');revealObserver.unobserve(entry.target);}});
  },{threshold:.07});
  $$('.reveal').forEach(section=>revealObserver.observe(section));
  const linkObserver=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{if(entry.isIntersecting){$$('.chapter-nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+entry.target.id));}});
  },{rootMargin:'-15% 0px -65% 0px'});
  $$('.section').forEach(section=>linkObserver.observe(section));
}
function setMotion() {
  document.body.classList.toggle('motion-off',state.motion);
  $('#motion-toggle').setAttribute('aria-pressed',String(state.motion));
  $('#motion-toggle').setAttribute('aria-label',state.motion?'Reactivar animaciones':'Pausar animaciones');
  $('#motion-toggle').title=state.motion?'Reactivar animaciones':'Pausar animaciones';
  $('#motion-toggle').textContent=state.motion?'✦':'❄';
}
function init() {
  makeSnow();
  setMotion();
  $('#motion-toggle').addEventListener('click',()=>{state.motion=!state.motion;persist();setMotion();});
  $('#first-spark').addEventListener('click',()=>{lastHero=randomIndex(heroMessages.length,lastHero);$('#hero-message').textContent=heroMessages[lastHero];burst($('#first-spark'));});
  $('#random-star').addEventListener('click',()=>showStar(randomIndex(starMessages.length,lastStar),null));
  $('#final-wish').addEventListener('click',()=>{lastWish=randomIndex(wishes.length,lastWish);$('#final-message').textContent=wishes[lastWish];burst($('#final-wish'),35);});
  $$('[data-close]').forEach(button=>button.addEventListener('click',()=>button.closest('dialog').close()));
  $$('dialog').forEach(dialog=>dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();}));
  $('#coupon-form').addEventListener('submit',saveCoupon);
  $('#copy-coupon').addEventListener('click',copyCoupon);
  $('#play-song').addEventListener('click',()=>playSequence(melody,'Un mar de luces',true));
  $('#stop-song').addEventListener('click',()=>clearSong());
  $('#record-notes').addEventListener('click',toggleRecord);
  $('#replay-notes').addEventListener('click',()=>playSequence(recorded,'Tus propias notas'));
  $('#clear-notes').addEventListener('click',()=>{if(playing)clearSong();recorded=[];updateRecordStatus();});
  document.addEventListener('keydown',e=>{
    if(!launched||e.repeat||e.ctrlKey||e.metaKey||e.altKey||e.target.matches('textarea,input,button')||document.querySelector('dialog[open]'))return;
    const panel=$('#musica').getBoundingClientRect();
    if(panel.top>=innerHeight||panel.bottom<=0)return;
    const key=noteInfo.findIndex(note=>note[2]===e.key.toUpperCase());
    if(key!==-1)pressNote(key);
  });
  timer=setInterval(checkCountdown,1000);
  checkCountdown();
}
init();
