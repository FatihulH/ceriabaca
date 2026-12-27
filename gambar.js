/* gambar.js: ikon di halaman depan, tiap menu, dan doa, digambar sebagai SVG 100 x 100.
   Kelas g dipakai untuk garis tepi, supaya tebal dan warnanya seragam. */
const bintangKecil = (x, y, r, isi = '#ffd95e') => `<path fill="${isi}" stroke="none" d="M${x} ${y - r}Q${x} ${y} ${x + r} ${y}Q${x} ${y} ${x} ${y + r}Q${x} ${y} ${x - r} ${y}Q${x} ${y} ${x} ${y - r}z"/>`;
const wajah = (x, y, besar = 1) => `<g transform="translate(${x} ${y}) scale(${besar})"><g stroke="#5b3426" fill="none"><path d="M-11 0q3.500-4.500 7 0M4 0q3.500-4.500 7 0"/><path fill="#c4473f" d="M-5 4q5 1.500 10 0q-1 6.500-5 6.500t-5-6.500z"/></g><g fill="#ff9d92" stroke="none"><ellipse cx="-14" cy="5" rx="3.600" ry="2.300"/><ellipse cx="14" cy="5" rx="3.600" ry="2.300"/></g></g>`;

const IKON_MENU = {
  // Buku tersenyum dengan bendera merah putih
  indo: `
    <path d="M69 46V8" stroke-width="3.500"/>
    <path fill="#e8443c" d="M69 9q7-4.500 13 0t13 0v10q-7 4.500-13 0t-13 0z"/>
    <path fill="#fff" d="M69 19q7-4.500 13 0t13 0v10q-7 4.500-13 0t-13 0z"/>
    <path fill="#d9564a" d="M6 42q0-4 4-4h80q4 0 4 4v44q0 4-4 4H56q-3 4-6 4t-6-4H10q-4 0-4-4z"/>
    <path fill="#fff8e3" d="M50 42Q32 30 12 34v48q20-4 38 7z"/>
    <path fill="#fff8e3" d="M50 42q18-12 38-8v48q-20-4-38 7z"/>
    <path d="M50 42v47" stroke-width="2"/>
    <g stroke="none" font-family="Andika, sans-serif" font-weight="700" font-size="19" text-anchor="middle"><text x="22" y="52" fill="#e8443c">a</text><text x="78" y="52" fill="#2e8fd6">b</text></g>
    ${wajah(50, 62)}${bintangKecil(20, 16, 9)}${bintangKecil(42, 20, 5, '#fff')}`,
  // Kucing di balik balok ABC
  inggris: `
    <path fill="#ffb35c" d="M22 60q-4-24 1-46q1-4 5-1l13 10q9-2 18 0l13-10q4-3 5 1q5 22 1 46z"/>
    <path fill="#ffc9b8" stroke="none" d="M28 19l8 7-9 7zM72 19l-8 7 9 7z"/>
    <path stroke="#e0803a" d="M50 23v8M43 24l1.500 6M57 24l-1.500 6"/>
    <g fill="#5b3426" stroke="none"><ellipse cx="37" cy="42" rx="3.600" ry="4.600"/><ellipse cx="63" cy="42" rx="3.600" ry="4.600"/><circle cx="38.200" cy="40.400" r="1.300" fill="#fff"/><circle cx="64.200" cy="40.400" r="1.300" fill="#fff"/><path d="M46.500 47h7l-3.500 4z"/></g>
    <path d="M50 51q-3 5-7 2M50 51q3 5 7 2" stroke-width="2"/>
    <path d="M27 47l-13-2M27 51l-12 3M73 47l13-2M73 51l12 3" stroke-width="1.800"/>
    <g><rect x="4" y="62" width="30" height="30" rx="6" fill="#ff8f80"/><rect x="35" y="62" width="30" height="30" rx="6" fill="#6cc3f5"/><rect x="66" y="62" width="30" height="30" rx="6" fill="#ffd95e"/></g>
    <g fill="#fff" stroke="none" opacity=".45"><rect x="8" y="65.500" width="22" height="3.500" rx="1.700"/><rect x="39" y="65.500" width="22" height="3.500" rx="1.700"/><rect x="70" y="65.500" width="22" height="3.500" rx="1.700"/></g>
    <g fill="#5b3426" stroke="none" font-family="Baloo 2, sans-serif" font-weight="800" font-size="23" text-anchor="middle"><text x="19" y="86">A</text><text x="50" y="86">B</text><text x="81" y="86">C</text></g>
    <g fill="#ffb35c"><path d="M27 65v-5q0-5 5-5t5 5v5q-5 3-10 0zM63 65v-5q0-5 5-5t5 5v5q-5 3-10 0z"/></g>`,
  // Mushaf di atas rehal, dengan bulan dan bintang
  ngaji: `
    <path fill="#ffd95e" d="M55 5a14 14 0 1010 20A11.500 11.500 0 0155 5z"/>${bintangKecil(74, 13, 7, '#fff')}${bintangKecil(24, 18, 8)}${bintangKecil(87, 30, 5)}
    <path fill="#a8623c" d="M22 72l46 22q5 2 8-2t-1-7L36 64zM78 72L32 94q-5 2-8-2t1-7l39-21z"/>
    <path fill="#c57c4c" d="M7 45q1-3 5-2l38 18 38-18q4-1 5 2l1 6q0 3-3 4.500L50 76 9 55.500Q6 54 6 51z"/>
    <path fill="#3f9b78" d="M11 40l39 19 39-19 2 8-41 21L9 48z"/>
    <path fill="#fff6dc" d="M50 62Q34 44 12 45l5-20q21 0 33 16z"/>
    <path fill="#fff6dc" d="M50 62q16-18 38-17l-5-20q-21 0-33 16z"/>
    <path stroke="#d3a566" stroke-width="1.800" d="M21 30q14 1.500 25 14M19.500 35q14 1 26 14M18 40q14 1 27 13M79 30q-14 1.500-25 14M80.500 35q-14 1-26 14M82 40q-14 1-27 13"/>
    <path d="M50 41v21" stroke-width="2"/>`,
  // Masjid di malam berbintang
  surah: `
    <circle cx="50" cy="50" r="46" fill="#5a6fd0"/><path fill="#7f93ea" stroke="none" d="M6 62a46 46 0 0088 0q-20-12-44-12T6 62z"/>
    ${bintangKecil(22, 30, 6)}${bintangKecil(33, 16, 4, '#fff')}${bintangKecil(70, 17, 5)}${bintangKecil(15, 48, 3.5, '#fff')}
    <path fill="#8ed081" d="M10 74q40-9 80 0a46 46 0 01-80 0z"/>
    <path d="M44 23v-6" stroke-width="2"/><path fill="#ffd95e" stroke-width="1.800" d="M45 5.500a6.500 6.500 0 104.500 9.500A5.300 5.300 0 0145 5.500z"/>
    <path fill="#4fb8a6" d="M22 50q-3-13 9-20 8-4 13-9 5 5 13 9 12 7 9 20z"/><path stroke="#a5e6d8" stroke-width="3" d="M30 43q1-6 7-9"/>
    <rect x="20" y="50" width="48" height="28" fill="#fff3d6"/><rect x="17" y="47" width="54" height="6.500" rx="3" fill="#ffc861"/>
    <path fill="#b5713f" d="M36 78V67q0-5 8-10 8 5 8 10v11z"/>
    <path fill="#6cc3f5" stroke-width="2" d="M25 72v-7q0-3 3.500-5 3.500 2 3.500 5v7zM56 72v-7q0-3 3.500-5 3.500 2 3.500 5v7z"/>
    <rect x="74" y="38" width="11" height="40" fill="#fff3d6"/><rect x="71.500" y="49" width="16" height="5" rx="2.500" fill="#ffc861"/><path fill="#4fb8a6" d="M73 38q-1-7 6.500-13 7.500 6 6.500 13z"/><path d="M79.500 25v-5" stroke-width="2"/><path fill="#6cc3f5" stroke-width="1.800" d="M77.500 67v-5q2-3 4 0v5z"/>`,
  // Dua tangan menengadah
  doa: `
    <path fill="#fff2b8" stroke="none" d="M50 4l5 15 13-9-5 15 16-1-13 9H34l-13-9 16 1-5-15 13 9z" opacity=".95"/>
    <path fill="#ff8fa8" d="M50 34q-12-8-12-15 0-6 6-6 4 0 6 4 2-4 6-4 6 0 6 6 0 7-12 15z"/>
    <g><path fill="#ffcfa8" d="M48 80V58q0-6-5-9L27 30q-3-3-5.500-1t-.500 5l8 12-13-16q-3-3-5.500-1t-.500 5l11 16L9 38q-3-2.500-5-.500t0 5l14 17-7-5q-3-2-4.500 0t.500 4.500q9 8 14 17 3 5 8 8z"/>
    <path stroke="#e39a6c" stroke-width="2" d="M29 46l8 11M21 50l9 11M40 74q-1-9-9-12"/>
    <path fill="#5fc08a" d="M24 78q14 7 25-1v17q-12 4-24 0-4-8-1-16z"/><path stroke="#fff" stroke-width="2.200" d="M26 84q12 4 21 0"/></g>
    <g transform="matrix(-1 0 0 1 100 0)"><path fill="#ffcfa8" d="M48 80V58q0-6-5-9L27 30q-3-3-5.500-1t-.500 5l8 12-13-16q-3-3-5.500-1t-.500 5l11 16L9 38q-3-2.500-5-.500t0 5l14 17-7-5q-3-2-4.500 0t.500 4.500q9 8 14 17 3 5 8 8z"/>
    <path stroke="#e39a6c" stroke-width="2" d="M29 46l8 11M21 50l9 11M40 74q-1-9-9-12"/>
    <path fill="#5fc08a" d="M24 78q14 7 25-1v17q-12 4-24 0-4-8-1-16z"/><path stroke="#fff" stroke-width="2.200" d="M26 84q12 4 21 0"/></g>`,
  // Bintang memakai penyuara telinga
  kuis: `
    <path fill="#ffd95e" d="M50 12q3.500 0 5 4l8 18 20 2.500q4 .500 5 4t-2 6L71 60l4 20q.500 4-2.500 6t-6.500 0L50 76 34 86q-3.500 2-6.500 0T25 80l4-20-15-13.500q-3-2.500-2-6t5-4L37 34l8-18q1.500-4 5-4z"/>
    <path stroke="#fff3b8" stroke-width="4" d="M43 30l4-10"/>
    <path stroke="#5b3426" stroke-width="9" d="M17 54V46a33 33 0 0166 0v8"/><path stroke="#8d6cf0" stroke-width="4.500" d="M17 54V46a33 33 0 0166 0v8"/>
    <rect x="7" y="46" width="17" height="25" rx="8" fill="#ff86bd"/><rect x="76" y="46" width="17" height="25" rx="8" fill="#ff86bd"/>
    ${wajah(50, 50)}
    <g stroke="#2e8fd6"><path d="M89 14v12"/><path d="M89 14l8 3"/><ellipse cx="86" cy="26" rx="3.500" ry="2.700" fill="#2e8fd6"/></g>`,
};

