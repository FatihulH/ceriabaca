/* =====================================================================
   data.js: semua materi belajar.
   Untuk menambah kata atau surah, cukup ubah file ini.
   ===================================================================== */

/* ---------- Pengaturan suara ---------- */
const PENGATURAN = {
  kecepatan: 0.8, // kecepatan bicara, 1 = normal
  folderHijaiyah: 'audio/hijaiyah/', // relatif, agar jalan di username.github.io/nama-repo/
  folderPhonics: 'audio/phonics/',
  // Ubah ke true setelah mengisi folder audio/phonics (s.mp3, a.mp3, t.mp3, ...)
  pakaiMp3Phonics: false,
  // Sumber murottal Mishary Alafasy, dicoba berurutan. Tanpa kunci API.
  murottal: [
    (surah, ayat) =>
      `https://everyayah.com/data/Alafasy_128kbps/${String(surah).padStart(3, '0')}${String(ayat).padStart(3, '0')}.mp3`,
    (surah, ayat, nomorGlobal) =>
      `https://cdn.islamic.network/quran/audio/128/ar.alafasy/${nomorGlobal}.mp3`,
  ],
};

/* ---------- Pembantu ---------- */
// kata('bu-ku', '📖') menjadi kartu dengan potongan "bu" dan "ku"
const kata = (pisah, emoji) => ({
  teks: pisah.replaceAll('-', ''),
  emoji,
  bahasa: 'id-ID',
  potongan: pisah.split('-').map((p) => ({ teks: p, ucap: p })),
});

const VOKAL = ['a', 'i', 'u', 'e', 'o'];
const sukuKata = (awal, akhir = '') =>
  VOKAL.map((v) => ({ teks: awal + v + akhir, bahasa: 'id-ID' }));

/* ---------- 1. Bahasa Indonesia ---------- */
const INDO_VOKAL = [
  { teks: 'a', besar: 'A', contoh: 'ayam', emoji: '🐔', bahasa: 'id-ID' },
  { teks: 'i', besar: 'I', contoh: 'ikan', emoji: '🐟', bahasa: 'id-ID' },
  { teks: 'u', besar: 'U', contoh: 'ular', emoji: '🐍', bahasa: 'id-ID' },
  { teks: 'e', besar: 'E', contoh: 'es', emoji: '🍦', bahasa: 'id-ID' },
  { teks: 'o', besar: 'O', contoh: 'ombak', emoji: '🌊', bahasa: 'id-ID' },
];

const INDO_TERBUKA = 'b c d f g h j k l m n p r s t w y'
  .split(' ')
  .map((k) => ({ label: k, item: sukuKata(k) }));

const INDO_KATA = [
  kata('bu-ku', '📖'), kata('bo-la', '⚽'), kata('sa-pi', '🐄'), kata('ma-ta', '👀'),
  kata('ro-ti', '🍞'), kata('ku-da', '🐴'), kata('gi-gi', '🦷'), kata('ka-ki', '🦶'),
  kata('to-pi', '🧢'), kata('ba-ju', '👕'), kata('na-si', '🍚'), kata('su-su', '🥛'),
  kata('da-du', '🎲'), kata('ke-ju', '🧀'), kata('ko-pi', '☕'), kata('pa-lu', '🔨'),
  kata('ru-sa', '🦌'), kata('pa-di', '🌾'), kata('ma-du', '🍯'), kata('pe-ta', '🗺️'),
  kata('ra-ja', '🤴'), kata('ra-tu', '👸'), kata('gu-ru', '👩‍🏫'), kata('sa-te', '🍢'),
];

