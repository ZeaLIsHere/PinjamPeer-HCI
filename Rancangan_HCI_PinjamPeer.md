# Rancangan Tugas HCI: Aplikasi Peminjaman Barang Antar Mahasiswa (Peer-to-Peer)

**Topik:** Usability of Digital Services  
**Nama Aplikasi:** *PinjamPeer*  
**Platform:** Mobile (Android/iOS)

---

## 1. Latar Belakang & Identifikasi Kebutuhan

### Permasalahan
Mahasiswa sering membutuhkan barang secara sementara (kalkulator scientific, buku referensi, jas lab, charger laptop, tools presentasi) tetapi enggan membeli baru karena:
- **Biaya terbatas** — anggaran mahasiswa terbatas, membeli barang untuk sekali/dua kali pakai tidak efisien.
- **Durasi kebutuhan singkat** — barang hanya diperlukan beberapa jam atau beberapa hari (misal: jas lab untuk praktikum besok).
- **Barang menganggur** — banyak mahasiswa memiliki barang yang jarang dipakai dan bisa dipinjamkan.
- **Tidak ada platform khusus** — saat ini mahasiswa mengandalkan grup WhatsApp/LINE yang tidak terstruktur, sulit dicari, dan tidak ada jaminan keamanan.

### Peluang Solusi
Aplikasi mobile peer-to-peer yang mempertemukan mahasiswa peminjam dan pemilik barang dalam lingkup kampus, dengan fitur pencarian berbasis lokasi, sistem rating, dan jaminan keamanan.

---

## 2. Riset Pengguna

### 2.1 Metode Riset
| Metode | Detail |
|--------|--------|
| **Survei Online** | Google Form, 30-50 responden mahasiswa |
| **Wawancara** | 5-8 mahasiswa (semi-structured interview) |
| **Observasi** | Pantau grup chat kampus yang sering dipakai untuk pinjam-meminjam |

### 2.2 Pertanyaan Survei (Contoh)
1. Seberapa sering kamu membutuhkan barang yang tidak kamu miliki untuk keperluan kuliah? (Skala 1-5)
2. Barang apa yang paling sering kamu butuhkan secara mendadak?
3. Bagaimana cara kamu saat ini mendapatkan barang tersebut?
4. Apakah kamu bersedia meminjamkan barang milikmu ke sesama mahasiswa? (Ya/Tidak/Tergantung)
5. Apa kekhawatiran utamamu dalam meminjamkan barang? (Rusak / Tidak dikembalikan / Tidak kenal orangnya / Lainnya)
6. Fitur apa yang paling penting menurutmu dalam aplikasi peminjaman? (Ranking)

### 2.3 Target Insight
- Kategori barang paling dibutuhkan
- Frekuensi kebutuhan pinjam-meminjam
- Hambatan dan kekhawatiran utama
- Kesediaan meminjamkan dan syaratnya
- Preferensi cara komunikasi dan jaminan

---

## 3. User Persona

### Persona 1: Andi (Peminjam)
| Atribut | Detail |
|---------|--------|
| **Nama** | Andi Pratama |
| **Usia** | 20 tahun |
| **Jurusan** | Teknik Kimia, Semester 5 |
| **Lokasi** | Kos dekat kampus (±500m) |
| **Perangkat** | Android (mid-range) |
| **Skenario** | Besok ada praktikum, jas lab-nya tertinggal di rumah orang tua. Butuh pinjam jas lab ukuran M hari ini. |
| **Goals** | Cari jas lab cepat, dari orang yang dekat lokasinya, bisa ambil hari ini |
| **Pain Points** | Tanya di grup WA tidak ada yang respons, tidak tahu siapa yang punya, malu minta ke orang yang tidak dikenal |
| **Tech Savviness** | Menengah — terbiasa pakai Shopee, Gojek |

