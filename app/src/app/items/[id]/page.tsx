"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  CalendarClock,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Star,
} from "lucide-react";
import { CampusMeetupMap } from "@/components/common/CampusMeetupMap";
import { TrustBadge } from "@/components/common/TrustBadge";
import { ItemCard } from "@/components/items/ItemCard";
import { OwnerReviewsDialog } from "@/components/items/OwnerReviewsDialog";
import { MobileHeader } from "@/components/layout/MobileHeader";
import { useAppState } from "@/context/AppStateContext";
import { CATEGORY_LABELS, formatDistance } from "@/lib/validation";

function ItemDetailInner() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const {
    getItemById,
    getUserById,
    listItems,
    listReviewsForUser,
    currentUser,
    getOrCreateThread,
    isHydrated,
  } = useAppState();

  const [photoIndex, setPhotoIndex] = useState(0);
  const [reviewsOpen, setReviewsOpen] = useState(false);
  const [showMap, setShowMap] = useState(false);
  const item = getItemById(params.id);
  const owner = item ? getUserById(item.ownerId) : undefined;

  if (!isHydrated) {
    return (
      <div className="flex flex-1 flex-col bg-white">
        <MobileHeader title="Detail Barang" backHref="/" />
        <div className="p-5 text-sm text-slate-600">Memuat detail barang...</div>
      </div>
    );
  }

  if (!item || !owner) {
    return (
      <div className="flex flex-1 flex-col bg-white">
        <MobileHeader title="Barang Tidak Ditemukan" backHref="/" />
        <div className="p-6 text-center">
          <p className="text-sm font-semibold text-slate-800">
            Barang yang kamu cari tidak tersedia atau telah dihapus.
          </p>
          <Link
            href="/"
            className="mt-4 inline-flex min-h-[44px] items-center rounded-xl bg-teal-700 px-4 text-sm font-semibold text-white"
          >
            Kembali ke Beranda
          </Link>
        </div>
      </div>
    );
  }

  const isOwnItem = currentUser?.id === item.ownerId;
  const similarItems = listItems({ category: item.category, onlyAvailable: true })
    .filter((candidate) => candidate.id !== item.id)
    .slice(0, 2);

  const handleOpenChat = () => {
    if (!currentUser) {
      router.push("/auth");
      return;
    }
    const thread = getOrCreateThread(item.id, owner.id);
    router.push(`/chat/${thread.id}`);
  };

  return (
    <div className="flex flex-1 flex-col bg-white">
      <MobileHeader title="Detail Barang" backHref="/" />

      <main className="flex-1 space-y-5 pb-28">
        <div className="relative bg-slate-100">
          <div className="aspect-[4/3] w-full overflow-hidden">
            <img
              src={item.photos[photoIndex] || item.photos[0] || "/items/buku-hci.svg"}
              alt={item.title}
              className="h-full w-full object-cover"
            />
          </div>
          {item.photos.length > 1 && (
            <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5 rounded-full bg-slate-900/50 px-2.5 py-1">
              {item.photos.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={`Foto ${idx + 1}`}
                  onClick={() => setPhotoIndex(idx)}
                  className={`h-2 rounded-full transition-all ${
                    idx === photoIndex ? "w-5 bg-white" : "w-2 bg-white/60"
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        <div className="space-y-4 px-4">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-wide text-teal-800">
                {CATEGORY_LABELS[item.category]}
              </span>
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                  item.isAvailable
                    ? "bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200"
                    : "bg-rose-50 text-rose-800 ring-1 ring-rose-200"
                }`}
              >
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                {item.isAvailable ? "Tersedia Sekarang" : "Sedang Dipinjam"}
              </span>
            </div>

            <h2 className="mt-2 text-lg font-bold leading-snug text-slate-900">
              {item.title}
            </h2>

            <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-slate-600">
              <span className="inline-flex items-center gap-1 font-medium text-slate-700">
                <MapPin className="h-4 w-4 text-teal-700" aria-hidden="true" />
                {formatDistance(item.distanceMeters)} • {item.campusArea}
              </span>
              <span className="inline-flex items-center gap-1 font-medium text-slate-700">
                <CalendarClock className="h-4 w-4 text-teal-700" aria-hidden="true" />
                Maks. pinjam {item.maxDurationDays} hari
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setReviewsOpen(true)}
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 p-3.5 text-left transition-colors hover:bg-slate-100/80"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white"
                  style={{ backgroundColor: owner.avatarColor }}
                >
                  {owner.avatarInitials}
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-900">
                    {owner.name}
                  </div>
                  <div className="text-xs text-slate-600">
                    {owner.major} &apos;{owner.cohortYear.slice(-2)} •{" "}
                    {owner.faculty}
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="inline-flex items-center gap-1 text-sm font-bold text-slate-900">
                  <Star
                    className="h-4 w-4 fill-amber-400 text-amber-500"
                    aria-hidden="true"
                  />
                  <span>{owner.ratingAvg.toFixed(1)}</span>
                </div>
                <div className="text-[11px] font-semibold text-teal-700">
                  Lihat {owner.reviewCount} ulasan →
                </div>
              </div>
            </div>
            <div className="mt-2 border-t border-slate-200/70 pt-2">
              <TrustBadge verified={owner.verifiedCampus} />
            </div>
          </button>

          <div>
            <button
              type="button"
              onClick={() => setShowMap((prev) => !prev)}
              className="inline-flex min-h-[38px] items-center gap-1.5 text-xs font-semibold text-teal-700 hover:underline"
            >
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {showMap
                  ? "Sembunyikan Peta Area Kampus"
                  : `Lihat Perkiraan Titik Lokasi (${item.campusArea})`}
              </span>
            </button>
            {showMap && (
              <div className="mt-2">
                <CampusMeetupMap selectedLabel={item.campusArea} compact />
              </div>
            )}
          </div>

          <section className="space-y-1.5">
            <h3 className="text-sm font-bold text-slate-900">
              Kondisi & Deskripsi
            </h3>
            <p className="text-xs font-semibold text-teal-800">
              Kondisi: {item.condition}
            </p>
            <p className="text-sm leading-relaxed text-slate-700">
              {item.description}
            </p>
          </section>

          {!item.isAvailable && similarItems.length > 0 && (
            <section className="rounded-2xl border border-amber-200 bg-amber-50/60 p-3.5">
              <p className="text-xs font-bold text-amber-900">
                Barang ini sedang dipinjam orang lain. Alternatif serupa yang tersedia:
              </p>
              <div className="mt-2.5 grid grid-cols-2 gap-2.5">
                {similarItems.map((alt) => (
                  <ItemCard
                    key={alt.id}
                    item={alt}
                    owner={getUserById(alt.ownerId)}
                  />
                ))}
              </div>
            </section>
          )}
        </div>
      </main>

      <div className="fixed bottom-0 left-1/2 z-30 flex w-full max-w-[430px] -translate-x-1/2 gap-2.5 border-t border-slate-200 bg-white px-4 py-3">
        {!isOwnItem ? (
          <>
            <button
              type="button"
              onClick={handleOpenChat}
              className="flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-3 text-sm font-semibold text-slate-800 hover:bg-slate-50"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Chat Pemilik</span>
            </button>
            {item.isAvailable ? (
              <Link
                href={`/items/${item.id}/request`}
                className="flex min-h-[48px] flex-[1.4] items-center justify-center rounded-xl bg-teal-700 px-4 text-sm font-bold text-white hover:bg-teal-800"
              >
                Ajukan Pinjam
              </Link>
            ) : (
              <button
                type="button"
                disabled
                className="flex min-h-[48px] flex-[1.4] items-center justify-center rounded-xl bg-slate-200 px-4 text-sm font-bold text-slate-500"
              >
                Sedang Dipinjam
              </button>
            )}
          </>
        ) : (
          <Link
            href="/my-items"
            className="flex min-h-[48px] w-full items-center justify-center rounded-xl bg-slate-900 px-4 text-sm font-bold text-white"
          >
            Kelola di Barang Saya
          </Link>
        )}
      </div>

      <OwnerReviewsDialog
        open={reviewsOpen}
        owner={owner}
        reviews={listReviewsForUser(owner.id)}
        getUserById={getUserById}
        onClose={() => setReviewsOpen(false)}
      />
    </div>
  );
}

export default function ItemDetailPage() {
  return (
    <Suspense fallback={<div className="p-4 text-sm text-slate-600">Memuat detail barang...</div>}>
      <ItemDetailInner />
    </Suspense>
  );
}