const INDO_TERTUTUP = [
  {
    label: 'kata',
    item: [
      kata('bu-nga', '🌸'), kata('nya-muk', '🦟'), kata('pin-tu', '🚪'), kata('si-nga', '🦁'),
      kata('pe-nyu', '🐢'), kata('mo-nyet', '🐒'), kata('ku-cing', '🐱'), kata('bin-tang', '⭐'),
      kata('bu-lan', '🌙'), kata('pi-sang', '🍌'), kata('pa-yung', '☂️'), kata('ja-gung', '🌽'),
      kata('bu-rung', '🐦'), kata('gu-nung', '⛰️'), kata('u-dang', '🦐'), kata('kam-bing', '🐐'),
      kata('te-lur', '🥚'), kata('se-mut', '🐜'), kata('hi-dung', '👃'), kata('ba-wang', '🧅'),
      kata('ke-lin-ci', '🐰'), kata('ke-pi-ting', '🦀'),
    ],
  },
  { label: 'ng', item: sukuKata('ng') },
  { label: 'ny', item: sukuKata('ny') },
  { label: '-n', item: sukuKata('', 'n') },
  { label: '-m', item: sukuKata('', 'm') },
  { label: '-ng', item: sukuKata('', 'ng') },
];

/* ---------- 2. Bahasa Inggris ----------
   "ucap" adalah ejaan yang mendekati bunyi huruf (bukan nama huruf), karena
   mesin suara browser tidak bisa membaca fonem langsung.
   "mirip" mencegah dua bunyi yang sama muncul bersamaan di kuis. */
const BUNYI = {
  s: 'suh', a: 'aah', t: 'tuh', p: 'puh', i: 'ih', n: 'nuh',
  c: 'kuh', k: 'kuh', e: 'eh', h: 'huh', r: 'ruh', m: 'muh', d: 'duh',
  g: 'guh', o: 'ah', u: 'uh', l: 'luh', f: 'fuh', b: 'buh',
  j: 'juh', z: 'zuh', w: 'wuh', v: 'vuh', y: 'yuh', x: 'ks', q: 'kwuh',
  sh: 'shh', ch: 'chuh', th: 'thuh', ng: 'ung',
};
const bunyi = (h, contoh, emoji) => ({
  teks: h, ucap: BUNYI[h], contoh, emoji, bahasa: 'en-US', phonics: h,
  mirip: h === 'k' ? 'c' : h,
});

const INGGRIS_BUNYI = [
  { label: 's a t p i n', item: [
    bunyi('s', 'sun', '☀️'), bunyi('a', 'ant', '🐜'), bunyi('t', 'tent', '⛺'),
    bunyi('p', 'pig', '🐷'), bunyi('i', 'insect', '🐞'), bunyi('n', 'nose', '👃')] },
  { label: 'c k e h r m d', item: [
    bunyi('c', 'cat', '🐱'), bunyi('k', 'key', '🔑'), bunyi('e', 'egg', '🥚'),
    bunyi('h', 'hat', '🎩'), bunyi('r', 'rabbit', '🐰'), bunyi('m', 'moon', '🌙'),
    bunyi('d', 'dog', '🐶')] },
  { label: 'g o u l f b', item: [
    bunyi('g', 'goat', '🐐'), bunyi('o', 'octopus', '🐙'), bunyi('u', 'umbrella', '☂️'),
    bunyi('l', 'lion', '🦁'), bunyi('f', 'fish', '🐟'), bunyi('b', 'bear', '🐻')] },
  { label: 'j z w v y x q', item: [
    bunyi('j', 'jeans', '👖'), bunyi('z', 'zebra', '🦓'), bunyi('w', 'web', '🕸️'),
    bunyi('v', 'van', '🚐'), bunyi('y', 'yellow', '💛'), bunyi('x', 'fox', '🦊'),
    bunyi('q', 'queen', '👸')] },
  { label: 'sh ch th ng', item: [
    bunyi('sh', 'ship', '🚢'), bunyi('ch', 'cheese', '🧀'), bunyi('th', 'three', '3️⃣'),
    bunyi('ng', 'ring', '💍')] },
];

const cvc = (teks, emoji) => ({
  teks, emoji, bahasa: 'en-US',
  potongan: [...teks].map((h) => ({ teks: h, ucap: BUNYI[h], phonics: h })),
});
const INGGRIS_CVC = [
  cvc('cat', '🐱'), cvc('dog', '🐶'), cvc('sun', '☀️'), cvc('pen', '🖊️'),
  cvc('cup', '🥤'), cvc('hat', '🎩'), cvc('bed', '🛏️'), cvc('bus', '🚌'),
  cvc('pig', '🐷'), cvc('box', '📦'), cvc('map', '🗺️'), cvc('bat', '🦇'),
  cvc('hen', '🐔'), cvc('bug', '🐛'), cvc('leg', '🦵'), cvc('van', '🚐'),
];

