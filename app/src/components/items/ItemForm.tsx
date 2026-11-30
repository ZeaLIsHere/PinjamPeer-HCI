"use client";

import { ChangeEvent, FormEvent, useState } from "react";
import { Camera, Upload } from "lucide-react";
import { CAMPUS_FACULTIES } from "@/lib/constants";
import { CATEGORY_LABELS } from "@/lib/validation";
import {
  CreateItemInput,
  ItemCategory,
  ItemCondition,
  ItemListing,
} from "@/types/domain";

const PHOTO_PRESETS = [
  { label: "Buku", src: "/items/buku-hci.jpg" },
  { label: "Jas / Lab", src: "/items/jas-lab.jpg" },
  { label: "Kalkulator", src: "/items/kalkulator.jpg" },
  { label: "Charger", src: "/items/charger.jpg" },
  { label: "Presenter", src: "/items/pointer.jpg" },
];

async function compressImageToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Gagal membaca file gambar."));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Format gambar tidak didukung."));
      img.onload = () => {
        const maxWidth = 640;
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.78));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

interface ItemFormProps {
  initialItem?: ItemListing;
  defaultFaculty: string;
  submitLabel: string;
  onStepChange?: (step: 1 | 2) => void;
  onSubmit: (input: CreateItemInput) => void;
}

