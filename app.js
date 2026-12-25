/* =====================================================================
   app.js: suara, tampilan, dan kuis. Materi belajar ada di data.js.
   ===================================================================== */
'use strict';

const $ = (sel, induk = document) => induk.querySelector(sel);
const layar = $('#layar');
const WARNA = ['kuning', 'pink', 'biru', 'hijau', 'ungu', 'koral'];
const warna = (i) => WARNA[i % WARNA.length];
const jeda = (ms) => new Promise((r) => setTimeout(r, ms));
const acak = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

/* Membuat elemen: el('button', { class: 'balok', onclick }, anak1, 'teks') */
function el(tag, atribut = {}, ...anak) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(atribut)) {
    if (v === undefined || v === false) continue;
    if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else e.setAttribute(k, v === true ? '' : v);
  }
  e.append(...anak.flat().filter((a) => a !== undefined && a !== null && a !== false));
  return e;
}
const IKON = {
  suara: '<path class="penuh" d="M4 9.500v5h3.500L13 19V5L7.500 9.500z"/><path d="M16.500 9a4.500 4.500 0 010 6M19 6.500a8 8 0 010 11"/>',
  putar: '<path d="M8 5l11 7-11 7z"/>',
  henti: '<rect x="6" y="6" width="12" height="12" rx="2"/>',
  hapus: '<path d="M6 6l12 12M18 6L6 18"/>',
  lanjut: '<path d="M9 5l7 7-7 7"/>',
};
function ikon(nama, isi = false) {
  const t = document.createElement('template');
  t.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true" class="${isi ? 'isi' : ''}">${IKON[nama]}</svg>`;
  return t.content.firstChild;
}

/* ---------- Simpanan kecil: jumlah bintang dan pilihan tampilan ---------- */
const simpan = {
  baca(kunci, bawaan) {
    try { return JSON.parse(localStorage.getItem('apbm-' + kunci)) ?? bawaan; } catch { return bawaan; }
  },
  tulis(kunci, nilai) {
    try { localStorage.setItem('apbm-' + kunci, JSON.stringify(nilai)); } catch { /* mode privat */ }
  },
  hapus(kunci) {
    try { localStorage.removeItem('apbm-' + kunci); } catch { /* mode privat */ }
  },
};

/* ---------- Anak yang sedang belajar ----------
   Masuk cukup dengan nama. Nama dan bintang hanya disimpan di perangkat ini. */
let daftarAnak = simpan.baca('anak', []);
let anak = daftarAnak.find((n) => n === simpan.baca('anak-aktif', null));
let jumlahBintang = 0;
let iqraSelesai = new Set();

function muatKemajuan() {
  jumlahBintang = anak ? simpan.baca(`bintang/${anak}`, 0) : 0;
  iqraSelesai = new Set(anak ? simpan.baca(`iqra/${anak}`, []) : []);
  $('#jumlah-bintang').textContent = jumlahBintang;
  $('.bintang').hidden = !anak;
}
function masuk(nama) {
  nama = nama.trim().replace(/\s+/g, ' ');
  if (!nama) return false;
  const lama = daftarAnak.find((n) => n.toLowerCase() === nama.toLowerCase());
  if (!lama) {
    // Kemajuan dari sebelum ada nama diberikan ke anak pertama
    if (!daftarAnak.length) {
      simpan.tulis(`bintang/${nama}`, simpan.baca('bintang', 0));
      simpan.tulis(`iqra/${nama}`, simpan.baca('iqra', []));
      simpan.hapus('bintang');
      simpan.hapus('iqra');
    }
    daftarAnak = [...daftarAnak, nama];
    simpan.tulis('anak', daftarAnak);
  }
  anak = lama ?? nama;
  simpan.tulis('anak-aktif', anak);
  muatKemajuan();
  return true;
}
function hapusAnak(nama) {
  daftarAnak = daftarAnak.filter((n) => n !== nama);
  simpan.tulis('anak', daftarAnak);
  simpan.hapus(`bintang/${nama}`);
  simpan.hapus(`iqra/${nama}`);
  if (anak === nama) { anak = undefined; simpan.hapus('anak-aktif'); }
  muatKemajuan();
}

let tampilLatin = simpan.baca('latin', true);
let tampilArti = simpan.baca('arti', true);
let latinIqra = simpan.baca('latin-iqra', false); // Iqra dibaca langsung tanpa latin

function tambahBintang() {
  jumlahBintang++;
  simpan.tulis(`bintang/${anak}`, jumlahBintang);
  $('#jumlah-bintang').textContent = jumlahBintang;
  ulangAnimasi($('.bintang'), 'pop');
}

let pewaktuPesan;
function pesan(teks) {
  const p = $('#pesan');
  p.textContent = teks;
  p.classList.add('tampil');
  clearTimeout(pewaktuPesan);
  pewaktuPesan = setTimeout(() => p.classList.remove('tampil'), 4500);
}
const sudahDiingatkan = new Set();
function pesanSekali(kunci, teks) {
  if (sudahDiingatkan.has(kunci)) return;
  sudahDiingatkan.add(kunci);
  pesan(teks);
}

/* =====================================================================
   SUARA
   Hanya satu urutan suara yang hidup. Setiap ketukan membatalkan yang lama:
   mulaiSuara() menaikkan "giliran", dan urutan lama berhenti sendiri
   begitu melihat gilirannya sudah lewat.
   ===================================================================== */
const mesinBicara = window.speechSynthesis;
const pemutar = new Audio();
let giliran = 0;
let batalkan = null; // menyelesaikan suara yang sedang berjalan
let ucapanAktif = null; // referensi dijaga, sebab Chrome bisa membuangnya sebelum onend

function mulaiSuara() {
  giliran++;
  batalkan?.();
  batalkan = null;
  if (mesinBicara && (mesinBicara.speaking || mesinBicara.pending)) mesinBicara.cancel();
  pemutar.pause();
  document.querySelectorAll('.nyala').forEach((n) => n.classList.remove('nyala'));
  return giliran;
}
const masihGiliran = (g) => g === giliran;

function cariSuara(bahasa) {
  const daftar = mesinBicara?.getVoices() ?? [];
  const kode = (v) => v.lang.replace('_', '-').toLowerCase();
  const awalan = bahasa.slice(0, 2);
  return {
    kosong: daftar.length === 0, // sebagian browser belum melaporkan daftarnya
    suara: daftar.find((v) => kode(v) === bahasa.toLowerCase()) ??
      daftar.find((v) => kode(v).startsWith(awalan)),
  };
}

const NAMA_BAHASA = { id: 'Indonesia', en: 'Inggris' };

function bicara(teks, bahasa) {
  return new Promise((selesai) => {
    const beres = () => { clearTimeout(batas); if (batalkan === beres) batalkan = null; selesai(); };
    // Jaga-jaga bila browser tidak pernah mengirim onend
    const batas = setTimeout(beres, 3500 + teks.length * 180);
    batalkan = beres;
    if (!mesinBicara) {
      pesanSekali('tts', 'Browser ini belum bisa bersuara. Coba buka dengan Chrome atau Safari.');
      return beres();
    }
    const { suara, kosong } = cariSuara(bahasa);
    if (!suara && !kosong) {
      pesanSekali(bahasa, `Suara Bahasa ${NAMA_BAHASA[bahasa.slice(0, 2)]} belum terpasang di perangkat ini.`);
    }
    const u = new SpeechSynthesisUtterance(teks);
    u.lang = bahasa;
    if (suara) u.voice = suara;
    u.rate = PENGATURAN.kecepatan;
    u.onend = u.onerror = beres;
    ucapanAktif = u;
    mesinBicara.speak(u);
  });
}

