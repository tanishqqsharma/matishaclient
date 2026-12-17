'use strict';
/* Only enter a number after the studio has confirmed it. Keep demo mode on for pitches. */
const CONFIG = {
  whatsappNumber: '', // International digits only, e.g. 91 followed by the verified 10-digit number.
  contactVerified: false,
  demoMode: true,
  // Optional local media paths (download from the credited source pages before going live).
  localPhotos: {}, // e.g. {29153208: 'assets/hero.jpg'}; also edit the hero src in index.html.
  filmFiles: {} // e.g. {33499308: 'assets/ceremony.mp4'}
};
const photos = {
  29153208:['Traditional wedding couple embracing outdoors','traditional-indian-wedding-couple-embracing-outdoors'],
  29153203:['Wedding couple against a scenic backdrop','romantic-indian-wedding-couple-outdoors'],
  30482895:['Bride and groom with floral wedding decor','beautiful-indian-wedding-ceremony-couple-portrait'],
  36248913:['Bride and groom at an evening ceremony','elegant-indian-wedding-couple-portrait'],
  36248931:['Couple embracing beneath evening lights','romantic-indian-wedding-couple-portrait-at-night'],
  36248942:['Wedding portrait in traditional attire','elegant-indian-wedding-couple-portrait'],
  31965615:['Henna-adorned hands and gold jewellery','elegant-henna-adorned-hands-in-indian-wedding-ceremony'],
  33180322:['Hands during a symbolic wedding ritual','traditional-indian-wedding-ritual-with-henna-designs'],
  6011748:['Intricate bridal mehndi being applied','indian-bride-having-her-ornamental-henna-done'],
  1444441:['Bridal bangles and mehndi','woman-wearing-gold-colored-bangle-and-mehndi'],
  36683117:['Couple holding hands outdoors','romantic-indian-couple-in-traditional-attire'],
  36683126:['Couple sharing a tender moment outdoors','intimate-indian-couple-embracing-outdoors'],
  37380257:['A relaxed pre-wedding portrait outdoors','romantic-indian-couple-embracing-outdoors'],
  30458568:['Couple embracing against a natural backdrop','traditional-indian-wedding-couple-embracing-outdoors'],
  32878576:['Couple posing outdoors before a wedding','romantic-indian-pre-wedding-outdoor-shoot'],
  32107240:['Traditional Indian wedding portrait','elegant-indian-wedding-couple-portrait'],
  29169309:['South Asian bridal jewellery and henna','intricate-henna-design-on-south-asian-bride-s-hands']
};
const collections = [
  {id:'vows', category:'wedding', type:'WEDDING / 01',title:'Where forever begins',description:'A sample wedding narrative: the details, traditions and portraits that shape the day. Stock images may depict different people and events.',service:'Wedding photography',cover:30482895,images:[6011748,31965615,33180322,30482895,32107240,29153208,29153203]},
  {id:'evening', category:'wedding', type:'WEDDING / 02',title:'Under a thousand lights',description:'An editorial collection imagining an evening celebration, from preparation to portraits and close moments. These examples are not a single real wedding.',service:'Wedding photography',cover:36248931,images:[1444441,29169309,36248913,36248942,36248931]},
  {id:'pre', category:'pre', type:'PRE-WEDDING / 03',title:'Just the two of us',description:'An example pre-wedding sequence: a walk, a glance, a little closeness and a moment to slow down. Stock examples from different sessions.',service:'Pre-wedding shoot',cover:36683126,images:[36683117,36683126,37380257,30458568,32878576]},
  {id:'candid', category:'candid', type:'CANDID / 04',title:'Between the moments',description:'A detail-led collection of gestures, rituals and the textures of celebration. All are illustrative stock photographs.',service:'Candid photography',cover:31965615,images:[6011748,1444441,31965615,33180322,29169309]}
];
const films = [
  {id:33499308,title:'A promise in every gesture',caption:'EXAMPLE FILM / 01',poster:33180322,slug:'elegant-outdoor-indian-wedding-ceremony',creator:'Suresh Photography',sources:['https://www.pexels.com/download/video/33499308/']},
  {id:10805308,title:'The joy of togetherness',caption:'EXAMPLE FILM / 02',poster:30482895,slug:'people-during-indian-wedding',creator:'Hitisha Vakharia',sources:['https://www.pexels.com/download/video/10805308/']}
];
const $ = (s,root=document)=>root.querySelector(s);
const $$ = (s,root=document)=>Array.from(root.querySelectorAll(s));
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
const photoUrl = (id,w=1100)=>CONFIG.localPhotos[id] || `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;
const photoPage = id=>`https://www.pexels.com/photo/${photos[id][1]}-${id}/`;
const filmPage = f=>`https://www.pexels.com/video/${f.slug}-${f.id}/`;
const validContact = ()=>!CONFIG.demoMode && CONFIG.contactVerified && /^[1-9]\d{7,14}$/.test(CONFIG.whatsappNumber);
const makePhoto = (id,w=1100,alt=photos[id][0])=>`<img data-photo="${id}" data-width="${w}" alt="${alt}" loading="lazy" decoding="async">`;
// Content is static, trusted, authored sample data. User input is rendered only via textContent.
$('#story-grid').innerHTML = collections.map(c=>`<article class="story reveal" data-category="${c.category}"><button class="story-button" data-gallery="${c.id}" aria-label="Open ${c.title} example gallery"><div class="story-image media">${makePhoto(c.cover)}<span class="media-label">EXAMPLE PHOTOGRAPH</span></div><div class="story-info"><div><div class="eyebrow">${c.type}</div><h3>${c.title}</h3><p>${c.images.length} example photographs · View collection</p></div><span class="round" aria-hidden="true">↗</span></div></button></article>`).join('');
$('#film-grid').innerHTML = films.map(f=>`<article class="film reveal"><div class="film-frame" data-film="${f.id}"><video controls playsinline preload="none" aria-label="${f.title}, stock wedding footage" hidden></video><button class="film-poster media" type="button" aria-label="Play ${f.title} sample film">${makePhoto(f.poster,1000)}<span class="play" aria-hidden="true">▶</span><span class="media-label">STOCK FILM PREVIEW</span></button></div><div class="film-info"><div><div class="eyebrow">${f.caption}</div><h3>${f.title}</h3></div><span aria-hidden="true">↗</span></div><p class="film-status" role="status"></p><a href="${filmPage(f)}" target="_blank" rel="noopener noreferrer">Watch original on Pexels ↗</a></article>`).join('');
$('#insta-grid').innerHTML = [36248931,1444441,36683126,29153203].map(id=>`<a class="insta-link media reveal" href="https://www.instagram.com/matishaphotography/" target="_blank" rel="noopener noreferrer" aria-label="Visit Matisha Photography Instagram (stock example, not an Instagram post)">${makePhoto(id,500)}<span class="media-label">EXAMPLE</span></a>`).join('');
$('#credits-list').innerHTML = Object.keys(photos).map(id=>`<li><a href="${photoPage(id)}" target="_blank" rel="noopener noreferrer">${photos[id][0]} — Pexels ${id}</a></li>`).concat(films.map(f=>`<li><a href="${filmPage(f)}" target="_blank" rel="noopener noreferrer">${f.creator} — sample film ${f.id}</a></li>`)).join('');
// Load photos when close to the viewport. Error states remain legible and preserve layout.
function loadImage(img,src){
  if(!src)return;
  const media=img.closest('.media');
  img.classList.remove('loaded','failed');media?.classList.remove('failed');img.dataset.loading='true';
  img.onload=()=>{img.classList.add('loaded');img.classList.remove('failed');media?.classList.remove('failed');};
  img.onerror=()=>{img.classList.add('failed');media?.classList.add('failed');};
  img.src=src;
  if(img.complete && img.naturalWidth)img.onload();
}
const lazy = 'IntersectionObserver' in window ? new IntersectionObserver((entries,observer)=>{
  entries.forEach(e=>{if(e.isIntersecting){const img=e.target;loadImage(img,photoUrl(img.dataset.photo,img.dataset.width||1100));observer.unobserve(img);}});
},{rootMargin:'280px 0px'}) : null;
$$('img[data-photo]').forEach(img=>lazy?lazy.observe(img):loadImage(img,photoUrl(img.dataset.photo,img.dataset.width||1100)));
const hero=$('.hero-photo img');hero.addEventListener('error',()=>hero.closest('.media').classList.add('failed'));if(hero.complete&&!hero.naturalWidth)hero.closest('.media').classList.add('failed');
const revealObserver='IntersectionObserver' in window?new IntersectionObserver((entries,ob)=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');ob.unobserve(e.target);}}),{threshold:.08}):null;
$$('.reveal').forEach(e=>revealObserver?revealObserver.observe(e):e.classList.add('visible'));
document.documentElement.classList.add('js');
// Responsive navigation.
const menu=$('#menu-toggle'), nav=$('#nav');
function closeMenu(){menu.setAttribute('aria-expanded','false');$('.sr',menu).textContent='Open menu';nav.classList.remove('open');}
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));$('.sr',menu).textContent=open?'Close menu':'Open menu';nav.classList.toggle('open',open);});
$$('a',nav).forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus();}});
// Filter and interactive galleries.
$$('.filter').forEach(b=>b.addEventListener('click',()=>{const filter=b.dataset.filter;$$('.filter').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b));});$('#story-grid').classList.toggle('filtered',filter!=='all');$$('.story').forEach(s=>{s.hidden=filter!=='all'&&s.dataset.category!==filter;if(!s.hidden)s.classList.add('visible');});}));
const gallery=$('#gallery-dialog');let current=null,index=0,lastTrigger=null;
function renderGallery(){const id=current.images[index];const img=$('#gallery-image');img.alt=photos[id][0];loadImage(img,photoUrl(id,1500));$('#gallery-count').textContent=`${index+1} / ${current.images.length}`;$('#gallery-caption').textContent=photos[id][0];$$('.thumb',gallery).forEach((t,i)=>t.setAttribute('aria-pressed',String(i===index)));}
function openGallery(id,trigger){current=collections.find(c=>c.id===id);if(!current)return;index=0;lastTrigger=trigger;$('#gallery-title').textContent=current.title;$('#gallery-desc').textContent=current.description;$('#gallery-thumbs').innerHTML=current.images.map((id,i)=>`<button class="thumb" type="button" aria-label="View photograph ${i+1}: ${photos[id][0]}" aria-pressed="${i===0}"><img alt="" src="${photoUrl(id,200)}" loading="lazy"></button>`).join('');$$('.thumb',gallery).forEach((t,i)=>t.addEventListener('click',()=>{index=i;renderGallery();}));renderGallery();gallery.showModal();$('.close',gallery).focus();}
function stepGallery(delta){if(!current)return;index=(index+delta+current.images.length)%current.images.length;renderGallery();}
$$('[data-gallery]').forEach(b=>b.addEventListener('click',()=>openGallery(b.dataset.gallery,b)));
$('#gallery-prev').addEventListener('click',()=>stepGallery(-1));$('#gallery-next').addEventListener('click',()=>stepGallery(1));
gallery.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();stepGallery(e.key==='ArrowLeft'?-1:1);}});
gallery.addEventListener('close',()=>{if(lastTrigger){lastTrigger.focus({preventScroll:true});lastTrigger=null;}});
$$('[data-close]').forEach(b=>b.addEventListener('click',()=>document.getElementById(b.dataset.close).close()));
$$('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();}}));
$('#credits-open').addEventListener('click',()=>$('#credits-dialog').showModal());
$('#credits-dialog').addEventListener('close',()=>$('#credits-open').focus());
// Film posters lazy-load above; video bytes are requested only on play. If the provider blocks
// the direct stream, show an explicit error and retain a working link to the source page.
$$('.film').forEach(el=>{const frame=$('.film-frame',el),f=films.find(x=>String(x.id)===frame.dataset.film),v=$('video',el),poster=$('.film-poster',el),status=$('.film-status',el);let attempt=0;const sources=CONFIG.filmFiles[f.id]?[CONFIG.filmFiles[f.id],...f.sources]:f.sources;
  function trySource(){if(attempt>=sources.length){v.hidden=true;poster.hidden=false;status.textContent='The stock provider did not allow inline playback. Use the original Pexels video link below.';poster.focus({preventScroll:true});return;}v.src=sources[attempt++];v.load();v.play().catch(err=>{if(err.name==='NotAllowedError')status.textContent='Press play on the video controls.';else if(err.name==='NotSupportedError'&&attempt>=sources.length){v.hidden=true;poster.hidden=false;status.textContent='Inline playback is unavailable. Watch the original stock video below.';}});}
  poster.addEventListener('click',()=>{$$('video').filter(other=>other!==v).forEach(other=>other.pause());attempt=0;poster.hidden=true;v.hidden=false;status.textContent='Loading example film…';trySource();if(!v.hidden)v.focus({preventScroll:true});});
  v.addEventListener('error',()=>{if(!v.hidden)trySource();});v.addEventListener('playing',()=>{status.textContent='';});v.addEventListener('waiting',()=>{status.textContent='Buffering example film…';});v.addEventListener('canplay',()=>{status.textContent='';});
  if('IntersectionObserver' in window)new IntersectionObserver(entries=>{if(!entries[0].isIntersecting&&!v.paused)v.pause();},{threshold:0}).observe(el);
});
// Testimonial layout examples, not fabricated quotations. Rotation only while visible.
const reviews=[
  ['A space for a real couple’s words about their wedding experience.','TESTIMONIAL PLACEHOLDER / WEDDING EXPERIENCE'],
  ['A future verified testimonial about candid moments and the photography experience belongs here.','TESTIMONIAL PLACEHOLDER / CANDID COVERAGE'],
  ['A place to feature approved feedback about a pre-wedding session or wedding film.','TESTIMONIAL PLACEHOLDER / PRE-WEDDING & FILMS']
];
let reviewIndex=0,paused=reduced.matches,reviewVisible=false,reviewTimer=null,hovered=false,focused=false;
const dots=$('#review-dots'),pause=$('#review-pause');
dots.innerHTML=reviews.map((_,i)=>`<button class="review-dot" type="button" aria-label="Show testimonial placeholder ${i+1}" aria-pressed="${i===0}"></button>`).join('');
function renderReview(next){reviewIndex=(next+reviews.length)%reviews.length;const content=$('#review-content');content.classList.remove('review-enter');$('.review-quote',content).textContent=reviews[reviewIndex][0];$('.review-attribution',content).textContent=reviews[reviewIndex][1];void content.offsetWidth;content.classList.add('review-enter');$$('.review-dot').forEach((d,i)=>d.setAttribute('aria-pressed',String(i===reviewIndex)));}
function updatePause(){pause.textContent=paused?'▶':'Ⅱ';pause.setAttribute('aria-label',paused?'Resume testimonial rotation':'Pause testimonial rotation');pause.setAttribute('aria-pressed',String(paused));}
function syncTimer(){clearInterval(reviewTimer);reviewTimer=null;if(reviewVisible&&!paused&&!hovered&&!focused&&!document.hidden){reviewTimer=setInterval(()=>renderReview(reviewIndex+1),6500);$('#review-stage').setAttribute('aria-live','off');}else $('#review-stage').setAttribute('aria-live','polite');}
function manualReview(n){renderReview(n);syncTimer();}
$('#review-prev').addEventListener('click',()=>manualReview(reviewIndex-1));$('#review-next').addEventListener('click',()=>manualReview(reviewIndex+1));$$('.review-dot').forEach((d,i)=>d.addEventListener('click',()=>manualReview(i)));
pause.addEventListener('click',()=>{paused=!paused;updatePause();syncTimer();});updatePause();renderReview(0);
const reviewSection=$('#reviews');reviewSection.addEventListener('mouseenter',()=>{hovered=true;syncTimer();});reviewSection.addEventListener('mouseleave',()=>{hovered=false;syncTimer();});reviewSection.addEventListener('focusin',()=>{focused=true;syncTimer();});reviewSection.addEventListener('focusout',e=>{if(!reviewSection.contains(e.relatedTarget)){focused=false;syncTimer();}});document.addEventListener('visibilitychange',syncTimer);reduced.addEventListener?.('change',e=>{if(e.matches){paused=true;updatePause();syncTimer();}});
if('IntersectionObserver' in window)new IntersectionObserver(es=>{reviewVisible=es[0].isIntersecting;syncTimer();},{threshold:.25}).observe(reviewSection);else{reviewVisible=true;syncTimer();}
// Enquiry preview, validation, sample fill, copy and opt-in sending.
const form=$('#enquiry-form'),preview=$('#message-preview'),messageText=$('#message-text'),send=$('#send-message'),status=$('#send-status');
const localISO=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
$('#date').min=localISO(new Date());let message='';
function invalidate(){preview.hidden=true;message='';status.textContent='';$('#form-status').textContent='';}
form.addEventListener('input',()=>{invalidate();if($$('input[name=requirements]:checked').length)$('#requirements-error').hidden=true;});
function selectService(service){$$('input[name=requirements]').forEach(c=>{if(c.value===service)c.checked=true;});$('#requirements-error').hidden=true;invalidate();}
$$('[data-service]').forEach(a=>a.addEventListener('click',()=>selectService(a.dataset.service)));
$('#gallery-enquire').addEventListener('click',()=>{if(current)selectService(current.service);gallery.close();});
$('#sample-fill').addEventListener('click',()=>{const d=new Date();d.setDate(d.getDate()+75);$('#name').value='Demo visitor';$('#date').value=localISO(d);$('#venue').value='Sample venue, Meerut';$('#notes').value='Example enquiry for ceremony and reception coverage.';$$('input[name=requirements]').forEach(c=>c.checked=['Wedding photography','Wedding films'].includes(c.value));$('#requirements-error').hidden=true;invalidate();$('#form-status').textContent='Sample details filled. You can edit them before previewing.';});
form.addEventListener('submit',e=>{e.preventDefault();const name=$('#name'),venue=$('#venue');if(!name.value.trim()){name.setCustomValidity('Please enter your name.');name.reportValidity();return;}if(!venue.value.trim()){venue.setCustomValidity('Please enter your venue or city.');venue.reportValidity();return;}const requirements=$$('input[name=requirements]:checked').map(c=>c.value);if(!requirements.length){$('#requirements-error').hidden=false;$('input[name=requirements]').focus();return;}$('#requirements-error').hidden=true;const date=new Date(`${$('#date').value}T12:00:00`);const formatted=new Intl.DateTimeFormat('en-IN',{day:'numeric',month:'long',year:'numeric'}).format(date);const notes=$('#notes').value.trim();message=`Hello Matisha Photography!\n\nI would like to enquire about wedding photography availability.\n\nName: ${name.value.trim()}\nWedding date: ${formatted}\nVenue / city: ${venue.value.trim()}\nRequirements: ${requirements.join(', ')}${notes?'\nAdditional details: '+notes:''}\n\nPlease share your availability and suitable coverage options. Thank you!`;messageText.textContent=message;preview.hidden=false;send.textContent=validContact()?'Open WhatsApp ↗':'Simulate enquiry ↗';status.textContent=validContact()?'WhatsApp opens with this draft. You still choose whether to send.':'Demo mode — no message will be transmitted.';$('#form-status').textContent='Your enquiry preview is ready.';preview.scrollIntoView({behavior:reduced.matches?'auto':'smooth',block:'nearest'});send.focus({preventScroll:true});});
['#name','#venue'].forEach(s=>$(s).addEventListener('input',e=>e.target.setCustomValidity('')));
$('#copy-message').addEventListener('click',async()=>{if(!message)return;try{if(!navigator.clipboard?.writeText)throw Error();await navigator.clipboard.writeText(message);status.textContent='Message copied.';}catch{const t=document.createElement('textarea');t.value=message;t.style.position='fixed';t.style.opacity='0';document.body.append(t);t.select();let ok=false;try{ok=document.execCommand('copy');}catch{}t.remove();status.textContent=ok?'Message copied.':'Copy is unavailable here. Select the preview text to copy it manually.';}});
send.addEventListener('click',()=>{if(!message)return;if(!validContact()){status.textContent='Simulation complete. No enquiry was sent. A verified studio WhatsApp number is required to enable live enquiries.';return;}window.open(`https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`,'_blank','noopener,noreferrer');status.textContent='WhatsApp opened with the draft; check it before sending.';});
