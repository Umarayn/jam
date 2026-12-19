const URL_='https://nernkisjlyandaetdhyb.supabase.co',KEY='sb_publishable_ee6u4QzFapxoOb-UdBWmDA_0gpP-WJz';
const media=p=>URL_+'/storage/v1/object/public/jam/'+encodeURIComponent(p);
const LATAR=[['latar/video-masjid2.mp4','Video Masjid Baru (tanpa suara)','latar/video-masjid.jpg'],['','Masjid Senja','bg.svg'],['latar/pola-bintang.svg','Pola Bintang'],['latar/mihrab.svg','Mihrab Emas'],['latar/malam.svg','Malam Hilal'],['latar/fajar.svg','Fajar Subuh'],['latar/lentera.svg','Lentera'],['latar/navy-elegan.svg','Navy Elegan'],['latar/khatam-emas.svg','Khatam Emas'],['latar/girih.svg','Girih'],['latar/arabesque.svg','Arabesque'],['latar/kisi-maroko.svg','Kisi Maroko'],['latar/anyaman.svg','Anyaman Emas'],['latar/navy-polos.svg','Navy Polos'],['latar/putih-polos.svg','Putih Polos'],['latar/putih-bintang.svg','Putih Bintang'],['latar/putih-arabesque.svg','Putih Arabesque'],['latar/putih-girih.svg','Putih Girih']];
const gambar=v=>v.startsWith('latar/')?v+'?v=20':media(v);
const galeri=()=>'<b>Pilih latar layar TV</b><div class="galeri">'+LATAR.map(([v,n,f])=>`<label><input type="radio" name="latar" value="${v}" ${S.bg===v?'checked':''}><img alt="" src="${f||gambar(v)}"><span>${n}</span></label>`).join('')+'</div><p class="note">Ketuk gambar, lalu tekan Simpan Pengaturan.</p>';
const MUTIARA=[
['Ayat Al-Qur’an','Ingatlah, hanya dengan mengingat Allah hati menjadi tenteram.','QS. Ar-Ra’d: 28'],
['Hadits Pilihan','Senyummu di hadapan saudaramu adalah sedekah bagimu.','HR. Tirmidzi no. 1956'],
['Ayat Al-Qur’an','Allah telah menghalalkan jual beli dan mengharamkan riba.','QS. Al-Baqarah: 275'],
['Hadits Pilihan','Bacalah Al-Qur’an, karena ia akan datang pada hari kiamat memberi syafaat bagi pembacanya.','HR. Muslim no. 804'],
['Ayat Al-Qur’an','Wahai orang-orang yang beriman, mohonlah pertolongan dengan sabar dan shalat.','QS. Al-Baqarah: 153'],
['Hadits Pilihan','Shalat berjamaah lebih utama 27 derajat daripada shalat sendirian.','HR. Bukhari & Muslim'],
['Hadits Pilihan','Sebaik-baik kalian adalah yang belajar Al-Qur’an dan mengajarkannya.','HR. Bukhari no. 5027'],
['Hadits Pilihan','Siapa yang membangun masjid karena Allah, Allah bangunkan baginya rumah di surga.','HR. Bukhari & Muslim'],
['Hadits Pilihan','Bersuci itu separuh dari iman. Yuk, jaga kebersihan masjid kita.','HR. Muslim no. 223']];
const api=(path,body)=>fetch(URL_+path,{method:body?'POST':'GET',cache:'no-store',headers:{apikey:KEY,'Content-Type':'application/json'},body:body&&JSON.stringify(body)}).then(async r=>{if(!r.ok)throw Object.assign(new Error((await r.json().catch(()=>({}))).error||'server'),{});return r.json()});
const PESAN={salah:'PIN salah',terkunci:'Terlalu banyak percobaan. Coba lagi 15 menit.',format:'Format tidak didukung',data_tidak_valid:'Data tidak valid'};
let pin='';try{pin=localStorage.getItem('jam_pin')||''}catch{}
function mintaPin(){return $('#pin').value.trim()||pin}
const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const P=['Subuh','Dzuhur','Ashar','Maghrib','Isya'],ALL=['Imsak','Subuh','Terbit','Dzuhur','Ashar','Maghrib','Isya'];
const CITY={Makassar:[-5.1477,119.4327,8],Maros:[-5.006,119.573,8],Gowa:[-5.21,119.45,8],Parepare:[-4.01,119.62,8],Jakarta:[-6.2,106.82,7],Bandung:[-6.91,107.61,7],Surabaya:[-7.25,112.75,7],Balikpapan:[-1.24,116.83,8],Jayapura:[-2.53,140.72,9]};
const DEF={nama:'Masjid Umarayn',alamat:'Berdaya dengan Muamalah',kota:'Makassar',hijri:0,
iq:{Subuh:30,Dzuhur:18,Ashar:18,Maghrib:13,Isya:18},kor:Object.fromEntries(ALL.map(n=>[n,0])),khutbah:30,shalat:10,
bg:'',gayaTv:'islami',tema:0,showJumat:true,jumatSelalu:false,jumat:{tgl:'2026-12-11',khatib:'Ust. Dr. Arfan Arifuddin, M.Ag.',imam:'Ust. Fuad Khairi',muadzin:'Akh Abdurrahman bin Arifin Lihawa'},showKas:true,saldo:848650,masuk:497000,keluar:0,showMajelis:true,majelis:'',showInfo:false,info:'',showMutiara:true,foto1:'',foto2:'',foto3:'',foto4:'',foto5:'',foto6:'',
run:['Masjid Umarayn Makassar — Jalan Inspeksi PAM Nipa-nipa','Mohon luruskan dan rapatkan shaf, serta nonaktifkan HP.','','','','','','','',''],aktif:0,
tidur:false,tidurMulai:'22:00',tidurSelesai:'03:30',suara:'beep',adzan:'',
mur:Object.fromEntries(P.map(n=>[n,{on:false,menit:10,file:''}])),
infaq:true,judul:'INFAQ PEMBANGUNAN MASJID UMARAYN',jeda:60,lama:15,rek:'',an:'',rek2:'',an2:'',qris:''};
let S=structuredClone(DEF),ready=false,page='';