/* Memutar satu MP3. Hasil: 'ok', 'hilang' (tidak ada / gagal dimuat), 'diblokir', atau 'batal'. */
function putarMp3(url, batasMuat = 12000) {
  return new Promise((selesai) => {
    let batas;
    const beres = (hasil) => {
      clearTimeout(batas);
      pemutar.onended = pemutar.onerror = pemutar.onplaying = null;
      if (batalkan === batal) batalkan = null;
      selesai(hasil);
    };
    const batal = () => beres('batal');
    batalkan = batal;
    batas = setTimeout(() => { pemutar.pause(); beres('hilang'); }, batasMuat);
    pemutar.onplaying = () => clearTimeout(batas);
    pemutar.onended = () => beres('ok');
    pemutar.onerror = () => beres('hilang');
    pemutar.src = url;
    pemutar.play().catch((e) => {
      if (e.name === 'NotAllowedError') beres('diblokir');
      else if (e.name !== 'AbortError') beres('hilang');
    });
  });
}

/* MP3 lebih dulu, lalu cadangan. File yang tidak ada diingat agar ketukan
   berikutnya langsung bersuara tanpa menunggu. */
const mp3Hilang = new Set();
async function mp3AtauCadangan(url, cadangan, g) {
  if (!mp3Hilang.has(url)) {
    const hasil = await putarMp3(url, 4000);
    if (!masihGiliran(g) || hasil === 'ok') return;
    if (hasil === 'hilang' && navigator.onLine) mp3Hilang.add(url);
  }
  await cadangan();
}

function bunyikanTeks(b, g) {
  const ucap = () => bicara(b.ucap ?? b.teks, b.bahasa);
  if (b.phonics && PENGATURAN.pakaiMp3Phonics) {
    return mp3AtauCadangan(`${PENGATURAN.folderPhonics}${b.phonics}.mp3`, ucap, g);
  }
  return ucap();
}

/* ---------- Rekaman hijaiyah dan kata Al-Qur'an ----------
   Mesin suara sering keliru melafalkan huruf Arab, jadi bagian mengaji hanya
   memakai rekaman manusia dari suara.js. File itu besar, maka dimuat belakangan. */
let janjiRekaman;
function muatRekaman() {
  janjiRekaman ??= new Promise((selesai, gagal) => {
    const skrip = el('script', { src: 'suara.js' });
    skrip.onload = selesai;
    skrip.onerror = () => { janjiRekaman = undefined; skrip.remove(); gagal(new Error('suara.js')); };
    document.head.append(skrip);
  });
  return janjiRekaman;
}
const alamatRekaman = new Map();
function ambilRekaman(nama) {
  if (!alamatRekaman.has(nama)) {
    const isi = Uint8Array.from(atob(window.REKAMAN[nama]), (c) => c.charCodeAt(0));
    alamatRekaman.set(nama, URL.createObjectURL(new Blob([isi], { type: 'audio/mpeg' })));
  }
  return alamatRekaman.get(nama);
}

async function bunyikanRekaman(nama, g) {
  if (!window.REKAMAN) {
    try {
      await muatRekaman();
    } catch {
      pesan('Rekaman suara belum termuat. Periksa sambungan internet, lalu coba lagi.');
      return;
    }
    if (!masihGiliran(g)) return;
  }
  await putarMp3(ambilRekaman(nama));
}

function bunyikanHijaiyah(h, tanda, g) {
  const nama = h.file + (tanda === 'polos' ? '' : `-${tanda}`);
  const rekaman = () => bunyikanRekaman(`h-${nama}`, g);
  return PENGATURAN.pakaiRekamanSendiri
    ? mp3AtauCadangan(`${PENGATURAN.folderHijaiyah}${nama}.mp3`, rekaman, g)
    : rekaman();
}

/* 'كَتَبَ' menjadi [{ h: kaf, tanda: 'fathah' }, { h: ta, ... }, ...] */
const HARAKAT = { '\u064E': 'fathah', '\u0650': 'kasrah', '\u064F': 'dammah' };
const uraiSuku = (arab) => [...arab.matchAll(/(.)([\u064E\u0650\u064F])/g)].map(([, huruf, tanda]) => ({
  h: HIJAIYAH.find((x) => x.huruf === huruf), tanda: HARAKAT[tanda],
}));
async function bunyikanSuku(suku, g, saatMulai) {
  for (const [i, { h, tanda }] of suku.entries()) {
    saatMulai?.(i);
    await bunyikanHijaiyah(h, tanda, g);
    if (!masihGiliran(g)) return;
  }
}

/* iOS baru mengizinkan suara setelah dipakai sekali di dalam ketukan */
document.addEventListener('click', () => {
  if (mesinBicara) {
    const u = new SpeechSynthesisUtterance(' ');
    u.volume = 0;
    mesinBicara.speak(u);
  }
  pemutar.src = 'data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQIAAACAgA==';
  pemutar.play().catch(() => {});
}, { once: true, capture: true });
mesinBicara?.getVoices(); // memancing browser memuat daftar suara lebih awal

/* Nada pendek untuk benar dan salah, tanpa file audio */
let konteksNada;
function nada(frekuensi, lama = 0.16) {
  try {
    konteksNada ??= new (window.AudioContext || window.webkitAudioContext)();
    konteksNada.resume();
    frekuensi.forEach((f, i) => {
      const t = konteksNada.currentTime + i * lama * 0.75;
      const osc = konteksNada.createOscillator();
      const vol = konteksNada.createGain();
      osc.type = 'triangle';
      osc.frequency.value = f;
      vol.gain.setValueAtTime(0.0001, t);
      vol.gain.exponentialRampToValueAtTime(0.18, t + 0.02);
      vol.gain.exponentialRampToValueAtTime(0.0001, t + lama);
      osc.connect(vol).connect(konteksNada.destination);
      osc.start(t);
      osc.stop(t + lama);
    });
  } catch { /* tanpa nada pun kuis tetap jalan */ }
}

/* ---------- Animasi ---------- */
function ulangAnimasi(e, kelas) {
  e.classList.remove(kelas);
  void e.offsetWidth;
  e.classList.add(kelas);
}
async function sambilMenyala(e, janji) {
  e.classList.add('nyala');
  await janji;
  e.classList.remove('nyala');
}

