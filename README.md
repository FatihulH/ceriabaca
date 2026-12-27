# Anak Pintar Baca Mengaji

Aplikasi web untuk belajar membaca Bahasa Indonesia, Bahasa Inggris, mengaji, surah pendek, hafalan, dan doa sehari-hari.
Tampilannya bisa dipilih dalam Bahasa Indonesia atau English lewat tombol di kiri atas halaman depan.
HTML, Tailwind CSS (CDN), dan JavaScript biasa. Tidak perlu proses build.

## Pasang di GitHub Pages

1. Unggah semua file di folder ini ke repositori (`index.html` harus di paling luar).
2. Buka **Settings > Pages**, pilih **Deploy from a branch**, branch `main`, folder `/ (root)`, lalu **Save**.
3. Aplikasi terbuka di `https://<username>.github.io/<nama-repo>/`. Huruf besar dan kecil pada nama repo harus sama.

## Isi folder

| File | Isi |
| --- | --- |
| `index.html` | Kerangka halaman |
| `style.css` | Warna, balok, animasi |
| `app.js` | Suara, tampilan, kuis |
| `data.js` | Semua materi. Tambah kata, surah, atau doa di sini |
| `tulis.js` | Bentuk huruf dan urutan goresan untuk Latihan Menulis |
| `suara.js` | Rekaman hijaiyah dan kata Al-Qur'an |
| `suara-inggris.js` | Bunyi huruf, kata, dan kalimat Inggris |
| `quran/daftar.js` | Daftar 114 surah dan awal tiap juz untuk menu Hafalan |
| `quran/juz-1.js` sampai `juz-30.js` | Teks Arab, Latin, dan arti tiap ayat. Dimuat hanya saat juznya dibuka |
| `bahasa.js` | Terjemahan Inggris untuk tampilan, arti surah, dan doa |
| `gambar.js` | Gambar ikon halaman depan, tiap menu, dan doa |
| `latar*.webp` | Gambar latar: layar lebar, langit dan masjid untuk layar tegak, serta benda langit yang bergerak |
| `favicon.png`, `ikon-*.png`, `manifest.webmanifest` | Ikon tab browser dan ikon di layar utama HP |
| `LISENSI-SUARA.txt` | Sumber dan lisensi rekaman |

## Masuk dengan nama

Anak cukup menulis namanya. Beberapa anak bisa berbagi satu perangkat, dan bintang masing-masing disimpan terpisah.
Nama dan bintang hanya tersimpan di browser perangkat itu, tidak dikirim ke mana pun.

## Suara