const sight = (teks, kalimat, emoji) => ({ teks, kalimat, emoji, bahasa: 'en-US' });
const INGGRIS_SIGHT = [
  sight('the', 'the cat', '🐱'), sight('is', 'It is hot.', '🔥'),
  sight('you', 'I love you.', '❤️'), sight('she', 'She is happy.', '👧'),
  sight('he', 'He is happy.', '👦'), sight('play', 'We play ball.', '⚽'),
  sight('look', 'Look at the star!', '⭐'), sight('come', 'Come here!', '👋'),
  sight('I', 'I am big.', '💪'), sight('we', 'We run.', '🏃'),
  sight('go', 'Go, bus, go!', '🚌'), sight('see', 'I see a fish.', '🐟'),
  sight('my', 'my book', '📖'), sight('and', 'sun and moon', '🌙'),
  sight('like', 'I like milk.', '🥛'), sight('said', 'She said yes.', '👍'),
];

/* ---------- 3. Hijaiyah ----------
   file  : awalan nama MP3, contoh ba.mp3, ba-fathah.mp3
   latin : konsonan untuk transliterasi
   id    : konsonan untuk suara cadangan bila perangkat tidak punya suara Arab
   mirip : huruf yang bunyinya berdekatan, tidak dipasangkan di kuis */
const HIJAIYAH = [
  { huruf: 'ا', nama: 'Alif', namaArab: 'ألف', file: 'alif', latin: '', id: '', mirip: 'a' },
  { huruf: 'ب', nama: 'Ba', namaArab: 'باء', file: 'ba', latin: 'b', id: 'b', mirip: 'b' },
  { huruf: 'ت', nama: 'Ta', namaArab: 'تاء', file: 'ta', latin: 't', id: 't', mirip: 't' },
  { huruf: 'ث', nama: 'Tsa', namaArab: 'ثاء', file: 'tsa', latin: 'ts', id: 'ts', mirip: 's' },
  { huruf: 'ج', nama: 'Jim', namaArab: 'جيم', file: 'jim', latin: 'j', id: 'j', mirip: 'j' },
  { huruf: 'ح', nama: 'Ḥa', namaArab: 'حاء', file: 'hha', latin: 'ḥ', id: 'h', mirip: 'h' },
  { huruf: 'خ', nama: 'Kha', namaArab: 'خاء', file: 'kha', latin: 'kh', id: 'kh', mirip: 'h' },
  { huruf: 'د', nama: 'Dal', namaArab: 'دال', file: 'dal', latin: 'd', id: 'd', mirip: 'd' },
  { huruf: 'ذ', nama: 'Dzal', namaArab: 'ذال', file: 'dzal', latin: 'dz', id: 'dz', mirip: 'z' },
  { huruf: 'ر', nama: 'Ra', namaArab: 'راء', file: 'ra', latin: 'r', id: 'r', mirip: 'r' },
  { huruf: 'ز', nama: 'Zai', namaArab: 'زاي', file: 'zai', latin: 'z', id: 'z', mirip: 'z' },
  { huruf: 'س', nama: 'Sin', namaArab: 'سين', file: 'sin', latin: 's', id: 's', mirip: 's' },
  { huruf: 'ش', nama: 'Syin', namaArab: 'شين', file: 'syin', latin: 'sy', id: 'sy', mirip: 's' },
  { huruf: 'ص', nama: 'Ṣad', namaArab: 'صاد', file: 'shad', latin: 'ṣ', id: 's', mirip: 's' },
  { huruf: 'ض', nama: 'Ḍad', namaArab: 'ضاد', file: 'dhad', latin: 'ḍ', id: 'd', mirip: 'd' },
  { huruf: 'ط', nama: 'Ṭa', namaArab: 'طاء', file: 'tha', latin: 'ṭ', id: 't', mirip: 't' },
  { huruf: 'ظ', nama: 'Ẓa', namaArab: 'ظاء', file: 'zha', latin: 'ẓ', id: 'z', mirip: 'z' },
  { huruf: 'ع', nama: '‘Ain', namaArab: 'عين', file: 'ain', latin: '‘', id: '', mirip: 'a' },
  { huruf: 'غ', nama: 'Ghain', namaArab: 'غين', file: 'ghain', latin: 'gh', id: 'g', mirip: 'g' },
  { huruf: 'ف', nama: 'Fa', namaArab: 'فاء', file: 'fa', latin: 'f', id: 'f', mirip: 'f' },
  { huruf: 'ق', nama: 'Qaf', namaArab: 'قاف', file: 'qaf', latin: 'q', id: 'k', mirip: 'k' },
  { huruf: 'ك', nama: 'Kaf', namaArab: 'كاف', file: 'kaf', latin: 'k', id: 'k', mirip: 'k' },
  { huruf: 'ل', nama: 'Lam', namaArab: 'لام', file: 'lam', latin: 'l', id: 'l', mirip: 'l' },
  { huruf: 'م', nama: 'Mim', namaArab: 'ميم', file: 'mim', latin: 'm', id: 'm', mirip: 'm' },
  { huruf: 'ن', nama: 'Nun', namaArab: 'نون', file: 'nun', latin: 'n', id: 'n', mirip: 'n' },
  { huruf: 'و', nama: 'Wau', namaArab: 'واو', file: 'wau', latin: 'w', id: 'w', mirip: 'w' },
  { huruf: 'ه', nama: 'Ha', namaArab: 'هاء', file: 'ha', latin: 'h', id: 'h', mirip: 'h' },
  { huruf: 'ي', nama: 'Ya', namaArab: 'ياء', file: 'ya', latin: 'y', id: 'y', mirip: 'y' },
];

