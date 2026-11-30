import { ItemCategory, ItemFilter, ItemListing } from "@/types/domain";

export const CATEGORY_LABELS: Record<ItemCategory, string> = {
  buku: "Buku & Referensi",
  "alat-lab": "Alat Lab & Praktikum",
  elektronik: "Elektronik & Gadget",
  perlengkapan: "Perlengkapan Kuliah",
  lainnya: "Lainnya",
};

export const CATEGORY_SHORT_LABELS: Record<ItemCategory | "all", string> = {
  all: "Semua",
  buku: "Buku",
  "alat-lab": "Alat Lab",
  elektronik: "Elektronik",
  perlengkapan: "Kuliah",
  lainnya: "Lainnya",
};

export function isValidCampusEmail(email: string): boolean {
  const normalized = email.trim().toLowerCase();
  const basicEmailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return basicEmailPattern.test(normalized) && normalized.endsWith(".ac.id");
}

export function getTodayIsoDate(now: Date = new Date()): string {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function addDaysIsoDate(startIsoDate: string, days: number): string {
  const [y, m, d] = startIsoDate.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

export function validateBorrowDates(
  startDate: string,
  durationDays: number,
  maxDurationDays: number,
  todayIso: string = getTodayIsoDate(),
): string | null {
  if (!startDate) {
    return "Tanggal pinjam wajib dipilih.";
  }
  if (startDate < todayIso) {
    return "Tanggal pinjam tidak boleh di masa lampau.";
  }
  if (!Number.isInteger(durationDays) || durationDays < 1) {
    return "Durasi pinjam minimal 1 hari.";
  }
  if (durationDays > maxDurationDays) {
    return `Durasi melebihi batas maksimal pemilik (${maxDurationDays} hari).`;
  }
  return null;
}

export function formatDistance(meters: number): string {
  if (meters < 1000) {
    return `${meters}m`;
  }
  const km = meters / 1000;
  return `${km.toFixed(1).replace(/\.0$/, "")} km`;
}

export function formatShortIndoDate(isoDate: string): string {
  const [y, m, d] = isoDate.split("-").map(Number);
  if (!y || !m || !d) return isoDate;
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "Mei",
    "Jun",
    "Jul",
    "Agu",
    "Sep",
    "Okt",
    "Nov",
    "Des",
  ];
  return `${d} ${months[m - 1] ?? ""}`;
}

export function isDueTomorrowOrSoon(
  dueDateIso: string,
  todayIso: string = getTodayIsoDate(),
): boolean {
  const tomorrow = addDaysIsoDate(todayIso, 1);
  return dueDateIso <= tomorrow;
}

export function filterItems(
  items: ItemListing[],
  filter?: ItemFilter,
): ItemListing[] {
  const query = filter?.query?.trim().toLowerCase() ?? "";

  return items
    .filter((item) => {
      if (filter?.category && filter.category !== "all") {
        if (item.category !== filter.category) return false;
      }
      if (
        typeof filter?.maxDistanceMeters === "number" &&
        item.distanceMeters > filter.maxDistanceMeters
      ) {
        return false;
      }
      if (filter?.faculty && filter.faculty !== "all") {
        if (item.faculty !== filter.faculty) return false;
      }
      if (filter?.onlyAvailable && !item.isAvailable) {
        return false;
      }
      if (query) {
        const haystack =
          `${item.title} ${item.description} ${item.campusArea} ${item.faculty}`.toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    })
    .sort((a, b) => a.distanceMeters - b.distanceMeters);
}