### Persona 2: Siti (Pemilik Barang)
| Atribut | Detail |
|---------|--------|
| **Nama** | Siti Nurhaliza |
| **Usia** | 21 tahun |
| **Jurusan** | Sastra Inggris, Semester 7 |
| **Lokasi** | Asrama kampus |
| **Perangkat** | iPhone |
| **Skenario** | Punya buku "Research Methods" yang sudah selesai dipakai semester lalu. Bersedia dipinjamkan tapi mau ada jaminan dikembalikan. |
| **Goals** | Bantu sesama mahasiswa, tapi tetap aman barangnya |
| **Pain Points** | Pernah pinjamkan buku lewat chat, tidak dikembalikan. Kapok kalau tidak ada sistem jelas. |
| **Tech Savviness** | Tinggi — terbiasa pakai berbagai aplikasi |

---

## 4. Spesifikasi Konteks Penggunaan

### 4.1 Konteks Fisik
- **Lokasi:** Lingkungan kampus — kos, asrama, kantin, perpustakaan, ruang kelas
- **Jarak interaksi:** Radius 0-3 km dari kampus
- **Konektivitas:** WiFi kampus atau data seluler (kadang sinyal lemah di dalam gedung)

### 4.2 Konteks Sosial
- **Relasi pengguna:** Sesama mahasiswa (bisa satu fakultas, beda fakultas, tidak saling kenal)
- **Tingkat kepercayaan:** Rendah-sedang (butuh sistem verifikasi dan rating)
- **Urgensi:** Sering mendesak (butuh barang hari ini/besok)

### 4.3 Konteks Teknis
- **Platform:** Mobile-first (smartphone Android & iOS)
- **Ukuran layar:** 5.5"-6.7" (mid-range phone)
- **Penggunaan satu tangan:** Harus bisa dioperasikan satu tangan (mahasiswa sering multitask)
- **Durasi sesi:** Singkat, 2-5 menit per sesi (cari barang → hubungi → selesai)

---

## 5. Penetapan Persyaratan (Requirements)

### 5.1 Persyaratan Fungsional
| ID | Fitur | Prioritas |
|----|-------|-----------|
| F1 | **Registrasi dengan email kampus** (.ac.id) untuk verifikasi status mahasiswa | Tinggi |
| F2 | **Pencarian barang** dengan filter: kategori, jarak, fakultas, ketersediaan | Tinggi |
| F3 | **Listing barang** — upload foto, deskripsi, kondisi, durasi pinjam maks | Tinggi |
| F4 | **Sistem request peminjaman** — peminjam ajukan request, pemilik approve/reject | Tinggi |
| F5 | **In-app chat** antara peminjam dan pemilik | Tinggi |
| F6 | **Rating & review** dua arah (peminjam dan pemilik saling rating) | Tinggi |
| F7 | **Notifikasi pengingat** batas waktu pengembalian | Sedang |
| F8 | **Riwayat transaksi** — daftar peminjaman aktif dan selesai | Sedang |
| F9 | **Peta lokasi** titik janjian serah terima | Sedang |
| F10 | **Sistem laporan** jika barang rusak/tidak dikembalikan | Sedang |
| F11 | **Badge/level** untuk pengguna aktif (gamifikasi) | Rendah |

### 5.2 Persyaratan Non-Fungsional
| Aspek | Persyaratan |
|-------|-------------|
| **Usability** | Alur peminjaman selesai dalam ≤5 tap dari beranda |
| **Learnability** | Pengguna baru bisa menyelesaikan task pertama tanpa tutorial |
| **Performance** | Halaman load <2 detik pada koneksi 4G |
| **Accessibility** | Kontras warna WCAG 2.1 AA, font minimum 14sp |
| **Security** | Verifikasi email kampus, data pribadi terenkripsi |

---

## 6. Information Architecture & User Flow

### 6.1 Sitemap
```
PinjamPeer
├── Beranda
│   ├── Pencarian & Filter
│   ├── Kategori Barang
│   │   ├── Buku & Referensi
│   │   ├── Alat Lab & Praktikum
│   │   ├── Elektronik & Gadget
│   │   ├── Perlengkapan Kuliah
│   │   └── Lainnya
│   └── Barang Terdekat (berdasarkan lokasi)
├── Detail Barang
│   ├── Foto, Deskripsi, Kondisi
│   ├── Profil Pemilik & Rating
│   ├── Tombol "Ajukan Pinjam"
│   └── Tombol "Chat Pemilik"
├── Peminjaman Saya
│   ├── Sedang Dipinjam (aktif)
│   ├── Menunggu Konfirmasi
│   └── Riwayat Selesai
├── Barang Saya (untuk pemilik)
│   ├── Tambah Barang Baru
│   ├── Daftar Barang Saya
│   └── Request Masuk
├── Chat
│   └── Daftar Percakapan
└── Profil
    ├── Data Diri
    ├── Rating & Review
    ├── Badge
    └── Pengaturan & Logout
```

