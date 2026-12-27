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
  cari: '<circle cx="10.500" cy="10.500" r="6"/><path d="M15 15l5 5"/>',
  hapus: '<path d="M6 6l12 12M18 6L6 18"/>',
  lanjut: '<path d="M9 5l7 7-7 7"/>',
  ulang: '<path d="M5 12a7 7 0 107-7H7M10.500 1.500L7 5l3.500 3.500"/>',
  beres: '<path d="M5 13l4.500 4.500L19 7"/>',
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
let tulisSelesai = new Set();
let hafalan = new Set(); // '112/1' berarti Al-Ikhlas ayat 1

function muatKemajuan() {
  jumlahBintang = anak ? simpan.baca(`bintang/${anak}`, 0) : 0;
  iqraSelesai = new Set(anak ? simpan.baca(`iqra/${anak}`, []) : []);
  tulisSelesai = new Set(anak ? simpan.baca(`tulis/${anak}`, []) : []);
  hafalan = new Set(anak ? simpan.baca(`hafalan/${anak}`, []) : []);
  pencarian = { teks: '', juz: juzDipilih = 30 };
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
  simpan.hapus(`tulis/${nama}`);
  simpan.hapus(`hafalan/${nama}`);
  if (anak === nama) { anak = undefined; simpan.hapus('anak-aktif'); }
  muatKemajuan();
}

/* ---------- Bahasa tampilan ----------
   tr('Halo, {nama}!', { nama }) mengembalikan teks menurut bahasa yang dipilih */
let bahasa = simpan.baca('bahasa', 'id') === 'en' ? 'en' : 'id';
const tr = (teks, isi = {}) =>
  ((bahasa === 'en' && KAMUS_EN[teks]) || teks).replace(/\{(\w+)\}/g, (semula, k) => isi[k] ?? semula);
const suaraTampilan = () => (bahasa === 'en' ? 'en-US' : 'id-ID');
const surahTampil = (s) => (bahasa === 'en' ? SURAH_EN[s.nomor] : null) ?? { arti: s.arti, ayat: s.ayat.map((a) => a.arti) };
const doaTampil = (d) => (bahasa === 'en' ? DOA_EN[d.gambar] : null) ?? d;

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
      pesanSekali('tts', tr('Browser ini belum bisa bersuara. Coba buka dengan Chrome atau Safari.'));
      return beres();
    }
    const { suara, kosong } = cariSuara(bahasa);
    if (!suara && !kosong) {
      pesanSekali(bahasa, tr('Suara Bahasa {bahasa} belum terpasang di perangkat ini.', { bahasa: tr(NAMA_BAHASA[bahasa.slice(0, 2)]) }));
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

/* Memutar satu MP3. Hasil: 'ok', 'hilang' (tidak ada / gagal dimuat), 'diblokir', atau 'batal'.
   Isi mulai dan sampai (detik) untuk memutar sebagian saja. */
function putarMp3(url, { batasMuat = 12000, mulai = 0, sampai = Infinity } = {}) {
  return new Promise((selesai) => {
    let batas;
    let pemantau;
    const beres = (hasil) => {
      clearTimeout(batas);
      clearInterval(pemantau);
      pemutar.muted = false;
      pemutar.onended = pemutar.onerror = pemutar.onplaying = pemutar.onloadedmetadata = null;
      if (batalkan === batal) batalkan = null;
      selesai(hasil);
    };
    const batal = () => beres('batal');
    batalkan = batal;
    batas = setTimeout(() => { pemutar.pause(); beres('hilang'); }, batasMuat);
    pemutar.onplaying = () => clearTimeout(batas);
    pemutar.onended = () => beres('ok');
    pemutar.onerror = () => beres('hilang');
    if (mulai || sampai < Infinity) {
      // Dibisukan sampai posisinya tiba, agar bagian sebelumnya tidak ikut terdengar
      pemutar.muted = mulai > 0;
      pemutar.onloadedmetadata = () => { if (mulai) pemutar.currentTime = mulai; };
      pemantau = setInterval(() => {
        if (pemutar.readyState < 2 || pemutar.seeking) return;
        if (pemutar.currentTime >= mulai - 0.1) pemutar.muted = false;
        if (pemutar.currentTime >= sampai) { pemutar.pause(); beres('ok'); }
      }, 40);
    }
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
    const hasil = await putarMp3(url, { batasMuat: 4000 });
    if (!masihGiliran(g) || hasil === 'ok') return;
    if (hasil === 'hilang' && navigator.onLine) mp3Hilang.add(url);
  }
  await cadangan();
}

function bunyikanTeks(b, g) {
  const ucap = () => (b.phonics ? bunyikanRekaman(`bunyi-${b.phonics}`, g, INGGRIS) : ucapkan(b.ucap ?? b.teks, b.bahasa, g));
  if (b.phonics && PENGATURAN.pakaiMp3Phonics) {
    return mp3AtauCadangan(`${PENGATURAN.folderPhonics}${b.phonics}.mp3`, ucap, g);
  }
  return ucap();
}

/* Huruf Inggris disebut namanya (A = "ei"), kecuali sh, ch, th, dan ng yang tidak punya nama.
   Bunyi pendeknya dipakai saat mengeja kata di First Words. Lalu kata contohnya bila ada. */
async function bunyikanDenganContoh(b, g) {
  if (b.phonics?.length === 1) await bunyikanRekaman(`nama-${b.phonics}`, g, INGGRIS);
  else await bunyikanTeks(b, g);
  if (b.contoh && masihGiliran(g)) await ucapkan(b.contoh, b.bahasa, g);
}

/* Kata dan kalimat Inggris memakai rekaman, supaya pelafalannya sama di semua perangkat.
   Kata tambahan yang belum direkam, dan Bahasa Indonesia, memakai mesin suara. */
async function ucapkan(teks, bahasa, g) {
  if (bahasa === 'en-US') {
    await muatRekaman(INGGRIS).catch(() => {});
    if (!masihGiliran(g)) return;
    if (window[INGGRIS.isi]?.[teks]) return bunyikanRekaman(teks, g, INGGRIS);
  }
  return bicara(teks, bahasa);
}

/* ---------- Rekaman ----------
   Mesin suara sering keliru melafalkan huruf Arab dan bunyi huruf Inggris, jadi
   keduanya memakai rekaman. File rekaman itu besar, maka dimuat belakangan. */
const MENGAJI = { file: 'suara.js', isi: 'REKAMAN', alamat: new Map() };
const INGGRIS = { file: 'suara-inggris.js', isi: 'REKAMAN_INGGRIS', alamat: new Map() };
function muatRekaman(paket) {
  paket.janji ??= new Promise((selesai, gagal) => {
    const skrip = el('script', { src: paket.file });
    skrip.onload = selesai;
    skrip.onerror = () => { paket.janji = undefined; skrip.remove(); gagal(new Error(paket.file)); };
    document.head.append(skrip);
  });
  return paket.janji;
}
function ambilRekaman(nama, { isi, alamat }) {
  if (!alamat.has(nama)) {
    const data = Uint8Array.from(atob(window[isi][nama]), (c) => c.charCodeAt(0));
    alamat.set(nama, URL.createObjectURL(new Blob([data], { type: 'audio/mpeg' })));
  }
  return alamat.get(nama);
}

async function bunyikanRekaman(nama, g, paket = MENGAJI) {
  if (!window[paket.isi]) {
    try {
      await muatRekaman(paket);
    } catch {
      pesan(tr('Rekaman suara belum termuat. Periksa sambungan internet, lalu coba lagi.'));
      return;
    }
    if (!masihGiliran(g)) return;
  }
  await putarMp3(ambilRekaman(nama, paket));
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
    await sambilMenyala(kartu, bunyikanDenganContoh(b, g));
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
    const g = mulaiSuara();
    ulangAnimasi(target, 'pop');
    sambilMenyala(target, ucapkan(teks, b.bahasa, g));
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
    await sambilMenyala(kartu, ucapkan(k.teks, k.bahasa, g));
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
   Alamat: #/  #/masuk  #/indo  #/indo/2  #/indo/5/2-7 (menulis)  #/surah/112  #/iqra/2/5
           #/kuis  #/kuis/indo  #/kuis/indo/2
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
    autocomplete: 'off', autocapitalize: 'words', spellcheck: 'false', enterkeyhint: 'go', placeholder: tr('Tulis namamu'),
  });
  const mulai = (nama) => {
    const g = mulaiSuara();
    if (!masuk(nama)) { ulangAnimasi(isian, 'pop'); isian.focus(); return; }
    if (location.hash === '#/masuk') history.replaceState(null, '', '#/');
    tampilkanHalaman();
    if (masihGiliran(g + 1)) bicara(tr('Halo, {nama}!', { nama: anak }), suaraTampilan());
  };
  layar.append(el('div', { class: 'mx-auto flex w-full max-w-md flex-col items-center gap-5' },
    maskot(),
    daftarAnak.length > 0 && el('p', { class: 'judul text-3xl' }, tr('Siapa yang belajar?')),
    daftarAnak.length > 0 && el('div', { class: 'flex w-full flex-col gap-3' }, daftarAnak.map((n, i) => el('div', { class: 'flex items-center gap-3' },
      el('button', {
        class: `balok ${warna(i)} nama-anak min-w-0 flex-1 px-5 py-4 text-2xl`, onclick: () => mulai(n),
      }, n),
      el('button', {
        class: 'tombol-bulat', 'aria-label': tr('Hapus {nama}', { nama: n }),
        onclick: () => {
          if (!confirm(tr('Hapus {nama} beserta bintangnya dari perangkat ini?', { nama: n }))) return;
          hapusAnak(n);
          tampilkanHalaman();
        },
      }, ikon('hapus'))))),
    el('form', {
      class: 'flex w-full flex-col items-stretch gap-4',
      onsubmit: (e) => { e.preventDefault(); mulai(isian.value); },
    },
    el('label', { for: 'nama', class: `judul text-center ${daftarAnak.length ? 'text-xl' : 'text-3xl'}` },
      tr(daftarAnak.length ? 'Nama baru' : 'Halo! Siapa namamu?')),
    isian,
    el('button', { type: 'submit', class: 'balok hijau px-8 py-4 text-2xl' }, tr('Mulai')))));
}

function halamanBeranda() {
  const kartu = (href, warnaKartu, gambar, nama, kelas = '') => el('a', { href, class: `balok menu ${warnaKartu} ${kelas}` },
    gambar, el('span', { class: 'judul text-xl leading-tight sm:text-2xl' }, nama));
  layar.append(
    // Ruang di kanan sapaan ditempati matahari dari gambar latar
    el('div', { class: 'sapaan mb-4' },
      el('div', { class: 'min-w-0' },
        el('p', { class: 'judul nama-anak text-3xl leading-tight sm:text-5xl' }, tr('Halo, {nama}!', { nama: anak })),
        el('p', { class: 'text-xl' }, tr('Mau belajar apa?')),
        el('a', { href: '#/masuk', class: 'ganti-nama mt-2 inline-flex items-center' }, tr('Ganti nama')))),
    jamSekarang(),
    el('div', { class: 'grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3' },
      MODUL.filter((m) => !m.induk).map((m) => kartu(`#/${m.id}`, m.warna, ikonMenu(m), tr(m.nama))),
      kartu('#/kuis', 'ungu', gambarMenu('kuis'), tr('Tebak Suara'), 'menu-lebar')));
}

