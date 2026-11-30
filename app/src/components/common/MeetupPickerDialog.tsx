"use client";

import { useEffect, useId, useRef, useState } from "react";
import { CampusMeetupMap } from "@/components/common/CampusMeetupMap";
import { CAMPUS_MEETUP_POINTS, CAMPUS_MEETUP_TIMES } from "@/lib/constants";

interface MeetupPickerDialogProps {
  open: boolean;
  itemTitle: string;
  borrowerName: string;
  onConfirm: (meetupPoint: string) => void;
  onCancel: () => void;
}

export function MeetupPickerDialog({
  open,
  itemTitle,
  borrowerName,
  onConfirm,
  onCancel,
}: MeetupPickerDialogProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const titleId = useId();
  const [selectedPoint, setSelectedPoint] = useState(
    CAMPUS_MEETUP_POINTS[0].label,
  );
  const [selectedTime, setSelectedTime] = useState<string>(
    CAMPUS_MEETUP_TIMES[1],
  );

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
        onCancel();
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-[400px] rounded-2xl border border-slate-200 bg-white p-5 shadow-xl"
    >
      <h1 id={titleId} className="text-base font-bold text-slate-900">
        Pilih Titik Serah Terima
      </h1>
      <p className="mt-1 text-xs text-slate-600">
        Setujui pinjaman <strong>{itemTitle}</strong> untuk{" "}
        <strong>{borrowerName}</strong> di titik temu berikut:
      </p>

      <div className="mt-3 space-y-3">
        <CampusMeetupMap selectedLabel={selectedPoint} compact />

        <fieldset>
          <legend className="mb-1.5 text-xs font-bold text-slate-700">
            Titik Temu Kampus
          </legend>
          <div className="space-y-1.5">
            {CAMPUS_MEETUP_POINTS.map((pt) => (
              <label
                key={pt.id}
                className={`flex min-h-[42px] cursor-pointer items-center gap-2 rounded-xl border px-3 text-xs font-semibold ${
                  selectedPoint === pt.label
                    ? "border-teal-700 bg-teal-50 text-teal-900"
                    : "border-slate-200 bg-white text-slate-700"
                }`}
              >
                <input
                  type="radio"
                  name="meetupPoint"
                  value={pt.label}
                  checked={selectedPoint === pt.label}
                  onChange={() => setSelectedPoint(pt.label)}
                  className="accent-teal-700"
                />
                <span>{pt.label}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="mb-1.5 text-xs font-bold text-slate-700">
            Jam Serah Terima
          </legend>
          <div className="grid grid-cols-2 gap-1.5">
            {CAMPUS_MEETUP_TIMES.map((time) => (
              <label
                key={time}
                className={`flex min-h-[38px] cursor-pointer items-center justify-center rounded-xl border px-2 text-xs font-semibold ${
                  selectedTime === time
                    ? "border-slate-900 bg-slate-900 text-white"
                    : "border-slate-200 bg-white text-slate-700"
                }`}
              >
                <input
                  type="radio"
                  name="meetupTime"
                  value={time}
                  checked={selectedTime === time}
                  onChange={() => setSelectedTime(time)}
                  className="sr-only"
                />
                <span>{time}</span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="mt-4 flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={onCancel}
          className="min-h-[44px] rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-700"
        >
          Batal
        </button>
        <button
          type="button"
          onClick={() => onConfirm(`${selectedPoint} • ${selectedTime}`)}
          className="min-h-[44px] rounded-xl bg-teal-700 px-4 text-sm font-bold text-white hover:bg-teal-800"
        >
          Setujui & Tetapkan Jadwal
        </button>
      </div>
    </dialog>
  );
}