// tulis  : tanda yang ditempel setelah huruf
// alif   : penulisan khusus untuk alif
// latin / id : vokal untuk transliterasi dan suara cadangan
const TANDA = {
  polos: { label: 'Huruf', tulis: '', alif: 'ا' },
  fathah: { label: 'Fathah', tulis: '\u064E', alif: 'اَ', latin: 'a', id: 'a' },
  kasrah: { label: 'Kasrah', tulis: '\u0650', alif: 'اِ', latin: 'i', id: 'i' },
  dammah: { label: 'Dammah', tulis: '\u064F', alif: 'اُ', latin: 'u', id: 'u' },
  fathatain: { label: 'an', tulis: '\u064B\u0627', alif: 'اً', latin: 'an', id: 'an' },
  kasratain: { label: 'in', tulis: '\u064D', alif: 'اٍ', latin: 'in', id: 'in' },
  dammatain: { label: 'un', tulis: '\u064C', alif: 'اٌ', latin: 'un', id: 'un' },
  'mad-a': { label: 'aa', tulis: '\u064E\u0627', alif: 'اٰ', latin: 'ā', id: 'aa' },
  'mad-i': { label: 'ii', tulis: '\u0650\u064A\u0652', alif: 'اِيْ', latin: 'ī', id: 'ii' },
  'mad-u': { label: 'uu', tulis: '\u064F\u0648\u0652', alif: 'اُوْ', latin: 'ū', id: 'uu' },
};

/* ---------- Surah pendek ----------
   Teks Arab dan terjemahan: Qur'an Kementerian Agama RI (paket npm quran-kemenag).
   Tanda ruku' dan tanda selisih hitungan ayat tidak ditampilkan karena tidak dibaca.
   awal : nomor ayat pertama dalam hitungan 1 sampai 6236 */
