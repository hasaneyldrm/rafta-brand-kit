{
const $=s=>document.querySelector(s),V=$('#v'),A=$('#app'),H=document.documentElement,arg=location.search;
if(self!==top||arg.includes('cerceve'))H.classList.add('framed');
const demo=arg.includes('demo'),sakin=matchMedia('(prefers-reduced-motion:reduce)').matches;
let S=demo?{res:{},ads:[]}:R.oku(),q='',tur='All',once=[null,null],araYer=0;const esc=R.esc,go=h=>location.hash=h,yaz=()=>{if(!demo)R.yaz(S)};
const geri=h=>`<a class="geri" href="#${h}" aria-label="Back"><svg viewBox="0 0 20 20"><path d="M12 4L6 10l6 6"/></svg></a>`;
const kart=(k,v,s)=>{const u=s||R.yer(k,v);return`<a href="#kitap/${k.id}" data-k="${k.id}" aria-label="${k.ad}, ${k.yazar}">${R.kapak(k,'../')}<b>${u[1]} TL</b><small>${s?u[2]:R.sahaf(u[0]).ad}</small></a>`};
const son=t=>new Date(t).toLocaleDateString('en-US',{weekday:'long'});
const T=[['ara','Search','<circle class="f" cx="12" cy="12" r="8"/><path d="M18 18l6 6"/>'],['sahaflar','Shops','<path class="f" d="M4 12v12h20V12"/><path d="M2 12l4-8h16l4 8zM11 24v-7h6v7"/>'],['ayirdigim','Reserved','<path class="f" d="M7 3h14v22l-7-6-7 6z"/>'],['ilanlar','Wanted','<path class="f" d="M4 5h20v14H14l-6 5v-5H4z"/><path d="M9 10h10M9 14h6"/>']];
const bul=()=>R.ara(q).filter(k=>tur==='All'||k.tur===tur);
// az sonuç: kitap büyük görünür, altı aynı türden kitaplarla dolar
const buyuk=k=>{const u=R.yer(k,q),d=R.sahaf(u[0]);return`<a class="bul" href="#kitap/${k.id}" data-k="${k.id}" style="background:${k.bg};color:${k.c}">${R.kapak(k,'../')}<span><b>${u[1]} TL</b>${d.ad}<br>${d.semt}<i class="tag y">${k.stok.length>1?'In '+k.stok.length+' shops':'Last copy'}</i></span></a>`};
const sonuc=()=>{const L=bul();if(q.trim()&&L.length&&L.length<3){const y=KITAPLAR.filter(k=>!L.includes(k)&&L.some(x=>x.tur===k.tur));return L.map(buyuk).join('')+(y.length?`<h2 class="raf">More like this</h2><div class="grid">${y.map(k=>kart(k,'')).join('')}</div>`:'')}return L.length?`<div class="grid">${L.map(k=>kart(k,q)).join('')}</div>`:`<div class="yok"><h2>Not in stock</h2><p class="alt">${q?`Post “${esc(q)}” as wanted and shops will look for it.`:'No books in this category right now.'}</p><a class="btn" href="#ilanlar/${encodeURIComponent(q)}">Post as wanted</a></div>`};
const HAL={'Like new':'z',Good:'y',Worn:'r'};
const durum=d=>R.acik(d)?'<span class="tag z">Open</span>':'<span class="tag r">Closed</span>';
const E={
ara(id){if(id!=null)q=id;return`<div class="tepe"><h1>Find a book</h1><i class="kedi ${q&&bul().length?'mutlu':''}"></i><label class="q"><svg viewBox="0 0 24 24"><circle cx="10" cy="10" r="7"/><path d="M16 16l6 6"/></svg><input id="q" type="search" placeholder="Title, author or area" aria-label="Title, author or area" autocomplete="off" value="${esc(q)}"></label></div><div class="chips">${['All',...new Set(KITAPLAR.map(k=>k.tur))].map(t=>`<button data-t="${t}" aria-pressed="${t===tur}">${t}</button>`).join('')}</div><div class="pad" id="son">${sonuc()}</div>`},
kitap(id){const k=R.kitap(id),r=S.res[id],sec=R.yer(k,q);return`${geri('ara')}<div class="ust" style="background:${k.bg}">${R.kapak(k,'../')}</div><div class="pad"><h1>${k.ad}</h1><p class="alt">${k.yazar}</p><div class="secim" role="radiogroup" aria-label="Choose a shop">${k.stok.map((s,i)=>{const d=R.sahaf(s[0]);return`<label><input type="radio" name="s" value="${i}" ${(r?r.s:sec[0])===s[0]?'checked':''}><img src="../img/${d.id}.webp" alt="" width="72" height="72"><span><b>${d.ad}</b><small>${d.semt}</small></span><span class="fi"><strong>${s[1]} TL</strong><i class="tag ${HAL[s[2]]||''}">${s[2]}</i></span></label>`}).join('')}</div></div><div class="dip"><button class="btn" data-ayirt><span>Reserve</span><span id="tutar">${k.stok.find(s=>s[0]===(r?r.s:sec[0]))[1]} TL</span></button></div>`},
fis(id,b){const k=R.kitap(id),r=S.res[id],d=R.sahaf(r.s);return`<div class="fis">${b?`<img class="dk" src="../img/${d.id}.webp" alt="">`:''}<div class="yer">${R.kapak(k,'../')}<div><h2>${k.ad}</h2><p class="alt">${d.ad}, ${d.semt}<br>${r.f} TL, pay at the shop</p><button class="link" data-sil="${id}">Cancel reservation</button></div></div><div class="kod"><span>Code</span><span>Pick up by${b?' '+son(r.t):''}</span><b class="no">${r.k}</b>${b?'':`<b>${son(r.t)}</b>`}</div></div>`},
tamam(id){return S.res[id]?`<div class="pad tamam"><h1>Your book<br>is reserved</h1><p class="alt">Show the code at the counter.</p><div class="sah"><i class="kedi mutlu"></i>${E.fis(id,1)}</div><a class="btn s" href="#ayirdigim">View reservations</a></div>`:E.ayirdigim()},
ayirdigim(){const L=Object.keys(S.res);return L.length?`<div class="pad liste"><h1>Reserved</h1><p class="alt">Shops hold each book for two days.</p>${L.map(i=>E.fis(i)).join('')}</div>`:`<div class="pad"><h1>Reserved</h1><div class="yok"><img src="../img/kedi.webp" alt="Sleeping cat" width="240" style="margin:var(--apart) auto var(--card)"><h2>No reservations yet</h2><p class="alt">Reserve a book and the shop holds it for two days.</p><a class="btn" href="#ara">Search books</a></div></div>`},
sahaflar(){return`<div class="pad"><h1>Shops</h1>${SAHAFLAR.map(d=>`<a class="duk" href="#sahaf/${d.id}"><img src="../img/${d.id}.webp" alt=""><div><span><h2>${d.ad}</h2><p class="alt">${d.semt}, ${d.saat}</p></span>${durum(d)}</div></a>`).join('')}</div>`},
sahaf(id){const d=R.sahaf(id);return`${geri('sahaflar')}<img class="buyuk" src="../img/${id}.webp" alt="${d.ad} storefront"><div class="pad"><div class="tags"><span class="tag">${d.semt}</span><span class="tag y">${d.saat}</span>${durum(d)}</div><h1>${d.ad}</h1><p class="alt">${d.not}</p><h2 class="raf">In stock</h2><div class="grid">${KITAPLAR.filter(k=>k.stok.some(s=>s[0]===id)).map(k=>kart(k,'',k.stok.find(s=>s[0]===id))).join('')}</div></div>`},
ilanlar(id){return`<div class="pad"><h1>Wanted books</h1><p class="alt">Shops check this list for books to source.</p><form class="ekle"><input id="ia" maxlength="60" required placeholder="Book title" aria-label="Book title" value="${esc(id||'')}"><input id="in" maxlength="80" placeholder="Edition or other details" aria-label="Edition or other details"><button class="btn">Post</button></form><div>${S.ads.map((a,i)=>`<div class="ilan y"><h2>${esc(a.ad)}</h2><p>${esc(a.not||'Any edition.')}</p><button class="link" data-isil="${i}">Remove</button></div>`).join('')}${ILANLAR.map(a=>`<div class="ilan ${a.c}"><h2>${a.ad}</h2><p>${a.not}</p><small>${a.semt}</small></div>`).join('')}</div></div>`}};
const bag=()=>{const a=s=>V.querySelectorAll(s);
const yenile=()=>{$('#son').innerHTML=sonuc();$('.tepe .kedi').classList.toggle('mutlu',!!q&&bul().length>0)};
a('#q').forEach(e=>e.oninput=()=>{q=e.value;yenile()});
a('[data-t]').forEach(b=>b.onclick=()=>{tur=b.dataset.t;a('[data-t]').forEach(x=>x.setAttribute('aria-pressed',x===b));yenile()});
a('[name=s]').forEach(e=>e.onchange=()=>$('#tutar').textContent=R.kitap(yol()[1]).stok[+e.value][1]+' TL');
a('[data-sil]').forEach(b=>b.onclick=()=>{delete S.res[b.dataset.sil];yaz();if(location.hash==='#ayirdigim')ciz();else go('ayirdigim')});
a('[data-isil]').forEach(b=>b.onclick=()=>{S.ads.splice(+b.dataset.isil,1);yaz();ciz()});
a('.ekle').forEach(f=>f.onsubmit=e=>{e.preventDefault();const ad=$('#ia').value.trim();if(!ad)return;S.ads.unshift({ad,not:$('#in').value.trim()});yaz();if(location.hash==='#ilanlar')ciz();else go('ilanlar')});
a('[data-ayirt]').forEach(b=>b.onclick=()=>{const id=yol()[1],s=R.kitap(id).stok[+V.querySelector('[name=s]:checked').value],e=S.res[id];S.res[id]={s:s[0],f:s[1],k:e?.k||'RF-'+(1000+Math.floor(Math.random()*9000)),t:Date.now()+1728e5};yaz();go('tamam/'+id)})};
const yol=()=>{const h=location.hash.slice(1),i=h.indexOf('/');let d;try{d=i<0?null:decodeURIComponent(h.slice(i+1))}catch{d=null}return[i<0?h:h.slice(0,i),d]};
const ciz=()=>{let[p,id]=yol();if(!Object.hasOwn(E,p)||p==='fis'||(p==='kitap'||p==='tamam')&&!R.kitap(id)||p==='sahaf'&&!R.sahaf(id))p='ara',id=null;
if(p==='tamam'&&!S.res[id])p='ayirdigim';
V.innerHTML=E[p](id);V.scrollTop=p==='ara'&&once[0]==='kitap'?araYer:0;
if(p==='ara'&&once[0]==='kitap'){const c=V.querySelector(`[data-k="${once[1]}"] .bk`);if(c){c.style.viewTransitionName='kapak';const z=c.closest('.bul');if(z)z.style.viewTransitionName='zemin'}}
const koyu={ara:['var(--mavi)','#fff'],tamam:['var(--mavi)','#fff'],kitap:p==='kitap'&&[R.kitap(id).bg,R.kitap(id).c],sahaf:['var(--gok)','var(--murekkep)']}[p]||['var(--kagit)','var(--murekkep)'];A.style.setProperty('--bar',koyu[0]);A.style.setProperty('--barc',koyu[1]);
const n=Object.keys(S.res).length,u={kitap:'ara',tamam:'ayirdigim',sahaf:'sahaflar'}[p]||p;
$('#tabs').innerHTML=T.map(t=>`<a href="#${t[0]}" ${t[0]===u?'aria-current="page"':''}><svg viewBox="0 0 28 28">${t[2]}</svg>${t[1]}${t[0]==='ayirdigim'&&n?`<b>${n}</b>`:''}</a>`).join('');once=[p,id];bag()};
// kapak, listeden kitap sayfasına aynı kapak olarak büyür
addEventListener('hashchange',()=>{const[p,id]=yol();if(once[0]==='ara'&&p!=='ara')araYer=V.scrollTop;
if(!document.startViewTransition||sakin||document.hidden)return ciz();
V.querySelectorAll('[data-k] .bk').forEach(b=>b.style.viewTransitionName='');if(p==='kitap'){const c=V.querySelector(`[data-k="${CSS.escape(id||'')}"] .bk`);if(c){c.style.viewTransitionName='kapak';const z=c.closest('.bul');if(z)z.style.viewTransitionName='zemin'}}
document.startViewTransition(ciz)});
ciz();
// sitedeki telefon: ara, bul, ayır. İlk dokunuşta durur.
if(demo&&!sakin){let dur=0;const F=$('#parmak'),w=ms=>new Promise((r,x)=>setTimeout(()=>dur?x():r(),ms));
const bas=async s=>{const e=$(s);if(!e)return;const a=A.getBoundingClientRect(),b=e.getBoundingClientRect();F.style.translate=`${b.left-a.left+b.width/2}px ${b.top-a.top+b.height/2}px`;F.classList.add('var');await w(600);F.classList.add('bas');await w(160);F.classList.remove('bas');e.click();await w(240);F.classList.remove('var')};
addEventListener('pointerdown',e=>{if(e.isTrusted){dur=1;F.classList.remove('var','bas')}});
(async()=>{for(;;){await w(1600);for(const h of'carriage'){q+=h;$('#q').value=q;$('#q').oninput();await w(160)}await w(800);await bas('[data-k=araba]');await w(1200);await bas('[data-ayirt]');await w(3200);await bas('.tamam .btn');await w(2400);S={res:{},ads:[]};q='';go('ara')}})().catch(()=>{})}
}