const kanvas = $('#konfeti');
let kertas = [];
function konfeti(jumlah = 70) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const sedangJalan = kertas.length > 0;
  const skala = Math.min(devicePixelRatio || 1, 2);
  kanvas.width = innerWidth * skala;
  kanvas.height = innerHeight * skala;
  const c = kanvas.getContext('2d');
  c.setTransform(skala, 0, 0, skala, 0, 0);
  for (let i = 0; i < jumlah; i++) {
    kertas.push({
      x: innerWidth / 2, y: innerHeight * 0.45,
      vx: (Math.random() - 0.5) * 16, vy: -6 - Math.random() * 11,
      putar: Math.random() * 6, laju: (Math.random() - 0.5) * 0.3,
      ukuran: 9 + Math.random() * 10, bintang: Math.random() < 0.4,
      warna: ['#ffc93c', '#ff7f6b', '#4bb4ff', '#5bd07f', '#a585ff', '#ff86bd'][i % 6],
    });
  }
  if (sedangJalan) return;
  let lalu = performance.now();
  requestAnimationFrame(function gambar(kini) {
    const dt = Math.min((kini - lalu) / 16.7, 3);
    lalu = kini;
    c.clearRect(0, 0, innerWidth, innerHeight);
    kertas = kertas.filter((k) => k.y < innerHeight + 30);
    for (const k of kertas) {
      k.vy += 0.35 * dt; k.vx *= 0.985 ** dt;
      k.x += k.vx * dt; k.y += k.vy * dt; k.putar += k.laju * dt;
      c.save();
      c.translate(k.x, k.y);
      c.rotate(k.putar);
      c.fillStyle = k.warna;
      if (k.bintang) {
        c.beginPath();
        for (let i = 0; i < 10; i++) {
          const r = i % 2 ? k.ukuran * 0.42 : k.ukuran;
          c.lineTo(Math.sin(i * Math.PI / 5) * r, -Math.cos(i * Math.PI / 5) * r);
        }
        c.fill();
      } else c.fillRect(-k.ukuran / 2, -k.ukuran / 4, k.ukuran, k.ukuran / 2);
      c.restore();
    }
    if (kertas.length) requestAnimationFrame(gambar);
  });
}

/* =====================================================================
   KARTU
   ===================================================================== */
const tulisHijaiyah = (h, tanda) => (h.file === 'alif' ? TANDA[tanda].alif : h.huruf + TANDA[tanda].tulis);
const latinHijaiyah = (h, tanda) => (tanda === 'polos' ? h.nama : h.latin + TANDA[tanda].latin);

/* Mewarnai satu suku di dalam kata Arab. Penyambung (ZWJ) menjaga huruf di kedua
   sisi tetap bersambung walau berada di elemen yang berbeda. */
const PUTUS = 'اءأإآؤدذرزوىة';
function kataBersorot(kata, huruf, tanda) {
  const l = huruf === 'ا' ? '[اءأإئؤ]' : huruf === 'ت' ? '[تة]' : huruf;
  const V = '[\\u064B-\\u0652]';
  const pola = {
    fathatain: `${l}${V}*\\u064B${V}*[اى]?$`, kasratain: `${l}${V}*\\u064D${V}*$`, dammatain: `${l}${V}*\\u064C${V}*$`,
    'mad-a': huruf === 'ا' ? 'اٰ' : `${l}\\u0651?\\u064E\\u0651?ا`,
    'mad-i': `${l}\\u0651?\\u0650\\u0651?يْ`, 'mad-u': `${l}\\u0651?\\u064F\\u0651?وْ`,
  }[tanda];
  const cocok = kata.match(new RegExp(pola));
  if (!cocok) return [kata];
  const awal = kata.slice(0, cocok.index);
  const akhir = kata.slice(cocok.index + cocok[0].length);
  const ujung = (t) => [...t.replace(/[\u064B-\u0670\u06D6-\u06ED]/g, '')].pop();
  const sambung = (kiri, kanan) => (kiri && kanan && !PUTUS.includes(ujung(kiri)) && !/^[ء]/.test(kanan) ? '\u200D' : '');
  const a = sambung(awal, cocok[0]);
  const b = sambung(cocok[0], akhir);
  return [awal + a, el('span', { class: 'sorot' }, a + cocok[0] + b), b + akhir];
}

/* Kartu satu bunyi: vokal, suku kata, letter sounds, sight words */
function kartuBunyi(b, i) {
  if (b.kalimat) return kartuKalimat(b, i);
  const ketuk = async () => {
    const g = mulaiSuara();
    ulangAnimasi(kartu, 'pop');
    await sambilMenyala(kartu, (async () => {
      await bunyikanTeks(b, g);
      if (b.contoh && masihGiliran(g)) await bicara(b.contoh, b.bahasa);
    })());
  };
  const kartu = el('button', {
    class: `balok kartu ${warna(i)} flex flex-col items-center justify-center gap-1`, onclick: ketuk,
  },
  el('span', { class: 'baca huruf-besar', lang: b.bahasa }, b.besar ? `${b.besar} ${b.teks}` : b.teks),
  b.emoji && el('span', { class: 'flex items-center gap-2' },
    el('span', { class: 'emoji', 'aria-hidden': 'true' }, b.emoji),
    el('span', { class: 'baca text-xl', lang: b.bahasa }, b.contoh)));
  return kartu;
}

function kartuKalimat(b, i) {
  const bunyikan = (target, teks) => {
    mulaiSuara();
    ulangAnimasi(target, 'pop');
    sambilMenyala(target, bicara(teks, b.bahasa));
  };
  const kartu = el('div', { class: `balok kartu ${warna(i)} flex flex-col items-center justify-between gap-2` },
    el('button', {
      class: 'baca huruf-besar w-full flex-1 bg-transparent', lang: 'en',
      onclick: () => bunyikan(kartu, b.teks),
    }, b.teks),
    el('button', {
      class: 'kalimat baca', lang: 'en',
      onclick: (e) => bunyikan(e.currentTarget, b.kalimat),
    }, `${b.emoji} ${b.kalimat}`));
  return kartu;
}

/* Kartu kata: ketuk gambar untuk mengeja lalu membaca utuh, ketuk potongan untuk satu bunyi */
function kartuKata(k, i) {
  const potongan = k.potongan.map((p) => el('button', {
    class: `potongan baca ${k.teks.length > 6 ? 'kecil' : ''}`, lang: k.bahasa,
    onclick: (e) => {
      const g = mulaiSuara();
      ulangAnimasi(e.currentTarget, 'pop');
      sambilMenyala(e.currentTarget, bunyikanTeks({ ...p, bahasa: k.bahasa }, g));
    },
  }, p.teks));
  const eja = async () => {
    const g = mulaiSuara();
    ulangAnimasi(kartu, 'pop');
    for (const [n, p] of k.potongan.entries()) {
      await sambilMenyala(potongan[n], bunyikanTeks({ ...p, bahasa: k.bahasa }, g));
      if (!masihGiliran(g)) return;
    }
    await sambilMenyala(kartu, bicara(k.teks, k.bahasa));
  };
  const kartu = el('div', { class: `balok kata ${warna(i)} flex flex-col items-center gap-3 px-2 pb-4 pt-3` },
    el('button', { class: 'emoji w-full bg-transparent pt-2', 'aria-label': k.teks, onclick: eja }, k.emoji),
    el('div', { class: 'flex justify-center gap-1 sm:gap-1.5' }, potongan));
  return kartu;
}

