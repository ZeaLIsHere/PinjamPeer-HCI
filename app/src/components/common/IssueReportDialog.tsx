"use client";

import { FormEvent, useEffect, useId, useRef, useState } from "react";
import { ISSUE_CATEGORIES } from "@/lib/constants";
import { IssueCategory, IssueReportDetail } from "@/types/domain";

interface IssueReportDialogProps {
  open: boolean;
  itemTitle: string;
  onSubmit: (report: IssueReportDetail) => void;
  onCancel: () => void;
}

export function IssueReportDialog({
  open,
  itemTitle,
  onSubmit,
  onCancel,
}: IssueReportDialogProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const titleId = useId();
  const [category, setCategory] = useState<IssueCategory>(ISSUE_CATEGORIES[0]);
  const [description, setDescription] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!description.trim()) {
      setError("Jelaskan singkat kendala yang terjadi.");
      return;
    }
    onSubmit({
      category,
      description: description.trim(),
      reportedAt: new Date().toISOString(),
    });
    setDescription("");
    setError(null);
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={(e) => {
        e.preventDefault();
        onCancel();
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-[390px] rounded-2xl border border-slate-200 bg-white p-5 shadow-xl"
    >
      <h1 id={titleId} className="text-base font-bold text-slate-900">
        Laporkan Kendala Peminjaman
      </h1>
      <p className="mt-1 text-xs text-slate-600">Barang: {itemTitle}</p>

      <form onSubmit={handleSubmit} noValidate className="mt-4 space-y-3.5">
        <fieldset>
          <legend className="mb-1.5 text-xs font-bold text-slate-700">
            Jenis Kendala
          </legend>
          <div className="space-y-1.5">
            {ISSUE_CATEGORIES.map((cat) => (
              <label
                key={cat}
                className={`flex min-h-[40px] cursor-pointer items-center gap-2 rounded-xl border px-3 text-xs font-semibold ${
                  category === cat
                    ? "border-rose-500 bg-rose-50 text-rose-900"
                    : "border-slate-200 bg-white text-slate-700"
                }`}
              >
                <input
                  type="radio"
                  name="issueCategory"
                  value={cat}
                  checked={category === cat}
                  onChange={() => setCategory(cat)}
                  className="accent-rose-600"
                />
                <span>{cat}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div>
          <label
            htmlFor="issue-description"
            className="mb-1 block text-xs font-bold text-slate-700"
          >
            Kronologi Singkat <span className="text-rose-600">*</span>
          </label>
          <textarea
            id="issue-description"
            rows={3}
            value={description}
            onChange={(e) => {
              setDescription(e.target.value);
              setError(null);
            }}
            placeholder="Contoh: Pemilik/peminjam belum merespons jadwal pengembalian sejak kemarin."
            className="w-full rounded-xl border border-slate-300 p-3 text-sm text-slate-900 focus:border-rose-600 focus:outline-none"
          />
        </div>

        {error && (
          <p role="alert" className="text-xs font-semibold text-rose-700">
            {error}
          </p>
        )}

        <div className="flex items-center justify-end gap-2 pt-1">
          <button
            type="button"
            onClick={onCancel}
            className="min-h-[44px] rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-700"
          >
            Batal
          </button>
          <button
            type="submit"
            className="min-h-[44px] rounded-xl bg-rose-600 px-4 text-sm font-bold text-white hover:bg-rose-700"
          >
            Kirim Laporan
          </button>
        </div>
      </form>
    </dialog>
  );
}
