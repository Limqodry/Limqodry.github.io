/* Portofolio Alim Qodry Darma
   1. Rute lewat #hash: #saaec, #auto, #kog, ... dan bagian beranda.
   2. Bidang: #hr, #pm, #sosmed mengubah narasi, urutan proyek, dan pengalaman yang tampil.
      Kirim tautan dengan akhiran itu di lamaran supaya isinya langsung sesuai posisi. */
{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const tenang = matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- Isi per bidang ---------- */
const BIDANG = {
  semua: {
    narasi: 'Mahasiswa Bisnis Digital Universitas Padjadjaran. Saya mengurus tim, menjalankan proyek lintas divisi, dan menyusun konten berdasarkan data.',
    bukti: [
      ['126', 'panitia SAAEC 2026 yang saya pimpin sebagai Project Officer'],
      ['156', 'mahasiswa baru yang didampingi 20 mentor di bawah koordinasi saya'],
      ['35', 'konten terbit untuk PT Karya Optima Group, dari target 20'],
      ['23', 'cabang lomba yang berjalan dalam satu bulan kompetisi']],
    kertas: [['buka-toa.jpg'], ['kog-view.jpg'], ['bitebox-twin.webp', 'bebas'], ['hydro-anatomi.jpg']],
    proyek: 'Enam proyek, dari strategi bisnis sampai aplikasi web. Pilih bidang untuk mengubah urutannya.',
    alam: 'Mulai dari staf magang BEM di semester pertama, sampai memimpin 126 panitia di semester keempat. Tiap peran memuat apa yang saya kerjakan dan apa hasilnya.',
    urut: ['auto', 'kog', 'sirkula', 'bitebox', 'hydrosense', 'versa'],
    rel: {
      auto: 'Studi kasus Manajemen Strategis, 2026.', kog: '35 konten, 12.546 tayangan organik.', sirkula: 'Usability 4,45 dari 5, diuji ke 10 orang.',
      bitebox: 'Enam sprint, web app sudah live.', hydrosense: 'Dari PRD sampai purwarupa fisik.', versa: 'Sudah jadi prototipe fisik.'}
  },
  hr: {
    narasi: 'Saya membangun sistem pendampingan, menjaga keterlibatan anggota, memetakan kapabilitas, dan mengoordinasi tim besar secara terstruktur.',
    bukti: [
      ['126', 'panitia SAAEC 2026 dalam tiga lapis: 11 pengurus inti, 21 manajer, 94 staf'],
      ['20', 'mentor Digivolution yang saya koordinasi untuk 156 mahasiswa baru'],
      ['31', 'mahasiswa baru yang saya dampingi selama lima hari PPLUS'],
      ['12', 'kesenjangan kapabilitas dipetakan dalam studi Astra Otoparts']],
    kertas: [['panitia.jpg'], ['kog-reels.jpg'], ['tutup-plakat.jpg', 'lebar'], ['tutup-piala.jpg']],
    proyek: 'Dua proyek pertama paling dekat dengan HR: pemetaan kapabilitas dan koordinasi tim kreatif.',
    alam: 'Tujuh dari 16 peran saya, yang paling dekat dengan HR. Pilih Semua untuk melihat sisanya.',
    urut: ['auto', 'kog', 'bitebox', 'sirkula', 'hydrosense', 'versa'],
    rel: {auto: '12 kesenjangan kapabilitas dipetakan dengan skema Build, Buy, Partner.', kog: 'Mengoordinasi tim kreatif enam orang.'}
  },
  pm: {
    narasi: 'Saya memimpin proyek dari rancangan sampai eksekusi lintas divisi, dengan anggaran, risiko, dan laporan yang terukur.',
    bukti: [
      ['648', 'peserta dan 23 cabang lomba dalam satu bulan kompetisi SAAEC 2026'],
      ['Rp15 jt', 'surplus akhir SAAEC 2026, setelah tahun sebelumnya defisit'],
      ['15', 'risiko, 7 program, dan 8 KPI dalam rencana 12 bulan Astra Otoparts'],
      ['6', 'sprint BiteBox sampai web app-nya live']],
    kertas: [['tutup-piala.jpg'], ['kog-view.jpg'], ['bitebox-twin.webp', 'bebas'], ['panitia.jpg']],
    proyek: 'Empat proyek pertama menunjukkan cara saya mengelola lingkup, jadwal, risiko, dan anggaran.',
    alam: 'Delapan dari 16 peran saya, yang paling dekat dengan Project Management. Pilih Semua untuk melihat sisanya.',
    urut: ['auto', 'kog', 'bitebox', 'hydrosense', 'sirkula', 'versa'],
    rel: {
      auto: '7 program, 25 aktivitas, dan stage-gate untuk dana Rp200 miliar.', kog: 'Memimpin enam orang, 35 konten dari target 20.',
      bitebox: 'Scrum enam sprint, tiga user story tuntas.', hydrosense: '12 sprint, sembilan risiko, proyeksi 24 bulan.'}
  },
  sosmed: {
    narasi: 'Saya merancang konten dari tujuan dan cerita, menjalankan jadwal editorial lintas peran, lalu mengevaluasi hasilnya dengan metrik.',
    bukti: [
      ['12.546', 'tayangan organik dalam dua bulan untuk PT Karya Optima Group, mulai dari 0 post'],
      ['30,94%', 'engagement rate by reach, tanpa iklan'],
      ['35', 'konten terbit, dari target 20'],
      ['>1 jt', 'tayangan media sosial SAAEC 2026, dikerjakan tim publikasi yang saya bawahi']],
    kertas: [['kog-share.jpg'], ['kog-view.jpg'], ['kog-reels.jpg', 'lebar'], ['buka-oranye.jpg']],
    proyek: 'Mulai dari kampanye Karya Optima Group, lalu dua proyek yang berangkat dari riset pengguna.',
    alam: 'Enam dari 16 peran saya, yang paling dekat dengan Social Media. Pilih Semua untuk melihat sisanya.',
    urut: ['kog', 'bitebox', 'sirkula', 'auto', 'hydrosense', 'versa'],
    rel: {
      kog: '35 konten, 12.546 tayangan, 90–93% dari bukan pengikut.', bitebox: 'Persona penjelajah kuliner usia 18 sampai 30 tahun.',
      sirkula: 'Dua konsep diuji ke 31 orang sebelum memilih desain.'}
  }
};
let bidang = 'semua';

/* CV: tiga versi, ikut bidang yang dipilih pengunjung */
function pakaiCV(v) {
  $('#cv-' + v).checked = true;
  $$('.cv').forEach(c => c.hidden = c.dataset.cv !== v);
}
$('#pilih-cv').addEventListener('change', e => pakaiCV(e.target.value));

/* Di HP, peran kecil dilipat jadi satu kalimat berisi namanya */
$$('.lain').forEach(g => {
  const p = document.createElement('p'), b = document.createElement('button'), ul = g.querySelector('ul');
  p.className = 'nama-lain'; b.className = 'tombol garis lipat'; b.type = 'button';
  ul.before(p); ul.after(b);
  b.onclick = () => { g.classList.toggle('buka'); ringkasLain(); };
});
function ringkasLain() {
  $$('.lain').forEach(g => {
    const n = [...g.querySelectorAll('li:not([hidden]) h5')].map(x => x.textContent), b = g.querySelector('.lipat'), buka = g.classList.contains('buka');
    g.classList.toggle('sedikit', n.length < 2);
    g.querySelector('.nama-lain').textContent = n.join(', ') + '.';
    b.textContent = buka ? 'Sembunyikan' : 'Lihat tugas di ' + n.length + ' peran ini';
    b.setAttribute('aria-expanded', buka);
  });
}
ringkasLain();

const isiKertas = d => d.kertas.forEach(([src, gaya], i) => {
  const k = $('#k' + (i + 1)), beda = !k.src.endsWith('/' + src);
  if (beda) k.src = 'img/' + src;
  k.classList.toggle('bebas', gaya === 'bebas'); k.classList.toggle('lebar', gaya === 'lebar');
});

function pakaiBidang(b, awal) {
  if (b === bidang && !awal) return;
  bidang = b; const d = BIDANG[b];
  $$('input[type=radio][value]').forEach(r => { if (r.name.startsWith('p-')) r.checked = r.value === b; });
  $('#narasi').textContent = d.narasi;
  $('#proyek-ket').textContent = d.proyek;
  $('#bukti').replaceChildren(...d.bukti.map(([n, t]) => {
    const li = document.createElement('li'), a = document.createElement('b'), s = document.createElement('span');
    a.textContent = n; s.textContent = t; li.append(a, s); return li;
  }));

  const hero = $('#hero');
  if (tenang || awal) isiKertas(d);
  else { hero.classList.add('tukar'); setTimeout(() => { isiKertas(d); hero.classList.remove('tukar'); }, 250); }

  /* Urutan proyek: ukur posisi lama, pindahkan, lalu gerakkan dari posisi lama */
  const rak = $('#rak'), kartu = [...rak.children], lama = new Map(kartu.map(k => [k, k.getBoundingClientRect()]));
  d.urut.forEach(id => rak.append(kartu.find(k => k.dataset.p === id)));
  kartu.forEach(k => {
    k.querySelector('[data-rel]').textContent = d.rel[k.dataset.p] || BIDANG.semua.rel[k.dataset.p];
    if (tenang || awal) return;
    const p = lama.get(k), q = k.getBoundingClientRect(), x = p.left - q.left, y = p.top - q.top;
    if (x || y) k.animate([{transform: `translate(${x}px,${y}px)`}, {transform: 'none'}], {duration: 420, easing: 'cubic-bezier(.2,.8,.2,1)'});
  });

  /* Pengalaman: tampilkan peran yang cocok, sembunyikan kelompok yang jadi kosong */
  document.body.dataset.bidang = b;
  $('#alam-ket').textContent = d.alam;
  $$('.peran, .lain li').forEach(l => {
    const tampak = b === 'semua' || l.dataset.b.split(' ').includes(b);
    if (l.hidden && tampak && !tenang && !awal) l.animate([{opacity: 0}, {opacity: 1}], {duration: 260});
    l.hidden = !tampak;
  });
  $$('.lain').forEach(g => g.hidden = !g.querySelector('li:not([hidden])'));
  ringkasLain();
  pakaiCV(b === 'pm' ? 'semua' : b);
  $$('#ahli>div').forEach(l => l.classList.toggle('pas', l.dataset.b === b));
}

/* ---------- Rute ---------- */
const VIEW = ['cv', 'saaec', 'auto', 'kog', 'sirkula', 'bitebox', 'hydrosense', 'versa'];
let tampil = 'beranda';
function rute(awal) {
  const h = location.hash.slice(1), v = VIEW.includes(h) ? h : 'beranda', ganti = v !== tampil;
  if (h !== 'kontak' || tampil === 'beranda') {
    $$('.view').forEach(e => e.hidden = e.id !== 'v-' + v);
    document.body.classList.toggle('gelap', v === 'saaec');
    const jd = $('#v-' + v).dataset.judul;
    document.title = v === 'beranda' ? jd : jd + ', Alim Qodry Darma';
    tampil = v;
    if (ganti) hentikanVideo();
  }
  $('.nav').classList.remove('buka'); $('#menu').setAttribute('aria-expanded', 'false');
  if (BIDANG[h]) { pakaiBidang(h); scrollTo({top: 0, behavior: 'instant'}); return; }
  const tuju = v === 'beranda' && h && h !== 'beranda' ? document.getElementById(h) : null;
  if (tuju) tuju.scrollIntoView({behavior: ganti || tenang || awal === true ? 'instant' : 'smooth'});
  else if (h === 'kontak') $('#kontak').scrollIntoView();
  else scrollTo({top: 0, behavior: ganti || !h || tenang ? 'instant' : 'smooth'});
  if (ganti && v !== 'beranda') { const j = $('#v-' + v + ' h1'); j.tabIndex = -1; j.focus({preventScroll: true}); }
}
addEventListener('hashchange', () => rute());
$('#menu').onclick = e => { const b = $('.nav').classList.toggle('buka'); e.currentTarget.setAttribute('aria-expanded', b); };
/* Klik tautan ke hash yang sudah aktif tetap menggulung ke tujuannya */
document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (a && a.getAttribute('href') === location.hash) { e.preventDefault(); rute(); } });

