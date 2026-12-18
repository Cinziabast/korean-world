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
    if(!ready || motionPaused || document.hidden || !stage.getClientRects().length || q('welcome-dialog').hasAttribute('open') || q('cart').open || q('recipe-dialog').open)return;
    const bounds=stage.getBoundingClientRect();
    if(bounds.bottom<0 || bounds.top>window.innerHeight)return;
    elapsed+=125;
    if(elapsed>=frames[index][4]){index=(index+1)%frames.length;elapsed=0;showFrame(index)}
  },125);

  // Official YouTube player, visible with its own native controls.
  // Automatic play only when the player is visible and no modal covers it.
  const songFrame=q('kw-youtube');
  let songPlayer=null, readySong=false, autoAttempted=false, songVisible=false;
  function modalOpen(){
    return ['welcome-dialog','cart','recipe-dialog'].some(id=>q(id)?.hasAttribute('open'));
  }
  function reconcileSong(){
    if(!readySong || !songPlayer)return;
    const allowed=songVisible&&!document.hidden&&!modalOpen();
    if(!allowed){
      if(songPlayer.getPlayerState()===1)songPlayer.pauseVideo();
      return;
    }
    if(!autoAttempted){
      autoAttempted=true;
      songPlayer.setVolume(28);
      songPlayer.playVideo();
    }
  }
  if(songFrame && 'IntersectionObserver' in window){
    new IntersectionObserver(entries=>{
      songVisible=entries[0].isIntersecting&&entries[0].intersectionRatio>.5;
      reconcileSong();
    },{threshold:[0,.51]}).observe(songFrame);
    window.onYouTubeIframeAPIReady=()=>{
      songPlayer=new YT.Player('kw-youtube',{events:{onReady:()=>{readySong=true;reconcileSong()},onStateChange:()=>{reconcileSong()}}});
    };
    if(window.YT&&typeof window.YT.Player==='function')window.onYouTubeIframeAPIReady();
    else{
      const api=document.createElement('script');
      api.src='https://www.youtube.com/iframe_api';
      api.async=true;document.head.appendChild(api);
    }
    document.addEventListener('visibilitychange',reconcileSong);
    const modalObserver=new MutationObserver(reconcileSong);
    ['welcome-dialog','cart','recipe-dialog'].forEach(id=>{const el=q(id);if(el)modalObserver.observe(el,{attributes:true,attributeFilter:['open']})});
  }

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
    if(document.hidden || editing || q('cart').open || q('recipe-dialog').open){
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