### 6.2 User Flow Utama: Meminjam Barang
```
[Buka App] 
    → [Beranda: lihat kategori / ketik pencarian]
    → [Hasil pencarian: daftar barang + jarak]
    → [Tap barang: lihat detail, foto, kondisi, rating pemilik]
    → [Tap "Ajukan Pinjam"]
    → [Isi form: tanggal pinjam, durasi, catatan]
    → [Konfirmasi request]
    → [Tunggu approval pemilik]
    → [Approved → Chat untuk janjian lokasi serah terima]
    → [Serah terima → Status jadi "Sedang Dipinjam"]
    → [Notifikasi H-1 pengembalian]
    → [Konfirmasi Pengembalian (kedua pihak)]
    → [Beri rating & review]
    → [Selesai]
```

### 6.3 User Flow Utama: Meminjamkan Barang
```
[Buka App]
    → [Tab "Barang Saya"]
    → [Tap "Tambah Barang"]
    → [Upload foto, isi nama, kategori, kondisi, durasi maks]
    → [Publish]
    → [Tunggu ada request masuk → Notifikasi]
    → [Lihat profil & rating peminjam]
    → [Approve / Reject]
    → [Approved → Chat untuk janjian]
    → [Serah terima]
    → [Konfirmasi Pengembalian]
    → [Beri rating]
    → [Selesai]
```

---

## 7. Wireframe (Deskripsi Layout)

### 7.1 Halaman Beranda
```
┌─────────────────────────────┐
│  🔍 Cari barang...          │  ← Search bar (sticky top)
├─────────────────────────────┤
│  [Buku] [Alat Lab] [Elektronik] [Lainnya]  │  ← Kategori horizontal scroll
├─────────────────────────────┤
│  📍 Terdekat dari kamu              │
│  ┌───────┐  ┌───────┐              │
│  │ 📸    │  │ 📸    │              │
│  │Jas Lab│  │Kalkul.│              │  ← Card grid 2 kolom
│  │500m   │  │1.2km  │              │
│  │⭐ 4.8 │  │⭐ 4.5 │              │
│  └───────┘  └───────┘              │
│  ┌───────┐  ┌───────┐              │
│  │ 📸    │  │ 📸    │              │
│  │Buku HCI│ │Charger│              │
│  │200m   │  │800m   │              │
│  │⭐ 5.0 │  │⭐ 4.2 │              │
│  └───────┘  └───────┘              │
├─────────────────────────────┤
│ [🏠Beranda] [📦Barangku] [💬Chat] [👤Profil] │  ← Bottom nav
└─────────────────────────────┘
```

### 7.2 Halaman Detail Barang
```
┌─────────────────────────────┐
│  ← Back                    │
├─────────────────────────────┤
│  ┌─────────────────────┐    │
│  │                     │    │
│  │    📸 Foto Barang   │    │  ← Swipeable photo
│  │                     │    │
│  └─────────────────────┘    │
│  • • ○                      │  ← Photo indicator
├─────────────────────────────┤
│  Jas Laboratorium Putih     │  ← Nama barang
│  Ukuran M — Kondisi: Baik   │  ← Detail
│  📍 500m dari kamu          │  ← Jarak
├─────────────────────────────┤
│  👤 Siti Nurhaliza          │
│  ⭐ 4.8 (23 review)        │  ← Profil pemilik
│  Sastra Inggris '21         │
├─────────────────────────────┤
│  Maks. pinjam: 3 hari      │
│  Tersedia: Sekarang         │
├─────────────────────────────┤
│  [💬 Chat Pemilik]          │  ← Secondary button
│  [📋 Ajukan Pinjam]         │  ← Primary button (prominent)
└─────────────────────────────┘
```

