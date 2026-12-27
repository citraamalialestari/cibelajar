<!-- © 2026 CAL -->
# Mandarin Cifocus — Cara pasang (upgrade dari aplikasi Mandarin lama)

Repo dan alamat GitHub Pages-mu **tetap sama**. Kamu cukup mengganti isi foldernya.

## 1. Siapkan file
1. Unduh `mandarin-cifocus.zip`, lalu ekstrak (di iPhone: app **File** → ketuk ZIP-nya).
2. Isinya file datar dalam satu folder, tanpa subfolder.

## 2. Unggah ke repo yang sudah ada (satu commit)
1. Buka repo aplikasi Mandarin-mu di github.com.
2. **Add file → Upload files**.
3. Pilih **semua** file hasil ekstrak sekaligus, lalu tarik ke halaman unggah. File dengan nama sama otomatis tertimpa.
4. Tulis pesan commit, misalnya `Mandarin Cifocus v1`, lalu **Commit changes**. Semua file harus masuk dalam **satu** commit.

### File baru
`app.css`, `core.js`, `art.js`, `boot.js`, `bank.js`, `pages.js`, `prof.js`, `arena.js`, `sim.js`, `data-v1.js`, `data-v2.js`, `data-v3.js`, `data-x.js`, `data-les.js`, `data-les2.js`, `data-txt.js`, `data-ui.js`, `icon-maskable-512.png`, `preview.png`, `CARA-PASANG.md`

### File yang diganti (nama sama)
`index.html`, `sw.js`, `lab.html`, `manifest.webmanifest`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png`

### File lama yang tidak dipakai lagi
`shared.js`, `data.js`, `style.css`, `icon.svg`, `_headers`, `CARA-PASANG.txt`
Boleh dihapus kapan saja, tapi **tidak wajib**: aplikasi baru tidak memuatnya.

## 3. Setelah commit
1. Tunggu **2–3 menit** sampai GitHub Pages selesai memperbarui (tab **Actions** hijau).
2. Buka aplikasi **saat online**, tunggu sampai halaman Beranda muncul.
3. **Tutup aplikasi sepenuhnya** (geser ke atas dari pengalih aplikasi), lalu **buka lagi**.
4. Selesai. Mulai sekarang aplikasi bisa dipakai offline.

Progres lama (hari belajar, kata yang dikenal, statistik, soal yang salah, rekor Tebak nada) dipindahkan otomatis ke format baru saat pertama dibuka. Data lama tidak dihapus.

## 4. Pasang di Layar Utama iPhone (kalau belum)
Safari → buka alamat aplikasi → tombol **Bagikan** → **Tambah ke Layar Utama** → **Tambah**.
Kalau ikon lama masih ada, hapus dulu ikon lama itu lalu tambahkan lagi supaya ikon kelinci bulan yang baru muncul.

## 5. Suara Mandarin di iPhone
Pengaturan → Aksesibilitas → Konten Lisan → Suara → **Mandarin (Tiongkok Daratan)** → unduh **Tingting**, **Li-mu**, atau **Yu-shu** (versi Ditingkatkan lebih jernih). Tutup aplikasi lalu buka lagi.

## 6. Data goresan aksara
Animasi urutan goresan memakai pustaka Hanzi Writer (MIT) dengan data Make Me a Hanzi (Arphic Public License), diunduh dari cdn.jsdelivr.net saat pertama dipakai lalu disimpan untuk offline.
Supaya semuanya tersedia offline: **Belajar → Aksara & goresan → Unduh semua data goresan HSK 1–3 untuk offline** (sekali saja, saat ada Wi-Fi).

## 7. Keamanan data
- Semua data aplikasi ini memakai awalan `mcf_`, cache bernama `mcf-v4` (dan `mcf-ext-v1` untuk data goresan).
- Service worker hanya menghapus cache berawalan `mcf-` dan cache lama aplikasi Mandarin ini (`zhongwen-v1`, `zhongwen-v1-ext`). Cache IELTS (`ielts2-`), Jerman (`dcf-`), dan Prancis (`fcf-`) tidak disentuh.
- Tombol **Hapus data aplikasi ini** di Profil hanya menghapus kunci `mcf_`.
- Tanpa akun, tanpa server, tanpa pelacak. Buat cadangan dari **Progres → Unduh cadangan**.

## Update berikutnya
Update selanjutnya hanya berisi file yang baru atau berubah. Unggah dengan cara yang sama (satu commit), tunggu 2–3 menit, buka saat online, tutup, lalu buka lagi.

## Hak cipta
Mandarin Cifocus © 2026 CAL. Bukan open source. Aturannya ada di berkas `LICENSE`; jangan hapus berkas itu dari repo.
