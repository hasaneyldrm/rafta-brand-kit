{
const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s),q=$('#q'),son=$('#sonuc'),f=$('#araf');
const goster=()=>{const v=q.value.trim();son.hidden=!v;if(!v)return;const L=R.ara(v).slice(0,3);
son.innerHTML=L.length?L.map(k=>{const u=R.yer(k,v),d=R.sahaf(u[0]);return`<a href="app/index.html#kitap/${k.id}"><img src="img/k-${k.id}.webp" alt="" width="40" height="60"><span><b>${k.ad}</b><small>${d.ad}, ${d.semt}</small></span><b>${u[1]} TL</b></a>`}).join(''):`<p>“${R.esc(v)}” is not in stock at any shop. <a style="display:inline;padding:0;text-decoration:underline" href="app/index.html#ilanlar/${encodeURIComponent(v)}">Post it as wanted</a></p>`};
q.oninput=q.onfocus=goster;addEventListener('pointerdown',e=>{if(!f.contains(e.target))son.hidden=true});addEventListener('keydown',e=>{if(e.key==='Escape')son.hidden=true});
f.onsubmit=e=>{e.preventDefault();location.href='app/index.html#ara/'+encodeURIComponent(q.value.trim())};
$('#kitaplar').innerHTML=KITAPLAR.map(k=>{const u=R.ucuz(k);return`<a href="app/index.html#kitap/${k.id}" aria-label="${k.ad}, ${k.yazar}, ${u[1]} TL">${R.kapak(k)}<span class="alt">${u[1]} TL<small>${R.sahaf(u[0]).ad}</small></span></a>`}).join('');
$('#dukkan').innerHTML=SAHAFLAR.map((d,i)=>`<a href="app/index.html#sahaf/${d.id}"><span class="tag ${['','r','y','z'][i]}">${d.semt}</span><h3>${d.ad}</h3><p>${d.uzman}<br>${d.saat}</p></a>`).join('');
const tel=$('.tel iframe');$$('.sek button').forEach(b=>b.onclick=()=>{$$('.sek button').forEach(x=>x.setAttribute('aria-pressed',x===b));tel.src='app/index.html?cerceve'+(b.dataset.h==='ara'?'&demo':'')+'#'+b.dataset.h});
}
