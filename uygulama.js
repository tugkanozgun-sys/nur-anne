'use strict';
/* ======================================================================
   NUR ANNE EV YEMEKLERİ · uygulama.js (programın davranışı)
   1) yedek veri  2) yardımcılar  3) kayıt  4) hesaplar  5) sevimli çizimler
   6) ekranlar  7) alttan açılan pencereler  8) olaylar
   Kural: her bilgi tek ekranda durur. Menü = ne pişecek, Sipariş = kim kaç kap,
   Mutfak = ne kadar pişecek / ne alınacak, Para = kim ne ödedi, Ekip = notlar.
   ====================================================================== */

/* ---------- 1) Yedek veri: veri/yemekler.js yüklenmezse program bununla açılır ---------- */
const YEDEK_VERI = {
  notlar:{kalori:'',diyet:'',fiyat_tarihi:'örnek'},
  malzemeler:[
    ['Kırmızı mercimek',95],['Yeşil mercimek',110],['Kuru fasulye',140],['Nohut',110],['Pirinç',110],['Bulgur',55,['gluten']],
    ['Makarna',60,['gluten']],['Şehriye',70,['gluten']],['Un',35,['gluten']],['Tereyağı',650,['süt']],['Sıvı yağ',110,[],'L'],
    ['Zeytinyağı',450,[],'L'],['Soğan',30],['Havuç',35],['Patates',30],['Domates',50],['Salatalık',50],['Biber',70],['Kabak',45],
    ['Pırasa',40],['Ispanak',60],['Karnabahar',45],['Marul',60],['Limon',50],['Yoğurt',90,['süt']],['Domates salçası',120],
    ['Dana kıyma',850],['Dana kuşbaşı',950],['Tavuk but',200],['Tavuk göğüs',260],['Süt',45,['süt'],'L'],['Şeker',50],['Ekmek',45,['gluten']]
  ].map(([ad,fiyat,alerjen=[],birim='kg'])=>({ad,birim,fiyat,alerjen,tahmini:true,kaynak:'örnek'})),
  yemekler:[
    ['mercimek_corbasi','Mercimek çorbası','corba','nd','baklagil',160,9,{'Kırmızı mercimek':35,'Soğan':10,'Havuç':10,'Tereyağı':4,'Un':3}],
    ['sebze_corbasi','Sebze çorbası','corba','nd','sebze',110,3,{'Havuç':25,'Patates':25,'Kabak':25,'Soğan':10,'Sıvı yağ':4}],
    ['etli_kuru_fasulye','Etli kuru fasulye','ana','n','baklagil,et',330,18,{'Kuru fasulye':70,'Dana kuşbaşı':20,'Soğan':15,'Domates salçası':10,'Sıvı yağ':8}],
    ['kiymali_patates','Kıymalı patates yemeği','ana','n','patates,kiyma',330,12,{'Patates':180,'Dana kıyma':25,'Soğan':15,'Domates salçası':10,'Sıvı yağ':10}],
    ['tavuk_sote','Tavuk sote','ana','n','tavuk',300,30,{'Tavuk göğüs':120,'Biber':30,'Domates':40,'Soğan':20,'Sıvı yağ':8}],
    ['izmir_kofte','İzmir köfte','ana','n','kiyma,patates',450,22,{'Dana kıyma':90,'Patates':120,'Biber':20,'Domates':40,'Ekmek':10,'Soğan':10,'Sıvı yağ':10}],
    ['tas_kebabi','Tas kebabı','ana','n','et,patates',380,24,{'Dana kuşbaşı':100,'Patates':60,'Soğan':20,'Domates salçası':10,'Sıvı yağ':8}],
    ['zy_pirasa','Zeytinyağlı pırasa','ana','d','sebze,zeytinyagli',160,3,{'Pırasa':200,'Havuç':20,'Pirinç':8,'Zeytinyağı':10,'Limon':5}],
    ['ispanak_yemegi','Ispanak yemeği','ana','d','sebze',140,5,{'Ispanak':220,'Soğan':20,'Pirinç':8,'Zeytinyağı':8}],
    ['yesil_mercimek','Yeşil mercimek yemeği','ana','d','baklagil',240,14,{'Yeşil mercimek':60,'Soğan':20,'Havuç':15,'Domates salçası':8,'Zeytinyağı':8,'Bulgur':10}],
    ['zy_karnabahar','Zeytinyağlı karnabahar','ana','d','sebze,zeytinyagli',150,5,{'Karnabahar':220,'Havuç':20,'Soğan':15,'Zeytinyağı':10,'Limon':5}],
    ['pirinc_pilavi','Pirinç pilavı','yan','n','tahil',320,5,{'Pirinç':75,'Tereyağı':7}],
    ['bulgur_pilavi','Bulgur pilavı','yan','nd','tahil',270,7,{'Bulgur':70,'Soğan':10,'Domates salçası':5,'Sıvı yağ':5}],
    ['makarna','Salçalı makarna','yan','n','tahil',330,10,{'Makarna':80,'Domates salçası':5,'Sıvı yağ':5}],
    ['coban_salata','Çoban salata','salata','nd','sebze',80,2,{'Domates':70,'Salatalık':50,'Biber':10,'Soğan':10,'Zeytinyağı':5,'Limon':5}],
    ['mevsim_salata','Mevsim salata','salata','nd','sebze',70,2,{'Marul':60,'Havuç':20,'Domates':30,'Zeytinyağı':5,'Limon':5}],
    ['ekmek','Ekmek (2 dilim)','ekstra','n','tahil',130,4,{'Ekmek':50}],
    ['yogurt','Yoğurt','ekstra','nd','sut',90,6,{'Yoğurt':120}],
    ['sutlac','Sütlaç','ekstra','n','tatli,sut',230,6,{'Süt':150,'Pirinç':12,'Şeker':20}]
  ].map(([id,ad,tur,m,et,kcal,protein_g,malz])=>({id,ad,tur,menu:m==='nd'?['normal','diyet']:m==='n'?['normal']:['diyet'],etiket:et.split(','),mevsim:'hepsi',kcal,protein_g,malz})),
  haftalar:[]
};
const YEDEK_REHBER = [
  {kategori:'Yasal',baslik:'İşletme Kayıt Belgesi başvurusu yap',aciklama:'Toplu tüketime yemek üreten işletmeler İl/İlçe Tarım ve Orman Müdürlüğüne kayıt olur. Ev mutfağının uygun olup olmadığını orada sor.',kesinlik:'resmi',kaynak:'https://www.tarimorman.gov.tr/Konular/Gida-Ve-Yem-Hizmetleri/Gida-Hizmetleri/Kayit-Onay'},
  {kategori:'Hijyen',baslik:'Her yemekten şahit numune ayır, 72 saat sakla',aciklama:'Her çeşitten bir kap, tarih etiketiyle buzdolabında 72 saat. Şikâyet olursa elindeki kanıt bu.',kesinlik:'ikincil',kaynak:''},
  {kategori:'Vergi ve para',baslik:'Mali müşavirle vergi türünü konuş',aciklama:'Dükkanlara fatura kesmek gerekebilir.',kesinlik:'tahmin',kaynak:''}
];
const V = window.NUR_VERI || YEDEK_VERI;
const REHBER = window.NUR_REHBER || YEDEK_REHBER;

