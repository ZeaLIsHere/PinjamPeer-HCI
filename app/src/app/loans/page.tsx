"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CheckCircle2, Flag, MapPin, MessageCircle, Star } from "lucide-react";
import { CampusMeetupMap } from "@/components/common/CampusMeetupMap";
import { ConfirmDialog } from "@/components/common/ConfirmDialog";
import { IssueReportDialog } from "@/components/common/IssueReportDialog";
import { StatusBadge } from "@/components/common/StatusBadge";
import { BottomNav } from "@/components/layout/BottomNav";
import { MobileHeader } from "@/components/layout/MobileHeader";
import { useAppState } from "@/context/AppStateContext";
import { formatShortIndoDate, isDueTomorrowOrSoon } from "@/lib/validation";
import { BorrowLoan, IssueReportDetail } from "@/types/domain";

type LoanTab = "active" | "pending" | "completed";

function formatIssueSummary(report: BorrowLoan["issueReport"]): string | null {
  if (!report) return null;
  if (typeof report === "string") return report;
  return `${report.category}: ${report.description}`;
}

export default function LoansPage() {
  const router = useRouter();
  const {
    currentUser,
    listLoansForCurrentUser,
    getItemById,
    getUserById,
    updateLoanStatus,
    getOrCreateThread,
    isHydrated,
  } = useAppState();

  const [tab, setTab] = useState<LoanTab>("active");
  const [returnTarget, setReturnTarget] = useState<BorrowLoan | null>(null);
  const [cancelTarget, setCancelTarget] = useState<BorrowLoan | null>(null);
  const [reportTarget, setReportTarget] = useState<BorrowLoan | null>(null);
  const [openMapLoanId, setOpenMapLoanId] = useState<string | null>(null);
  const [feedbackBanner, setFeedbackBanner] = useState<string | null>(null);

  const allLoans = listLoansForCurrentUser();

  const grouped = useMemo(() => {
    return {
      active: allLoans.filter(
        (l) =>
          l.status === "active" ||
          l.status === "approved" ||
          l.status === "return_pending",
      ),
      pending: allLoans.filter((l) => l.status === "pending"),
      completed: allLoans.filter(
        (l) =>
          l.status === "completed" ||
          l.status === "rejected" ||
          l.status === "cancelled",
      ),
    };
  }, [allLoans]);

  const visibleLoans = grouped[tab];

  const pendingReturnIds = useMemo(
    () =>
      grouped.active
        .filter((l) => l.status === "return_pending")
        .map((l) => l.id),
    [grouped.active],
  );

  useEffect(() => {
    if (pendingReturnIds.length === 0) return;
    const timer = setTimeout(() => {
      pendingReturnIds.forEach((id) => {
        updateLoanStatus(id, "completed");
      });
      setTab("completed");
      setFeedbackBanner(
        "Pemilik telah mengonfirmasi pengembalian barang! Silakan beri rating & ulasan.",
      );
    }, 1500);
    return () => clearTimeout(timer);
  }, [pendingReturnIds, updateLoanStatus]);

  const handleConfirmReturnByBorrower = () => {
    if (!returnTarget) return;
    updateLoanStatus(returnTarget.id, "return_pending");
    setReturnTarget(null);
    setFeedbackBanner(
      "Pengembalian ditandai! Menunggu konfirmasi penerimaan dari pemilik.",
    );
  };

  const handleCancelPending = () => {
    if (!cancelTarget) return;
    updateLoanStatus(cancelTarget.id, "cancelled");
    setCancelTarget(null);
  };

  const handleSubmitReport = (report: IssueReportDetail) => {
    if (!reportTarget) return;
    updateLoanStatus(reportTarget.id, reportTarget.status, {
      issueReport: report,
    });
    setReportTarget(null);
    setFeedbackBanner(
      "Laporan kendala berhasil dikirim dan tercatat pada transaksi ini.",
    );
  };

  const reportTargetItem = reportTarget
    ? getItemById(reportTarget.itemId)
    : undefined;

  return (
    <div className="flex flex-1 flex-col bg-slate-50">
      <MobileHeader title="Peminjaman Saya" />

      <div className="border-b border-slate-200 bg-white px-4 py-2.5">
        <div
          role="tablist"
          className="grid grid-cols-3 gap-1.5 rounded-xl bg-slate-100 p-1"
        >
          {(
            [
              { key: "active", label: `Aktif (${grouped.active.length})` },
              { key: "pending", label: `Menunggu (${grouped.pending.length})` },
              { key: "completed", label: `Selesai (${grouped.completed.length})` },
            ] as const
          ).map((item) => (
            <button
              key={item.key}
              type="button"
              role="tab"
              aria-selected={tab === item.key}
              onClick={() => setTab(item.key)}
              className={`min-h-[38px] rounded-lg px-2 text-xs font-bold transition-colors ${
                tab === item.key
                  ? "bg-white text-teal-800 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <main className="flex-1 space-y-3 p-4">
        {feedbackBanner && (
          <div
            role="status"
            aria-live="polite"
            className="flex items-center justify-between gap-2 rounded-xl border border-teal-200 bg-teal-50 px-3.5 py-2.5 text-xs font-semibold text-teal-900"
          >
            <span>{feedbackBanner}</span>
            <button
              type="button"
              onClick={() => setFeedbackBanner(null)}
              className="shrink-0 font-bold text-teal-800 underline"
            >
              Tutup
            </button>
          </div>
        )}

        {!isHydrated ? (
          <p className="text-sm text-slate-600">Memuat riwayat peminjaman...</p>
        ) : !currentUser ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center">
            <p className="text-sm font-semibold text-slate-800">
              Silakan masuk untuk melihat peminjamanmu
            </p>
            <Link
              href="/auth"
              className="mt-3 inline-flex min-h-[44px] items-center rounded-xl bg-teal-700 px-4 text-sm font-semibold text-white"
            >
              Masuk Kampus
            </Link>
          </div>
        ) : visibleLoans.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-center">
            <p className="text-sm font-bold text-slate-800">
              Belum ada peminjaman di tab ini
            </p>
            <p className="mt-1 text-xs text-slate-600">
              Cari barang kampus yang kamu butuhkan di Beranda.
            </p>
            <Link
              href="/"
              className="mt-4 inline-flex min-h-[44px] items-center rounded-xl bg-teal-700 px-4 text-xs font-semibold text-white"
            >
              Cari Barang
            </Link>
          </div>
        ) : (
          visibleLoans.map((loan) => {
            const item = getItemById(loan.itemId);
            const owner = getUserById(loan.ownerId);
            if (!item || !owner) return null;
            const dueSoon =
              isHydrated &&
              loan.status === "active" &&
              isDueTomorrowOrSoon(loan.dueDate);
            const issueText = formatIssueSummary(loan.issueReport);
            const mapOpen = openMapLoanId === loan.id;

            return (
              <article
                key={loan.id}
                className="space-y-3 rounded-2xl border border-slate-200 bg-white p-3.5"
              >
                <div className="flex gap-3">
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
                    <p className="mt-0.5 text-xs text-slate-600">
                      Pemilik: {owner.name}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-600">
                      Pinjam: {formatShortIndoDate(loan.startDate)} –{" "}
                      {formatShortIndoDate(loan.dueDate)}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <StatusBadge status={loan.status} dueSoon={dueSoon} />
                  {loan.meetupPoint && (
                    <button
                      type="button"
                      onClick={() =>
                        setOpenMapLoanId(mapOpen ? null : loan.id)
                      }
                      className="inline-flex min-h-[36px] items-center gap-1 rounded-lg px-2 text-xs font-semibold text-teal-700 hover:bg-teal-50"
                    >
                      <MapPin className="h-3 w-3" aria-hidden="true" />
                      <span>{loan.meetupPoint}</span>
                    </button>
                  )}
                </div>

                {mapOpen && loan.meetupPoint && (
                  <CampusMeetupMap selectedLabel={loan.meetupPoint} compact />
                )}

                {issueText && (
                  <div className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-900">
                    <strong>Laporan Kendala:</strong> {issueText}
                  </div>
                )}

                {(loan.status === "active" ||
                  loan.status === "approved" ||
                  loan.status === "return_pending") && (
                  <div className="space-y-2 pt-1">
                    {loan.status === "approved" && (
                      <button
                        type="button"
                        onClick={() => updateLoanStatus(loan.id, "active")}
                        className="flex min-h-[44px] w-full items-center justify-center rounded-xl bg-sky-600 px-4 text-sm font-bold text-white hover:bg-sky-700"
                      >
                        Barang Sudah Saya Terima
                      </button>
                    )}

                    {loan.status === "active" && (
                      <button
                        type="button"
                        onClick={() => setReturnTarget(loan)}
                        className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 text-sm font-bold text-white shadow-xs hover:bg-emerald-700"
                      >
                        <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                        <span>Konfirmasi Pengembalian</span>
                      </button>
                    )}

                    {loan.status === "return_pending" && (
                      <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 p-3">
                        <p className="text-xs font-medium text-indigo-900">
                          Barang sudah ditandai kembali. Menunggu {owner.name}{" "}
                          mengonfirmasi penerimaan barang...
                        </p>
                      </div>
                    )}

                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          const thread = getOrCreateThread(
                            item.id,
                            owner.id,
                            loan.id,
                          );
                          router.push(`/chat/${thread.id}`);
                        }}
                        className="flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Chat Pemilik</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setReportTarget(loan)}
                        className="flex min-h-[40px] items-center justify-center gap-1 rounded-xl border border-slate-200 px-3 text-xs font-medium text-slate-700 hover:bg-slate-50"
                      >
                        <Flag className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Lapor</span>
                      </button>
                    </div>
                  </div>
                )}

                {loan.status === "pending" && (
                  <div className="space-y-2 pt-1">
                    <p className="text-xs text-slate-600">
                      Sepakati lokasi &amp; jam pertemuan di chat agar pemilik dapat langsung menyetujui peminjaman.
                    </p>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => setCancelTarget(loan)}
                        className="min-h-[44px] flex-1 rounded-xl border border-rose-200 bg-rose-50 px-3 text-xs font-bold text-rose-800 hover:bg-rose-100"
                      >
                        Batalkan Request
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          const thread = getOrCreateThread(
                            item.id,
                            owner.id,
                            loan.id,
                          );
                          router.push(`/chat/${thread.id}`);
                        }}
                        className="flex min-h-[44px] flex-[1.4] items-center justify-center gap-1.5 rounded-xl bg-teal-700 px-3 text-xs font-bold text-white hover:bg-teal-800"
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Chat &amp; Atur Pertemuan</span>
                      </button>
                    </div>
                  </div>
                )}

                {loan.status === "completed" && !loan.borrowerReviewed && (
                  <Link
                    href={`/loans/${loan.id}/review`}
                    className="flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl bg-amber-500 px-4 text-sm font-bold text-white hover:bg-amber-600"
                  >
                    <Star className="h-4 w-4 fill-white" aria-hidden="true" />
                    <span>Beri Rating & Review</span>
                  </Link>
                )}

                {loan.status === "completed" && loan.borrowerReviewed && (
                  <p className="text-xs font-semibold text-emerald-700">
                    ✓ Ulasan sudah dikirim. Terima kasih!
                  </p>
                )}
              </article>
            );
          })
        )}
      </main>

      <ConfirmDialog
        open={Boolean(returnTarget)}
        title="Konfirmasi Pengembalian Barang"
        description="Pastikan barang sudah diserahkan kembali ke pemilik. Status akan menjadi Menunggu Konfirmasi Pemilik."
        confirmLabel="Ya, Tandai Dikembalikan"
        onConfirm={handleConfirmReturnByBorrower}
        onCancel={() => setReturnTarget(null)}
      />

      <ConfirmDialog
        open={Boolean(cancelTarget)}
        title="Batalkan Permintaan Pinjam?"
        description="Permintaan yang dibatalkan tidak akan diteruskan ke pemilik barang."
        confirmLabel="Ya, Batalkan"
        confirmVariant="danger"
        onConfirm={handleCancelPending}
        onCancel={() => setCancelTarget(null)}
      />

      <IssueReportDialog
        open={Boolean(reportTarget)}
        itemTitle={reportTargetItem?.title ?? "Barang Pinjaman"}
        onSubmit={handleSubmitReport}
        onCancel={() => setReportTarget(null)}
      />

      <BottomNav />
    </div>
  );
}
