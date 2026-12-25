// Menu "Buat Piagam": tiga desain A4 landscape (SVG), satu halaman per nama.
(function(){
const $ = id => document.getElementById('pg-'+id);
const x = s => String(s==null?'':s).replace(/[&<>"]/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const FONT = 'https://fonts.googleapis.com/css2?family=Great+Vibes&family=Cinzel:wght@500;700&family=Poppins:wght@400;600;800&family=EB+Garamond:wght@400;700&display=swap';
const DESAIN = { 1:'Bingkai Biru Emas', 2:'Gelombang Biru', 3:'Segitiga Modern', 4:'Biru Sekolah', 5:'Batik Biru', 6:'Merah Biru', 7:'Hijau Tosca', 8:'Hitam Emas', 9:'Heksagon Biru', 10:'Islami Hijau Emas', 11:'Gelombang Ungu', 12:'Merah Marun', 13:'Oranye Biru', 14:'Toska Elegan', 15:'Biru Emas Medali', 16:'Marmer Emas', 17:'Kotak Biru', 18:'Garis Biru Modern' };
// Desain 13-18: latar gambar di folder img-piagam. warna judul, posisi logo, posisi x tanda tangan kiri & kanan.
const GAMBAR = {
  13:{warna:'#2f3c99',logo:[130,130]},
  14:{warna:'#1f6b8f',logo:[200,130]},
  15:{warna:'#2c5b8e',logo:[210,120]},
  16:{warna:'#0a3155',logo:[300,90]},
  17:{warna:'#054b81',logo:[340,100],ttd:[500,1100]},
  18:{warna:'#262261',logo:[200,150],ttd:[510,1060]}
};
const latarData = {};
let pilih = 1, logo = '', ttd = null, siap = false, ttdPotong = '', tglRaporTerakhir = '';

const t = (cx,y,isi,size,font,warna,extra='') => `<text x="${cx}" y="${y}" text-anchor="middle" font-family="${font}" font-size="${size}" fill="${warna}" ${extra}>${x(isi)}</text>`;
const r = (a,b,w,h,f) => `<rect x="${a}" y="${b}" width="${w}" height="${h}" fill="${f}"/>`;
const p = (d,f) => `<path d="${d}" fill="${f}"/>`;
const medali = (cx,cy) => {
  let gigi=''; for(let i=0;i<24;i++){ const a=i*Math.PI/12; gigi+=`<circle cx="${cx+80*Math.cos(a)}" cy="${cy+80*Math.sin(a)}" r="13" fill="url(#pgE)"/>`; }
  return p(`M${cx-55} ${cy+45}l-45 110 38-10 24 32 38-105zM${cx+55} ${cy+45}l45 110-38-10-24 32-38-105z`,'url(#pgE)')
    + gigi + `<circle cx="${cx}" cy="${cy}" r="82" fill="url(#pgE)"/><circle cx="${cx}" cy="${cy}" r="58" fill="url(#pgE2)" stroke="#8a6a12" stroke-width="3"/>`;
};
const titik = (a,b) => { let s=''; for(let i=0;i<5;i++) for(let j=0;j<8;j++) s+=`<circle cx="${a+j*26}" cy="${b+i*26}" r="5" fill="#2b303d"/>`; return s; };

// Desain 4-9. Hiasan dijaga di tepi supaya tidak menabrak tulisan.
const segi = (cx,cy,s,f) => p('M'+[0,1,2,3,4,5].map(i=>`${cx+s*Math.cos(i*Math.PI/3)} ${cy+s*Math.sin(i*Math.PI/3)}`).join('L')+'z',f);
const garis = (x1,y1,w,h,warna,tebal) => `<rect x="${x1}" y="${y1}" width="${w}" height="${h}" fill="none" stroke="${warna}" stroke-width="${tebal}"/>`;
const EXTRA = {
  4: () => r(0,0,1600,1131,'#fff') + garis(112,78,1376,975,'#0b6fb8',6)
    + p('M18 20H455L150 148H18z','#8fd0ea') + p('M18 20L150 148H18z','#4aa8c8') + p('M1578 1108H1140L1450 978H1578z','#8fd0ea')
    + r(18,130,30,845,'#06294a') + r(1552,125,30,850,'#06294a') + p('M48 280L95 240V860L48 900z','#1487b5') + p('M1552 390L1505 350V860L1552 820z','#1487b5')
    + `<g fill="none" stroke="#e3a81c" stroke-width="6"><path d="M1208 45H1514V292M76 836V1088H374"/></g>` + medali(800,930),
  5: () => { let m=''; for(let a=22;a<215;a+=48) for(let b=22;b<1131;b+=48) m+=`<g fill="#1c3f8f"><ellipse cx="${a}" cy="${b}" rx="20" ry="7" transform="rotate(45 ${a} ${b})"/><ellipse cx="${a}" cy="${b}" rx="20" ry="7" transform="rotate(-45 ${a} ${b})"/></g>`;
    return r(0,0,1600,1131,'#10296b') + r(0,0,230,1131,'#eef2fb') + m + r(165,70,1365,990,'#fff') + garis(185,90,1325,950,'#4d6599',7) + medali(1385,230); },
  6: () => r(0,0,1600,1131,'#fff') + p('M0 0H70V760L250 1131H0z','#a51c1c') + p('M70 760L250 1131H330L70 600z','#14355c')
    + p('M1600 260L1470 520 1600 800z','#e67e22') + p('M1600 520L1420 880 1545 1131H1600z','#14355c') + p('M1420 880L1545 1131H1300z','#a51c1c')
    + p('M1150 0H1600V78H1185z','#a51c1c') + r(0,0,1150,18,'#14355c'),
  7: () => r(0,0,1600,1131,'#fff') + p('M0 0H330L0 330z','#0f7c7c') + p('M0 110L250 360 0 610V500L140 360 0 220z','#8bd04a')
    + p('M0 0H210L150 60z','#0b1f5c') + p('M1600 560L1330 830 1600 1100V960L1470 830 1600 700z','#0f7c7c') + p('M1600 830L1300 1131H1420L1600 950z','#8bd04a'),
  8: () => r(0,0,1600,1131,'#222') + r(30,30,1540,1071,'#fff') + garis(115,113,1370,935,'#d9b552',3)
    + p('M1420 0H1600V190z','#e3b64a') + p('M0 941L190 1131H0z','#e3b64a') + p('M1330 0H1385L1600 215V270z','#333') + p('M0 816V870L260 1131H315z','#333') + medali(800,920),
  9: () => r(0,0,1600,1131,'#dce5f1') + r(50,60,1500,1010,'#fbfcfe')
    + [[1520,90,105],[1340,30,85],[1545,260,80],[1190,0,50],[75,1040,105],[115,875,75],[260,1110,70],[30,720,45]].map((h,i)=>segi(h[0],h[1],h[2],i%2?'#22344f':'#35618f')).join('')
    + `<g fill="none" stroke="#35618f" stroke-width="8"><path d="M45 270V85H235M1555 862V1048H1355"/></g>` + medali(225,250),
  10: () => { let b=''; for(let a=80;a<=1520;a+=60) for(const y of [52,1079]) b+=`<g fill="#d9b552"><path d="M${a-13} ${y-13}h26v26h-26zM${a} ${y-18}l18 18-18 18-18-18z"/></g>`;
    return r(0,0,1600,1131,'#0b5d45') + r(92,80,1416,975,'#fffdf5') + garis(108,96,1384,946,'#c9a227',4) + b + medali(1345,260); },
  11: () => r(0,0,1600,1131,'#fff') + p('M0 0H720C520 40 420 190 240 200S60 300 0 420z','#6d28d9') + p('M0 0H520C380 30 300 130 170 140S40 200 0 280z','#a78bfa')
    + p('M1600 1131H1180C1340 1110 1390 1010 1480 980S1570 880 1600 780z','#6d28d9') + p('M1600 1131H1350C1450 1100 1480 1050 1530 1030S1580 970 1600 920z','#f472b6') + medali(1370,230),
  12: () => r(0,0,1600,1131,'#7a1020') + r(55,55,1490,1021,'#fffaf0') + garis(78,78,1444,975,'#c9a227',5) + garis(94,94,1412,955,'#7a1020',2)
    + [[55,55,1,1],[1545,55,-1,1],[55,1076,1,-1],[1545,1076,-1,-1]].map(([a,b,i,j])=>p(`M${a} ${b}h${190*i}L${a} ${b+190*j}z`,'#7a1020')+p(`M${a} ${b}h${110*i}L${a} ${b+110*j}z`,'#c9a227')).join('') + medali(800,920)
};

function latar(n){
  if(GAMBAR[n]) return `<image href="${x(latarData[n] || location.origin+'/img-piagam/'+n+'.jpg')}" x="0" y="0" width="1600" height="1131" preserveAspectRatio="none"/>`;
  if(EXTRA[n]) return EXTRA[n]();
  if(n===1) return r(0,0,1600,1131,'#fff')
    + `<g fill="none" stroke="#c9a100" stroke-width="7"><path d="M50 440V50H450M90 540V1032H842M755 98H1508V586M1558 684V1078H1158"/></g>`
    + `<g fill="none" stroke="#c9a100" stroke-width="14"><path d="M141 590V136H790M1462 541V995H812"/></g>`
    + p('M70 76H755V113H113V540H70z','#033576') + p('M1527 586V1050H842V1018H1487V586z','#033576')
    + medali(285,260);
  if(n===2) return r(0,0,1600,1131,'#f4f4f4')
    + p('M0 850C170 850 230 1070 620 1131H0z','#1d3a73') + p('M0 895C160 900 270 1090 520 1131H430C250 1090 140 955 0 960z','#d9a22b')
    + p('M0 985C140 990 230 1090 380 1131H0z','#2b4a8a')
    + p('M66 0H258V325L162 432 66 325z','#2a3a5e') + medali(162,185)
    + `<g fill="none" stroke="#c99a2e" stroke-width="8" stroke-linecap="round"><path d="M1240 52H1545V355M1350 100c0-55 90-55 90-5s-65 45-55 10M1530 95c0-60-100-55-95 5M1535 165c-55-35-75 45-20 55s40 75-30 55"/></g>`;
  return r(0,0,1600,1131,'#fff')
    + `<rect x="36" y="34" width="1528" height="1062" fill="none" stroke="#2b303d" stroke-width="8"/>`
    + p('M935 0H1600V465z','#2b303d') + p('M935 0H1115L1300 175 955 85z','#515868')
    + p('M0 640L480 1131H0z','#2b303d') + p('M0 1131L320 962 660 1131z','#515868')
    + `<rect x="66" y="60" width="1468" height="1010" fill="none" stroke="#c9a227" stroke-width="2"/><rect x="82" y="75" width="1436" height="980" fill="none" stroke="url(#pgE)" stroke-width="8"/>`
    + titik(1305,850) + medali(1370,235);
}

function bungkus(teks, maks){
  const baris=['']; teks.split(/\s+/).forEach(k=>{ const i=baris.length-1; if((baris[i]+' '+k).length>maks && baris[i]) baris.push(k); else baris[i]=(baris[i]+' '+k).trim(); });
  return baris.slice(0,4);
}

// Huruf sambung tidak terbaca bila kapital semua: ubah jadi Huruf Awal Kapital.
const rapikanNama = s => s===s.toUpperCase() ? s.toLowerCase().replace(/(^|[\s.\-])(\p{L})/gu, (m,a,b)=>a+b.toUpperCase()) : s;
// Ukur lebar nama yang sebenarnya, lalu kecilkan sampai muat di garis nama.
function ukuranNama(nama){
  const g = document.createElement('canvas').getContext('2d');
  g.font = '132px "Great Vibes", cursive';
  const lebar = g.measureText(nama).width || 1;
  return Math.floor(Math.min(132, 132*960/lebar));
}

function gambar(baris, urut){
  let [nama, khusus] = baris.split('|').map(s=>s.trim());
  nama = rapikanNama(nama);
  const n = pilih, v = id => $(id).value.trim();
  const WARNA = {4:'#06294a',5:'#10296b',6:'#14355c',7:'#0f7c7c',8:'#8a6420',9:'#22344f',10:'#0b5d45',11:'#5b21b6',12:'#7a1020'};
  Object.keys(GAMBAR).forEach(k=>WARNA[k]=GAMBAR[k].warna);
  const [kiri, kanan] = (GAMBAR[n] && GAMBAR[n].ttd) || [410,1190];
  const utama = WARNA[n] || (n===1?'#8a6d0f':n===2?'#111':'#2b303d'), teks = WARNA[n] ? '#1b1b1b' : n===1?'#033576':n===2?'#111':'#2b303d';
  const judulFont = n===3?'Poppins':n===1?'EB Garamond':'Cinzel';
  const logoPos = GAMBAR[n] ? GAMBAR[n].logo : n===1?[1270,165]:n===2?[1270,185]:n===3?[140,125]:{4:[200,115],5:[240,135],6:[110,60],7:[1360,70],8:[190,140],9:[1190,190],10:[190,180],11:[1360,400],12:[220,200]}[n];
  const nomor = v('nomor') ? v('nomor').replace('{no}', String(urut).padStart(3,'0')).replace('{bulan}', BULAN_ROMAWI[new Date(v('tgl')||Date.now()).getMonth()]).replace('{tahun}', new Date(v('tgl')||Date.now()).getFullYear()) : '';
  let tgl=''; if(v('tgl')) tgl = new Date(v('tgl')+'T00:00:00').toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'});
  const sk = (+$('ukuran').value || 100)/100;
  const ttdBlok = (cx, jab, nm, gbr) => (gbr?`<image href="${x(gbr)}" x="${cx-190*sk}" y="${990-190*sk}" width="${380*sk}" height="${190*sk}" preserveAspectRatio="xMidYMax meet" style="mix-blend-mode:multiply"/>`:'')
    + r(cx-150,965,300,2,'#111') + t(cx,1000,nm,27,'EB Garamond',teks,'font-weight="700"') + t(cx,1030,jab,23,'EB Garamond',teks);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1131" width="100%">
  <defs><linearGradient id="pgE" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f7e08a"/><stop offset=".5" stop-color="#b98d1c"/><stop offset="1" stop-color="#f3d470"/></linearGradient>
  <linearGradient id="pgE2" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f9e9a6"/><stop offset="1" stop-color="#b8901f"/></linearGradient></defs>
  ${latar(n)}
  <image href="${x(logo)}" x="${logoPos[0]}" y="${logoPos[1]}" width="160" height="160"/>
  ${t(800,160,SEKOLAH.nama_lembaga||SEKOLAH.nama_singkat||'',24,'Poppins',teks,'font-weight="600"')}
  ${t(800,285,'PIAGAM',116,judulFont,utama,`font-weight="${n===3?800:700}" letter-spacing="14"`)}
  ${t(800,358,'PENGHARGAAN',52,judulFont,utama,'letter-spacing="9"')}
  ${nomor?t(800,403,'Nomor: '+nomor,22,'Poppins',teks):''}
  ${t(800,452,'Diberikan kepada:',29,'EB Garamond',teks,'font-weight="700"')}
  ${t(800,600,nama,ukuranNama(nama),'Great Vibes',WARNA[n]?utama:n===1?'#8a6d0f':n===2?'#0a3155':'#2b303d')}
  ${r(360,648,880,2,'#111')}
  ${bungkus(khusus || v('isi'),72).map((b,i)=>t(800,710+i*40,b,29,'EB Garamond',teks)).join('')}
  ${t(kanan,855,[v('kota'),tgl].filter(Boolean).join(', '),23,'EB Garamond',teks)}
  ${ttdBlok(kiri,v('jab1'),v('nama1'),ttd && $('pakaittd').checked ? ttdPotong:'')}
  ${ttdBlok(kanan,v('jab2'),v('nama2'),'')}
  </svg>`;
}

const daftarNama = () => $('daftar').value.split('\n').map(s=>s.trim()).filter(Boolean);
function gambarPratinjau(){ $('pratinjau').innerHTML = gambar(daftarNama()[0]||'Nama Penerima', noPratinjau||1); }
function render(){
  gambarPratinjau(); segarkanNomor();
  Object.keys(DESAIN).forEach(k=>$('d'+k).className = 'btn '+(+k===pilih?'gold':'outline'));
}
// Logo dijadikan data URL supaya pasti ikut tercetak.
async function muatLogo(){
  const src = SEKOLAH.logo_url || (location.origin+'/logo-pkbm.png');
  try{ const b = await (await fetch(src)).blob(); logo = await new Promise((ok,no)=>{ const f=new FileReader(); f.onload=()=>ok(f.result); f.onerror=no; f.readAsDataURL(b); }); }
  catch(e){ logo = src; }
}
async function muatLatar(n){
  if(!GAMBAR[n] || latarData[n]) return;
  try{ const res = await fetch('/img-piagam/'+n+'.jpg'); if(!res.ok) return; const b = await res.blob();
    latarData[n] = await new Promise((ok,no)=>{ const f=new FileReader(); f.onload=()=>ok(f.result); f.onerror=no; f.readAsDataURL(b); }); }
  catch(e){}
}
// Buang tepi kosong (putih/transparan) pada gambar tanda tangan agar tidak tampak kecil.
function potongTepi(src){
  return new Promise(ok=>{
    const im = new Image();
    im.onload = ()=>{
      try{
        const c = document.createElement('canvas'); c.width = im.width; c.height = im.height;
        const g = c.getContext('2d'); g.drawImage(im,0,0);
        const d = g.getImageData(0,0,c.width,c.height).data;
        let x1=c.width, y1=c.height, x2=-1, y2=-1;
        for(let y=0;y<c.height;y++) for(let i=0;i<c.width;i++){
          const k=(y*c.width+i)*4;
          if(d[k+3]>40 && Math.min(d[k],d[k+1],d[k+2])<235){ if(i<x1)x1=i; if(i>x2)x2=i; if(y<y1)y1=y; if(y>y2)y2=y; }
        }
        if(x2<0) return ok(src);
        const h = document.createElement('canvas'); h.width = x2-x1+1; h.height = y2-y1+1;
        h.getContext('2d').drawImage(c,x1,y1,h.width,h.height,0,0,h.width,h.height);
        ok(h.toDataURL('image/png'));
      }catch(e){ ok(src); }
    };
    im.onerror = ()=>ok(src);
    im.src = src;
  });
}
// Tanggal piagam mengikuti "Tanggal rapor" di menu Raport Siswa.
function ikutTanggalRapor(){
  let v = (document.getElementById('rn-tglrapor')||{}).value || '';
  try{ v = v || localStorage.getItem('tglRapor') || ''; }catch(e){}
  if(v && v!==tglRaporTerakhir){ $('tgl').value = tglRaporTerakhir = v; }
}

// Nomor urut disimpan di database (tabel piagam_nomor). Nama + keterangan yang sama memakai nomor lama.
async function nomorBerurutan(daftar, simpan){
  const pecah = daftar.map(b=>b.split('|').map(s=>s.trim()));
  const { data, error } = await supa.rpc('piagam_ambil_nomor', {
    p_tahun: new Date($('tgl').value||Date.now()).getFullYear(),
    p_kunci: pecah.map(([n,k])=>(n+'|'+(k || $('isi').value.trim())).toLowerCase()),
    p_nama: pecah.map(([n])=>n),
    p_mulai: +$('mulai').value || 1,
    p_simpan: simpan
  });
  if(error) throw new Error(error.message);
  return data;
}
let noPratinjau = 0, jeda;
function segarkanNomor(){
  clearTimeout(jeda);
  jeda = setTimeout(async ()=>{
    try{ const [n] = await nomorBerurutan([daftarNama()[0]||'Nama Penerima'], false); if(n!==noPratinjau){ noPratinjau = n; gambarPratinjau(); } }catch(e){}
  }, 400);
}

const muatFontNama = () => document.fonts.load('132px "Great Vibes"').catch(()=>{});
async function cetak(){
  const nama = daftarNama();
  if(!nama.length) return alert('Isi nama penerima terlebih dahulu.');
  const w = window.open('', '_blank'); if(!w) return alert('Pop-up diblokir browser. Izinkan pop-up untuk mencetak.');
  // jendela dibuka dulu (sebelum menunggu database) agar tidak diblokir browser
  w.document.write('<p>Mengambil nomor piagam...</p>');
  let no;
  try{ no = await nomorBerurutan(nama, !!$('nomor').value.trim()); }
  catch(e){ w.close(); return alert('Gagal mengambil nomor piagam: '+e.message); }
  w.document.open();
  w.document.write(`<html><head><title>Piagam</title><link rel="stylesheet" href="${FONT}"><style>
    @page{size:A4 landscape;margin:0} *{-webkit-print-color-adjust:exact;print-color-adjust:exact}
    body{margin:0;background:#ccc}.h{width:297mm;height:209mm;overflow:hidden;margin:0 auto 8px;page-break-after:always}.h svg{display:block;width:100%;height:100%}
    button{position:fixed;top:10px;right:10px;padding:8px 14px}@media print{button{display:none}body{background:#fff}.h{margin:0}}</style></head><body>
    <button onclick="window.print()">Cetak / Simpan PDF</button>${nama.map((n,i)=>`<div class="h">${gambar(n,no[i])}</div>`).join('')}</body></html>`);
  w.document.close();
  segarkanNomor();
}

// Isi daftar penerima dari perhitungan menu Peringkat Kelas (angka sama persis).
async function dariPeringkat(){
  const info = $('info'), maks = +$('maks').value;
  info.textContent = 'Menghitung peringkat...';
  await loadPeringkat();
  if(!dataNilaiSiap){ info.textContent = 'Data nilai belum termuat, coba lagi.'; return; }
  const ta = $('ta').value || pkEl('prk-ta').value, smt = $('smt').value;
  const ids = ['prk-program','prk-kelas','prk-ta','prk-smt','prk-jur','prk-rombel'], lama = ids.map(i=>pkEl(i).value);
  const hasil = [], kosong = []; let belum = 0;
  try{
    ['Paket B','Paket C'].forEach(program=>(KELAS_PER_PROGRAM[program]||[]).forEach(kelas=>{
      pkEl('prk-program').value = program; isiKelasPeringkat();
      pkEl('prk-kelas').value = kelas; pkEl('prk-ta').value = ta; pkEl('prk-smt').value = smt;
      pkEl('prk-jur').value = ''; pkEl('prk-rombel').value = '';
      const D = bangunPeringkat(); if(!D) return;
      belum += D.belumAda.length;
      if(!D.grup.size) kosong.push(kelas);
      [...D.grup.entries()].sort((a,b)=>String(a[0]).localeCompare(String(b[0]))).forEach(([jur,g])=>{
        g.filter(x=>x.peringkat<=maks).sort((a,b)=>a.peringkat-b.peringkat).forEach(x=>hasil.push(
          `${x.nama} | Atas prestasinya meraih Peringkat ${x.peringkat} Kelas ${kelas}${jur?' Peminatan '+jur:''} (${program}) Semester ${smt} Tahun Ajaran ${ta}.`));
      });
    }));
  } finally {
    pkEl('prk-program').value = lama[0]; isiKelasPeringkat();
    ids.slice(1).forEach((id,i)=>pkEl(id).value = lama[i+1]); isiRombelPeringkat();
  }
  $('daftar').value = hasil.join('\n'); $('daftar').rows = Math.min(15, Math.max(4, hasil.length));
  info.textContent = `${hasil.length} siswa diambil.` + (kosong.length ? ` Belum ada nilai: kelas ${kosong.join(', ')}.` : '') + (belum ? ` ${belum} siswa belum punya Nilai Akhir, jadi belum diperingkat.` : '');
  render();
}

window.PIAGAM = {
  dariPeringkat,
  async buka(){
    if(!siap){
      siap = true;
      const l = document.createElement('link'); l.rel='stylesheet'; l.href=FONT; const dimuat = new Promise(ok=>{ l.onload = l.onerror = ok; });
      document.head.appendChild(l); await dimuat;
      $('tgl').value = new Date().toLocaleDateString('en-CA');
      $('kota').value = SEKOLAH.kota_ttd || '';
      $('jab1').value = SEKOLAH.jabatan_kepala || 'Kepala PKBM';
      document.getElementById('tab-buatpiagam').addEventListener('input', render);
      const th = new Date().getFullYear() - (new Date().getMonth()>=6 ? 0 : 1);
      $('ta').value = th+'/'+(th+1); $('smt').value = new Date().getMonth()>=6 ? 'Ganjil' : 'Genap';
      try{ ttd = await ambilTtd('kepala_pkbm',''); if(ttd && ttd.ttd_base64){ ttdPotong = await potongTepi(ttd.ttd_tebal_src||ttd.ttd_base64); $('pakaittd').checked = true; } }catch(e){}
      if(ttd && ttd.nama && !$('nama1').value) $('nama1').value = ttd.nama;
    }
    ikutTanggalRapor(); await muatFontNama(); await muatLogo(); render();
  },
  async desain(n){ pilih=n; await muatLatar(n); render(); },
  cetak
};
})();