const kisi = (kelas, ...anak) => el('div', { class: `grid gap-3 sm:gap-4 ${kelas}` }, ...anak);
const KISI_KARTU = 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4';
const kisiUntuk = (item) => (item.length === 5 ? 'grid-cols-2 sm:grid-cols-5' : KISI_KARTU);
const kartuUntuk = (b, i) => (b.potongan ? kartuKata(b, i) : kartuBunyi(b, i));

/* =====================================================================
   HALAMAN
   Alamat: #/  #/masuk  #/indo  #/indo/2  #/ngaji/3/112  #/iqra/2/5  #/kuis  #/kuis/indo  #/kuis/indo/2
   ===================================================================== */
const pilihanTerakhir = {}; // kelompok atau harakat yang terakhir dibuka di tiap level

function maskot() {
  const t = document.createElement('template');
  t.innerHTML = `<svg class="maskot" viewBox="0 0 100 100" aria-hidden="true">
    <path fill="#ffd21f" stroke="#e09a00" d="M50 7l12.900 26.500 29 4.100-21.100 20.300 5.100 28.900L50 73.200 24.100 86.800l5.100-28.900L8.100 37.600l29-4.100z"/>
    <circle class="mata" cx="41" cy="46" r="4"/><circle class="mata" cx="59" cy="46" r="4"/>
    <path fill="none" stroke="#22305f" d="M42 56q8 8 16 0"/></svg>`;
  return t.content.firstElementChild;
}

/* Masuk: ketik nama, atau ketuk nama yang sudah ada */
function halamanMasuk() {
  const isian = el('input', {
    type: 'text', id: 'nama', class: 'isian baca', maxlength: 20, required: true,
    autocomplete: 'off', autocapitalize: 'words', spellcheck: 'false', enterkeyhint: 'go', placeholder: 'Tulis namamu',
  });
  const mulai = (nama) => {
    const g = mulaiSuara();
    if (!masuk(nama)) { ulangAnimasi(isian, 'pop'); isian.focus(); return; }
    if (location.hash === '#/masuk') history.replaceState(null, '', '#/');
    tampilkanHalaman();
    if (masihGiliran(g + 1)) bicara(`Halo, ${anak}!`, 'id-ID');
  };
  layar.append(el('div', { class: 'mx-auto flex w-full max-w-md flex-col items-center gap-5' },
    maskot(),
    daftarAnak.length > 0 && el('p', { class: 'judul text-3xl' }, 'Siapa yang belajar?'),
    daftarAnak.length > 0 && el('div', { class: 'flex w-full flex-col gap-3' }, daftarAnak.map((n, i) => el('div', { class: 'flex items-center gap-3' },
      el('button', {
        class: `balok ${warna(i)} nama-anak min-w-0 flex-1 px-5 py-4 text-2xl`, onclick: () => mulai(n),
      }, n),
      el('button', {
        class: 'tombol-bulat', 'aria-label': `Hapus ${n}`,
        onclick: () => {
          if (!confirm(`Hapus ${n} beserta bintangnya dari perangkat ini?`)) return;
          hapusAnak(n);
          tampilkanHalaman();
        },
      }, ikon('hapus'))))),
    el('form', {
      class: 'flex w-full flex-col items-stretch gap-4',
      onsubmit: (e) => { e.preventDefault(); mulai(isian.value); },
    },
    el('label', { for: 'nama', class: `judul text-center ${daftarAnak.length ? 'text-xl' : 'text-3xl'}` },
      daftarAnak.length ? 'Nama baru' : 'Halo! Siapa namamu?'),
    isian,
    el('button', { type: 'submit', class: 'balok hijau px-8 py-4 text-2xl' }, 'Mulai'))));
}

function halamanBeranda() {
  layar.append(
    // Ruang di kanan sapaan ditempati matahari dari gambar latar
    el('div', { class: 'sapaan mb-5' },
      el('div', { class: 'min-w-0' },
        el('p', { class: 'judul nama-anak text-3xl leading-tight sm:text-5xl' }, `Halo, ${anak}!`),
        el('p', { class: 'text-xl' }, 'Mau belajar apa?'),
        el('a', { href: '#/masuk', class: 'ganti-nama mt-2 inline-flex items-center' }, 'Ganti nama'))),
    el('div', { class: 'grid grid-cols-2 gap-3 sm:gap-4' },
      MODUL.map((m) => el('a', {
        href: `#/${m.id}`,
        class: `balok ${m.warna} flex flex-col items-center gap-2 p-3 text-center sm:flex-row sm:gap-4 sm:p-4 sm:text-left`,
      }, ikonBalok(m), el('span', { class: 'judul text-xl leading-tight sm:text-2xl' }, m.nama)))),
    tombolKuis('#/kuis'));
}

const ikonBalok = (x) => el('span', {
  class: `ikon-balok ${x.arab ? 'arab' : 'baca'} ${x.ikon.length > 4 ? 'panjang' : ''}`, 'aria-hidden': 'true',
}, x.ikon);

const tombolKuis = (href) => el('a', {
  href, class: 'balok ungu mx-auto mt-6 flex items-center justify-center gap-3 px-8 py-4 text-2xl',
}, ikon('suara'), 'Tebak Suara');

function halamanModul(m) {
  layar.append(
    el('div', { class: 'grid gap-4 sm:grid-cols-2' }, m.level.map((lv, i) => el('a', {
      href: `#/${m.id}/${i + 1}`, class: `balok ${warna(i)} flex items-center gap-4 p-4`,
    }, ikonBalok(lv), el('span', {},
      el('span', { class: 'block text-base' }, lv.label ?? `Level ${i + 1}`),
      el('span', { class: 'judul block text-2xl leading-tight' }, lv.judul))))),
    tombolKuis(`#/kuis/${m.id}`));
}

function halamanLevel(m, nomor) {
  const lv = m.level[nomor - 1];
  if (lv.jenis === 'surah') return halamanDaftarSurah();
  if (lv.jenis === 'iqra') return halamanJilid(m, nomor, lv);
  if (lv.jenis === 'hijaiyah') halamanHijaiyah(m, nomor, lv);
  else if (lv.jenis === 'kelompok') halamanKelompok(m, nomor, lv);
  else layar.append(kisi(kisiUntuk(lv.item), lv.item.map(kartuUntuk)));
  layar.append(tombolKuis(`#/kuis/${m.id}/${nomor}`));
}

function halamanKelompok(m, nomor, lv) {
  const kunci = `${m.id}/${nomor}`;
  const isi = el('div');
  const keping = lv.kelompok.map((k, i) => el('button', {
    class: 'keping baca', onclick: () => { mulaiSuara(); pilih(i); },
  }, k.label));
  const pilih = (i) => {
    pilihanTerakhir[kunci] = i;
    keping.forEach((k, n) => k.setAttribute('aria-pressed', n === i));
    // geser hanya deretnya, halaman tetap di tempat
    deret.scrollTo({ left: keping[i].offsetLeft - deret.clientWidth / 2 + keping[i].offsetWidth / 2, behavior: 'smooth' });
    const { item } = lv.kelompok[i];
    isi.replaceChildren(kisi(kisiUntuk(item), item.map((b, n) => kartuUntuk(b, n + i))));
  };
  const deret = el('div', { class: 'deret relative -mx-4 mb-4 flex gap-2 overflow-x-auto px-4 pb-2 pt-1' }, keping);
  layar.append(deret, isi);
  pilih(pilihanTerakhir[kunci] ?? 0);
}

