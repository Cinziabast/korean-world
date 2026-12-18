const $=id=>document.getElementById(id);
const money=n=>'$'+Number(n).toLocaleString('es-CO');
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const WA='https://wa.me/573236801736';
const RIMAN_URL='https://riman.com/cinziabastoni';
if(RIMAN_URL){$('riman-buy').href=RIMAN_URL;$('riman-buy').textContent='Comprar en mi tienda RIMAN';$('riman-note').textContent='Compra directa en mi tienda personal RIMAN. Como afiliada, puedo recibir una comisión. Sus precios, ofertas, envíos y disponibilidad se confirman allí.'}
const categoryOf=p=>p.cat;
const categories=['Todos','Ramen','Bebidas','Snacks','Dulces','Alimentación','Cosmética','Kpop','Moda y accesorios','No picante','RIMAN'].map(c=>[c,c==='RIMAN'?-1:PRODUCTS.findIndex(p=>c==='Todos'||(c==='No picante'?p.soft:p.cat===c))]);
function match(p,c){return c==='Todos'||(c==='No picante'?p.soft:categoryOf(p)===c)}
const priceLabel=p=>p.price==null?'Consultar precio':money(p.price);
const priceSum=list=>list.reduce((a,p)=>a+(p.price||0)*p.qty,0);
let cat='Todos',limit=16,cart={};try{cart=JSON.parse(localStorage.getItem('kw-cart')||'{}')||{}}catch{}
const count=c=>PRODUCTS.filter(p=>match(p,c)).length;
$('collections').innerHTML=categories.map(([c,i])=>`<button class="collection" data-choose="${c}"><img src="${i===-1?RIMAN_PRODUCTS[1].img:PRODUCTS[i].img}" alt=""><strong>${c}</strong><small>${i===-1?'Tienda RIMAN':count(c)+' productos'}</small></button>`).join('');
$('filters').innerHTML=categories.map(([c,i])=>`<button data-choose="${c}" class="${c==='Todos'?'active':''}">${c}${i!==-1?' · '+count(c):''}</button>`).join('');
function choose(c){if(c==='RIMAN'){$('riman').scrollIntoView({behavior:'smooth'});return}cat=c;limit=16;$('search').value='';render();$('catalogo').scrollIntoView({behavior:'smooth'})}
document.querySelectorAll('[data-choose]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();choose(b.dataset.choose)}));
$('search').addEventListener('input',()=>{limit=16;render()});$('sort').addEventListener('change',()=>{limit=16;render()});$('more').addEventListener('click',()=>{limit+=16;render()});
function render(){document.querySelectorAll('#filters button').forEach(b=>{b.classList.toggle('active',b.dataset.choose===cat);b.setAttribute('aria-pressed',String(b.dataset.choose===cat))});$('spice-note').hidden=cat!=='No picante';
const query=norm($('search').value.trim());let list=PRODUCTS.filter(p=>match(p,cat)&&norm(p.name+' '+categoryOf(p)+' '+p.cat+(p.alcohol?' bebidas alcohólicas alcohol':'') ).includes(query));const sort=$('sort').value;if(sort==='asc')list.sort((a,b)=>(a.price??Infinity)-(b.price??Infinity));if(sort==='desc')list.sort((a,b)=>(b.price??-Infinity)-(a.price??-Infinity));if(sort==='name')list.sort((a,b)=>a.name.localeCompare(b.name));$('result-count').textContent=list.length+' productos';$('empty').hidden=!!list.length;$('more').hidden=list.length<=limit;
$('products').innerHTML=list.slice(0,limit).map(p=>`<article class="product" data-detail="${p.id}"><button type="button" class="product-image product-open" data-product-open aria-label="Ver ${p.name} en grande"><img loading="lazy" src="${p.img}" alt="">${p.spice?`<span class="tag">${p.spice==='picante'?'🌶 Picante':p.spice==='suave'?'Suave · verificar picante':'Consultar picante'}</span>`:''}</button><div class="product-info"><small>${categoryOf(p)}${p.alcohol?' · +18':''}</small><h3>${p.name}</h3>${p.alcohol?'<small>Prohibida la venta a menores de edad. El exceso de alcohol es perjudicial para la salud.</small>':''}<div class="price">${priceLabel(p)}</div><button class="add" data-add="${p.id}" aria-label="Añadir ${p.name} al carrito">Añadir al carrito +</button></div></article>`).join('');
document.querySelectorAll('[data-add]').forEach(b=>b.addEventListener('click',()=>{change(b.dataset.add,1);toast('Añadido al carrito ♡')}));
}
const heroIds=['buldak-carbonara-picante-cup','jin-mild-noodle-soup-110-g','milkis-fresa-250ml','pocky-fresa-40g','kit-skincare-glow','mochila-kpop-totto'].map(id=>PRODUCTS.findIndex(p=>p.id===id)).filter(i=>i>=0);let heroIndex=0;
function heroRender(){const p=PRODUCTS[heroIds[heroIndex]];$('hero-slide').dataset.detail=p.id;$('hero-slide').innerHTML=`<button type="button" class="hero-product-open" data-product-open aria-label="Ver ${p.name} en grande"><img src="${p.img}" alt=""></button><h3>${p.name}</h3><strong>${priceLabel(p)}</strong><button id="hero-add">Añadir al carrito +</button>`;$('hero-add').addEventListener('click',()=>{change(p.id,1);toast('Añadido al carrito ♡')});
$('hero-dots').innerHTML=heroIds.map((_,i)=>`<button aria-label="Ver producto ${i+1}" class="${i===heroIndex?'active':''}" data-hero="${i}"></button>`).join('');
$('hero-dots').querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{heroIndex=Number(b.dataset.hero);heroRender()}))}
function heroMove(d){heroIndex=(heroIndex+d+heroIds.length)%heroIds.length;heroRender()}
$('hero-prev').addEventListener('click',()=>heroMove(-1));$('hero-next').addEventListener('click',()=>heroMove(1));heroRender();
const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;let motionPaused=reduce;const motionToggle=$('motion-toggle');if(motionToggle){motionToggle.textContent=motionPaused?'Activar movimiento':'Pausar movimiento';motionToggle.setAttribute('aria-pressed',String(motionPaused));motionToggle.addEventListener('click',()=>{motionPaused=!motionPaused;document.body.classList.toggle('motion-paused',motionPaused);motionToggle.textContent=motionPaused?'Activar movimiento':'Pausar movimiento';motionToggle.setAttribute('aria-pressed',String(motionPaused))})}
setInterval(()=>{if(!motionPaused&&!document.hidden&&!document.querySelector('.hero-feature').matches(':hover,:focus-within')&&!$('cart').open&&!$('product-detail').open)heroMove(1)},4500);
function moveRail(id,dir,wrap=false){const el=$(id),max=el.scrollWidth-el.clientWidth;if(max<=3)return;const card=el.firstElementChild;const amount=card?card.getBoundingClientRect().width+15:el.clientWidth*.8;if(wrap&&el.scrollLeft>=max-4){el.scrollTo({left:0,behavior:'smooth'});return}el.scrollBy({left:dir*amount,behavior:reduce?'auto':'smooth'})}
document.querySelectorAll('[data-scroll]').forEach(b=>b.addEventListener('click',()=>moveRail(b.dataset.scroll,Number(b.dataset.dir))));
['collections','recipe-rail','film-rail'].forEach((id,i)=>setInterval(()=>{const e=$(id);if(!motionPaused&&!document.hidden&&!e.matches(':hover,:focus-within')&&!$('cart').open&&!$('recipe-dialog').open){const r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)moveRail(id,1,true)}},5500+i*1600));
const recipes=[
{title:'Ramen cremoso con huevo',time:'15 min · 1 porción',image:'img/receta-ramen.webp',desc:'Un bowl calentito, con huevo y un toque cremoso.',items:['1 paquete de ramen (elige tu nivel de picante)','1 huevo','60 ml de leche o crema','Cebollín al gusto'],steps:['Cocina los fideos de acuerdo con las instrucciones del paquete.','Reserva un poco de agua de cocción y añade la leche o crema con el condimento al gusto.','Mezcla a fuego bajo y cocina el huevo hasta que esté a tu gusto. Sirve con cebollín.'],filter:'Ramen'},
{title:'Tteokbokki casero',time:'20 min · 2 porciones',image:'img/receta-tteokbokki.webp',desc:'Pasteles de arroz con una salsa coreana dulce y picante.',items:['250 g de pasteles de arroz (tteok)','350 ml de agua o caldo','1 cucharada de gochujang (ajusta según tu gusto)','1 cucharadita de azúcar, cebollín y sésamo'],steps:['Si los pasteles de arroz están duros, hidrátalos en agua tibia.','Mezcla el caldo con gochujang y azúcar; calienta hasta hervir suavemente.','Añade los pasteles de arroz y cocina 8–12 minutos, removiendo hasta que estén tiernos y la salsa espese. Termina con cebollín y sésamo.'],filter:'Alimentación'},
{title:'Arroz salteado con kimchi',time:'15 min · 2 porciones',image:'img/receta-kimchi.webp',desc:'El kimchi le da personalidad a un arroz sencillo y delicioso.',items:['2 tazas de arroz cocido y refrigerado','100 g de kimchi','1 cucharada de aceite','2 huevos y tiras de nori','Salsa de soja al gusto'],steps:['Pica el kimchi y saltéalo en el aceite un par de minutos.','Agrega el arroz y mezcla con un poco de salsa de soja; calienta bien.','Sirve con los huevos cocidos a tu gusto y tiras de nori.'],filter:'Alimentación'}];
$('recipe-rail').innerHTML=recipes.map((r,i)=>`<article class="editorial-card"><img class="recipe-image" src="${r.image}" alt="${r.title}" loading="lazy"><div class="editorial-body"><span class="editorial-meta">${r.time}</span><h3>${r.title}</h3><p>${r.desc}</p><button class="btn secondary" data-recipe="${i}">Ver receta</button></div></article>`).join('');
$('recipe-rail').querySelectorAll('[data-recipe]').forEach(b=>b.addEventListener('click',()=>{const r=recipes[Number(b.dataset.recipe)];$('recipe-title').textContent=r.title;$('recipe-content').innerHTML=`<img src="${r.image}" alt="${r.title}"><p class="editorial-meta">${r.time}</p><h3>Ingredientes</h3><ul>${r.items.map(x=>'<li>'+x+'</li>').join('')}</ul><h3>Preparación</h3><ol>${r.steps.map(x=>'<li>'+x+'</li>').join('')}</ol><button id="recipe-shop" class="btn primary">Ver ingredientes en el catálogo</button>`;$('recipe-shop').addEventListener('click',()=>{$('recipe-dialog').close();choose(r.filter)});$('recipe-dialog').showModal()}));
$('recipe-close').addEventListener('click',()=>$('recipe-dialog').close());
const films=[
{title:'Aterrizaje de emergencia en tu corazón',original:'Crash Landing on You',type:'Serie',year:'2019',genre:'Romance',cast:'Hyun Bin · Son Ye-jin · Seo Ji-hye',desc:'Una empresaria surcoreana llega accidentalmente al norte y conoce a un oficial que intenta protegerla. El encuentro transforma sus vidas.',source:'https://www.netflix.com/title/81159258',color:'c1'},
{title:'Propuesta laboral',original:'Business Proposal',type:'Serie',year:'2022',genre:'Comedia romántica',cast:'Ahn Hyo-seop · Kim Se-jeong · Kim Min-gue',desc:'Una empleada suplanta a su amiga en una cita a ciegas y descubre que su acompañante es el director de su empresa.',source:'https://www.netflix.com/title/81509440',color:'c2'},
{title:'Mi adorable demonio',original:'My Demon',type:'Serie',year:'2023',genre:'Fantasía romántica',cast:'Song Kang · Kim You-jung · Lee Sang-yi',desc:'Un demonio pierde sus poderes al cruzarse con una heredera reservada. Su alianza inesperada da lugar a una historia de amor y misterio.',source:'https://www.netflix.com/title/81716080',color:'c3'},
{title:'Una chica del siglo XX',original:'20th Century Girl',type:'Película',year:'2022',genre:'Romance juvenil',cast:'Kim You-jung · Byeon Woo-seok · Park Jung-woo',desc:'En 1999, una adolescente intenta ayudar a su mejor amiga con un enamoramiento, pero acaba descubriendo sus propios sentimientos.',source:'https://www.netflix.com/title/81472752',color:'c4'},
{title:'Sintonía de amor',original:'Tune in for Love',type:'Película',year:'2019',genre:'Drama romántico',cast:'Kim Go-eun · Jung Hae-in · Park Hae-joon',desc:'Dos jóvenes se conocen en una panadería durante los años noventa y vuelven a encontrarse en diferentes etapas de sus vidas.',source:'https://www.netflix.com/title/81165326',color:'c5'}];
const posterFiles={c1:'img/posters/crash-landing.webp',c2:'img/posters/business-proposal.webp',c3:'img/posters/my-demon.webp',c4:'img/posters/20th-century-girl.webp',c5:'img/posters/tune-in-for-love.webp'};
function renderFilms(c='Todos'){$('film-rail').innerHTML=films.filter(f=>c==='Todos'||f.type===c).map(f=>`<article class="editorial-card film-card"><div class="film-cover ${f.color}"><img class="film-poster" src="${posterFiles[f.color]}" alt="Portada de ${f.original}" loading="lazy" onerror="this.hidden=true"><span>${f.type.toUpperCase()} · ${f.year}</span><strong>${f.original}</strong></div><div class="editorial-body"><span class="editorial-meta">${f.genre}</span><h3>${f.title}</h3><div class="film-cast"><b>Reparto:</b> ${f.cast}</div><p>${f.desc}</p><a class="film-cast" href="${f.source}" target="_blank" rel="noopener">Ficha oficial</a></div></article>`).join('');$('film-rail').scrollLeft=0;document.querySelectorAll('[data-film]').forEach(b=>{b.classList.toggle('active',b.dataset.film===c);b.setAttribute('aria-pressed',String(b.dataset.film===c))})}
document.querySelectorAll('[data-film]').forEach(b=>b.addEventListener('click',()=>renderFilms(b.dataset.film)));renderFilms();
function change(id,d){cart[id]=Math.max(0,(Number(cart[id])||0)+d);if(!cart[id])delete cart[id];save();renderCart()}
function save(){try{localStorage.setItem('kw-cart',JSON.stringify(cart))}catch{}}
function rows(){return PRODUCTS.filter(p=>Number(cart[p.id])>0).map(p=>({...p,qty:Number(cart[p.id])}))}
function renderCart(){const list=rows();$('cart-count').textContent=list.reduce((a,p)=>a+p.qty,0);$('float-count').textContent=$('cart-count').textContent;$('subtotal').textContent=money(priceSum(list))+(list.some(p=>p.price==null)?' + por cotizar':'');$('checkout').disabled=!list.length;$('cart-items').innerHTML=list.length?list.map(p=>`<div class="cart-row"><img src="${p.img}" alt=""><div><strong>${p.name}</strong><small>${p.price==null?'Por cotizar':money(p.price*p.qty)}</small></div><div class="qty"><button data-id="${p.id}" data-d="-1" aria-label="Quitar una unidad">−</button><span>${p.qty}</span><button data-id="${p.id}" data-d="1" aria-label="Añadir una unidad">+</button></div></div>`).join(''):'<div class="empty">Tu carrito está vacío.<br>Descubre todos tus favoritos en el catálogo.</div>';
 $('cart-items').querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>change(b.dataset.id,Number(b.dataset.d))));
}
$('cart-open').addEventListener('click',()=>{$('cart').showModal();renderCart()});$('float-cart').addEventListener('click',()=>{$('cart').showModal();renderCart()});$('cart-close').addEventListener('click',()=>$('cart').close());$('cart').addEventListener('click',e=>{if(e.target===$('cart')){const r=$('cart').getBoundingClientRect();if(e.clientX<r.left)$('cart').close()}});
$('checkout').addEventListener('click',()=>{const list=rows();if(!list.length)return;if(list.some(p=>p.alcohol)&&!window.confirm('El pedido contiene bebidas alcohólicas. ¿Confirmas que eres mayor de edad? La edad deberá verificarse antes de la entrega.'))return;const city=$('city').value.trim(),notes=$('notes').value.trim();const message=['¡Hola Korean World! 🇰🇷 Quiero confirmar este pedido:',...list.map(p=>`• ${p.qty} × ${p.name} — ${p.price==null?'Por cotizar':money(p.price*p.qty)}`),'Subtotal de precios conocidos: '+money(priceSum(list))+(list.some(p=>p.price==null)?' + artículos por cotizar':''),city?'Ciudad: '+city:'Ciudad: por confirmar',notes?'Notas: '+notes:'',list.some(p=>p.alcohol)?'Pedido con alcohol: confirmo ser mayor de edad. Pendiente de verificar edad.':'','¿Me confirmas disponibilidad, envío y total a pagar?'].filter(Boolean).join('\n');window.open('https://wa.me/573236801736?text='+encodeURIComponent(message),'_blank','noopener')});
let timer;function toast(t){$('toast').textContent=t;$('toast').classList.add('show');clearTimeout(timer);timer=setTimeout(()=>$('toast').classList.remove('show'),2000)}
render();renderCart();