/* ---- jadwal sholat (metode Kemenag: Subuh 20°, Isya 18°, ihtiyat 2 menit) ---- */
function jadwal(d){const [lat,lon,tz]=CITY[S.kota]||CITY.Makassar,R=Math.PI/180;
 const jd=Date.UTC(d.y,d.m-1,d.d)/864e5+2440587.5+.5-lon/360,n=jd-2451545;
 const g=(357.529+.98560028*n)*R,q=280.459+.98564736*n,L=(q+1.915*Math.sin(g)+.02*Math.sin(2*g))*R,e=(23.439-36e-8*n)*R;
 let ra=Math.atan2(Math.cos(e)*Math.sin(L),Math.cos(L))/R/15,eq=((q/15-ra)%24+36)%24-12;
 const dec=Math.asin(Math.sin(e)*Math.sin(L)),noon=12+tz-lon/15-eq;
 const h=a=>Math.acos((Math.sin(a*R)-Math.sin(lat*R)*Math.sin(dec))/(Math.cos(lat*R)*Math.cos(dec)))/R/15;
 const ashar=Math.atan(1/(1+Math.tan(Math.abs(lat*R-dec))))/R;
 const min=x=>x*60,T={Subuh:Math.ceil(min(noon-h(-20)))+2,Terbit:Math.floor(min(noon-h(-.833)))-2,Dzuhur:Math.ceil(min(noon))+2,Ashar:Math.ceil(min(noon+h(ashar)))+2,Maghrib:Math.ceil(min(noon+h(-.833)))+2,Isya:Math.ceil(min(noon+h(-18)))+2};
 T.Imsak=T.Subuh-10;for(const k in T)T[k]+=+S.kor[k]||0;return T}