export function ItemForm({
  initialItem,
  defaultFaculty,
  submitLabel,
  onStepChange,
  onSubmit,
}: ItemFormProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [selectedPhoto, setSelectedPhoto] = useState(
    initialItem?.photos[0] || PHOTO_PRESETS[0].src,
  );
  const [uploadedPreview, setUploadedPreview] = useState<string | null>(
    initialItem?.photos[0]?.startsWith("data:") ? initialItem.photos[0] : null,
  );
  const [title, setTitle] = useState(initialItem?.title ?? "");
  const [category, setCategory] = useState<ItemCategory>(
    initialItem?.category ?? "buku",
  );
  const [condition, setCondition] = useState<ItemCondition>(
    initialItem?.condition ?? "Baik",
  );
  const [maxDurationDays, setMaxDurationDays] = useState(
    initialItem?.maxDurationDays ?? 3,
  );
  const [campusArea, setCampusArea] = useState(
    initialItem?.campusArea ?? "Lobi Perpustakaan Pusat",
  );
  const [faculty, setFaculty] = useState(
    initialItem?.faculty ?? defaultFaculty,
  );
  const [description, setDescription] = useState(
    initialItem?.description ?? "",
  );
  const [error, setError] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  const goToStep = (nextStep: 1 | 2) => {
    setStep(nextStep);
    onStepChange?.(nextStep);
  };

  const handleFileUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Pilih file gambar (JPG, PNG, atau WebP).");
      return;
    }
    setUploading(true);
    setError(null);
    try {
      const dataUrl = await compressImageToDataUrl(file);
      setUploadedPreview(dataUrl);
      setSelectedPhoto(dataUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal memproses foto.");
    } finally {
      setUploading(false);
    }
  };

  const handleNextStep = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError("Nama barang wajib diisi sebelum lanjut.");
      return;
    }
    setError(null);
    goToStep(2);
  };

  const handlePublish = (e: FormEvent) => {
    e.preventDefault();
    onSubmit({
      title,
      category,
      condition,
      description,
      photos: [selectedPhoto],
      maxDurationDays,
      campusArea,
      faculty,
    });
  };

  return (
    <div>
      <div className="mb-4 grid grid-cols-2 gap-2" aria-label="Progres pengisian">
        <div
          className={`h-1.5 rounded-full ${
            step >= 1 ? "bg-teal-700" : "bg-slate-200"
          }`}
        />
        <div
          className={`h-1.5 rounded-full ${
            step === 2 ? "bg-teal-700" : "bg-slate-200"
          }`}
        />
      </div>

      {step === 1 ? (
        <form
          onSubmit={handleNextStep}
          noValidate
          className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4"
        >
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <p className="flex items-center gap-1.5 text-sm font-semibold text-slate-800">
                <Camera className="h-4 w-4 text-teal-700" aria-hidden="true" />
                <span>Foto Barang</span>
              </p>
              <label className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-xl border border-teal-300 bg-teal-50 px-3 text-xs font-bold text-teal-900 hover:bg-teal-100">
                <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{uploading ? "Memproses..." : "Unggah Foto"}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="sr-only"
                />
              </label>
            </div>

            {uploadedPreview && (
              <div className="relative overflow-hidden rounded-xl border-2 border-teal-700 bg-slate-100">
                <img
                  src={uploadedPreview}
                  alt="Preview foto unggahan"
                  className="aspect-[16/9] w-full object-cover"
                />
                <span className="absolute bottom-2 left-2 rounded-full bg-slate-900/75 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                  Foto Unggahan Dipilih
                </span>
              </div>
            )}

            <p className="text-xs text-slate-500">
              Atau pilih ilustrasi cepat:
            </p>
            <div className="grid grid-cols-5 gap-2">
              {PHOTO_PRESETS.map((preset) => {
                const active = selectedPhoto === preset.src;
                return (
                  <button
                    key={preset.src}
                    type="button"
                    onClick={() => setSelectedPhoto(preset.src)}
                    className={`overflow-hidden rounded-xl border-2 p-1 text-center ${
                      active
                        ? "border-teal-700 bg-teal-50"
                        : "border-slate-200 bg-white"
                    }`}
                  >
                    <img
                      src={preset.src}
                      alt={preset.label}
                      className="aspect-square w-full rounded-lg object-cover"
                    />
                    <span className="mt-1 block truncate text-[10px] font-semibold text-slate-700">
                      {preset.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label
              htmlFor="item-title"
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Nama Barang <span className="text-rose-600">*</span>
            </label>
            <input
              id="item-title"
              name="title"
              type="text"
              required
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                setError(null);
              }}
              placeholder="Contoh: Buku HCI Don Norman"
              className="min-h-[46px] w-full rounded-xl border border-slate-300 px-3.5 text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="item-category"
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Kategori
            </label>
            <select
              id="item-category"
              name="category"
              value={category}
              onChange={(e) => setCategory(e.target.value as ItemCategory)}
              className="min-h-[46px] w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
            >
              {Object.entries(CATEGORY_LABELS).map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          {error && (
            <p
              role="alert"
              className="rounded-xl bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-800 ring-1 ring-rose-200"
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            className="min-h-[48px] w-full rounded-xl bg-teal-700 px-4 text-sm font-bold text-white hover:bg-teal-800"
          >
            Lanjut ke Detail Peminjaman →
          </button>
        </form>
      ) : (
        <form
          onSubmit={handlePublish}
          className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4"
        >
          <fieldset>
            <legend className="mb-1.5 text-sm font-semibold text-slate-800">
              Kondisi Barang
            </legend>
            <div className="grid grid-cols-3 gap-2">
              {(["Sangat Baik", "Baik", "Cukup Baik"] as ItemCondition[]).map(
                (cond) => (
                  <label
                    key={cond}
                    className={`flex min-h-[42px] cursor-pointer items-center justify-center rounded-xl border text-xs font-semibold ${
                      condition === cond
                        ? "border-teal-700 bg-teal-50 text-teal-900"
                        : "border-slate-200 bg-white text-slate-700"
                    }`}
                  >
                    <input
                      type="radio"
                      name="condition"
                      value={cond}
                      checked={condition === cond}
                      onChange={() => setCondition(cond)}
                      className="sr-only"
                    />
                    <span>{cond}</span>
                  </label>
                ),
              )}
            </div>
          </fieldset>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="item-duration"
                className="mb-1.5 block text-sm font-semibold text-slate-800"
              >
                Durasi Maksimal
              </label>
              <select
                id="item-duration"
                name="maxDurationDays"
                value={maxDurationDays}
                onChange={(e) => setMaxDurationDays(Number(e.target.value))}
                className="min-h-[46px] w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
              >
                {[1, 2, 3, 5, 7, 14].map((d) => (
                  <option key={d} value={d}>
                    {d} hari
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label
                htmlFor="item-faculty"
                className="mb-1.5 block text-sm font-semibold text-slate-800"
              >
                Fakultas Lokasi
              </label>
              <select
                id="item-faculty"
                name="faculty"
                value={faculty}
                onChange={(e) => setFaculty(e.target.value)}
                className="min-h-[46px] w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
              >
                {CAMPUS_FACULTIES.map((f) => (
                  <option key={f} value={f}>
                    {f}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="item-area"
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Titik / Area Kampus
            </label>
            <input
              id="item-area"
              name="campusArea"
              type="text"
              value={campusArea}
              onChange={(e) => setCampusArea(e.target.value)}
              className="min-h-[46px] w-full rounded-xl border border-slate-300 px-3 text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="item-description"
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Catatan / Deskripsi Singkat (Opsional)
            </label>
            <textarea
              id="item-description"
              name="description"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Misal: Bisa diambil sebelum jam 12 siang di lobi fakultas."
              className="w-full rounded-xl border border-slate-300 p-3 text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
            />
          </div>

          <div className="flex gap-2.5">
            <button
              type="button"
              onClick={() => goToStep(1)}
              className="min-h-[48px] flex-1 rounded-xl border border-slate-300 bg-white text-sm font-semibold text-slate-700"
            >
              ← Kembali
            </button>
            <button
              type="submit"
              className="min-h-[48px] flex-[1.5] rounded-xl bg-teal-700 px-4 text-sm font-bold text-white hover:bg-teal-800"
            >
              {submitLabel}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
