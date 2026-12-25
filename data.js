/* =====================================================================
   data.js: semua materi belajar.
   Untuk menambah kata atau surah, cukup ubah file ini.
   ===================================================================== */

/* ---------- Pengaturan suara ---------- */
const PENGATURAN = {
  kecepatan: 0.8, // kecepatan bicara, 1 = normal
  // Ubah ke true untuk memakai rekaman sendiri di audio/hijaiyah/ (ba.mp3, ba-fathah.mp3, ...)
  pakaiRekamanSendiri: false,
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
   Semua bunyi berasal dari rekaman manusia di suara.js, bukan mesin suara.
   file  : nama rekaman, contoh h-ba (nama huruf) dan h-ba-fathah
   latin : konsonan untuk transliterasi
   mirip : huruf yang bunyinya berdekatan, tidak dipasangkan di kuis */
const HIJAIYAH = [
  { huruf: 'ا', nama: 'Alif', file: 'alif', latin: '', mirip: 'a' },
  { huruf: 'ب', nama: 'Ba', file: 'ba', latin: 'b', mirip: 'b' },
  { huruf: 'ت', nama: 'Ta', file: 'ta', latin: 't', mirip: 't' },
  { huruf: 'ث', nama: 'Tsa', file: 'tsa', latin: 'ts', mirip: 's' },
  { huruf: 'ج', nama: 'Jim', file: 'jim', latin: 'j', mirip: 'j' },
  { huruf: 'ح', nama: 'Ḥa', file: 'hha', latin: 'ḥ', mirip: 'h' },
  { huruf: 'خ', nama: 'Kha', file: 'kha', latin: 'kh', mirip: 'h' },
  { huruf: 'د', nama: 'Dal', file: 'dal', latin: 'd', mirip: 'd' },
  { huruf: 'ذ', nama: 'Dzal', file: 'dzal', latin: 'dz', mirip: 'z' },
  { huruf: 'ر', nama: 'Ra', file: 'ra', latin: 'r', mirip: 'r' },
  { huruf: 'ز', nama: 'Zai', file: 'zai', latin: 'z', mirip: 'z' },
  { huruf: 'س', nama: 'Sin', file: 'sin', latin: 's', mirip: 's' },
  { huruf: 'ش', nama: 'Syin', file: 'syin', latin: 'sy', mirip: 's' },
  { huruf: 'ص', nama: 'Ṣad', file: 'shad', latin: 'ṣ', mirip: 's' },
  { huruf: 'ض', nama: 'Ḍad', file: 'dhad', latin: 'ḍ', mirip: 'd' },
  { huruf: 'ط', nama: 'Ṭa', file: 'tha', latin: 'ṭ', mirip: 't' },
  { huruf: 'ظ', nama: 'Ẓa', file: 'zha', latin: 'ẓ', mirip: 'z' },
  { huruf: 'ع', nama: '‘Ain', file: 'ain', latin: '‘', mirip: 'a' },
  { huruf: 'غ', nama: 'Ghain', file: 'ghain', latin: 'gh', mirip: 'g' },
  { huruf: 'ف', nama: 'Fa', file: 'fa', latin: 'f', mirip: 'f' },
  { huruf: 'ق', nama: 'Qaf', file: 'qaf', latin: 'q', mirip: 'k' },
  { huruf: 'ك', nama: 'Kaf', file: 'kaf', latin: 'k', mirip: 'k' },
  { huruf: 'ل', nama: 'Lam', file: 'lam', latin: 'l', mirip: 'l' },
  { huruf: 'م', nama: 'Mim', file: 'mim', latin: 'm', mirip: 'm' },
  { huruf: 'ن', nama: 'Nun', file: 'nun', latin: 'n', mirip: 'n' },
  { huruf: 'و', nama: 'Wau', file: 'wau', latin: 'w', mirip: 'w' },
  { huruf: 'ه', nama: 'Ha', file: 'ha', latin: 'h', mirip: 'h' },
  { huruf: 'ي', nama: 'Ya', file: 'ya', latin: 'y', mirip: 'y' },
];

// tulis : tanda yang ditempel setelah huruf, alif : penulisan khusus untuk alif
const TANDA = {
  polos: { label: 'Huruf', tulis: '', alif: 'ا' },
  fathah: { label: 'Fathah', tulis: '\u064E', alif: 'اَ', latin: 'a' },
  kasrah: { label: 'Kasrah', tulis: '\u0650', alif: 'اِ', latin: 'i' },
  dammah: { label: 'Dammah', tulis: '\u064F', alif: 'اُ', latin: 'u' },
  fathatain: { label: 'an', tulis: '\u064B\u0627' },
  kasratain: { label: 'in', tulis: '\u064D' },
  dammatain: { label: 'un', tulis: '\u064C' },
  'mad-a': { label: 'aa', tulis: '\u064E\u0627' },
  'mad-i': { label: 'ii', tulis: '\u0650\u064A\u0652' },
  'mad-u': { label: 'uu', tulis: '\u064F\u0648\u0652' },
};

/* Kata Al-Qur'an untuk tanwin dan mad: [tulisan, rekaman, latin].
   Rekaman "2_255_1" berarti surah 2, ayat 255, kata ke-1. */
const KATA_TANDA = {
  'fathatain': {
    ا: ["خَاسِئًا","67_4_8","khāsi'an"],
    ب: ["غُلْبًا","80_30_2","ghulban"],
    ت: ["نَخِرَةً","79_11_4","nakhiratan"],
    ث: ["حَدِيْثًا","66_3_7","ḥadītsan"],
    ج: ["سِرَاجًا","78_13_2","sirājan"],
    ح: ["ضَبْحًا","100_1_2","ḍabḥan"],
    د: ["مِهٰدًا","78_6_4","mihādan"],
    ذ: ["اَخْذًا","73_16_5","akhdzan"],
    ر: ["اَمْرًا","79_5_2","amran"],
    ز: ["مَفَازًا","78_31_3","mafāzan"],
    س: ["لِبَاسًا","78_10_3","libāsan"],
    ش: ["مَعَاشًا","78_11_3","ma‘āsyan"],
    ص: ["قَصَصًا","18_64_9","qaṣaṣan"],
    ض: ["قَرْضًا","57_11_6","qarḍan"],
    ط: ["بِسَاطًا","71_19_5","bisāṭan"],
    ظ: ["مَحْفُوْظًا","21_32_4","maḥfūẓan"],
    ع: ["مَتَاعًا","79_33_1","matā‘an"],
    غ: ["بَلٰغًا","72_23_2","balāghan"],
    ف: ["كِسْفًا","52_44_3","kisfan"],
    ق: ["شَقًّا","80_26_4","syaqqan"],
    ك: ["مُبٰرَكًا","50_9_5","mubārakan"],
    ل: ["قِيْلًا","56_26_2","qīlan"],
    م: ["جَمًّا","89_20_4","jamman"],
    ن: ["وَلِسَانًا","90_9_1","walisānan"],
    و: ["لَغْوًا","78_35_4","laghwan"],
    ه: ["اِلٰهًا","50_26_5","ilāhan"],
    ي: ["سَوِيًّا","67_22_9","sawiyyan"],
  },
  'kasratain': {
    ا: ["شَيْءٍ","78_29_2","syai'in"],
    ب: ["كِتٰبٍ","56_78_2","kitābin"],
    ت: ["سَفَرَةٍ","80_15_2","safaratin"],
    ث: ["بِحَدِيْثٍ","52_34_2","biḥadītsin"],
    ج: ["مَرِيْجٍ","50_5_9","marījin"],
    ح: ["لَوْحٍ","85_22_2","lauḥin"],
    خ: ["بِاَخٍ","12_59_6","bi'akhin"],
    د: ["بِعَادٍ","89_6_6","bi‘ādin"],
    ذ: ["فَيَوْمَئِذٍ","55_39_1","fayauma'idzin"],
    ر: ["خُسْرٍ","103_2_4","khusrin"],
    ز: ["عَزِيْزٍ","54_42_6","‘azīzin"],
    س: ["وَنَفْسٍ","91_7_1","wanafsin"],
    ش: ["وَفُرُشٍ","56_34_1","wafurusyin"],
    ص: ["مَحِيْصٍ","50_36_15","maḥīṣin"],
    ض: ["خَوْضٍ","52_12_4","khauḍin"],
    ط: ["لُوْطٍ","50_13_4","lūṭin"],
    ظ: ["مَحْفُوْظٍ","85_22_3","maḥfūẓin"],
    ع: ["مُطَاعٍ","81_21_1","muṭā‘in"],
    غ: ["بَاغٍ","2_173_16","bāghin"],
    ف: ["صُحُفٍ","80_13_2","ṣuḥufin"],
    ق: ["دَافِقٍ","86_6_4","dāfiqin"],
    ك: ["مَلِيْكٍ","54_55_5","malīkin"],
    ل: ["سِجِّيْلٍ","105_4_4","sijjīlin"],
    م: ["كَرِيْمٍ","81_19_4","karīmin"],
    ن: ["عَيْنٍ","88_5_3","‘ainin"],
    و: ["عُتُوٍّ","67_21_11","‘utuwwin"],
    ه: ["اِلٰهٍ","23_23_13","ilāhin"],
    ي: ["مَنِيٍّ","75_37_5","maniyyin"],
  },
  'dammatain': {
    ا: ["شَيْءٌ","50_2_10","syai'un"],
    ب: ["كِتٰبٌ","83_9_1","kitābun"],
    ت: ["زَجْرَةٌ","79_13_3","zajratun"],
    ث: ["حَرْثٌ","2_223_2","ḥartsun"],
    ج: ["فَوْجٌ","67_8_8","faujun"],
    ح: ["نُوْحٌ","71_21_2","nūḥun"],
    خ: ["بَرْزَخٌ","55_20_2","barzakhun"],
    د: ["اَحَدٌ","89_25_5","aḥadun"],
    ر: ["اَجْرٌ","84_25_7","ajrun"],
    ز: ["عَجُوْزٌ","51_29_8","‘ajūzun"],
    س: ["بَأْسٌ","57_25_15","ba'sun"],
    ش: ["عَرْشٌ","27_23_10","‘arsyun"],
    ص: ["مَرْصُوْصٌ","61_4_11","marṣūṣun"],
    ض: ["عَرَضٌ","7_169_16","‘araḍun"],
    ط: ["مُحِيْطٌ","85_20_4","muḥīṭun"],
    ظ: ["شُوَاظٌ","55_35_3","syuwāẓun"],
    ع: ["جَمِيْعٌ","54_44_4","jamī‘un"],
    غ: ["بَلٰغٌ","14_52_2","balāghun"],
    ف: ["رَءُوْفٌ","59_10_22","ra'ūfun"],
    ق: ["لَصَادِقٌ","51_5_3","laṣādiqun"],
    ك: ["مُبٰرَكٌ","21_50_3","mubārakun"],
    ل: ["وَيْلٌ","83_1_1","wailun"],
    م: ["قَوْمٌ","51_53_5","qaumun"],
    ن: ["قُرْاٰنٌ","85_21_3","qur'ānun"],
    و: ["لَغْوٌ","52_23_5","laghwun"],
    ه: ["وُجُوْهٌ","80_38_1","wujūhun"],
    ي: ["وَحْيٌ","53_4_4","waḥyun"],
  },
  'mad-a': {
    ا: ["رَاٰهُ","81_23_2","ra'āhu"],
    ب: ["سُبَاتًا","78_9_3","subātan"],
    ت: ["مَتَاعًا","79_33_1","matā‘an"],
    ث: ["وَثَاقَهٗ","89_26_3","watsāqahū"],
    ج: ["بِحِجَارَةٍ","105_4_2","biḥijāratin"],
    ح: ["حَاجَةً","59_9_15","ḥājatan"],
    خ: ["خَاطِئَةٍ","96_16_3","khāṭi'atin"],
    د: ["يَدَا","111_1_2","yadā"],
    ذ: ["ذَا","90_15_2","dzā"],
    ر: ["رَاٰهُ","81_23_2","ra'āhu"],
    ز: ["وَمِزَاجُهٗ","83_27_1","wamizājuhū"],
    س: ["حِسَابًا","78_27_5","ḥisāban"],
    ش: ["شَانِئَكَ","108_3_2","syāni'aka"],
    ص: ["صَاحِبُكُمْ","81_22_2","ṣāḥibukum"],
    ض: ["ضَاحِكَةٌ","80_39_1","ḍāḥikatun"],
    ط: ["مُطَاعٍ","81_21_1","muṭā‘in"],
    ظ: ["عِظَامَهٗ","75_3_5","‘iẓāmahū"],
    ع: ["بِعَادٍ","89_6_6","bi‘ādin"],
    غ: ["غَاسِقٍ","113_3_3","ghāsiqin"],
    ف: ["فَاٰوٰى","93_6_4","fa'āwā"],
    ق: ["قَالَ","83_13_5","qāla"],
    ك: ["كَانَتْ","78_21_3","kānat"],
    ل: ["لَا","78_24_1","lā"],
    م: ["مَا","78_40_8","mā"],
    ن: ["نَارٌ","90_20_2","nārun"],
    و: ["صَوَابًا","78_38_14","ṣawāban"],
    ه: ["بِهَا","83_28_3","bihā"],
    ي: ["وَلَيَالٍ","89_2_1","walayālin"],
  },
  'mad-i': {
    ا: ["لِاِيْلٰفِ","106_1_1","li'īlāfi"],
    ب: ["رَبِّيْ","89_15_10","rabbī"],
    ت: ["يُؤْتِيْ","92_18_2","yu'tī"],
    ث: ["اَثِيْمٍ","83_12_7","atsīmin"],
    ج: ["رَجِيْمٍ","81_25_5","rajīmin"],
    ح: ["مُحِيْطٌ","85_20_4","muḥīṭun"],
    خ: ["اَخِيْهِ","80_34_5","akhīhi"],
    د: ["حَدِيْثُ","79_15_3","ḥadītsu"],
    ذ: ["ذِيْ","81_20_1","dzī"],
    ر: ["كَرِيْمٍ","81_19_4","karīmin"],
    ز: ["نَزِيْدَكُمْ","78_30_3","nazīdakum"],
    س: ["يَسِيْرًا","84_8_4","yasīran"],
    ش: ["يَمْشِيْ","67_22_2","yamsyī"],
    ص: ["بَصِيْرًا","84_15_6","baṣīran"],
    ض: ["ضِيْزٰى","53_22_4","ḍīzā"],
    ط: ["يُعْطِيْكَ","93_5_2","yu‘ṭīka"],
    ظ: ["عَظِيْمٍ","83_5_2","‘aẓīmin"],
    ع: ["سَعِيْرًا","84_12_2","sa‘īran"],
    غ: ["لِّلطّٰغِيْنَ","78_22_1","liṭṭāghīna"],
    ف: ["فِيْ","79_26_2","fī"],
    ق: ["فَمُلٰقِيْهِ","84_6_8","famulāqīhi"],
    ك: ["مَكِيْنٍ","81_20_6","makīnin"],
    ل: ["فَادْخُلِيْ","89_29_1","fadkhulī"],
    م: ["مِيْقَاتًا","78_17_5","mīqātan"],
    ن: ["يُغْنِيْ","88_7_4","yughnī"],
    و: ["تَقْوِيْمٍ","95_4_6","taqwīmin"],
    ه: ["لَشَهِيْدٌ","100_7_4","lasyahīdun"],
    ي: ["اَفَعَيِيْنَا","50_15_1","afa‘ayīnā"],
  },
  'mad-u': {
    ا: ["رَءُوْفٌ","59_10_22","ra'ūfun"],
    ب: ["تَذْهَبُوْنَ","81_26_2","tadzhabūna"],
    ت: ["فَتَأْتُوْنَ","78_18_5","fata'tūna"],
    ث: ["مَبْعُوْثُوْنَ","83_4_5","mab‘ūtsūna"],
    ج: ["وُجُوْهٌ","80_38_1","wujūhun"],
    ح: ["يَحُوْرَ","84_14_5","yaḥūra"],
    خ: ["نَخُوْضُ","74_45_2","nakhūḍu"],
    د: ["صُدُوْرِ","114_5_4","ṣudūri"],
    ذ: ["يَذُوْقُوْنَ","78_24_2","yadzūqūna"],
    ر: ["يُخْسِرُوْنَ","83_3_5","yukhsirūna"],
    ز: ["وَزُوْرًا","58_2_19","wazūran"],
    س: ["رَسُوْلُ","91_13_3","rasūlu"],
    ش: ["مَنْشُوْرٍ","52_3_3","mansyūrin"],
    ص: ["صُوْرَةٍ","82_8_3","ṣūratin"],
    ض: ["مَنْضُوْدٍ","56_29_2","manḍūdin"],
    ط: ["فُطُوْرٍ","67_3_18","fuṭūrin"],
    ظ: ["حٰفِظُوْنَ","70_29_4","ḥāfiẓūna"],
    ع: ["يَدْعُوْ","84_11_2","yad‘ū"],
    غ: ["يَغُوْثَ","71_23_11","yaghūtsa"],
    ف: ["مَحْفُوْظٍ","85_22_3","maḥfūẓin"],
    ق: ["يَقُوْمُ","78_38_2","yaqūmu"],
    ك: ["يَمْلِكُوْنَ","78_37_8","yamlikūna"],
    ل: ["قُلُوْبٌ","79_8_1","qulūbun"],
    م: ["مُوْسٰى","79_15_4","mūsā"],
    ن: ["كَانُوْا","78_27_2","kānū"],
    ه: ["سَاهُوْنَ","107_5_5","sāhūna"],
    ي: ["عِلِّيُّوْنَ","83_19_4","‘illiyyūna"],
  },
};

/* ---------- 4. Belajar bertahap ala Iqra jilid 1 sampai 6 ----------
   Urutan belajarnya mengikuti metode Iqra. Latihannya disusun sendiri dari
   kata dan ayat Al-Qur'an, bukan salinan halaman buku.
   Kata: [tulisan, rekaman, latin]. Ayat: [tulisan, surah, ayat, nomor global]. */
const IQRA_KATA = {
  madA: [
    ["مَا","78_40_8","mā"],
    ["لَا","78_24_1","lā"],
    ["ذَا","90_15_2","dzā"],
    ["قَالَ","83_13_5","qāla"],
    ["لَنَا","92_13_2","lanā"],
    ["لَهَا","99_3_4","lahā"],
    ["ذَاتَ","111_3_3","dzāta"],
    ["وَقَالَ","78_38_13","waqāla"],
  ],
  madI: [
    ["فِيْ","79_26_2","fī"],
    ["لِيْ","66_11_12","lī"],
    ["ذِيْ","81_20_1","dzī"],
    ["فِيْهَا","78_24_3","fīhā"],
    ["يُرِيْدُ","85_16_3","yurīdu"],
    ["حَدِيْثُ","79_15_3","ḥadītsu"],
    ["وَبَنِيْهِ","80_36_2","wabanīhi"],
    ["سِيْنِيْنَ","95_2_2","sīnīna"],
  ],
  madU: [
    ["ذُوْ","53_6_1","dzū"],
    ["يَقُوْلُ","89_24_1","yaqūlu"],
    ["يَقُوْمُ","78_38_2","yaqūmu"],
    ["يَمُوْتُ","87_13_3","yamūtu"],
    ["رَسُوْلُ","91_13_3","rasūlu"],
    ["كَانُوْا","78_27_2","kānū"],
    ["صُدُوْرِ","114_5_4","ṣudūri"],
    ["سَاهُوْنَ","107_5_5","sāhūna"],
  ],
  berdiri: [
    ["بِهٖ","78_15_2","bihī"],
    ["لَهٗ","80_6_2","lahū"],
    ["اِلٰى","78_39_7","ilā"],
    ["عَلٰى","86_8_2","‘alā"],
    ["ذٰلِكَ","78_39_1","dzālika"],
    ["كِتٰبَ","83_7_3","kitāba"],
    ["اِلٰهِ","114_3_1","ilāhi"],
    ["مُوْسٰى","79_15_4","mūsā"],
  ],
  an: [
    ["اَمْرًا","79_5_2","amran"],
    ["بَرْدًا","78_24_4","bardan"],
    ["يُسْرًا","94_5_4","yusran"],
    ["عَبْدًا","96_10_1","‘abdan"],
    ["خَلْقًا","79_27_3","khalqan"],
    ["كَيْدًا","86_15_3","kaidan"],
    ["مِهٰدًا","78_6_4","mihādan"],
    ["لُبَدًا","90_6_4","lubadan"],
  ],
  in: [
    ["شَيْءٍ","78_29_2","syai'in"],
    ["عَيْنٍ","88_5_3","‘ainin"],
    ["لَوْحٍ","85_22_2","lauḥin"],
    ["خُسْرٍ","103_2_4","khusrin"],
    ["خَوْفٍ","106_4_7","khaufin"],
    ["صُحُفٍ","80_13_2","ṣuḥufin"],
    ["كَرِيْمٍ","81_19_4","karīmin"],
    ["بَرَرَةٍ","80_16_2","bararatin"],
  ],
  un: [
    ["اَحَدٌ","89_25_5","aḥadun"],
    ["خَيْرٌ","87_17_2","khairun"],
    ["اَجْرٌ","84_25_7","ajrun"],
    ["فَصْلٌ","86_13_3","faṣlun"],
    ["نَارٌ","90_20_2","nārun"],
    ["كِتٰبٌ","83_9_1","kitābun"],
    ["قُلُوْبٌ","79_8_1","qulūbun"],
    ["قُرْاٰنٌ","85_21_3","qur'ānun"],
  ],
  aiau: [
    ["بَيْنِ","86_7_3","baini"],
    ["كَيْفَ","88_17_5","kaifa"],
    ["لَيْسَ","88_6_1","laisa"],
    ["غَيْرُ","84_25_8","ghairu"],
    ["عَلَيْكَ","80_7_2","‘alaika"],
    ["يَوْمَ","78_17_2","yauma"],
    ["خَوْفٍ","106_4_7","khaufin"],
    ["لَقَوْلُ","81_19_2","laqaulu"],
  ],
  mimnun: [
    ["لَكُمْ","79_33_2","lakum"],
    ["لَهُمْ","84_20_2","lahum"],
    ["بِهِمْ","83_30_3","bihim"],
    ["وَلَمْ","112_3_3","walam"],
    ["فَمَنْ","78_39_4","faman"],
    ["لِمَنْ","79_36_3","liman"],
    ["عَنْهُ","80_10_2","‘anhu"],
    ["فَقُلْ","79_18_1","faqul"],
  ],
  qalqalah: [
    ["لَقَدْ","90_4_1","laqad"],
    ["يَلِدْ","112_3_2","yalid"],
    ["اَجْرٌ","84_25_7","ajrun"],
    ["وَجْهِ","92_20_3","wajhi"],
    ["يَقْضِ","80_23_3","yaqḍi"],
    ["يَدْعُوْ","84_11_2","yad‘ū"],
    ["زَجْرَةٌ","79_13_3","zajratun"],
    ["نَجْعَلِ","78_6_2","naj‘ali"],
  ],
  sukunlain: [
    ["بَعْدِ","98_4_8","ba‘di"],
    ["يَسْرِ","89_4_3","yasri"],
    ["خُسْرٍ","103_2_4","khusrin"],
    ["فَصْلٌ","86_13_3","faṣlun"],
    ["لَسْتَ","88_22_1","lasta"],
    ["لَغْوًا","78_35_4","laghwan"],
    ["كَانَتْ","78_21_3","kānat"],
    ["يَسْعٰى","79_22_3","yas‘ā"],
  ],
  qamariyah: [
    ["الْبَيْتِ","106_3_4","al-baiti"],
    ["الْبَلَدِ","90_1_4","al-baladi"],
    ["الْفِيْلِ","105_1_7","al-fīli"],
    ["الْقَدْرِ","97_1_5","al-qadri"],
    ["الْفَلَقِ","113_1_4","al-falaqi"],
    ["الْخَيْرِ","100_8_3","al-khairi"],
    ["الْكِتٰبِ","98_1_7","al-kitābi"],
    ["الْاَرْضِ","88_20_2","al-'arḍi"],
  ],
  syamsiyah: [
    ["النَّاسِ","83_2_5","an-nāsi"],
    ["الدِّيْنِ","82_15_3","ad-dīni"],
    ["الشَّمْسُ","81_1_2","asy-syamsu"],
    ["النَّجْمُ","86_3_1","an-najmu"],
    ["الرُّوْحُ","78_38_3","ar-rūḥu"],
    ["الصَّمَدُ","112_2_2","aṣ-ṣamadu"],
    ["الصُّحُفُ","81_10_2","aṣ-ṣuḥufu"],
    ["السَّمٰوٰتِ","78_37_2","as-samāwāti"],
  ],
  tasydid: [
    ["رَبِّكَ","78_36_3","rabbika"],
    ["رَبُّكَ","89_6_5","rabbuka"],
    ["رَبَّكَ","89_14_2","rabbaka"],
    ["رَبِّهٖ","78_39_8","rabbihī"],
    ["رَبُّهٗ","79_16_3","rabbuhū"],
    ["لِرَبِّ","83_6_4","lirabbi"],
    ["شَقًّا","80_26_4","syaqqan"],
    ["مُدَّتْ","84_3_3","muddat"],
  ],
  ghunnah: [
    ["اِنَّكَ","84_6_3","innaka"],
    ["اِنَّهٗ","79_17_4","innahū"],
    ["اِنَّهُمْ","78_27_1","innahum"],
    ["فَاِنَّ","79_39_1","fa'inna"],
    ["لَمَّا","80_23_2","lammā"],
    ["جَمًّا","89_20_4","jamman"],
    ["وَجَنّٰتٍ","78_16_1","wajannātin"],
    ["جَهَنَّمَ","78_21_2","jahannama"],
  ],
  allah: [
    ["اَللّٰهُ","112_2_1","allāhu"],
    ["اللّٰهِ","91_13_4","allāhi"],
    ["اللّٰهَ","96_14_4","allāha"],
    ["وَاللّٰهُ","85_20_1","wallāhu"],
    ["بِاللّٰهِ","85_8_7","billāhi"],
    ["لِلّٰهِ","57_1_2","lillāhi"],
    ["فَلِلّٰهِ","53_25_1","falillāhi"],
    ["وَلِلّٰهِ","53_31_1","walillāhi"],
  ],
  madpanjang: [
    ["شَاۤءَ","78_39_5","syā'a"],
    ["مَاۤءً","78_14_4","mā'an"],
    ["الْمَاۤءَ","80_25_3","al-mā'a"],
    ["جَاۤءَكَ","80_8_3","jā'aka"],
    ["جَاۤءَتِ","79_34_2","jā'ati"],
    ["جَزَاۤءً","78_26_1","jazā'an"],
    ["عَطَاۤءً","78_36_4","‘aṭā'an"],
    ["هٰؤُلَاۤءِ","83_32_5","hā'ulā'i"],
  ],
};
const IQRA_AYAT = {
  ghunnah: [
    ["فَمَنْ يَّعْمَلْ مِثْقَالَ ذَرَّةٍ خَيْرًا يَّرَهٗۚ",99,7,6145],
    ["وُجُوْهٌ يَّوْمَىِٕذٍ نَّاعِمَةٌ ۙ",88,8,5975],
    ["فِيْ عَمَدٍ مُّمَدَّدَةٍ",104,9,6188],
    ["تَبَّتْ يَدَآ اَبِيْ لَهَبٍ وَّتَبَّۗ",111,1,6217],
  ],
  bilaghunnah: [
    ["فَهُوَ فِيْ عِيْشَةٍ رَّاضِيَةٍۗ",101,7,6164],
    ["وَيْلٌ لِّكُلِّ هُمَزَةٍ لُّمَزَةٍۙ",104,1,6180],
    ["وَلَمْ يَكُنْ لَّهٗ كُفُوًا اَحَدٌ",112,4,6225],
    ["اِنَّ رَبَّهُمْ بِهِمْ يَوْمَىِٕذٍ لَّخَبِيْرٌ",100,11,6157],
  ],
  iqlab: [
    ["كِرَامٍۢ بَرَرَةٍۗ",80,16,5774],
    ["كَلَّا لَيُنْۢبَذَنَّ فِى الْحُطَمَةِۖ",104,4,6183],
    ["كَلَّا لَىِٕنْ لَّمْ يَنْتَهِ لَنَسْفَعًاۢ بِالنَّاصِيَةِۙ",96,15,6121],
  ],
  ikhfa: [
    ["مِنْ شَرِّ مَا خَلَقَۙ",113,2,6227],
    ["مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِۖ",114,4,6234],
    ["تَرْمِيْهِمْ بِحِجَارَةٍ مِّنْ سِجِّيْلٍۙ",105,4,6192],
    ["الَّذِيْٓ اَطْعَمَهُمْ مِّنْ جُوْعٍ وَّاٰمَنَهُمْ مِّنْ خَوْفٍ",106,4,6197],
  ],
  waqaf: [
    ["وَالْعَصْرِۙ",103,1,6177],
    ["وَالْفَجْرِۙ",89,1,5994],
    ["اِنَّآ اَنْزَلْنٰهُ فِيْ لَيْلَةِ الْقَدْرِ",97,1,6126],
    ["فَصَلِّ لِرَبِّكَ وَانْحَرْۗ",108,2,6206],
    ["فَسَبِّحْ بِحَمْدِ رَبِّكَ وَاسْتَغْفِرْهُۗ اِنَّهٗ كَانَ تَوَّابًا",110,3,6216],
  ],
  fawatih: [
    ["الۤمّۤۚ",2,1,8],
    ["طٰهٰۚ",20,1,2349],
    ["يٰسۤۚ",36,1,3706],
    ["حٰمۤ ۚ",40,1,4134],
    ["طٰسۤمّۤ",26,1,2933],
    ["كۤهٰيٰعۤصۤۚ",19,1,2251],
  ],
};

// Jilid 1: huruf baru tiap halaman, lalu latihan dengan huruf yang sudah dikenal
const IQRA_HURUF_BARU = ['ابت', 'ثجح', 'خدذ', 'رزس', 'شصض', 'طظع', 'غفق', 'كلم', 'نوه', 'ي'];
const HINDARI = /نيك|كس|زب|خرا|شرم|طيز/; // susunan yang kebetulan bermakna tidak pantas
const halamanJilid1 = IQRA_HURUF_BARU.map((baru, n) => {
  const lama = [...IQRA_HURUF_BARU.slice(0, n).join('')];
  const b = [...baru];
  const ambil = (i) => lama[(i * 5 + n * 3) % lama.length] ?? b[i % b.length];
  const latihan = Array.from({ length: 12 }, (_, i) => {
    const h = b[i % b.length];
    const [x, y] = [ambil(i), ambil(i + 4)];
    return [[h, x], [x, h], [h, x, y], [x, h, y], [x, y, h], [h, b[(i + 1) % b.length], x]][i % 6].join('');
  }).filter((k) => !HINDARI.test(k));
  return {
    judul: b.map((h) => `${h}\u064E`).join(' '), arab: true,
    huruf: b, pisah: [...new Set(latihan)].slice(0, 8).map((k) => [...k].map((h) => `${h}\u064E`).join('')),
  };
});

/* huruf : kartu huruf berfathah      bentuk : huruf di awal, tengah, akhir kata
   pisah : latihan huruf terpisah     suku   : kata yang dieja per suku kata pendek
   kata  : kata Al-Qur'an             ayat   : potongan ayat dengan murottal */
const JILID = [
  halamanJilid1,
  [
    { judul: 'Sambung: ba ta tsa nun ya', bentuk: 'بتثني', suku: 'كَتَبَ ثَبَتَ نَبَتَ بَعَثَ نَزَلَ نَثَرَ' },
    { judul: 'Sambung: jim ḥa kha', bentuk: 'جحخ', suku: 'جَمَعَ خَرَجَ فَتَحَ خَلَقَ جَعَلَ نَفَخَ' },
    { judul: 'Sambung: sin syin ṣad ḍad', bentuk: 'سشصض', suku: 'سَجَدَ جَلَسَ شَكَرَ نَصَرَ صَدَقَ فَرَضَ' },
    { judul: 'Sambung: ṭa ẓa ‘ain ghain', bentuk: 'طظعغ', suku: 'طَلَبَ نَظَرَ عَبَدَ غَفَرَ رَفَعَ بَلَغَ' },
    { judul: 'Sambung: fa qaf kaf lam', bentuk: 'فقكل', suku: 'فَعَلَ قَدَرَ كَشَفَ مَلَكَ سَلَكَ خَلَقَ' },
    { judul: 'Sambung: mim ha', bentuk: 'مه', suku: 'حَمَلَ خَتَمَ ظَهَرَ ذَهَبَ جَهَرَ جَمَعَ' },
    { judul: 'Tidak menyambung ke kiri', bentuk: 'ادذرزو', suku: 'اَخَذَ اَمَرَ دَخَلَ ذَكَرَ رَزَقَ وَعَدَ' },
    { judul: 'Panjang: aa', catatan: 'Fathah bertemu alif dibaca panjang dua ketukan.', kata: IQRA_KATA.madA },
  ],
  [
    { judul: 'Kasrah: i', suku: 'بِ تِ سِ لِ عَمِلَ عَلِمَ سَمِعَ شَرِبَ فَرِحَ رَحِمَ لَبِسَ حَفِظَ' },
    { judul: 'Panjang: ii', catatan: 'Kasrah bertemu ya sukun dibaca panjang dua ketukan.', kata: IQRA_KATA.madI },
    { judul: 'Dammah: u', suku: 'بُ تُ سُ لُ كُتِبَ خُلِقَ رُزِقَ جُمِعَ فُتِحَ ذُكِرَ نُفِخَ جُعِلَ' },
    { judul: 'Panjang: uu', catatan: 'Dammah bertemu wau sukun dibaca panjang dua ketukan.', kata: IQRA_KATA.madU },
    { judul: 'Harakat berdiri', catatan: 'Fathah, kasrah, dan dammah berdiri juga dibaca panjang.', kata: IQRA_KATA.berdiri },
  ],
  [
    { judul: 'Tanwin: an', kata: IQRA_KATA.an },
    { judul: 'Tanwin: in', kata: IQRA_KATA.in },
    { judul: 'Tanwin: un', kata: IQRA_KATA.un },
    { judul: 'Bunyi ai dan au', kata: IQRA_KATA.aiau },
    { judul: 'Mim, nun, lam sukun', kata: IQRA_KATA.mimnun },
    { judul: 'Huruf sukun lain', kata: IQRA_KATA.sukunlain },
    { judul: 'Qalqalah', catatan: 'Qaf, ṭa, ba, jim, dal yang sukun dibaca memantul.', kata: IQRA_KATA.qalqalah },
  ],
  [
    { judul: 'Al dibaca jelas', catatan: 'Alif lam qamariyah: lam tetap terdengar.', kata: IQRA_KATA.qamariyah },
    { judul: 'Al masuk ke huruf', catatan: 'Alif lam syamsiyah: lam tidak terdengar.', kata: IQRA_KATA.syamsiyah },
    { judul: 'Tasydid', catatan: 'Huruf bertasydid dibaca dobel.', kata: IQRA_KATA.tasydid },
    { judul: 'Dengung', catatan: 'Nun dan mim bertasydid dibaca mendengung.', kata: IQRA_KATA.ghunnah },
    { judul: 'Lafaz Allah', catatan: 'Tebal setelah a dan u, tipis setelah i.', kata: IQRA_KATA.allah },
    { judul: 'Mad lebih panjang', catatan: 'Tanda bergelombang dibaca empat sampai lima ketukan.', kata: IQRA_KATA.madpanjang },
  ],
  [
    { judul: 'Lebur dengan dengung', catatan: 'Idgham bighunnah: nun mati atau tanwin bertemu ya, nun, mim, wau.', ayat: IQRA_AYAT.ghunnah },
    { judul: 'Lebur tanpa dengung', catatan: 'Idgham bilaghunnah: nun mati atau tanwin bertemu lam, ra.', ayat: IQRA_AYAT.bilaghunnah },
    { judul: 'Berubah jadi mim', catatan: 'Iqlab: nun mati atau tanwin bertemu ba.', ayat: IQRA_AYAT.iqlab },
    { judul: 'Samar', catatan: 'Ikhfa: bunyi nun dan mim disamarkan sambil mendengung.', ayat: IQRA_AYAT.ikhfa },
    { judul: 'Berhenti di akhir ayat', catatan: 'Waqaf: huruf terakhir dibaca mati.', ayat: IQRA_AYAT.waqaf },
    { judul: 'Huruf pembuka surah', catatan: 'Dibaca nama hurufnya satu per satu.', ayat: IQRA_AYAT.fawatih },
  ],
];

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

/* ---------- Latihan Menulis ----------
   Bentuk dan urutan goresan ada di tulis.js. Kata Latin baru bisa langsung
   ditambahkan di sini. Huruf sambung dan kata Arab harus ada di GLIF_KATA. */
const ABJAD = [...'abcdefghijklmnopqrstuvwxyz'];
const CONTOH_INDO = {
  a: ['ayam', '🐔'], b: ['bola', '⚽'], c: ['cicak', '🦎'], d: ['dadu', '🎲'], e: ['es', '🍦'], f: ['foto', '📷'],
  g: ['gajah', '🐘'], h: ['harimau', '🐯'], i: ['ikan', '🐟'], j: ['jeruk', '🍊'], k: ['kucing', '🐱'], l: ['lebah', '🐝'],
  m: ['mobil', '🚗'], n: ['nanas', '🍍'], o: ['ombak', '🌊'], p: ['pisang', '🍌'], q: ['quran', '📖'], r: ['roti', '🍞'],
  s: ['sapi', '🐄'], t: ['topi', '🧢'], u: ['ular', '🐍'], v: ['vas', '🏺'], w: ['wortel', '🥕'], x: [], y: ['yoyo', '🪀'],
  z: ['zebra', '🦓'],
};
const tulisIndo = (teks) => {
  const [contoh, emoji] = CONTOH_INDO[teks.toLowerCase()];
  return { teks, ucap: teks.toLowerCase(), contoh, emoji, bahasa: 'id-ID' };
};
const tulisInggris = (teks) => {
  const b = INGGRIS_BUNYI.flatMap((k) => k.item).find((x) => x.teks === teks.toLowerCase());
  return { ...b, teks };
};
const tulisAngka = (bahasa, nama) => nama.split(' ').map((ucap, i) => ({ teks: String(i), ucap, bahasa }));
const tulisKata = ({ teks, emoji, bahasa }) => ({ teks, emoji, bahasa });

const TULIS_INDO = [
  { label: 'Garis', item: GARIS.map(([teks], garis) => ({ teks, garis, bahasa: 'id-ID' })) },
  { label: 'abc', item: ABJAD.map(tulisIndo) },
  { label: 'ABC', item: ABJAD.map((h) => tulisIndo(h.toUpperCase())) },
  { label: '123', item: tulisAngka('id-ID', 'nol satu dua tiga empat lima enam tujuh delapan sembilan') },
  { label: 'Suku kata', item: INDO_TERBUKA.flatMap((k) => k.item) },
  { label: 'Kata', item: INDO_KATA.map(tulisKata) },
];
const TULIS_INGGRIS = [
  { label: 'abc', item: ABJAD.map(tulisInggris) },
  { label: 'ABC', item: ABJAD.map((h) => tulisInggris(h.toUpperCase())) },
  { label: '123', item: tulisAngka('en-US', 'zero one two three four five six seven eight nine') },
  { label: 'First words', item: INGGRIS_CVC.map(tulisKata) },
  { label: 'Sight words', item: INGGRIS_SIGHT.map(tulisKata) },
];
const KATA_TULIS = 'مَا لَا لَنَا لَهَا قَالَ فِيْ لِيْ ذِيْ فِيْهَا ذُوْ بِهٖ لَهٗ عَلٰى كَيْفَ لَيْسَ يَوْمَ لَكُمْ لَهُمْ بَيْنِ عَيْنٍ خَيْرٌ اَحَدٌ نَارٌ كِتٰبٌ لَقَدْ يَلِدْ رَبِّكَ اِنَّهُمْ اللّٰهِ لِلّٰهِ';
const TULIS_ARAB = [
  ...['polos', 'fathah', 'kasrah', 'dammah'].map((tanda) => ({
    label: TANDA[tanda].label, item: HIJAIYAH.map((h) => ({ arab: true, h, tanda })),
  })),
  // Satu huruf di awal, tengah, dan akhir. Huruf yang tidak menyambung ke kiri dilewati
  { label: 'Sambung', item: HIJAIYAH.filter((h) => !'ادذرزو'.includes(h.huruf))
    .map((h) => ({ arab: true, h, tanda: 'polos', teks: h.huruf.repeat(3) })) },
  { label: 'Kata', item: KATA_TULIS.split(' ').map((teks) => {
    const [, rekaman, latin] = JILID.flat().flatMap((x) => x.kata ?? []).find(([arab]) => arab === teks);
    return { arab: true, teks, rekaman, latin };
  }) },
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
      { judul: 'Latihan Menulis', ikon: '✏️', jenis: 'tulis', kelompok: TULIS_INDO },
    ],
  },
  {
    id: 'inggris', nama: 'Baca Inggris', ikon: 'cat', warna: 'biru',
    level: [
      { judul: 'Letter Sounds', ikon: 's', jenis: 'kelompok', kelompok: INGGRIS_BUNYI },
      { judul: 'First Words', ikon: '🐱', jenis: 'kata', item: INGGRIS_CVC },
      { judul: 'Sight Words', ikon: 'the', jenis: 'kartu', item: INGGRIS_SIGHT },
      { judul: 'Latihan Menulis', ikon: '✏️', jenis: 'tulis', kelompok: TULIS_INGGRIS },
    ],
  },
  {
    id: 'ngaji', nama: 'Ayo Mengaji', ikon: 'بَ', arab: true, warna: 'hijau',
    level: [
      { judul: 'Hijaiyah', ikon: 'بَ', arab: true, jenis: 'hijaiyah',
        tanda: [['polos', 'fathah', 'kasrah', 'dammah']], awal: 'fathah' },
      { judul: 'Tanwin dan Mad', ikon: 'بًا', arab: true, jenis: 'hijaiyah',
        tanda: [['fathatain', 'kasratain', 'dammatain'], ['mad-a', 'mad-i', 'mad-u']], awal: 'fathatain' },
      { judul: 'Latihan Menulis', ikon: '✏️', jenis: 'tulis', kelompok: TULIS_ARAB },
    ],
  },
  { id: 'surah', nama: 'Surah Pendek', ikon: '📗', warna: 'pink', level: [] },
  {
    // Tidak tampil di halaman depan, dibuka lewat Ayo Mengaji
    induk: 'ngaji',
    id: 'iqra', nama: 'Iqra 1 sampai 6', ikon: 'اِقْرَأْ', arab: true, warna: 'pink',
    level: ['١', '٢', '٣', '٤', '٥', '٦'].map((ikon, i) => ({
      judul: ['Huruf berfathah', 'Huruf sambung', 'Kasrah dan dammah', 'Tanwin dan sukun', 'Tasydid dan alif lam', 'Tajwid dalam ayat'][i],
      label: `Iqra ${i + 1}`, ikon, arab: true, jenis: 'iqra', halaman: JILID[i],
    })),
  },
];