### 7.3 Halaman Form Ajukan Pinjam
```
┌─────────────────────────────┐
│  ← Ajukan Peminjaman        │
├─────────────────────────────┤
│  Barang: Jas Lab Putih (M)  │
│  Pemilik: Siti Nurhaliza    │
├─────────────────────────────┤
│  Tanggal Pinjam             │
│  [📅 Pilih tanggal]        │
├─────────────────────────────┤
│  Durasi Pinjam              │
│  [1 hari ▼]                │
├─────────────────────────────┤
│  Catatan (opsional)         │
│  ┌─────────────────────┐    │
│  │ Untuk praktikum     │    │
│  │ besok jam 8 pagi    │    │
│  └─────────────────────┘    │
├─────────────────────────────┤
│                             │
│  [✅ Kirim Request Pinjam]  │  ← Primary button
└─────────────────────────────┘
```

### 7.4 Halaman Riwayat Peminjaman
```
┌─────────────────────────────┐
│  Peminjaman Saya            │
├─────────────────────────────┤
│  [Aktif] [Menunggu] [Selesai]│  ← Tab filter
├─────────────────────────────┤
│  ┌─────────────────────────┐│
│  │ 📸 Jas Lab Putih       ││
│  │ dari: Siti Nurhaliza    ││
│  │ Pinjam: 10 Nov - 12 Nov││
│  │ ⏰ Kembalikan besok!    ││  ← Warning badge
│  │ [Konfirmasi Kembali]    ││
│  └─────────────────────────┘│
│  ┌─────────────────────────┐│
│  │ 📸 Kalkulator Scientific││
│  │ dari: Budi Setiawan     ││
│  │ Pinjam: 5 Nov - 6 Nov  ││
│  │ ✅ Selesai — ⭐⭐⭐⭐⭐  ││
│  └─────────────────────────┘│
├─────────────────────────────┤
│ [🏠Beranda] [📦Barangku] [💬Chat] [👤Profil] │
└─────────────────────────────┘
```

---

## 8. Prinsip Desain yang Diterapkan

### 8.1 Nielsen's 10 Usability Heuristics — Penerapan

| # | Heuristic | Penerapan di PinjamPeer |
|---|-----------|------------------------|
| 1 | **Visibility of System Status** | Badge "Menunggu Konfirmasi", "Sedang Dipinjam", "Kembalikan Besok!" dengan warna berbeda |
| 2 | **Match Between System and Real World** | Bahasa sehari-hari mahasiswa, ikon intuitif (📸📍⭐), kategori sesuai kebutuhan kampus |
| 3 | **User Control and Freedom** | Tombol back selalu ada, bisa batalkan request sebelum di-approve, edit listing kapan saja |
| 4 | **Consistency and Standards** | Bottom navigation konsisten di semua halaman, pattern card mirip e-commerce yang familiar |
| 5 | **Error Prevention** | Konfirmasi sebelum kirim request, validasi tanggal (tidak bisa pilih tanggal lampau), dropdown durasi (bukan free text) |
| 6 | **Recognition Rather Than Recall** | Riwayat peminjaman lengkap, foto barang selalu ditampilkan, status jelas terlihat |
| 7 | **Flexibility and Efficiency of Use** | Pencarian + filter untuk pengguna cepat, browsing kategori untuk pengguna santai |
| 8 | **Aesthetic and Minimalist Design** | Hanya info esensial di card (nama, jarak, rating), detail lengkap di halaman detail |
| 9 | **Help Users Recognize and Recover from Errors** | Pesan error spesifik ("Barang sudah dipinjam orang lain"), saran alternatif barang serupa |
| 10 | **Help and Documentation** | Onboarding 3 slide saat pertama buka, tooltip di fitur baru, FAQ di profil |

### 8.2 Gestalt Principles
- **Proximity:** Info pemilik dikelompokkan (nama, rating, jurusan)
- **Similarity:** Semua card barang punya format visual sama
- **Closure:** Card dengan rounded corner membentuk unit visual jelas
- **Common Region:** Section dipisahkan dengan divider/background berbeda

