# Studi Kasus 3: Outdated & Vulnerable Dependencies

## Permasalahan

Hasil pemeriksaan menggunakan `npm audit` pada Service A menemukan 7 kerentanan dependensi, terdiri dari 3 low, 1 moderate, dan 3 high.

## Analisis

Kerentanan ditemukan pada beberapa dependensi, yaitu body-parser, cookie, path-to-regexp, qs, dan send. Perbaikan otomatis menggunakan `npm audit fix` belum dapat menyelesaikan seluruh kerentanan karena membutuhkan pembaruan versi Express di luar rentang yang ditentukan.

## Rencana Penanganan

1. Mengidentifikasi kerentanan berdasarkan tingkat keparahan.
2. Mencoba perbaikan menggunakan `npm audit fix`.
3. Memeriksa versi dependensi yang tersedia.
4. Memperbarui Express ke versi yang lebih aman tanpa mengganti major version.
5. Menjalankan audit dan pengujian ulang untuk memastikan aplikasi tetap berjalan.

## Solusi

Express diperbarui dari versi 4.18.2 menjadi 4.22.3 menggunakan perintah `npm install express@4.22.3 --save-exact`. Pembaruan tetap mempertahankan major version Express 4.

## Hasil

- Versi Express berhasil diperbarui menjadi 4.22.3.
- Hasil `npm audit` menunjukkan 0 vulnerabilities.
- Pemeriksaan sintaks JavaScript berhasil.
- Docker image berhasil dibangun ulang.
- Service A berhasil dijalankan kembali tanpa masalah.

## Kesimpulan

Pembaruan dependensi perlu dilakukan dengan mempertimbangkan tingkat kerentanan dan risiko perubahan versi. Setelah pembaruan, pengujian kembali diperlukan untuk memastikan aplikasi tetap berjalan normal.