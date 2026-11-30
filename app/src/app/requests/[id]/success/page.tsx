"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { CheckCircle2, Clock, MessageCircle } from "lucide-react";
import { useAppState } from "@/context/AppStateContext";
import { formatShortIndoDate } from "@/lib/validation";

function RequestSuccessInner() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { getLoanById, getItemById, getUserById, getOrCreateThread, isHydrated } =
    useAppState();

  const loan = getLoanById(params.id);
  const item = loan ? getItemById(loan.itemId) : undefined;
  const owner = loan ? getUserById(loan.ownerId) : undefined;

  if (!isHydrated) {
    return (
      <main className="flex flex-1 items-center justify-center bg-white p-6 text-sm text-slate-600">
        Menyiapkan konfirmasi...
      </main>
    );
  }

  if (!loan || !item || !owner) {
    return (
      <main className="flex flex-1 flex-col items-center justify-center bg-white p-6 text-center">
        <p className="text-sm font-semibold text-slate-800">
          Permintaan peminjaman tidak ditemukan.
        </p>
        <Link
          href="/loans"
          className="mt-4 inline-flex min-h-[44px] items-center rounded-xl bg-teal-700 px-4 text-sm font-semibold text-white"
        >
          Lihat Pinjaman Saya
        </Link>
      </main>
    );
  }

  const handleChatOwner = () => {
    const thread = getOrCreateThread(item.id, owner.id, loan.id);
    router.push(`/chat/${thread.id}`);
  };

  return (
    <main className="flex flex-1 flex-col justify-between bg-white px-6 py-10">
      <div className="my-auto flex flex-col items-center text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-emerald-50 ring-8 ring-emerald-50/60">
          <CheckCircle2
            className="h-12 w-12 text-emerald-600"
            aria-hidden="true"
          />
        </div>

        <h1 className="mt-5 text-xl font-bold text-slate-900">
          Request Pinjam Terkirim!
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Permintaanmu sudah diteruskan ke <strong>{owner.name}</strong>.
          Sepakati lokasi &amp; jam pertemuan di chat agar langsung disetujui.
        </p>

        <div className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3.5 py-1.5 text-xs font-bold text-amber-800 ring-1 ring-amber-200">
          <Clock className="h-4 w-4" aria-hidden="true" />
          <span>Status: Menunggu Konfirmasi Pemilik</span>
        </div>

        <div className="mt-6 w-full rounded-2xl border border-slate-200 bg-slate-50 p-4 text-left text-sm">
          <p className="font-bold text-slate-900">{item.title}</p>
          <p className="mt-1 text-xs text-slate-600">
            Jadwal: {formatShortIndoDate(loan.startDate)} –{" "}
            {formatShortIndoDate(loan.dueDate)} ({loan.durationDays} hari)
          </p>
          {loan.note && (
            <p className="mt-2 rounded-lg bg-white p-2.5 text-xs text-slate-700 ring-1 ring-slate-200">
              Catatan: &ldquo;{loan.note}&rdquo;
            </p>
          )}
        </div>
      </div>

      <div className="space-y-2.5 pt-6">
        <button
          type="button"
          onClick={handleChatOwner}
          className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-teal-700 px-4 text-sm font-bold text-white hover:bg-teal-800"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>Lanjut ke Chat untuk Atur Pertemuan</span>
        </button>
        <Link
          href="/loans"
          className="flex min-h-[48px] w-full items-center justify-center rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-800 hover:bg-slate-50"
        >
          Lihat Status di Pinjaman Saya
        </Link>
        <Link
          href="/"
          className="flex min-h-[44px] w-full items-center justify-center text-xs font-semibold text-slate-600 hover:text-slate-900"
        >
          Kembali ke Beranda
        </Link>
      </div>
    </main>
  );
}

export default function RequestSuccessPage() {
  return (
    <Suspense fallback={<div className="p-6 text-sm text-slate-600">Menyiapkan konfirmasi...</div>}>
      <RequestSuccessInner />
    </Suspense>
  );
}