### 8.3 Fitts's Law
- Tombol "Ajukan Pinjam" besar dan di bagian bawah layar (mudah dijangkau ibu jari)
- Bottom navigation dengan target area cukup besar (minimal 48dp)

---

## 9. Prototype High-Fidelity

### 9.1 Tools yang Direkomendasikan
| Tool | Kelebihan | Gratis? |
|------|-----------|---------|
| **Figma** | Kolaborasi, banyak template, prototyping interaktif | ✅ (Education plan) |
| **Maze** | Usability testing langsung dari prototype Figma | ✅ (limited) |

### 9.2 Layar yang Harus Dibuat (Minimum)
1. **Splash Screen & Onboarding** (3 slides)
2. **Login / Register** (dengan email kampus)
3. **Beranda** (pencarian + kategori + daftar barang)
4. **Hasil Pencarian** (dengan filter aktif)
5. **Detail Barang** (foto, deskripsi, profil pemilik)
6. **Form Ajukan Pinjam** (tanggal, durasi, catatan)
7. **Konfirmasi Request Terkirim** (success state)
8. **Halaman Chat** (percakapan dengan pemilik)
9. **Riwayat Peminjaman** (aktif, menunggu, selesai)
10. **Konfirmasi Pengembalian** (kedua pihak)
11. **Rating & Review** (setelah selesai)
12. **Profil Saya** (data diri, rating, badge)
13. **Tambah Barang Baru** (untuk pemilik)

### 9.3 Interaksi yang Harus Bisa Disimulasikan
- Flow lengkap: Cari → Detail → Ajukan Pinjam → Konfirmasi
- Flow: Terima request → Chat → Konfirmasi Pengembalian → Rating
- Navigasi antar tab bottom navigation
- Filter pencarian

---

## 10. Evaluasi Desain (Usability Testing)

### 10.1 Metode Evaluasi
| Metode | Kapan | Jumlah Peserta |
|--------|-------|----------------|
| **Heuristic Evaluation** | Sebelum testing pengguna | 2-3 evaluator (teman satu kelas) |
| **Usability Testing (Think Aloud)** | Setelah prototype jadi | 5 mahasiswa |
| **SUS Questionnaire** | Setelah usability testing | 5 mahasiswa (peserta yang sama) |

### 10.2 Task Skenario untuk Usability Testing

**Task 1: Mencari dan meminjam barang**
> "Bayangkan kamu butuh jas lab untuk praktikum besok. Cari jas lab yang tersedia dan ajukan peminjaman."

**Metrik:**
- Task completion rate (berhasil / gagal)
- Waktu penyelesaian (target: <2 menit)
- Jumlah error/salah tap
- Jumlah tap (target: ≤5 tap)

**Task 2: Konfirmasi pengembalian**
> "Kamu sudah selesai memakai jas lab. Kembalikan barang dan beri rating ke pemilik."

**Metrik:**
- Task completion rate
- Waktu penyelesaian (target: <1 menit)
- Apakah peserta bisa menemukan tombol "Konfirmasi Pengembalian" tanpa bantuan

**Task 3: Menambahkan barang untuk dipinjamkan**
> "Kamu punya buku HCI yang sudah tidak terpakai. Tambahkan barang tersebut agar bisa dipinjam orang lain."

**Metrik:**
- Task completion rate
- Waktu penyelesaian
- Kesulitan yang ditemui saat upload

### 10.3 System Usability Scale (SUS)
Kuesioner 10 pertanyaan standar, skor 0-100:
- **>80:** Excellent
- **68-80:** Good
- **51-67:** OK, perlu perbaikan
- **<51:** Poor, perlu redesign signifikan

### 10.4 Template Catatan Observasi
```
Peserta: ___________
Tanggal: ___________
Task: ___________

| Waktu | Aksi Pengguna | Komentar (Think Aloud) | Masalah Ditemukan |
|-------|---------------|------------------------|-------------------|
| 0:00  |               |                        |                   |
| 0:15  |               |                        |                   |
| ...   |               |                        |                   |

Berhasil: ☐ Ya  ☐ Tidak
Waktu total: ___________
Jumlah error: ___________
```

---

## 11. Iterasi Desain

