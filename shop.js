'use strict';
const WA = '351919162715'; // alterar se necessário
const categories = ['autos','psa','lendas','numeradas'];
const euro = n => new Intl.NumberFormat('pt-PT',{style:'currency',currency:'EUR'}).format(n);
const esc = s => String(s ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm = s => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const detailUrl = c => 'card-details.html?card='+encodeURIComponent(c.slug);
const wa = c => 'https://wa.me/'+WA+'?text='+encodeURIComponent(`Olá! Tenho interesse na carta: ${c.name} — ${c.detail} (${c.set}) — ${euro(c.price)}`);
const list = document.getElementById('all-cards');
if(list){
 let category='all';
 const search=document.getElementById('search'), sort=document.getElementById('sort');
 function render(){
  const q=norm(search.value.trim());
  const filtered=cards.filter(c=>(category==='all'||(c.cat||[]).includes(category)) && norm([c.name,c.detail,c.club,c.set,c.badge].join(' ')).includes(q));
  if(sort.value==='asc') filtered.sort((a,b)=>a.price-b.price);
  if(sort.value==='desc') filtered.sort((a,b)=>b.price-a.price);
  if(sort.value==='name') filtered.sort((a,b)=>a.name.localeCompare(b.name,'pt'));
  list.innerHTML=filtered.map(c=>`<article class="card"><a class="photo" href="${esc(detailUrl(c))}"><img src="${esc(c.img)}" alt="${esc(c.name)} — frente" loading="lazy">${c.badge?`<span class="badge">${esc(c.badge)}</span>`:''}${c.sold?'<span class="badge">Vendido</span>':''}</a><div class="body"><h3><a href="${esc(detailUrl(c))}">${esc(c.name)}</a></h3><div class="meta">${esc(c.detail)}<br>${esc(c.set)}</div><div class="card-bottom"><span class="price">${euro(c.price)}</span><a href="${esc(detailUrl(c))}">Ver carta →</a></div></div></article>`).join('');
  document.getElementById('count').textContent=filtered.length+' cartas';
  document.getElementById('empty').hidden=filtered.length!==0;
 }
 document.getElementById('filters').addEventListener('click',e=>{const b=e.target.closest('button[data-cat]');if(!b)return;category=b.dataset.cat;document.querySelectorAll('#filters button').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b));});render();});
 search.addEventListener('input',render);sort.addEventListener('change',render);render();
}
const detail=document.getElementById('card-detail');
if(detail){
 const slug=new URLSearchParams(location.search).get('card');
 const c=cards.find(x=>x.slug===slug);
 if(!c) detail.innerHTML='<h1>Carta não encontrada</h1><a href="index.html">Voltar ao catálogo</a>';
 else {
  document.title=c.name+' | WWE Cards PT';
  detail.innerHTML=`<div class="detail"><div class="gallery"><figure><img src="${esc(c.img)}" alt="Frente da carta"><figcaption>Frente</figcaption></figure>${c.back?`<figure><img src="${esc(c.back)}" alt="Verso da carta"><figcaption>Verso</figcaption></figure>`:''}</div><section class="info"><p class="eyebrow">WWE · TRADING CARD</p><h1>${esc(c.name)}</h1><p>${esc(c.detail)}</p><p class="meta">${esc(c.set)}${c.club?' · '+esc(c.club):''}</p><p class="price">${euro(c.price)}</p>${c.sold?'<p class="sold">Vendida</p>':`<a class="contact" href="${esc(wa(c))}" target="_blank" rel="noopener noreferrer">Contactar no WhatsApp ↗</a>`}</section></div>`;
 }
}