/* ---------- Bagian yang dipakai beberapa ikon ---------- */
const hati = (x, y, s, isi) => `<path fill="${isi}" transform="translate(${x} ${y}) scale(${s})" stroke-width="${(2.6 / s).toFixed(1)}" d="M0 9Q-12 1-12-6q0-6 6-6 4 0 6 4 2-4 6-4 6 0 6 6 0 7-12 15z"/>`;
const tetes = (x, y, s, isi = '#6cc3f5') => `<path fill="${isi}" transform="translate(${x} ${y}) scale(${s})" stroke-width="${(2.2 / s).toFixed(1)}" d="M0-9Q8 1 6 6 4 10 0 10T-6 6Q-8 1 0-9z"/>`;
const awanGambar = (x, y, s, isi = '#fff') => `<path fill="${isi}" transform="translate(${x} ${y}) scale(${s})" stroke-width="${(2.6 / s).toFixed(1)}" d="M-26 14q-12 0-12-11T-26-8q2-14 17-14 9 0 14 8 5-4 11-1 7 3 6 10 13 0 13 10T24 14z"/>`;
const hurufLatin = (x, y, ukuran, teks, isi = '#5b3426') => `<text x="${x}" y="${y}" fill="${isi}" stroke="none" font-family="Andika, sans-serif" font-weight="700" font-size="${ukuran}" text-anchor="middle">${teks}</text>`;
const hurufArab = (x, y, ukuran, teks, isi = '#5b3426') => `<text x="${x}" y="${y}" fill="${isi}" stroke="none" font-family="'Scheherazade New', Amiri, serif" font-weight="700" font-size="${ukuran}" text-anchor="middle">${teks}</text>`;
const uap = (x, y) => `<path stroke="#fff" stroke-width="3.5" d="M${x} ${y}q-5-5 0-10t0-10"/>`;