const SURAH = [
  {
    nomor: 1, nama: "Al-Fatihah", arab: "الفاتحة", arti: "Pembukaan", awal: 1,
    ayat: [
      { arab: "بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ",
        latin: "Bismillāhir-raḥmānir-raḥīm",
        arti: "Dengan nama Allah Yang Maha Pengasih, Maha Penyayang." },
      { arab: "اَلْحَمْدُ لِلّٰهِ رَبِّ الْعٰلَمِيْنَۙ",
        latin: "Al-ḥamdu lillāhi rabbil-‘ālamīn",
        arti: "Segala puji bagi Allah, Tuhan seluruh alam," },
      { arab: "الرَّحْمٰنِ الرَّحِيْمِۙ",
        latin: "Ar-raḥmānir-raḥīm",
        arti: "Yang Maha Pengasih, Maha Penyayang," },
      { arab: "مٰلِكِ يَوْمِ الدِّيْنِۗ",
        latin: "Māliki yaumid-dīn",
        arti: "Pemilik hari pembalasan." },
      { arab: "اِيَّاكَ نَعْبُدُ وَاِيَّاكَ نَسْتَعِيْنُۗ",
        latin: "Iyyāka na‘budu wa iyyāka nasta‘īn",
        arti: "Hanya kepada Engkaulah kami menyembah dan hanya kepada Engkaulah kami mohon pertolongan." },
      { arab: "اِهْدِنَا الصِّرَاطَ الْمُسْتَقِيْمَۙ",
        latin: "Ihdinaṣ-ṣirāṭal-mustaqīm",
        arti: "Tunjukilah kami jalan yang lurus," },
      { arab: "صِرَاطَ الَّذِيْنَ اَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوْبِ عَلَيْهِمْ وَلَا الضَّاۤلِّيْنَ",
        latin: "Ṣirāṭal-ladzīna an‘amta ‘alaihim ghairil-maghḍūbi ‘alaihim wa laḍ-ḍāllīn",
        arti: "(yaitu) jalan orang-orang yang telah Engkau beri nikmat kepadanya; bukan (jalan) mereka yang dimurkai, dan bukan (pula jalan) mereka yang sesat." },
    ],
  },
  {
    nomor: 114, nama: "An-Nas", arab: "الناس", arti: "Manusia", awal: 6231,
    ayat: [
      { arab: "قُلْ اَعُوْذُ بِرَبِّ النَّاسِۙ",
        latin: "Qul a‘ūdzu birabbin-nās",
        arti: "Katakanlah, “Aku berlindung kepada Tuhannya manusia," },
      { arab: "مَلِكِ النَّاسِۙ",
        latin: "Malikin-nās",
        arti: "Raja manusia," },
      { arab: "اِلٰهِ النَّاسِۙ",
        latin: "Ilāhin-nās",
        arti: "sembahan manusia," },
      { arab: "مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِۖ",
        latin: "Min syarril-waswāsil-khannās",
        arti: "dari kejahatan (bisikan) setan yang bersembunyi," },
      { arab: "الَّذِيْ يُوَسْوِسُ فِيْ صُدُوْرِ النَّاسِۙ",
        latin: "Alladzī yuwaswisu fī ṣudūrin-nās",
        arti: "yang membisikkan (kejahatan) ke dalam dada manusia," },
      { arab: "مِنَ الْجِنَّةِ وَالنَّاسِ",
        latin: "Minal-jinnati wan-nās",
        arti: "dari (golongan) jin dan manusia.”" },
    ],
  },
  {
    nomor: 113, nama: "Al-Falaq", arab: "الفلق", arti: "Waktu Subuh", awal: 6226,
    ayat: [
      { arab: "قُلْ اَعُوْذُ بِرَبِّ الْفَلَقِۙ",
        latin: "Qul a‘ūdzu birabbil-falaq",
        arti: "Katakanlah, “Aku berlindung kepada Tuhan yang menguasai subuh (fajar)," },
      { arab: "مِنْ شَرِّ مَا خَلَقَۙ",
        latin: "Min syarri mā khalaq",
        arti: "dari kejahatan (makhluk yang) Dia ciptakan," },
      { arab: "وَمِنْ شَرِّ غَاسِقٍ اِذَا وَقَبَۙ",
        latin: "Wa min syarri ghāsiqin idzā waqab",
        arti: "dan dari kejahatan malam apabila telah gelap gulita," },
      { arab: "وَمِنْ شَرِّ النَّفّٰثٰتِ فِى الْعُقَدِۙ",
        latin: "Wa min syarrin-naffātsāti fil-‘uqad",
        arti: "dan dari kejahatan (perempuan-perempuan) penyihir yang meniup pada buhul-buhul (talinya)," },
      { arab: "وَمِنْ شَرِّ حَاسِدٍ اِذَا حَسَدَ",
        latin: "Wa min syarri ḥāsidin idzā ḥasad",
        arti: "dan dari kejahatan orang yang dengki apabila dia dengki.”" },
    ],
  },
  {
    nomor: 112, nama: "Al-Ikhlas", arab: "الإخلاص", arti: "Keikhlasan", awal: 6222,
    ayat: [
      { arab: "قُلْ هُوَ اللّٰهُ اَحَدٌۚ",
        latin: "Qul huwallāhu aḥad",
        arti: "Katakanlah (Muhammad), “Dialah Allah, Yang Maha Esa." },
      { arab: "اَللّٰهُ الصَّمَدُۚ",
        latin: "Allāhuṣ-ṣamad",
        arti: "Allah tempat meminta segala sesuatu." },
      { arab: "لَمْ يَلِدْ وَلَمْ يُوْلَدْۙ",
        latin: "Lam yalid wa lam yūlad",
        arti: "(Allah) tidak beranak dan tidak pula diperanakkan." },
      { arab: "وَلَمْ يَكُنْ لَّهٗ كُفُوًا اَحَدٌ",
        latin: "Wa lam yakul lahū kufuwan aḥad",
        arti: "Dan tidak ada sesuatu yang setara dengan Dia.”" },
    ],
  },
  {
    nomor: 108, nama: "Al-Kautsar", arab: "الكوثر", arti: "Nikmat yang Banyak", awal: 6205,
    ayat: [
      { arab: "اِنَّآ اَعْطَيْنٰكَ الْكَوْثَرَۗ",
        latin: "Innā a‘ṭainākal-kautsar",
        arti: "Sungguh, Kami telah memberimu (Muhammad) nikmat yang banyak." },
      { arab: "فَصَلِّ لِرَبِّكَ وَانْحَرْۗ",
        latin: "Fa ṣalli lirabbika wanḥar",
        arti: "Maka laksanakanlah salat karena Tuhanmu, dan berkurbanlah (sebagai ibadah dan mendekatkan diri kepada Allah)." },
      { arab: "اِنَّ شَانِئَكَ هُوَ الْاَبْتَرُ",
        latin: "Inna syāni'aka huwal-abtar",
        arti: "Sungguh, orang-orang yang membencimu dialah yang terputus (dari rahmat Allah)." },
    ],
  },
];

