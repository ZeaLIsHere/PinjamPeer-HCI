"use client";

import { FormEvent, Suspense, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Calendar, ShieldCheck } from "lucide-react";
import { ConfirmDialog } from "@/components/common/ConfirmDialog";
import { MobileHeader } from "@/components/layout/MobileHeader";
import { useAppState } from "@/context/AppStateContext";
import {
  addDaysIsoDate,
  formatShortIndoDate,
  getTodayIsoDate,
  validateBorrowDates,
} from "@/lib/validation";

function BorrowRequestInner() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const {
    getItemById,
    getUserById,
    createBorrowRequest,
    currentUser,
    isHydrated,
  } = useAppState();

  const todayIso = isHydrated ? getTodayIsoDate() : "";
  const [customStartDate, setCustomStartDate] = useState<string | null>(null);
  const startDate = customStartDate ?? todayIso;
  const [durationDays, setDurationDays] = useState(1);
  const [note, setNote] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const item = getItemById(params.id);
  const owner = item ? getUserById(item.ownerId) : undefined;

  if (!isHydrated) {
    return (
      <div className="flex flex-1 flex-col bg-white">
        <MobileHeader title="Ajukan Peminjaman" backHref={`/items/${params.id}`} />
        <div className="p-5 text-sm text-slate-600">Memuat formulir...</div>
      </div>
    );
  }

  if (!item || !owner) {
    return (
      <div className="flex flex-1 flex-col bg-white">
        <MobileHeader title="Ajukan Peminjaman" backHref="/" />
        <div className="p-5 text-sm text-slate-600">Barang tidak ditemukan.</div>
      </div>
    );
  }

  const durationOptions = Array.from(
    { length: item.maxDurationDays },
    (_, i) => i + 1,
  );
  const dueDatePreview = startDate
    ? addDaysIsoDate(startDate, durationDays)
    : "-";

  const handleValidateBeforeConfirm = (e: FormEvent) => {
    e.preventDefault();
    if (!currentUser) {
      router.push("/auth");
      return;
    }
    const validationError = validateBorrowDates(
      startDate,
      durationDays,
      item.maxDurationDays,
      todayIso,
    );
    if (validationError) {
      setError(validationError);
      return;
    }
    setError(null);
    setConfirmOpen(true);
  };

  const handleConfirmSubmit = () => {
    try {
      const created = createBorrowRequest({
        itemId: item.id,
        startDate,
        durationDays,
        note,
      });
      setConfirmOpen(false);
      router.push(`/requests/${created.id}/success`);
    } catch (err) {
      setConfirmOpen(false);
      setError(
        err instanceof Error ? err.message : "Gagal mengirim permintaan pinjam.",
      );
    }
  };

  return (
    <div className="flex flex-1 flex-col bg-slate-50">
      <MobileHeader
        title="Ajukan Peminjaman"
        backHref={`/items/${item.id}`}
      />

      <main className="flex-1 space-y-4 p-4">
        <section className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3.5">
          <img
            src={item.photos[0] || "/items/buku-hci.svg"}
            alt={item.title}
            className="h-16 w-16 shrink-0 rounded-xl bg-slate-100 object-cover"
          />
          <div className="min-w-0">
            <h2 className="truncate text-sm font-bold text-slate-900">
              {item.title}
            </h2>
            <p className="mt-0.5 text-xs text-slate-600">
              Pemilik: {owner.name} • {item.campusArea}
            </p>
            <p className="mt-0.5 inline-flex items-center gap-1 text-[11px] font-semibold text-teal-800">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Mahasiswa Terverifikasi
            </p>
          </div>
        </section>

        <form
          onSubmit={handleValidateBeforeConfirm}
          noValidate
          className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4"
        >
          <div>
            <label
              htmlFor="borrow-start-date"
              className="mb-1.5 flex items-center gap-1.5 text-sm font-semibold text-slate-800"
            >
              <Calendar className="h-4 w-4 text-teal-700" aria-hidden="true" />
              <span>Tanggal Pinjam</span>
              <span className="text-rose-600">*</span>
            </label>
            <input
              id="borrow-start-date"
              name="startDate"
              type="date"
              min={todayIso}
              required
              aria-invalid={error ? "true" : undefined}
              value={startDate}
              onChange={(e) => {
                setCustomStartDate(e.target.value);
                setError(null);
              }}
              className="min-h-[46px] w-full rounded-xl border border-slate-300 px-3.5 text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="borrow-duration"
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Durasi Pinjam <span className="text-rose-600">*</span>
            </label>
            <select
              id="borrow-duration"
              name="durationDays"
              value={durationDays}
              onChange={(e) => {
                setDurationDays(Number(e.target.value));
                setError(null);
              }}
              className="min-h-[46px] w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
            >
              {durationOptions.map((d) => (
                <option key={d} value={d}>
                  {d} hari (maks. {item.maxDurationDays} hari)
                </option>
              ))}
            </select>
            <p className="mt-1 text-xs text-slate-600">
              Estimasi pengembalian:{" "}
              <strong className="text-slate-900">
                {formatShortIndoDate(dueDatePreview)}
              </strong>
            </p>
          </div>

          <div>
            <label
              htmlFor="borrow-note"
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Catatan untuk Pemilik (Opsional)
            </label>
            <textarea
              id="borrow-note"
              name="note"
              rows={3}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Contoh: Untuk praktikum besok jam 8 pagi, bisa ketemuan di lobi."
              className="w-full rounded-xl border border-slate-300 p-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-700 focus:outline-none"
            />
          </div>

          {error && (
            <p
              role="alert"
              aria-live="polite"
              className="rounded-xl bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-800 ring-1 ring-rose-200"
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            className="min-h-[48px] w-full rounded-xl bg-teal-700 px-4 text-sm font-bold text-white hover:bg-teal-800"
          >
            Kirim Request Pinjam
          </button>
        </form>
      </main>

      <ConfirmDialog
        open={confirmOpen}
        title="Konfirmasi Permintaan Pinjam"
        description={`Ajukan pinjam "${item.title}" selama ${durationDays} hari mulai ${formatShortIndoDate(startDate)} kepada ${owner.name}?`}
        confirmLabel="Ya, Kirim Request"
        onConfirm={handleConfirmSubmit}
        onCancel={() => setConfirmOpen(false)}
      />
    </div>
  );
}

export default function BorrowRequestPage() {
  return (
    <Suspense fallback={<div className="p-4 text-sm text-slate-600">Memuat formulir...</div>}>
      <BorrowRequestInner />
    </Suspense>
  );
}
