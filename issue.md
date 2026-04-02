# Feature/Task: Setup Express.js + MySQL Project

## Deskripsi Singkat
Buat sebuah project Node.js baru dari awal yang menggunakan Express.js sebagai web framework dan `mysql2` untuk konektivitas ke database MySQL. Project ini akan menjadi pondasi (boilerplate) untuk pengembangan back-end selanjutnya.

## Kebutuhan Utama (Dependencies)
- Framework web: `express`
- Database driver: `mysql2`
- (Opsional) Paket pendukung untuk membaca environment variables (contoh: `dotenv`).

## Instruksi Implementasi (High-Level)

Pekerjaan ini meminta kamu untuk melakukan setup tahapan awal project tanpa menyelesaikan logika bisnis yang spesifik. Lakukan langkah-langkah berikut:

**1. Inisialisasi Project**
- Lakukan inisialisasi project Node.js standar.
- Install dependensi yang dibutuhkan secara eksplisit (seperti `express` dan `mysql2`).
- Siapkan dan rapikan file `package.json`, termasuk menambahkan *start script* untuk mempermudah menjalankan server.

**2. Setup Base Server Express**
- Buat file *entry point* utama aplikasi (seperti `app.js` atau `index.js`).
- Buat *instance* dari Express app.
- Tambahkan *middleware* dasar yang perlu ada di project API (seperti middleware pembaca payload format JSON).
- Set agar aplikasi berjalan di port standar (misal: port 3000) dan mencetak log saat berhasil menyala.
- Tambahkan satu *endpoint* dasar (misalnya `GET /`) yang merespons dengan status server, untuk membuktikan server menyala.

**3. Setup Database Connection**
- Siapkan satu modul atau file tersendiri yang khusus menangani koneksi database menggunakan modul `mysql2`.
- Direkomendasikan untuk menggunakan **Connection Pool** bawaan `mysql2` untuk efisiensi koneksi nantinya.
- Jangan melakukan *hardcode* konfigurasi credentials database (host, user, password, db name) di dalam source code, siapkan agar aplikasi membaca nilainya dari konfigurasi environment.

**4. Validasi Sederhana**
- Saat server utama dijalankan, pastikan terdapat mekanisme untuk menguji koneksi database yang telah dibuat di langkah 3.
- Cetak log pesan ke konsol yang memudahkan *developer* untuk tahu apakah koneksi database berhasil atau gagal.

## Kriteria Penerimaan (Acceptance Criteria)
- [ ] File konfigurasi paket (`package.json`) telah tersedia dan memuat dependensi terkait.
- [ ] Menjalankan project (via `npm start` / node app) berhasil menghidupkan API server.
- [ ] Saat API diakses di endpoint utamanya, memberikan respon sukses.
- [ ] Tersedia file khusus koneksi database yang siap di-*import* (digunakan ulang) oleh *controller* atau modul manapun di dalam project di masa mendatang.
- [ ] Server tidak *crash* total meksipun saat startup database target belum menyala (harus ada penanganan error/log koneksi yang memadai).
