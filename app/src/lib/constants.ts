export const CAMPUS_FACULTIES = [
  "Fakultas Teknik",
  "Fasilkom-TI",
  "FMIPA",
  "Fakultas Ilmu Budaya",
  "Fakultas Ekonomi & Bisnis",
] as const;

export interface CampusMeetupPoint {
  id: string;
  label: string;
  areaHint: string;
  x: number; // SVG 0..320 coordinate
  y: number; // SVG 0..180 coordinate
}

export const CAMPUS_MEETUP_POINTS: CampusMeetupPoint[] = [
  {
    id: "perpustakaan",
    label: "Lobi Perpustakaan Pusat",
    areaHint: "Titik tengah kampus, ramai & ada kursi tunggu",
    x: 160,
    y: 88,
  },
  {
    id: "kantin",
    label: "Kantin Pusat",
    areaHint: "Area makan mahasiswa, mudah dijangkau antar fakultas",
    x: 108,
    y: 122,
  },
  {
    id: "teknik",
    label: "Pelataran Gedung Teknik",
    areaHint: "Dekat lab terpadu & Fakultas Teknik",
    x: 230,
    y: 112,
  },
  {
    id: "asrama",
    label: "Asrama Mahasiswa",
    areaHint: "Area barat kampus, cocok untuk pengambilan pagi/sore",
    x: 68,
    y: 62,
  },
  {
    id: "gerbang",
    label: "Gerbang Utama Kampus",
    areaHint: "Dekat halte & area parkir motor utama",
    x: 256,
    y: 52,
  },
];

export const ISSUE_CATEGORIES = [
  "Barang Rusak",
  "Terlambat / Belum Kembali",
  "Kendala Lainnya",
] as const;

export const CAMPUS_MEETUP_TIMES = [
  "Sekarang (15 mnt lagi)",
  "10.00 WIB",
  "13.00 WIB",
  "16.00 WIB",
] as const;
