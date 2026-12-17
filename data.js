// Shared by the site and the app. Shops, stock and prices are samples.
const SAHAFLAR=[
{id:'mavikapi',ad:'Blue Door',semt:'Kadıköy',saat:'10:00–20:00',uzman:'Turkish fiction',not:'First editions are kept in the back room. Ask at the counter.'},
{id:'taskemer',ad:'Stone Arch',semt:'Beyazıt',saat:'09:00–18:00',uzman:'Magazines and hardbacks',not:'There is an armchair by the window for reading.'},
{id:'kosebasi',ad:'Corner Books',semt:'Balat',saat:'11:00–19:00',uzman:'World classics',not:'Books in the bicycle basket are half price.'},
{id:'iskele',ad:'Pier Books',semt:'Üsküdar',saat:'08:00–17:00',uzman:'Sea and adventure',not:'Next to the ferry stop. Opens at eight.'}];
// stok: [sahaf, fiyat, durum]
const KITAPLAR=[
{id:'araba',ad:'The Carriage Affair',yazar:'Recaizade Mahmut Ekrem',tur:'Turkish fiction',c:'#fff',bg:'#f03829',stok:[['mavikapi',95,'Good'],['taskemer',140,'Like new']]},
{id:'fener',ad:'To the Lighthouse',yazar:'Virginia Woolf',tur:'Classics',c:'#fff',bg:'#102257',stok:[['iskele',160,'Like new'],['kosebasi',110,'Annotated']]},
{id:'calikusu',ad:'The Wren',yazar:'Reşat Nuri Güntekin',tur:'Turkish fiction',c:'#171716',bg:'#fdce0b',stok:[['mavikapi',120,'Good'],['iskele',90,'Worn'],['taskemer',180,'Like new']]},
{id:'donusum',ad:'The Metamorphosis',yazar:'Franz Kafka',tur:'Classics',c:'#171716',bg:'#faa181',stok:[['kosebasi',75,'Annotated'],['mavikapi',100,'Good']]},
{id:'mai',ad:'Blue and Black',yazar:'Halit Ziya Uşaklıgil',tur:'Turkish fiction',c:'#fff',bg:'#023fc6',stok:[['taskemer',150,'Like new']]},
{id:'fersah',ad:'Twenty Thousand Leagues Under the Sea',yazar:'Jules Verne',tur:'Adventure',uzun:1,c:'#171716',bg:'#fecf0c',stok:[['iskele',130,'Good'],['kosebasi',85,'Worn']]},
{id:'suc',ad:'Crime and Punishment',yazar:'Fyodor Dostoevsky',tur:'Classics',c:'#171716',bg:'#faecd1',stok:[['kosebasi',170,'Good'],['taskemer',125,'Annotated']]},
{id:'yusuf',ad:'Yusuf of Kuyucak',yazar:'Sabahattin Ali',tur:'Turkish fiction',c:'#fff',bg:'#617c2c',stok:[['mavikapi',115,'Annotated']]}];
const ILANLAR=[
{ad:'The Disconnected',not:'Notes in the margins are fine.',semt:'Kadıköy',c:'y'},
{ad:'The Time Regulation Institute',not:'Green hardback edition.',semt:'Beyazıt',c:'b'},
{ad:'The Little Prince',not:'Pocket size, with color drawings.',semt:'Balat',c:'r'},
{ad:'Memed, My Hawk, volume two',not:'I already have volume one.',semt:'Üsküdar',c:'z'}];
const R={sahaf:id=>SAHAFLAR.find(s=>s.id===id),kitap:id=>KITAPLAR.find(k=>k.id===id),ucuz:k=>[...k.stok].sort((a,b)=>a[1]-b[1])[0],
// aramada semt ya da dükkân geçiyorsa o dükkândaki kitabı seç, yoksa en ucuzunu
yer:(k,v='')=>{const w=R.sade(v.trim()).split(/\s+/).filter(Boolean),m=k.stok.filter(x=>{const d=R.sahaf(x[0]),t=R.sade(d.ad+' '+d.semt);return w.some(y=>t.includes(y))});return R.ucuz({stok:m.length?m:k.stok})},
acik:d=>{const[a,b]=d.saat.split('–').map(x=>+x.replace(':','.')),n=new Date,h=n.getHours()+n.getMinutes()/100;return h>=a&&h<b},
sade:s=>s.toLocaleLowerCase('tr').replace(/[çğıöşüâîû]/g,c=>'cgiosuaiu'['çğıöşüâîû'.indexOf(c)]),
ara:q=>{const w=R.sade(q.trim()).split(/\s+/).filter(Boolean);return KITAPLAR.filter(k=>{const t=R.sade([k.ad,k.yazar,k.tur,...k.stok.flatMap(s=>{const d=R.sahaf(s[0]);return[d.ad,d.semt]})].join(' '));return w.every(x=>t.includes(x))})},
esc:s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`),
kapak:(k,p='')=>`<span class="bk ${k.uzun?'uzun':''}" style="--c:${k.c}"><img src="${p}img/k-${k.id}.webp" alt="" loading="lazy"><span>${k.ad}<small>${k.yazar}</small></span></span>`,
oku:()=>{try{return{res:{},ads:[],...JSON.parse(localStorage.getItem('rafta-en')||'{}')}}catch{return{res:{},ads:[]}}},yaz:s=>{try{localStorage.setItem('rafta-en',JSON.stringify(s))}catch{}}};
