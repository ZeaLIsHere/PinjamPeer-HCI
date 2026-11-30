"use client";

import { useEffect, useId, useRef } from "react";
import { Star, X } from "lucide-react";
import { TrustBadge } from "@/components/common/TrustBadge";
import { PeerReview, UserProfile } from "@/types/domain";

interface OwnerReviewsDialogProps {
  open: boolean;
  owner: UserProfile;
  reviews: PeerReview[];
  getUserById: (id: string) => UserProfile | undefined;
  onClose: () => void;
}

export function OwnerReviewsDialog({
  open,
  owner,
  reviews,
  getUserById,
  onClose,
}: OwnerReviewsDialogProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-[400px] rounded-2xl border border-slate-200 bg-white p-5 shadow-xl"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-3">
          <div
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white"
            style={{ backgroundColor: owner.avatarColor }}
          >
            {owner.avatarInitials}
          </div>
          <div>
            <h1 id={titleId} className="text-base font-bold text-slate-900">
              {owner.name}
            </h1>
            <p className="text-xs text-slate-600">
              {owner.major} &apos;{owner.cohortYear.slice(-2)} • {owner.faculty}
            </p>
            <div className="mt-1">
              <TrustBadge verified={owner.verifiedCampus} />
            </div>
          </div>
        </div>
        <button
          type="button"
          aria-label="Tutup ulasan"
          onClick={onClose}
          className="flex h-10 w-10 items-center justify-center rounded-full text-slate-600 hover:bg-slate-100"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <div className="mt-4 flex items-center justify-between rounded-xl bg-slate-50 px-3.5 py-2.5 text-xs">
        <span className="inline-flex items-center gap-1 font-bold text-slate-900">
          <Star
            className="h-4 w-4 fill-amber-400 text-amber-500"
            aria-hidden="true"
          />
          {owner.ratingAvg.toFixed(1)} ({owner.reviewCount} ulasan)
        </span>
        <span className="font-semibold text-slate-600">
          {owner.completedLoansCount} transaksi selesai
        </span>
      </div>

      <div className="mt-4 max-h-60 space-y-2.5 overflow-y-auto">
        {reviews.length === 0 ? (
          <p className="rounded-xl bg-slate-50 p-3 text-center text-xs text-slate-600">
            Belum ada ulasan tertulis untuk mahasiswa ini.
          </p>
        ) : (
          reviews.map((rev) => {
            const reviewer = getUserById(rev.reviewerId);
            return (
              <article
                key={rev.id}
                className="rounded-xl border border-slate-200 p-3 text-xs"
              >
                <div className="flex items-center justify-between font-bold text-slate-900">
                  <span>{reviewer?.name ?? "Mahasiswa"}</span>
                  <span>⭐ {rev.overallRating}.0</span>
                </div>
                {rev.comment && (
                  <p className="mt-1 leading-relaxed text-slate-700">
                    {rev.comment}
                  </p>
                )}
              </article>
            );
          })
        )}
      </div>

      <div className="mt-4 flex justify-end">
        <button
          type="button"
          onClick={onClose}
          className="min-h-[44px] rounded-xl bg-slate-900 px-4 text-sm font-semibold text-white"
        >
          Tutup
        </button>
      </div>
    </dialog>
  );
}
