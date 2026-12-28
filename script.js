'use strict';
const menu=document.querySelector('.menu'),nav=document.querySelector('#nav-links');
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('is-open',open)});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.setAttribute('aria-expanded','false');nav.classList.remove('is-open')}));
const status=document.querySelector('#open-status'),dot=document.querySelector('#status-dot');
function updateHours(){try{const parts=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kolkata',weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date());const get=t=>parts.find(p=>p.type===t)?.value;const t=Number(get('hour'))*60+Number(get('minute')),tuesday=get('weekday')==='Tue',open=!tuesday&&t>=420&&t<1140;status.textContent=tuesday?'Closed today · Tuesday':open?'Open now · Until 7 PM':'Currently closed · 7 AM – 7 PM';dot.classList.toggle('is-open',open);dot.classList.toggle('is-closed',!open);}catch(e){status.textContent='7 AM – 7 PM · Closed Tuesdays'}}
updateHours();setInterval(updateHours,60000);document.querySelector('#year').textContent=String(new Date().getFullYear());

const byId = id => document.getElementById(id);
const dialog = byId('lightbox');
const photo = byId('lightbox-image');
const items = [...document.querySelectorAll('.gallery-item')];
const loading = byId('loading');
let current = 0, request, objectURL, swipeStart;

function releasePhoto() {
  request?.abort();
  photo.removeAttribute('src');
  if (objectURL) URL.revokeObjectURL(objectURL);
  objectURL = null;
}

async function showPhoto(index) {
  releasePhoto();
  const controller = request = new AbortController();
  current = (index + items.length) % items.length;
  const item = items[current];
  const thumbnail = item.querySelector('img');
  const url = item.dataset.image;
  byId('caption').textContent = (current + 1) + ' / ' + items.length + '   ·   ' + item.querySelector('span').firstChild.textContent.trim();
  photo.alt = thumbnail.alt;
  loading.textContent = 'Loading photo…';
  photo.src = thumbnail.src;
  if (!dialog.open) dialog.showModal();

  // Request full-size files only on demand. Local previews use direct paths.
  try {
    if (/^https?:/.test(location.protocol) && !url.startsWith('data:')) {
      const response = await fetch(url, {signal: controller.signal, mode:'same-origin', redirect:'error', credentials:'omit'});
      if (!response.ok) throw new Error('Photo unavailable');
      const blob = await response.blob();
      if (controller.signal.aborted) return;
      objectURL = URL.createObjectURL(blob);
      photo.src = objectURL;
    } else {
      photo.src = url;
    }
    await photo.decode();
    if (!controller.signal.aborted) loading.textContent = '';
  } catch {
    if (controller.signal.aborted) return;
    photo.src = thumbnail.src;
    loading.textContent = 'Full size unavailable';
    try { await photo.decode(); }
    catch { if (!controller.signal.aborted) loading.textContent = 'Photo unavailable'; }
  }
}

items.forEach((item, i) => item.addEventListener('click', () => showPhoto(i)));
byId('tour').onclick = () => showPhoto(0);
byId('prev').onclick = () => showPhoto(current - 1);
byId('next').onclick = () => showPhoto(current + 1);
byId('close-lightbox').onclick = () => dialog.close();
dialog.addEventListener('close', releasePhoto);
dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
dialog.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') showPhoto(current + 1);
  if (e.key === 'ArrowLeft') showPhoto(current - 1);
});
dialog.addEventListener('touchstart', e => { swipeStart = e.touches[0]; }, {passive:true});
dialog.addEventListener('touchend', e => {
  if (!swipeStart || e.touches.length) return;
  const dx = e.changedTouches[0].clientX - swipeStart.clientX;
  const dy = e.changedTouches[0].clientY - swipeStart.clientY;
  if (Math.abs(dx) > Math.max(50, Math.abs(dy))) showPhoto(current + (dx < 0 ? 1 : -1));
  swipeStart = null;
});

const links = [...nav.querySelectorAll('a')];
function updateActiveLink() {
  const active = links.filter(a => document.querySelector(a.hash).getBoundingClientRect().top <= 145).pop() || links[0];
  links.forEach(a => {
    if (a === active) a.setAttribute('aria-current', 'location');
    else a.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', updateActiveLink, {passive:true});
updateActiveLink();
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('is-open')) {
    menu.click();
    menu.focus();
  }
});

const contact = byId('contact');
document.querySelectorAll('[data-contact]').forEach(button => {
  button.addEventListener('click', () => contact.showModal());
});
contact.querySelector('button').onclick = () => contact.close();
contact.addEventListener('click', event => {
  if (event.target === contact) contact.close();
});

byId('load-map').addEventListener('click', event => {
  const frame = document.createElement('iframe');
  frame.title = 'Google Maps showing Hair Trends';
  frame.referrerPolicy = 'no-referrer';
  frame.allowFullscreen = true;
  frame.src = 'https://maps.google.com/maps?q=12.9586374,79.1385789&z=17&output=embed';
  event.currentTarget.parentElement.replaceWith(frame);
  frame.focus();
});
