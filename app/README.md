# PinjamPeer — Aplikasi Peminjaman Barang Kampus

Aplikasi mobile-first **PinjamPeer** yang dibangun dengan Next.js (App Router, TypeScript, Tailwind CSS) berdasarkan rancangan pada [Rancangan_HCI_PinjamPeer.md](../Rancangan_HCI_PinjamPeer.md).

## Layar & Alur Utama

1. **Onboarding** — `/onboarding`
2. **Masuk / Daftar Email Kampus (`.ac.id`)** — `/auth`
3. **Beranda (Pencarian, Kategori, Barang Terdekat)** — `/`
4. **Cari & Filter Barang (Jarak Preset `< 500m`, `< 1km`, `< 3km`, Fakultas)** — `/search`
5. **Detail Barang, Ulasan Pemilik & Perkiraan Lokasi** — `/items/[id]`
6. **Form Ajukan Pinjam (Validasi Tanggal & Durasi)** — `/items/[id]/request`
7. **Konfirmasi Request Terkirim** — `/requests/[id]/success`
8. **Daftar & Ruang Chat (+ Quick-Reply Titik Temu)** — `/chat` & `/chat/[threadId]`
9. **Peminjaman Saya & Konfirmasi Pengembalian Dua Pihak** — `/loans`
10. **Rating & Review Dua Arah (Multidimensi)** — `/loans/[id]/review`
11. **Barang Saya, Request Masuk & Tambah/Edit Barang 2-Step** — `/my-items`, `/my-items/new`, `/my-items/[id]/edit`
12. **Profil Mahasiswa & Panduan Bantuan** — `/profile`

## Cara Menjalankan Secara Lokal

```bash
pnpm install
pnpm dev
```

Buka `http://localhost:3000` di browser desktop (tampilan dibingkai mobile 430px) atau smartphone.

## Pengujian Otomatis

```bash
pnpm test
pnpm typecheck
pnpm lint
pnpm build
```
