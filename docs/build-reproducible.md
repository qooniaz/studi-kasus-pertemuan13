# Studi Kasus 2: Build Not Reproducible

## Permasalahan

Build aplikasi dapat mengalami kegagalan jika versi Node.js berbeda atau file package-lock.json tidak tersedia. Perbedaan lingkungan pengembangan dan CI/CD juga dapat menyebabkan dependensi tidak konsisten.

## Analisis

Beberapa hal yang perlu diperiksa:
1. Keberadaan package-lock.json.
2. Penggunaan npm install atau npm ci pada CI/CD.
3. Kesamaan versi Node.js.
4. Konfigurasi cache dependensi.
5. Konfigurasi GitHub Actions.

## Solusi

- Menggunakan package-lock.json untuk mengunci versi dependensi.
- Menggunakan npm ci agar instalasi mengikuti lockfile.
- Menambahkan file .nvmrc untuk menentukan versi Node.js.
- Menggunakan GitHub Actions untuk menjalankan proses instalasi dan pemeriksaan kode.

## Hasil

Perintah npm ci berhasil dijalankan tanpa error.
Pemeriksaan sintaks menggunakan node --check index.js berhasil.
Aplikasi Service C berhasil dijalankan pada port 3002.