- **Indonesia** memakai suara bawaan perangkat, kecepatan 0,8.
- **Inggris** memakai `suara-inggris.js`: rekaman manusia untuk bunyi huruf, dan suara buatan komputer yang sudah diperiksa untuk nama huruf, bunyi a, kata, dan kalimat. Kata baru yang belum ada di sana dibacakan suara bawaan perangkat.
- **Hijaiyah dan Iqra** hanya memakai rekaman manusia, tidak pernah mesin suara.
- **Surah dan Iqra 6** memakai murottal Mishary Alafasy dari everyayah.com, dengan cadangan cdn.islamic.network. Perlu internet.
- **Doa Harian** memakai rekaman Hisnul Muslim dari repositori publik [sheikhhanif/Hisnul_Muslim_Database](https://github.com/sheikhhanif/Hisnul_Muslim_Database) dan murottal untuk doa dari Al-Qur'an. Perlu internet. Repositori itu tidak mencantumkan lisensi, jadi rekamannya hanya diputar dari sana dan tidak disalin ke sini. Tiga doa belum ada rekamannya: sebelum makan, setelah makan, dan masuk rumah. Rekaman doa keluar kamar mandi baru sampai "Ghufranaka" (kolom `rekamanSampai`).
- Untuk memakai rekaman bunyi huruf Inggris sendiri, isi `audio/phonics/s.mp3` dan seterusnya, lalu ubah `pakaiMp3Phonics` menjadi `true` di `data.js`.

### Memakai rekaman guru sendiri

Taruh MP3 di `audio/hijaiyah/`, lalu ubah `pakaiRekamanSendiri` menjadi `true` di `data.js`.
Nama file: `ba.mp3` untuk nama huruf, `ba-fathah.mp3`, `ba-kasrah.mp3`, `ba-dammah.mp3` untuk bunyinya.
Awalan tiap huruf ada di kolom `file` pada daftar `HIJAIYAH`. File yang belum ada memakai rekaman bawaan.

### Memakai rekaman doa sendiri

Taruh MP3 di `audio/doa/`, lalu isi kolom `audio` pada doanya di daftar `DOA` di `data.js`, misalnya `audio: [{ file: 'audio/doa/makan.mp3' }]`.

## Latihan Menulis

Ada di Baca Indonesia, Baca Inggris, dan Ayo Mengaji. Daftar latihannya ada di `data.js` (`TULIS_INDO`, `TULIS_INGGRIS`, `TULIS_ARAB`).
Bentuk huruf berasal dari font Andika dan Scheherazade New (SIL Open Font License).
Urutan goresan mengikuti cara yang umum diajarkan. Bila sekolah atau guru mengajarkan urutan lain, ubah kolom `g` di `tulis.js`.

## Iqra

Urutannya mengikuti tahapan metode Iqra. Latihannya disusun sendiri dari kata dan ayat Al-Qur'an, bukan salinan bukunya.

## Hafalan Al-Qur'an

Pencariannya mengenali nama atau nomor surah, `2:255`, `ayat kursi`, `ayat 5`, `juz 30`, dan kata dalam ayat (Latin, Arab, atau artinya).
Berisi 30 juz lengkap: 114 surah, 6.236 ayat. Batas juz mengikuti mushaf Kementerian Agama. Ayat didengar berulang, ditutup tulisannya, ditandai bila hafal, lalu diuji. Surah yang lebih dari 50 ayat dibagi menjadi bagian 10 ayat.

Tulisan Latin dicocokkan otomatis dengan harakat teks Arabnya, dan 292 kekeliruan dari sumbernya sudah dibetulkan. Tetap minta guru mengaji memeriksa sebelum dipakai mengajar.
Kemajuannya disimpan per anak di browser perangkat itu.

## Hitungan kunjungan

Jumlah pengunjung dan menu yang dibuka tercatat di [dasbor GoatCounter](https://fhp17.goatcounter.com). Layanan ini tidak memakai cookie. Nama anak, kemajuan belajar, dan isi pencarian tidak dikirim.
Kunjungan dari perangkat sendiri bisa dikecualikan dengan membuka aplikasi memakai akhiran `#toggle-goatcounter`. Untuk mematikan hitungan, hapus dua baris `goatcounter` di `index.html`.

## Bahasa

Tulisan Indonesia di `app.js` dan `data.js` menjadi kunci di `KAMUS_EN` pada `bahasa.js`. Materi baru yang belum diterjemahkan tetap tampil dalam Bahasa Indonesia.
Tulisan Latin untuk bacaan Arab mengikuti ejaan Indonesia di kedua bahasa.

## Sumber teks Al-Qur'an

Terjemahan Inggris surah: Saheeh International (Umm Muhammad) dari tanzil.net, lewat paket npm `quran-json` (Risan Bagja Pradana, CC BY-SA 4.0) dan api.alquran.cloud. Tanda baca di akhir sebagian ayat dilengkapi untuk aplikasi ini.
Terjemahan Inggris doa ditulis untuk aplikasi ini.

Teks Arab dan terjemahan dari data Kementerian Agama RI (paket npm `quran-kemenag`).
Transliterasi Latin surah berasal dari proyek terbuka `koncodoa`, dengan pembetulan; selebihnya ditulis untuk aplikasi ini. Mohon diperiksa guru mengaji sebelum dipakai luas.

## Sumber doa

Teks doa dari hadis dicocokkan dengan Hisnul Muslim, kecuali doa sebelum dan setelah makan yang memakai bacaan yang umum diajarkan di Indonesia.
Doa dari Al-Qur'an diambil dari teks Kementerian Agama RI. Sumber tiap doa tertulis di kartunya. Mohon diperiksa guru mengaji sebelum dipakai luas.
