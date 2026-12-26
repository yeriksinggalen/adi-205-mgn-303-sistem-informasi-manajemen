# Lab SIM — ADI 205 / MGN 303
Satu portal pembelajaran Sistem Informasi Manajemen untuk 14 pertemuan reguler (P01–P07, P09–P15). P08 UTS dan P16 UAS tidak dimuat. Versi revisi mengikuti judul baru yang disetujui untuk seluruh 14 pertemuan. Setiap modul berisi konteks kasus nyata dengan sumber resmi, parameter yang dapat diubah, hasil perhitungan, grafik, interpretasi, bagan editable Draw.io dan tangkapan layar simulator.

Seluruh angka dan data transaksi dalam simulasi adalah sintetis, bukan data organisasi dalam kasus nyata, dan bukan dasar keputusan bisnis aktual. Tidak ada akun pengguna, pelacakan, pengumpulan informasi mahasiswa, kredensial, maupun file sumber berhak cipta dari penerbit. Sumber primer ditautkan pada setiap modul.

## Menjalankan di lokal
Jalankan `python3 -m http.server 8767`, kemudian buka http://127.0.0.1:8767/ . Tidak diperlukan dependensi JavaScript tambahan.

## Pengujian
`node --test tests/*.test.mjs` memeriksa cakupan pertemuan, perubahan kontrol, output matematis dan kondisi batas.
`node tests/generate-diagrams.mjs && node tests/generate-model-diagrams.mjs` menghasilkan bagan SVG dan sumber Draw.io asli.

Repositori ini terpisah dari [SIM Praktik Wisata](https://github.com/yeriksinggalen/sim-praktik-wisata), yang merupakan materi pendamping.

P03 mencakup model izin akses ERP/CRM/SCM; P07 menampilkan pivot dua dimensi; P09 membandingkan gate Waterfall dengan iterasi Agile; P13 menyediakan lab SQL baca terbatas pada data sintetis (SELECT, INNER JOIN, WHERE sederhana, ORDER BY). P15 membandingkan rasio integrasi dengan sasaran. P14 adalah analog browser dari langkah Access, bukan Microsoft Access aktual. Dataset latihan berbeda antar modul.

Versi visual menambahkan 15 ilustrasi SVG asli (beranda dan 14 konsep), kartu bergambar, dan bagan Draw.io yang ditampilkan sebelum simulator. Ilustrasi bukan foto organisasi kasus. Sumber dan penjelasan panjang tersedia pada bagian detail yang dapat dibuka. Hasil tangkapan layar desktop/mobile berasal dari UI aktual. Regenerasi ilustrasi: `node tests/generate-illustrations.mjs`.

Revisi foto editorial: ilustrasi konsep hasil Google Gemini Nano Banana 3 (lihat `assets/photos/SOURCES.md`) ditampilkan pada kartu dan judul pertemuan. Foto merupakan ilustrasi AI, bukan dokumentasi kasus. Diagram SVG/Draw.io asli, sumber primer dan semua fungsi simulasi tetap dipertahankan. Asset foto WebP disimpan lokal agar halaman ringan dan stabil.