/* Jam di beranda, mengikuti jam perangkat. Ketuk untuk mendengar pukul berapa. */
const duaAngka = (n) => String(n).padStart(2, '0');
function ucapanJam(kini) {
  const jam = kini.getHours();
  const menit = kini.getMinutes();
  const waktu = jam < 4 || jam >= 18 ? 'malam' : jam < 11 ? 'pagi' : jam < 15 ? 'siang' : 'sore';
  if (bahasa === 'en') {
    const bagian = { malam: jam < 4 || jam >= 21 ? 'at night' : 'in the evening', pagi: 'in the morning', siang: 'in the afternoon', sore: 'in the afternoon' }[jam === 11 ? 'pagi' : waktu];
    if (jam % 12 === 0 && !menit) return jam ? "It is 12 o'clock noon" : "It is 12 o'clock midnight";
    return `It is ${jam % 12 || 12} ${menit === 0 ? "o'clock" : menit < 10 ? `oh ${menit}` : menit} ${bagian}`;
  }
  return `Sekarang pukul ${jam % 12 || 12} ${menit ? `lewat ${menit} menit ` : ''}${waktu}`;
}
function jamSekarang() {
  const jarum = (kelas, y) => svg('line', { class: kelas, x1: 50, y1: 50, x2: 50, y2: y });
  const [jarumJam, jarumMenit, jarumDetik] = [jarum('jarum-jam', 29), jarum('jarum-menit', 18), jarum('jarum-detik', 15)];
  const angka = el('span', { class: 'judul angka-jam' });
  const tanggal = el('span', { class: 'tanggal-jam' });
  const kotak = el('button', {
    class: 'balok polos jam',
    onclick: async () => {
      const g = mulaiSuara();
      ulangAnimasi(kotak, 'pop');
      kotak.classList.add('nyala');
      await bicara(ucapanJam(new Date()), suaraTampilan());
      if (masihGiliran(g)) kotak.classList.remove('nyala');
    },
  },
  svg('svg', { class: 'muka-jam', viewBox: '0 0 100 100', 'aria-hidden': 'true' },
    svg('circle', { cx: 50, cy: 50, r: 45 }),
    ...Array.from({ length: 12 }, (_, i) => svg('line', {
      class: 'garis-jam', x1: 50, y1: 12, x2: 50, y2: i % 3 ? 14 : 19, transform: `rotate(${i * 30} 50 50)`,
    })),
    jarumJam, jarumMenit, jarumDetik, svg('circle', { class: 'poros-jam', cx: 50, cy: 50, r: 4 })),
  el('span', { class: 'min-w-0 text-left' }, angka, tanggal),
  ikon('suara'));

  const perbarui = () => {
    const kini = new Date();
    const [j, m, d] = [kini.getHours(), kini.getMinutes(), kini.getSeconds()];
    const putar = (garis, derajat) => garis.setAttribute('transform', `rotate(${derajat} 50 50)`);
    putar(jarumJam, (j % 12) * 30 + m / 2);
    putar(jarumMenit, m * 6);
    putar(jarumDetik, d * 6);
    const teks = `${duaAngka(j)}${bahasa === 'en' ? ':' : '.'}${duaAngka(m)}`;
    if (angka.textContent === teks) return;
    angka.textContent = teks;
    tanggal.textContent = kini.toLocaleDateString(bahasa === 'en' ? 'en-GB' : 'id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    kotak.setAttribute('aria-label', tr('Pukul {jam}, {tanggal}. Ketuk untuk mendengar.', { jam: teks, tanggal: tanggal.textContent }));
  };
  perbarui();
  const detak = setInterval(() => (kotak.isConnected ? perbarui() : clearInterval(detak)), 1000);
  return kotak;
}

const gambarMenu = (id, teks) => {
  const gambar = svg('svg', { class: 'gambar-menu', viewBox: '0 0 100 100', 'aria-hidden': 'true' });
  gambar.innerHTML = IKON_MENU[id];
  if (teks) $('text', gambar).textContent = teks;
  return gambar;
};
/* Materi baru yang belum punya gambar memakai kolom ikon di data.js */
const ikonMenu = (x, id = x.id) => (IKON_MENU[id] ? gambarMenu(id) : ikonBalok(x));

const ikonBalok = (x) => el('span', {
  class: `ikon-balok ${x.arab ? 'arab' : 'baca'} ${x.ikon.length > 4 ? 'panjang' : ''}`, 'aria-hidden': 'true',
}, x.ikon);

const tombolKuis = (href) => el('a', {
  href, class: 'balok ungu tombol-kuis mx-auto mt-6 flex items-center justify-center gap-3 px-8 py-2 text-2xl',
}, gambarMenu('kuis'), tr('Tebak Suara'));

function halamanModul(m) {
  const kartu = (href, x, gambar, i, label, judul) => el('a', { href, class: `balok ${warna(i)} flex items-center gap-4 p-4` },
    ikonMenu(x, gambar), el('span', {},
      label && el('span', { class: 'block text-base' }, label),
      el('span', { class: 'judul block text-2xl leading-tight' }, judul)));
  const anakModul = MODUL.filter((x) => x.induk === m.id);
  layar.append(
    el('div', { class: 'grid gap-4 sm:grid-cols-2' },
      m.level.map((lv, i) => kartu(`#/${m.id}/${i + 1}`, lv, `${m.id}/${i + 1}`, i, lv.label ?? (lv.jenis !== 'tulis' && `Level ${i + 1}`), tr(lv.judul))),
      anakModul.map((x, i) => kartu(`#/${x.id}`, x, x.id, m.level.length + i, '', tr(x.nama)))),
    tombolKuis(`#/kuis/${m.id}`));
}

function halamanLevel(m, nomor) {
  const lv = m.level[nomor - 1];
  if (lv.jenis === 'tulis') return halamanDaftarTulis(m, nomor, lv);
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
  }, tr(k.label)));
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
const tombolArti = (gambarUlang) => tombolTampil(tr('Arti'), tampilArti, (v) => {
  tampilArti = v; simpan.tulis('arti', v); gambarUlang();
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
  el('span', { class: 'text-base leading-tight' }, tr(TANDA[t].label)))));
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
/* Mencoba beberapa alamat berurutan sampai ada yang terputar */
async function putarSalahSatu(alamat, nama, g, potongan) {
  let hasil;
  for (const url of alamat) {
    hasil = await putarMp3(url, potongan);
    if (!masihGiliran(g) || hasil !== 'hilang') break;
  }
  if (masihGiliran(g) && hasil !== 'ok') {
    pesan(tr('{nama} belum bisa diputar. Periksa sambungan internet, lalu coba lagi.', { nama: tr(nama) }));
  }
  return hasil;
}

/* Ayat Al-Qur'an sengaja tidak dibacakan mesin suara, agar tajwidnya tidak keliru */
const putarMurottal = (surah, ayat, global, g, potongan) =>
  putarSalahSatu(PENGATURAN.murottal.map((sumber) => sumber(surah, ayat, global)), 'Murottal', g, potongan);

function halamanDaftarSurah() {
  layar.append(el('div', { class: 'grid gap-4 sm:grid-cols-2' }, SURAH.map((s, i) => el('a', {
    href: `#/surah/${s.nomor}`, class: `balok ${warna(i)} menu-surah flex items-center gap-3 p-4`,
  }, gambarMenu('nomor-surah', s.nomor), el('span', { class: 'min-w-0 flex-1' },
    el('span', { class: 'judul block text-2xl leading-tight' }, s.nama),
    el('span', { class: 'block text-base' }, tr('{arti}, {n} ayat', { arti: surahTampil(s).arti, n: s.ayat.length }))),
  el('span', { class: 'arab leading-relaxed', lang: 'ar' }, s.arab)))));
}

function halamanSurah(s) {
  // Basmalah dibaca sebelum surah selain Al-Fatihah (di sana ia ayat pertama)
  const fatihah = SURAH.find((x) => x.nomor === 1);
  const arti = surahTampil(s).ayat;
  const daftar = s.ayat.map((a, i) => ({ ...a, arti: arti[i], label: i + 1, surah: s.nomor, ayat: i + 1, global: s.awal + i }));
  if (s.nomor !== 1) daftar.unshift({ ...fatihah.ayat[0], arti: surahTampil(fatihah).ayat[0], label: '', surah: 1, ayat: 1, global: 1 });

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
    tombolSemua.replaceChildren(ikon(aktif ? 'henti' : 'putar', true), tr(aktif ? 'Berhenti' : 'Putar semua'));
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
      tombolArti(tampilkan)),
    el('div', { class: 'flex flex-col gap-3' }, baris),
    tombolSemua);
  tandaiTombol(false);
  tampilkan();
}

/* ---------- Hafalan Al-Qur'an ----------
   Tiap ayat: dengar berulang, tutup tulisannya sedikit demi sedikit, lalu tandai hafal.
   Uji: semua ayat tertutup dan dibuka satu per satu untuk mencocokkan.
   Daftar surah (DAFTAR_SURAH, AWAL_JUZ) langsung tersedia; teks ayat dimuat per juz saat dibutuhkan. */
const urutAyat = (nomor, n) => DAFTAR_SURAH[nomor - 1].awal + n - 1; // 1 sampai 6236
const JUMLAH_AYAT = urutAyat(114, 6);
const AWAL_URUT = [...AWAL_JUZ.map(([nomor, n]) => urutAyat(nomor, n)), JUMLAH_AYAT + 1];

const utuh = (s) => ({ s, dari: 1, sampai: s.jumlah });

/* Surah di dalam satu juz beserta rentang ayatnya. Juz 30 dimulai dari surah terpendek agar mudah bagi anak. */
function isiJuz(juz) {
  const [mulai, akhir] = [AWAL_URUT[juz - 1], AWAL_URUT[juz] - 1];
  const isi = DAFTAR_SURAH.filter((s) => s.awal <= akhir && s.awal + s.jumlah > mulai).map((s) => ({
    s, dari: Math.max(1, mulai - s.awal + 1), sampai: Math.min(s.jumlah, akhir - s.awal + 1),
  }));
  return juz === 30 ? isi.reverse() : isi;
}

const juzAyat = (s, n) => AWAL_URUT.findIndex((awal) => awal > urutAyat(s.nomor, n));

const teksSurah = {}; // teksSurah[nomor][n - 1] = [arab, latin, arti, artiEn]
const janjiJuz = {};
const juzSiap = new Set();