const hm=m=>String(Math.floor(m/60)%24).padStart(2,'0')+':'+String(Math.floor(m%60)).padStart(2,'0');
const rp=n=>'Rp '+Math.round(n||0).toLocaleString('id-ID');
function now(){const tz=(CITY[S.kota]||CITY.Makassar)[2],t=new Date((window.__now||Date.now())+tz*36e5);
 return{y:t.getUTCFullYear(),m:t.getUTCMonth()+1,d:t.getUTCDate(),dow:t.getUTCDay(),s:t.getUTCHours()*3600+t.getUTCMinutes()*60+t.getUTCSeconds(),date:t}}

/* ---- kalender Hijriah ---- */
const HB=['Muharram','Safar','Rabiul Awal','Rabiul Akhir','Jumadil Awal','Jumadil Akhir','Rajab',"Sya'ban",'Ramadhan','Syawal','Dzulqaidah','Dzulhijjah'];
function hijriah(hari){let s=20473,m=8-1,y=1447;for(const L of [29,30,29,30,29,29,30,29,30,30,29,30,30,29,30,29,30,29,29,30,29,30,29,30,30,29,30,30,29,30,29,30,29,29,30,29,30,29,30,30,29,30,30,30,29,29,30,29,29,30,30,29,30,30,29,30,30,29,29,30,29,29,30,29,30,30,29,30,30,29,30,29,30,29,29,30,29,30,29,30,30,29,30,30,29,30,29,30,29,29,30,29,30,30,29,30,29,30,30,29,30,29,29,30,29,30,29,30,29,30,30,30,29,30,29,29,30,29,29,30,29,30,30,30,30,29,30,29,29,30,29,29,30,29,30,30,30,29,30,30,29,29,30,29,29,30,29,30,30,29,30,30,29,30,29,30,29,29,30,29,30,29,30,30,29,30,29,30,29,30,30,29,29,30,29,30,29,30,30,29,30,29,30,30]){if(hari<s+L)break;s+=L;if(++m===12){m=0;y++}}return{d:hari-s+1,b:HB[m],y}}
const HARI=['Ahad','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'];
const BLN=['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];

/* ---- suara ---- */
let ctx,playing='';const au=$('#au');
function beep(){if(!ctx)return;for(let i=0;i<5;i++){const o=ctx.createOscillator(),g=ctx.createGain();o.frequency.value=880;g.gain.value=.3;o.connect(g).connect(ctx.destination);o.start(ctx.currentTime+i*.675);o.stop(ctx.currentTime+i*.675+.3)}}
function play(key,id){if(playing===key)return;playing=key;au.src=media(id);au.play().catch(()=>{})}
function stop(){if(playing){au.pause();playing=''}}
$('#unlock').onclick=()=>{ctx=new AudioContext;ctx.resume();au.play().catch(()=>{});$('#unlock').hidden=true;document.documentElement.requestFullscreen?.().catch(()=>{})};

/* ---- layar TV ---- */
function skala(){const w=innerWidth,h=innerHeight,k=Math.min(w/1280,h/720),tv=$('#tv');tv.style.width=w/k+'px';tv.style.height=h/k+'px';tv.style.transform=`scale(${k})`}
addEventListener('resize',skala);skala();{const v=$('#tvvid');['canplay','loadeddata','pause','stalled','waiting','ended'].forEach(e=>v.addEventListener(e,()=>{if(!v.hidden&&v.getAttribute('src'))v.play().catch(()=>{})}))}
let beeped='',slideHtml='',overHtml='';
function set(el,html,old){if(html!==old)el.innerHTML=html;return html}
function tick(){if($('#tv').hidden)return;const t=now(),T=jadwal(t),sec=t.s,jum=t.dow===5;
 const tv=$('#tv');const kl=S.gayaTv==='klasik',BG=S.bg;tv.className='t'+(+S.tema||0)+(BG?'':' noimg')+(BG.startsWith('latar/putih')?' terang':'')+(kl?' klasik':'')+(BG.endsWith('.mp4')?' vid':'');const isV=BG.endsWith('.mp4'),vid=$('#tvvid'),bg=BG&&!isV?`url("${gambar(BG)}")`:'';vid.hidden=!isV;$('#tvtint').hidden=!isV;if(isV){if(vid.getAttribute('src')!==BG){vid.src=BG;vid.play().catch(()=>{})}else if(vid.paused)vid.play().catch(()=>{})}else if(vid.getAttribute('src')){vid.removeAttribute('src');vid.load()};if(isV){const ct=vid.currentTime;vid._n=(ct===vid._ct)?(vid._n||0)+1:0;vid._ct=ct;if(vid._n>=4){vid._n=0;vid.load();vid.play().catch(()=>{})}else if(vid.paused)vid.play().catch(()=>{})};;if(tv.dataset.bg!==bg){tv.dataset.bg=bg;tv.style.backgroundImage=bg}
 $('#nm').textContent=S.nama.toUpperCase();const own=S.nama.trim().toLowerCase()==='masjid umarayn';$('#lg').hidden=!own;$('#nm').hidden=own;$('#addr').textContent=S.alamat;$('#addr').hidden=own;
 const h=hijriah(Math.floor(+t.date/864e5)+(+S.hijri||0));
 $('#day').textContent=HARI[t.dow];$('#tgl').textContent=`${t.d} ${BLN[t.m-1]} ${t.y}`;
 const HA=['Al-Ahad','Al-Itsnain',"Ats-Tsulatsa'","Al-Arba'a'",'Al-Khamis',"Al-Jumu'ah",'As-Sabt'];$('#hb').textContent=HA[t.dow];$('#hij').textContent=`${h.d} ${h.b} ${h.y} H`;
 const c=hm(sec/60).split(':');$('#ck1').textContent=c[0];$('#ck2').textContent=c[1];$('#sep').style.opacity=sec%2?.25:1;
 [['hh',(sec/120)%360],['hmn',(sec/10)%360],['hs',(sec%60)*6]].forEach(([i,a])=>document.getElementById(i).setAttribute('transform',`rotate(${a} 100 100)`));
 const label=n=>n==='Terbit'?'Syuruq':jum&&n==='Dzuhur'?'Jumat':n;
 let nx=P.find(n=>T[n]*60>sec),left=nx?T[nx]*60-sec:T.Subuh*60+86400-sec;nx=nx||'Subuh';
 const sisa=`-${String(Math.floor(left/3600)).padStart(2,'0')}:${String(Math.floor(left/60)%60).padStart(2,'0')}:${String(left%60).padStart(2,'0')}`;
 $('#times').innerHTML=ALL.map(n=>`<div class="${n===nx?'next':''}"><span>${label(n)}</span><b>${hm(T[n])}</b><i>${n===nx?sisa:''}</i></div>`).join('');
 const r=S.run[S.aktif]||'';if($('#run').textContent!==r)$('#run').textContent=r;
 let over='',cls='',audio=false;
 for(const n of P){const d=sec-T[n]*60,fr=jum&&n==='Dzuhur',azan=180,iq=fr?+S.khutbah*60:Math.max(0,+S.iq[n]*60-azan),sh=+S.shalat*60,m=S.mur[n];
  if(m.on&&m.file&&d<0&&d>=-m.menit*60){play('m'+n,m.file);audio=true}
  if(d>=0&&d<azan+iq+sh){cls='fase';const k=t.d+n;if(beeped!==k&&d<5){beeped=k;S.suara==='adzan'&&S.adzan?0:beep()}
   if(S.suara==='adzan'&&S.adzan&&d<360){play('a'+n,S.adzan);audio=true}
   if(d<azan)over=`<div>Telah masuk waktu</div><strong class="nama">${label(n).toUpperCase()}</strong><div class="jam">${hm(T[n])}</div>${fr?'':`<div class="hitung">Iqamah dalam <b>${String(Math.floor((azan+iq-d)/60)).padStart(2,'0')}:${String((azan+iq-d)%60).padStart(2,'0')}</b></div>`}`;
   else if(fr&&d<azan+iq){over=`<div>Harap Tenang</div><strong class="segera khutbah">Khutbah Sedang<br>Berlangsung</strong><div class="stiker"><img src="latar/stiker-silent.svg?v=25" alt="Mohon silent HP"></div><div class="jam">${hm(sec/60)}</div>`}
   else if(d<azan+iq){const l=azan+iq-d;over=`<div>${fr?'Khutbah Jumat':'Menuju Waktu Iqamah '+n}</div><strong>${(String(Math.floor(l/60)).padStart(2,'0')+':'+String(l%60).padStart(2,'0')).replace(/\d/g,'<i>$&</i>')}</strong><div>Perbanyak doa di antara adzan dan iqamah</div>`}
   else if(!fr&&d<azan+iq+60){if(beeped!==k+'iq'&&d<azan+iq+5){beeped=k+'iq';beep()}
    over=`<div>${fr?'Waktu Sholat Jumat':'Waktu Iqamah '+n}</div><strong class="segera">Segera<br>Tunaikan Sholat</strong><div>Luruskan dan rapatkan shaf, nonaktifkan HP</div>`}
   else{cls='black sholat';over=`<strong class="jamsholat">${hm(sec/60)}</strong><div class="lgsh"></div>`}}}
 if(!audio)stop();
 if(!over&&S.tidur){const a=S.tidurMulai,b=S.tidurSelesai,c=hm(sec/60);if(a<=b?c>=a&&c<b:c>=a||c<b){cls='black';over=`<strong>${c}</strong>`}}
 const cyc=(+S.jeda||60)+(+S.lama||15);
 if(!over&&S.infaq&&sec%cyc>=+S.jeda){over=`<div>${esc(S.judul)}</div>${S.qris?`<img alt="QRIS" src="${media(S.qris)}">`:''}${S.rek?`<div>${esc(S.rek)}<br>a.n. ${esc(S.an)}</div>`:''}${S.rek2?`<div>${esc(S.rek2)}<br>a.n. ${esc(S.an2)}</div>`:''}`;if(!S.qris&&!S.rek)over=''}
 $('#unlock').style.visibility=cls==='black'?'hidden':'';
 const o=$('#over');o.hidden=!over;o.className='over '+cls;overHtml=set(o,over,overHtml);
 const sl=[];
 const J=S.jumat,hariIni=`${t.y}-${String(t.m).padStart(2,'0')}-${String(t.d).padStart(2,'0')}`;
 if(S.showJumat&&J.tgl>=hariIni&&(S.jumatSelalu||t.dow===4||t.dow===5)){const [y,m,d]=J.tgl.split('-');sl.push(`<h3>Petugas Sholat Jumat</h3>${+d} ${BLN[m-1]} ${y}<br>Khatib: <b>${esc(J.khatib)}</b><br>Imam: <b>${esc(J.imam)}</b><br>Muadzin / Bilal: <b>${esc(J.muadzin)}</b>`)}
 if(S.showKas)sl.push(`<h3>Laporan Keuangan Masjid</h3>Saldo awal: ${rp(S.saldo)}<br>Pemasukan: ${rp(S.masuk)}<br>Pengeluaran: ${rp(S.keluar)}<br><b>Saldo akhir: ${rp(+S.saldo+ +S.masuk-S.keluar)}</b>`);
 if(S.showMajelis&&S.majelis)sl.push(`<h3>Jadwal Kajian</h3>${esc(S.majelis)}`);
 if(S.showInfo&&S.info)sl.push(`<h3>Pengumuman</h3>${esc(S.info)}`);
 const fotos=[1,2,3,4,5,6].map(i=>S['foto'+i]).filter(Boolean);fotos.forEach(f=>sl.push({foto:f}));
 if(S.showMutiara)sl.push({mutiara:1});
 const ke=Math.floor(sec/30);let isi=sl[ke%sl.length];
 if(isi&&isi.mutiara){const [j,teks,sumber]=MUTIARA[Math.floor(ke/sl.length)%MUTIARA.length];isi=`<h3>${j}</h3>“${teks}”<br><b>${sumber}</b>`}
 const jalan=!!isi&&sec%30>=12,foto=jalan&&isi.foto&&!over,tampil=jalan&&!isi.foto;
 const bf=$('#foto');bf.hidden=!foto;if(foto){const u=media(isi.foto),im=$('#fimg');if(im.getAttribute('src')!==u)im.src=u;$('#fjam').textContent=hm(sec/60)}
 $('#fs').classList.toggle('off',!tampil);$('#fj').classList.toggle('off',!!tampil);if(tampil){const el=$('#slide'),html=isi;if(html!==slideHtml){el.innerHTML=slideHtml=html;let u=35;el.style.fontSize=u+'px';while(u>18&&el.scrollHeight>el.clientHeight+1)el.style.fontSize=(--u)+'px'}}}
setInterval(tick,1000);

/* ---- remote ---- */
const get=k=>k.split('.').reduce((o,p)=>o[p],S);
const inp=(k,l,type='text',extra='')=>`<label>${l}<input data-k="${k}" type="${type}" value="${esc(get(k))}" ${extra}></label>`;
const chk=(k,l)=>`<label><input type="checkbox" data-k="${k}" ${get(k)?'checked':''}>${l}</label>`;
const area=(k,l)=>`<label>${l}<textarea rows="3" data-k="${k}">${esc(get(k))}</textarea></label>`;
const sel=(k,l,opts)=>`<label>${l}<select data-k="${k}">${opts.map(([v,n])=>`<option value="${v}" ${String(get(k))===String(v)?'selected':''}>${n}</option>`).join('')}</select></label>`;
const file=(k,l,acc,img)=>`<label>${l}<input type="file" accept="${acc}" data-file="${k}" ></label><input type="hidden" data-k="${k}" value="${esc(get(k))}"><div class="note" data-st="${k}">${get(k)?'✅ File sudah terpasang':'Belum ada file'}</div>${img&&get(k)?`<img class="prev" alt="" src="${gambar(get(k))}">`:''}${get(k)?`<button type="button" class="ghost" data-clear="${k}">Hapus</button>`:''}`;
const box=h=>`<div class="box">${h}</div>`;
const PAGES={
utama:['🕌','Pengaturan Utama','#e8920c',()=>box(inp('nama','Nama Masjid')+inp('alamat','Alamat')+sel('kota','Kota / Kabupaten',Object.keys(CITY).map(c=>[c,c]))+sel('hijri','Koreksi tanggal Hijriah',[-2,-1,0,1,2].map(v=>[v,v>0?'+'+v:v])))
 +box('<b>Jeda dari adzan ke iqamah (menit)</b><div class="cols">'+P.map(n=>inp('iq.'+n,n,'number','min=1 max=60')).join('')+'</div>'+inp('khutbah','Lama khutbah Jumat (menit)','number')+inp('shalat','Layar gelap saat sholat (menit)','number'))
 +box('<b>Koreksi waktu (menit)</b><div class="note">Cocokkan dengan jadwal Kemenag. Contoh: 2 atau -2.</div><div class="cols">'+ALL.map(n=>inp('kor.'+n,n==='Terbit'?'Syuruq':n,'number')).join('')+'</div>')],
slide:['📢','Slideshow','#e8920c',()=>box('<b>Petugas Sholat Jumat</b>'+chk('showJumat','Tampilkan di layar')+inp('jumat.tgl','Tanggal','date')+inp('jumat.khatib','Nama Khatib')+inp('jumat.imam','Nama Imam')+inp('jumat.muadzin','Nama Muadzin / Bilal')+chk('jumatSelalu','Tampilkan setiap hari')+'<p class="note">Jika tidak dicentang, hanya tampil Kamis dan Jumat. Slide tidak tampil bila tanggalnya sudah lewat.</p>')+box(chk('showKas','Tampilkan laporan keuangan')+inp('saldo','Saldo awal (Rp)','number')+inp('masuk','Pemasukan / Jumat (Rp)','number')+inp('keluar','Pengeluaran operasional (Rp)','number'))+box(chk('showMutiara','Tampilkan ayat & hadits (bergantian)'))+box('<b>Slide foto / poster</b><p class="note">Tampil satu layar penuh di luar waktu sholat. Paling pas foto mendatar 16:9.</p>'+[1,2,3,4,5,6].map(i=>file('foto'+i,'Foto '+i,'image/*',1)).join(''))+box(chk('showMajelis','Tampilkan jadwal kajian')+area('majelis','Jadwal kajian'))+box(chk('showInfo','Tampilkan pengumuman')+area('info','Isi pengumuman'))],
run:['📜','Running Text','#ec4899',()=>'<p class="note">Simpan 10 pesan, pilih satu untuk tayang.</p>'+S.run.map((_,i)=>box(`<label><input type="radio" name="aktif" value="${i}" ${S.aktif==i?'checked':''}>Pesan ke-${i+1}</label><textarea rows="2" data-k="run.${i}">${esc(S.run[i])}</textarea>`)).join('')],
tidur:['🌙','Mode Istirahat','#38bdf8',()=>box(chk('tidur','Gelapkan layar pada jam istirahat')+inp('tidurMulai','Mulai','time')+inp('tidurSelesai','Selesai','time'))],
tema:['🎨','Tema & Latar','#a855f7',()=>box(sel('gayaTv','Gaya tampilan layar TV',[['islami','Islami (baru)'],['klasik','Klasik (lama, ilustrasi masjid)']]))+box(galeri())+box(file('bg','Atau unggah foto sendiri','image/*',1))+box(sel('tema','Tema layar TV',[[0,'Umarayn (sesuai logo)'],[1,'Hijau Zamrud'],[2,'Terang'],[3,'Hitam Neon']]))],
mur:['📖','Murottal / Tarhim','#0ea5e9',()=>'<p class="note">Unggah MP3, diputar sebelum adzan.</p>'+P.map(n=>box(chk(`mur.${n}.on`,'<b>'+n+'</b>')+inp(`mur.${n}.menit`,'Mulai berapa menit sebelum adzan','number','min=1 max=60')+file(`mur.${n}.file`,'File MP3','audio/*'))).join('')],
suara:['🔊','Pilih Suara','#14b8a6',()=>box(sel('suara','Suara masuk waktu sholat',[['beep','Pip pendek'],['adzan','Suara adzan (unggah MP3)']])+file('adzan','File adzan','audio/*'))],
infaq:['💚','Infaq & QRIS','#22c55e',()=>box(chk('infaq','Popup infaq otomatis')+inp('judul','Judul','text','maxlength=50')+inp('jeda','Jeda antar popup (detik)','number','min=30')+inp('lama','Lama tampil (detik)','number','min=5 max=60'))+box(inp('rek','Bank & nomor rekening 1')+inp('an','Atas nama 1')+inp('rek2','Bank & nomor rekening 2')+inp('an2','Atas nama 2')+file('qris','Gambar QRIS','image/*',1))]};
$('#menu').innerHTML=Object.entries(PAGES).map(([k,v])=>`<button class="menu" style="--c:${v[2]}" data-go="${k}"><b>${v[0]}</b>${v[1]}</button>`).join('');
let dirty={},busy=0;
function toast(m){const t=$('#toast');t.textContent=m;t.hidden=false;clearTimeout(t._);t._=setTimeout(()=>t.hidden=true,3500)}
function render(){$('#ptitle').textContent=PAGES[page][1];$('#form').innerHTML=PAGES[page][3]()}
function go(p){const tv=p==='tv';$('#tv').hidden=!tv;$('#remote').hidden=tv;page=PAGES[p]?p:'';$('#home').hidden=!!page;$('#page').hidden=!page;dirty={};if(page)render();if(tv){tick();navigator.wakeLock?.request('screen').catch(()=>{})}else stop();scrollTo(0,0)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b)go(b.dataset.go);const c=e.target.closest('[data-clear]');if(c){const k=c.dataset.clear;$(`[data-k="${k}"]`).value='';dirty[k]='';$(`[data-st="${k}"]`).textContent='Akan dihapus setelah disimpan';c.remove()}});
{let ex=[];$('#exit').onclick=()=>{const n=Date.now();ex=ex.filter(t=>n-t<2000);ex.push(n);if(ex.length>=3){ex=[];go('home')}}}
$('#form').addEventListener('input',e=>{const x=e.target;if(x.name==='aktif')dirty.aktif=+x.value;else if(x.name==='latar')dirty.bg=x.value;else if(x.dataset.k)dirty[x.dataset.k]=x.type==='checkbox'?x.checked:x.type==='number'?+x.value:x.value});
$('#form').addEventListener('change',async e=>{const x=e.target,k=x.dataset.file;if(!k||!x.files[0])return;const st=$(`[data-st="${k}"]`);st.textContent='Mengunggah…';busy++;
 try{const f=x.files[0];if(f.size>20971520)throw new Error('Maksimal 20 MB');const r=await api('/functions/v1/unggah',{pin:mintaPin(),type:f.type});
 const u=await fetch(r.url,{method:'PUT',headers:{'Content-Type':f.type},body:f});if(!u.ok)throw new Error('server');dirty[k]=r.path;st.textContent='✅ Terunggah. Tekan Simpan.'}catch(err){st.textContent='Gagal: '+(PESAN[err.message]||err.message);x.value=''}busy--});
