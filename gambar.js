/* gambar.js: ikon menu di halaman depan, digambar sebagai SVG 100 x 100.
   Kelas g dipakai untuk garis tepi, supaya tebal dan warnanya seragam. */
const bintangKecil = (x, y, r, isi = '#ffd95e') => `<path fill="${isi}" stroke="none" d="M${x} ${y - r}Q${x} ${y} ${x + r} ${y}Q${x} ${y} ${x} ${y + r}Q${x} ${y} ${x - r} ${y}Q${x} ${y} ${x} ${y - r}z"/>`;
const wajah = (x, y) => `<g stroke="#5b3426" fill="none"><path d="M${x - 11} ${y}q3.500-4.500 7 0M${x + 4} ${y}q3.500-4.500 7 0"/><path fill="#c4473f" d="M${x - 5} ${y + 4}q5 1.500 10 0q-1 6.500-5 6.500t-5-6.500z"/></g><g fill="#ff9d92" stroke="none"><ellipse cx="${x - 14}" cy="${y + 5}" rx="3.600" ry="2.300"/><ellipse cx="${x + 14}" cy="${y + 5}" rx="3.600" ry="2.300"/></g>`;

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