// Dipanggil oleh quran/juz-N.js
function tambahJuz(juz, isi) {
  for (const [nomor, dari, ayat] of isi) ayat.forEach((a, i) => { (teksSurah[nomor] ??= [])[dari - 1 + i] = a; });
  juzSiap.add(juz);
}

function muatJuz(juz) {
  janjiJuz[juz] ??= new Promise((beres, gagal) => {
    const skrip = el('script', { src: `quran/juz-${juz}.js` });
    skrip.onload = () => (juzSiap.has(juz) ? beres() : skrip.onerror());
    skrip.onerror = () => { delete janjiJuz[juz]; skrip.remove(); gagal(new Error(skrip.src)); };
    document.head.append(skrip);
  });
  return janjiJuz[juz];
}

const SEMUA_JUZ = AWAL_JUZ.map((_, i) => i + 1);
const belumSiap = (daftarJuz) => [...new Set(daftarJuz)].filter((juz) => !juzSiap.has(juz));
const juzSurah = (s) => SEMUA_JUZ.slice(juzAyat(s, 1) - 1, juzAyat(s, s.jumlah));
const artiAyat = (s, n) => teksSurah[s.nomor][n - 1][bahasa === 'en' ? 3 : 2];

/* Mengisi wadah dengan tanda memuat, lalu menjalankan lanjut() bila wadah itu masih dilihat */
async function sesudahMuat(wadah, daftarJuz, lanjut) {
  const tanda = el('p', { class: 'catatan text-center', role: 'status' }, tr('Memuat ayat…'));
  wadah.append(tanda);
  try {
    await Promise.all(belumSiap(daftarJuz).map(muatJuz));
    if (tanda.isConnected) lanjut();
  } catch {
    if (!tanda.isConnected) return;
    tanda.replaceWith(el('div', { class: 'flex flex-col items-center gap-3' },
      el('p', { class: 'catatan text-center', role: 'status' }, tr('Ayat belum termuat. Periksa sambungan internet, lalu coba lagi.')),
      el('button', { class: 'balok biru tombol-doa', onclick: lanjut }, ikon('ulang'), tr('Coba lagi'))));
  }
}

const deretAngka = (dari, sampai) => Array.from({ length: sampai - dari + 1 }, (_, i) => dari + i);
const sudahHafal = (s, n) => hafalan.has(`${s.nomor}/${n}`);
const jumlahHafal = ({ s, dari, sampai }) => deretAngka(dari, sampai).filter((n) => sudahHafal(s, n)).length;

function tandaiHafal(s, daftarAyat, hafal = true) {
  const baru = daftarAyat.filter((n) => hafal !== sudahHafal(s, n));
  baru.forEach((n) => hafalan[hafal ? 'add' : 'delete'](`${s.nomor}/${n}`));
  simpan.tulis(`hafalan/${anak}`, [...hafalan]);
  if (!hafal || !baru.length) return;
  tambahBintang();
  konfeti();
  nada([523, 659, 784]);
}

/* ---------- Pencarian hafalan ----------
   Ejaan Latin dilipat supaya "quraish", "kawthar", atau "an nas" tetap ketemu */
const tanpaTanda = (teks) => teks.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const lipatLatin = (teks, th = 's', dh = 'z') => tanpaTanda(teks)
  .replace(/[^a-z0-9]/g, '')
  .replace(/th/g, th).replace(/dh/g, dh)
  .replace(/sy|sh|ts/g, 's').replace(/dz/g, 'z').replace(/kh/g, 'h').replace(/gh/g, 'g').replace(/q/g, 'k')
  .replace(/ee/g, 'i').replace(/oo/g, 'u').replace(/aw/g, 'au').replace(/ay/g, 'ai')
  .replace(/(.)\1+/g, '$1');
const ragamLatin = (teks) => [...new Set(['s', 't'].flatMap((th) => ['z', 'd'].map((dh) => lipatLatin(teks, th, dh))))].filter(Boolean);
const lipatArab = (teks) => teks.replace(/[^\u0621-\u064A\u0671]/g, '').replace(/[أإآٱءىا\u0640]/g, '').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/ة/g, 'ه');

// Sebutan lain yang juga sering dipakai
const NAMA_LAIN = {
  3: ['Ali Imron'], 9: ["Bara'ah"], 17: ['Bani Israil'], 18: ['Al-Kahfi'], 32: ['As-Sajadah'], 35: ["Al-Mala'ikah"],
  40: ["Al-Mu'min"], 41: ['Ha Mim Sajdah'], 76: ['Ad-Dahr'], 94: ['Asy-Syarh'], 111: ['Al-Masad'],
};
const INDEKS_SURAH = DAFTAR_SURAH.map((s) => ({
  s, nama: [s.nama, ...(NAMA_LAIN[s.nomor] ?? [])].map((x) => lipatLatin(x)), arab: lipatArab(s.arab), arti: tanpaTanda(`${s.arti} | ${s.artiEn}`),
}));

let indeksAyat; // disusun sekali, setelah semua juz termuat
function semuaAyat() {
  indeksAyat ??= DAFTAR_SURAH.flatMap((s) => teksSurah[s.nomor].map(([arab, latin, arti, artiEn], i) => ({
    s, n: i + 1, juz: juzAyat(s, i + 1), latin: lipatLatin(latin), arab: lipatArab(arab), arti: tanpaTanda(`${arti} | ${artiEn}`),
  })));
  return indeksAyat;
}

/* Hasil: { surah: [{ s, dari, sampai }], ayat: [{ s, n }], isi } dengan isi = fungsi untuk mencari di dalam teks ayat.
   Mengenali "36", "yasin", "yasin 9", "2:255", "ayat 5", "juz 29", dan kata Arab, Latin, atau arti. */