function tombolTampil(label, nilai, ubah) {
  const t = el('button', {
    class: 'keping flex-none', 'aria-pressed': String(nilai),
    onclick: () => { nilai = !nilai; t.setAttribute('aria-pressed', nilai); ubah(nilai); },
  }, label);
  return t;
}
const tombolLatin = (gambarUlang) => tombolTampil('Latin', tampilLatin, (v) => {
  tampilLatin = v; simpan.tulis('latin', v); gambarUlang();
});

function kartuArab(isi, latin, i, bunyikan) {
  const kartu = el('button', {
    class: `balok kartu-arab ${warna(i)} flex flex-col items-center justify-center`,
    onclick: () => {
      const g = mulaiSuara();
      ulangAnimasi(kartu, 'pop');
      sambilMenyala(kartu, bunyikan(g));
    },
  }, el('span', { class: 'arab', lang: 'ar' }, isi), latin);
  return kartu;
}

function halamanHijaiyah(m, nomor, lv) {
  const kunci = `${m.id}/${nomor}`;
  let tanda = pilihanTerakhir[kunci] ?? lv.awal;
  const contoh = HIJAIYAH[1]; // ba, sebagai contoh bentuk harakat
  const adaKata = (t) => KATA_TANDA[t]; // tanwin dan mad memakai kata Al-Qur'an
  const isi = el('div', { dir: 'rtl' });
  const latinKartu = [];

  const gambar = () => {
    latinKartu.length = 0;
    const kelas = adaKata(tanda) ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5' : 'grid-cols-3 sm:grid-cols-4 lg:grid-cols-7';
    isi.className = `grid gap-3 sm:gap-4 ${kelas}`;
    const huruf = adaKata(tanda) ? HIJAIYAH.filter((h) => adaKata(tanda)[h.huruf]) : HIJAIYAH;
    isi.replaceChildren(...huruf.map((h, i) => {
      const [kata, rekaman, latinKata] = adaKata(tanda)?.[h.huruf] ?? [];
      const latin = el('span', { class: 'latin baca text-xl', dir: 'ltr' }, latinKata ?? latinHijaiyah(h, tanda));
      latinKartu.push(latin);
      return kartuArab(kata ? kataBersorot(kata, h.huruf, tanda) : tulisHijaiyah(h, tanda), latin, i,
        (g) => (kata ? bunyikanRekaman(`k-${rekaman}`, g) : bunyikanHijaiyah(h, tanda, g)));
    }));
    aturLatin();
  };
  const aturLatin = () => latinKartu.forEach((l) => { l.hidden = !tampilLatin; });

  const tombol = lv.tanda.map((grup) => grup.map((t) => el('button', {
    class: 'keping keping-tanda flex flex-1 flex-col items-center justify-center', 'data-tanda': t,
    onclick: () => { mulaiSuara(); pilih(t); },
  }, el('span', { class: 'arab', 'aria-hidden': 'true' }, tulisHijaiyah(contoh, t)),
  el('span', { class: 'text-base leading-tight' }, TANDA[t].label))));
  const pilih = (t) => {
    tanda = t;
    pilihanTerakhir[kunci] = t;
    tombol.flat().forEach((b) => b.setAttribute('aria-pressed', b.dataset.tanda === t));
    gambar();
  };

  layar.append(
    el('div', { class: 'mb-3 grid gap-3 sm:grid-flow-col sm:auto-cols-fr' },
      tombol.map((grup) => el('div', { class: 'flex gap-2' }, grup))),
    el('div', { class: 'mb-4 flex justify-end' }, tombolLatin(aturLatin)),
    isi);
  pilih(tanda);
}

/* ---------- Surah ---------- */
/* Ayat Al-Qur'an sengaja tidak dibacakan mesin suara, agar tajwidnya tidak keliru */
async function putarMurottal(surah, ayat, global, g) {
  let hasil;
  for (const sumber of PENGATURAN.murottal) {
    hasil = await putarMp3(sumber(surah, ayat, global));
    if (!masihGiliran(g) || hasil !== 'hilang') break;
  }
  if (masihGiliran(g) && hasil !== 'ok') {
    pesan('Murottal belum bisa diputar. Periksa sambungan internet, lalu coba lagi.');
  }
  return hasil;
}

function halamanDaftarSurah() {
  layar.append(el('div', { class: 'grid gap-4 sm:grid-cols-2' }, SURAH.map((s, i) => el('a', {
    href: `#/ngaji/3/${s.nomor}`, class: `balok ${warna(i)} flex items-center justify-between gap-3 p-5`,
  }, el('span', {},
    el('span', { class: 'judul block text-2xl leading-tight' }, s.nama),
    el('span', { class: 'block text-base' }, `${s.arti}, ${s.ayat.length} ayat`)),
  el('span', { class: 'arab text-4xl leading-relaxed', lang: 'ar' }, s.arab)))));
}

function halamanSurah(s) {
  // Basmalah dibaca sebelum surah selain Al-Fatihah (di sana ia ayat pertama)
  const fatihah = SURAH.find((x) => x.nomor === 1);
  const daftar = s.ayat.map((a, i) => ({ ...a, label: i + 1, surah: s.nomor, ayat: i + 1, global: s.awal + i }));
  if (s.nomor !== 1) daftar.unshift({ ...fatihah.ayat[0], label: '', surah: 1, ayat: 1, global: 1 });

  const baris = daftar.map((a) => el('button', {
    class: 'balok polos ayat', onclick: () => putar([a]),
  },
  el('span', { class: 'mb-1 flex items-center justify-between', dir: 'ltr' },
    el('span', { class: 'nomor', 'aria-hidden': 'true' }, a.label || '✦'),
    ikon('suara')),
  el('span', { class: 'arab block', lang: 'ar' }, a.arab),
  el('span', { class: 'latin mt-1 block text-left' }, a.latin),
  el('span', { class: 'arti mt-1 block text-left' }, a.arti)));

  const tampilkan = () => baris.forEach((b) => {
    $('.latin', b).hidden = !tampilLatin;
    $('.arti', b).hidden = !tampilArti;
  });

  let memutarSemua = false;
  const tombolSemua = el('button', {
    class: 'balok pemutar hijau mx-auto mt-6 flex items-center justify-center gap-3 px-8 py-4 text-2xl',
    onclick: () => {
      if (memutarSemua) { mulaiSuara(); tandaiTombol(false); } else putar(daftar, true);
    },
  });
  const tandaiTombol = (aktif) => {
    memutarSemua = aktif;
    tombolSemua.replaceChildren(ikon(aktif ? 'henti' : 'putar', true), aktif ? 'Berhenti' : 'Putar semua');
  };

  async function putar(antrean, semua = false) {
    const g = mulaiSuara();
    tandaiTombol(semua);
    for (const a of antrean) {
      const b = baris[daftar.indexOf(a)];
      if (semua) b.scrollIntoView({ block: 'center', behavior: 'smooth' });
      else ulangAnimasi(b, 'pop');
      b.classList.add('nyala');
      const hasil = await putarMurottal(a.surah, a.ayat, a.global, g);
      if (!masihGiliran(g)) return;
      b.classList.remove('nyala');
      if (hasil !== 'ok') break;
    }
    tandaiTombol(false);
  }

  layar.append(
    el('div', { class: 'mb-4 flex justify-end gap-2' },
      tombolLatin(tampilkan),
      tombolTampil('Arti', tampilArti, (v) => { tampilArti = v; simpan.tulis('arti', v); tampilkan(); })),
    el('div', { class: 'flex flex-col gap-3' }, baris),
    tombolSemua);
  tandaiTombol(false);
  tampilkan();
}

