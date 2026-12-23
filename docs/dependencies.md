# Studi Kasus 1: Dependency Hell

## Permasalahan

Service A menggunakan Express versi 4.18.2, sedangkan Service B menggunakan Express versi 5.0.0. Kedua service membutuhkan versi dependensi yang berbeda sehingga berpotensi menimbulkan konflik jika digabungkan dalam satu lingkungan instalasi.

## Solusi

Permasalahan diselesaikan dengan mengisolasi Service A dan Service B menggunakan Docker. Setiap service memiliki package.json, package-lock.json, dan Dockerfile masing-masing.

## Hasil

- Service A berhasil dijalankan menggunakan Express 4.18.2 pada port 3000.
- Service B berhasil dijalankan menggunakan Express 5.0.0 pada port 3001.
- Kedua service berjalan dalam container Docker yang terpisah.

## Alasan Pemilihan Solusi

Docker dipilih karena setiap service memiliki lingkungan dependensi sendiri. Dengan demikian, perbedaan versi Express tidak saling mengganggu.

## Trade-off

Penggunaan Docker membutuhkan konfigurasi tambahan dan sumber daya komputer. Namun, cara ini membuat dependensi setiap service lebih terisolasi dan mudah dikelola.