function cariHafalan(teks, juz) {
  const bersih = tanpaTanda(teks).trim().replace(/^(surah|surat|sura|qs\.?|q\.?s\.?)\s+/, '');
  const [, nomorJuz] = bersih.match(/^ju[zs]\s*'?\s*(\d+)$/) ?? [];
  if (nomorJuz) return { surah: SEMUA_JUZ.includes(Number(nomorJuz)) ? isiJuz(Number(nomorJuz)) : [], ayat: [] };

  const wilayah = juz ? isiJuz(juz) : DAFTAR_SURAH.map(utuh);
  const rentang = new Map(wilayah.map((x) => [x.s, x]));
  const indeks = INDEKS_SURAH.filter(({ s }) => rentang.has(s));
  const ayatNomor = (daftar, n) => daftar.filter(({ s }) => n >= rentang.get(s).dari && n <= rentang.get(s).sampai).map(({ s }) => ({ s, n }));
  const arab = lipatArab(teks);
  if (/^ayat(ul|u l)?[\s-]*kurs/.test(bersih)) return { surah: [], ayat: ayatNomor(indeks.filter(({ s }) => s.nomor === 2), 255) };

  const cocokSurah = (kunci) => {
    if (/^\d+$/.test(kunci)) return indeks.filter(({ s }) => s.nomor === Number(kunci));
    const ragam = ragamLatin(kunci);
    const nama = indeks.filter((x) => ragam.some((r) => x.nama.some((k) => k.includes(r))));
    const tepat = nama.filter((x) => ragam.some((r) => x.nama.some((k) => k === r || k === `al${r}`)));
    if (tepat.length) return tepat;
    return nama.length ? nama : indeks.filter((x) => kunci.length > 2 && x.arti.includes(kunci));
  };

  const [, hanyaAyat] = bersih.match(/^(?:ayat|ayah|verse)\s*(\d+)$/) ?? [];
  if (hanyaAyat) return { surah: [], ayat: ayatNomor(indeks, Number(hanyaAyat)) };

  const [, sebelum, nomorAyat] = bersih.match(/^(.+?)(?:\s*:\s*|\s+)(?:(?:ayat|ayah|verse)\s*)?(\d+)$/) ?? [];
  if (nomorAyat) return { surah: [], ayat: ayatNomor(cocokSurah(sebelum.trim()), Number(nomorAyat)) };

  const cariIsi = (cocok) => () => semuaAyat().filter((a) => (!juz || a.juz === juz) && cocok(a));
  if (arab) {
    return {
      surah: indeks.filter((x) => x.arab.includes(arab)).map(({ s }) => rentang.get(s)),
      ayat: [],
      isi: arab.length > 1 && cariIsi((a) => a.arab.includes(arab)),
    };
  }
  const ragam = ragamLatin(bersih).filter((r) => r.length > 2);
  return {
    surah: cocokSurah(bersih).map(({ s }) => rentang.get(s)),
    ayat: [],
    isi: bersih.length > 2 && !/^\d+$/.test(bersih) && cariIsi((a) => a.arti.includes(bersih) || ragam.some((r) => a.latin.includes(r))),
  };
}

const BATAS_AYAT = 40;
let pencarian = { teks: '', juz: 30 }; // tetap ada saat kembali dari satu surah
let juzDipilih = 30; // juz yang dibuka kembali setelah pencarian dihapus

function halamanDaftarHafalan() {
  const hasil = el('div');
  const kartuSurah = ({ s, dari, sampai }, i) => {
    const total = sampai - dari + 1;
    const jumlah = jumlahHafal({ s, dari, sampai });
    const sebagian = total < s.jumlah;
    const lanjut = sebagian ? deretAngka(dari, sampai).find((n) => !sudahHafal(s, n)) ?? dari : 0;
    return el('a', { href: `#/hafalan/${s.nomor}${lanjut ? `/${lanjut}` : ''}`, class: `balok ${warna(i)} menu-surah flex items-center gap-3 p-4` },
      gambarMenu('nomor-surah', s.nomor),
      el('span', { class: 'min-w-0 flex-1' },
        el('span', { class: 'judul block text-2xl leading-tight' }, s.nama),
        sebagian && el('span', { class: 'judul block text-lg leading-tight' }, tr('Ayat {a} sampai {b}', { a: dari, b: sampai })),
        el('span', { class: 'block text-base' }, tr('{n} dari {total} ayat hafal', { n: jumlah, total })),
        el('span', { class: 'batang-hafal', 'aria-hidden': 'true' }, el('span', { style: `width: ${(jumlah / total) * 100}%` }))),
      el('span', { class: `text-4xl ${jumlah === total ? '' : 'invisible'}`, 'aria-hidden': 'true' }, '🏅'));
  };
  const kartuAyat = ({ s, n }) => {
    const [arab, latin] = teksSurah[s.nomor][n - 1];
    return el('a', { href: `#/hafalan/${s.nomor}/${n}`, class: 'balok polos ayat hasil-ayat block' },
      el('span', { class: 'mb-1 flex items-center justify-between gap-2', dir: 'ltr' },
        el('span', { class: 'judul text-lg leading-tight' }, tr('{surah} ayat {n}', { surah: s.nama, n })),
        sudahHafal(s, n) && el('span', { role: 'img', 'aria-label': tr('Hafal!') }, '⭐')),
      el('span', { class: 'arab block', lang: 'ar' }, arab),
      el('span', { class: 'latin mt-1 block text-left' }, latin),
      el('span', { class: 'arti mt-1 block text-left' }, artiAyat(s, n)));
  };

  const tampilkanAyat = (wadah, ayat) => {
    const tampil = ayat.slice(0, BATAS_AYAT);
    const perlu = tampil.map(({ s, n }) => juzAyat(s, n));
    if (belumSiap(perlu).length) { sesudahMuat(wadah, perlu, () => { wadah.replaceChildren(); tampilkanAyat(wadah, ayat); }); return; }
    wadah.append(
      el('p', { class: 'judul mb-2 mt-4 text-xl', role: 'status' }, tr('{n} ayat ditemukan', { n: ayat.length })),
      el('div', { class: 'flex flex-col gap-3' }, tampil.map(kartuAyat)));
    if (ayat.length > BATAS_AYAT) {
      wadah.append(el('p', { class: 'catatan mt-3 text-center' }, tr('Hanya {n} ayat pertama yang ditampilkan. Tulis lebih lengkap agar lebih tepat.', { n: BATAS_AYAT })));
    }
  };

  const tampilkan = () => {
    const { teks, juz } = pencarian;
    hapus.hidden = !teks;
    kepingJuz.forEach((k) => k.setAttribute('aria-pressed', Number(k.value) === juz));
    const { surah, ayat, isi } = teks.trim() ? cariHafalan(teks, juz) : { surah: juz ? isiJuz(juz) : DAFTAR_SURAH.map(utuh), ayat: [] };
    const wadahAyat = el('div');
    const kosong = () => el('p', { class: 'catatan text-center', role: 'status' }, tr('Belum ketemu. Coba nama surah, nomor seperti 112:3, atau kata dalam ayat.'));
    hasil.replaceChildren(...[
      surah.length > 0 && el('div', { class: 'grid gap-4 sm:grid-cols-2' }, surah.map(kartuSurah)),
      wadahAyat,
    ].filter(Boolean));

    const cariDiAyat = () => {
      wadahAyat.replaceChildren();
      if (belumSiap(SEMUA_JUZ).length) { sesudahMuat(wadahAyat, SEMUA_JUZ, cariDiAyat); return; }
      const temuan = isi();
      if (temuan.length) tampilkanAyat(wadahAyat, temuan);
      else if (!surah.length) wadahAyat.append(kosong());
    };
    if (ayat.length) tampilkanAyat(wadahAyat, ayat);
    else if (!isi) { if (!surah.length) wadahAyat.append(kosong()); }
    else if (!surah.length || !belumSiap(SEMUA_JUZ).length) cariDiAyat();
    // Nama surah sudah ketemu: isi 6236 ayat baru dimuat bila memang diminta
    else wadahAyat.append(el('div', { class: 'mt-4 flex' }, el('button', { class: 'balok polos tombol-doa', onclick: cariDiAyat }, ikon('cari'), tr('Cari juga di isi ayat'))));
  };

  let tunda;
  const isian = el('input', {
    type: 'search', class: 'isian isian-cari baca', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', enterkeyhint: 'search',
    placeholder: tr('Cari surah, ayat, juz'), 'aria-label': tr('Cari surah, ayat, juz'), dir: 'auto',
    oninput: () => {
      // Pencarian baru menjangkau seluruh Al-Qur'an; keping juz bisa dipakai untuk menyaringnya
      if (!pencarian.teks.trim()) pencarian.juz = 0;
      pencarian.teks = isian.value;
      if (!pencarian.teks.trim()) pencarian.juz = juzDipilih;
      hapus.hidden = !pencarian.teks;
      clearTimeout(tunda);
      tunda = setTimeout(() => { if (isian.isConnected) { tampilkan(); keTengah(); } }, 200);
    },
  });
  isian.value = pencarian.teks;
  const hapus = el('button', {
    type: 'button', class: 'hapus-cari', 'aria-label': tr('Hapus pencarian'),
    onclick: () => {
      clearTimeout(tunda);
      isian.value = '';
      pencarian = { teks: '', juz: juzDipilih };
      tampilkan();
      keTengah();
      isian.focus();
    },
  }, ikon('hapus'));
  const kepingJuz = [0, ...SEMUA_JUZ].map((n) => el('button', {
    type: 'button', class: 'keping', value: n,
    onclick: () => {
      pencarian.juz = n;
      if (!pencarian.teks.trim()) juzDipilih = n;
      tampilkan();
      keTengah('smooth');
    },
  }, n ? `Juz ${n}` : tr('Semua')));
  const deretJuz = el('div', { class: 'deret relative -mx-4 mb-4 flex gap-2 overflow-x-auto px-4 pb-2 pt-1' }, kepingJuz);
  const keTengah = (gerak) => gulirKe(deretJuz, kepingJuz[pencarian.juz], gerak);

  layar.append(
    el('form', { class: 'kotak-cari', role: 'search', onsubmit: (e) => { e.preventDefault(); isian.blur(); } }, ikon('cari'), isian, hapus),
    el('p', { class: 'petunjuk-cari' }, tr('Contoh: Yasin, 2:255, juz 30')),
    deretJuz,
    hasil);
  tampilkan();
  keTengah();
}

const gulirKe = (deret, keping, behavior = 'instant') => deret.scrollTo({ left: keping.offsetLeft - deret.clientWidth / 2 + keping.offsetWidth / 2, behavior });

/* Memecah ayat menjadi kata yang bisa ditutup. Tanda waqaf ikut kata sebelumnya. */
function kataAyat(arab) {
  const kata = [];
  for (const k of arab.trim().split(/\s+/)) {
    if (kata.length && !/[\u0621-\u064A\u0671]/.test(k)) kata[kata.length - 1] += ` ${k}`;
    else kata.push(k);
  }
  return kata.map((k) => el('span', { class: 'kata-hafal' }, k));
}

const ULANGAN = [1, 3, 5, 10];
let ulangan = 3;

const PANJANG_BAGIAN = 10; // surah panjang dihafal sepuluh ayat demi sepuluh ayat
const SURAH_PANJANG = 50;

function halamanHafalan(s, ayatDibuka) {
  if (belumSiap(juzSurah(s)).length) {
    sesudahMuat(layar, juzSurah(s), () => { layar.replaceChildren(); halamanHafalan(s, ayatDibuka); });
    return;
  }
  const teks = teksSurah[s.nomor];
  const putarAyat = (n, g) => putarMurottal(s.nomor, n, urutAyat(s.nomor, n), g);
  const sudah = (n) => sudahHafal(s, n);
  const isi = el('div');

  const panjang = s.jumlah > SURAH_PANJANG ? PANJANG_BAGIAN : s.jumlah;
  const semuaBagian = Array.from({ length: Math.ceil(s.jumlah / panjang) }, (_, i) => deretAngka(i * panjang + 1, Math.min((i + 1) * panjang, s.jumlah)));
  let bagian; // nomor ayat yang sedang dihafal, misalnya [11, 12, ..., 20]
  let keping = [];
  const kepingBagian = semuaBagian.map((b) => el('button', { class: 'keping keping-ayat', onclick: () => bukaBagian(b) }, b.length > 1 ? `${b[0]}–${b.at(-1)}` : b[0]));
  const deretBagian = el('div', { class: 'deret relative -mx-4 mb-1 flex gap-2 overflow-x-auto px-4 pb-2 pt-1', role: 'group', 'aria-label': tr('Bagian ayat') }, kepingBagian);
  const deret = el('div', { class: 'deret relative -mx-4 mb-3 flex gap-2 overflow-x-auto px-4 pb-2 pt-1' });

  const segarkan = (dipilih) => {
    kepingBagian.forEach((k, i) => {
      k.setAttribute('aria-pressed', semuaBagian[i] === bagian);
      k.classList.toggle('hafal', semuaBagian[i].every(sudah));
    });
    keping.forEach((k, i) => {
      const n = bagian[i]; // tidak ada pada keping terakhir, yaitu Uji
      k.setAttribute('aria-pressed', n === dipilih);
      if (!n) { k.textContent = tr('Uji'); return; }
      k.classList.toggle('hafal', sudah(n));
      k.textContent = n;
      k.setAttribute('aria-label', tr(sudah(n) ? 'Ayat {n}, hafal' : 'Ayat {n}', { n }));
    });
  };
  // Tanpa nomor ayat berarti membuka ujian bagian ini
  const buka = (n) => {
    mulaiSuara();
    const b = n ? semuaBagian[Math.ceil(n / panjang) - 1] : bagian;
    const pindah = b !== bagian;
    if (pindah) {
      bagian = b;
      keping = [...b, undefined].map((x) => el('button', { class: 'keping keping-ayat', onclick: () => buka(x) }));
      deret.replaceChildren(...keping);
    }
    segarkan(n);
    gulirKe(deretBagian, kepingBagian[semuaBagian.indexOf(b)], 'smooth');
    gulirKe(deret, keping[n ? b.indexOf(n) : b.length], pindah ? 'instant' : 'smooth');
    isi.replaceChildren(...(n ? panelAyat(n) : panelUji()));
  };
  const bukaBagian = (b) => buka(b.find((n) => !sudah(n)) ?? b[0]);

  /* Tombol putar yang menjadi tombol berhenti selama bersuara */
  const tombolPutar = (kelas, label, mainkan) => {
    let g = null;
    const berjalan = () => g !== null && masihGiliran(g);
    const tombol = el('button', {
      class: `balok ${kelas} tombol-doa`,
      onclick: async () => {
        if (berjalan()) { mulaiSuara(); g = null; gambar(); return; }
        const punyaku = mulaiSuara();
        g = punyaku;
        gambar();
        await mainkan(punyaku);
        if (g === punyaku) { g = null; gambar(); }
      },
    });
    const gambar = () => tombol.replaceChildren(ikon(berjalan() ? 'henti' : 'putar', true), berjalan() ? tr('Berhenti') : label);
    gambar();
    return tombol;
  };

  function panelAyat(n) {
    const kata = kataAyat(teks[n - 1][0]);
    const latin = el('span', { class: 'latin mt-1 block text-left' }, teks[n - 1][1]);
    const kartu = el('div', { class: 'balok polos ayat' },
      el('span', { class: 'arab block', lang: 'ar', dir: 'rtl' }, kata.flatMap((k) => [k, ' '])), latin,
      el('span', { class: 'arti mt-1 block text-left' }, artiAyat(s, n)));

    // Kata yang tertutup bisa diketuk untuk mengintip sebentar
    kata.forEach((k) => k.addEventListener('click', () => {
      if (!k.classList.contains('tertutup')) return;
      k.classList.add('intip');
      setTimeout(() => k.classList.remove('intip'), 1500);
    }));
    const TUTUPAN = { Lihat: () => false, Sebagian: (i) => i % 2 === 1 || kata.length === 1, Tutup: () => true };
    const pilihan = Object.keys(TUTUPAN).map((nama) => el('button', { class: 'keping flex-1', onclick: () => tutup(nama) }, tr(nama)));
    const tutup = (nama) => {
      kata.forEach((k, i) => { k.classList.toggle('tertutup', TUTUPAN[nama](i)); k.classList.remove('intip'); });
      pilihan.forEach((p, i) => p.setAttribute('aria-pressed', Object.keys(TUTUPAN)[i] === nama));
      latin.hidden = nama !== 'Lihat' || !tampilLatin;
    };
    tutup('Lihat');

    const bunyikan = async (g, daftarAyat) => {
      for (const ayat of daftarAyat) {
        kartu.classList.toggle('nyala', ayat === n);
        if (await putarAyat(ayat, g) !== 'ok') return;
        await jeda(400);
        if (!masihGiliran(g)) return;
      }
      kartu.classList.remove('nyala');
    };
    const dengar = tombolPutar('hijau', tr('Dengar'), (g) => bunyikan(g, Array(ulangan).fill(n)));
    const kali = el('button', {
      class: 'keping kali flex-none',
      onclick: () => { ulangan = ULANGAN[(ULANGAN.indexOf(ulangan) + 1) % ULANGAN.length]; tulisKali(); },
    });
    const tulisKali = () => { kali.textContent = `${ulangan}×`; kali.setAttribute('aria-label', tr('Ulang {n} kali', { n: ulangan })); };
    tulisKali();
    const sambung = n > bagian[0] && tombolPutar('biru', tr('Dari ayat {n}', { n: bagian[0] }), (g) => bunyikan(g, deretAngka(bagian[0], n)));

    const hafal = el('button', {
      class: 'balok kuning tombol-doa',
      onclick: async () => {
        mulaiSuara();
        const jadiHafal = !sudah(n);
        tandaiHafal(s, [n], jadiHafal);
        segarkan(n);
        tulisHafal();
        if (!jadiHafal) return;
        await jeda(1200);
        if (!hafal.isConnected || !sudah(n)) return;
        // Lanjut ke ayat berikutnya yang belum hafal, atau ke ujian bila bagian ini sudah semua
        buka(bagian.find((x) => x > n && !sudah(x)) ?? bagian.find((x) => !sudah(x)));
      },
    });
    const tulisHafal = () => {
      hafal.setAttribute('aria-pressed', sudah(n));
      hafal.replaceChildren(...(sudah(n) ? ['⭐ ', tr('Hafal!')] : [ikon('beres'), tr('Sudah hafal')]));
    };
    tulisHafal();

    return [
      el('p', { class: 'catatan mb-3' }, tr('Dengar ayatnya, tutup tulisannya, lalu baca sendiri. Ketuk kata yang tertutup untuk mengintip.')),
      kartu,
      el('div', { class: 'mt-3 flex gap-2' }, pilihan),
      el('div', { class: 'mt-4 flex items-start gap-3' }, dengar, kali, sambung || ''),
      el('div', { class: 'mt-2 flex' }, hafal),
    ];
  }

  function panelUji() {
    let terbuka = 0;
    const jumlah = bagian.length;
    const kartu = bagian.map((n, i) => el('button', {
      class: 'balok polos ayat uji',
      onclick: async () => {
        if (i > terbuka) return;
        if (i === terbuka) bukaBerikut();
        const g = mulaiSuara();
        await sambilMenyala(kartu[i], putarAyat(n, g));
      },
    },
    el('span', { class: 'nomor', 'aria-hidden': 'true' }, n),
    el('span', { class: 'arab block flex-1', lang: 'ar', dir: 'rtl' }, teks[n - 1][0])));
    const aksi = el('div', { class: 'pemutar mt-4 flex gap-3' });
    const bukaBerikut = () => {
      terbuka++;
      tampilkan();
      kartu[Math.min(terbuka, jumlah - 1)].scrollIntoView({ block: 'center', behavior: 'smooth' });
    };
    const tampilkan = () => {
      kartu.forEach((k, i) => {
        k.classList.toggle('tertutup', i >= terbuka);
        k.setAttribute('aria-label', tr(i >= terbuka ? 'Buka ayat {n}' : 'Ayat {n}', { n: bagian[i] }));
      });
      aksi.replaceChildren(...(terbuka < jumlah
        ? [el('button', { class: 'balok hijau tombol-doa', onclick: () => { mulaiSuara(); bukaBerikut(); } }, tr('Buka ayat {n}', { n: bagian[terbuka] }))]
        : [
          el('button', { class: 'balok biru tombol-doa', onclick: () => { mulaiSuara(); terbuka = 0; tampilkan(); scrollTo({ top: 0, behavior: 'smooth' }); } }, ikon('ulang'), tr('Coba lagi')),
          el('button', {
            class: 'balok kuning tombol-doa',
            onclick: async (e) => {
              e.currentTarget.disabled = true;
              const g = mulaiSuara();
              if (bagian.every(sudah)) { konfeti(); nada([523, 659, 784, 1047]); } else tandaiHafal(s, bagian);
              segarkan();
              const berikut = semuaBagian[semuaBagian.indexOf(bagian) + 1];
              if (berikut) e.currentTarget.replaceWith(el('button', { class: 'balok hijau tombol-doa', onclick: () => bukaBagian(berikut) }, tr('Lanjut ke ayat {n}', { n: berikut[0] }), ikon('lanjut')));
              const pujian = deretAngka(1, s.jumlah).every(sudah)
                ? tr('Masya Allah, hafal satu surah!')
                : tr('Masya Allah, hafal ayat {a} sampai {b}!', { a: bagian[0], b: bagian.at(-1) });
              pesan(pujian);
              await jeda(600);
              if (masihGiliran(g)) await bicara(pujian, suaraTampilan());
            },
          }, ikon('beres'), tr('Semua benar!')),
        ]));
    };
    tampilkan();
    return [
      el('p', { class: 'catatan mb-3' }, tr('Baca dari hafalan, lalu buka ayatnya untuk mencocokkan.')),
      el('div', { class: 'flex flex-col gap-2' }, kartu), aksi,
    ];
  }

  layar.append(semuaBagian.length > 1 ? deretBagian : '', deret, isi);
  const belum = deretAngka(1, s.jumlah).find((n) => !sudah(n));
  if (teks[ayatDibuka - 1]) buka(ayatDibuka);
  else if (belum) buka(belum);
  else if (semuaBagian.length > 1) buka(1);
  else { buka(1); buka(); } // surah pendek yang sudah hafal langsung diuji
}

/* ---------- Doa sehari-hari ---------- */
function halamanDaftarDoa() {
  layar.append(el('div', { class: 'grid gap-4 sm:grid-cols-2' }, DOA.map((d, i) => el('a', {
    href: `#/doa/${i + 1}`, class: `balok ${warna(i)} menu-doa flex items-center gap-4 p-3`,
  }, gambarMenu(`doa/${d.gambar}`),
  el('span', { class: 'judul text-2xl leading-tight' }, doaTampil(d).judul)))));
}

/* Seperti ayat, doa berbahasa Arab hanya dibunyikan dari rekaman manusia */
async function bunyikanDoa(d, g) {
  for (const a of d.audio) {
    const potongan = { mulai: a.mulai, sampai: a.sampai };
    const hasil = a.surah
      ? await putarMurottal(a.surah, a.ayat, a.global, g, potongan)
      : await putarSalahSatu(a.file ? [a.file] : PENGATURAN.rekamanDoa.map((sumber) => sumber(a.doa)), 'Rekaman doa', g, potongan);
    if (hasil !== 'ok') return;
  }
}

function halamanDoa(d, nomor) {
  const latin = el('span', { class: 'latin mt-1 block text-left' }, d.latin);
  const arti = el('span', { class: 'arti mt-2 block text-left' }, doaTampil(d).arti);
  const tampilkan = () => { latin.hidden = !tampilLatin; arti.hidden = !tampilArti; };
  const bunyikan = async (tombol, janji) => {
    const g = mulaiSuara();
    ulangAnimasi(tombol, 'pop');
    kartu.classList.add('nyala');
    await janji(g);
    if (masihGiliran(g)) kartu.classList.remove('nyala');
  };
  const kartu = el('div', { class: 'balok polos ayat doa' },
    el('span', { class: 'mb-1 flex items-center justify-between gap-3', dir: 'ltr' },
      gambarMenu(`doa/${d.gambar}`),
      el('span', { class: 'text-base' }, tr(d.sumber))),
    el('span', { class: 'arab block', lang: 'ar' }, d.arab), latin, arti);

  const dengarDoa = d.audio && el('button', {
    class: 'balok hijau tombol-doa', onclick: () => bunyikan(dengarDoa, (g) => bunyikanDoa(d, g)),
  }, ikon('putar', true), tr('Dengar doa'));
  const dengarArti = el('button', {
    class: 'balok biru tombol-doa', onclick: () => bunyikan(dengarArti, () => bicara(doaTampil(d).arti, suaraTampilan())),
  }, ikon('suara'), tr('Dengar arti'));
  const pindah = (ke, teks, warnaTombol) => DOA[ke - 1] && el('a', {
    href: `#/doa/${ke}`, class: `balok ${warnaTombol} tombol-doa`,
  }, teks);

  layar.append(
    el('div', { class: 'mb-4 flex justify-end gap-2' }, tombolLatin(tampilkan), tombolArti(tampilkan)),
    kartu,
    d.audio ? '' : el('p', { class: 'catatan mt-3' }, tr('Doa ini belum ada rekamannya. Yuk, baca bersama Ayah, Ibu, atau Guru.')),
    d.rekamanSampai ? el('p', { class: 'catatan mt-3' }, tr('Rekamannya baru sampai "{teks}". Lanjutannya dibaca bersama Ayah, Ibu, atau Guru, ya.', { teks: d.rekamanSampai })) : '',
    el('div', { class: 'mt-4 flex gap-3' }, dengarDoa, dengarArti),
    el('div', { class: 'mt-3 flex gap-3' }, pindah(nomor - 1, tr('Sebelumnya'), 'kuning'), pindah(nomor + 1, tr('Berikutnya'), 'kuning')));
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
    el('span', { class: h.arab ? 'arab flex-1 text-4xl leading-relaxed' : 'judul flex-1 text-xl leading-tight', lang: h.arab ? 'ar' : false }, h.arab ? h.judul : tr(h.judul)),
    iqraSelesai.has(`${nomor}/${i + 1}`) && el('span', { class: 'text-3xl', role: 'img', 'aria-label': tr('Selesai') }, '⭐')))),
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
    tombolSemua.replaceChildren(ikon(aktif ? 'henti' : 'putar', true), tr(aktif ? 'Berhenti' : 'Putar'));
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
  }, tr(terakhir ? 'Selesai' : 'Lanjut'), ikon('lanjut'));

  const pilihLatin = tombolTampil('Latin', latinIqra, (v) => { latinIqra = v; simpan.tulis('latin-iqra', v); aturLatin(); });
  // Satu ketukan membatalkan "Putar semua", jadi tombolnya ikut dikembalikan
  const kisiKartu = el('div', { class: 'iqra-kisi grid gap-3 sm:gap-4', dir: 'rtl', onclick: () => memutar && tandai(false) }, isi.map((x) => x.kartu));
  layar.append(
    el('div', { class: 'mb-4 flex items-center justify-between gap-3' },
      el('p', { class: 'catatan min-w-0 flex-1' },
        !h.arab && el('strong', { class: 'block text-xl' }, tr(h.judul)), tr(h.catatan ?? 'Dengar, lalu tirukan.')),
      !h.ayat && pilihLatin),
    kisiKartu,
    el('div', { class: 'pemutar mt-6 flex gap-3' }, tombolSemua, lanjut));
  aturLatin();
}