/* =====================================================================
   IQRA 1 SAMPAI 6
   ===================================================================== */
function halamanJilid(m, nomor, lv) {
  layar.append(
    el('div', { class: 'grid gap-4 sm:grid-cols-2' }, lv.halaman.map((h, i) => el('a', {
      href: `#/${m.id}/${nomor}/${i + 1}`,
      class: `balok ${warna(i)} flex items-center gap-4 p-4`,
    },
    el('span', { class: 'nomor nomor-putih' }, i + 1),
    el('span', { class: h.arab ? 'arab flex-1 text-4xl leading-relaxed' : 'judul flex-1 text-xl leading-tight', lang: h.arab ? 'ar' : false }, h.judul),
    iqraSelesai.has(`${nomor}/${i + 1}`) && el('span', { class: 'text-3xl', role: 'img', 'aria-label': 'Selesai' }, '⭐')))),
    adaKuis(lv) && tombolKuis(`#/kuis/${m.id}/${nomor}`));
}

/* Kartu-kartu satu halaman: [{ kartu, bunyikan(g) }] */
function isiHalamanIqra(h) {
  const hasil = [];
  const tambah = (kelas, isi, bunyikan, latin) => {
    const i = hasil.length;
    const kartu = kartuArab(isi, latin && el('span', { class: 'latin baca text-lg', dir: 'ltr' }, latin), i, bunyikan);
    kartu.classList.add(...kelas.split(' '));
    hasil.push({ kartu, bunyikan });
  };
  const suku = (arab, kelas, isi = arab, saatMulai) => {
    const u = uraiSuku(arab);
    tambah(kelas, isi, (g) => bunyikanSuku(u, g, saatMulai), u.map((x) => latinHijaiyah(x.h, x.tanda)).join(''));
  };

  for (const x of h.huruf ?? []) suku(`${x}\u064E`, 'iqra-huruf');
  for (const p of h.pisah ?? []) {
    // huruf tetap terpisah, dan menyala bergantian saat dieja
    const potong = uraiSuku(p).map((x) => el('span', { class: 'suku' }, tulisHijaiyah(x.h, x.tanda)));
    suku(p, 'iqra-kata', el('span', { class: 'flex justify-center gap-2' }, potong),
      (i) => potong.forEach((s, n) => s.classList.toggle('dibaca', n === i)));
  }
  for (const x of h.bentuk ?? '') {
    const f = `${x}\u064E`;
    const bentuk = PUTUS.includes(x) ? [f, `ـ${f}`] : [`${f}ـ`, `ـ${f}ـ`, `ـ${f}`];
    suku(f, 'iqra-bentuk', el('span', { class: 'flex justify-center gap-5' }, bentuk.map((b) => el('span', {}, b))));
  }
  for (const s of h.suku?.split(' ') ?? []) suku(s, 'iqra-kata');
  for (const [arab, rekaman, latin] of h.kata ?? []) tambah('iqra-kata', arab, (g) => bunyikanRekaman(`k-${rekaman}`, g), latin);
  for (const [arab, surah, ayat, global] of h.ayat ?? []) tambah('iqra-ayat', arab, (g) => putarMurottal(surah, ayat, global, g));
  return hasil;
}

function halamanIqra(m, nomor, lv, ke) {
  const h = lv.halaman[ke - 1];
  pilihanTerakhir[`${m.id}/${nomor}`] = ke - 1; // kuis mengutamakan halaman ini
  const isi = isiHalamanIqra(h);
  const aturLatin = () => layar.querySelectorAll('.latin').forEach((l) => { l.hidden = !latinIqra; });

  let memutar = false;
  const tombolSemua = el('button', {
    class: 'balok hijau flex flex-1 items-center justify-center gap-3 px-4 py-4 text-xl sm:text-2xl',
    onclick: async () => {
      if (memutar) { mulaiSuara(); tandai(false); return; }
      const g = mulaiSuara();
      tandai(true);
      for (const { kartu, bunyikan } of isi) {
        kartu.scrollIntoView({ block: 'center', behavior: 'smooth' });
        await sambilMenyala(kartu, bunyikan(g));
        if (!masihGiliran(g)) return;
        await jeda(350);
        if (!masihGiliran(g)) return;
      }
      tandai(false);
    },
  });
  const tandai = (aktif) => {
    memutar = aktif;
    tombolSemua.replaceChildren(ikon(aktif ? 'henti' : 'putar', true), aktif ? 'Berhenti' : 'Putar');
  };
  tandai(false);

  const kunci = `${nomor}/${ke}`;
  const terakhir = ke === lv.halaman.length;
  const lanjut = el('a', {
    class: 'balok kuning flex flex-1 items-center justify-center gap-2 px-4 py-4 text-xl sm:text-2xl',
    href: terakhir ? `#/${m.id}/${nomor}` : `#/${m.id}/${nomor}/${ke + 1}`,
    onclick: () => {
      if (iqraSelesai.has(kunci)) return;
      iqraSelesai.add(kunci);
      simpan.tulis(`iqra/${anak}`, [...iqraSelesai]);
      tambahBintang();
      konfeti();
    },
  }, terakhir ? 'Selesai' : 'Lanjut', ikon('lanjut'));

  const pilihLatin = tombolTampil('Latin', latinIqra, (v) => { latinIqra = v; simpan.tulis('latin-iqra', v); aturLatin(); });
  // Satu ketukan membatalkan "Putar semua", jadi tombolnya ikut dikembalikan
  const kisiKartu = el('div', { class: 'iqra-kisi grid gap-3 sm:gap-4', dir: 'rtl', onclick: () => memutar && tandai(false) }, isi.map((x) => x.kartu));
  layar.append(
    el('div', { class: 'mb-4 flex items-center justify-between gap-3' },
      el('p', { class: 'catatan min-w-0 flex-1' },
        !h.arab && el('strong', { class: 'block text-xl' }, h.judul), h.catatan ?? 'Dengar, lalu tirukan.'),
      !h.ayat && pilihLatin),
    kisiKartu,
    el('div', { class: 'pemutar mt-6 flex gap-3' }, tombolSemua, lanjut));
  aturLatin();
}

/* =====================================================================
   KUIS TEBAK SUARA
   ===================================================================== */
const JUMLAH_SOAL = 5;

function halamanPilihKuis() {
  layar.append(el('div', { class: 'grid gap-4 sm:grid-cols-2' }, MODUL.map((m) => el('a', {
    href: `#/kuis/${m.id}`, class: `balok ${m.warna} flex items-center gap-4 p-4`,
  }, ikonBalok(m), el('span', { class: 'judul text-2xl leading-tight' }, m.nama)))));
}