const rimanFilters=['Todos','Sets y rituales','Cuidado facial','Cuidado capilar y corporal'];
function renderRiman(category='Todos'){
 $('riman-filters').innerHTML=rimanFilters.map(c=>`<button type="button" class="${c===category?'active':''}" aria-pressed="${c===category}" data-riman="${c}">${c}</button>`).join('');
 $('riman-products').innerHTML=RIMAN_PRODUCTS.filter(p=>category==='Todos'||p.category===category).map(p=>`<article class="product riman-card" data-riman-detail="${RIMAN_PRODUCTS.indexOf(p)}"><button type="button" class="product-image product-open" data-product-open aria-label="Ver ${p.name} en grande"><img loading="lazy" src="${p.img}" alt=""></button><div class="product-info"><small>${p.category}</small><h3>${p.name}</h3><p>${p.desc}</p><div class="price">${money(p.price)}</div><a class="btn secondary" href="${p.url}" target="_blank" rel="noopener noreferrer sponsored">Ver en mi tienda RIMAN ↗</a></div></article>`).join('');
 $('riman-filters').querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>renderRiman(b.dataset.riman)));
}
renderRiman();

// Vista ampliada de productos. Las acciones del carrito y RIMAN conservan sus funciones.
const productDetail=$('product-detail');
let activeProduct=null, activeRiman=false, detailTrigger=null;
function detailQuantity(){
  const field=$('detail-qty');
  const n=Math.max(1,Math.min(99,Math.floor(Number(field.value)||1)));
  field.value=String(n);$('detail-minus').disabled=n<=1;$('detail-plus').disabled=n>=99;
  return n;
}
function openProductDetail(product,riman,trigger){
  if(!product || productDetail.open)return;
  activeProduct=product;activeRiman=riman;detailTrigger=trigger;
  const image=$('detail-image');image.src=product.img;image.alt=product.name;
  $('detail-title').textContent=product.name;
  $('detail-category').textContent=(riman?'RIMAN · '+product.category:product.cat)+(product.alcohol?' · +18':'');
  $('detail-description').textContent=product.desc||'';
  $('detail-description').hidden=!product.desc;
  $('detail-price').textContent=priceLabel(product);
  const warnings=[];
  if(product.alcohol)warnings.push('Prohibida la venta a menores de edad. El exceso de alcohol es perjudicial para la salud.');
  if(product.spice)warnings.push(product.spice==='picante'?'🌶 Picante':product.spice==='suave'?'Suave · verificar picante':'Consultar nivel de picante');
  $('detail-warning').textContent=warnings.join(' · ');$('detail-warning').hidden=!warnings.length;
  $('detail-quantity').hidden=riman;$('detail-add').hidden=riman;
  $('detail-riman-link').hidden=!riman;
  if(riman)$('detail-riman-link').href=product.url;else $('detail-riman-link').removeAttribute('href');
  $('detail-note').textContent=riman?'Compra directa en mi tienda RIMAN. Precio y disponibilidad sujetos a confirmación.':'Producto bajo pedido. Confirma disponibilidad y envío por WhatsApp.';
  $('detail-qty').value='1';detailQuantity();
  productDetail.showModal();$('detail-close').focus();
}
document.addEventListener('click',event=>{
  const target=event.target;
  if(!target.closest)return;
  const card=target.closest('[data-detail],[data-riman-detail]');
  if(!card)return;
  // Ignore the existing add-to-cart and RIMAN store actions.
  if(target.closest('a,button,input,select,textarea')&&!target.closest('[data-product-open]'))return;
  const riman=card.hasAttribute('data-riman-detail');
  const product=riman?RIMAN_PRODUCTS[Number(card.dataset.rimanDetail)]:PRODUCTS.find(p=>p.id===card.dataset.detail);
  openProductDetail(product,riman,card.querySelector('[data-product-open]'));
});
$('detail-close').addEventListener('click',()=>productDetail.close());
productDetail.addEventListener('click',event=>{
  if(event.target!==productDetail)return;
  const r=productDetail.getBoundingClientRect();
  if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)productDetail.close();
});
productDetail.addEventListener('close',()=>{
  if(detailTrigger?.isConnected)detailTrigger.focus();
  activeProduct=null;detailTrigger=null;
});
$('detail-qty').addEventListener('change',detailQuantity);
$('detail-minus').addEventListener('click',()=>{$('detail-qty').value=String(detailQuantity()-1);detailQuantity()});
$('detail-plus').addEventListener('click',()=>{$('detail-qty').value=String(detailQuantity()+1);detailQuantity()});
$('detail-add').addEventListener('click',()=>{
  if(!activeProduct||activeRiman||!productDetail.open)return;
  change(activeProduct.id,detailQuantity());productDetail.close();toast('Añadido al carrito ♡');
});