/* =====================================================================
   LATIHAN MENULIS
   Tiap huruf ditulis beberapa putaran: menebalkan dengan panah, menebalkan
   tanpa panah, lalu menulis sendiri. Huruf lepas mengikuti urutan goresan di
   tulis.js. Huruf sambung dan kata Arab ditebalkan bebas dari kanan ke kiri.
   ===================================================================== */
const TINTA = ['#f0644d', '#2e97e6', '#33ab5b', '#8f6cf0', '#ea5fa3', '#e59400'];
const teksTulis = (x) => (x.arab ? x.teks ?? tulisHijaiyah(x.h, x.tanda) : x.teks);
const latinTulis = (x) => x.latin ?? latinHijaiyah(x.h, x.tanda);
const sebutan = (x) => (x.arab ? latinTulis(x) : x.garis === undefined ? x.teks : tr(x.teks));
const bunyikanTulis = async (x, g) => {
  if (x.garis !== undefined) return bicara(tr(x.teks), suaraTampilan());
  if (x.rekaman) return bunyikanRekaman(`k-${x.rekaman}`, g);
  if (x.arab) return bunyikanHijaiyah(x.h, x.tanda, g);
  await bunyikanDenganContoh(x, g);
};

function halamanDaftarTulis(m, nomor, lv) {
  const kunci = `${m.id}/${nomor}`;
  const isi = el('div');
  const keping = lv.kelompok.map((k, i) => el('button', { class: 'keping baca', onclick: () => pilih(i) }, tr(k.label)));
  const deret = el('div', { class: 'deret relative -mx-4 mb-4 flex gap-2 overflow-x-auto px-4 pb-2 pt-1' }, keping);
  const pilih = (i) => {
    pilihanTerakhir[kunci] = i;
    keping.forEach((k, n) => k.setAttribute('aria-pressed', n === i));
    deret.scrollTo({ left: keping[i].offsetLeft - deret.clientWidth / 2 + keping[i].offsetWidth / 2, behavior: 'smooth' });
    const { item } = lv.kelompok[i];
    const arab = item[0].arab;
    const panjang = item.some((x) => teksTulis(x).length > 3 || x.rekaman);
    isi.replaceChildren(el('div', {
      class: `grid gap-3 ${panjang ? 'grid-cols-3 sm:grid-cols-5' : 'grid-cols-4 sm:grid-cols-7'}`, dir: arab ? 'rtl' : false,
    }, item.map((x, n) => {
      const selesai = tulisSelesai.has(`${kunci}/${i + 1}-${n + 1}`);
      return el('a', {
        href: `#/${kunci}/${i + 1}-${n + 1}`, class: `balok kotak-tulis ${warna(n)} grid place-items-center`,
        'aria-label': selesai ? tr('{teks}, selesai', { teks: sebutan(x) }) : sebutan(x),
      },
      x.garis !== undefined ? gambarKecil(x) : el('span', { class: `${arab ? 'arab' : 'baca'} ${panjang ? 'panjang' : ''}`, lang: arab ? 'ar' : x.bahasa }, teksTulis(x)),
      selesai && el('span', { class: 'cap', 'aria-hidden': 'true' }, '⭐'));
    })));
  };
  layar.append(deret, isi);
  pilih(pilihanTerakhir[kunci] ?? 0);
}

