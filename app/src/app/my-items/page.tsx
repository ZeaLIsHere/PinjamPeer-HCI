"use client";

import { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { MessageCircle, Pencil, Plus, Star, Trash2 } from "lucide-react";
import { ConfirmDialog } from "@/components/common/ConfirmDialog";
import { MeetupPickerDialog } from "@/components/common/MeetupPickerDialog";
import { StatusBadge } from "@/components/common/StatusBadge";
import { TrustBadge } from "@/components/common/TrustBadge";
import { BottomNav } from "@/components/layout/BottomNav";
import { MobileHeader } from "@/components/layout/MobileHeader";
import { useAppState } from "@/context/AppStateContext";
import { CATEGORY_LABELS, formatShortIndoDate } from "@/lib/validation";
import { BorrowLoan, ItemListing } from "@/types/domain";

function formatIssue(report: BorrowLoan["issueReport"]): string | null {
  if (!report) return null;
  if (typeof report === "string") return report;
  return `${report.category}: ${report.description}`;
}

function MyItemsInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const savedParam = searchParams.get("saved");

  const {
    currentUser,
    listItems,
    listIncomingForCurrentUser,
    getItemById,
    getUserById,
    toggleItemAvailability,
    deleteItem,
    updateLoanStatus,
    getOrCreateThread,
    sendMessage,
    isHydrated,
  } = useAppState();

  const [tab, setTab] = useState<"items" | "requests">("items");
  const [deleteTarget, setDeleteTarget] = useState<ItemListing | null>(null);
  const [approveTarget, setApproveTarget] = useState<BorrowLoan | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [dismissSavedBanner, setDismissSavedBanner] = useState(false);

  const myItems = useMemo(() => {
    if (!currentUser) return [];
    return listItems().filter((i) => i.ownerId === currentUser.id);
  }, [listItems, currentUser]);

  const incomingLoans = listIncomingForCurrentUser();

  const approveTargetItem = approveTarget
    ? getItemById(approveTarget.itemId)
    : undefined;
  const approveTargetBorrower = approveTarget
    ? getUserById(approveTarget.borrowerId)
    : undefined;

  const savedBannerText = !dismissSavedBanner
    ? savedParam === "created"
      ? "Barang berhasil dipublikasikan dan sudah terlihat oleh mahasiswa lain."
      : savedParam === "updated"
        ? "Perubahan detail barang berhasil disimpan."
        : null
    : null;

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    try {
      deleteItem(deleteTarget.id);
      setActionError(null);
    } catch (err) {
      setActionError(
        err instanceof Error ? err.message : "Gagal menghapus barang.",
      );
    } finally {
      setDeleteTarget(null);
    }
  };

  const handleConfirmApprove = (meetupPoint: string) => {
    if (!approveTarget) return;
    updateLoanStatus(approveTarget.id, "approved", { meetupPoint });
    const item = getItemById(approveTarget.itemId);
    const thread = getOrCreateThread(
      approveTarget.itemId,
      approveTarget.borrowerId,
      approveTarget.id,
    );
    sendMessage(
      thread.id,
      `Permintaan pinjam ${item?.title ?? "barang"} sudah saya setujui! Kita ketemuan di ${meetupPoint} ya.`,
    );
    setApproveTarget(null);
  };

  return (
    <div className="flex flex-1 flex-col bg-slate-50">
      <MobileHeader
        title="Barang Saya"
        rightSlot={
          <Link
            href="/my-items/new"
            className="inline-flex min-h-[40px] items-center gap-1 rounded-xl bg-teal-700 px-3 text-xs font-bold text-white hover:bg-teal-800"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Tambah</span>
          </Link>
        }
      />

      <div className="border-b border-slate-200 bg-white px-4 py-2.5">
        <div
          role="tablist"
          className="grid grid-cols-2 gap-1.5 rounded-xl bg-slate-100 p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === "items"}
            onClick={() => setTab("items")}
            className={`min-h-[40px] rounded-lg text-xs font-bold ${
              tab === "items"
                ? "bg-white text-teal-800 shadow-xs"
                : "text-slate-600"
            }`}
          >
            Daftar Barang ({myItems.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "requests"}
            onClick={() => setTab("requests")}
            className={`min-h-[40px] rounded-lg text-xs font-bold ${
              tab === "requests"
                ? "bg-white text-teal-800 shadow-xs"
                : "text-slate-600"
            }`}
          >
            Request Masuk ({incomingLoans.length})
          </button>
        </div>
      </div>

      <main className="flex-1 space-y-3 p-4">
        {savedBannerText && (
          <div
            role="status"
            aria-live="polite"
            className="flex items-center justify-between gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-semibold text-emerald-900"
          >
            <span>{savedBannerText}</span>
            <button
              type="button"
              onClick={() => setDismissSavedBanner(true)}
              className="shrink-0 font-bold text-emerald-800 underline"
            >
              Tutup
            </button>
          </div>
        )}

        {actionError && (
          <div
            role="alert"
            className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-800"
          >
            {actionError}
          </div>
        )}

        {!isHydrated ? (
          <p className="text-sm text-slate-600">Memuat barang...</p>
        ) : !currentUser ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center">
            <p className="text-sm font-semibold text-slate-800">
              Masuk untuk mengelola barang yang kamu pinjamkan
            </p>
            <Link
              href="/auth"
              className="mt-4 inline-flex min-h-[44px] items-center rounded-xl bg-teal-700 px-4 text-sm font-semibold text-white"
            >
              Masuk Sekarang
            </Link>
          </div>
        ) : tab === "items" ? (
          <>
            <Link
              href="/my-items/new"
              className="flex min-h-[52px] items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-teal-400 bg-teal-50/70 px-4 text-sm font-bold text-teal-900 hover:bg-teal-100/70"
            >
              <Plus className="h-5 w-5" aria-hidden="true" />
              <span>Tambah Barang untuk Dipinjamkan</span>
            </Link>

            {myItems.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center text-xs text-slate-600">
                Kamu belum menambahkan barang. Yuk bantu sesama mahasiswa dengan meminjamkan barang yang jarang dipakai!
              </div>
            ) : (
              myItems.map((item) => (
                <article
                  key={item.id}
                  className="space-y-3 rounded-2xl border border-slate-200 bg-white p-3.5"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={item.photos[0] || "/items/buku-hci.jpg"}
                      alt={item.title}
                      className="h-16 w-16 shrink-0 rounded-xl bg-slate-100 object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <Link
                        href={`/items/${item.id}`}
                        className="line-clamp-1 text-sm font-bold text-slate-900 hover:underline"
                      >
                        {item.title}
                      </Link>
                      <p className="text-xs text-slate-600">
                        {CATEGORY_LABELS[item.category]} • Kondisi:{" "}
                        {item.condition} • Maks. {item.maxDurationDays} hari
                      </p>
                      <p className="mt-0.5 text-[11px] text-slate-500">
                        {item.campusArea} • {item.faculty}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 border-t border-slate-100 pt-2.5">
                    <button
                      type="button"
                      onClick={() => toggleItemAvailability(item.id)}
                      className={`min-h-[42px] rounded-lg px-2.5 text-xs font-semibold ${
                        item.isAvailable
                          ? "bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200"
                          : "bg-slate-100 text-slate-700 ring-1 ring-slate-200"
                      }`}
                    >
                      {item.isAvailable
                        ? "Tersedia (Tap ubah)"
                        : "Nonaktif (Tap ubah)"}
                    </button>

                    <div className="flex items-center gap-1.5">
                      <Link
                        href={`/my-items/${item.id}/edit`}
                        className="inline-flex min-h-[42px] items-center gap-1 rounded-lg border border-slate-300 px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                      >
                        <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Edit</span>
                      </Link>
                      <button
                        type="button"
                        aria-label={`Hapus ${item.title}`}
                        onClick={() => {
                          setActionError(null);
                          setDeleteTarget(item);
                        }}
                        className="inline-flex min-h-[42px] items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-3 text-xs font-semibold text-rose-800 hover:bg-rose-100"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Hapus</span>
                      </button>
                    </div>
                  </div>
                </article>
              ))
            )}
          </>
        ) : incomingLoans.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center text-xs text-slate-600">
            Belum ada permintaan peminjaman masuk.
          </div>
        ) : (
          incomingLoans.map((loan) => {
            const item = getItemById(loan.itemId);
            const borrower = getUserById(loan.borrowerId);
            if (!item || !borrower) return null;
            const issueText = formatIssue(loan.issueReport);

            return (
              <article
                key={loan.id}
                className="space-y-3 rounded-2xl border border-slate-200 bg-white p-3.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-sm font-bold text-slate-900">
                      {item.title}
                    </p>
                    <p className="text-xs text-slate-600">
                      Jadwal: {formatShortIndoDate(loan.startDate)} –{" "}
                      {formatShortIndoDate(loan.dueDate)}
                    </p>
                  </div>
                  <StatusBadge status={loan.status} />
                </div>

                <div className="rounded-xl bg-slate-50 p-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold text-slate-900">
                        Peminjam: {borrower.name}
                      </p>
                      <p className="text-[11px] text-slate-600">
                        {borrower.major} • {borrower.faculty}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-0.5 text-xs font-bold text-slate-800">
                      <Star
                        className="h-3.5 w-3.5 fill-amber-400 text-amber-500"
                        aria-hidden="true"
                      />
                      {borrower.ratingAvg.toFixed(1)}
                    </span>
                  </div>
                  <div className="mt-1.5">
                    <TrustBadge verified={borrower.verifiedCampus} />
                  </div>
                  {loan.note && (
                    <p className="mt-2 text-xs text-slate-700">
                      Catatan: &ldquo;{loan.note}&rdquo;
                    </p>
                  )}
                  {loan.meetupPoint && (
                    <p className="mt-1 text-xs font-medium text-teal-800">
                      Titik temu: {loan.meetupPoint}
                    </p>
                  )}
                </div>

                {issueText && (
                  <div className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-900">
                    <strong>Laporan Peminjam:</strong> {issueText}
                  </div>
                )}

                {loan.status === "pending" && (
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => updateLoanStatus(loan.id, "rejected")}
                      className="min-h-[44px] flex-1 rounded-xl border border-rose-200 bg-rose-50 text-xs font-bold text-rose-800 hover:bg-rose-100"
                    >
                      Tolak
                    </button>
                    <button
                      type="button"
                      onClick={() => setApproveTarget(loan)}
                      className="min-h-[44px] flex-[1.5] rounded-xl bg-teal-700 text-xs font-bold text-white hover:bg-teal-800"
                    >
                      Setujui Peminjaman
                    </button>
                  </div>
                )}

                {loan.status === "approved" && (
                  <button
                    type="button"
                    onClick={() => updateLoanStatus(loan.id, "active")}
                    className="min-h-[44px] w-full rounded-xl bg-sky-600 text-xs font-bold text-white hover:bg-sky-700"
                  >
                    Tandai Barang Sudah Diserahkan
                  </button>
                )}

                {(loan.status === "active" ||
                  loan.status === "return_pending") && (
                  <button
                    type="button"
                    onClick={() => updateLoanStatus(loan.id, "completed")}
                    className="min-h-[44px] w-full rounded-xl bg-emerald-600 text-xs font-bold text-white hover:bg-emerald-700"
                  >
                    Konfirmasi Barang Sudah Kembali
                  </button>
                )}

                {loan.status === "completed" && !loan.ownerReviewed && (
                  <Link
                    href={`/loans/${loan.id}/review`}
                    className="flex min-h-[44px] w-full items-center justify-center rounded-xl bg-amber-500 text-xs font-bold text-white hover:bg-amber-600"
                  >
                    Beri Rating ke Peminjam
                  </Link>
                )}

                {loan.status === "completed" && loan.ownerReviewed && (
                  <p className="text-xs font-semibold text-emerald-700">
                    ✓ Ulasan untuk peminjam sudah dikirim.
                  </p>
                )}

                <button
                  type="button"
                  onClick={() => {
                    const thread = getOrCreateThread(
                      item.id,
                      borrower.id,
                      loan.id,
                    );
                    router.push(`/chat/${thread.id}`);
                  }}
                  className="flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-xl border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Chat Peminjam</span>
                </button>
              </article>
            );
          })
        )}
      </main>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Hapus Barang?"
        description={`Hapus "${deleteTarget?.title ?? ""}" dari daftar barang yang dipinjamkan?`}
        confirmLabel="Ya, Hapus"
        confirmVariant="danger"
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />

      <MeetupPickerDialog
        open={Boolean(approveTarget)}
        itemTitle={approveTargetItem?.title ?? "Barang"}
        borrowerName={approveTargetBorrower?.name ?? "Peminjam"}
        onConfirm={handleConfirmApprove}
        onCancel={() => setApproveTarget(null)}
      />

      <BottomNav />
    </div>
  );
}

export default function MyItemsPage() {
  return (
    <Suspense
      fallback={
        <div className="p-4 text-sm text-slate-600">Memuat barang saya...</div>
      }
    >
      <MyItemsInner />
    </Suspense>
  );
}
