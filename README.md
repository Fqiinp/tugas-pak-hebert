# MONSAKUN Kids — Petualangan Soal Cerita Matematika SD

Aplikasi web edukasi bertema kartun langit awan ceria dengan pemandu **Kiko si Burung Hantu Pintar** untuk melatih siswa menyusun soal cerita matematika (*Problem-Posing*).

## Struktur Halaman (Routing)
```
/
├── /                  Halaman Awal (Login & Daftar Akun Siswa)
├── /login             Halaman Masuk Siswa
├── /register          Halaman Daftar Siswa Baru
├── /dashboard         Dashboard Siswa (Arena Bermain 3 Level + Profil & Lencana)
├── /ranking           Papan Juara Bintang (Ranking)
│
└── /admin             (Akses Khusus Guru — Tidak Ditampilkan di Halaman Awal)
     ├── /admin/login      Halaman Masuk Guru / Admin
     ├── /admin/dashboard  Dashboard Admin
     ├── /admin/soal       Kelola Soal (CRUD & Multi-Jawaban)
     ├── /admin/siswa      Kelola Siswa
     └── /admin/statistik  Statistik & Analisis Diagnosis
```

## Cara Akses Guru / Admin (Tersembunyi dari Tampilan Awal Siswa)
1. **Akses URL Langsung**: Buka `http://localhost:5173/admin` atau `http://localhost:5173/admin/login` di browser.
2. **Shortcut Keyboard**: Tekan **`Ctrl + Shift + L`** saat berada di halaman awal untuk langsung menuju `/admin/login`.
3. **Login Otomatis**: Memasukkan username **`guru`** dan kata sandi **`guru123`** pada form masuk di halaman awal akan otomatis mengarahkan ke Dashboard Admin.

## Cara Menjalankan
1. Pastikan **Node.js** (versi 18+) sudah terinstal (`https://nodejs.org`).
2. Jalankan aplikasi:
   - **Windows**: Klik dua kali **`run-app.bat`**
   - **Mac / Linux**: Jalankan **`bash run-app.sh`**
   - **Via Terminal**: `npm run install-all` lalu `npm run dev`
3. Buka browser ke **`http://localhost:5173/`**.

## Akun Uji Coba
- **Siswa**: Daftar akun baru di tab **Daftar Baru**, atau masuk menggunakan Nomor Absen **`1`** dengan kata sandi **`1234`** (Alya Putri).
- **Guru / Admin**: Username **`guru`**, Password **`guru123`**.