/* ---------- Gambar ---------- */
function svg(tag, atribut = {}, ...isi) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(atribut)) e.setAttribute(k, v);
  e.append(...isi);
  return e;
}
const uraiTitik = (teks) => teks.split(' ').map((t) => t.split(',').map(Number));
const keJalur = (titik) => `M${titik.map((t) => t.join(' ')).join('L')}${titik.length === 1 ? 'h.01' : ''}`;

/* Menyatukan bentuk dan goresan: { kotak, bentuk: [d, dx, dy], goresan: [{ titik, tebal }], alas } */
function susunTulisan(x) {
  const geser = (titik, dx, dy) => titik.map(([a, b]) => [a + dx, b + dy]);
  if (x.garis !== undefined) {
    const goresan = GARIS[x.garis][1].map((g) => ({ titik: uraiTitik(g), tebal: 90 }));
    const semua = goresan.flatMap((g) => g.titik);
    const [a, b] = [semua.map((t) => t[0]), semua.map((t) => t[1])];
    return { kotak: [Math.min(...a), Math.min(...b), Math.max(...a), Math.max(...b)], bentuk: [], goresan };
  }
  if (x.arab && x.teks) {
    const { k, b } = GLIF_KATA[x.teks];
    return { kotak: k, bentuk: [[b, 0, 0]], alas: [0] };
  }
  if (x.arab) {
    const huruf = GLIF[x.h.huruf];
    const hasil = { kotak: [...huruf.k], bentuk: [[huruf.b, 0, 0]], alas: [0], goresan: huruf.g.map((g) => ({ titik: uraiTitik(g), tebal: huruf.t })) };
    if (x.tanda !== 'polos') {
      const [dx, dy] = huruf.h[x.tanda];
      const titik = geser(uraiTitik(GLIF[x.tanda].g[0]), dx, dy);
      hasil.bentuk.push([GLIF[x.tanda].b, dx, dy]);
      hasil.goresan.push({ titik, tebal: 90 });
      for (const [a, b] of titik) {
        const k = hasil.kotak;
        hasil.kotak = [Math.min(k[0], a - 50), Math.min(k[1], b - 50), Math.max(k[2], a + 50), Math.max(k[3], b + 50)];
      }
    }
    return hasil;
  }
  const hasil = { bentuk: [], goresan: [], alas: [0, -500] };
  let maju = 0;
  let bawah = 20;
  for (const h of x.teks) {
    const huruf = GLIF[h];
    hasil.bentuk.push([huruf.b, maju, 0]);
    hasil.goresan.push(...huruf.g.map((g) => ({ titik: geser(uraiTitik(g), maju, 0), tebal: huruf.t })));
    bawah = Math.max(bawah, huruf.k[3]);
    maju += huruf.l;
  }
  hasil.kotak = [0, -760, maju, bawah];
  return hasil;
}

function gambarKecil(x) {
  const { kotak: [a, b, c, d], goresan } = susunTulisan(x);
  return svg('svg', { class: 'garis-kecil', viewBox: `${a - 60} ${b - 60} ${c - a + 120} ${d - b + 120}`, 'aria-hidden': 'true' },
    ...goresan.map((g) => svg('path', { d: keJalur(g.titik) })));
}

/* Titik-titik rapat di sepanjang goresan, untuk mengikuti jari */
function rapatkan(titik, jarak = 6) {
  const hasil = [titik[0]];
  for (let i = 1; i < titik.length; i++) {
    const [[ax, ay], [bx, by]] = [titik[i - 1], titik[i]];
    const n = Math.max(1, Math.round(Math.hypot(bx - ax, by - ay) / jarak));
    for (let k = 1; k <= n; k++) hasil.push([ax + (bx - ax) * k / n, ay + (by - ay) * k / n]);
  }
  return hasil;
}

/* ---------- Papan ----------
   mode: 'panah', 'samar', atau 'sendiri'. beres() dipanggil saat tulisan selesai. */
