"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { ItemCard } from "@/components/items/ItemCard";
import { BottomNav } from "@/components/layout/BottomNav";
import { MobileHeader } from "@/components/layout/MobileHeader";
import { useAppState } from "@/context/AppStateContext";
import { CAMPUS_FACULTIES } from "@/lib/constants";
import { CATEGORY_SHORT_LABELS } from "@/lib/validation";
import { DistancePreset, ItemCategory } from "@/types/domain";

const DISTANCE_PRESETS: Array<{ value: DistancePreset; label: string }> = [
  { value: "all", label: "Semua Jarak" },
  { value: "500", label: "< 500m" },
  { value: "1000", label: "< 1km" },
  { value: "3000", label: "< 3km" },
];

const CATEGORIES: Array<ItemCategory | "all"> = [
  "all",
  "alat-lab",
  "buku",
  "elektronik",
  "perlengkapan",
  "lainnya",
];

function SearchPageInner() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";

  const { listItems, getUserById, currentUser } = useAppState();
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState<ItemCategory | "all">("all");
  const [distancePreset, setDistancePreset] = useState<DistancePreset>("all");
  const [faculty, setFaculty] = useState<string>("all");
  const [onlyAvailable, setOnlyAvailable] = useState(true);

  const results = useMemo(() => {
    const maxDistanceMeters =
      distancePreset === "all" ? undefined : Number(distancePreset);
    return listItems({
      query,
      category,
      maxDistanceMeters,
      faculty,
      onlyAvailable,
    }).filter((item) => item.ownerId !== currentUser?.id);
  }, [
    listItems,
    query,
    category,
    distancePreset,
    faculty,
    onlyAvailable,
    currentUser?.id,
  ]);

  const fallbackRecommendations = useMemo(() => {
    if (results.length > 0) return [];
    return listItems({ onlyAvailable: true })
      .filter((item) => item.ownerId !== currentUser?.id)
      .slice(0, 2);
  }, [results.length, listItems, currentUser?.id]);

  return (
    <div className="flex flex-1 flex-col bg-slate-50">
      <MobileHeader title="Cari & Filter Barang" backHref="/" />

      <main className="flex-1 space-y-4 p-4">
        <search>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="space-y-3 rounded-2xl border border-slate-200 bg-white p-3.5"
          >
            <div className="relative">
              <label htmlFor="search-page-input" className="sr-only">
                Kata kunci pencarian barang
              </label>
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
                aria-hidden="true"
              />
              <input
                id="search-page-input"
                name="q"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ketik nama barang atau lokasi kampus..."
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-slate-50 pl-9 pr-3 text-sm text-slate-900 focus:border-teal-700 focus:bg-white focus:outline-none"
              />
            </div>

            <fieldset>
              <legend className="mb-1.5 text-xs font-bold text-slate-700">
                Radius Jarak
              </legend>
              <div className="grid grid-cols-4 gap-1.5">
                {DISTANCE_PRESETS.map((preset) => {
                  const selected = distancePreset === preset.value;
                  return (
                    <label
                      key={preset.value}
                      className={`flex min-h-[38px] cursor-pointer items-center justify-center rounded-lg px-2 text-xs font-semibold transition-colors ${
                        selected
                          ? "bg-teal-700 text-white"
                          : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                      }`}
                    >
                      <input
                        type="radio"
                        name="distancePreset"
                        value={preset.value}
                        checked={selected}
                        onChange={() => setDistancePreset(preset.value)}
                        className="sr-only"
                      />
                      <span>{preset.label}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <div>
              <p className="mb-1.5 text-xs font-bold text-slate-700">Kategori</p>
              <div className="no-scrollbar flex gap-1.5 overflow-x-auto">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`min-h-[40px] shrink-0 rounded-full px-3.5 text-xs font-semibold ${
                      category === cat
                        ? "bg-slate-900 text-white"
                        : "bg-slate-100 text-slate-700"
                    }`}
                  >
                    {CATEGORY_SHORT_LABELS[cat]}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label
                htmlFor="search-faculty"
                className="mb-1.5 block text-xs font-bold text-slate-700"
              >
                Fakultas Pemilik
              </label>
              <select
                id="search-faculty"
                name="faculty"
                value={faculty}
                onChange={(e) => setFaculty(e.target.value)}
                className="min-h-[42px] w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs font-semibold text-slate-800 focus:border-teal-700 focus:bg-white focus:outline-none"
              >
                <option value="all">Semua Fakultas</option>
                {CAMPUS_FACULTIES.map((fac) => (
                  <option key={fac} value={fac}>
                    {fac}
                  </option>
                ))}
              </select>
            </div>

            <label className="flex min-h-[42px] cursor-pointer items-center gap-2.5 pt-1 text-xs font-medium text-slate-700">
              <input
                type="checkbox"
                checked={onlyAvailable}
                onChange={(e) => setOnlyAvailable(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 accent-teal-700"
              />
              <span>Hanya tampilkan barang yang tersedia sekarang</span>
            </label>
          </form>
        </search>

        <section aria-live="polite">
          <p className="mb-2.5 text-xs font-semibold text-slate-600">
            Menampilkan {results.length} barang
          </p>

          {results.length > 0 ? (
            <div className="grid grid-cols-2 gap-3">
              {results.map((item) => (
                <ItemCard
                  key={item.id}
                  item={item}
                  owner={getUserById(item.ownerId)}
                />
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 text-center">
                <p className="text-sm font-bold text-slate-900">
                  Tidak ada barang yang cocok dengan filter
                </p>
                <p className="mt-1 text-xs text-slate-600">
                  Coba perluas radius jarak ke &lt; 3km atau reset filter.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setCategory("all");
                    setDistancePreset("all");
                    setFaculty("all");
                    setOnlyAvailable(false);
                  }}
                  className="mt-3 min-h-[42px] rounded-xl bg-teal-700 px-4 text-xs font-semibold text-white"
                >
                  Tampilkan Semua Barang
                </button>
              </div>

              {fallbackRecommendations.length > 0 && (
                <div>
                  <h2 className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                    Alternatif Tersedia di Sekitar Kampus
                  </h2>
                  <div className="grid grid-cols-2 gap-3">
                    {fallbackRecommendations.map((item) => (
                      <ItemCard
                        key={item.id}
                        item={item}
                        owner={getUserById(item.ownerId)}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </section>
      </main>

      <BottomNav />
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="p-6 text-sm text-slate-600">Memuat pencarian...</div>}>
      <SearchPageInner />
    </Suspense>
  );
}
