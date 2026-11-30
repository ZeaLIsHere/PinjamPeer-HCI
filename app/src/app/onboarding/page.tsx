"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { MapPin, ShieldCheck, Sparkles } from "lucide-react";
import { useAppState } from "@/context/AppStateContext";

const SLIDES = [
  {
    title: "Pinjam Barang Kampus Tanpa Beli Baru",
    description:
      "Butuh jas lab, kalkulator scientific, atau buku referensi mendadak? Pinjam langsung dari sesama mahasiswa di sekitar kampus.",
    icon: Sparkles,
    badge: "Hemat & Berkelanjutan",
  },
  {
    title: "Cari Berdasarkan Lokasi Terdekat",
    description:
      "Temukan barang tersedia dalam radius 500m hingga 3km dari gedung kuliah, kos, atau perpustakaan kampus.",
    icon: MapPin,
    badge: "Proximity-Based",
  },
  {
    title: "Aman dengan Verifikasi Email .ac.id",
    description:
      "Setiap pengguna terverifikasi email kampus dan memiliki rating dua arah agar transaksi pinjam-meminjam tetap aman dan nyaman.",
    icon: ShieldCheck,
    badge: "Campus Trust",
  },
];

export default function OnboardingPage() {
  const [step, setStep] = useState(0);
  const router = useRouter();
  const { completeOnboarding, currentUser } = useAppState();

  const slide = SLIDES[step];
  const Icon = slide.icon;
  const isLast = step === SLIDES.length - 1;

  const finish = () => {
    completeOnboarding();
    router.push(currentUser ? "/" : "/auth");
  };

  return (
    <main className="flex flex-1 flex-col justify-between bg-white px-6 py-8">
      <div className="flex items-center justify-between">
        <span className="text-sm font-bold tracking-tight text-teal-800">
          PinjamPeer
        </span>
        <button
          type="button"
          onClick={finish}
          className="min-h-[44px] px-2 text-sm font-semibold text-slate-600 hover:text-slate-900"
        >
          Lewati
        </button>
      </div>

      <section className="my-auto flex flex-col items-center py-8 text-center">
        <div className="flex h-28 w-28 items-center justify-center rounded-3xl bg-teal-50 ring-1 ring-teal-200">
          <Icon className="h-14 w-14 text-teal-700" aria-hidden="true" />
        </div>
        <span className="mt-6 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800">
          {slide.badge}
        </span>
        <h1 className="mt-4 text-xl font-bold leading-snug text-slate-900">
          {slide.title}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          {slide.description}
        </p>
      </section>

      <div className="space-y-5">
        <div className="flex justify-center gap-2" aria-label="Indikator slide">
          {SLIDES.map((s, idx) => (
            <button
              key={s.title}
              type="button"
              aria-label={`Slide ${idx + 1}`}
              onClick={() => setStep(idx)}
              className={`h-2.5 rounded-full transition-all ${
                idx === step ? "w-8 bg-teal-700" : "w-2.5 bg-slate-300"
              }`}
            />
          ))}
        </div>

        <div className="flex gap-3">
          {step > 0 && (
            <button
              type="button"
              onClick={() => setStep((prev) => prev - 1)}
              className="min-h-[48px] flex-1 rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Sebelumnya
            </button>
          )}
          <button
            type="button"
            onClick={() => (isLast ? finish() : setStep((prev) => prev + 1))}
            className="min-h-[48px] flex-1 rounded-xl bg-teal-700 px-4 text-sm font-semibold text-white hover:bg-teal-800"
          >
            {isLast ? "Mulai Sekarang" : "Lanjut"}
          </button>
        </div>
      </div>
    </main>
  );
}