$('#save').onclick=async()=>{if(!ready)return toast('Tunggu, data belum termuat');if(busy)return toast('Tunggu unggahan selesai');
 const n=structuredClone(S);for(const [k,v] of Object.entries(dirty)){const p=k.split('.'),last=p.pop();p.reduce((o,q)=>o[q],n)[last]=v}
 const p=mintaPin();if(!p)return toast('Isi PIN pengurus di halaman menu');busy++;
 try{const r=await api('/rest/v1/rpc/simpan_pengaturan',{pin:p,isi:n});if(r!=='ok')toast(PESAN[r]||r);else{pin=p;try{localStorage.setItem('jam_pin',p)}catch{}S=n;dirty={};render();toast('Tersimpan ✅ TV diperbarui dalam 15 detik')}}catch(err){toast('Gagal menyimpan. Cek internet.')}busy--};
function load(d){S={...structuredClone(DEF),...structuredClone(d)};tick()}
async function cekPin(){const p=$('#pin').value.trim(),st=$('#pinst');if(!p){st.textContent='Ketik PIN dahulu.';return}st.textContent='Memeriksa…';
 try{const r=await api('/rest/v1/rpc/periksa_pin',{pin:p});if(r==='ok'){pin=p;try{localStorage.setItem('jam_pin',p)}catch{}st.textContent='✅ PIN benar. Pilih menu di atas, ubah, lalu tekan Simpan Pengaturan.';$('#pin').blur()}else st.textContent='❌ '+(PESAN[r]||r)}
 catch{st.textContent='❌ Gagal memeriksa. Cek internet.'}}
$('#cekpin').onclick=cekPin;$('#pin').addEventListener('keydown',e=>{if(e.key==='Enter')cekPin()});
let terakhir='';
async function muat(){try{const r=await api('/rest/v1/pengaturan?select=data&id=eq.1');const d=r[0]?.data||{},j=JSON.stringify(d);
 if(j!==terakhir){terakhir=j;load(d);try{localStorage.setItem('jam',j)}catch{}if(page&&!Object.keys(dirty).length)render()}ready=true;$('#status').textContent='Tersambung'}
 catch{$('#status').textContent='Tidak ada internet, memakai data terakhir'}}
try{const d=JSON.parse(localStorage.getItem('jam'));d&&load(d)}catch{}
$('#pin').value=pin;muat();setInterval(muat,15000);
if(location.hash==='#tv')go('tv');
