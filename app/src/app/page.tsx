"use client";

import { FormEvent, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  MapPin,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import { ItemCard } from "@/components/items/ItemCard";
import { BottomNav } from "@/components/layout/BottomNav";
import { useAppState } from "@/context/AppStateContext";
import { CATEGORY_SHORT_LABELS } from "@/lib/validation";
import { ItemCategory } from "@/types/domain";

const CATEGORIES: Array<ItemCategory | "all"> = [
  "all",
  "alat-lab",
  "buku",
  "elektronik",
  "perlengkapan",
  "lainnya",
];

export default function HomePage() {
  const router = useRouter();
  const {
    currentUser,
    listItems,
    getUserById,
    urgentReturnCount,
    isHydrated,
  } = useAppState();

  const [selectedCategory, setSelectedCategory] = useState<
    ItemCategory | "all"
  >("all");
  const [searchInput, setSearchInput] = useState("");

  const items = useMemo(() => {
    const all = listItems({
      category: selectedCategory,
      query: searchInput,
    });
    return all.filter((item) => item.ownerId !== currentUser?.id);
  }, [listItems, selectedCategory, searchInput, currentUser?.id]);

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    const q = searchInput.trim();
    router.push(q ? `/search?q=${encodeURIComponent(q)}` : "/search");
  };

  return (
    <div className="flex flex-1 flex-col bg-slate-50">
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white px-4 pb-3 pt-3.5">
        <div className="mb-3 flex items-center justify-between gap-2">
          <div>
            <h1 className="text-lg font-extrabold tracking-tight text-teal-800">
              PinjamPeer
            </h1>
            <p className="text-xs text-slate-600">
              {isHydrated && currentUser
                ? `Halo, ${currentUser.name.split(" ")[0]} • ${currentUser.faculty}`
                : "Pinjam barang sesama mahasiswa"}
            </p>
          </div>

          <Link
            href="/search"
            aria-label="Buka filter pencarian"
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
          >
            <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <search>
          <form onSubmit={handleSearchSubmit} className="relative">
            <label htmlFor="home-search" className="sr-only">
              Cari barang kampus
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
              aria-hidden="true"
            />
            <input
              id="home-search"
              name="q"
              type="search"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Cari jas lab, kalkulator, buku..."
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              enterKeyHint="search"
              className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-500 focus:border-teal-700 focus:bg-white focus:outline-none"
            />
          </form>
        </search>

        <div
          role="tablist"
          aria-label="Kategori barang"
          className="no-scrollbar -mx-4 mt-3 flex gap-2 overflow-x-auto px-4"
        >
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`min-h-[38px] shrink-0 rounded-full px-3.5 text-xs font-semibold transition-colors ${
                  active
                    ? "bg-teal-700 text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {CATEGORY_SHORT_LABELS[cat]}
              </button>
            );
          })}
        </div>
      </header>

      <main className="flex-1 space-y-4 p-4">
        {isHydrated && urgentReturnCount > 0 && (
          <Link
            href="/loans"
            className="flex items-center justify-between gap-3 rounded-2xl border border-rose-200 bg-rose-50 p-3.5 transition-colors hover:bg-rose-100/70"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-100 text-rose-700">
                <AlertTriangle className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-bold text-rose-900">
                  {urgentReturnCount} barang jatuh tempo besok
                </p>
                <p className="text-xs text-rose-800">
                  Tap untuk konfirmasi pengembalian tepat waktu.
                </p>
              </div>
            </div>
            <span className="shrink-0 text-xs font-bold text-rose-800">
              Cek →
            </span>
          </Link>
        )}

        <section aria-labelledby="nearby-heading">
          <div className="mb-3 flex items-center justify-between">
            <h2
              id="nearby-heading"
              className="flex items-center gap-1.5 text-sm font-bold text-slate-900"
            >
              <MapPin className="h-4 w-4 text-teal-700" aria-hidden="true" />
              <span>Terdekat dari kamu</span>
            </h2>
            <Link
              href="/search"
              className="text-xs font-semibold text-teal-700 hover:underline"
            >
              Filter jarak
            </Link>
          </div>

          {items.length > 0 ? (
            <div className="grid grid-cols-2 gap-3">
              {items.map((item) => (
                <ItemCard
                  key={item.id}
                  item={item}
                  owner={getUserById(item.ownerId)}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-center">
              <p className="text-sm font-semibold text-slate-800">
                Barang belum ditemukan di kategori ini
              </p>
              <p className="mt-1 text-xs text-slate-600">
                Coba ubah kata kunci atau lihat semua barang di sekitar kampus.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("all");
                  setSearchInput("");
                }}
                className="mt-4 min-h-[42px] rounded-xl bg-teal-700 px-4 text-xs font-semibold text-white"
              >
                Reset Pencarian
              </button>
            </div>
          )}
        </section>
      </main>

      <BottomNav />
    </div>
  );
}