let nomorPapan = 0;
function papanTulis(x, mode, tinta, beres) {
  const { kotak: [x0, y0, x1, y1], bentuk, goresan, alas = [] } = susunTulisan(x);
  const tepi = 90;
  const lebar = Math.max(x1 - x0 + tepi * 2, 760);
  const tinggi = Math.max(y1 - y0 + tepi * 2, lebar * 0.6);
  const kiri = (x0 + x1 - lebar) / 2;
  const atas = (y0 + y1 - tinggi) / 2;
  const id = `bentuk-${++nomorPapan}`;
  const buatBentuk = () => bentuk.map(([d, dx, dy]) => svg('path', { d, transform: `translate(${dx} ${dy})` }));
  const garisTebal = (g, kelas) => svg('path', { d: keJalur(g.titik), class: kelas, 'stroke-width': g.tebal });
  const contohHuruf = svg('g', { class: 'contoh' }, ...(bentuk.length ? buatBentuk() : goresan.map((g) => garisTebal(g, 'garis'))));
  const cat = svg('g', { stroke: tinta, fill: 'none' });
  if (bentuk.length && mode !== 'sendiri') cat.setAttribute('clip-path', `url(#${id})`);
  const penuntun = svg('g', { class: 'penuntun' });
  const papan = svg('svg', {
    class: 'papan', viewBox: `${kiri} ${atas} ${lebar} ${tinggi}`, role: 'img', 'aria-label': tr('Papan tulis {teks}', { teks: sebutan(x) }),
  },
  svg('defs', {}, svg('clipPath', { id }, ...buatBentuk())),
  ...alas.map((y, i) => svg('line', { class: i ? 'alas putus' : 'alas', x1: -9999, x2: 9999, y1: y, y2: y })),
  contohHuruf, cat, penuntun);
  if (lebar / tinggi > 1.3) { // kata panjang: papan pendek, tulisan memenuhi lebarnya
    papan.classList.add('melebar');
    papan.style.aspectRatio = `${lebar} / ${tinggi}`;
  }
  if (mode === 'sendiri') contohHuruf.setAttribute('visibility', 'hidden');

  const perPiksel = () => 1 / (papan.getScreenCTM()?.a || 1); // satuan gambar tiap piksel layar
  const posisi = (e) => {
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(papan.getScreenCTM().inverse());
    return [p.x, p.y];
  };
  const jarak = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  let selesai = false;
  const tamat = () => {
    selesai = true;
    penuntun.replaceChildren();
    if (mode !== 'sendiri') contohHuruf.classList.add('penuh');
    contohHuruf.style.setProperty('--tinta-huruf', tinta);
    beres();
  };
  const penanda = (titik, nomor) => {
    const r = 21 * perPiksel();
    const g = svg('g', { class: 'penanda', transform: `translate(${titik[0]} ${titik[1]})` }, svg('circle', { class: 'denyut', r }), svg('circle', { r }));
    if (nomor) {
      const t = svg('text', { 'font-size': r * 1.2, dy: r * 0.42 });
      t.textContent = nomor;
      g.append(t);
    }
    return g;
  };

  let turun; let gerak; let angkat = () => {};
  let peraga = null;

  if (mode === 'sendiri') {
    // Bebas menulis, tanpa dinilai
    let jalur = null;
    let titik = [];
    turun = (p) => {
      titik = [p];
      jalur = svg('path', { d: keJalur(titik), 'stroke-width': goresan ? Math.min(goresan[0].tebal, 80) : 60 });
      cat.append(jalur);
      papan.dispatchEvent(new Event('ditulis'));
    };
    gerak = (p) => { titik.push(p); jalur.setAttribute('d', keJalur(titik)); };
  } else if (goresan) {
    // Mengikuti goresan satu per satu
    let ke = 0;
    let langkah = 0;
    let rapat = [];
    let isi = null;
    let mulai = null;
    const toleransi = () => Math.max(34 * perPiksel(), goresan[ke].tebal * 0.6);
    const isiSampai = (jalur, n, total) => jalur.setAttribute('stroke-dashoffset', 1 - n / Math.max(total, 1));
    const jalurIsi = (g) => svg('path', {
      d: keJalur(g.titik), 'stroke-width': bentuk.length ? g.tebal * 1.1 : g.tebal, pathLength: 1, 'stroke-dasharray': '1 2', 'stroke-dashoffset': 1,
    });
    const siapkan = () => {
      const g = goresan[ke];
      rapat = rapatkan(g.titik);
      langkah = 0;
      isi = jalurIsi(g);
      isi.setAttribute('visibility', 'hidden');
      cat.append(isi);
      mulai = penanda(g.titik[0], goresan.length > 1 ? ke + 1 : '');
      penuntun.replaceChildren(mulai);
      if (mode === 'panah' && rapat.length > 12) {
        const u = perPiksel();
        const tanda = [svg('path', { class: 'jejak', d: keJalur(g.titik), 'stroke-width': 3 * u, 'stroke-dasharray': `${u} ${9 * u}` })];
        const banyak = Math.max(1, Math.min(6, Math.round(rapat.length * 6 / (75 * u))));
        for (let i = 1; i <= banyak; i++) {
          const n = Math.min(rapat.length - 1, Math.round(rapat.length * i / (banyak + 0.35)));
          const [a, b] = [rapat[Math.max(0, n - 5)], rapat[n]];
          const sudut = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI;
          tanda.push(svg('path', { class: 'panah', d: 'M-8-7L0 0-8 7', transform: `translate(${b[0]} ${b[1]}) rotate(${sudut}) scale(${u})` }));
        }
        penuntun.prepend(...tanda);
      }
    };
    const goresanBeres = () => {
      isi.setAttribute('visibility', 'visible');
      isiSampai(isi, 1, 1);
      ke++;
      if (ke === goresan.length) { tamat(); return; }
      nada([660], 0.12);
      siapkan();
    };
    const majukan = (p) => {
      const batas = toleransi();
      const jendela = Math.ceil(Math.max(batas * 1.2, 90) / 6);
      let terdekat = -1;
      let jarakTerdekat = batas;
      for (let i = langkah; i <= Math.min(rapat.length - 1, langkah + jendela); i++) {
        const j = jarak(p, rapat[i]);
        if (j < jarakTerdekat) { jarakTerdekat = j; terdekat = i; }
      }
      if (terdekat < 0) return false;
      if (terdekat > langkah) {
        langkah = terdekat;
        isi.setAttribute('visibility', 'visible');
        isiSampai(isi, langkah, rapat.length - 1);
        mulai.setAttribute('transform', `translate(${rapat[langkah].join(' ')})`);
      }
      // Ujung goresan cukup didekati
      if (langkah >= rapat.length - 1 - Math.min(5, rapat.length * 0.1)) { goresanBeres(); return false; }
      return true;
    };
    let lalu = null;
    turun = (p) => { lalu = p; if (rapat.length === 1) { if (jarak(p, rapat[0]) < toleransi() * 1.3) goresanBeres(); return false; } return majukan(p) || undefined; };
    gerak = (p) => {
      // Jari yang cepat melompat jauh, jadi lintasannya diisi dulu
      const n = Math.ceil(jarak(lalu, p) / 25);
      const awal = lalu;
      lalu = p;
      const keSekarang = ke;
      for (let i = 1; i <= n && ke === keSekarang && !selesai; i++) {
        majukan([awal[0] + (p[0] - awal[0]) * i / n, awal[1] + (p[1] - awal[1]) * i / n]);
      }
      return ke === keSekarang; // goresan berikutnya dimulai dengan mengangkat jari
    };
    // Memperagakan semua goresan, lalu papan kembali seperti semula
    peraga = async () => {
      papan.classList.add('memperagakan');
      const lapis = svg('g', { stroke: tinta, fill: 'none', opacity: 0.75 });
      if (bentuk.length) lapis.setAttribute('clip-path', `url(#${id})`);
      const pena = penanda([0, 0]);
      papan.append(lapis, pena);
      for (const g of goresan) {
        const r = rapatkan(g.titik);
        const j = jalurIsi(g);
        lapis.append(j);
        const lama = r.length === 1 ? 350 : Math.min(2600, Math.max(700, r.length * 9));
        const t0 = performance.now();
        await new Promise((lanjut) => {
          const bingkai = (t) => {
            if (!papan.isConnected) return; // halaman sudah berganti
            const n = Math.min(1, Math.max(0, (t - t0) / lama));
            const i = Math.round(n * (r.length - 1));
            pena.setAttribute('transform', `translate(${r[i].join(' ')})`);
            isiSampai(j, n, 1);
            if (n < 1) requestAnimationFrame(bingkai); else lanjut();
          };
          requestAnimationFrame(bingkai);
        });
        await jeda(220);
      }
      await jeda(500);
      lapis.remove();
      pena.remove();
      papan.classList.remove('memperagakan');
    };
    papan.siapkan = siapkan;
  } else {
    // Kata Arab: ditebalkan bebas sampai semua bagian terisi
    const bagian = bentuk.flatMap(([d]) => d.split(/(?=M)/)).map((d) => ({ bidang: new Path2D(d), titik: [] }));
    const utuh = new Path2D(bentuk[0][0]);
    const uji = document.createElement('canvas').getContext('2d');
    for (let a = x0; a <= x1; a += 16) {
      for (let b = y0; b <= y1; b += 16) {
        if (!uji.isPointInPath(utuh, a, b)) continue;
        bagian.find((s) => uji.isPointInPath(s.bidang, a, b))?.titik.push({ p: [a, b], kena: false });
      }
    }
    const semua = bagian.filter((s) => s.titik.length);
    const jari = () => Math.max(20 * perPiksel(), 48);
    let jalur = null;
    let titik = [];
    const tunjuk = () => {
      const sisa = semua.filter((s) => s.titik.filter((t) => t.kena).length < s.titik.length * 0.85).flatMap((s) => s.titik.filter((t) => !t.kena));
      if (!sisa.length) { tamat(); return; }
      penuntun.replaceChildren(penanda(sisa.reduce((a, b) => (b.p[0] > a.p[0] ? b : a)).p));
    };
    const kenai = (p) => {
      const r = jari();
      for (const s of semua) for (const t of s.titik) if (!t.kena && jarak(t.p, p) < r) t.kena = true;
    };
    turun = (p) => {
      penuntun.replaceChildren();
      titik = [p];
      jalur = svg('path', { d: keJalur(titik), 'stroke-width': jari() * 2 });
      cat.append(jalur);
      kenai(p);
    };
    gerak = (p) => {
      const awal = titik.at(-1);
      const n = Math.ceil(jarak(awal, p) / 20);
      for (let i = 1; i <= n; i++) kenai([awal[0] + (p[0] - awal[0]) * i / n, awal[1] + (p[1] - awal[1]) * i / n]);
      titik.push(p);
      jalur.setAttribute('d', keJalur(titik));
    };
    angkat = tunjuk;
    papan.siapkan = tunjuk;
  }

  let aktif = null;
  const lepas = (e) => {
    if (e.pointerId !== aktif) return;
    aktif = null;
    if (!selesai) angkat();
  };
  papan.addEventListener('pointerdown', (e) => {
    if (selesai || aktif !== null || papan.classList.contains('memperagakan')) return;
    e.preventDefault();
    if (turun(posisi(e)) === false) return;
    aktif = e.pointerId;
    try { papan.setPointerCapture(e.pointerId); } catch { /* jari sudah terangkat */ }
  });
  papan.addEventListener('pointermove', (e) => {
    if (selesai || e.pointerId !== aktif) return;
    for (const t of e.getCoalescedEvents?.() ?? []) if (aktif !== null && !selesai && gerak(posisi(t)) === false) aktif = null;
    if (aktif !== null && !selesai && gerak(posisi(e)) === false) aktif = null;
  });
  papan.addEventListener('pointerup', lepas);
  papan.addEventListener('pointercancel', lepas);

  return {
    papan, peraga,
    siapkan: () => papan.siapkan?.(), // dipanggil setelah papan tampil, sebab butuh ukuran layar
    bandingkan() { selesai = true; contohHuruf.setAttribute('visibility', 'visible'); },
  };
}