// Buku tulis dan pensil tersenyum
const menulis = (contoh, sampul, pensil) => `
    <rect x="8" y="18" width="62" height="74" rx="7" fill="${sampul}"/><rect x="16" y="18" width="54" height="74" rx="5" fill="#fffaf0"/>
    <path stroke="#a9d3ef" stroke-width="2" d="M24 58h38M24 70h30M24 82h22"/>
    <path stroke-width="3" d="M5 32h9M5 47h9M5 62h9M5 77h9"/>${contoh}
    <g transform="translate(-4 4) rotate(38 72 52)"><path fill="${pensil}" d="M61 20h22v46H61z"/><path fill="#ffe3bd" d="M61 66h22L72 87z"/><path fill="#5b3426" d="M68.500 80.500h7L72 87z"/>
    <path fill="#dfe5ee" d="M61 13h22v8H61z"/><path fill="#ff86bd" d="M61 13V9q0-6 6-6h10q6 0 6 6v4z"/>${wajah(72, 40, .72)}</g>
    ${bintangKecil(88, 82, 7)}`;

// Jilid Iqra: buku tersenyum, bintangnya bertambah tiap jilid
const bukuIqra = (nomor, angka, sampul, punggung) => `
    <path fill="${punggung}" d="M16 16q0-8 8-8h6v84h-6q-8 0-8-8z"/><path fill="#fffaf0" d="M26 80h58v12H26z"/>
    <path fill="${sampul}" d="M28 8h52q6 0 6 6v68H28q-6 0-6 5V14q0-6 6-6z"/><path d="M86 82v10H27q-5 0-5-5t5-5" />
    <circle cx="55" cy="31" r="17.500" fill="#fffaf0"/>${hurufArab(55, 41.500, 32, angka)}${wajah(55, 56)}
    ${Array.from({ length: nomor }, (_, i) => bintangKecil(55 + (i - (nomor - 1) / 2) * 9, 74.500, 4.500, '#fff')).join('')}`;

const segmen = (x, y, isi, teks) => `<circle cx="${x}" cy="${y}" r="21" fill="${isi}"/>${hurufArab(x, y + 9, 27, teks)}`;
const balon = (x, y, isi, huruf) => `<path stroke-width="1.800" d="M${x} ${y + 16}Q${(x + 50) / 2} ${y + 34} 50 90"/><path fill="${isi}" d="M${x} ${y - 16}q14 0 14 15 0 11-14 17-14-6-14-17 0-15 14-15z"/><path stroke="#fff" stroke-width="2.400" opacity=".8" d="M${x - 8} ${y - 4}q1-5 5-6"/>${hurufLatin(x + 1, y + 7, 20, huruf)}`;