/* Level yang bisa dikuiskan. Iqra dikuiskan per halaman, kecuali halaman ayat. */
const adaKuis = (lv) => lv.jenis !== 'surah' && !(lv.jenis === 'iqra' && lv.halaman.some((h) => h.ayat));
const soalKata = ([arab, rekaman]) => ({
  kunci: arab, mirip: arab, arab: true, teks: arab, bunyikan: (g) => bunyikanRekaman(`k-${rekaman}`, g),
});
const soalSuku = (arab) => {
  const u = uraiSuku(arab);
  return {
    kunci: arab, mirip: u.length > 1 ? arab : u[0].h.mirip + u[0].tanda, arab: true, teks: arab,
    bunyikan: (g) => bunyikanSuku(u, g),
  };
};

/* Kumpulan soal. Setiap soal: { kunci, mirip, isi(), bunyikan(g), emoji } */
function kumpulanSoal(m, nomor) {
  const lv = m.level[nomor - 1];
  if (lv.jenis === 'hijaiyah') {
    const tanda = pilihanTerakhir[`${m.id}/${nomor}`] ?? lv.awal;
    if (KATA_TANDA[tanda]) return [Object.values(KATA_TANDA[tanda]).map(soalKata)];
    return [HIJAIYAH.map((h) => ({
      kunci: h.file, mirip: h.mirip, arab: true, teks: tulisHijaiyah(h, tanda),
      bunyikan: (g) => bunyikanHijaiyah(h, tanda, g),
    }))];
  }
  if (lv.jenis === 'iqra') {
    return lv.halaman.map((h) => {
      if (h.kata) return h.kata.map(soalKata);
      if (h.suku) return h.suku.split(' ').map(soalSuku);
      // Jilid 1: huruf yang sudah dikenal sampai halaman ini
      return lv.halaman.slice(0, lv.halaman.indexOf(h) + 1).flatMap((x) => x.huruf).map((x) => soalSuku(`${x}\u064E`));
    });
  }
  const kelompok = lv.kelompok ? lv.kelompok.map((k) => k.item) : [lv.item];
  return kelompok.map((item) => item.map((b) => ({
    kunci: b.teks, mirip: b.mirip ?? b.teks, teks: b.teks, bahasa: b.bahasa, emoji: b.emoji,
    bunyikan: (g) => bunyikanTeks(b, g),
  })));
}

function buatSoal(m, nomor, sudah) {
  const levelBisa = m.level.map((_, i) => i + 1).filter((n) => adaKuis(m.level[n - 1]));
  const kumpulan = kumpulanSoal(m, nomor ?? acak(levelBisa)[0]);
  // Di dalam satu level, utamakan kelompok yang sedang dibuka anak
  const dibuka = nomor && pilihanTerakhir[`${m.id}/${nomor}`];
  const kelompok = kumpulan[dibuka] ?? acak(kumpulan)[0];
  const calon = kelompok.filter((s) => !sudah.has(s.kunci));
  const benar = acak(calon.length ? calon : kelompok)[0];
  const pilihan = [benar];
  for (const s of acak(kelompok)) {
    if (pilihan.length === 3) break;
    if (pilihan.every((p) => p.mirip !== s.mirip)) pilihan.push(s);
  }
  return { benar, pilihan: acak(pilihan) };
}

function halamanKuis(m, nomor) {
  let soalKe = 0;
  const sudah = new Set();
  const titik = Array.from({ length: JUMLAH_SOAL }, () => el('span', { class: 'titik' }, '⭐'));
  const arena = el('div', { class: 'flex flex-1 flex-col items-center gap-8' });
  layar.append(el('div', { class: 'mb-4 flex justify-center gap-2', 'aria-hidden': 'true' }, titik), arena);

  const soalBaru = () => {
    const { benar, pilihan } = buatSoal(m, nomor, sudah);
    sudah.add(benar.kunci);
    let terjawab = false;

    const dengar = async () => {
      const g = mulaiSuara();
      pengeras.classList.remove('menunggu');
      await sambilMenyala(pengeras, benar.bunyikan(g));
      if (masihGiliran(g) && !terjawab) pengeras.classList.add('menunggu');
    };
    const pengeras = el('button', {
      class: 'balok ungu pengeras menunggu grid place-items-center', 'aria-label': 'Dengarkan lagi', onclick: dengar,
    }, ikon('suara'));

    const jawab = async (s, kartu) => {
      if (terjawab) return;
      if (s !== benar) {
        kartu.classList.add('salah');
        kartu.disabled = true;
        const g = mulaiSuara();
        nada([240, 190]);
        await jeda(500);
        if (masihGiliran(g)) dengar();
        return;
      }
      terjawab = true;
      const g = mulaiSuara();
      pengeras.classList.remove('menunggu');
      kartu.classList.add('benar');
      ulangAnimasi(kartu, 'pop');
      if (s.emoji) kartu.append(el('span', { class: 'text-5xl', 'aria-hidden': 'true' }, s.emoji));
      titik[soalKe].classList.add('dapat');
      tambahBintang();
      konfeti();
      nada([523, 659, 784]);
      await jeda(550);
      if (!masihGiliran(g)) return;
      await bicara(acak(['Hebat!', 'Pintar!', 'Benar!', 'Bagus sekali!'])[0], 'id-ID');
      await jeda(500);
      if (!masihGiliran(g)) return;
      soalKe++;
      if (soalKe < JUMLAH_SOAL) soalBaru(); else selesai();
    };

    arena.replaceChildren(pengeras, el('div', { class: 'grid w-full grid-cols-3 gap-3 sm:gap-5' },
      pilihan.map((s, i) => {
        const kartu = el('button', {
          class: `balok pilihan ${warna(soalKe + i)} flex flex-col items-center justify-center`,
          onclick: () => jawab(s, kartu),
        }, el('span', { class: s.arab ? `arab ${s.teks.length > 5 ? 'panjang' : ''}` : `baca ${s.teks.length > 5 ? 'panjang' : ''}`, lang: s.arab ? 'ar' : s.bahasa }, s.teks));
        return kartu;
      })));
    dengar();
  };

  const selesai = () => {
    mulaiSuara();
    konfeti(160);
    nada([523, 659, 784, 1047], 0.22);
    arena.replaceChildren(
      el('p', { class: 'judul pop text-center text-5xl' }, 'Hore, selesai!'),
      el('p', { class: 'text-7xl', 'aria-hidden': 'true' }, '🏆'),
      el('div', { class: 'flex flex-wrap justify-center gap-4' },
        el('button', { class: 'balok hijau px-8 py-4 text-2xl', onclick: () => tampilkanHalaman() }, 'Main lagi'),
        el('a', { href: '#/', class: 'balok kuning px-8 py-4 text-2xl' }, 'Beranda')));
  };

  soalBaru();
}

/* =====================================================================
   PENGATUR HALAMAN
   ===================================================================== */
