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
    if(!ready || motionPaused || document.hidden || !stage.getClientRects().length || q('welcome-dialog').open || q('cart').open || q('recipe-dialog').open)return;
    const bounds=stage.getBoundingClientRect();
    if(bounds.bottom<0 || bounds.top>window.innerHeight)return;
    elapsed+=125;
    if(elapsed>=frames[index][4]){index=(index+1)%frames.length;elapsed=0;showFrame(index)}
  },125);

  const music=q('kw-music'), toggle=q('music-toggle');
  music.volume=.28;
  const updateMusic=()=>{
    const playing=!music.paused;
    toggle.setAttribute('aria-pressed',String(playing));
    toggle.textContent=playing?'❚❚ Pausar música':'▶ Música ambiente';
  };
  toggle.addEventListener('click',async()=>{
    if(!music.paused){music.pause();return}
    try{await music.play()}catch{toggle.textContent='No se pudo reproducir · Reintentar'}
  });
  music.addEventListener('play',updateMusic);music.addEventListener('pause',updateMusic);

  const dialog=q('welcome-dialog');
  let seen=false;
  try{seen=sessionStorage.getItem('kw-welcome-v5')==='1'}catch{}
  function dismiss(){if(dialog.open)dialog.close()}
  q('welcome-close').addEventListener('click',dismiss);
  q('welcome-all').addEventListener('click',()=>{dismiss();choose('Todos')});
  dialog.querySelectorAll('[data-welcome]').forEach(button=>button.addEventListener('click',()=>{
    dismiss();choose(button.dataset.welcome);
  }));
  dialog.addEventListener('click',event=>{if(event.target===dialog){
    const r=dialog.getBoundingClientRect();
    if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dismiss();
  }});
  let interacted=false;
  ['pointerdown','keydown'].forEach(event=>document.addEventListener(event,()=>{interacted=true},{once:true,passive:true}));
  if(!seen)setTimeout(()=>{
    if(document.hidden || interacted || window.scrollY>180 || q('cart').open || q('recipe-dialog').open)return;
    dialog.showModal();
    try{sessionStorage.setItem('kw-welcome-v5','1')}catch{}
  },4600);
})();