Object.assign(IKON_MENU, {
  // Mushaf tertutup dengan medali bintang
  hafalan: `
    <path fill="#2f8f68" d="M16 16q0-8 8-8h50q6 0 6 6v72H24q-8 0-8-8z"/><path fill="#fffaf0" d="M24 76h56v14H24q-8 0-8-7t8-7z"/><path stroke-width="2" d="M26 83h52"/>
    <path fill="#4fb98a" d="M28 8h46q6 0 6 6v62H24q-5 0-8 3V20Q16 8 28 8z"/><rect x="25" y="16" width="47" height="52" rx="5" stroke="#ffe37a" stroke-width="2.600"/>
    <path fill="#ffd95e" stroke-width="2" d="M48.500 20l4 4.500 6-.500-.500 6 4.500 4-4.500 4 .500 6-6-.500-4 4.500-4-4.500-6 .500.500-6-4.500-4 4.500-4-.500-6 6 .500z"/>${wajah(48.5, 56)}
    <path fill="#ff8f80" d="M70 74l-6 22 9-4 6 7 5-22z"/><path fill="#ff8f80" d="M84 74l8 20-9-2-5 7-5-22z"/><circle cx="78" cy="68" r="16" fill="#ffd95e"/><circle cx="78" cy="68" r="11" fill="#fff3b8" stroke-width="1.800"/>${hati(78, 68, .55, '#ff7f8f')}
    ${bintangKecil(91, 22, 7)}${bintangKecil(8, 40, 4, '#fff')}`,

  // Medali nomor surah, angkanya diisi app.js
  'nomor-surah': `
    <rect x="17" y="17" width="66" height="66" rx="9" fill="#ffd95e"/><rect x="17" y="17" width="66" height="66" rx="9" fill="#ffd95e" transform="rotate(45 50 50)"/>
    <rect x="18.300" y="18.300" width="63.400" height="63.400" rx="8" fill="#ffd95e" stroke="none"/><circle cx="50" cy="50" r="30" fill="#fffaf0"/>
    <text x="50" y="61" fill="#2f7f5c" stroke="none" font-family="Baloo 2, sans-serif" font-weight="800" font-size="32" text-anchor="middle"></text>`,

  /* ---------- Baca Indonesia ---------- */
  'indo/1': `${balon(33, 20, '#ff9b8c', 'a')}${balon(67, 20, '#ffd95e', 'i')}${balon(16, 47, '#7fcbf7', 'u')}${balon(84, 47, '#8fdc9f', 'o')}${balon(50, 50, '#d3b8ff', 'e')}
    <path fill="#ff86bd" d="M50 88q-9-7-10 0t10 2q9 5 10-2t-10 0z"/>`,
  'indo/2': `
    <path fill="#ffd95e" d="M6 26h40v14q9-6 12 3t-12 9v24q0 4-4 4H10q-4 0-4-4z"/>
    <path fill="#7fcbf7" d="M53 26h37q4 0 4 4v46q0 4-4 4H53V60q14-1 13-13-2-10-13-10z"/>
    ${hurufLatin(25, 61, 25, 'ba')}${hurufLatin(80, 60, 20, 'ca')}
    ${bintangKecil(50, 14, 8)}${bintangKecil(84, 14, 5, '#fff')}${bintangKecil(17, 13, 5, '#fff')}`,
  'indo/3': `
    <rect x="20" y="8" width="66" height="78" rx="9" fill="#8fdc9f" transform="rotate(8 53 47)"/>
    <rect x="14" y="10" width="66" height="80" rx="9" fill="#fffaf0"/><rect x="21" y="17" width="52" height="44" rx="6" fill="#bfe6fb"/>
    <circle cx="47" cy="39" r="18" fill="#ff8f80"/><path fill="#ffd95e" d="M47 21q-13 18 0 36 13-18 0-36z"/><path d="M30 33q17 7 34 0M30 46q17-6 34 0" stroke-width="2"/>
    ${hurufLatin(47, 82, 21, 'bola')}${bintangKecil(88, 16, 7)}`,
  'indo/4': `
    <path stroke="#3f9b5f" stroke-width="5" d="M50 55v40"/>
    <path fill="#8fdc9f" d="M50 94Q48 62 4 65q3 34 46 29zM50 94q2-32 46-29-3 34-46 29z"/>${hurufLatin(28, 84, 18, 'ng')}${hurufLatin(72, 84, 18, 'ny')}
    <g fill="#ff9cc8">${[0, 60, 120, 180, 240, 300].map((s) => `<ellipse cx="50" cy="12.500" rx="10.500" ry="11.500" transform="rotate(${s} 50 31)"/>`).join('')}</g>
    <circle cx="50" cy="31" r="15" fill="#ffd95e"/>${wajah(50, 29, .9)}`,
  'indo/5': menulis(hurufLatin(41, 47, 27, 'Aa', '#e8443c'), '#ff8f80', '#ffd95e'),

  /* ---------- Baca Inggris ---------- */
  'inggris/1': `
    <path stroke-width="19" d="M64 21C42 11 26 20 29 36 33 51 72 45 70 68 68 88 36 92 22 78"/><path stroke="#7ed492" stroke-width="14" d="M64 21C42 11 26 20 29 36 33 51 72 45 70 68 68 88 36 92 22 78"/>
    <path stroke="#ffe37a" stroke-width="4" stroke-dasharray=".1 11" d="M48 17C32 17 27 26 29 36 33 51 72 45 70 68 68 88 36 92 22 78"/>
    <path fill="#7ed492" d="M52 22q0-14 15-14t16 13-15 13-16-12z"/>
    <path stroke="#e8443c" d="M82 24h7l4-3M89 24l4 3"/><g fill="#5b3426" stroke="none"><circle cx="64" cy="18" r="2.600"/><circle cx="74" cy="18" r="2.600"/></g><path stroke-width="2" d="M65 25q4 3 8 0"/>
    <path stroke="#fff" stroke-width="3.500" d="M85 40q5 5 0 12M91 35q9 10 0 22"/>${bintangKecil(16, 20, 7)}`,
  'inggris/2': `
    <path fill="#c98a55" d="M22 24Q6 20 7 40t12 20q8-4 9-16zM78 24q16-4 15 16T81 60q-8-4-9-16z"/>
    <path fill="#ffdca8" d="M50 12q30 0 30 28 0 27-30 27T20 40q0-28 30-28z"/><path fill="#c98a55" d="M56 13q20 2 23 20-3 13-14 12-11-3-9-32z" stroke="none"/>
    <path d="M50 12q30 0 30 28 0 27-30 27T20 40q0-28 30-28z"/>
    <g fill="#5b3426" stroke="none"><ellipse cx="38" cy="37" rx="3.800" ry="4.800"/><ellipse cx="63" cy="37" rx="3.800" ry="4.800"/><path d="M43 46q7-4 14 0-1 6-7 7-6-1-7-7z"/></g>
    <g fill="#fff" stroke="none"><circle cx="39.300" cy="35.300" r="1.400"/><circle cx="64.300" cy="35.300" r="1.400"/></g>
    <path fill="#ff8f9d" d="M46 58q4 2 8 0v4q0 4-4 4t-4-4z" stroke-width="2"/><path d="M50 53v3q-4 4-8 1M50 56q4 4 8 1" stroke-width="2"/>
    <rect x="20" y="70" width="60" height="25" rx="9" fill="#fffaf0"/>${hurufLatin(50, 89, 21, 'dog', '#2e8fd6')}`,
  'inggris/3': `
    <path stroke-width="15" d="M67 67l22 22"/><path stroke="#ff8f80" stroke-width="9.500" d="M69 69l20 20"/>
    <circle cx="42" cy="42" r="36" fill="#ffd95e"/><circle cx="42" cy="42" r="28" fill="#eaf8ff"/>
    <path stroke="#fff" stroke-width="4.500" d="M22 36q4-12 14-15"/>${hurufLatin(42, 43, 23, 'the', '#2e8fd6')}${wajah(42, 52)}
    ${bintangKecil(88, 20, 8)}${bintangKecil(80, 42, 4, '#fff')}${bintangKecil(14, 90, 6)}`,
  'inggris/4': menulis(hurufLatin(41, 47, 27, 'Bb', '#2e8fd6'), '#7fcbf7', '#8fdc9f'),

  /* ---------- Ayo Mengaji ---------- */
  'ngaji/1': `
    <circle cx="50" cy="54" r="42" fill="#fff6c9" stroke="none" opacity=".8"/>
    <path d="M50 14V9"/><circle cx="50" cy="6.500" r="4" fill="none"/><path fill="#ffb347" d="M31 30q3-15 19-17 16 2 19 17z"/>
    <path fill="#ffb347" d="M26 29h48v7H26zM26 80h48v7H26z"/><path fill="#ffb347" d="M34 87h32l5 8H29z"/>
    <path fill="#4fb8a6" d="M28 36h44l5 22-5 22H28l-5-22z"/><path fill="#fff3b0" d="M36 42h28l4 16-4 16H36l-4-16z"/>
    ${hurufArab(50, 63, 29, 'بَ', '#b0453c')}${bintangKecil(12, 24, 6)}${bintangKecil(88, 22, 7)}${bintangKecil(90, 76, 5)}${bintangKecil(10, 74, 5)}`,
  'ngaji/2': `
    <path stroke-width="4.500" d="M14 80v11M30 82v11M48 85v9M64 85v9"/>
    ${segmen(23, 64, '#ffd95e', 'بَا')}${segmen(55, 68, '#7fcbf7', 'بٌ')}
    <path d="M65 23Q62 11 55 11M81 21q0-12 8-13"/><circle cx="54" cy="11" r="3.500" fill="#ff86bd"/><circle cx="90" cy="8" r="3.500" fill="#ff86bd"/>
    <circle cx="75" cy="38" r="21" fill="#8fdc9f"/>${wajah(75, 36)}
    ${bintangKecil(20, 26, 8)}${bintangKecil(38, 14, 5, '#fff')}`,
  'ngaji/3': menulis(hurufArab(42, 46, 34, 'ب', '#2f9b66'), '#6cc99a', '#ff9cc8'),
  iqra: `
    <path fill="#fffaf0" d="M20 78h62v13H20z"/><path fill="#ff8f80" d="M86 75H20q-9 0-9 9t9 9h66v-3H21q-5 0-5-6t5-6h65z"/>
    <path fill="#fffaf0" d="M22 60h58v13H22z"/><path fill="#7fcbf7" d="M14 57h65q9 0 9 9t-9 9H14v-3h64q5 0 5-6t-5-6H14z"/>
    <path fill="#fffaf0" d="M24 42h56v13H24z"/><path fill="#8fdc9f" d="M84 39H24q-9 0-9 9t9 9h60v-3H25q-5 0-5-6t5-6h59z"/>
    <path fill="#ffd95e" d="M50 1q2.500 0 3.500 3l3.500 8 9 1q3 .500 3.500 3t-1.500 4l-6.500 6 2 9q.300 3-2 4t-4.500 0L50 34l-7 5q-2 1-4.500 0t-2-4l2-9-6.500-6q-2-1.500-1.500-4t3.500-3l9-1 3.500-8Q47.500 1 50 1z"/>${wajah(50, 19)}
    ${bintangKecil(16, 22, 7)}${bintangKecil(85, 24, 6, '#fff')}`,
  'iqra/1': bukuIqra(1, '١', '#ff8f80', '#d9564a'),
  'iqra/2': bukuIqra(2, '٢', '#ffc04d', '#d98f1c'),
  'iqra/3': bukuIqra(3, '٣', '#6fcf8a', '#3f9b5f'),
  'iqra/4': bukuIqra(4, '٤', '#6cb9f2', '#3a86c8'),
  'iqra/5': bukuIqra(5, '٥', '#b197f5', '#7f60cf'),
  'iqra/6': bukuIqra(6, '٦', '#ff8fc0', '#d25a92'),

  /* ---------- Doa Harian ---------- */
  'doa/bangun': `
    <g stroke="#f0a01c" stroke-width="5"><path d="M50 5v10M20 17l7 8M80 17l-7 8M6 44l10 3M94 44l-10 3"/></g>
    <circle cx="50" cy="50" r="27" fill="#ffd95e"/>${wajah(50, 45)}
    <path fill="#7fcbf7" d="M8 68q0-6 6-6h72q6 0 6 6v22H8z"/><path fill="#fffaf0" d="M8 68q0-6 6-6h72q6 0 6 6v5H8z"/><path stroke="#fff" stroke-width="2.400" d="M20 81h8M42 81h8M64 81h8"/><path stroke-width="4" d="M8 88v7M92 88v7"/>`,
  'doa/kamar-mandi': `
    <rect x="22" y="6" width="50" height="34" rx="6" fill="#eaf8ff"/><path fill="#ffd95e" d="M30 14h10v5H30z"/>
    <path fill="#fff" d="M16 44q0-6 6-6h54q8 0 8 7 0 17-18 24l2 23H32l2-21Q16 63 16 44z"/><ellipse cx="50" cy="45" rx="29" ry="6.500" fill="#9bd7f7"/>${wajah(49, 60)}
    ${tetes(88, 24, .8)}${bintangKecil(10, 24, 6)}`,
  'doa/sabun': `
    <rect x="8" y="46" width="72" height="42" rx="17" fill="#ff9cc8"/><path stroke="#ffd7e9" stroke-width="4" d="M20 57q4-5 11-5"/>${wajah(44, 66)}
    <g fill="#d9f2ff"><circle cx="70" cy="42" r="13"/><circle cx="48" cy="32" r="9"/><circle cx="84" cy="20" r="8"/><circle cx="62" cy="13" r="5.500"/><circle cx="28" cy="26" r="5"/></g>
    <g stroke="#fff" stroke-width="2.600"><path d="M63 40q1-5 5-6M43 31q1-3 4-4M80 19q1-3 3-3"/></g>`,
  'doa/wudu': `
    <path fill="#c9d3e0" d="M6 24h40q26 0 26 24v6H54v-4q0-10-12-10H6z"/><path fill="#c9d3e0" d="M26 24v-8h12v8z"/><path fill="#ff8f80" d="M17 9h30q4 0 4 4t-4 4H17q-4 0-4-4t4-4z"/><path fill="#aab8ca" d="M50 53h26v7H50z"/>
    <path fill="#6cc3f5" d="M63 63q15 14 12 23-3 9-12 9t-12-9q-3-9 12-23z"/>${wajah(63, 80, .7)}
    ${tetes(36, 62, .8)}${tetes(90, 66, .8)}${tetes(34, 86, .6)}`,
  'doa/baju': `
    <path fill="#7fcbf7" d="M34 12L10 26q-4 3-2 7l8 17q2 3 6 1l5-3v38q0 5 5 5h36q5 0 5-5V48l5 3q4 2 6-1l8-17q2-4-2-7L66 12q-16 12-32 0z"/>
    <path fill="#fffaf0" d="M34 12q16 12 32 0l3 4Q50 32 31 16z"/><path d="M50 26v34" stroke-width="2"/><g fill="#ffd95e" stroke-width="1.500"><circle cx="50" cy="35" r="2.800"/><circle cx="50" cy="46" r="2.800"/><circle cx="50" cy="57" r="2.800"/></g>
    <path stroke="#fff" d="M28 82h44"/>${bintangKecil(38, 70, 6, '#fff')}${bintangKecil(63, 70, 6, '#fff')}`,
  'doa/makan': `
    <circle cx="50" cy="54" r="33" fill="#fff"/><circle cx="50" cy="54" r="24" fill="#ffe9c7" stroke-width="2"/>
    <path fill="#fff" d="M32 58q0-19 18-19t18 19q-18 8-36 0z"/><path stroke="#e7d7b5" stroke-width="2" d="M42 47l2 2M52 44l2 2M57 51l2 2"/><path fill="#8fdc9f" d="M46 40q-2-9 8-10 1 8-8 10z"/>${wajah(50, 51, .85)}
    <path fill="#c9d3e0" d="M4 30q0-10 6-10t6 10q0 8-4 10v48q0 4-2 4t-2-4V40q-4-2-4-10z"/><path d="M84 20v14q0 7 6 7t6-7V20M90 20v70" stroke-width="3.600"/>${uap(40, 24)}${uap(60, 24)}`,
  'doa/lupa-makan': `
    <path fill="#fff" d="M18 58q2-22 28-22t28 22z"/><path stroke="#e7d7b5" stroke-width="2" d="M32 48l3 2M44 43l3 2M56 48l3 2"/>
    <path fill="#ff8f80" d="M10 57h72q0 34-26 34H36Q10 91 10 57z"/>${wajah(46, 71)}
    <path fill="#fffaf0" d="M78 4q17 0 17 15T78 34q-3 0-6-1l-8 5 2-9q-5-4-5-10Q61 4 78 4z"/><path stroke="#e8443c" stroke-width="4" d="M72 15q0-5 6-5t6 5q0 4-6 6"/><circle cx="78" cy="27" r="2.400" fill="#e8443c" stroke="none"/>`,
  'doa/kenyang': `
    <circle cx="50" cy="52" r="42" fill="#fff"/><circle cx="50" cy="52" r="32" fill="#ffd95e"/>
    <path d="M32 47q5-6 10 0M58 47q5-6 10 0" stroke-width="3.400"/><path fill="#c4473f" d="M34 57q16 6 32 0-2 18-16 18T34 57z"/><path fill="#ff9d9d" stroke="none" d="M42 71q8-6 16 0-8 7-16 0z"/>
    <g fill="#ff9d9d" stroke="none"><circle cx="28" cy="57" r="4"/><circle cx="72" cy="57" r="4"/></g>${bintangKecil(88, 12, 8)}${bintangKecil(11, 14, 6)}`,
  'doa/sup': `
    ${uap(36, 36)}${uap(50, 32)}${uap(64, 36)}<path stroke-width="8" d="M70 48L90 18"/><path stroke="#e0a868" stroke-width="3.600" d="M70 48L90 18"/>
    <path fill="#6cc99a" d="M8 48h84q-2 32-30 36v7H38v-7Q10 80 8 48z"/><ellipse cx="50" cy="48" rx="42" ry="9" fill="#ffb35c"/><g stroke-width="1.800"><circle cx="34" cy="48" r="4" fill="#ff8f80"/><circle cx="54" cy="50" r="4" fill="#8fdc9f"/><circle cx="68" cy="46" r="3.500" fill="#ffe37a"/></g>${wajah(50, 67)}`,
  'doa/keluar-rumah': `
    <path fill="#b5713f" d="M16 8h50v80H16z"/><path fill="#bfe6fb" d="M23 15h36v73H23z"/><circle cx="48" cy="29" r="7" fill="#ffd95e" stroke-width="2"/><path fill="#8fdc9f" d="M23 66q18-9 36 0v22H23z"/><path fill="#ffe3bd" stroke-width="2" d="M36 88q8-12 4-24h6q2 14 11 24z"/>
    <path fill="#ff8f80" d="M23 15l-15 9v70l15-6z"/><circle cx="13" cy="56" r="2.500" fill="#ffd95e" stroke-width="1.500"/>
    <path fill="#ffd95e" d="M64 52h14V42l18 16-18 16V64H64z"/><path d="M4 94h68"/>`,
  'doa/rumah': `
    <path fill="#c97b4a" d="M70 14h11v22H70z"/><path fill="#fff3d6" d="M18 44h64v46H18z"/><path fill="#ff8f80" d="M50 8L6 46q-2 5 4 5h80q6 0 4-5z"/>
    <path fill="#b5713f" d="M41 90V73q0-9 9-9t9 9v17z"/><circle cx="55" cy="79" r="1.500" fill="#ffd95e" stroke="none"/><path fill="#9bd7f7" d="M23 58h13v13H23zM64 58h13v13H64z" stroke-width="2"/>${wajah(50, 34)}
    <path fill="#8fdc9f" d="M6 90q2-9 10-6 4-7 10 0 4 1 4 6zM70 90q2-8 9-5 5-6 10 0 5 0 6 5z"/>${hati(88, 22, .55, '#ff86bd')}`,
  'doa/kendaraan': `
    <path fill="#ff8f80" d="M8 74V58q0-7 8-8l10-3 10-18q3-5 9-5h20q6 0 9 5l9 18 6 2q6 2 6 9v16z"/><path fill="#d5f0ff" d="M34 47l8-14q1-2 4-2h7v16zM59 31h6q3 0 5 3l7 13H59z" stroke-width="2.200"/>
    <path stroke-width="2" d="M66 55h6"/><path fill="#ffd95e" d="M87 55h7v8h-5zM8 60h7v7H8z" stroke-width="2"/>${wajah(51, 58, .95)}
    <g fill="#5b6478"><circle cx="28" cy="76" r="11"/><circle cx="74" cy="76" r="11"/></g><g fill="#fff" stroke-width="2"><circle cx="28" cy="76" r="4.500"/><circle cx="74" cy="76" r="4.500"/></g>
    <path stroke="#fff" stroke-width="3.500" d="M4 30h14M1 40h12"/><path d="M4 90h92"/>`,
  'doa/masjid': `
    <path d="M50 16V9" stroke-width="2"/><path fill="#ffd95e" stroke-width="1.800" d="M51 1a5.500 5.500 0 104 7.500A4.500 4.500 0 0151 1z"/>
    <path fill="#4fb8a6" d="M26 46q-4-14 9-21 9-4 15-9 6 5 15 9 13 7 9 21z"/><path stroke="#a5e6d8" stroke-width="3" d="M33 38q0-6 7-9"/>
    <path fill="#fff3d6" d="M22 46h56v44H22z"/><path fill="#ffc861" d="M19 43h62v7H19z"/><path fill="#fff3d6" d="M5 40h11v50H5zM84 40h11v50H84z"/><path fill="#4fb8a6" d="M4 40q0-7 6.500-13Q17 33 17 40zM83 40q0-7 6.500-13Q96 33 96 40z"/>
    <path fill="#b5713f" d="M39 90V72q0-7 11-12 11 5 11 12v18z"/><path d="M50 61v29" stroke-width="2"/><path fill="#6cc3f5" stroke-width="2" d="M27 76v-8q3-5 6 0v8zM67 76v-8q3-5 6 0v8z"/><path stroke-width="3.500" d="M3 91h94"/>`,
  'doa/sandal': `
    <g transform="rotate(-10 30 52)"><path fill="#ffd95e" d="M14 32q0-22 17-22t16 22q0 12-3 22t0 20q0 18-14 18T17 74q3-10 0-20t-3-22z"/><path fill="#ff8f80" d="M31 26q4 0 4 4 9 8 10 24l-7 1q-1-11-7-17-6 6-7 17l-7-1q1-16 10-24 0-4 4-4z"/></g>
    <g transform="rotate(10 70 52)"><path fill="#ffd95e" d="M53 32q0-22 16-22t17 22q0 12-3 22t0 20q0 18-13 18T56 74q3-10 0-20t-3-22z"/><path fill="#ff8f80" d="M69 26q4 0 4 4 9 8 10 24l-7 1q-1-11-7-17-6 6-7 17l-7-1q1-16 10-24 0-4 4-4z"/></g>`,
  'doa/ilmu': `
    <g stroke="#f0a01c" stroke-width="4"><path d="M50 2v5M22 12l5 5M78 12l-5 5M14 36h7M86 36h-7"/></g>
    <path fill="#ffe37a" d="M50 12q19 0 19 19 0 10-8 17v8H39v-8q-8-7-8-17 0-19 19-19z"/><path fill="#c9d3e0" d="M41 56h18v6q0 4-4 4H45q-4 0-4-4z"/>${wajah(50, 32)}
    <path fill="#7fcbf7" d="M50 78Q32 66 8 70v22q24-4 42 5 18-9 42-5V70q-24-4-42 8z"/><path fill="#fffaf0" d="M50 74Q34 62 14 65v20q20-3 36 6 16-9 36-6V65q-20-3-36 9z"/><path d="M50 74v17" stroke-width="2"/>`,
  'doa/tas': `
    <path stroke-width="8" d="M37 18q0-12 13-12t13 12"/><path stroke="#ff8f80" stroke-width="3.500" d="M37 18q0-12 13-12t13 12"/>
    <path fill="#6cb9f2" d="M12 56h12v28H16q-4 0-4-4zM76 56h12v24q0 4-4 4h-8z"/><path fill="#7fcbf7" d="M20 42q0-27 30-27t30 27v42q0 8-8 8H28q-8 0-8-8z"/>
    <path fill="#ffd95e" d="M29 62h42v20q0 4-4 4H33q-4 0-4-4z"/><path d="M29 69h42" stroke-width="2"/><path fill="#fff" stroke-width="2" d="M46 66h8v8h-8z"/>${wajah(50, 40)}`,
  'doa/gunung': `
    <path fill="#8fb7dc" d="M96 90L70 38 46 90z"/><path fill="#7ac793" d="M4 90l33-64q4-6 8 0l33 64z"/><path fill="#fff" d="M27 46l10-20q4-6 8 0l10 20-7-3-7 6-7-6z"/>${wajah(41, 63)}
    <path d="M41 23V3" stroke-width="3"/><path fill="#e8443c" d="M41 4l18 6-18 7z"/><circle cx="83" cy="18" r="9" fill="#ffd95e"/><path stroke-width="3.500" d="M2 91h96"/>`,
  'doa/marah': `
    <path fill="#ff7a5c" d="M50 4q4 14 16 22 4-5 3-12 21 18 21 42 0 38-40 38T10 56q0-18 12-30 1 8 7 11Q36 18 50 4z"/>
    <path fill="#ffc04d" stroke="none" d="M50 38q22 12 22 30 0 20-22 20T28 68q0-18 22-30z"/>
    <path d="M32 54l11 5M68 54l-11 5" stroke-width="3.600"/><g fill="#5b3426" stroke="none"><circle cx="39" cy="63" r="3.200"/><circle cx="61" cy="63" r="3.200"/></g><path d="M42 77q8-7 16 0" stroke-width="3"/>${tetes(90, 20, .9)}${tetes(12, 18, .8)}`,
  'doa/hadiah': `
    <path fill="#ff9cc8" d="M14 46h72v40q0 6-6 6H20q-6 0-6-6z"/><path fill="#ff86bd" d="M8 32h84v15H8z"/><path fill="#ffd95e" d="M43 32h14v60H43z"/>
    <path fill="#ffd95e" d="M50 32Q22 30 24 16q3-13 26 16zM50 32q28-2 26-16-3-13-26 16z"/><circle cx="50" cy="31" r="5" fill="#ffc04d"/>${wajah(28.5, 66, .72)}${hati(72, 68, .75, '#fff')}${bintangKecil(10, 14, 6)}${bintangKecil(91, 14, 6)}`,
  'doa/bersin': `
    <path fill="#fff" d="M30 46q-4-18 6-26 4 6 10 2 4-10 12-14 2 10 10 10 8 12 2 28z"/><path stroke="#c9d3e0" stroke-width="2" d="M42 42q-2-8 2-14M58 42q2-10-1-18"/>
    <path fill="#7fcbf7" d="M10 48q0-6 6-6h68q6 0 6 6v36q0 7-7 7H17q-7 0-7-7z"/><ellipse cx="50" cy="48" rx="26" ry="5" fill="#3a86c8"/><path fill="#fff" stroke="none" d="M31 47q0-6 2-8h34q3 4 2 8-19 5-38 0z"/>${wajah(50, 68)}
    ${bintangKecil(86, 20, 7)}${bintangKecil(14, 22, 6, '#fff')}`,
  'doa/sakit': `
    <path stroke-width="8" d="M36 28v-8q0-6 6-6h16q6 0 6 6v8"/><path stroke="#c9d3e0" stroke-width="3.500" d="M36 28v-8q0-6 6-6h16q6 0 6 6v8"/><rect x="8" y="27" width="84" height="62" rx="11" fill="#fff"/><path fill="#ff8f80" d="M8 38q0-11 11-11h62q11 0 11 11v5H8z"/>
    <path fill="#e8443c" d="M44 34h12v9h9v12h-9v9H44v-9h-9V43h9z"/>${wajah(50, 74)}${hati(88, 15, .6, '#ff86bd')}${hati(13, 14, .45, '#ff86bd')}`,
  'doa/hujan': `
    ${awanGambar(50, 24, .85)}${tetes(14, 50, .6)}${tetes(88, 52, .6)}${tetes(8, 76, .6)}${tetes(93, 78, .6)}
    <path stroke-width="4" d="M50 60v27q0 8 7 8t7-7"/><path fill="#ff8f80" d="M14 66q2-28 36-28t36 28q-6-6-12 0-6-6-12 0-6-6-12 0-6-6-12 0-6-6-12 0-6-6-12 0z"/><path fill="#ffd95e" d="M38 66q-1-20 12-28 13 8 12 28-6-6-12 0-6-6-12 0z"/>${wajah(50, 20)}`,
  'doa/pelangi': `
    <g stroke-width="7.500"><path stroke="#5b3426" stroke-width="34" stroke-linecap="butt" d="M18.500 76a31.500 31.500 0 0163 0"/>
    <path stroke="#ff7f73" stroke-linecap="butt" d="M8 76a42 42 0 0184 0"/><path stroke="#ffc861" stroke-linecap="butt" d="M15 76a35 35 0 0170 0"/><path stroke="#7ed492" stroke-linecap="butt" d="M22 76a28 28 0 0156 0"/><path stroke="#6cb9f2" stroke-linecap="butt" d="M29 76a21 21 0 0142 0"/></g>
    ${awanGambar(22, 80, .58)}${awanGambar(80, 80, .58)}<circle cx="50" cy="16" r="10" fill="#ffd95e"/><g stroke="#f0a01c"><path d="M50 1v2M35 8l2 2M65 8l-2 2"/></g>`,
  'doa/petir': `
    <path fill="#ffd95e" d="M54 46L36 72h13l-7 25 25-32H54l9-19z"/>${tetes(22, 72, .7)}${tetes(82, 72, .7)}
    ${awanGambar(51, 34, 1.15, '#a9b8d6')}<g fill="#5b3426" stroke="none"><circle cx="41" cy="33" r="3.200"/><circle cx="60" cy="33" r="3.200"/><ellipse cx="50.500" cy="41" rx="3.500" ry="4.500"/></g>`,
  'doa/buka-puasa': `
    <path fill="#ffd95e" d="M66 4a21 21 0 1022 32A18 18 0 0166 4z"/>${bintangKecil(82, 14, 6, '#fff')}${bintangKecil(14, 14, 6)}
    <path fill="#eaf8ff" d="M12 28h32l-4 60H16z"/><path fill="#ffb35c" d="M13.500 44h29l-3 44H16.500z"/><path stroke-width="3" d="M30 44L38 14"/>${wajah(28, 60, .8)}
    <g fill="#a35f38"><ellipse cx="62" cy="72" rx="12" ry="8.500" transform="rotate(-20 62 72)"/><ellipse cx="80" cy="72" rx="12" ry="8.500" transform="rotate(20 80 72)"/></g><path stroke="#d79a6d" d="M56 71l6-3M76 68l6 3"/>
    <path fill="#7fcbf7" d="M48 78h48q-3 14-14 14H62q-11 0-14-14z"/>`,
  'doa/orang-tua': `
    ${hati(50, 15, .9, '#ff8fa8')}
    <path fill="#6cb9f2" d="M6 94q0-26 22-26t22 26z"/><circle cx="28" cy="48" r="18" fill="#ffd2ad"/><path fill="#3b4a7a" d="M11 42q-1-16 17-16t17 16q-17-6-34 0z"/>${wajah(28, 49, .9)}
    <path fill="#ff9cc8" d="M50 94q-1-14 5-22-6-10-5-23 2-21 22-21t22 21q1 13-5 23 6 8 5 22z"/><ellipse cx="72" cy="50" rx="14.500" ry="16" fill="#ffd2ad"/>${wajah(72, 49, .8)}<path stroke="#fff" stroke-width="2" d="M61 77q11 6 22 0"/>`,
  'doa/ampunan': `
    ${hati(64, 40, 2.350, '#ff9cc8')}${hati(37, 58, 2.750, '#ff7f8f')}${wajah(37, 50)}<path stroke="#ffd0d6" stroke-width="4" d="M12 44q0-9 8-10"/>${bintangKecil(17, 14, 8)}${bintangKecil(86, 82, 8)}${bintangKecil(34, 13, 4, '#fff')}`,
  'doa/dunia': `
    <circle cx="50" cy="54" r="36" fill="#6cc3f5"/><path fill="#8fdc9f" stroke-width="2" d="M21 33q9-12 22-14 6 5 0 11t-9 13-11 7q-6-5-2-17zM63 21q14 5 20 19-8 7-14 0t-9-8 3-11zM34 87q-3-9 5-14t18 0 6 15q-15 4-29-1z"/>${wajah(52, 53)}
    <path stroke="#f0a01c" stroke-width="3" d="M7 68Q40 98 94 44"/>${bintangKecil(90, 18, 10)}${bintangKecil(12, 16, 8)}${bintangKecil(9, 40, 4, '#fff')}`,
  'doa/tidur': `
    <path fill="#ffe37a" d="M62 12A42 42 0 1092 70 37 37 0 0162 12z"/><path d="M27 54q5 5 10 0M46 62q5 5 10 0" stroke-width="3"/><path d="M34 69q4 4 8 2" stroke-width="2.400"/><circle cx="25" cy="63" r="4" fill="#ff9d9d" stroke="none"/>
    <path fill="#7fcbf7" d="M18 32Q28 8 62 12 78 6 88 24q-8-3-12 2-20-8-48 14z"/><path fill="#fff" d="M14 34q-3-5 3-8l5 1q4 1 8 7l3 5q0 6-6 6z" stroke-width="2.200"/><circle cx="89" cy="28" r="6" fill="#fff"/>
    <g fill="#5f74cf" stroke="none" font-family="Baloo 2, sans-serif" font-weight="800"><text x="70" y="52" font-size="20">z</text><text x="82" y="42" font-size="14">z</text></g>`,
});
