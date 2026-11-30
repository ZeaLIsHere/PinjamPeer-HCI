# PinjamPeer — Mobile-First Campus P2P Lending App

Aplikasi prototipe fungsional **PinjamPeer** yang dibangun dengan Next.js (App Router, TypeScript, Tailwind CSS) berdasarkan rancangan pada [Rancangan_HCI_PinjamPeer.md](../Rancangan_HCI_PinjamPeer.md).

## Fitur & 13 Layar Utama yang Tersedia

1. **Splash & Onboarding (3 Slide)** — `/onboarding`
2. **Login / Register Email Kampus (`.ac.id`)** — `/auth`
3. **Beranda (Search, Kategori, Barang Terdekat)** — `/`
4. **Hasil Pencarian & Filter Jarak Preset (`< 500m`, `< 1km`, `< 3km`)** — `/search`
5. **Detail Barang & Profil Pemilik Terverifikasi** — `/items/[id]`
6. **Form Ajukan Pinjam (Validasi Tanggal & Durasi)** — `/items/[id]/request`
7. **Konfirmasi Request Terkirim (Success State)** — `/requests/[id]/success`
8. **Daftar & Ruang Chat + Quick-Reply Titik Temu** — `/chat` & `/chat/[threadId]`
9. **Peminjaman Saya (Tab Aktif, Menunggu, Selesai + Badge H-1)** — `/loans`
10. **Konfirmasi Pengembalian (Tombol Menonjol + Dialog)** — di `/loans` & `/my-items`
11. **Rating & Review Dua Arah (Multidimensi)** — `/loans/[id]/review`
12. **Profil Saya + Panel Demo Usability Testing** — `/profile`
13. **Barang Saya, Request Masuk & Form Tambah Barang 2-Step** — `/my-items` & `/my-items/new`

## Cara Menjalankan Secara Lokal

```bash
pnpm install
pnpm dev
```

Buka `http://localhost:3000` di browser desktop (otomatis tampil dalam bingkai mobile 430px) atau akses melalui browser smartphone.

## Pengujian Otomatis

```bash
pnpm test
pnpm typecheck
pnpm lint
pnpm build
```

## Migrasi ke Firebase (Tahap Lanjutan)

Arsitektur data menggunakan **Repository Pattern** (`src/repositories/interfaces.ts`). Saat ini implementasi aktif menggunakan `LocalStorageRepository` (`src/repositories/local/localRepository.ts`). Untuk menghubungkan ke Firebase:
1. Salin `.env.example` menjadi `.env.local` dan isi kredensial proyek Firebase.
2. Implementasikan adapter `PinjamPeerRepository` menggunakan Firebase Auth (`.ac.id`), Cloud Firestore, dan Firebase Storage, lalu hubungkan di `src/repositories/index.ts`.