### 11.1 Proses Iterasi
```
[Evaluasi] → [Temuan Masalah] → [Prioritas] → [Redesign] → [Evaluasi Ulang]
```

### 11.2 Contoh Temuan & Perbaikan (Prediksi)

| # | Temuan Masalah | Severity | Perbaikan |
|---|----------------|----------|-----------|
| 1 | Tombol "Konfirmasi Pengembalian" tidak terlihat jelas, peserta bingung di mana | Tinggi | Perbesar tombol, beri warna hijau mencolok, tambah ikon ✅, pindah ke posisi lebih atas |
| 2 | Peserta tidak sadar ada notifikasi pengingat pengembalian | Sedang | Tambah badge merah di tab "Peminjaman Saya", push notification H-1 |
| 3 | Form "Tambah Barang" terlalu panjang, peserta malas mengisi | Sedang | Pecah jadi 2 step (foto dulu, detail kemudian), kurangi field wajib |
| 4 | Peserta ragu apakah request sudah terkirim | Sedang | Tambah halaman success state dengan animasi centang + info "Menunggu konfirmasi pemilik" |
| 5 | Filter jarak tidak intuitif (slider angka) | Rendah | Ganti ke pilihan preset: "< 500m", "< 1km", "< 3km" |

### 11.3 Before-After Comparison
Untuk laporan akhir, sertakan screenshot perbandingan:
- **Before:** Wireframe/prototype versi 1
- **Masalah:** Deskripsi temuan dari evaluasi
- **After:** Desain perbaikan versi 2
- **Validasi:** Apakah masalah terselesaikan di evaluasi ulang

---

## 12. Timeline Pengerjaan (Estimasi)

| Minggu | Aktivitas | Output |
|--------|-----------|--------|
| **1** | Identifikasi masalah, riset pengguna (survei + wawancara) | Data survei, transkrip wawancara |
| **2** | Analisis data, persona, user flow, sitemap | Dokumen persona, diagram user flow |
| **3** | Wireframe (low-fidelity sketch) | Sketsa 13 layar utama |
| **4-5** | Prototype high-fidelity di Figma | Prototype interaktif |
| **6** | Heuristic evaluation + perbaikan | Laporan heuristic, revisi prototype |
| **7** | Usability testing (5 peserta) + SUS | Data testing, skor SUS |
| **8** | Iterasi desain + laporan akhir | Prototype final, laporan lengkap |

---

## 13. Referensi Akademik (Saran)

1. Nielsen, J. (1994). *10 Usability Heuristics for User Interface Design*. Nielsen Norman Group.
2. Brooke, J. (1996). *SUS: A Quick and Dirty Usability Scale*. Usability Evaluation in Industry.
3. Krug, S. (2014). *Don't Make Me Think, Revisited*. New Riders.
4. Norman, D. (2013). *The Design of Everyday Things*. Basic Books.
5. ISO 9241-11:2018. *Ergonomics of human-system interaction — Part 11: Usability*.
6. Botsman, R. & Rogers, R. (2010). *What's Mine Is Yours: The Rise of Collaborative Consumption*. Harper Business. *(untuk konteks sharing economy)*

---

## 14. Struktur Laporan Akhir (Rekomendasi)

```
1. Pendahuluan
   1.1 Latar Belakang
   1.2 Rumusan Masalah
   1.3 Tujuan
2. Tinjauan Pustaka
   2.1 HCI dan Usability
   2.2 Sharing Economy & Peer-to-Peer Platform
   2.3 Mobile Interaction Design
3. Metodologi
   3.1 Riset Pengguna
   3.2 Desain & Prototyping
   3.3 Evaluasi
4. Hasil dan Pembahasan
   4.1 Hasil Riset Pengguna
   4.2 User Persona & User Flow
   4.3 Wireframe & Prototype
   4.4 Hasil Evaluasi (Heuristic + Usability Testing + SUS)
   4.5 Iterasi Desain
5. Kesimpulan dan Saran
Daftar Pustaka
Lampiran (Kuesioner, Transkrip, Screenshot Prototype)
```

---

*Dokumen ini adalah rancangan awal. Sesuaikan detail berdasarkan requirement dosen dan hasil riset pengguna yang aktual.*