document.addEventListener('change', e => {
  if (!e.target.name?.startsWith('p-')) return;
  pakaiBidang(e.target.value);
  try { history.replaceState(null, '', '#' + e.target.value); } catch {}
});

/* ---------- Video proyek (YouTube, dimuat saat tombol putar ditekan) ---------- */
const hentikanVideo = () => $$('.film.main').forEach(f => { f.replaceChildren(...f._asli); f.classList.remove('main'); });
$$('.film').forEach(f => {
  const a = f.querySelector('.sampul'), b = f.querySelector('button');
  f._asli = [...f.childNodes];
  b.hidden = false;
  const putar = e => {
    if (e) e.preventDefault();
    hentikanVideo();
    const i = document.createElement('iframe');
    i.src = 'https://www.youtube-nocookie.com/embed/' + a.dataset.yt + '?autoplay=1&rel=0&playsinline=1';
    i.title = a.getAttribute('aria-label');
    i.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    i.allowFullscreen = true;
    f.replaceChildren(i);
    f.classList.add('main');
  };
  if (a.dataset.tab) { b.onclick = () => window.open(a.href, '_blank', 'noopener'); return; }
  a.onclick = putar; b.onclick = putar;
});
$$('[data-putar]').forEach(b => {
  const f = b.closest('.view').querySelector('.film');
  b.hidden = false;
  b.onclick = () => { f.scrollIntoView({behavior: tenang ? 'instant' : 'smooth', block: 'center'}); const t = f.querySelector('button'); if (t) t.click(); };
});