function tampilkanHalaman() {
  mulaiSuara();
  const [a, b, c] = location.hash.replace(/^#\/?/, '').split('/');
  const cariModul = (id) => MODUL.find((m) => m.id === id);
  layar.replaceChildren();

  let judul = 'Anak Pintar';
  let kembali = '#/';
  const m = cariModul(a === 'kuis' ? b : a);
  const nomor = Number(a === 'kuis' ? c : b);
  const lv = m?.level[nomor - 1];
  const halaman = lv?.jenis === 'iqra' && lv.halaman[Number(c) - 1];
  const surah = lv?.jenis === 'surah' && SURAH.find((s) => s.nomor === Number(c));

  if (m?.id === 'ngaji' || m?.id === 'iqra') muatRekaman().catch(() => {});

  if (!anak || a === 'masuk') {
    halamanMasuk();
  } else if (a === 'kuis') {
    judul = 'Tebak Suara';
    if (!m) halamanPilihKuis();
    else {
      const bisa = lv && adaKuis(lv);
      kembali = bisa ? `#/${m.id}/${nomor}` : `#/${m.id}`;
      halamanKuis(m, bisa ? nomor : undefined);
    }
  } else if (surah) {
    judul = surah.nama;
    kembali = `#/${m.id}/${nomor}`;
    halamanSurah(surah);
  } else if (a !== 'kuis' && halaman) {
    judul = `${lv.label} hal. ${c}`;
    kembali = `#/${m.id}/${nomor}`;
    halamanIqra(m, nomor, lv, Number(c));
  } else if (lv) {
    judul = lv.label ?? lv.judul;
    kembali = `#/${m.id}`;
    halamanLevel(m, nomor);
  } else if (m) {
    judul = m.nama;
    halamanModul(m);
  } else halamanBeranda();

  $('#judul').textContent = judul;
  $('#kembali').href = kembali;
  document.body.classList.toggle('beranda', !a || !anak);
  $('#kembali').hidden = !a || !anak;
  document.title = a ? `${judul} | Anak Pintar Baca Mengaji` : 'Anak Pintar Baca Mengaji';
  scrollTo({ top: 0, behavior: 'instant' });
}

muatKemajuan();
addEventListener('hashchange', () => { tampilkanHalaman(); layar.focus({ preventScroll: true }); });
addEventListener('pagehide', mulaiSuara);
document.addEventListener('visibilitychange', () => { if (document.hidden) mulaiSuara(); });
tampilkanHalaman();

/* ---------- Latar bergerak ----------
   Benda di langit dipotong dari gambar latar dan dikumpulkan di latar-gerak.webp.
   Tiap baris: x, y, lebar, tinggi di lembar itu; x, y di gambar latar utuh;
   nama gerakan di style.css; lama gerakan dan titik mulainya (detik); lalu bila
   perlu, letak khusus di potongan tanah supaya tidak tertutup tombol di HP. */
const LEMBAR = [1200, 829];
const BENDA = [
  [0, 0, 344, 344, 2203, 78, 'putar', 90, 0], // sinar matahari
  [479, 348, 216, 216, 2267, 142, 'goyang', 9, 0], // wajah matahari
  [348, 0, 350, 286, 2338, 226, 'awan-kanan', 26, 0], // awan
  [0, 603, 300, 162, 1806, 98, 'awan-tengah', 30, -11], // awan
  [0, 348, 475, 251, 334, 76, 'awan-tengah', 36, -20], // awan
  [702, 0, 340, 265, 0, 255, 'awan-kiri', 30, -6], // awan
  [304, 603, 34, 120, 594, 474, 'apung', 9, -2, [215, 560]], // alif
  [691, 603, 118, 102, 1992, 553, 'apung', 10, -6, [55, 325]], // ba
  [813, 603, 118, 89, 536, 900, 'apung', 11, -4, [105, 478]], // ta
  [456, 603, 120, 104, 1910, 866, 'apung', 9, -7], // tsa
  [171, 769, 45, 59, 2239, 597, 'apung', 7, 0], // huruf A
  [273, 769, 41, 58, 2285, 592, 'apung', 7, -2], // huruf B
  [432, 769, 43, 57, 2327, 588, 'apung', 7, -4], // huruf C
  [699, 348, 202, 187, 295, 572, 'layang', 10, -3], // layang-layang
  [0, 769, 48, 60, 836, 161, 'ayunan', 7, -1], // nada
  [318, 769, 49, 58, 496, 731, 'ayunan', 8, -5], // nada
  [52, 769, 52, 60, 2566, 105, 'ayunan', 7, -3], // nada
  [1031, 603, 58, 70, 2152, 683, 'ayunan', 8, -2], // nada
  [533, 769, 49, 50, 196, 180, 'ayunan', 9, -4], // bintang
  [108, 769, 59, 60, 413, 372, 'ayunan', 10, -1], // bintang
  [1093, 603, 62, 63, 175, 579, 'ayunan', 9, -6], // bintang
  [627, 769, 33, 33, 886, 122, 'ayunan', 8, -3], // bintang
  [371, 769, 57, 58, 2107, 367, 'ayunan', 9, -2], // bintang
  [586, 769, 37, 38, 2192, 464, 'ayunan', 8, -5], // bintang
  [479, 769, 50, 51, 2461, 540, 'ayunan', 10, -7], // bintang
  [220, 769, 49, 59, 394, 823, 'kelip', 5, -1], // kilau
  [580, 603, 107, 103, 336, 942, 'kupu', 12, -3], // kupu-kupu
  [935, 603, 92, 85, 1858, 1080, 'kupu', 14, -8], // kupu-kupu
  [342, 603, 110, 110, 2480, 1200, 'kupu', 13, -5], // kupu-kupu
];
/* Bagian gambar utuh yang dipakai tiap panggung: x, y, lebar, tinggi */
const PANGGUNG = {
  lebar: [0, 0, 2688, 1512],
  langit: [1760, 0, 928, 560],
  tanah: [1560, 480, 1128, 1032],
};

function pasangLatar() {
  const persen = (n) => `${+(n * 100).toFixed(3)}%`;
  for (const [nama, [px, py, pw, ph]] of Object.entries(PANGGUNG)) {
    const isi = BENDA.filter(([, , w, h, x, y, , , , tegak]) => {
      const tx = x + w / 2, ty = y + h / 2;
      if (nama === 'lebar') return true;
      if (tegak) return nama === 'tanah';
      // Di layar tegak tiap benda hanya muncul di satu potongan
      return tx > px && (nama === 'langit' ? ty < 540 : ty >= 540);
    });
    $('.awan').append(el('div', { class: `panggung ${nama}` }, isi.map(([sx, sy, w, h, x, y, gerak, lama, mulai, tegak]) => {
      const [kiri, atas] = nama === 'tanah' && tegak ? tegak : [x - px, y - py];
      const benda = el('i', { class: `benda ${gerak}` });
      Object.assign(benda.style, {
        left: persen(kiri / pw), top: persen(atas / ph),
        width: persen(w / pw), height: persen(h / ph),
        backgroundSize: `${persen(LEMBAR[0] / w)} ${persen(LEMBAR[1] / h)}`,
        backgroundPosition: `${persen(sx / (LEMBAR[0] - w))} ${persen(sy / (LEMBAR[1] - h))}`,
        animationDuration: `${lama}s`, animationDelay: `${mulai}s`,
      });
      return benda;
    })));
  }
}
pasangLatar();
