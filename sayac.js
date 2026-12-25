// Ziyaret sayacı (GoatCounter: asu-eob). Yalnızca sayfa ve düğme adları sayılır; yazılan ad, kod ve fikirler gönderilmez.
{
const ad=(location.pathname.split('/').pop()||'index.html').replace('.html','');
const olay=(yol,baslik)=>{try{window.goatcounter?.count?.({path:yol,title:baslik||yol,event:true})}catch(e){}};
window.olay=olay;
if(location.hostname==='hasanyasar8086-wq.github.io'){
 window.goatcounter={path:()=>({index:'/ogrenci-bilgi/',cnc:'/ogrenci-bilgi/cnc',devre:'/ogrenci-bilgi/devre'}[ad]||location.pathname),title:document.title};
 const s=document.createElement('script');s.async=true;s.src='https://gc.zgo.at/count.js';s.dataset.goatcounter='https://asu-eob.goatcounter.com/count';document.head.append(s);
}
// Düğmeler: [seçici, olay adı]
const D=[['#c-m1','sinif-mekatronik-1'],['#c-m2','sinif-mekatronik-2'],['#c-e1','sinif-elektronik-1'],['#c-e2','sinif-elektronik-2'],['#fikir,#f-alt','fikir-formu-ac'],['#f-ma,#f-gm,#f-ko','fikir-gonder-dugmesi'],['#ics','takvime-ekle'],['#bcal button,#ncal','sinava-calis-ac'],['.ks summary','cozum-ac'],['#cvl a','cevap-anahtari-ac'],['#qo button','soru-cevapla'],['#cal',ad+'-calistir'],['#bel',ad+'-belge-ac'],['dialog a[download]',ad+'-belge-indir'],['#b-py',ad+'-belge-paylas']];
addEventListener('click',e=>{const t=e.target.closest?.('a,button,summary');if(!t)return;const d=D.find(x=>t.matches(x[0]));if(d)olay(d[1])},true);
}