/* ---------- Pembuka ---------- */
const hero = $('#hero');
if (!tenang && matchMedia('(hover:hover)').matches) {
  let jadwal;
  hero.addEventListener('pointermove', e => {
    cancelAnimationFrame(jadwal);
    jadwal = requestAnimationFrame(() => {
      hero.style.setProperty('--mx', (e.clientX / innerWidth * 2 - 1).toFixed(3));
      hero.style.setProperty('--my', (e.clientY / innerHeight * 2 - 1).toFixed(3));
    });
  });
}

/* ---------- 126 titik ---------- */
$$('.titik').forEach(t => t.append(...Array.from({length: +t.dataset.n}, () => document.createElement('i'))));

/* ---------- Galeri ---------- */
const gulung = $('#gulung');
const geser = d => {
  const f = [...gulung.children], kiri = gulung.getBoundingClientRect().left + parseFloat(getComputedStyle(gulung).paddingLeft);
  let i = f.findIndex(x => x.getBoundingClientRect().left >= kiri - 8); if (i < 0) i = f.length - 1;
  const t = f[Math.max(0, Math.min(f.length - 1, i + d))];
  gulung.scrollBy({left: t.getBoundingClientRect().left - kiri, behavior: tenang ? 'instant' : 'smooth'});
};
$$('[data-geser]').forEach(b => b.onclick = () => geser(+b.dataset.geser));
gulung.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); geser(e.key === 'ArrowRight' ? 1 : -1); } });

/* ---------- Salin email ---------- */
$('#salin').onclick = async e => {
  const b = e.currentTarget;
  try { await navigator.clipboard.writeText('alimqodrydarma@gmail.com'); b.textContent = 'Email tersalin'; }
  catch { getSelection().selectAllChildren($('.surel')); b.textContent = 'Tekan Ctrl/Cmd + C'; }
  setTimeout(() => b.textContent = 'Salin email', 2400);
};

if (BIDANG[location.hash.slice(1)]) pakaiBidang(location.hash.slice(1), true);
rute(true);

/* Di claude.ai, versi baru memuat ulang halaman ini. Simpan pilihan pengunjung supaya tidak hilang. */
window.claude?.hot?.snapshot?.(() => ({bidang}));
window.claude?.hot?.ready?.(d => { if (Object.hasOwn(BIDANG, d?.bidang ?? '')) pakaiBidang(d.bidang, true); });
}