/* ---------- 2) Yardımcılar: tarih, para, metin ---------- */
const GUN=['Pazartesi','Salı','Çarşamba','Perşembe','Cuma'];
const GUNK=['Pzt','Sal','Çar','Per','Cum'];
const AY=['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
const TUR_AD={corba:'Çorba',ana:'Ana yemek',yan:'Yanında',salata:'Salata',ekstra:'Ekstra'};
const TUR_SIRA={corba:0,ana:1,yan:2,salata:3,ekstra:4};
const $=(s,r=document)=>r.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sayi=(n,ond=0)=>(+n||0).toLocaleString('tr-TR',{maximumFractionDigits:ond,minimumFractionDigits:0});
const tl=n=>sayi(Math.round(+n||0))+' TL';
const uid=()=>Math.random().toString(36).slice(2,9);
const kopya=o=>JSON.parse(JSON.stringify(o));
const kucuk=s=>String(s||'').toLocaleLowerCase('tr-TR');
function pazartesi(d){d=new Date(d.getFullYear(),d.getMonth(),d.getDate());d.setDate(d.getDate()-((d.getDay()+6)%7));return d}
function anahtar(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function tarih(k){const[y,m,g]=k.split('-').map(Number);return new Date(y,m-1,g)}
function gunEkle(k,n){const d=tarih(k);d.setDate(d.getDate()+n);return anahtar(d)}
function haftaFark(a,b){return Math.round((tarih(b)-tarih(a))/(7*864e5))}
function haftaEtiket(k){const a=tarih(k),b=tarih(gunEkle(k,4));return a.getMonth()===b.getMonth()?`${a.getDate()}–${b.getDate()} ${AY[a.getMonth()]} ${a.getFullYear()}`:`${a.getDate()} ${AY[a.getMonth()]} – ${b.getDate()} ${AY[b.getMonth()]} ${b.getFullYear()}`}
function haftaKisa(k){const a=tarih(k),b=tarih(gunEkle(k,4));return a.getMonth()===b.getMonth()?`${a.getDate()}–${b.getDate()} ${AY[a.getMonth()]}`:`${a.getDate()} ${AY[a.getMonth()].slice(0,3)} – ${b.getDate()} ${AY[b.getMonth()].slice(0,3)}`}
function gunTarih(k,i){const d=tarih(gunEkle(k,i));return d.getDate()+' '+AY[d.getMonth()].slice(0,3)}
const saatYaz=t=>{const d=new Date(t);return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')};
const BUGUN=new Date();
const BU_HAFTA=anahtar(pazartesi(BUGUN));
const BUGUN_I=(BUGUN.getDay()+6)%7; // 0 Pazartesi … 6 Pazar
const DOKUNMATIK=matchMedia('(pointer:coarse)').matches;

/* ---------- 3) Kayıt: bütün bilgi tek nesnede (S), her değişiklikte tarayıcıya yazılır ---------- */
const ANAHTAR='nurAnne.v1', BEN_ANAHTAR='nurAnne.ben', TEMA_ANAHTAR='nurAnne.tema', TUR_ANAHTAR='nurAnne.turGoruldu';
function bosDurum(){
  return {surum:1,ornek:false,
    ayar:{isletme:'Nur Anne Ev Yemekleri',asci:'Nur',tel:'',iban:'',ibanAd:'',fiyatN:300,fiyatD:300,ambalaj:20,hedefN:1700,hedefD:900,katYan:0.7,katSalata:2,adetSaati:'16:00',baslangic:gunEkle(BU_HAFTA,-7),diyetAd:'Hafif menü'},
    ekip:[{id:'nur',ad:'Nur',rol:'Aşçı · mutfak',renk:'#B5452A',ilk:'mutfak'},{id:'batuhan',ad:'Batuhan',rol:'Dükkanlar, dağıtım, para',renk:'#3F6A8A',ilk:'siparis'}],
    fiyatlar:{},yemekDuz:{},yemekEk:[],dukkanlar:[],menuler:{},siparis:{},odeme:{},teslim:{},numune:{},sicaklik:{},artan:{},kapali:{},rehber:{},akis:[],eksikler:[],okundu:{},
    stok:['Soğan','Domates','Patates','Pirinç','Bulgur','Un','Ayçiçek yağı','Zeytinyağı','Tuz','Domates salçası','Yoğurt','Ekmek','Limon','Kap (ambalaj)'].map((ad,i)=>({id:'s'+i,ad,d:'var'}))};
}
function yukle(){
  try{const t=localStorage.getItem(ANAHTAR);if(!t)return null;const o=JSON.parse(t);const b=bosDurum();return Object.assign(b,o,{ayar:Object.assign(b.ayar,o.ayar||{})})}catch(e){return null}
}
function kaydet(){try{localStorage.setItem(ANAHTAR,JSON.stringify(S))}catch(e){toast('Kaydedilemedi: telefon hafızası dolu olabilir')}}
function ornekVeri(){
  const s=bosDurum();s.ornek=true;
  s.dukkanlar=[
    {id:'d1',ad:'Yıldız Kuaför',yetkili:'Selin Hanım',tel:'',adres:'Cumhuriyet Cd. No 12',sira:1,n:2,d:1,not:'Selin Hanım acı sevmez'},
    {id:'d2',ad:'Köşe Market',yetkili:'Hasan Bey',tel:'',adres:'Okul Sk. köşesi',sira:2,n:3,d:0},
    {id:'d3',ad:'Demir Oto Servis',yetkili:'Murat Usta',tel:'',adres:'Sanayi Sitesi 4. blok',sira:3,n:5,d:0},
    {id:'d4',ad:'Çınar Kırtasiye',yetkili:'Ayşe Hanım',tel:'',adres:'Cumhuriyet Cd. No 31',sira:4,n:1,d:1},
    {id:'d5',ad:'Mavi Emlak',yetkili:'Kerem Bey',tel:'',adres:'Pazar yeri karşısı',sira:5,n:2,d:2},
    {id:'d6',ad:'Ege Eczanesi',yetkili:'Deniz Hanım',tel:'',adres:'Sağlık ocağı yanı',sira:6,n:1,d:2,not:'Biri gluten yemiyor: ekmek koyma'}];
  S=s;
  const once=s.ayar.baslangic, d=s.dukkanlar;
  const deg=(wk,di,gi,n,dd)=>{const o=kopya(sip(wk,d[di]));o.g[gi]=[n,dd];(s.siparis[wk]||={})[d[di].id]=o};
  deg(once,2,2,7,0);deg(once,0,4,3,1);deg(once,4,0,1,2);deg(once,1,3,2,0);
  for(const x of d){const h=haftaHesap(once,x);(s.odeme[once]||={})[x.id]={tutar:x.id==='d2'?Math.round(h.tutar/2/100)*100:h.tutar,tarih:gunEkle(once,4)}}
  deg(BU_HAFTA,2,0,6,0);deg(BU_HAFTA,5,1,0,3);deg(BU_HAFTA,3,1,0,0);
  d[2].fatura=true;d[4].fatura=true;
  const dk=60e3,su=Date.now(),dun=su-864e5;
  s.akis=[
    {id:uid(),t:su-25*dk,kim:'nur',tur:'eksik',metin:'Eksik: Pırasa 3 kg → Batuhan'},
    {id:uid(),t:su-48*dk,kim:'batuhan',tur:'haber',metin:'Ege Eczanesi yarından itibaren 3 hafif menü istiyor, dükkan kartını güncelledim.',dukkan:'d6'},
    {id:uid(),t:dun-5*60*dk,kim:'batuhan',tur:'ovgu',metin:'Demir Oto: köfteler harikaydı, ellerinize sağlık dediler.',dukkan:'d3'},
    {id:uid(),t:dun-6*60*dk,kim:'batuhan',tur:'para',metin:'Köşe Market geçen haftanın yarısını ödedi, kalanı bu Cuma.'},
    {id:uid(),t:dun-7*60*dk,kim:'batuhan',tur:'sikayet',metin:'Mavi Emlak: pilav biraz tuzlu olmuş dedi.',dukkan:'d5'},
    {id:uid(),t:dun-8*60*dk,kim:'nur',tur:'teslim',metin:'Şahit numuneler ayrıldı, çıkış sıcaklığı 72°C.'}];
  s.eksikler=[
    {id:uid(),metin:'Pırasa 3 kg',kim:'nur',alacak:'batuhan',t:su-25*dk,tamam:false},
    {id:uid(),metin:'4 bölmeli kap, 200 adet',kim:'nur',alacak:'batuhan',t:dun,tamam:false},
    {id:uid(),metin:'Limon 1 kg',kim:'nur',alacak:'',t:dun,tamam:false},
    {id:uid(),metin:'Tereyağı 2 kg',kim:'nur',alacak:'batuhan',t:dun-864e5,tamam:true,tamamT:dun}];
  return s;
}
const ANA=['menu','siparis','mutfak','stok','para','ekip'];
let S=null,BEN=null,W=BU_HAFTA,T='siparis',G=0,ONCEKI_ANA='siparis',ONCEKI_T=null;
let PERDE=null, KAPSAM='gun', HABER_TUR='haber', YENI_ESIK=0, DUZENLE=null, MB='pisecek', EB='sohbet', GIRIS_HATA='';
let Y={},F={};
function varsayilanGun(){return W===BU_HAFTA&&BUGUN_I<=4?BUGUN_I:0}
/* Başlangıç dosyanın en sonunda çağrılır: üstteki her şey tanımlanmış olur */
/* GİRİŞ: şimdilik prova kilidi (kod herkese açık, gerçek koruma değil).
   Gerçek giriş Supabase kurulunca herkesin kendi hesabıyla yapılacak; ekran aynı kalır. */
const GIRIS={nur:'admin',batuhan:'admin',nil:'admin'};
const GIRIS_KISI={nur:{id:'nur',ad:'Nur',rol:'Aşçı · mutfak',renk:'#B5452A',ilk:'mutfak'},batuhan:{id:'batuhan',ad:'Batuhan',rol:'Dükkanlar, dağıtım, para',renk:'#3F6A8A',ilk:'siparis'},nil:{id:'nil',ad:'Nil',rol:'Ekip',renk:'#8A5A9E',ilk:'siparis'}};
const kucukHarf=t=>String(t||'').trim().toLocaleLowerCase('tr-TR').replace(/ı/g,'i').replace(/̇/g,'');
function girisEkrani(){
  return`<div class="giris"><div class="giris-kart">
    <svg class="giris-logo" viewBox="0 0 48 48" aria-hidden="true">${document.querySelector('.marka svg').innerHTML}</svg>
    <h1>Nur Anne</h1><p class="giris-alt">Ev Yemekleri · ekip girişi</p>
    <div class="giris-seb">${sebSira(5)}</div>
    <form id="girisForm" autocomplete="on">
      <label class="alan"><span>Kullanıcı adı</span><input type="text" id="girisAd" autocomplete="username" autocapitalize="none" placeholder="Örn: Nur" enterkeyhint="next" required></label>
      <label class="alan"><span>Şifre</span><input type="password" id="girisSifre" autocomplete="current-password" enterkeyhint="go" required></label>
      ${GIRIS_HATA?`<p class="hata-yazi">${esc(GIRIS_HATA)}</p>`:''}
      <button class="btn ana genis" type="submit">Giriş yap</button>
    </form></div>
    <p class="not orta">Bu program sadece Nur Anne ekibi için.</p></div>`;
}
function girisYap(){
  const ad=kucukHarf($('#girisAd').value),sf=$('#girisSifre').value;
  const id=Object.keys(GIRIS).find(k=>k===ad);
  if(!id||GIRIS[id]!==sf){GIRIS_HATA='Kullanıcı adı ya da şifre yanlış.';render();$('#girisAd').value=ad;$('#girisSifre').focus();return}
  GIRIS_HATA='';if(!S.ekip.some(k=>k.id===id))S.ekip.push(Object.assign({},GIRIS_KISI[id]));
  (S.girisler||(S.girisler={}))[id]=Date.now();kaydet();
  BEN=id;localStorage.setItem(BEN_ANAHTAR,id);ONCEKI_T=null;if(!location.hash){T=kisi(id).ilk||'siparis';ONCEKI_ANA=T}
  render();toast(`Hoş geldin ${kisi(id).ad} 👋`);sohbetBaslat();
}
function baslat(){
  S=yukle()||ornekVeri();
  const eski={ozet:'siparis',hesap:'para',dukkan:'siparis',rehber:'siparis',ayar:'siparis'};
  for(const k of S.ekip)if(!ANA.includes(k.ilk))k.ilk=eski[k.ilk]||'siparis';
  kaydet();
  BEN=localStorage.getItem(BEN_ANAHTAR);
  const q=new URLSearchParams(location.search).get('ben'); // sadece bilgisayardaki önizleme ve test için (internette giriş şart)
  if(q&&location.protocol==='file:'&&S.ekip.some(k=>k.id===q)){BEN=q;localStorage.setItem(BEN_ANAHTAR,q)}
  for(const id of Object.keys(GIRIS))if(!S.ekip.some(k=>k.id===id))S.ekip.push(Object.assign({},GIRIS_KISI[id]));
  if(BEN&&!S.ekip.some(k=>k.id===BEN))BEN=null;
  const h=location.hash.slice(1);
  T=EKRAN[h]?h:((S.ekip.find(k=>k.id===BEN)||{}).ilk||'siparis');
  ONCEKI_ANA=ANA.includes(T)?T:'siparis';
  G=varsayilanGun();
  PERDE=null;
  if(new URLSearchParams(location.search).get('cerceve'))document.documentElement.classList.add('cerceve');
  temaUygula();
  try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
}
const kisi=id=>S.ekip.find(k=>k.id===id)||{id,ad:id||'?',renk:'#7E6B5B',rol:''};
const avatar=id=>{const k=kisi(id);return`<span class="avatar" style="background:${esc(k.renk||'#7E6B5B')}" aria-hidden="true">${esc((k.ad||'?').slice(0,1).toLocaleUpperCase('tr-TR'))}</span>`};
/* Ekip defteri: her önemli iş (ödeme, adet, eksik, teslim…) yapanın adıyla kaydedilir */
function kayit(tur,metin,ek={}){S.akis.unshift(Object.assign({id:uid(),t:Date.now(),kim:BEN,tur,metin},ek));if(S.akis.length>400)S.akis.length=400}
function kayitBirlesik(an,tur,metin,ek={}){const s=S.akis[0];if(s&&s.an===an&&s.kim===BEN&&Date.now()-s.t<10*60e3){s.metin=metin;s.t=Date.now()}else kayit(tur,metin,Object.assign({an},ek))}
const okunmamis=()=>BEN?S.akis.filter(a=>a.t>(S.okundu[BEN]||0)&&a.kim!==BEN).length+sohbetOkunmamis():0;
function zaman(t){const f=(Date.now()-t)/60e3;if(f<1)return'az önce';if(f<60)return Math.floor(f)+' dk önce';const d=new Date(t),b=new Date();const sa=saatYaz(t);if(d.toDateString()===b.toDateString())return'bugün '+sa;const y=new Date(b);y.setDate(b.getDate()-1);if(d.toDateString()===y.toDateString())return'dün '+sa;return d.getDate()+' '+AY[d.getMonth()].slice(0,3)+' '+sa}
const dAd=()=>S.ayar.diyetAd||'Diyet';

/* Tema: telefonun ayarına uyar; sağ üstteki ay/güneş düğmesiyle elle seçilebilir */
function koyuMu(){const q=new URLSearchParams(location.search).get('tema');const t=q||localStorage.getItem(TEMA_ANAHTAR);if(t==='koyu')return true;if(t==='acik')return false;return matchMedia('(prefers-color-scheme: dark)').matches}
function temaUygula(){const k=koyuMu();document.documentElement.dataset.tema=k?'koyu':'acik';const m=$('meta[name="theme-color"]');if(m)m.content=k?'#1B1612':'#FBF4E8'}

/* ---------- 4) Hesaplar: yemek, kalori, maliyet, sipariş, borç ---------- */
function yemekMap(){
  const m={};
  for(const y of V.yemekler||[])m[y.id]=Object.assign({},y,{malz:Object.assign({},y.malz)});
  for(const[id,d]of Object.entries(S.yemekDuz||{}))if(m[id])Object.assign(m[id],d);
  for(const y of S.yemekEk||[])m[y.id]=y;
  return m;
}
const ALERJEN_TAHMIN=[[/\bun\b|bulgur|makarna|şehriye|ekmek|erişte|tarhana|irmik|yufka|siyez|firik|galeta/i,'gluten'],[/süt|yoğurt|peynir|tereyağ|kaymak|krema|ayran|labne/i,'süt'],[/yumurta/i,'yumurta'],[/kereviz/i,'kereviz'],[/susam|tahin/i,'susam'],[/ceviz|fındık|badem|fıstık/i,'sert kabuklu meyve']];
function fiyatMap(){
  const m={};
  for(const x of V.malzemeler||[])m[x.ad]=Object.assign({},x);
  for(const y of Object.values(Y))for(const ad of Object.keys(y.malz||{}))if(!m[ad])m[ad]={ad,birim:'kg',fiyat:0,alerjen:null,eksik:true};
  for(const[ad,f]of Object.entries(S.fiyatlar||{}))if(m[ad])Object.assign(m[ad],{fiyat:f,tahmini:false,kaynak:'senin fiyatın',eksik:false});
  for(const x of Object.values(m))if(!Array.isArray(x.alerjen))x.alerjen=ALERJEN_TAHMIN.filter(([r])=>r.test(x.ad)).map(([,a])=>a);
  return m;
}
function yemekMaliyet(y){let t=0;for(const[ad,g]of Object.entries(y.malz||{}))t+=(g/1000)*(+(F[ad]?.fiyat)||0);return t}
function yemekAlerjen(y){const s=new Set();for(const ad of Object.keys(y.malz||{}))(F[ad]?.alerjen||[]).forEach(a=>s.add(a));return[...s]}
function kat(tip,tur){if(tip!=='diyet')return 1;if(tur==='yan')return +S.ayar.katYan||1;if(tur==='salata')return +S.ayar.katSalata||1;return 1}
function gunKalemleri(gun,tip){
  const o=(gun&&gun[tip])||{},r=[];
  const ek=(id,tur)=>{if(id)r.push({id,tur,k:kat(tip,tur)})};
  if(!gun)return r;
  ek(gun.corba,'corba');ek(o.ana,'ana');ek(o.yan,'yan');ek(gun.salata,'salata');(o.ekstra||[]).forEach(id=>ek(id,'ekstra'));
  return r;
}
function gunOzet(gun,tip){
  let kcal=0,pro=0,mal=0;const al=new Set();
  for(const k of gunKalemleri(gun,tip)){const y=Y[k.id];if(!y)continue;kcal+=(+y.kcal||0)*k.k;pro+=(+y.protein_g||0)*k.k;mal+=yemekMaliyet(y)*k.k;yemekAlerjen(y).forEach(a=>al.add(a))}
  return{kcal,pro,malzeme:mal,mal:mal+(+S.ayar.ambalaj||0),al:[...al]};
}
function mevsimUygun(y,wk){const a=tarih(wk).getMonth()+1;const kis=[11,12,1,2,3].includes(a),yaz=[6,7,8,9].includes(a);if(y.mevsim==='yaz'&&kis)return false;if(y.mevsim==='kis'&&yaz)return false;return true}
function havuz(tur,menu,wk){return Object.values(Y).filter(y=>y.tur===tur&&(!menu||(y.menu||[]).includes(menu))&&(!wk||mevsimUygun(y,wk)))}
const etk=(y,t)=>!!y&&(y.etiket||[]).includes(t);
const pirincMi=y=>/pilav/i.test(y.ad)&&!/bulgur|siyez|firik|karabuğday|kinoa|arpa/i.test(y.ad);
const makarnaMi=y=>/makarna|erişte|mantı|şehriye\b/i.test(y.ad);
function karistir(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const sec=a=>a[Math.floor(Math.random()*a.length)];

/* Otomatik menü: kurallarla 5 gün kurar (çorba ve salata ortak, baklagil haftada 1, en az 1 patates yemeği…) */
function otomatikHafta(wk){
  const corbaHep=karistir(havuz('corba',null,wk));const corbaD=corbaHep.filter(y=>(y.menu||[]).includes('diyet'));
  const corbalar=corbaD.length>=5?corbaD:corbaHep;
  const salatalar=karistir(havuz('salata',null,wk));
  let en=null,enPuan=-1;
  for(let t=0;t<500;t++){
    const s=karistir(havuz('ana','normal',wk)).slice(0,5);
    const c=k=>s.filter(y=>etk(y,k)).length;const kir=s.filter(y=>etk(y,'et')||etk(y,'kiyma')).length;
    const puan=(c('baklagil')<=1)+(c('patates')>=1)+(c('tavuk')>=1&&c('tavuk')<=2)+(kir>=1&&kir<=2);
    if(puan>enPuan){en=s;enPuan=puan}if(puan===4)break;
  }
  const dB=karistir(havuz('ana','diyet',wk).filter(y=>etk(y,'baklagil'))),dS=karistir(havuz('ana','diyet',wk).filter(y=>!etk(y,'baklagil')));
  const ilkB=Math.random()<.5;
  const diyetAna=[0,1,2,3,4].map(i=>((i%2===0)===ilkB)?(dB.shift()||dS.shift()):(dS.shift()||dB.shift()));
  const yanN=havuz('yan','normal',wk),yanD=havuz('yan','diyet',wk);
  const ekN=havuz('ekstra','normal',wk),tatli=ekN.filter(y=>etk(y,'tatli')),hafifN=ekN.filter(y=>!etk(y,'tatli')&&y.id!=='ekmek'&&!/ekmek/i.test(y.ad));
  const ekD=havuz('ekstra','diyet',wk).filter(y=>!etk(y,'tatli')&&!/ekmek/i.test(y.ad));
  const tatliGun=karistir([0,1,2,3,4]).slice(0,1+(Math.random()<.5?1:0));
  let oN=null,oD=null;
  return [0,1,2,3,4].map(i=>{
    const ana=en[i];
    let a=yanN.filter(y=>y.id!==oN);
    if(etk(ana,'baklagil')){const p=a.filter(pirincMi);if(p.length)a=p}
    if(etk(ana,'patates')){const p=a.filter(y=>!makarnaMi(y));if(p.length)a=p}
    const yn=sec(a.length?a:yanN);oN=yn&&yn.id;
    const ad=yanD.filter(y=>y.id!==oD);const yd=sec(ad.length?ad:yanD);oD=yd&&yd.id;
    const eN=Y.ekmek?['ekmek']:[];
    if(tatliGun.includes(i)&&tatli.length)eN.push(sec(tatli).id);else if(Math.random()<.55&&hafifN.length)eN.push(sec(hafifN).id);
    const eD=(ekD.length&&Math.random()<.7)?[sec(ekD).id]:[];
    return{corba:(corbalar[i%Math.max(1,corbalar.length)]||{}).id,salata:(salatalar[i%Math.max(1,salatalar.length)]||{}).id,
      normal:{ana:ana&&ana.id,yan:yn&&yn.id,ekstra:eN},diyet:{ana:diyetAna[i]&&diyetAna[i].id,yan:yd&&yd.id,ekstra:eD}};
  });
}
function sablonHafta(i){
  const h=(V.haftalar||[])[i];if(!h||!h.gunler)return null;
  return h.gunler.slice(0,5).map(g=>({corba:g.corba,salata:g.salata,normal:{ana:g.normal?.ana,yan:g.normal?.yan,ekstra:[...(g.normal?.ekstra||[])]},diyet:{ana:g.diyet?.ana,yan:g.diyet?.yan,ekstra:[...(g.diyet?.ekstra||[])]}}));
}
function menuAl(wk){
  if(!S.menuler[wk]){
    const n=(V.haftalar||[]).length;const i=n?((haftaFark(S.ayar.baslangic,wk)%n)+n)%n:-1;
    const g=i>=0?sablonHafta(i):null;
    S.menuler[wk]={gunler:g||otomatikHafta(wk),kaynak:g?`Hazır menü ${i+1}`:'Otomatik'};kaydet();
  }
  return S.menuler[wk];
}

/* Siparişler: kaydedilmemiş günler dükkanın "her gün" adedinden gelir. Kapalı günler (tatil) 0 sayılır. */
const aktif=()=>S.dukkanlar.slice().sort((a,b)=>(+a.sira||99)-(+b.sira||99));
const fiyN=d=>+d.ozelN>0?+d.ozelN:+S.ayar.fiyatN||0;
const fiyD=d=>+d.ozelD>0?+d.ozelD:+S.ayar.fiyatD||0;
const kapaliMi=(wk,gi)=>!!(S.kapali&&S.kapali[`${wk}|${gi}`]);
function sipHam(wk,d){
  if(d.baslangic&&wk<d.baslangic)return{g:[[0,0],[0,0],[0,0],[0,0],[0,0]],pN:0,pD:0,yok:true};
  const s=S.siparis[wk]&&S.siparis[wk][d.id];if(s)return s;
  return{g:GUN.map(()=>[+d.n||0,+d.d||0]),pN:fiyN(d),pD:fiyD(d)};
}
function sip(wk,d){
  const s=sipHam(wk,d);if(!GUN.some((_,i)=>kapaliMi(wk,i)))return s;
  const k=kopya(s);k.g=k.g.map((x,i)=>kapaliMi(wk,i)?[0,0]:x);return k;
}
function sipYaz(wk,d,gi,t,v){const s=kopya(sipHam(wk,d));delete s.yok;s.g[gi][t]=Math.max(0,Math.min(999,Math.round(+v||0)));(S.siparis[wk]||={})[d.id]=s;kaydet()}
/* Geçmiş haftaları dondur: varsayılan adet ya da fiyat değişince eski hesaplar bozulmasın */
function gecmisiDondur(){for(let w=S.ayar.baslangic;w<BU_HAFTA;w=gunEkle(w,7))for(const d of S.dukkanlar){if(d.baslangic&&w<d.baslangic)continue;if(!(S.siparis[w]&&S.siparis[w][d.id]))(S.siparis[w]||={})[d.id]=kopya(sipHam(w,d))}}
function haftaHesap(wk,d){const s=sip(wk,d);let n=0,dd=0;s.g.forEach(([a,b])=>{n+=a;dd+=b});return{n,d:dd,tutar:n*s.pN+dd*s.pD,pN:s.pN,pD:s.pD}}
const odenen=(wk,d)=>+(S.odeme[wk]&&S.odeme[wk][d.id]&&S.odeme[wk][d.id].tutar)||0;
function devreden(wk,d){let t=0;const bas=d.baslangic&&d.baslangic>S.ayar.baslangic?d.baslangic:S.ayar.baslangic;for(let w=bas;w<wk;w=gunEkle(w,7))t+=haftaHesap(w,d).tutar-odenen(w,d);return t}
function gunAdet(wk,gi){let n=0,d=0;for(const x of S.dukkanlar){const g=sip(wk,x).g[gi];n+=g[0];d+=g[1]}return{n,d}}
function haftaOzet(wk){
  let ciro=0,tahsil=0,devr=0,n=0,d=0;
  for(const x of S.dukkanlar){const h=haftaHesap(wk,x);ciro+=h.tutar;n+=h.n;d+=h.d;tahsil+=odenen(wk,x);devr+=devreden(wk,x)}
  const m=menuAl(wk);let mal=0,malzeme=0,artan=0,artanMal=0;
  for(let i=0;i<5;i++){const a=gunAdet(wk,i),oN=gunOzet(m.gunler[i],'normal'),oD=gunOzet(m.gunler[i],'diyet');
    mal+=a.n*oN.mal+a.d*oD.mal;malzeme+=a.n*oN.malzeme+a.d*oD.malzeme;
    const ar=+S.artan[`${wk}|${i}`]||0;if(ar&&a.n+a.d){artan+=ar;artanMal+=ar*(a.n*oN.mal+a.d*oD.mal)/(a.n+a.d)}}
  return{ciro,tahsil,devr,kalan:devr+ciro-tahsil,n,d,mal,malzeme,kar:ciro-mal,artan,artanMal};
}
function gunUretim(wk,gi){
  const m=menuAl(wk).gunler[gi];const{n:N,d:D}=gunAdet(wk,gi);const sat={};
  for(const[tip,adet]of[['normal',N],['diyet',D]]){if(!adet)continue;for(const k of gunKalemleri(m,tip)){const r=sat[k.id]||(sat[k.id]={id:k.id,tur:k.tur,n:0,d:0,es:0});if(tip==='normal')r.n+=adet;else r.d+=adet;r.es+=adet*k.k}}
  return{N,D,m,satir:Object.values(sat).sort((a,b)=>TUR_SIRA[a.tur]-TUR_SIRA[b.tur])};
}
function malzemeTopla(satirlar,hedef={}){for(const r of satirlar){const y=Y[r.id];if(!y)continue;for(const[ad,g]of Object.entries(y.malz||{}))hedef[ad]=(hedef[ad]||0)+g*r.es}return hedef}
function alisListesi(){const t={};if(KAPSAM==='gun')malzemeTopla(gunUretim(W,G).satir,t);else for(let i=0;i<5;i++)malzemeTopla(gunUretim(W,i).satir,t);return Object.entries(t).sort((a,b)=>a[0].localeCompare(b[0],'tr'))}
function miktar(g,birim){const s=birim==='L';if(g>=1000)return sayi(g/1000,1)+(s?' L':' kg');return sayi(Math.max(10,Math.round(g/10)*10))+(s?' ml':' g')}
function yemekAd(id){return Y[id]?Y[id].ad:(id?'(listede yok)':'—')}

/* ---------- Mesajlar (WhatsApp'a hazır metin) ve paylaşma ---------- */
function telNo(t){let d=String(t||'').replace(/\D/g,'');if(!d)return'';if(d.startsWith('0'))d='90'+d.slice(1);else if(d.length===10&&d[0]==='5')d='90'+d;return d}
function waLink(tel,metin){return`https://wa.me/${telNo(tel)}?text=${encodeURIComponent(metin)}`}
function menuSatir(gun,tip){const o=gun[tip]||{};const ek=(o.ekstra||[]).filter(x=>x&&x!=='ekmek');return[gun.corba,o.ana,o.yan].map(yemekAd).join(', ')+', '+(tip==='diyet'?'bol ':'')+kucuk(yemekAd(gun.salata))+(ek.length?', '+kucuk(ek.map(yemekAd).join(', ')):'')}
function mesajMenu(wk){
  const m=menuAl(wk);let t=`🍲 *${S.ayar.isletme}*\n${haftaEtiket(wk)} haftalık menü\n`;
  m.gunler.forEach((g,i)=>{if(kapaliMi(wk,i)){t+=`\n*${GUN[i]}* (${gunTarih(wk,i)}): kapalıyız\n`;return}t+=`\n*${GUN[i]}* (${gunTarih(wk,i)})\n• Normal: ${menuSatir(g,'normal')}\n• ${dAd()}: ${menuSatir(g,'diyet')}\n`});
  return t+`\nAdetlerinizi bir gün önceden saat ${S.ayar.adetSaati}'e kadar yazmanız yeterli. Afiyet olsun!`;
}
function mesajAdet(wk,gi){
  const g=menuAl(wk).gunler[gi];
  return`Merhaba 👋 ${GUN[gi]} (${gunTarih(wk,gi)}) menümüz:\n• Normal: ${menuSatir(g,'normal')}\n• ${dAd()}: ${menuSatir(g,'diyet')}\n\nKaç normal, kaç ${kucuk(dAd())} gönderelim? Bir önceki gün saat ${S.ayar.adetSaati}'e kadar yazarsanız sevinirim. ${S.ayar.isletme}`;
}
function mesajHesap(wk,d){
  const h=haftaHesap(wk,d),dv=devreden(wk,d),od=odenen(wk,d),kalan=dv+h.tutar-od;
  let t=`Merhaba ${d.yetkili||d.ad},\n${S.ayar.isletme} · ${haftaEtiket(wk)} hesabınız:\n`;
  if(h.n)t+=`• Normal menü: ${h.n} × ${tl(h.pN)} = ${tl(h.n*h.pN)}\n`;
  if(h.d)t+=`• ${dAd()}: ${h.d} × ${tl(h.pD)} = ${tl(h.d*h.pD)}\n`;
  if(dv>0)t+=`• Önceki haftalardan kalan: ${tl(dv)}\n`;
  if(dv<0)t+=`• Önceki fazla ödeme: −${tl(-dv)}\n`;
  if(od>0)t+=`• Bu hafta ödenen: −${tl(od)}\n`;
  t+=`*Toplam: ${tl(Math.max(0,kalan))}*\n`;
  if(S.ayar.iban)t+=`\nIBAN: ${S.ayar.iban}${S.ayar.ibanAd?' ('+S.ayar.ibanAd+')':''}\nAçıklamaya dükkan adını yazmanız yeterli.\n`;
  return t+`\nAfiyet olsun, teşekkür ederiz 🙏`;
}
async function panoya(metin,mesaj='Kopyalandı, WhatsApp\'a yapıştırabilirsin'){
  try{await navigator.clipboard.writeText(metin)}catch(e){const a=document.createElement('textarea');a.value=metin;document.body.appendChild(a);a.select();document.execCommand('copy');a.remove()}
  toast(mesaj);
}
/* Telefonda iPhone'un paylaş menüsü açılır (WhatsApp, Mesajlar…); bilgisayarda panoya kopyalar */
async function paylas(metin,mesaj){
  if(DOKUNMATIK&&navigator.share){try{await navigator.share({text:metin});return}catch(e){if(e&&e.name==='AbortError')return}}
  panoya(metin,mesaj);
}
let _tt;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('acik');clearTimeout(_tt);_tt=setTimeout(()=>t.classList.remove('acik'),2400)}

/* ---------- 5) Sevimli çizimler: yemeğin ve malzemenin yanında minik, sallanan sebze ve meyveler ---------- */
const yuz=(x,y,s=1)=>`<g class="goz"><circle cx="${x-3*s}" cy="${y}" r="${1.25*s}" fill="#3A2B22"/><circle cx="${x+3*s}" cy="${y}" r="${1.25*s}" fill="#3A2B22"/></g><path d="M${x-1.5*s} ${y+2.1*s}q${1.5*s} ${1.4*s} ${3*s} 0" stroke="#3A2B22" stroke-width="${1.1*s}" fill="none" stroke-linecap="round"/><ellipse cx="${x-5*s}" cy="${y+1.8*s}" rx="${1.5*s}" ry="${.9*s}" fill="#FF7F96" opacity=".5"/><ellipse cx="${x+5*s}" cy="${y+1.8*s}" rx="${1.5*s}" ry="${.9*s}" fill="#FF7F96" opacity=".5"/>`;
const SEB={
  domates:`<circle cx="16" cy="18.5" r="11" fill="#E8553E"/><ellipse cx="11.5" cy="13.5" rx="3" ry="1.6" fill="#fff" opacity=".35" transform="rotate(-30 11.5 13.5)"/><path d="M16 8.5c-2.5-1.6-5-1-6.5.4 2 .1 3.3.7 4.2 1.4-1.2.9-1.7 2-1.7 3.2 1.3-1 2.6-1.6 4-1.6s2.7.6 4 1.6c0-1.2-.5-2.3-1.7-3.2.9-.7 2.2-1.3 4.2-1.4-1.5-1.4-4-2-6.5-.4z" fill="#4E9F3D"/><path d="M16 9V5.5" stroke="#3E7F2F" stroke-width="1.6" stroke-linecap="round"/>${yuz(16,19.5)}`,
  patlican:`<path d="M21.5 10.5c4.5 3 4.5 10 1 14.5s-11 5.5-14 1.5-.5-9.5 3.5-12c3.5-2.2 6-5.6 9.5-4z" fill="#7B4BA6"/><path d="M17.5 10c1-2.5 4-3.5 6.5-2.5-1 .5-1.5 1.3-1.6 2.2 1 .2 1.8.8 2.3 1.8-2 .3-3.8-.2-5-1-1 .8-2 1.1-3 1 .4-.6.6-1 .8-1.5z" fill="#5BAA4A"/><path d="M22 8l1.5-3.5" stroke="#3E7F2F" stroke-width="1.6" stroke-linecap="round"/><ellipse cx="11.5" cy="20" rx="1.4" ry="3" fill="#fff" opacity=".22" transform="rotate(30 11.5 20)"/>${yuz(15.5,19.5,.9)}`,
  havuc:`<path d="M9.5 10.5c3.5-1.8 9.5-1.8 13 0L17.2 28c-.5 1.6-1.9 1.6-2.4 0z" fill="#F28C28"/><path d="M12.5 19h2M17.5 22h1.6M14 25h1.6" stroke="#D96F12" stroke-width="1.2" stroke-linecap="round"/><path d="M13 9.5c-1.5-2.5-1-5 1-6.5.4 2 1.2 3.3 2 5 .6-2.2 2-4 4.2-4.5-.6 2-.8 4-2 6z" fill="#5BAA4A"/>${yuz(16,14.5,.75)}`,
  biber:`<path d="M9.5 12.5c2.5-2.5 10.5-2.5 13 0 2.2 4.4 1.2 11.6-3 15.4-2.1 1.9-4.9 1.9-7 0-4.2-3.8-5.2-11-3-15.4z" fill="#4CAF50"/><path d="M16 11c0-3 1-5 3.5-6" stroke="#3E7F2F" stroke-width="1.8" fill="none" stroke-linecap="round"/><ellipse cx="12" cy="17" rx="1.2" ry="3" fill="#fff" opacity=".3"/>${yuz(16,18.5)}`,
  sogan:`<path d="M16 5.5c-.8 3.2-8.5 6-8.5 13.3 0 5 3.8 8.2 8.5 8.2s8.5-3.2 8.5-8.2C24.5 11.5 16.8 8.7 16 5.5z" fill="#E8C48A"/><path d="M16 7c-2 4-4.5 8-4.5 12.5M16 7c2 4 4.5 8 4.5 12.5" stroke="#CFA463" stroke-width="1" fill="none"/><path d="M14 27.5l-1 2M16 28v2M18 27.5l1 2" stroke="#B98F55" stroke-width="1" stroke-linecap="round"/>${yuz(16,19.5)}`,
  patates:`<path d="M6.5 17c0-6.2 5-9.5 10-9.5s9.5 3.8 9.5 9.2-4.3 10-10 10S6.5 22.5 6.5 17z" fill="#D9A95F"/><circle cx="10.5" cy="13" r=".9" fill="#B5823C"/><circle cx="22" cy="22" r=".9" fill="#B5823C"/><circle cx="21" cy="12" r=".7" fill="#B5823C"/>${yuz(16,17.5)}`,
  fasulye:`<path d="M10 9c5.5-3.5 13.5.5 13.5 7.5 0 4-3 3.3-5 5.3s-1.2 6.7-6.5 6.7S5 22 5.8 16.6C6.3 12.8 7.5 10.6 10 9z" fill="#C8875A"/><ellipse cx="11" cy="12.5" rx="2.2" ry="1.2" fill="#fff" opacity=".3" transform="rotate(-30 11 12.5)"/>${yuz(13.5,16.5,.85)}`,
  pirinc:`<path d="M7 14.5c0-5 4-7.5 9-7.5s9 2.5 9 7.5z" fill="#FFFDF7" stroke="#E6D7BD" stroke-width=".8"/><path d="M10 11.5l1 .5M14 9.5l1 .4M18 10.5l1-.4M21 12.5l1 .2M12.5 13l.9.3M17 13l1-.2" stroke="#E0CFAF" stroke-width="1" stroke-linecap="round"/><path d="M4.5 14.5h23a11.5 11 0 0 1-23 0z" fill="#E9875F"/><path d="M6 17h20" stroke="#fff" stroke-width="1" opacity=".45"/>${yuz(16,20.5)}`,
  tavuk:`<path d="M19.5 5.5c5 0 8.2 4.3 7 9.2-1 4.5-6 6.6-10 5.8l-4.3 4.4c.6 1.8-1.4 3.2-2.7 1.9-1.6.4-2.8-1.4-1.6-2.6l-.2-.2c-1.2-1.2.2-3 1.9-2.3l4.3-4.3c-.9-4.3 1.8-11.9 5.6-11.9z" fill="#E0954A"/><circle cx="8" cy="26.5" r="1.8" fill="#FFF4E0"/><circle cx="6" cy="24.5" r="1.8" fill="#FFF4E0"/>${yuz(19.5,12.5,.85)}`,
  et:`<path d="M7.5 12.5c2-5.5 10.5-7.5 15.5-4.5s4.5 11.5-.8 14.5-11.5 4.2-14.6-.8c-1.6-2.6-1.4-6-.1-9.2z" fill="#C9574B"/><path d="M9 20c3 2.5 9 2.8 13 .2" stroke="#F4D7C8" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="23" cy="13" r="1.8" fill="#F4D7C8"/>${yuz(15,14.5,.9)}`,
  limon:`<path d="M4.5 17c1-6 6.5-8.5 11.5-8.5s10.5 2.5 11.5 8.5c-1 6-6.5 8.5-11.5 8.5S5.5 23 4.5 17z" fill="#F7D23E"/><path d="M4.5 17l-1.5.3M27.5 17l1.5-.3" stroke="#E2B71E" stroke-width="2" stroke-linecap="round"/><ellipse cx="11" cy="13" rx="2.5" ry="1.1" fill="#fff" opacity=".4" transform="rotate(-15 11 13)"/>${yuz(16,17)}`,
  muz:`<path d="M5 8.5c1 9.5 8.5 17 21 14.5 1.4-.3 1.3-2.4-.1-2.4C17.5 20 12 14 10.3 7.2 9.7 5 5 5.5 5 8.5z" fill="#F6D04D"/><path d="M5 8.5c.2-1.8 1.2-3.3 3-4" stroke="#7A5A1E" stroke-width="1.6" stroke-linecap="round"/><path d="M9 12.5c2 4.5 5.5 7.5 11 8.5" stroke="#E2B71E" stroke-width="1" fill="none"/>${yuz(11.5,14.5,.7)}`,
  elma:`<path d="M16 10.5c-3-2.3-10.5-2-10.5 6.2S11 29.5 16 27.4c5 2.1 10.5-2.5 10.5-10.7S19 8.2 16 10.5z" fill="#E0463A"/><path d="M16 10.5c0-2.5.5-4.2 2-5.5" stroke="#6B4423" stroke-width="1.6" fill="none" stroke-linecap="round"/><path d="M17.5 7c1.5-2 4-2.5 6-1.5-1.5 2-4 2.5-6 1.5z" fill="#5BAA4A"/><ellipse cx="10.5" cy="14.5" rx="1.5" ry="2.6" fill="#fff" opacity=".3" transform="rotate(25 10.5 14.5)"/>${yuz(16,18.5)}`,
  salatalik:`<g transform="rotate(-25 16 16)"><rect x="3.5" y="10.5" width="25" height="11" rx="5.5" fill="#4FA35A"/><path d="M7.5 13.5h.01M11 18.8h.01M21.5 13.2h.01M24.5 18h.01" stroke="#BFE3B0" stroke-width="1.6" stroke-linecap="round"/></g>${yuz(16,16.5,.8)}`,
  yaprak:`<path d="M5.5 26.5C5.5 14 13.5 6 27 5c0 13.5-8 21.5-21.5 21.5z" fill="#6BBF59"/><path d="M7 25C12 19 17 14 24 8" stroke="#4E9F3D" stroke-width="1.3" fill="none" stroke-linecap="round"/>${yuz(16.5,16,.8)}`,
  sut:`<path d="M8 11h16l-1.8 15.5c-.1 1-.9 1.5-1.8 1.5h-8.8c-.9 0-1.7-.5-1.8-1.5z" fill="#FFFFFF" stroke="#DCCDB5" stroke-width=".8"/><path d="M7 8.5h18v3H7z" fill="#7FB2E5"/><path d="M9.3 15h13.4" stroke="#7FB2E5" stroke-width="1.6"/>${yuz(16,20)}`,
  ekmek:`<path d="M5 14c0-5 5-7.5 11-7.5S27 9 27 14c0 2-1.8 2-1.8 3.5V26c0 .8-.6 1.4-1.4 1.4H8.2c-.8 0-1.4-.6-1.4-1.4v-8.5C6.8 16 5 16 5 14z" fill="#E3A857"/><path d="M8 13.5c0-3 3.5-4.5 8-4.5s8 1.5 8 4.5" stroke="#F3CF91" stroke-width="1.4" fill="none" stroke-linecap="round"/>${yuz(16,19.5)}`,
  yumurta:`<path d="M16 4.5c-5 0-9 8-9 13.5 0 5.5 4 9.5 9 9.5s9-4 9-9.5c0-5.5-4-13.5-9-13.5z" fill="#FFF6E6" stroke="#E6D3B3" stroke-width=".9"/>${yuz(16,18.5)}`,
  zeytin:`<ellipse cx="15" cy="18.5" rx="8" ry="9.5" fill="#6E7F2E" transform="rotate(-15 15 18.5)"/><path d="M19 9c2-3 6-4 8.5-3-1.5 2.5-5 4-8.5 3z" fill="#8DBF4A"/><path d="M18 10l1.5-3" stroke="#5C6B26" stroke-width="1.4" stroke-linecap="round"/>${yuz(14.5,18.5,.85).replace(/#3A2B22/g,'#FFF6E6')}`,
  karnabahar:`<path d="M6 17c-2-1-2-5 1-6 0-4 4-6 7-4 2-3 7-2 8 1 3-1 6 2 5 5 2 1 2 4 0 5z" fill="#FBF3DF" stroke="#E2D3B5" stroke-width=".8"/><path d="M6 17c1 6 5 10 10 10s9-4 10-10c-2 1-4 2-5 1-1 2-3 3-5 3s-4-1-5-3c-1 1-3 0-5-1z" fill="#6BBF59"/>${yuz(16,13.5,.85)}`,
  mantar:`<path d="M4.5 16c0-6 5-10 11.5-10s11.5 4 11.5 10c0 1-.8 1.5-1.8 1.5H6.3c-1 0-1.8-.5-1.8-1.5z" fill="#C9734A"/><circle cx="11" cy="11" r="1.6" fill="#F6E3CF"/><circle cx="20" cy="10" r="1.3" fill="#F6E3CF"/><path d="M11.5 17.5h9l.8 8c.1 1-.7 1.7-1.6 1.7h-7.4c-.9 0-1.7-.7-1.6-1.7z" fill="#F6E3CF"/>${yuz(16,21.5,.8)}`,
  tencere:`<path d="M11 9c-1-1 1-2 0-3.5M16 8.5c-1-1 1-2 0-3.5M21 9c-1-1 1-2 0-3.5" stroke="#C9B8A3" stroke-width="1.4" fill="none" stroke-linecap="round"/><path d="M5 13.5h22" stroke="#B5452A" stroke-width="2.4" stroke-linecap="round"/><path d="M7 13.5v8a5.5 5.5 0 0 0 5.5 5.5h7a5.5 5.5 0 0 0 5.5-5.5v-8z" fill="#E07A57"/><path d="M3.5 16h3.5M25 16h3.5" stroke="#B5452A" stroke-width="2.2" stroke-linecap="round"/>${yuz(16,19.5)}`,
  kutu:`<path d="M6 11l10-5 10 5v11l-10 5-10-5z" fill="#E3B47A"/><path d="M6 11l10 5 10-5M16 16v11" stroke="#C9965A" stroke-width="1" fill="none"/>${yuz(11,19,.7)}`
};
/* Ada göre hangi karakter: önce özel olan (pilav, fasulye), sonra genel olan (et, yağ) */
const SEB_KURAL=[[/pilav|makarna|şehriye|erişte|bulgur|pirinç|arpa|siyez|firik|irmik|kinoa|karabuğday|mantı/i,'pirinc'],[/patlıcan/i,'patlican'],[/domates|salça/i,'domates'],[/havuç/i,'havuc'],[/biber|isot/i,'biber'],[/patates/i,'patates'],[/mercimek|nohut|fasulye|barbunya|bezelye|börülce|bakla/i,'fasulye'],[/soğan|pırasa|sarımsak/i,'sogan'],[/tavuk|hindi/i,'tavuk'],[/kıyma|kuşbaşı|dana|kuzu|\bet\b|köfte|kebab|kavurma|sucuk/i,'et'],[/limon/i,'limon'],[/muz/i,'muz'],[/elma|ayva|armut/i,'elma'],[/salatalık|kabak|bamya|turşu/i,'salatalik'],[/karnabahar|brokoli/i,'karnabahar'],[/mantar/i,'mantar'],[/[ıi]spanak|marul|roka|maydanoz|dereotu|nane|lahana|semizotu|pazı|kıvırcık|yeşillik|salata/i,'yaprak'],[/süt|yoğurt|peynir|ayran|tereyağ|kaymak|krema|labne|cacık|sütlaç|muhallebi|puding/i,'sut'],[/ekmek|\bun\b|yufka|lavaş|galeta|simit|börek/i,'ekmek'],[/yumurta/i,'yumurta'],[/zeytin|yağ/i,'zeytin'],[/kap\b|poşet|kaşık|peçete|folyo|streç|ambalaj|kutu/i,'kutu']];
function sebzeAnahtar(ad){for(const[r,k]of SEB_KURAL)if(r.test(ad||''))return k;return'tencere'}
const seb=(ad,cls='',i=0)=>`<span class="seb ${cls}" style="--g:${i%7}" aria-hidden="true"><svg viewBox="0 0 32 32">${SEB[sebzeAnahtar(ad)]}</svg></span>`;
const sebAnahtar=(k,cls='',i=0)=>`<span class="seb ${cls}" style="--g:${i%7}" aria-hidden="true"><svg viewBox="0 0 32 32">${SEB[k]}</svg></span>`;
const SEB_SIRA=['domates','havuc','patlican','limon','biber','muz','sogan'];
const sebSira=(n=5,cls='')=>`<div class="seb-sira">${SEB_SIRA.slice(0,n).map((k,i)=>sebAnahtar(k,cls,i)).join('')}</div>`;

/* ---------- 6) Ekranlar: her biri HTML metni üretir, render() sayfaya basar ---------- */
const LOGO='<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="23" fill="#B5452A"/><path d="M17 12.5c-1.5 2 1.5 3 0 5M24 10.5c-1.5 2 1.5 3 0 5M31 12.5c-1.5 2 1.5 3 0 5" stroke="#FFFDF8" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M10 22.5h28" stroke="#FFFDF8" stroke-width="2.4" stroke-linecap="round"/><path d="M13 22.5v8a6 6 0 0 0 6 6h10a6 6 0 0 0 6-6v-8" fill="#FFFDF8"/><circle cx="20" cy="28.5" r="1.4" fill="#3A2B22"/><circle cx="28" cy="28.5" r="1.4" fill="#3A2B22"/><path d="M22 31.5q2 1.7 4 0" stroke="#3A2B22" stroke-width="1.4" fill="none" stroke-linecap="round"/><ellipse cx="17.5" cy="31" rx="1.6" ry="1" fill="#FF7F96" opacity=".55"/><ellipse cx="30.5" cy="31" rx="1.6" ry="1" fill="#FF7F96" opacity=".55"/><path d="M9 25.5h4M35 25.5h4" stroke="#FFFDF8" stroke-width="2.4" stroke-linecap="round"/></svg>';
const SEKME_IK={
  menu:'<path d="M3.5 11.5h17a8.5 8.5 0 0 1-17 0z"/><path d="M9 8c-1-1 1-2 0-3.5M12.5 8c-1-1 1-2 0-3.5M16 8c-1-1 1-2 0-3.5"/>',
  siparis:'<rect x="5" y="4.5" width="14" height="16.5" rx="3"/><path d="M9 4.5V3h6v1.5M9 10h6M9 13.5h6M9 17h3.5"/>',
  mutfak:'<path d="M7 15a4 4 0 0 1-.6-7.9 5.6 5.6 0 0 1 11.2 0A4 4 0 0 1 17 15v4.5H7z"/><path d="M7 17h10"/>',
  stok:'<path d="M4 8.5 12 4l8 4.5v8L12 21l-8-4.5z"/><path d="M4 8.5 12 13l8-4.5M12 13v8"/>',
  para:'<rect x="3" y="6.5" width="18" height="13" rx="3"/><path d="M3 10.5h18M15.5 15h2.5"/>',
  ekip:'<path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H11l-4.5 4v-4A2.5 2.5 0 0 1 4 13.5z"/><path d="M8.5 10h.01M12 10h.01M15.5 10h.01"/>'
};
const SEKME_AD={menu:'Menü',siparis:'Sipariş',mutfak:'Mutfak',stok:'Stok',para:'Para',ekip:'Sohbet'};
const IK={
  wa:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2l-.4-.3Z"/></svg>',
  paylas:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M7.5 7.5 12 3l4.5 4.5"/><path d="M8 11H6.5A2.5 2.5 0 0 0 4 13.5v5A2.5 2.5 0 0 0 6.5 21h11a2.5 2.5 0 0 0 2.5-2.5v-5a2.5 2.5 0 0 0-2.5-2.5H16"/></svg>',
  yazici:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M7 9V3h10v6M7 17H5a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2"/><rect x="7" y="14" width="10" height="7" rx="1"/></svg>',
  karistir:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/></svg>',
  arti:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  tik:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5L20 7"/></svg>',
  ay:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>',
  gunes:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6 6 6M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4"/></svg>',
  hamburger:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M5 7h14M5 12h14M5 17h14"/></svg>'
};
const harf=t=>`<span class="harf ${t==='normal'?'n':'d'}" aria-hidden="true">${t==='normal'?'N':'D'}</span>`;
/* Her ana sayfanın "?" düğmesi: bu sayfada ne yaparım, 3 adımda */
const YARDIM={
  menu:['Üstten günü seç, o günün yemeklerini gör.','Değiştirmek için <b>Düzenle</b>\'ye dokun, yemeği listeden seç. Kalori kendiliğinden hesaplanır.','<b>Paylaş</b> bütün haftanın menüsünü WhatsApp\'a hazır yazı yapar. <b>Yazdır</b> A4 menü çıkarır.'],
  siparis:['Üstten günü seç.','Her dükkanın normal ve diyet adedini <b>+ / −</b> ile ayarla. Her gün aynı adet geliyorsa dokunmana gerek yok.','Yemeği bırakınca <b>Teslim et</b>\'e dokun. Dükkanın adına dokunursan telefonu, adresi ve özel isteği açılır.'],
  mutfak:['Üstten günü seç.','<b>Pişecek</b>: hangi yemekten kaç porsiyon, ne kadar malzeme. <b>Alışveriş</b>: alınacaklar listesi.','<b>Kontrol</b>: numuneyi ayırınca düğmeyi aç, çıkış sıcaklığını ve akşam artanı yaz.'],
  para:['Her dükkanın ne kadar borcu olduğu yazar.','Parayı alınca <b>Ödedi</b>\'ye dokun. Bir kısmını verdiyse dükkanın adına dokun, tutarı yaz.','<b>Hesabı gönder</b> dükkana hazır hesap mesajı açar.'],
  stok:['<b>Elimizde</b>: bir şey azalınca <b>Azaldı</b>, bitince <b>Bitti</b>\'ye dokun.','O malzeme kendiliğinden <b>Alınacaklar</b>\'a düşer. Kimin alacağını seçebilirsin.','Alınca yanındaki yuvarlağa dokun: stokta yeniden <b>Var</b> olur.'],
  ekip:['<b>Sohbet</b>: aileyle anlık yazışın. Bir telefonda ilk açılışta aile şifresi bir kez sorulur.','Mesajı yaz, ➤ ile gönder.','<b>Defter</b>: ödeme, teslim gibi işler buraya kendiliğinden düşer.']
};
function bas(emo,baslik,alt,araclar=''){return`<div class="bas"><div><h1><span class="emo" aria-hidden="true">${emo}</span>${baslik}${YARDIM[T]?`<button class="yardim" data-act="perde" data-v="yardim" aria-label="Bu sayfa nasıl kullanılır">?</button>`:''}</h1>${alt?`<p>${alt}</p>`:''}</div>${araclar?`<div class="araclar">${araclar}</div>`:''}</div>`}
const geriBtn=()=>`<button class="geri" data-act="geri"><b>‹</b> Geri</button>`;
function gunSecici(sinif='',ek=null){
  return`<div class="gunler ${sinif}" role="group" aria-label="Gün seç">${GUN.map((g,i)=>{const a=gunAdet(W,i);return`<button data-act="gun" data-g="${i}" aria-pressed="${i===G}" class="${W===BU_HAFTA&&i===BUGUN_I?'bugun':''}" aria-label="${g} ${gunTarih(W,i)}"><b>${GUNK[i]}</b><span>${gunTarih(W,i)}</span><i>${ek?ek(i):kapaliMi(W,i)?'kapalı':a.n+a.d+' kap'}</i></button>`}).join('')}</div>`;
}
/* --- AİLE SOHBETİ (Supabase) ---
   Sunucu bilgisi veri/sohbet-ayar.js'te. Boşsa sohbet "kurulmadı" der, program yine çalışır.
   Akış: telefon isimsiz oturum açar → aile şifresini bir kez girer → mesajları okur/yazar, yenileri anında düşer. */
const SOHBET_KUR=!!(window.NUR_SOHBET&&NUR_SOHBET.url&&NUR_SOHBET.anahtar);
const SH={durum:SOHBET_KUR?'baglaniyor':'kurulmadi',mesajlar:[],hata:'',ben:null,gonderiyor:false};
const SOHBET_GORDU='nurAnne.sohbetGordu';
let SB=null;
const msjT=m=>Date.parse(m.t)||0;
function sohbetOkunmamis(){if(SH.durum!=='hazir')return 0;const g=+localStorage.getItem(SOHBET_GORDU)||0;return SH.mesajlar.filter(m=>msjT(m)>g&&m.uid!==SH.ben).length}
function kutuphaneYukle(){return window.supabase?Promise.resolve():new Promise((ok,red)=>{const s=document.createElement('script');s.src='kutuphane/supabase.js';s.onload=ok;s.onerror=()=>red(new Error('kütüphane yüklenemedi'));document.head.appendChild(s)})}
async function sohbetBaslat(){
  if(!SOHBET_KUR||SB)return;
  SH.durum='baglaniyor';SH.hata='';sohbetCiz();
  try{
    await kutuphaneYukle();
    SB=window.supabase.createClient(NUR_SOHBET.url,NUR_SOHBET.anahtar,{auth:{persistSession:true,autoRefreshToken:true,storageKey:'nurAnne.sohbetOturum'}});
    let ses=(await SB.auth.getSession()).data.session;
    if(!ses){const g=await SB.auth.signInAnonymously();if(g.error)throw g.error;ses=g.data.session}
    SH.ben=ses&&ses.user&&ses.user.id;
    const u=await SB.rpc('uye_mi');if(u.error)throw u.error;
    if(u.data)await sohbetHazir();else{SH.durum='sifre';sohbetCiz()}
  }catch(e){SB=null;SH.durum='hata';SH.hata=String(e&&e.message||e);sohbetCiz()}
}
async function sohbetHazir(){
  const r=await SB.from('mesajlar').select('id,uid,kim,metin,t').order('t',{ascending:false}).limit(200);
  if(r.error)throw r.error;
  SH.mesajlar=r.data.slice().reverse();SH.durum='hazir';
  SB.channel('aile-sohbet').on('postgres_changes',{event:'INSERT',schema:'public',table:'mesajlar'},p=>{const m=p.new;if(m&&!SH.mesajlar.some(x=>x.id===m.id)){SH.mesajlar.push(m);sohbetCiz(true)}}).subscribe();
  sohbetCiz(true);
}
async function sohbetKatil(){
  const el=$('#sohbetSifre'),kod=el?el.value.trim():'';if(!kod){toast('Aile şifresini yaz');el&&el.focus();return}
  SH.hata='';const r=await SB.rpc('aileye_katil',{kod,ad:kisi(BEN).ad||''});
  if(r.error){SH.hata='Bağlanamadı. İnternet var mı?';sohbetCiz();return}
  if(r.data==='tamam'){toast('Aile sohbetine katıldın 💬');try{await sohbetHazir()}catch(e){SH.durum='hata';SH.hata=String(e.message||e);sohbetCiz()}}
  else{SH.hata=r.data==='kilitli'?'Çok fazla yanlış deneme, bu telefon kilitlendi. Batuhan\'a haber ver.':'Şifre yanlış, tekrar dene.';sohbetCiz()}
}
async function sohbetGonder(){
  const el=$('#sohbetMetin'),m=el?el.value.trim():'';if(!m||SH.gonderiyor||!SB)return;
  SH.gonderiyor=true;
  const r=await SB.from('mesajlar').insert({kim:kisi(BEN).ad||'?',metin:m.slice(0,2000)}).select('id,uid,kim,metin,t').single();
  SH.gonderiyor=false;
  if(r.error){toast('Gönderilemedi: internet yok olabilir');return}
  el.value='';el.style.height='';if(!SH.mesajlar.some(x=>x.id===r.data.id))SH.mesajlar.push(r.data);sohbetCiz(true);el.focus();
}
function sohbetListe(){
  if(!SH.mesajlar.length)return`<div class="bos-durum">${sebAnahtar('tencere','buyuk')}<p>Henüz mesaj yok. İlk merhabayı sen yaz!</p></div>`;
  let gun='',h='';const bug=new Date().toDateString(),dun=new Date(Date.now()-864e5).toDateString();
  for(const m of SH.mesajlar){const t=msjT(m),d=new Date(t),ds=d.toDateString();
    if(ds!==gun){gun=ds;h+=`<div class="msj-gun"><span>${ds===bug?'Bugün':ds===dun?'Dün':d.getDate()+' '+AY[d.getMonth()]}</span></div>`}
    const benim=m.uid===SH.ben,k=S.ekip.find(x=>x.ad===m.kim);
    h+=`<div class="msj ${benim?'benim':''}">${benim?'':`<span class="avatar" style="background:${esc(k&&k.renk||'#7E6B5B')}" aria-hidden="true">${esc((m.kim||'?').slice(0,1).toLocaleUpperCase('tr-TR'))}</span>`}<div class="balon">${benim?'':`<b>${esc(m.kim)}</b>`}<span class="msj-metin">${esc(m.metin)}</span><time>${saatYaz(t)}</time></div></div>`}
  return h;
}
function sohbetIc(){
  const bas=`<h2>💬 Aile sohbeti ${SH.durum==='hazir'?'<span class="cip iyi">● bağlı</span>':''}</h2>`;
  if(SH.durum==='kurulmadi')return bas+`<div class="bos-durum">${sebSira(3)}<p><b>Sohbet henüz kurulmadı.</b><br>Batuhan kurulumu yapınca aile burada anlık yazışır. (Kurulum notu: sohbet/KURULUM.md)</p></div>`;
  if(SH.durum==='baglaniyor')return bas+`<p class="not">Bağlanıyor…</p>`;
  if(SH.durum==='hata')return bas+`<div class="bos-durum">${sebAnahtar('limon','buyuk')}<p>Sohbete bağlanılamadı. İnternet var mı?</p><button class="btn ana" data-act="sohbetTekrar">Tekrar dene</button><p class="not">${esc(SH.hata)}</p></div>`;
  if(SH.durum==='sifre')return bas+`<p class="not" style="margin-top:0">Bu telefonda ilk kez açıyorsun. Aile şifresini bir kez yaz, bir daha sormaz.</p><div class="satir-form"><input type="password" id="sohbetSifre" placeholder="Aile şifresi" autocomplete="off" enterkeyhint="go" aria-label="Aile şifresi"><button class="btn ana" data-act="sohbetKatil">Katıl</button></div>${SH.hata?`<p class="not hata-yazi">${esc(SH.hata)}</p>`:''}`;
  return bas+`<div class="sohbet-liste" id="sohbetListe" aria-live="polite">${sohbetListe()}</div>
    <div class="sohbet-yaz"><textarea id="sohbetMetin" rows="1" placeholder="Mesaj yaz…" enterkeyhint="send" aria-label="Mesaj"></textarea><button class="btn ana gonder" data-act="sohbetGonder" aria-label="Gönder">➤</button></div>`;
}
/* Sadece sohbet kartını yeniler: yazı alanı ve klavye yerinde kalır */
function sohbetCiz(asagi){
  if(T==='ekip'&&BEN){
    const kart=$('#sohbetKart');
    if(kart){const liste=$('#sohbetListe');
      if(SH.durum==='hazir'&&liste&&$('#sohbetMetin'))liste.innerHTML=sohbetListe();else kart.innerHTML=sohbetIc();
      const l=$('#sohbetListe');if(l&&(asagi||true))l.scrollTop=l.scrollHeight;
      if(document.visibilityState!=='hidden')localStorage.setItem(SOHBET_GORDU,Date.now())}
  }
  rozetYaz();
}
function rozetYaz(){const n=okunmamis();document.querySelectorAll('#sekmeler [data-tab=ekip],#altNav [data-tab=ekip]').forEach(b=>{const r=b.querySelector('.rozet');if(r)r.remove();if(n)b.insertAdjacentHTML('beforeend',`<span class="rozet">${n}</span>`)})}
const EKRAN={};

/* --- MENÜ: bu hafta ne pişecek --- */
EKRAN.menu=function(){
  const m=menuAl(W);
  return bas('🍲','Haftanın menüsü','Bu hafta ne pişecek.',
    `<button class="btn" data-act="mesajMenu">${IK.paylas}Paylaş</button><button class="btn" data-act="yazdirMenu">${IK.yazici}Yazdır</button><button class="btn" data-act="perde" data-v="menuAyar">${IK.karistir}Hazır / karıştır</button>`)
  +gunSecici('sadece-tel',i=>kapaliMi(W,i)?'kapalı':W===BU_HAFTA&&i===BUGUN_I?'bugün':'')
  +`<div class="menu-gunler">${m.gunler.map((g,i)=>menuKart(g,i)).join('')}</div>
  <p class="not orta">Çorba ve salata iki menüde ortak. Kaloriler yaklaşıktır.</p>`;
};
function menuKart(g,i){
  const bugun=W===BU_HAFTA&&i===BUGUN_I,kap=kapaliMi(W,i);
  const mk=tip=>{const o=g[tip]||{},oz=gunOzet(g,tip),h=tip==='normal'?+S.ayar.hedefN:+S.ayar.hedefD;
    const ek=(o.ekstra||[]).filter(Boolean).map(yemekAd).join(', ');
    return`<div class="mk ${tip==='normal'?'n':'d'}"><h4>${harf(tip)}${tip==='normal'?'Normal':'Diyet'}</h4>
      <div class="ana-y sat">${seb(yemekAd(o.ana),'kucuk',i+(tip==='diyet'?3:0))}<span>${esc(yemekAd(o.ana))}</span></div>
      <div class="yan-y">${esc(yemekAd(o.yan))}${ek?` · ${esc(ek)}`:''}</div>
      ${oz.al.length?`<div class="al">İçerir: ${esc(oz.al.join(', '))}</div>`:''}
      <details class="mini"><summary>Besin bilgisi</summary>≈ ${sayi(oz.kcal)} kcal · ${sayi(oz.pro)} g protein</details></div>`};
  return`<article class="kart mg ${bugun?'bugun':''} ${i===G?'':'gizle-tel'}">
    <div class="mg-bas"><div><b>${GUN[i]}</b><span class="tarih">${gunTarih(W,i)}</span>${bugun?' <span class="cip bal">bugün</span>':''}${kap?' <span class="cip">kapalı</span>':''}</div><button class="btn kucuk" data-act="perde" data-v="menuGun" data-g="${i}">Düzenle</button></div>
    <div class="mg-ortak">${seb(yemekAd(g.corba),'kucuk',i)}<span>${esc(yemekAd(g.corba))}</span><span class="not">ortak</span></div>
    <div class="mg-iki">${mk('normal')}${mk('diyet')}</div>
    <div class="mg-ortak">${seb(yemekAd(g.salata),'kucuk',i+2)}<span>${esc(yemekAd(g.salata))}</span><span class="not">diyette bol</span></div>
  </article>`;
}

/* --- SİPARİŞ: seçilen gün hangi dükkan kaç kap, teslim edildi mi --- */
function sayac(d,t,v){
  const ad=t?'diyet':'normal';
  return`<div class="sayac-et"><span class="et">${harf(ad)}${t?'Diyet':'Normal'}</span><div class="sayac"><button data-act="adetArti" data-id="${d.id}" data-t="${t}" data-n="-1" aria-label="${esc(d.ad)} ${ad} bir azalt">−</button><input type="number" min="0" inputmode="numeric" pattern="[0-9]*" value="${v}" class="${v?'':'sifir'}" data-act="adet" data-id="${d.id}" data-g="${G}" data-t="${t}" data-k="a-${d.id}-${G}-${t}" aria-label="${esc(d.ad)} ${GUN[G]} ${ad} adedi"><button data-act="adetArti" data-id="${d.id}" data-t="${t}" data-n="1" aria-label="${esc(d.ad)} ${ad} bir artır">+</button></div></div>`;
}
EKRAN.siparis=function(){
  const dk=aktif(),a=gunAdet(W,G),kap=kapaliMi(W,G);
  const gidecek=dk.filter(d=>{const x=sip(W,d).g[G];return x[0]+x[1]>0});
  const teslimOk=gidecek.filter(d=>S.teslim[`${W}|${G}|${d.id}`]).length;
  const kart=(d,i)=>{const s=sip(W,d),x=s.g[G],tk=`${W}|${G}|${d.id}`,ts=S.teslim[tk],bos=!x[0]&&!x[1];
    return`<article class="kart dk ${ts?'teslim':''} ${bos?'bos':''}">
      <div class="dk-bas"><span class="dk-sira">${+d.sira||'–'}</span>
        <button class="dk-ad" data-act="perde" data-v="dukkan" data-id="${d.id}"><b>${esc(d.ad)}</b><small>${esc([d.yetkili,d.adres].filter(Boolean).join(' · ')||'Bilgileri ekle ›')}</small></button>
        ${ts?'<span class="cip iyi">✓ teslim</span>':''}
      </div>
      ${d.not?`<div class="dk-not">${seb(d.not,'kucuk',i)}<span>${esc(d.not)}</span></div>`:''}
      ${s.yok?'<p class="not">Bu dükkan sonraki haftadan başlıyor.</p>':`<div class="dk-sayac">${sayac(d,0,x[0])}${sayac(d,1,x[1])}</div>${bos?'':`<button class="teslim-btn ${ts?'tamam':''}" data-act="teslimEt" data-tk="${tk}" aria-pressed="${!!ts}">${ts?'✓ Teslim edildi'+(typeof ts==='number'?' · '+saatYaz(ts):''):'🚚 Teslim et'}</button>`}`}
    </article>`};
  const ornek=S.ornek?`<div class="serit">${sebAnahtar('havuc','',1)}<span><b>Bunlar örnek dükkanlar.</b> Kendi dükkanlarını girince silebilirsin.</span><span class="araclar"><button class="btn kucuk" data-act="ornekSil">Örnekleri sil</button><button class="btn kucuk duz" data-act="ornekKapat">Kalsın</button></span></div>`:'';
  return ornek+bas('📋','Siparişler','Kim kaç kap istedi, teslim edildi mi.',
    `<button class="btn" data-act="mesajAdet">${IK.paylas}${GUN[G]} için adet sor</button>`)
  +gunSecici()
  +(kap?`<div class="kart bos-durum">${sebAnahtar('limon','buyuk')}<p><b>${GUN[G]} kapalıyız.</b><br>Bu gün sipariş ve hesap 0 sayılır.</p><button class="btn ana" data-act="kapali">Bu günü aç</button></div>`
  :`<div class="serit-ozet"><b>${a.n+a.d} kap</b><span class="cip n">${harf('normal')}${a.n} normal</span><span class="cip d">${harf('diyet')}${a.d} diyet</span><span class="cip ${gidecek.length&&teslimOk===gidecek.length?'iyi':''}">🚚 ${teslimOk}/${gidecek.length} teslim</span><button class="btn kucuk duz" data-act="perde" data-v="gunAyar" style="margin-left:auto">⋯ Diğer</button></div>
  ${dk.length?`<div class="dk-liste">${dk.map(kart).join('')}</div>`:`<div class="kart bos-durum">${sebSira(5)}<p>Henüz dükkan yok. İlk dükkanını ekle!</p></div>`}`)
  +`<div class="araclar orta ust-bosluk"><button class="btn ana" data-act="dkEkle">${IK.arti}Dükkan ekle</button></div>`;
};

/* --- MUTFAK: ne kadar pişecek, ne alınacak, kontrol --- */
EKRAN.mutfak=function(){
  const u=gunUretim(W,G),nk=`${W}|${G}`,kap=kapaliMi(W,G);
  const satirlar=u.satir.map((r,i)=>{const y=Y[r.id];const mz=Object.entries((y&&y.malz)||{}).map(([ad,g])=>`${esc(ad)} ${miktar(g*r.es,F[ad]&&F[ad].birim)}`).join(' · ');
    const kapY=[r.n?`${r.n} N`:'',r.d?`${r.d} D`:''].filter(Boolean).join(' + ');
    return`<li>${seb(yemekAd(r.id),'',i)}<div class="ic"><div class="ust-y">${esc(yemekAd(r.id))} <span class="cip">${TUR_AD[r.tur]}</span></div>${y&&y.tarif?`<div class="tarif">📝 ${esc(y.tarif)}</div>`:''}<details class="mini"><summary>Malzemeler</summary>${mz||'Malzeme girilmemiş'}</details></div><div class="sag"><b>${Math.ceil(r.es-0.05)}</b><small>porsiyon</small></div></li>`}).join('');
  const dikkat=aktif().filter(d=>d.not&&(sip(W,d).g[G][0]+sip(W,d).g[G][1])>0);
  const ml=alisListesi();let mt=0;
  const alis=ml.map(([ad,g],i)=>{const f=F[ad]||{};const tut=(g/1000)*(+f.fiyat||0);mt+=tut;return`<li>${seb(ad,'kucuk',i)}<span class="ic">${esc(ad)}</span><span class="sag">${miktar(g,f.birim)}</span></li>`}).join('');
  const sic=S.sicaklik[nk],dusuk=sic!=null&&sic!==''&&+sic<65;
  if(kap)return bas('👩‍🍳','Mutfak','Ne kadar pişecek, ne alınacak.')+gunSecici()+`<div class="kart bos-durum">${sebAnahtar('limon','buyuk')}<p><b>${GUN[G]} kapalıyız.</b> Bugün ocak dinleniyor.</p></div>`;
  return bas('👩‍🍳','Mutfak','Ne kadar pişecek, ne alınacak.',`<button class="btn" data-act="yazdirEtiket">${IK.yazici}Kap etiketleri</button>`)
  +gunSecici()
  +`<div class="sayilar"><div class="sayi-kutu"><small>Toplam</small><b>${u.N+u.D} kap</b></div><div class="sayi-kutu n"><small>${harf('normal')}Normal</small><b>${u.N}</b></div><div class="sayi-kutu d"><small>${harf('diyet')}Diyet</small><b>${u.D}</b></div></div>
  <div class="seg genis sadece-tel" role="group" aria-label="Bölüm">${[['pisecek','🍳 Pişecek'],['alis','🛒 Alışveriş'],['kontrol','✅ Kontrol']].map(([k,v])=>`<button data-act="bolum" data-v="${k}" aria-pressed="${MB===k}">${v}</button>`).join('')}</div>
  <div class="izgara iki ust-bosluk">
    <div class="yigin">
      <section class="kart ${MB==='pisecek'?'':'gizle-tel'}"><h2>🍳 Pişecekler</h2><ul class="satirlar">${satirlar||`<li class="bos-durum" style="display:block">${sebAnahtar('tencere','buyuk')}<p>Bu gün sipariş yok.</p></li>`}</ul></section>
      ${dikkat.length?`<section class="kart ${MB==='pisecek'?'':'gizle-tel'}"><h2>⚠️ Özel istekler</h2><ul class="satirlar sik">${dikkat.map(d=>`<li><span class="dk-sira">${+d.sira||'–'}</span><div class="ic"><div class="ust-y">${esc(d.ad)}</div><div class="alt-y">${esc(d.not)}</div></div></li>`).join('')}</ul></section>`:''}
    </div>
    <div class="yigin">
      <section class="kart ${MB==='kontrol'?'':'gizle-tel'}"><h2>✅ Kontrol</h2><ul class="satirlar">
        <li><div class="ic"><div class="ust-y">Şahit numune ayrıldı</div><div class="alt-y">Her yemekten 1 kap, tarihli, 72 saat buzdolabında</div></div><input type="checkbox" class="anahtar" data-act="numune" data-nk="${nk}" ${S.numune[nk]?'checked':''} aria-label="Şahit numune ayrıldı"></li>
        <li><div class="ic"><div class="ust-y">Çıkış sıcaklığı</div><div class="alt-y">${dusuk?'<span class="cip kritik">65°C altı! Tekrar ısıt</span>':'Sıcak yemek en az 65°C çıkmalı'}</div></div><div class="sic"><input type="number" inputmode="numeric" value="${sic??''}" placeholder="—" data-act="sicaklik" data-nk="${nk}" data-k="sic-${nk}" aria-label="Çıkış sıcaklığı"><span>°C</span></div></li>
        <li><div class="ic"><div class="ust-y">Artan porsiyon</div><div class="alt-y">Akşam kaç kap arttı? Sonraki haftanın adedini ayarlamaya yarar.</div></div><div class="sic"><input type="number" min="0" inputmode="numeric" value="${S.artan[nk]??''}" placeholder="0" data-act="artan" data-nk="${nk}" data-k="art-${nk}" aria-label="Artan porsiyon"><span>kap</span></div></li>
      </ul></section>
      <section class="kart ${MB==='alis'?'':'gizle-tel'}"><div class="kart-bas"><h2>🛒 Alışveriş</h2><div class="seg" role="group" aria-label="Kapsam"><button data-act="kapsam" data-v="gun" aria-pressed="${KAPSAM==='gun'}">${GUN[G]}</button><button data-act="kapsam" data-v="hafta" aria-pressed="${KAPSAM==='hafta'}">Bütün hafta</button></div></div>
        <ul class="satirlar sik">${alis||'<li class="not">Liste boş.</li>'}</ul>
        <div class="kart-alt"><span>≈ ${tl(mt)}</span><span class="araclar"><button class="btn kucuk" data-act="alisEksik">${IK.arti}Alınacaklara ekle</button><button class="btn kucuk" data-act="alisKopya">${IK.paylas}Paylaş</button></span></div></section>
    </div>
  </div>`;
};

/* --- PARA: kim ne kadar ödedi, ne kaldı --- */
EKRAN.para=function(){
  const dk=aktif(),o=haftaOzet(W);
  const malOran=o.ciro?Math.round(o.malzeme/o.ciro*100):0,marj=o.ciro?Math.round(o.kar/o.ciro*100):0;
  const kart=d=>{const h=haftaHesap(W,d),dv=devreden(W,d),od=odenen(W,d),kalan=dv+h.tutar-od,onceki=haftaHesap(gunEkle(W,-7),d).tutar;
    const durum=kalan<=0?`<span class="cip iyi">✓ Ödendi</span>`:dv>onceki&&dv>0?`<span class="cip kritik">2+ hafta gecikti</span>`:dv>0?`<span class="cip kritik">Gecikti</span>`:`<span class="cip uyari">Bekliyor</span>`;
    return`<article class="kart pk">
      <div class="pk-bas"><button class="dk-ad" data-act="perde" data-v="odeme" data-id="${d.id}"><b>${esc(d.ad)}</b><small>${h.n+h.d} kap bu hafta${dv>0?' · önceden borcu var':''}${od&&kalan>0?' · bir kısmı alındı':''} · ayrıntı ›</small></button>
        <div class="pk-kalan"><b>${tl(Math.max(0,kalan))}</b>${durum}</div></div>
      <div class="pk-alt">${kalan>0?`<button class="btn bal" data-act="odendi" data-id="${d.id}">${IK.tik}Ödedi</button>`:''}<button class="btn" data-act="hesapGonder" data-id="${d.id}">${d.tel?IK.wa:IK.paylas}Hesabı gönder</button></div>
    </article>`};
  const gecmis=[];for(let w=S.ayar.baslangic;w<=BU_HAFTA;w=gunEkle(w,7)){let c=0,t=0;for(const d of S.dukkanlar){c+=haftaHesap(w,d).tutar;t+=odenen(w,d)}gecmis.push({w,c,t})}
  return bas('💰','Para','Kim ne kadar borçlu, kim ödedi.')
  +`<div class="hero"><small>Toplanacak para</small><b>${tl(Math.max(0,o.kalan))}</b><div class="hero-alt"><span>Bu hafta ${tl(o.ciro)}</span><span>Geçmişten ${tl(Math.max(0,o.devr))}</span><span>Alınan ${tl(o.tahsil)}</span></div></div>
  <div class="dk-liste ust-bosluk">${dk.map(kart).join('')||'<p class="not">Dükkan yok.</p>'}</div>
  <div class="izgara iki ust-bosluk">
    <details class="kart acilir"><summary>📊 Haftanın hesabı · kâr ${tl(o.kar)}</summary><div class="ic-pad"><ul class="satirlar sik">
      <li><div class="ic">Satış<div class="alt-y">${sayi(o.n)} normal + ${sayi(o.d)} diyet</div></div><b>${tl(o.ciro)}</b></li>
      <li><div class="ic">Malzeme + kap<div class="alt-y">tahmini, kap başı ${tl(S.ayar.ambalaj)} dahil</div></div><span>−${tl(o.mal)}</span></li>
      <li><div class="ic">Malzemeye giden pay<div class="alt-y">100 TL'lik satışın kaçı malzemeye gidiyor, hedef 35–45</div></div><span>%${malOran} ${malOran>45?'<span class="cip uyari">yüksek</span>':malOran&&malOran<35?'<span class="cip iyi">iyi</span>':'<span class="cip">hedefte</span>'}</span></li>
      ${o.artan?`<li><div class="ic">Artan<div class="alt-y">Mutfak'ta girilen artan kaplar</div></div><span>${o.artan} kap ≈ ${tl(o.artanMal)}</span></li>`:''}
      <li><div class="ic"><b>Kâr</b><div class="alt-y">gaz, elektrik, yol ve emek düşülmeden</div></div><b>${tl(o.kar)} <small>%${marj}</small></b></li></ul></div></details>
    <details class="kart acilir"><summary>🗓️ Geçmiş haftalar</summary><div class="ic-pad"><ul class="satirlar sik">${gecmis.reverse().map(x=>`<li><button class="bag" data-act="haftaGit" data-wk="${x.w}">${haftaKisa(x.w)}</button><span class="sag">alınan ${tl(x.t)} <small>satış ${tl(x.c)}</small></span></li>`).join('')}</ul></div></details>
  </div>`
  +(S.ayar.iban?'':`<p class="not orta">💡 Ayarlar'a IBAN yazarsan hesap mesajına kendiliğinden eklenir.</p>`);
};

/* --- EKİP: alınacaklar ve notlar --- */
const TUR_ETIKET={haber:'Not',eksik:'Eksik',sikayet:'Şikâyet',ovgu:'Övgü',onemli:'Önemli',para:'Para',teslim:'Mutfak',adet:'Adet',menu:'Menü'};
/* --- STOK: evde ne var, ne lazım. Azaldı/Bitti'ye dokununca Alınacaklar'a kendiliğinden düşer --- */
const STOK_AD={var:'Var',az:'Azaldı',yok:'Bitti'};
const acikTalep=ad=>S.eksikler.find(e=>!e.tamam&&kucukHarf(e.metin)===kucukHarf(ad));
EKRAN.stok=function(){
  const acik=S.eksikler.filter(e=>!e.tamam).sort((a,b)=>b.t-a.t),biten=S.eksikler.filter(e=>e.tamam).sort((a,b)=>(b.tamamT||0)-(a.tamamT||0)).slice(0,10);
  const kisiOps=s=>`<option value="">Kim alacak?</option>`+S.ekip.map(k=>`<option value="${esc(k.id)}" ${s===k.id?'selected':''}>${esc(k.ad)}</option>`).join('');
  const eksikLi=(e,i)=>`<li class="${e.tamam?'tamam':''}"><input type="checkbox" class="tik" data-act="eksikTik" data-id="${e.id}" ${e.tamam?'checked':''} aria-label="${esc(e.metin)} alındı">${seb(e.metin,'kucuk',i)}<div class="ic"><div class="ust-y">${esc(e.metin)}</div><div class="alt-y">${esc(kisi(e.kim).ad)} ekledi · ${zaman(e.t)}${e.tamam?(e.tamamT?` · alındı ${zaman(e.tamamT)}`:''):(e.alacak?` · <b>${esc(kisi(e.alacak).ad)}</b> alacak`:' · <span class="cip uyari">alan yok</span>')}</div></div>${!e.tamam?`<select data-act="eksikKim" data-id="${e.id}" class="kim-sec" aria-label="Kim alacak">${kisiOps(e.alacak)}</select>`:`<button class="btn kucuk duz" data-act="eksikSil" data-id="${e.id}" aria-label="Sil">✕</button>`}</li>`;
  const st=S.stok||[];
  const li=(x,i)=>`<li class="stok-li ${x.d}">${seb(x.ad,'kucuk',i)}<div class="ic"><div class="ust-y">${esc(x.ad)}</div>${x.d!=='var'&&acikTalep(x.ad)?'<div class="alt-y">🛒 alınacaklarda</div>':''}</div><div class="stok-sec" role="group" aria-label="${esc(x.ad)} durumu">${['var','az','yok'].map(k=>`<button class="${k}" data-act="stokDurum" data-id="${x.id}" data-v="${k}" aria-pressed="${x.d===k}">${STOK_AD[k]}</button>`).join('')}</div></li>`;
  const sira={yok:0,az:1,var:2};
  return bas('📦','Stok','Evde ne var, ne lazım.')
  +`<div class="izgara iki">
    <section class="kart"><h2>🏠 Elimizde</h2><p class="not" style="margin-top:0">Bir şey azalınca ya da bitince dokun: kendiliğinden Alınacaklar'a eklenir.</p>
      <ul class="satirlar">${st.slice().sort((a,b)=>sira[a.d]-sira[b.d]).map(li).join('')||'<li class="not">Liste boş.</li>'}</ul>
      <div class="satir-form ust-bosluk"><input type="text" id="stokMetin" placeholder="Yeni malzeme, örn: Mercimek" enterkeyhint="done" aria-label="Yeni stok malzemesi"><button class="btn" data-act="stokEkle">${IK.arti}Ekle</button></div></section>
    <section class="kart"><h2>🛒 Alınacaklar ${acik.length?`<span class="cip uyari">${acik.length}</span>`:''}</h2>
      <div class="satir-form"><input type="text" id="eksikMetin" placeholder="Örn: Limon 1 kg" enterkeyhint="done" aria-label="Alınacak şey"><button class="btn ana" data-act="eksikEkle">${IK.arti}Ekle</button></div>
      <ul class="satirlar">${acik.map(eksikLi).join('')||`<li class="bos-durum" style="display:block">${sebSira(4,'kucuk')}<p>Eksik yok, mutfak tamam!</p></li>`}</ul>
      ${biten.length?`<details class="alinan"><summary>Alınanlar (${biten.length})</summary><ul class="satirlar">${biten.map(eksikLi).join('')}</ul></details>`:''}
      <div class="araclar ust-bosluk"><button class="btn kucuk" data-act="eksikKopya">${IK.paylas}Listeyi paylaş</button></div></section>
  </div>
  <p class="not orta">Stok şimdilik sadece bu telefonda.</p>`;
};
EKRAN.ekip=function(){
  const acik=S.eksikler.filter(e=>!e.tamam).sort((a,b)=>b.t-a.t),biten=S.eksikler.filter(e=>e.tamam).sort((a,b)=>(b.tamamT||0)-(a.tamamT||0)).slice(0,10);
  const kisiOps=s=>`<option value="">Kim alacak?</option>`+S.ekip.map(k=>`<option value="${esc(k.id)}" ${s===k.id?'selected':''}>${esc(k.ad)}</option>`).join('');
  const dkOps=`<option value="">Dükkan (isteğe bağlı)</option>`+aktif().map(d=>`<option value="${esc(d.id)}">${esc(d.ad)}</option>`).join('');
  const eksikLi=(e,i)=>`<li class="${e.tamam?'tamam':''}"><input type="checkbox" class="tik" data-act="eksikTik" data-id="${e.id}" ${e.tamam?'checked':''} aria-label="${esc(e.metin)} alındı">${seb(e.metin,'kucuk',i)}<div class="ic"><div class="ust-y">${esc(e.metin)}</div><div class="alt-y">${esc(kisi(e.kim).ad)} ekledi · ${zaman(e.t)}${e.tamam?(e.tamamT?` · alındı ${zaman(e.tamamT)}`:''):(e.alacak?` · <b>${esc(kisi(e.alacak).ad)}</b> alacak`:' · <span class="cip uyari">alan yok</span>')}</div></div>${!e.tamam?`<select data-act="eksikKim" data-id="${e.id}" class="kim-sec" aria-label="Kim alacak">${kisiOps(e.alacak)}</select>`:`<button class="btn kucuk duz" data-act="eksikSil" data-id="${e.id}" aria-label="Sil">✕</button>`}</li>`;
  const akis=S.akis.slice(0,60).map(a=>{const d=a.dukkan&&S.dukkanlar.find(x=>x.id===a.dukkan);
    return`<li class="${a.t>YENI_ESIK&&a.kim!==BEN?'yeni':''}">${avatar(a.kim)}<div class="ic"><div><span class="kim">${esc(kisi(a.kim).ad)}</span><span class="tur ${esc(a.tur)}">${esc(TUR_ETIKET[a.tur]||a.tur)}</span><span class="zaman">${zaman(a.t)}</span></div><div>${esc(a.metin)}${d?` <span class="not" style="margin:0">· ${esc(d.ad)}</span>`:''}</div></div><a class="wa" target="_blank" rel="noopener" title="WhatsApp'ta gönder" aria-label="WhatsApp'ta gönder" href="${esc(waLink('',kisi(a.kim).ad+': '+a.metin))}">${IK.wa}</a></li>`}).join('');
  const ph=HABER_TUR==='sikayet'?'Kim ne dedi? Örn: Pilav tuzlu olmuş':HABER_TUR==='ovgu'?'Örn: Köfteler çok beğenildi':HABER_TUR==='onemli'?'Örn: Yarın gaz kesik, erken başlıyoruz':'Örn: Yarın Demir Oto kapalı, 5 normal düşüyor';
  return bas('💬','Sohbet','Aileyle yazışın. Defterde kim ne yaptı görünür.')
  +`<div class="seg genis sadece-tel" role="group" aria-label="Bölüm">${[['sohbet','💬 Sohbet'],['defter','📒 Defter']].map(([k,v])=>`<button data-act="ebolum" data-v="${k}" aria-pressed="${EB===k}">${v}</button>`).join('')}</div>
  <section class="kart sohbet ${EB==='sohbet'?'':'gizle-tel'}" id="sohbetKart">${sohbetIc()}</section>
  <div class="ust-bosluk">
    <section class="kart ${EB==='defter'?'':'gizle-tel'}">${SOHBET_KUR?'<h2>📒 Defter</h2><p class="not" style="margin-top:0">Ödeme, adet, teslim gibi işler buraya kendiliğinden düşer. Yazışmak için Sohbet.</p>':`<h2>✍️ Not yaz</h2>
      <div class="tur-sec" role="group" aria-label="Not türü">${[['haber','Not'],['onemli','Önemli'],['sikayet','Şikâyet'],['ovgu','Övgü']].map(([k,v])=>`<button data-act="haberTur" data-v="${k}" aria-pressed="${HABER_TUR===k}">${v}</button>`).join('')}</div>
      <textarea id="haberMetin" rows="3" placeholder="${ph}" aria-label="Not"></textarea>
      <div class="satir-form" style="margin-top:8px"><select id="haberDukkan" aria-label="Dükkan">${dkOps}</select><button class="btn ana" data-act="haberGonder">Kaydet</button><button class="btn" data-act="haberGonder" data-wa="1">${IK.wa}+ WhatsApp</button></div>`}
      <h2 class="ust-bosluk">🕊️ Son olanlar</h2><ul class="satirlar akis">${akis||'<li class="not">Henüz bir şey yok.</li>'}</ul></section>
  </div>
  <p class="not orta">${SOHBET_KUR?'Sohbet herkeste ortak. Defter şimdilik sadece bu telefonda.':'Şimdilik notlar sadece bu telefonda. Sohbet kurulunca herkes aynı yerde yazışacak.'}</p>`;
};

/* --- YEMEKLER (Daha menüsünden): yemek havuzu, tarif notu, malzeme fiyatları --- */
EKRAN.yemekler=function(){
  const turlar=['corba','ana','yan','salata','ekstra'];
  const satir=(y,i)=>{const ac=DUZENLE===y.id,al=yemekAlerjen(y);return`<li class="ym">${seb(y.ad,'',i)}<div class="ic"><div class="ust-y">${esc(y.ad)} ${(y.menu||[]).map(harf).join(' ')}</div>${al.length||y.tarif?`<div class="alt-y">${al.length?'İçerir: '+esc(al.join(', ')):''}${y.tarif?(al.length?' · ':'')+'📝 notu var':''}</div>`:''}</div><button class="btn kucuk" data-act="yDuzenle" data-id="${esc(y.id)}">${ac?'Kapat':'Düzenle'}</button>${ac?duzenleyici(y):''}</li>`};
  const malz=Object.values(F).sort((x,y)=>x.ad.localeCompare(y.ad,'tr'));
  const yeni=DUZENLE==='__yeni'?`<div class="kart" style="margin-bottom:12px">${duzenleyici({id:'__yeni',ad:'',tur:'ana',menu:['normal'],kcal:0,protein_g:0,mevsim:'hepsi',malz:{}})}</div>`:'';
  return geriBtn()+bas('🥘','Yemekler','Yemeğe dokun, tarifini ve notunu düzelt.',`<button class="btn ana" data-act="yDuzenle" data-id="__yeni">${IK.arti}Yemek ekle</button>`)
  +yeni+turlar.map(t=>{const l=havuz(t).sort((x,y)=>x.ad.localeCompare(y.ad,'tr'));return`<details class="kart acilir" ${t==='ana'||l.some(y=>y.id===DUZENLE)?'open':''}><summary>${TUR_AD[t]} <span class="cip">${l.length}</span></summary><div class="ic-pad"><ul class="satirlar">${l.map(satir).join('')}</ul></div></details>`}).join('')
  +`<details class="kart acilir"><summary>🧺 Malzeme fiyatları <span class="cip">${malz.length}</span><span class="cip uyari">${malz.filter(m=>m.tahmini).length} tahmini</span></summary><div class="ic-pad"><p class="not" style="margin-top:0">${esc((V.notlar||{}).fiyat_tarihi||'')} Kendi aldığın fiyatı yaz, maliyetler ona göre hesaplanır.</p><ul class="satirlar sik">${malz.map((m,i)=>`<li>${seb(m.ad,'kucuk',i)}<div class="ic"><div class="ust-y">${esc(m.ad)}</div><div class="alt-y">${m.eksik?'<span class="cip uyari">fiyat yok</span>':esc(m.kaynak||'')}${m.tahmini?' · tahmini':''}${(m.alerjen||[]).length?' · '+esc(m.alerjen.join(', ')):''}</div></div><label class="fiyat"><input type="number" min="0" step="any" inputmode="decimal" value="${m.fiyat||''}" data-act="malzFiyat" data-ad="${esc(m.ad)}" data-k="mf-${esc(m.ad)}" aria-label="${esc(m.ad)} fiyatı"><span>TL/${esc(m.birim||'kg')}</span></label></li>`).join('')}</ul></div></details>`;
};
function duzenleyici(y){
  const yeni=y.id==='__yeni';const malzMetin=Object.entries(y.malz||{}).map(([a,g])=>`${a} ${g}`).join('\n');
  return`<div class="duzenle" data-duz="${esc(y.id)}"><div class="alanlar">
    <label class="alan tam">Yemek adı<input type="text" name="ad" value="${esc(y.ad)}"></label>
    <label class="alan">Tür<select name="tur">${Object.entries(TUR_AD).map(([k,v])=>`<option value="${k}" ${y.tur===k?'selected':''}>${v}</option>`).join('')}</select></label>
    <label class="alan">Mevsim<select name="mevsim">${[['hepsi','Her mevsim'],['kis','Kış'],['yaz','Yaz']].map(([k,v])=>`<option value="${k}" ${(y.mevsim||'hepsi')===k?'selected':''}>${v}</option>`).join('')}</select></label>
    <label class="alan">Kalori (1 porsiyon)<input type="number" name="kcal" value="${+y.kcal||0}" min="0" inputmode="numeric"></label>
    <label class="alan">Protein (g)<input type="number" name="protein_g" value="${+y.protein_g||0}" min="0" inputmode="numeric"></label>
    <label class="alan satir-et">Normal menüde<input type="checkbox" class="anahtar" name="mN" ${(y.menu||[]).includes('normal')?'checked':''}></label>
    <label class="alan satir-et">Diyet menüde<input type="checkbox" class="anahtar" name="mD" ${(y.menu||[]).includes('diyet')?'checked':''}></label>
    <label class="alan tam">Çiğ malzeme, 1 porsiyon (her satır: ad gram)<textarea name="malz" rows="5" placeholder="Pirinç 75&#10;Tereyağı 7">${esc(malzMetin)}</textarea></label>
    <label class="alan tam">${esc(S.ayar.asci)} Anne'nin notu (Mutfak'ta yemeğin altında görünür)<input type="text" name="tarif" value="${esc(y.tarif||'')}" placeholder="Örn: Tuzu az koy, salçayı en son ekle"></label></div>
    <div class="araclar"><button class="btn ana" data-act="ySakla" data-id="${esc(y.id)}">Kaydet</button><button class="btn" data-act="yDuzenle" data-id="${esc(y.id)}">Vazgeç</button>${!yeni&&(S.yemekEk||[]).some(x=>x.id===y.id)?`<button class="btn sil" data-act="ySil" data-id="${esc(y.id)}">Sil</button>`:''}${!yeni&&S.yemekDuz[y.id]?`<button class="btn duz" data-act="yGeri" data-id="${esc(y.id)}">Orijinaline dön</button>`:''}</div></div>`;
}

/* --- İŞE BAŞLAMA LİSTESİ (Daha menüsünden) --- */
EKRAN.rehber=function(){
  const gruplar={};REHBER.forEach((r,i)=>(gruplar[r.kategori]||(gruplar[r.kategori]=[])).push([r,i]));
  const ok=REHBER.filter((r,i)=>S.rehber[i]).length;
  const kes={resmi:'resmi kaynak',ikincil:'ikincil kaynak',tahmin:'teyit et'};
  const notlar=V.notlar||{};
  return geriBtn()+bas('🧭','İşe başlama listesi','Araştırmadan çıkan yapılacaklar; yaptıkça işaretle. Hukuki danışmanlık değildir: belgeler için İl Tarım ve Orman Müdürlüğü, vergi için mali müşavir son sözü söyler.')
  +`<div class="kart" style="margin-bottom:14px"><div class="kart-bas"><b>İlerleme</b><b>${ok}/${REHBER.length}</b></div><div class="ilerleme"><i style="width:${REHBER.length?ok/REHBER.length*100:0}%"></i></div></div>
  ${(notlar.kalori||notlar.diyet)?`<div class="izgara iki" style="margin-bottom:14px">${notlar.kalori?`<div class="kart"><h2>Kalori notu</h2><p class="not" style="margin:0">${esc(notlar.kalori)}</p></div>`:''}${notlar.diyet?`<div class="kart"><h2>Diyet menüsü notu</h2><p class="not" style="margin:0">${esc(notlar.diyet)}</p></div>`:''}</div>`:''}
  <div class="izgara iki">${Object.entries(gruplar).map(([k,l])=>`<section class="kart rehber"><h2>${esc(k)}</h2><ul class="satirlar">${l.map(([r,i])=>`<li class="${S.rehber[i]?'tamam':''}"><input type="checkbox" class="tik" data-act="rehber" data-i="${i}" ${S.rehber[i]?'checked':''} aria-label="${esc(r.baslik)}"><div class="ic"><div class="ust-y">${esc(r.baslik)} <span class="kesinlik ${esc(r.kesinlik)}">${kes[r.kesinlik]||esc(r.kesinlik)}</span></div><div class="alt-y">${esc(r.aciklama)}${r.kaynak?` <a href="${esc(r.kaynak)}" target="_blank" rel="noopener">kaynak ↗</a>`:''}</div></div></li>`).join('')}</ul></section>`).join('')}</div>`;
};

/* --- AYARLAR (Daha menüsünden) --- */
EKRAN.ayar=function(){
  const a=S.ayar;const al=(k,l,t='text',ek='')=>`<label class="alan ${ek}">${l}<input type="${t}" value="${esc(a[k]??'')}" data-act="ayarAlan" data-alan="${k}" data-k="ay-${k}" ${t==='number'?'step="any" min="0" inputmode="decimal"':''}></label>`;
  return geriBtn()+bas('⚙️','Ayarlar ve yedek','İşletme bilgisi, fiyatlar, ekip ve yedek.')
  +`<div class="izgara iki">
    <section class="kart"><h2>🏠 İşletme</h2><div class="alanlar">${al('isletme','İşletme adı','text','tam')}${al('asci','Aşçı')}${al('tel','Telefon','tel')}${al('iban','IBAN (hesap mesajına eklenir)','text','tam')}${al('ibanAd','IBAN sahibi','text','tam')}${al('adetSaati','Adet toplama saati','time')}${al('baslangic','Hesap başlangıcı (Pazartesi)','date')}${al('diyetAd','Müşteriye giden mesajlarda diyet menünün adı','text','tam')}</div>
      <p class="not">"Diyet" kelimesi sağlık iddiası gibi okunabilir; müşteriye "Hafif menü" demek daha güvenli. Program içinde "Diyet" yazmaya devam eder.</p></section>
    <section class="kart"><h2>🏷️ Fiyat ve hedefler</h2><div class="alanlar">${al('fiyatN','Normal menü (TL)','number')}${al('fiyatD','Diyet menü (TL)','number')}${al('ambalaj','Kap + kaşık + poşet, kap başı (TL)','number','tam')}${al('hedefN','Normal kalori hedefi','number')}${al('hedefD','Diyet kalori hedefi','number')}${al('katYan','Diyette pilav katsayısı','number')}${al('katSalata','Diyette salata katsayısı','number')}</div>
      <p class="not">Fiyat değişince geçmiş haftaların hesabı korunur, yeni fiyat bu haftadan geçer.</p></section>
  </div>
  <section class="kart ust-bosluk"><h2>👥 Ekip</h2><p class="not" style="margin-top:0">Her telefon açılışta kendi kişisini seçer; ekip defterinde herkesin yaptığı adıyla görünür.</p>
    <ul class="satirlar">${S.ekip.map(k=>`<li style="flex-wrap:wrap">${avatar(k.id)}<label class="alan" style="flex:1 1 120px">Ad<input type="text" value="${esc(k.ad)}" data-act="ekipAlan" data-id="${esc(k.id)}" data-alan="ad" data-k="ek-${esc(k.id)}-ad"></label><label class="alan" style="flex:2 1 160px">Görevi<input type="text" value="${esc(k.rol||'')}" data-act="ekipAlan" data-id="${esc(k.id)}" data-alan="rol" data-k="ek-${esc(k.id)}-rol"></label><label class="alan" style="flex:1 1 120px">Açılış ekranı<select data-act="ekipAlan" data-id="${esc(k.id)}" data-alan="ilk">${ANA.map(s=>`<option value="${s}" ${k.ilk===s?'selected':''}>${SEKME_AD[s]}</option>`).join('')}</select></label><button class="btn kucuk sil" data-act="ekipSil" data-id="${esc(k.id)}" style="align-self:end">Sil</button></li>`).join('')}</ul>
    <button class="btn" data-act="ekipEkle">${IK.arti}Kişi ekle</button></section>
  <section class="kart ust-bosluk"><h2>💾 Yedek</h2><p class="not" style="margin-top:0">Bilgiler bu telefonda durur. Haftada bir yedek al; telefon değişince bu dosyayı yükle.</p>
    <div class="araclar"><button class="btn ana" data-act="disaAktar">${IK.paylas}Yedek al</button><label class="btn">Yedeği yükle<input type="file" accept=".json,application/json" data-act="iceAktar" hidden></label><button class="btn sil duz" data-act="sifirla">Her şeyi sıfırla</button></div></section>`;
};

/* ---------- 7) Alttan açılan pencereler ---------- */
function pencere(baslik,ic,alt='',kapanmaz=false){
  return`<div class="perde" data-act="perdeDis"><div class="sayfa-kart" role="dialog" aria-modal="true" aria-label="${esc(baslik)}"><div class="sk-bas"><h2>${esc(baslik)}</h2>${kapanmaz?'':`<button class="ikon-btn" data-act="perdeKapat" aria-label="Kapat">✕</button>`}</div><div class="sk-ic">${ic}</div>${alt?`<div class="sk-alt">${alt}</div>`:''}</div></div>`;
}
function perdeKim(){
  return pencere('Merhaba!',`${sebSira(5)}<p class="not orta">Bu telefonu kim kullanıyor? Yaptığın işler ekip defterine senin adınla düşer.</p><div class="menu-liste">${S.ekip.map(k=>`<button data-act="benSec" data-id="${esc(k.id)}">${avatar(k.id)}<span>${esc(k.ad)}<small>${esc(k.rol||'')}</small></span><span class="ok">›</span></button>`).join('')}</div>`,'',!BEN);
}
function perdeTur(){
  const s=[['menu','🍲','Menü','Bu hafta ne pişecek. Paylaş, yazdır, değiştir.'],['siparis','📋','Sipariş','Gün seç, her dükkanın adedini + / − ile gir, bırakınca Teslim et.'],['mutfak','👩‍🍳','Mutfak','Ne kadar pişecek, alışveriş listesi, numune ve sıcaklık.'],['stok','📦','Stok','Evde ne var. Biteni işaretle, alınacaklara düşsün.'],['para','💰','Para','Kim ne kadar borçlu. Parayı alınca Ödedi.'],['ekip','💬','Sohbet','Aileyle yazışın, defter.']];
  return pencere('Nasıl kullanılır?',`<p class="not">Her şey tek yerde, hiçbir bilgi iki sayfada yok. Alttaki düğmeler:</p><div class="menu-liste">${s.map(([k,e,a,b])=>`<button data-act="sekme" data-tab="${k}"><span class="emo">${e}</span><span>${a}<small>${b}</small></span><span class="ok">›</span></button>`).join('')}</div><p class="not">Her sayfa başlığının yanındaki <b>?</b> o sayfayı 3 adımda anlatır. Üstte haftayı ‹ › ile değiştirirsin. Sağ üstteki ay düğmesi koyu modu açar, <b>Daha</b> düğmesi yemekleri, ayarları ve yedeği açar.</p>`,`<button class="btn ana" data-act="perdeKapat">Anladım</button>`);
}
function perdeDaha(){
  const rOk=REHBER.filter((r,i)=>S.rehber[i]).length;
  return pencere('Daha fazlası',`<div class="ben-kart">${avatar(BEN)}<div class="ic"><b>${esc(kisi(BEN).ad)}</b><small>Bu telefonu kullanan · ${esc(kisi(BEN).rol||'')}</small></div><button class="btn kucuk" data-act="cikis">Çıkış yap</button></div>
  <div class="menu-liste">
    <button data-act="sekme" data-tab="yemekler">${sebAnahtar('patlican','',2)}<span>Yemekler ve fiyatlar<small>${Object.keys(Y).length} yemek · tarif gramajı, notlar, malzeme fiyatı</small></span><span class="ok">›</span></button>
    <button data-act="sekme" data-tab="rehber"><span class="emo">🧭</span><span>İşe başlama listesi<small>Belge, hijyen, vergi · ${rOk}/${REHBER.length} tamam</small></span><span class="ok">›</span></button>
    <button data-act="sekme" data-tab="ayar"><span class="emo">⚙️</span><span>Ayarlar ve yedek<small>Fiyat, IBAN, ekip, yedek al</small></span><span class="ok">›</span></button>
    <button data-act="perde" data-v="tur"><span class="emo">💡</span><span>Nasıl kullanılır?<small>Hangi şey nerede, 1 dakikada</small></span><span class="ok">›</span></button>
  </div>`);
}
function perdeMenuGun(i){
  const g=menuAl(W).gunler[i];
  const sirala=a=>a.slice().sort((x,y)=>x.ad.localeCompare(y.ad,'tr'));
  const tumu=t=>sirala(Object.values(Y).filter(y=>y.tur===t));
  const uyg=(t,tip)=>sirala(Object.values(Y).filter(y=>y.tur===t&&(y.menu||[]).includes(tip)));
  const alan=(baslik,tip,slot,val,liste,idx)=>`<label class="alan">${baslik}${secim(i,tip,slot,val,liste,idx)}</label>`;
  const blok=tip=>{const o=g[tip]||{},oz=gunOzet(g,tip),ek=o.ekstra||[];return`<div class="duz-blok ${tip==='normal'?'n':'d'}"><h3>${harf(tip)}${tip==='normal'?'Normal menü':'Diyet menü'}</h3>
    ${alan('Ana yemek',tip,'ana',o.ana,uyg('ana',tip))}
    ${alan(`Yanında${tip==='diyet'?` (×${sayi(S.ayar.katYan,1)})`:''}`,tip,'yan',o.yan,uyg('yan',tip))}
    <div class="alanlar">${alan('Ekstra',tip,'ekstra',ek[0]||'',uyg('ekstra',tip),0)}${alan('Ekstra 2',tip,'ekstra',ek[1]||'',uyg('ekstra',tip),1)}</div>
    <p class="not">≈ ${sayi(oz.kcal)} kcal · ${sayi(oz.pro)} g protein · kap maliyeti ≈ ${tl(oz.mal)}${oz.al.length?' · içerir: '+esc(oz.al.join(', ')):''}</p></div>`};
  return pencere(`${GUN[i]} menüsü`,`${alan('Çorba (iki menüde ortak)','normal','corba',g.corba,tumu('corba'))}${blok('normal')}${blok('diyet')}${alan('Salata (ortak, diyette bol)','normal','salata',g.salata,tumu('salata'))}`,`<button class="btn ana" data-act="perdeKapat">Tamam</button>`);
}
function secim(gi,tip,slot,val,secenek,idx){
  const k=`m-${gi}-${tip}-${slot}${idx!=null?'-'+idx:''}`;
  const ops=(slot==='ekstra'?'<option value="">—</option>':'')+secenek.map(y=>`<option value="${esc(y.id)}" ${y.id===val?'selected':''}>${esc(y.ad)}${mevsimUygun(y,W)?'':' (mevsim dışı)'}</option>`).join('')+(val&&!Y[val]?`<option value="${esc(val)}" selected>(listede yok)</option>`:'');
  return`<select data-act="menuSec" data-g="${gi}" data-tip="${tip}" data-slot="${slot}" ${idx!=null?`data-i="${idx}"`:''} data-k="${k}">${ops}</select>`;
}
function perdeMenuAyar(){
  return pencere('Menüyü değiştir',`<div class="menu-liste">
    <button data-act="otomatik"><span class="emo">🎲</span><span>Otomatik karıştır<small>Kurallarla yeni 5 gün: baklagil haftada 1, en az 1 patates, tavuk ve et dengeli</small></span></button>
    <button data-act="menuKopya"><span class="emo">🔁</span><span>Geçen haftanın menüsünü kopyala<small>${esc(haftaKisa(gunEkle(W,-7)))} haftası aynen gelir</small></span></button>
    ${(V.haftalar||[]).map((h,i)=>`<button data-act="hazirMenu" data-i="${i}"><span class="emo">📒</span><span>${esc(h.ad||`Hazır menü ${i+1}`)}<small>${esc(h.gunler.slice(0,5).map(g=>yemekAd(g.normal&&g.normal.ana)).join(' · '))}</small></span></button>`).join('')}
  </div><p class="not">Seçince bu haftanın menüsü değişir; elle yaptığın değişiklikler gider.</p>`);
}
function perdeDukkan(id){
  const d=S.dukkanlar.find(x=>x.id===id);if(!d)return'';
  const al=(k,l,t='text',ek='',ph='')=>`<label class="alan ${ek}">${l}<input type="${t}" value="${esc(d[k]??'')}" placeholder="${esc(ph)}" data-act="dkAlan" data-id="${d.id}" data-alan="${k}" data-k="dk-${d.id}-${k}" ${t==='number'?'min="0" inputmode="numeric"':''}></label>`;
  const h=haftaHesap(W,d),kalan=devreden(W,d)+h.tutar-odenen(W,d);
  return pencere(d.ad,`<div class="alanlar">${al('ad','Dükkan adı','text','tam')}${al('yetkili','Yetkili')}${al('tel','Telefon (WhatsApp)','tel')}${al('adres','Adres / tarif','text','tam')}${al('not','Özel istek / alerji (etikete ve mutfağa düşer)','text','tam','Örn: soğansız, biri gluten yemiyor')}</div>
    <h3 class="ara-bas">Her gün gelen adet</h3><div class="alanlar">${al('n','Normal','number')}${al('d','Diyet','number')}</div>
    <h3 class="ara-bas">Diğer</h3><div class="alanlar">${al('sira','Teslim sırası','number')}<label class="alan satir-et">Fatura istiyor<input type="checkbox" class="anahtar" data-act="dkFatura" data-id="${d.id}" ${d.fatura?'checked':''}></label>${al('ozelN','Özel fiyat normal','number','','boşsa '+S.ayar.fiyatN)}${al('ozelD','Özel fiyat diyet','number','','boşsa '+S.ayar.fiyatD)}</div>
    <p class="not">Bu hafta ${h.n+h.d} kap · ${tl(h.tutar)} · kalan borç ${tl(Math.max(0,kalan))}</p>`,
    `<button class="btn sil duz" data-act="dkSil" data-id="${d.id}">Dükkanı sil</button><button class="btn ana" data-act="perdeKapat">Tamam</button>`);
}
function perdeOdeme(id){
  const d=S.dukkanlar.find(x=>x.id===id);if(!d)return'';
  const h=haftaHesap(W,d),dv=devreden(W,d),od=odenen(W,d),kalan=dv+h.tutar-od;
  return pencere(d.ad,`<ul class="satirlar">
    ${h.n?`<li><div class="ic sat">${harf('normal')}Normal: ${h.n} × ${tl(h.pN)}</div><b>${tl(h.n*h.pN)}</b></li>`:''}
    ${h.d?`<li><div class="ic sat">${harf('diyet')}Diyet: ${h.d} × ${tl(h.pD)}</div><b>${tl(h.d*h.pD)}</b></li>`:''}
    ${dv?`<li><div class="ic">${dv>0?'Önceki haftalardan kalan':'Önceden fazla ödedi'}</div><b>${dv>0?'':'−'}${tl(Math.abs(dv))}</b></li>`:''}
    <li><div class="ic">Bu hafta alınan<div class="alt-y">Bir kısmını verdiyse buraya yaz</div></div><label class="odenen" style="margin:0"><input type="number" min="0" inputmode="numeric" value="${od||''}" placeholder="0" data-act="odeme" data-id="${d.id}" data-k="o-${d.id}" aria-label="${esc(d.ad)} bu hafta alınan para"><span>TL</span></label></li>
    <li><div class="ic"><b>Kalan</b><div class="alt-y">Ödenmeyen kısım sonraki haftaya kendiliğinden geçer</div></div><b class="kalan-sayi">${tl(Math.max(0,kalan))}</b></li></ul>
    ${d.fatura?'<p class="not">🧾 Bu dükkan fatura istiyor.</p>':''}`,
    `${kalan>0?`<button class="btn bal" data-act="odendi" data-id="${d.id}">${IK.tik}Hepsini ödedi</button>`:''}<button class="btn" data-act="hesapGonder" data-id="${d.id}">${d.tel?IK.wa:IK.paylas}Hesabı gönder</button>`);
}
function perdeGunAyar(){
  return pencere(`${GUN[G]} · diğer`,`<div class="menu-liste">
    <button data-act="kapali"><span class="emo">🌙</span><span>${kapaliMi(W,G)?`${GUN[G]} gününü aç`:`${GUN[G]} kapalıyız (tatil)`}<small>Kapalı günde adet ve hesap 0 sayılır</small></span></button>
    <button data-act="sipSifirla"><span class="emo">↩️</span><span>Haftayı her günkü adetlere döndür<small>Bu hafta elle değiştirdiğin adetler silinir</small></span></button></div>`);
}
function perdeYardim(){return pencere(`${SEKME_AD[T]||''} nasıl kullanılır?`,`<ol class="adimlar">${(YARDIM[T]||[]).map(x=>`<li><span>${x}</span></li>`).join('')}</ol>`,`<button class="btn ana" data-act="perdeKapat">Anladım</button>`)}
const PENCERE={kim:perdeKim,tur:perdeTur,daha:perdeDaha,menuGun:()=>perdeMenuGun(PERDE.g),menuAyar:perdeMenuAyar,dukkan:()=>perdeDukkan(PERDE.id),odeme:()=>perdeOdeme(PERDE.id),gunAyar:perdeGunAyar,yardim:perdeYardim};

/* ---------- Baskı: haftalık menü afişi ve kap etiketleri ---------- */
function yazdirMenu(){
  const m=menuAl(W);
  const hucre=(g,tip)=>{const o=g[tip]||{},oz=gunOzet(g,tip);return`${esc(yemekAd(g.corba))}<span class="ana-y">${esc(yemekAd(o.ana))}</span>${esc(yemekAd(o.yan))}<br>${tip==='diyet'?'Bol ':''}${esc(kucuk(yemekAd(g.salata)))}${(o.ekstra||[]).filter(Boolean).map(x=>', '+esc(kucuk(yemekAd(x)))).join('')}<div class="kc">≈ ${sayi(oz.kcal)} kcal${oz.al.length?' · içerir: '+oz.al.join(', '):''}</div>`};
  $('#baski').innerHTML=`<div class="bm"><div class="bm-bas">${LOGO}<div><b>${esc(S.ayar.isletme)}</b><small>Haftalık menü</small></div><div class="sag">${esc(haftaEtiket(W))}</div></div>
    <table><thead><tr><th></th><th class="n">Normal menü</th><th class="d">${esc(dAd())}</th></tr></thead><tbody>${m.gunler.map((g,i)=>`<tr><th>${GUN[i]}<small>${gunTarih(W,i)}</small></th>${kapaliMi(W,i)?'<td colspan="2">Kapalıyız</td>':`<td>${hucre(g,'normal')}</td><td>${hucre(g,'diyet')}</td>`}</tr>`).join('')}</tbody></table>
    <div class="bm-alt"><span>Adetlerinizi bir gün önceden saat ${esc(S.ayar.adetSaati)}'e kadar bildirin.${S.ayar.tel?' Tel: '+esc(S.ayar.tel):''}</span><span>Kaloriler yaklaşıktır. Afiyet olsun!</span></div></div>`;
  window.print();
}
function yazdirEtiket(){
  const m=menuAl(W).gunler[G];let h='';
  for(const d of aktif()){const x=sip(W,d).g[G];for(const[tip,adet]of[['normal',x[0]],['diyet',x[1]]])for(let k=0;k<adet;k++){const o=m[tip]||{};h+=`<div class="kap-etiket"><b>${esc(d.ad)}</b><span class="tip ${tip==='normal'?'n':'d'}">${tip==='normal'?'NORMAL':esc(dAd().toLocaleUpperCase('tr-TR'))}</span><small>${esc(yemekAd(o.ana))} · ${GUN[G]} ${gunTarih(W,G)}</small><small>${esc(d.not||gunOzet(m,tip).al.join(', ')||'')}</small></div>`}}
  if(!h){toast('Bu gün etiket basılacak kap yok');return}
  $('#baski').innerHTML=`<div class="etiketler">${h}</div>`;window.print();
}

/* ---------- 8) Çizim ve olaylar ---------- */
function render(){
  Y=yemekMap();F=fiyatMap();
  document.body.classList.toggle('cikis',!BEN);
  if(!BEN){$('#ekran').innerHTML=girisEkrani();$('#altNav').innerHTML='';$('#perdeKap').innerHTML='';PERDE=null;document.body.classList.remove('kilit');return}
  if(!EKRAN[T])T='siparis';
  const ae=document.activeElement,odak=ae&&ae.dataset?ae.dataset.k:null;
  const skIc=$('.sk-ic'),skrol=skIc?skIc.scrollTop:0;
  if(T==='ekip'&&ONCEKI_T!=='ekip'&&BEN){YENI_ESIK=S.okundu[BEN]||0;S.okundu[BEN]=Date.now();kaydet()}
  ONCEKI_T=T;
  const n=okunmamis(),roz=k=>k==='ekip'&&n?`<span class="rozet">${n}</span>`:'';
  $('#markaAd').textContent=(S.ayar.isletme||'Nur Anne').replace(/\s*ev yemekleri\s*$/i,'')||'Nur Anne';
  const f=haftaFark(BU_HAFTA,W);
  $('#hafta').innerHTML=`<button class="yuv" data-act="hafta" data-n="-1" aria-label="Önceki hafta">‹</button><button class="hafta-yazi" data-act="hafta" data-n="0" title="Bu haftaya dön"><b>${haftaKisa(W)}</b><small class="${f?'baska':''}">${f===0?'bu hafta':f===1?'gelecek hafta':f===-1?'geçen hafta':f>0?f+' hafta sonra':-f+' hafta önce'}</small></button><button class="yuv" data-act="hafta" data-n="1" aria-label="Sonraki hafta">›</button>`;
  const koyu=document.documentElement.dataset.tema==='koyu';
  $('#temaBtn').innerHTML=koyu?IK.gunes:IK.ay;$('#temaBtn').setAttribute('aria-label',koyu?'Açık moda geç':'Koyu moda geç');
  $('#benBtn').innerHTML=BEN?`${avatar(BEN)}<span class="ben-ad">${esc(kisi(BEN).ad)}</span>${IK.hamburger}<span class="daha-yazi">Daha</span>`:IK.hamburger;
  const aktifSekme=ANA.includes(T)?T:null;
  $('#sekmeler').innerHTML=ANA.map(k=>`<button data-act="sekme" data-tab="${k}" aria-current="${k===aktifSekme?'page':'false'}">${SEKME_AD[k]}${roz(k)}</button>`).join('');
  $('#altNav').innerHTML=ANA.map(k=>`<button data-act="sekme" data-tab="${k}" aria-current="${k===aktifSekme?'page':'false'}"><span class="ik"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${SEKME_IK[k]}</svg></span>${SEKME_AD[k]}${roz(k)}</button>`).join('');
  const shv=$('#sohbetMetin')?$('#sohbetMetin').value:'';
  $('#ekran').innerHTML=EKRAN[T]();
  if(T==='ekip'){const m=$('#sohbetMetin');if(m)m.value=shv;const l=$('#sohbetListe');if(l)l.scrollTop=l.scrollHeight;if(SH.durum==='hazir')localStorage.setItem(SOHBET_GORDU,Date.now())}
  $('#perdeKap').innerHTML=PERDE&&PENCERE[PERDE.t]?PENCERE[PERDE.t]():'';
  document.body.classList.toggle('kilit',!!PERDE);
  document.title=(n?`(${n}) `:'')+'Nur Anne Ev Yemekleri';
  const yeniIc=$('.sk-ic');if(yeniIc&&skrol)yeniIc.scrollTop=skrol;
  if(odak){const el=document.querySelector(`[data-k="${CSS.escape(odak)}"]`);if(el)el.focus({preventScroll:true})}
}
function perdeAc(t,ek={}){PERDE=Object.assign({t},ek);render()}
const TIK={
  sekme:b=>{T=b.dataset.tab;if(ANA.includes(T))ONCEKI_ANA=T;PERDE=null;history.replaceState(null,'','#'+T);render();window.scrollTo({top:0})},
  geri:()=>{T=ONCEKI_ANA||'siparis';history.replaceState(null,'','#'+T);render();window.scrollTo({top:0})},
  perde:b=>perdeAc(b.dataset.v,{g:+b.dataset.g,id:b.dataset.id}),
  perdeKapat:()=>{PERDE=null;render()},
  perdeDis:(b,e)=>{if(e.target===b&&BEN){PERDE=null;render()}},
  benSec:b=>{BEN=b.dataset.id;localStorage.setItem(BEN_ANAHTAR,BEN);ONCEKI_T=null;if(!location.hash){T=kisi(BEN).ilk||T;ONCEKI_ANA=T}
    PERDE=localStorage.getItem(TUR_ANAHTAR)?null:{t:'tur'};localStorage.setItem(TUR_ANAHTAR,'1');render();toast(`Merhaba ${kisi(BEN).ad} 👋`)},
  tema:()=>{localStorage.setItem(TEMA_ANAHTAR,koyuMu()?'acik':'koyu');temaUygula();render()},
  hafta:b=>{const n=+b.dataset.n;W=n===0?BU_HAFTA:gunEkle(W,7*n);G=varsayilanGun();render()},
  haftaGit:b=>{W=b.dataset.wk;G=varsayilanGun();render();window.scrollTo({top:0})},
  gun:b=>{G=+b.dataset.g;render()},
  bolum:b=>{MB=b.dataset.v;render()},
  cikis:()=>{BEN=null;localStorage.removeItem(BEN_ANAHTAR);PERDE=null;render()},
  ebolum:b=>{EB=b.dataset.v;render()},
  stokDurum:b=>{const x=(S.stok||[]).find(y=>y.id===b.dataset.id);if(!x)return;x.d=b.dataset.v;
    if(x.d!=='var'&&!acikTalep(x.ad)){S.eksikler.push({id:uid(),metin:x.ad,kim:BEN,alacak:'',t:Date.now(),tamam:false});kayit('eksik',`${x.d==='yok'?'Bitti':'Azaldı'}: ${x.ad}`);toast(`${x.ad} alınacaklara eklendi 🛒`)}
    kaydet();render()},
  stokEkle:()=>{const el=$('#stokMetin'),m=el.value.trim();if(!m){el.focus();return}if((S.stok||[]).some(x=>kucukHarf(x.ad)===kucukHarf(m))){toast('Bu zaten listede');return}(S.stok||(S.stok=[])).push({id:uid(),ad:m,d:'var'});kaydet();render();$('#stokMetin').focus()},
  sohbetGonder:()=>sohbetGonder(),
  sohbetKatil:()=>sohbetKatil(),
  sohbetTekrar:()=>{SB=null;sohbetBaslat()},
  teslimEt:b=>{const k=b.dataset.tk;if(S.teslim[k])delete S.teslim[k];else{S.teslim[k]=Date.now();const[,gi,id]=k.split('|');const d=S.dukkanlar.find(x=>x.id===id);if(d){kayit('teslim',`${d.ad}: ${GUN[+gi]} yemeği teslim edildi`,{dukkan:id});toast(`${d.ad}: teslim edildi 🚚`)}}kaydet();render()},
  adetArti:b=>{const d=S.dukkanlar.find(x=>x.id===b.dataset.id),t=+b.dataset.t;const g=sip(W,d).g[G];sipYaz(W,d,G,t,g[t]+ +b.dataset.n);adetKaydi(d);render()},
  kapali:()=>{PERDE=null;const k=`${W}|${G}`;if(S.kapali[k])delete S.kapali[k];else{S.kapali[k]=true;kayit('onemli',`${GUN[G]} ${gunTarih(W,G)} kapalıyız (tatil)`)}kaydet();render()},
  otomatik:()=>{if(!confirm('Bu haftanın menüsü kurallara göre yeniden karıştırılsın mı?'))return;S.menuler[W]={gunler:otomatikHafta(W),kaynak:'Otomatik'};kayit('menu',`${haftaEtiket(W)} menüsü yeniden karıştırıldı`);kaydet();PERDE=null;render();toast('Yeni menü hazır 🎲')},
  menuKopya:()=>{if(!confirm('Geçen haftanın menüsü bu haftaya kopyalansın mı?'))return;S.menuler[W]={gunler:kopya(menuAl(gunEkle(W,-7)).gunler),kaynak:'Geçen haftadan'};kaydet();PERDE=null;render();toast('Menü kopyalandı')},
  hazirMenu:b=>{const i=+b.dataset.i;if(!confirm('Bu haftanın menüsü seçtiğin hazır menüyle değişsin mi?'))return;S.menuler[W]={gunler:sablonHafta(i),kaynak:`Hazır menü ${i+1}`};kaydet();PERDE=null;render();toast('Hazır menü yüklendi')},
  mesajMenu:()=>paylas(mesajMenu(W)),
  mesajAdet:()=>paylas(mesajAdet(W,G)),
  yazdirMenu:()=>yazdirMenu(),
  yazdirEtiket:()=>yazdirEtiket(),
  sipSifirla:()=>{if(!confirm('Bu haftanın adetleri dükkanların her günkü adedine dönsün mü?'))return;delete S.siparis[W];PERDE=null;kaydet();render()},
  kapsam:b=>{KAPSAM=b.dataset.v;render()},
  alisKopya:()=>{const bas=KAPSAM==='gun'?`${GUN[G]} ${gunTarih(W,G)}`:haftaEtiket(W);paylas(`🛒 Alışveriş listesi · ${bas}\n`+alisListesi().map(([ad,g])=>`• ${ad}: ${miktar(g,F[ad]&&F[ad].birim)}`).join('\n'),'Liste kopyalandı')},
  alisEksik:()=>{const acik=S.eksikler.filter(e=>!e.tamam).map(e=>kucuk(e.metin));let n=0;
    for(const[ad,g]of alisListesi()){if(acik.some(m=>m.startsWith(kucuk(ad))))continue;S.eksikler.push({id:uid(),metin:`${ad} ${miktar(g,F[ad]&&F[ad].birim)}`,kim:BEN,alacak:'',t:Date.now(),tamam:false});n++}
    if(n)kayit('eksik',`Alışveriş listesinden ${n} malzeme alınacaklara eklendi`);kaydet();render();toast(n?`${n} malzeme Ekip → Alınacaklar'a eklendi`:'Hepsi zaten listede')},
  odendi:b=>{const d=S.dukkanlar.find(x=>x.id===b.dataset.id);const h=haftaHesap(W,d),dv=devreden(W,d);(S.odeme[W]||={})[d.id]={tutar:Math.max(0,h.tutar+dv),tarih:anahtar(new Date())};kayit('para',`${d.ad} hesabı kapattı: ${tl(h.tutar+dv)}`,{dukkan:d.id});PERDE=null;kaydet();render();toast(`${d.ad}: ödeme kaydedildi 💰`)},
  hesapGonder:b=>{const d=S.dukkanlar.find(x=>x.id===b.dataset.id);const m=mesajHesap(W,d);if(d.tel)window.open(waLink(d.tel,m),'_blank','noopener');else paylas(m,'Hesap kopyalandı. Dükkana telefon eklersen WhatsApp doğrudan açılır.')},
  dkEkle:()=>{gecmisiDondur();const id='d'+uid();S.dukkanlar.push({id,ad:'Yeni dükkan',yetkili:'',tel:'',adres:'',sira:S.dukkanlar.length+1,n:1,d:0,baslangic:W<BU_HAFTA?BU_HAFTA:W});kaydet();perdeAc('dukkan',{id});const el=$(`[data-k="dk-${id}-ad"]`);if(el){el.focus();el.select()}},
  dkSil:b=>{const d=S.dukkanlar.find(x=>x.id===b.dataset.id);if(!confirm(`${d.ad} silinsin mi? Geçmiş hesabı da listeden kalkar.`))return;S.dukkanlar=S.dukkanlar.filter(x=>x!==d);PERDE=null;kaydet();render()},
  ornekSil:()=>{if(!confirm('Örnek dükkanlar, siparişler ve ödemeler silinsin mi? Menüler ve yemekler kalır.'))return;S.dukkanlar=[];S.siparis={};S.odeme={};S.teslim={};S.ornek=false;S.ayar.baslangic=BU_HAFTA;kaydet();render()},
  ornekKapat:()=>{S.ornek=false;kaydet();render()},
  yDuzenle:b=>{DUZENLE=DUZENLE===b.dataset.id?null:b.dataset.id;render()},
  ySakla:b=>{
    const kap=b.closest('[data-duz]'),q=n=>kap.querySelector(`[name="${n}"]`);
    const malz={};q('malz').value.split(/\n|,|;/).forEach(l=>{const m=l.trim().match(/^(.+?)\s+(\d+(?:[.,]\d+)?)\s*(g|gr|ml)?$/i);if(m)malz[m[1].trim()]=parseFloat(m[2].replace(',','.'))});
    const menu=[q('mN').checked&&'normal',q('mD').checked&&'diyet'].filter(Boolean);
    const v={ad:q('ad').value.trim(),tur:q('tur').value,mevsim:q('mevsim').value,kcal:+q('kcal').value||0,protein_g:+q('protein_g').value||0,menu:menu.length?menu:['normal'],malz,tarif:q('tarif').value.trim()};
    if(!v.ad){toast('Yemek adı boş olamaz');return}
    const id=b.dataset.id;
    if(id==='__yeni')S.yemekEk.push(Object.assign({id:'y_'+uid(),etiket:[]},v));
    else{const ek=S.yemekEk.find(x=>x.id===id);if(ek)Object.assign(ek,v);else S.yemekDuz[id]=v}
    DUZENLE=null;kaydet();render();toast('Yemek kaydedildi')},
  ySil:b=>{if(!confirm('Bu yemek silinsin mi?'))return;S.yemekEk=S.yemekEk.filter(x=>x.id!==b.dataset.id);DUZENLE=null;kaydet();render()},
  yGeri:b=>{delete S.yemekDuz[b.dataset.id];DUZENLE=null;kaydet();render()},
  disaAktar:()=>yedekVer(),
  sifirla:()=>{if(!confirm('Her şey silinip örnek verilerle baştan açılsın mı? Önce yedek almanı öneririm.'))return;localStorage.removeItem(ANAHTAR);S=ornekVeri();kaydet();W=BU_HAFTA;G=varsayilanGun();T='siparis';render()},
  haberTur:b=>{const v=$('#haberMetin')?$('#haberMetin').value:'';HABER_TUR=b.dataset.v;render();$('#haberMetin').value=v},
  haberGonder:b=>{const m=$('#haberMetin').value.trim();if(!m){toast('Önce bir şey yaz');$('#haberMetin').focus();return}
    const dk=$('#haberDukkan').value;kayit(HABER_TUR,m,dk?{dukkan:dk}:{});kaydet();
    if(b.dataset.wa)window.open(waLink('',`${kisi(BEN).ad}: ${m}`),'_blank','noopener');
    HABER_TUR='haber';render();toast('Ekip defterine yazıldı')},
  eksikEkle:()=>{const el=$('#eksikMetin'),m=el.value.trim();if(!m){el.focus();return}
    S.eksikler.push({id:uid(),metin:m,kim:BEN,alacak:'',t:Date.now(),tamam:false});kayit('eksik','Eksik: '+m);kaydet();render();$('#eksikMetin').focus()},
  eksikSil:b=>{S.eksikler=S.eksikler.filter(e=>e.id!==b.dataset.id);kaydet();render()},
  eksikKopya:()=>{const l=S.eksikler.filter(e=>!e.tamam);if(!l.length){toast('Eksik yok');return}paylas('🛒 Alınacaklar\n'+l.map(e=>`• ${e.metin}${e.alacak?' ('+kisi(e.alacak).ad+')':''}`).join('\n'),'Liste kopyalandı')},
  ekipEkle:()=>{const renk=['#B5452A','#3F6A8A','#6B4E8A','#4A6670','#8A4F6B'][S.ekip.length%5];const id='k'+uid();S.ekip.push({id,ad:'Yeni kişi',rol:'Dağıtım',renk,ilk:'siparis'});kaydet();render();const el=$(`[data-k="ek-${id}-ad"]`);if(el){el.focus();el.select()}},
  ekipSil:b=>{if(S.ekip.length<=1){toast('En az bir kişi kalmalı');return}const k=kisi(b.dataset.id);if(!confirm(`${k.ad} ekipten çıkarılsın mı? Eski kayıtları kalır.`))return;S.ekip=S.ekip.filter(x=>x.id!==k.id);if(BEN===k.id){BEN=null;localStorage.removeItem(BEN_ANAHTAR);PERDE={t:'kim'}}kaydet();render()}
};
function adetKaydi(d){const g=sip(W,d).g[G];kayitBirlesik(`adet|${W}|${d.id}|${G}`,'adet',`${d.ad} · ${GUN[G]} ${gunTarih(W,G)}: ${g[0]} normal, ${g[1]} diyet`,{dukkan:d.id});kaydet()}
/* Yedek: telefonda paylaş menüsüyle "Dosyalar'a kaydet" ya da WhatsApp; bilgisayarda indirir */
async function yedekVer(){
  const ad=`nur-anne-yedek-${anahtar(new Date())}.json`,veri=JSON.stringify(S,null,1);
  if(DOKUNMATIK&&navigator.canShare){try{const f=new File([veri],ad,{type:'application/json'});if(navigator.canShare({files:[f]})){await navigator.share({files:[f],title:ad});toast('Yedek hazır');return}}catch(e){if(e&&e.name==='AbortError')return}}
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([veri],{type:'application/json'}));a.download=ad;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),2000);toast('Yedek indirildi');
}
const DEG={
  menuSec:el=>{const m=menuAl(W),g=m.gunler[+el.dataset.g],tip=el.dataset.tip,s=el.dataset.slot,v=el.value||null;
    if(s==='corba'||s==='salata')g[s]=v;else if(s==='ekstra'){const e=(g[tip].ekstra||[]).slice();e[+el.dataset.i]=v;g[tip].ekstra=e.filter(Boolean)}else g[tip][s]=v;
    m.kaynak='Düzenlendi';kayitBirlesik(`menu|${W}|${el.dataset.g}`,'menu',`${GUN[+el.dataset.g]} ${gunTarih(W,+el.dataset.g)} menüsü değişti: ${TUR_AD[s]} → ${v?yemekAd(v):'yok'}`);kaydet();render()},
  adet:el=>{const d=S.dukkanlar.find(x=>x.id===el.dataset.id);sipYaz(W,d,+el.dataset.g,+el.dataset.t,el.value);adetKaydi(d)},
  odeme:el=>{const id=el.dataset.id,d=S.dukkanlar.find(x=>x.id===id),v=Math.max(0,+el.value||0);(S.odeme[W]||={})[id]={tutar:v,tarih:anahtar(new Date())};
    kayitBirlesik(`odeme|${W}|${id}`,'para',`${d.ad}: ${tl(v)} ödeme girildi (${haftaKisa(W)})`,{dukkan:id});kaydet();render()},
  numune:el=>{S.numune[el.dataset.nk]=el.checked;if(el.checked){const gi=+el.dataset.nk.split('|')[1];kayit('teslim',`${GUN[gi]} şahit numuneleri ayrıldı`)}kaydet();render()},
  teslim:el=>{const k=el.dataset.tk;if(el.checked){S.teslim[k]=Date.now();const[,gi,id]=k.split('|');const d=S.dukkanlar.find(x=>x.id===id);if(d)kayit('teslim',`${d.ad}: ${GUN[+gi]} yemeği teslim edildi`,{dukkan:id})}else delete S.teslim[k];kaydet();render()},
  sicaklik:el=>{const nk=el.dataset.nk,gi=+nk.split('|')[1];if(el.value===''){delete S.sicaklik[nk];kaydet();render();return}const v=+el.value;S.sicaklik[nk]=v;
    kayitBirlesik(`sic|${nk}`,v<65?'onemli':'teslim',`${GUN[gi]} çıkış sıcaklığı ${v}°C${v<65?' (65°C altı!)':''}`);kaydet();render()},
  artan:el=>{const nk=el.dataset.nk;if(el.value==='')delete S.artan[nk];else S.artan[nk]=Math.max(0,Math.round(+el.value||0));kaydet();render()},
  dkFatura:el=>{const d=S.dukkanlar.find(x=>x.id===el.dataset.id);d.fatura=el.checked;kaydet()},
  eksikTik:el=>{const e=S.eksikler.find(x=>x.id===el.dataset.id);e.tamam=el.checked;e.tamamT=el.checked?Date.now():null;if(el.checked){const x=(S.stok||[]).find(y=>kucukHarf(y.ad)===kucukHarf(e.metin));if(x)x.d='var'}if(el.checked)kayit('eksik','Alındı: '+e.metin);kaydet();render()},
  eksikKim:el=>{const e=S.eksikler.find(x=>x.id===el.dataset.id);e.alacak=el.value;if(el.value)kayitBirlesik('eksikKim|'+e.id,'eksik',`${e.metin} → ${kisi(el.value).ad} alacak`);kaydet();render()},
  ekipAlan:el=>{const k=S.ekip.find(x=>x.id===el.dataset.id);k[el.dataset.alan]=el.value;kaydet();if(el.tagName==='SELECT')render()},
  rehber:el=>{S.rehber[el.dataset.i]=el.checked;kaydet();render()},
  /* Penceredeki yazı alanları kaydedilir ama sayfa yeniden çizilmez: telefonda klavye kapanıp açılmasın. Pencere kapanınca çizilir. */
  dkAlan:el=>{const d=S.dukkanlar.find(x=>x.id===el.dataset.id),k=el.dataset.alan;if(['n','d','ozelN','ozelD'].includes(k))gecmisiDondur();d[k]=el.type==='number'?(el.value===''?'':+el.value):el.value.trim();if(k==='n'||k==='d')kayitBirlesik(`dk|${d.id}`,'haber',`${d.ad}: artık her gün ${+d.n||0} normal, ${+d.d||0} diyet`,{dukkan:d.id});kaydet()},
  ayarAlan:el=>{const k=el.dataset.alan;if(['fiyatN','fiyatD'].includes(k))gecmisiDondur();if(k==='baslangic'&&el.value)S.ayar.baslangic=anahtar(pazartesi(tarih(el.value)));else S.ayar[k]=el.type==='number'?(+el.value||0):el.value;kaydet()},
  malzFiyat:el=>{if(el.value==='')delete S.fiyatlar[el.dataset.ad];else S.fiyatlar[el.dataset.ad]=+el.value;kaydet()},
  iceAktar:el=>{const f=el.files&&el.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{const o=JSON.parse(r.result);if(!o||!o.ayar||!Array.isArray(o.dukkanlar))throw 0;if(!confirm('Yedek yüklensin mi? Şu anki bilgiler bununla değişir.'))return;const b=bosDurum();S=Object.assign(b,o,{ayar:Object.assign(b.ayar,o.ayar)});kaydet();render();toast('Yedek yüklendi')}catch(e){toast('Bu dosya geçerli bir yedek değil')}};r.readAsText(f)}
};
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b)return;if(b.matches('input,select,textarea'))return;const f=TIK[b.dataset.act];if(f){e.preventDefault();f(b,e)}});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='eksikMetin'){e.preventDefault();TIK.eksikEkle()}if(e.key==='Enter'&&e.target.id==='stokMetin'){e.preventDefault();TIK.stokEkle()}if(e.key==='Enter'&&!e.shiftKey&&e.target.id==='sohbetMetin'){e.preventDefault();sohbetGonder()}if(e.key==='Enter'&&e.target.id==='sohbetSifre'){e.preventDefault();sohbetKatil()}if(e.key==='Escape'&&PERDE&&BEN){PERDE=null;render()}});
document.addEventListener('change',e=>{const el=e.target.closest('[data-act]');if(!el)return;if(el.dataset.act==='adet'){render();return}const f=DEG[el.dataset.act];if(f)f(el)});
document.addEventListener('input',e=>{const el=e.target;if(el.dataset&&el.dataset.act==='adet')DEG.adet(el)});
matchMedia('(prefers-color-scheme: dark)').addEventListener('change',()=>{temaUygula();render()});
window.addEventListener('afterprint',()=>{$('#baski').innerHTML=''});
document.addEventListener('submit',e=>{if(e.target.id==='girisForm'){e.preventDefault();girisYap()}});
baslat();
render();
if(BEN)sohbetBaslat();
