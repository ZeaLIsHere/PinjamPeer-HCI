"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Award,
  HelpCircle,
  LogOut,
  RotateCcw,
  Sparkles,
  Star,
  Users,
} from "lucide-react";
import { ConfirmDialog } from "@/components/common/ConfirmDialog";
import { TrustBadge } from "@/components/common/TrustBadge";
import { BottomNav } from "@/components/layout/BottomNav";
import { MobileHeader } from "@/components/layout/MobileHeader";
import { useAppState } from "@/context/AppStateContext";

export default function ProfilePage() {
  const router = useRouter();
  const {
    currentUser,
    snapshot,
    listReviewsForUser,
    getUserById,
    switchDemoUser,
    resetDemoData,
    logout,
    isHydrated,
  } = useAppState();

  const [resetOpen, setResetOpen] = useState(false);
  const reviews = currentUser ? listReviewsForUser(currentUser.id) : [];

  return (
    <div className="flex flex-1 flex-col bg-slate-50">
      <MobileHeader title="Profil Saya" />

      <main className="flex-1 space-y-4 p-4">
        {!isHydrated ? (
          <p className="text-sm text-slate-600">Memuat profil...</p>
        ) : !currentUser ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center">
            <p className="text-sm font-bold text-slate-900">
              Belum Masuk Akun Kampus
            </p>
            <p className="mt-1 text-xs text-slate-600">
              Masuk dengan email .ac.id atau gunakan akun demo untuk mencoba PinjamPeer.
            </p>
            <Link
              href="/auth"
              className="mt-4 inline-flex min-h-[46px] items-center rounded-xl bg-teal-700 px-5 text-sm font-bold text-white"
            >
              Masuk / Daftar
            </Link>
          </div>
        ) : (
          <>
            <section className="rounded-2xl border border-slate-200 bg-white p-4">
              <div className="flex items-center gap-3.5">
                <div
                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-lg font-bold text-white"
                  style={{ backgroundColor: currentUser.avatarColor }}
                >
                  {currentUser.avatarInitials}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h2 className="truncate text-base font-bold text-slate-900">
                      {currentUser.name}
                    </h2>
                  </div>
                  <p className="truncate text-xs text-slate-600">
                    {currentUser.email}
                  </p>
                  <p className="text-xs text-slate-600">
                    {currentUser.major} &apos;{currentUser.cohortYear.slice(-2)}{" "}
                    • {currentUser.faculty}
                  </p>
                  <div className="mt-1">
                    <TrustBadge verified={currentUser.verifiedCampus} />
                  </div>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2 rounded-xl bg-slate-50 p-3 text-center">
                <div>
                  <div className="inline-flex items-center gap-1 text-sm font-bold text-slate-900">
                    <Star
                      className="h-4 w-4 fill-amber-400 text-amber-500"
                      aria-hidden="true"
                    />
                    <span>{currentUser.ratingAvg.toFixed(1)}</span>
                  </div>
                  <p className="text-[11px] text-slate-600">Rating</p>
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-900">
                    {currentUser.reviewCount}
                  </div>
                  <p className="text-[11px] text-slate-600">Ulasan</p>
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-900">
                    {currentUser.completedLoansCount}
                  </div>
                  <p className="text-[11px] text-slate-600">Transaksi</p>
                </div>
              </div>

              {currentUser.badges.length > 0 && (
                <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3">
                  <span className="text-xs text-slate-500">Pencapaian</span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-900 ring-1 ring-amber-200">
                    <Award className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" />
                    {currentUser.badges[0]}
                  </span>
                </div>
              )}
            </section>

            {reviews.length > 0 && (
              <section className="rounded-2xl border border-slate-200 bg-white p-4">
                <h3 className="text-sm font-bold text-slate-900">
                  Ulasan Terbaru
                </h3>
                <ul className="mt-2.5 space-y-2.5">
                  {reviews.slice(0, 3).map((rev) => {
                    const reviewer = getUserById(rev.reviewerId);
                    return (
                      <li
                        key={rev.id}
                        className="rounded-xl bg-slate-50 p-3 text-xs"
                      >
                        <div className="flex items-center justify-between font-bold text-slate-900">
                          <span>{reviewer?.name ?? "Mahasiswa"}</span>
                          <span>⭐ {rev.overallRating}.0</span>
                        </div>
                        {rev.comment && (
                          <p className="mt-1 text-slate-700">{rev.comment}</p>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </section>
            )}

            <section className="rounded-2xl border border-slate-200 bg-white p-4">
              <h3 className="flex items-center gap-1.5 text-sm font-bold text-slate-900">
                <HelpCircle className="h-4 w-4 text-teal-700" aria-hidden="true" />
                <span>Panduan & Bantuan</span>
              </h3>
              <div className="mt-2 space-y-2 text-xs text-slate-700">
                <details className="rounded-xl bg-slate-50 p-3">
                  <summary className="cursor-pointer font-semibold text-slate-900">
                    Bagaimana cara meminjam barang?
                  </summary>
                  <p className="mt-1.5 leading-relaxed">
                    Cari barang di Beranda, buka detailnya, lalu tekan &ldquo;Ajukan Pinjam&rdquo;. Setelah pemilik menyetujui, koordinasikan serah terima melalui Chat.
                  </p>
                </details>
                <details className="rounded-xl bg-slate-50 p-3">
                  <summary className="cursor-pointer font-semibold text-slate-900">
                    Bagaimana jaminan keamanannya?
                  </summary>
                  <p className="mt-1.5 leading-relaxed">
                    Semua akun menggunakan email kampus (.ac.id) terverifikasi dan sistem rating dua arah antara peminjam dan pemilik barang.
                  </p>
                </details>
              </div>
              <Link
                href="/onboarding"
                className="mt-3 inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold text-teal-700 hover:underline"
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Lihat Pengenalan Aplikasi (Onboarding)</span>
              </Link>
            </section>

            <section className="rounded-2xl border border-teal-200 bg-teal-50/50 p-4">
              <h3 className="flex items-center gap-1.5 text-sm font-bold text-teal-900">
                <Users className="h-4 w-4 text-teal-700" aria-hidden="true" />
                <span>Mode Demo & Usability Testing</span>
              </h3>
              <p className="mt-1 text-xs text-teal-800">
                Ganti akun untuk menguji alur peminjam (Andi) dan pemilik barang (Siti) secara langsung.
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {snapshot.users.slice(0, 2).map((u) => (
                  <button
                    key={u.id}
                    type="button"
                    onClick={() => switchDemoUser(u.id)}
                    className={`min-h-[42px] rounded-xl px-3 text-xs font-bold ${
                      currentUser.id === u.id
                        ? "bg-teal-700 text-white"
                        : "border border-teal-300 bg-white text-teal-900"
                    }`}
                  >
                    {u.name.split(" ")[0]} ({u.id === "user-andi" ? "Peminjam" : "Pemilik"})
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setResetOpen(true)}
                className="mt-2.5 flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset Data Demo Awal</span>
              </button>
            </section>

            <button
              type="button"
              onClick={() => {
                logout();
                router.push("/auth");
              }}
              className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl border border-rose-200 bg-white text-sm font-semibold text-rose-700 hover:bg-rose-50"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              <span>Keluar & Masuk Akun Lain</span>
            </button>
          </>
        )}
      </main>

      <ConfirmDialog
        open={resetOpen}
        title="Reset Data Demo?"
        description="Seluruh transaksi, barang baru, dan chat uji coba akan dikembalikan ke kondisi skenario awal."
        confirmLabel="Ya, Reset Data"
        confirmVariant="danger"
        onConfirm={() => {
          resetDemoData();
          setResetOpen(false);
        }}
        onCancel={() => setResetOpen(false)}
      />

      <BottomNav />
    </div>
  );
}