/* ---------- Daftar modul ---------- */
const MODUL = [
  {
    id: 'indo', nama: 'Baca Indonesia', ikon: 'ba', warna: 'koral',
    level: [
      { judul: 'Huruf Vokal', ikon: 'a', jenis: 'kartu', item: INDO_VOKAL },
      { judul: 'Suku Kata', ikon: 'ba', jenis: 'kelompok', kelompok: INDO_TERBUKA },
      { judul: 'Kata Pertama', ikon: '📖', jenis: 'kata', item: INDO_KATA },
      { judul: 'Kata ng dan ny', ikon: '🌸', jenis: 'kelompok', kelompok: INDO_TERTUTUP },
    ],
  },
  {
    id: 'inggris', nama: 'Baca Inggris', ikon: 'cat', warna: 'biru',
    level: [
      { judul: 'Letter Sounds', ikon: 's', jenis: 'kelompok', kelompok: INGGRIS_BUNYI },
      { judul: 'First Words', ikon: '🐱', jenis: 'kata', item: INGGRIS_CVC },
      { judul: 'Sight Words', ikon: 'the', jenis: 'kartu', item: INGGRIS_SIGHT },
    ],
  },
  {
    id: 'ngaji', nama: 'Ayo Mengaji', ikon: 'بَ', arab: true, warna: 'hijau',
    level: [
      { judul: 'Hijaiyah', ikon: 'بَ', arab: true, jenis: 'hijaiyah',
        tanda: [['polos', 'fathah', 'kasrah', 'dammah']], awal: 'fathah' },
      { judul: 'Tanwin dan Mad', ikon: 'بًا', arab: true, jenis: 'hijaiyah',
        tanda: [['fathatain', 'kasratain', 'dammatain'], ['mad-a', 'mad-i', 'mad-u']], awal: 'fathatain' },
      { judul: 'Surah Pendek', ikon: '📗', jenis: 'surah' },
    ],
  },
];
