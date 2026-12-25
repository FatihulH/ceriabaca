# Anak Pintar Baca Mengaji

Aplikasi web untuk belajar membaca Bahasa Indonesia, Bahasa Inggris, dan mengaji.
HTML, Tailwind CSS (CDN), dan JavaScript biasa. Tidak perlu proses build.

## Pasang di GitHub Pages

1. Buat repositori baru di GitHub, lalu unggah semua isi folder ini (`index.html` harus di paling luar).
2. Buka **Settings > Pages**, pilih **Deploy from a branch**, branch `main`, folder `/ (root)`, lalu **Save**.
3. Tunggu sebentar, aplikasi terbuka di `https://<username>.github.io/<nama-repo>/`.

## Isi folder

| File | Isi |
| --- | --- |
| `index.html` | Kerangka halaman |
| `style.css` | Warna, balok, animasi |
| `app.js` | Suara, tampilan, kuis |
| `data.js` | Semua materi. Tambah kata atau surah di sini |
| `audio/hijaiyah/` | Tempat rekaman MP3 hijaiyah (lihat `DAFTAR-FILE.md`) |

## Suara

- **Indonesia dan Inggris** memakai suara bawaan perangkat, kecepatan 0,8.
- **Hijaiyah** memakai MP3 bila ada, lalu suara Arab perangkat, lalu suara Indonesia.
- **Surah** memakai murottal Mishary Alafasy dari everyayah.com, dengan cadangan cdn.islamic.network. Perlu internet.
- **Bunyi huruf Inggris** (`s`, `a`, `t`) adalah pendekatan. Untuk bunyi yang tepat, isi `audio/phonics/s.mp3` dan seterusnya, lalu ubah `pakaiMp3Phonics` menjadi `true` di `data.js`.

Bila suara tidak keluar di Android, pasang data suara Indonesia, Inggris, dan Arab lewat
pengaturan Text-to-speech di HP.

## Sumber teks Al-Qur'an

Teks Arab dan terjemahan dari data Kementerian Agama RI (paket npm `quran-kemenag`).
Transliterasi Latin ditulis untuk aplikasi ini. Mohon diperiksa guru mengaji sebelum dipakai luas.
