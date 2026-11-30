"use client";

import { FormEvent, Suspense, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Star } from "lucide-react";
import { MobileHeader } from "@/components/layout/MobileHeader";
import { useAppState } from "@/context/AppStateContext";

function StarSelector({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (score: number) => void;
}) {
  return (
    <div className="space-y-1.5">
      <p className="text-sm font-semibold text-slate-800">{label}</p>
      <div className="flex gap-1.5">
        {[1, 2, 3, 4, 5].map((score) => (
          <button
            key={score}
            type="button"
            aria-label={`${label}: ${score} bintang`}
            onClick={() => onChange(score)}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 hover:bg-amber-50"
          >
            <Star
              className={`h-6 w-6 ${
                score <= value
                  ? "fill-amber-400 text-amber-500"
                  : "text-slate-300"
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}

function LoanReviewInner() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const {
    getLoanById,
    getItemById,
    getUserById,
    currentUser,
    submitReview,
    isHydrated,
  } = useAppState();

  const [overallRating, setOverallRating] = useState(5);
  const [aspectRating, setAspectRating] = useState(5);
  const [communicationRating, setCommunicationRating] = useState(5);
  const [comment, setComment] = useState("");

  const loan = getLoanById(params.id);
  const item = loan ? getItemById(loan.itemId) : undefined;
  const isBorrower = currentUser?.id === loan?.borrowerId;
  const targetUserId = loan
    ? isBorrower
      ? loan.ownerId
      : loan.borrowerId
    : undefined;
  const targetUser = targetUserId ? getUserById(targetUserId) : undefined;

  if (!isHydrated) {
    return (
      <div className="flex flex-1 flex-col bg-white">
        <MobileHeader title="Rating & Review" backHref="/loans" />
        <div className="p-4 text-sm text-slate-600">Memuat halaman rating...</div>
      </div>
    );
  }

  if (!loan || !item || !targetUser) {
    return (
      <div className="flex flex-1 flex-col bg-white">
        <MobileHeader title="Rating & Review" backHref="/loans" />
        <div className="p-5 text-sm text-slate-600">
          Data peminjaman tidak ditemukan.
        </div>
      </div>
    );
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    submitReview({
      loanId: loan.id,
      targetUserId: targetUser.id,
      overallRating,
      conditionOrPunctualityRating: aspectRating,
      communicationRating,
      comment,
    });
    router.push(isBorrower ? "/loans" : "/my-items");
  };

  return (
    <div className="flex flex-1 flex-col bg-slate-50">
      <MobileHeader
        title="Rating & Review"
        backHref={isBorrower ? "/loans" : "/my-items"}
      />

      <main className="flex-1 p-4">
        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-2xl border border-slate-200 bg-white p-4"
        >
          <div className="border-b border-slate-200 pb-3">
            <p className="text-xs font-semibold text-teal-800">
              Ulasan Dua Arah PinjamPeer
            </p>
            <h2 className="mt-0.5 text-base font-bold text-slate-900">
              Beri penilaian untuk {targetUser.name}
            </h2>
            <p className="text-xs text-slate-600">Barang: {item.title}</p>
          </div>

          <StarSelector
            label="Pengalaman Keseluruhan"
            value={overallRating}
            onChange={setOverallRating}
          />

          <StarSelector
            label={
              isBorrower
                ? "Kondisi Barang Sesuai Deskripsi"
                : "Ketepatan Waktu Pengembalian"
            }
            value={aspectRating}
            onChange={setAspectRating}
          />

          <StarSelector
            label="Komunikasi & Respons"
            value={communicationRating}
            onChange={setCommunicationRating}
          />

          <div>
            <label
              htmlFor="review-comment"
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Ulasan Singkat (Opsional)
            </label>
            <textarea
              id="review-comment"
              name="comment"
              rows={3}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Ceritakan pengalamanmu agar membantu mahasiswa lain..."
              className="w-full rounded-xl border border-slate-300 p-3 text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="min-h-[48px] w-full rounded-xl bg-teal-700 px-4 text-sm font-bold text-white hover:bg-teal-800"
          >
            Kirim Rating & Selesaikan
          </button>
        </form>
      </main>
    </div>
  );
}

export default function LoanReviewPage() {
  return (
    <Suspense fallback={<div className="p-4 text-sm text-slate-600">Memuat halaman rating...</div>}>
      <LoanReviewInner />
    </Suspense>
  );
}
