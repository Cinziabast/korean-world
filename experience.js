/* Korean World — experiencia visual y música opcional. */
(() => {
  const q = id => document.getElementById(id);
  const mascot = q('mascot-animated'), stage = mascot.closest('.mascot-stage');
  const title = q('mascot-line'), subtitle = q('mascot-subline');
  const frames = [
    ['img/mascota.webp','¡Annyeong! ♡','¿Qué se te antoja hoy?',false,3000],
    ['img/animacion/pose-1.webp','¡Ramen time!','맛있겠다! · ¡Qué rico!',false,1250],
    ['img/animacion/pose-2.webp','¡Ñam, ñam!','Un poquito más…',false,1250],
    ['img/animacion/pose-3.webp','¡Masisseoyo!','맛있어요! · ¡Delicioso!',true,1500],
    ['img/animacion/pose-4.webp','¡Saranghae! ♡','사랑해요 · ¡Con amor!',true,2200]
  ];
  let ready = false, index=0, elapsed=0;
  Promise.all(frames.map(([src]) => new Promise((resolve) => {
    const image=new Image();image.onload=()=>resolve(true);image.onerror=()=>resolve(false);image.src=src;
  }))).then(results=>{ready=results.every(Boolean)});
  function showFrame(n) {
    const [src, line, sub, hearts]=frames[n];
    mascot.src=src; title.textContent=line; subtitle.textContent=sub;
    stage.classList.toggle('heart-reaction',hearts);
    stage.classList.toggle('is-eating',n!==0);
  }
  setInterval(()=>{
    if(!ready || motionPaused || document.hidden || !stage.getClientRects().length || q('welcome-dialog').hasAttribute('open') || q('cart').open || q('recipe-dialog').open || q('product-detail').open)return;
    const bounds=stage.getBoundingClientRect();
    if(bounds.bottom<0 || bounds.top>window.innerHeight)return;
    elapsed+=125;
    if(elapsed>=frames[index][4]){index=(index+1)%frames.length;elapsed=0;showFrame(index)}
  },125);

  // Try unmuted autoplay. If the browser blocks it, retry on the first
  // permitted gesture. A deliberate pause always overrides automatic playback.
  const music=q('kw-music'), toggle=q('music-toggle');
  music.volume=.22;
  let userPaused=false, starting=false;
  try{userPaused=sessionStorage.getItem('kw-music-paused-v10')==='1'}catch{}
  const setPausedPreference=value=>{
    userPaused=value;
    try{sessionStorage.setItem('kw-music-paused-v10',value?'1':'0')}catch{}
  };
  const updateMusic=()=>{
    const playing=!music.paused;
    toggle.setAttribute('aria-pressed',String(playing));
    toggle.textContent=playing?'❚❚ Pausar música':'♫ Activar música';
  };
  async function tryMusic(){
    if(userPaused || starting || !music.paused || document.hidden)return;
    starting=true;
    try{await music.play()}catch{ /* autoplay policy: next interaction retries */ }
    finally{starting=false;updateMusic()}
  }
  toggle.addEventListener('click',()=>{
    if(!music.paused || starting){
      setPausedPreference(true);music.pause();updateMusic();
    }else{
      setPausedPreference(false);tryMusic();
    }
  });
  function firstInteraction(event){
    // The music control handles its own click; don't start and pause together.
    if(event.target && event.target.closest && event.target.closest('#music-toggle'))return;
    if(!userPaused && music.paused)tryMusic();
  }
  ['pointerup','touchend','click','keydown'].forEach(type=>
    document.addEventListener(type,firstInteraction,{passive:true}));
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)tryMusic()});
  music.addEventListener('play',()=>{if(userPaused)music.pause();updateMusic()});
  music.addEventListener('pause',updateMusic);
  if(userPaused){music.autoplay=false;music.pause()}else tryMusic();
  updateMusic();

  const dialog=q('welcome-dialog');
  let seen=false;
  try{seen=sessionStorage.getItem('kw-welcome-v7')==='1'}catch{}
  function dismiss(){
    if(typeof dialog.close==='function' && dialog.open)dialog.close();
    else {dialog.removeAttribute('open');dialog.classList.remove('welcome-fallback')}
  }
  q('welcome-close').addEventListener('click',dismiss);
  q('welcome-all').addEventListener('click',()=>{dismiss();choose('Todos')});
  dialog.querySelectorAll('[data-welcome]').forEach(button=>button.addEventListener('click',()=>{
    dismiss();choose(button.dataset.welcome);
  }));
  dialog.addEventListener('click',event=>{if(event.target===dialog){
    const r=dialog.getBoundingClientRect();
    if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dismiss();
  }});
  // Show once per visit even if the visitor taps or scrolls on mobile.
  // Defer only when another dialog is active, the tab is hidden, or a field is being edited.
  let shown=seen;
  function maybeWelcome(){
    if(shown)return;
    const active=document.activeElement;
    const editing=active && (active.matches('input,textarea,select,[contenteditable="true"]'));
    if(document.hidden || editing || q('cart').open || q('recipe-dialog').open || q('product-detail').open){
      setTimeout(maybeWelcome,1000);return;
    }
    try{
      if(typeof dialog.showModal==='function')dialog.showModal();
      else {dialog.setAttribute('open','');dialog.classList.add('welcome-fallback')}
    }catch{
      if(!dialog.hasAttribute('open')){dialog.setAttribute('open','');dialog.classList.add('welcome-fallback')}
    }
    shown=true;
    try{sessionStorage.setItem('kw-welcome-v7','1')}catch{}
  }
  if(!shown)setTimeout(maybeWelcome,3500);
})();