function halamanTulis(m, nomor, lv, kelompok, ke) {
  const { item } = lv.kelompok[kelompok - 1];
  const x = item[ke - 1];
  const kunci = `${m.id}/${nomor}/${kelompok}-${ke}`;
  pilihanTerakhir[`${m.id}/${nomor}`] = kelompok - 1; // tombol kembali membuka kelompok ini
  const kataUtuh = Boolean(x.arab ? x.teks : x.garis === undefined && x.teks.length > 1);
  const mode = x.garis !== undefined ? ['panah', 'samar'] : kataUtuh ? ['panah', 'sendiri'] : ['panah', 'samar', 'sendiri'];
  const AJAKAN = {
    panah: tr(x.arab && x.teks ? 'Tebalkan dari kanan ke kiri' : 'Ikuti panahnya'),
    samar: tr('Sekali lagi, tanpa panah'),
    sendiri: tr('Sekarang tulis sendiri'),
  };
  let putaran = 0;
  let papan;

  const dengar = async () => { const g = mulaiSuara(); await sambilMenyala(tombolDengar, bunyikanTulis(x, g)); };
  const tombolDengar = el('button', { class: 'balok polos contoh-tulis flex items-center gap-3 px-4 py-2', 'aria-label': tr('Dengarkan'), onclick: dengar },
    ikon('suara'),
    x.garis !== undefined ? el('span', { class: 'baca text-2xl' }, tr(x.teks))
      : el('span', { class: x.arab ? 'arab text-4xl' : 'baca text-4xl', lang: x.arab ? 'ar' : x.bahasa }, teksTulis(x)),
    x.arab && el('span', { class: 'baca text-xl', dir: 'ltr' }, latinTulis(x)),
    x.emoji && el('span', { class: 'text-3xl', 'aria-hidden': 'true' }, x.emoji),
    x.contoh && el('span', { class: 'baca text-xl', lang: x.bahasa }, x.contoh));
  const ajakan = el('p', { class: 'catatan text-center', role: 'status' });
  const titik = mode.map(() => el('span', { class: 'titik' }, '✏️'));
  const wadah = el('div', { class: 'wadah-papan' });

  const ulang = el('button', { class: 'balok polos tombol-papan', onclick: () => mulai(putaran) }, ikon('ulang'), tr('Ulang'));
  const contoh = el('button', {
    class: 'balok biru tombol-papan',
    onclick: async () => { contoh.disabled = true; mulai(putaran); await papan.peraga(); contoh.disabled = false; },
  }, ikon('putar', true), tr('Contoh'));
  const beres = el('button', { class: 'balok hijau tombol-papan', onclick: () => tamatSendiri() }, ikon('beres'), tr('Selesai'));
  const terakhir = ke === item.length;
  const lanjut = el('a', {
    class: 'balok kuning tombol-papan', href: terakhir ? `#/${m.id}/${nomor}` : `#/${m.id}/${nomor}/${kelompok}-${ke + 1}`,
  }, tr('Lanjut'), ikon('lanjut'));

  const mulai = (n) => {
    putaran = n;
    ajakan.textContent = AJAKAN[mode[n]];
    titik.forEach((t, i) => t.classList.toggle('dapat', i < n));
    papan = papanTulis(x, mode[n], TINTA[(ke - 1 + n) % TINTA.length], putaranBeres);
    wadah.replaceChildren(papan.papan);
    papan.siapkan();
    const sendiri = mode[n] === 'sendiri';
    contoh.hidden = sendiri || !papan.peraga;
    beres.hidden = !sendiri;
    lanjut.hidden = sendiri;
    lanjut.classList.remove('menunggu');
    if (sendiri) {
      beres.disabled = true;
      papan.papan.addEventListener('ditulis', () => { beres.disabled = false; }, { once: true });
    }
  };
  const tamatSendiri = () => {
    beres.disabled = true;
    papan.bandingkan(); // contoh muncul di belakang tulisan anak
    putaranBeres();
  };
  const putaranBeres = async () => {
    const papanIni = papan;
    titik[putaran].classList.add('dapat');
    ulangAnimasi(titik[putaran], 'pop');
    if (putaran + 1 < mode.length) {
      nada([523, 659, 784]);
      await jeda(1100);
      // Anak mungkin sudah pindah halaman atau mengulang
      if (papanIni === papan && wadah.isConnected) mulai(putaran + 1);
      return;
    }
    tulisSelesai.add(kunci);
    simpan.tulis(`tulis/${anak}`, [...tulisSelesai]);
    tambahBintang();
    konfeti();
    nada([523, 659, 784, 1047]);
    ajakan.textContent = tr('Hebat, tulisanmu selesai!');
    beres.hidden = true;
    lanjut.hidden = false;
    lanjut.classList.add('menunggu');
    await jeda(700);
    if (papanIni === papan && wadah.isConnected) dengar();
  };

  layar.append(
    el('div', { class: 'mb-3 flex flex-wrap items-center justify-between gap-2' }, tombolDengar, el('div', { class: 'putaran', 'aria-hidden': 'true' }, titik)),
    wadah, ajakan,
    el('div', { class: 'mt-3 flex gap-2 sm:gap-3' }, ulang, contoh, beres, lanjut));
  mulai(0);
  dengar();
}

/* =====================================================================
   KUIS TEBAK SUARA
   ===================================================================== */
const JUMLAH_SOAL = 5;

function halamanPilihKuis() {
  layar.append(el('div', { class: 'grid gap-4 sm:grid-cols-2' }, MODUL.filter((m) => m.level.some(adaKuis)).map((m) => el('a', {
    href: `#/kuis/${m.id}`, class: `balok ${m.warna} flex items-center gap-4 p-4`,
  }, ikonMenu(m), el('span', { class: 'judul text-2xl leading-tight' }, tr(m.nama))))));
}

/* Level yang bisa dikuiskan. Iqra dikuiskan per halaman, kecuali halaman ayat. */
const adaKuis = (lv) => lv.jenis !== 'tulis' && !(lv.jenis === 'iqra' && lv.halaman.some((h) => h.ayat));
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
    // Nama huruf seperti b, d, dan p mirip, jadi disusul kata contohnya
    bunyikan: (g) => (b.phonics ? bunyikanDenganContoh(b, g) : bunyikanTeks(b, g)),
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
      class: 'balok ungu pengeras menunggu grid place-items-center', 'aria-label': tr('Dengarkan lagi'), onclick: dengar,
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
      await bicara(tr(acak(['Hebat!', 'Pintar!', 'Benar!', 'Bagus sekali!'])[0]), suaraTampilan());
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
      el('p', { class: 'judul pop text-center text-5xl' }, tr('Hore, selesai!')),
      el('p', { class: 'text-7xl', 'aria-hidden': 'true' }, '🏆'),
      el('div', { class: 'flex flex-wrap justify-center gap-4' },
        el('button', { class: 'balok hijau px-8 py-4 text-2xl', onclick: () => tampilkanHalaman() }, tr('Main lagi')),
        el('a', { href: '#/', class: 'balok kuning px-8 py-4 text-2xl' }, tr('Beranda'))));
  };

  soalBaru();
}

/* =====================================================================
   PENGATUR HALAMAN
   ===================================================================== */
$('#pilih-bahasa').addEventListener('click', (e) => {
  const pilihan = e.target.closest('button')?.value;
  if (!pilihan || pilihan === bahasa) return;
  bahasa = pilihan;
  simpan.tulis('bahasa', bahasa);
  sudahDiingatkan.clear();
  tampilkanHalaman();
});

/* Hitungan kunjungan (GoatCounter): hanya menu yang dibuka, misalnya /hafalan/36.
   Nama anak, kemajuan belajar, dan isi pencarian tidak pernah dikirim. */
let kunjunganTerakhir;
function hitungKunjungan() {
  if (!window.goatcounter?.count) return; // belum termuat, sedang offline, atau diblokir
  const [a, b] = anak ? location.hash.replace(/^#\/?/, '').split('/') : ['masuk'];
  const dikenal = ['kuis', 'masuk', ...MODUL.map((m) => m.id)].includes(a);
  const path = `/${dikenal ? [a, /^[a-z0-9]+$/.test(b) && b].filter(Boolean).join('/') : ''}`;
  if (path === kunjunganTerakhir) return;
  const pertama = kunjunganTerakhir === undefined;
  kunjunganTerakhir = path;
  const judul = { '/': 'Beranda', '/masuk': 'Halaman nama' }[path] ?? $('#judul').textContent;
  goatcounter.count({ path, title: judul, referrer: pertama ? document.referrer : '' });
}

function tampilkanHalaman() {
  mulaiSuara();
  const [a, b, c] = location.hash.replace(/^#\/?/, '').split('/');
  const cariModul = (id) => MODUL.find((m) => m.id === id);
  layar.replaceChildren();

  let judul = ''; // kosong di beranda dan halaman nama
  let kembali = '#/';
  const m = cariModul(a === 'kuis' ? b : a);
  const nomor = Number(a === 'kuis' ? c : b);
  const lv = m?.level[nomor - 1];
  const halaman = lv?.jenis === 'iqra' && lv.halaman[Number(c) - 1];
  const surah = a === 'surah' && SURAH.find((s) => s.nomor === Number(b));
  const doa = a === 'doa' && DOA[Number(b) - 1];
  const [kelompok, ke] = lv?.jenis === 'tulis' ? (c ?? '').split('-').map(Number) : [];
  const latihan = lv?.kelompok?.[kelompok - 1]?.item[ke - 1];

  const paket = { ngaji: MENGAJI, iqra: MENGAJI, inggris: INGGRIS }[m?.id];
  if (paket) muatRekaman(paket).catch(() => {});

  if (!anak || a === 'masuk') {
    halamanMasuk();
  } else if (a === 'kuis') {
    judul = tr('Tebak Suara');
    if (!m?.level.some(adaKuis)) halamanPilihKuis();
    else {
      const bisa = lv && adaKuis(lv);
      kembali = bisa ? `#/${m.id}/${nomor}` : `#/${m.id}`;
      halamanKuis(m, bisa ? nomor : undefined);
    }
  } else if (surah) {
    judul = surah.nama;
    kembali = '#/surah';
    halamanSurah(surah);
  } else if (a === 'surah') {
    judul = tr(m.nama);
    halamanDaftarSurah();
  } else if (a === 'hafalan') {
    const dipilih = DAFTAR_SURAH[Number(b) - 1];
    judul = dipilih?.nama ?? tr(m.nama);
    if (dipilih) { kembali = '#/hafalan'; halamanHafalan(dipilih, Number(c)); } else halamanDaftarHafalan();
  } else if (doa) {
    judul = doaTampil(doa).judul;
    kembali = '#/doa';
    halamanDoa(doa, Number(b));
  } else if (a === 'doa') {
    judul = tr(m.nama);
    halamanDaftarDoa();
  } else if (latihan) {
    judul = tr(lv.judul);
    kembali = `#/${m.id}/${nomor}`;
    halamanTulis(m, nomor, lv, kelompok, ke);
  } else if (a !== 'kuis' && halaman) {
    judul = tr('{judul} hal. {n}', { judul: lv.label, n: c });
    kembali = `#/${m.id}/${nomor}`;
    halamanIqra(m, nomor, lv, Number(c));
  } else if (lv) {
    judul = lv.label ?? tr(lv.judul);
    kembali = `#/${m.id}`;
    halamanLevel(m, nomor);
  } else if (m) {
    judul = tr(m.nama);
    if (m.induk) kembali = `#/${m.induk}`;
    halamanModul(m);
  } else halamanBeranda();

  document.documentElement.lang = bahasa;
  $('#pilih-bahasa').hidden = Boolean(judul) || (a === 'masuk' && Boolean(anak));
  document.querySelectorAll('#pilih-bahasa button').forEach((b) => b.setAttribute('aria-pressed', b.value === bahasa));
  $('#kembali').setAttribute('aria-label', tr('Kembali'));
  $('.bintang').setAttribute('aria-label', tr('Jumlah bintang'));
  $('#judul').hidden = !judul;
  $('#judul').textContent = judul;
  $('#kembali').href = kembali;
  document.body.classList.toggle('beranda', !a || !anak);
  $('#kembali').hidden = !a || !anak;
  document.title = judul ? `${judul} | Anak Pintar Baca Mengaji` : 'Anak Pintar Baca Mengaji';
  scrollTo({ top: 0, behavior: 'instant' });
  hitungKunjungan();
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
