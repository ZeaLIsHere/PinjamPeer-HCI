"use client";

import Link from "next/link";
import { MapPin, Star } from "lucide-react";
import { formatDistance } from "@/lib/validation";
import { ItemListing, UserProfile } from "@/types/domain";

interface ItemCardProps {
  item: ItemListing;
  owner?: UserProfile;
}

export function ItemCard({ item, owner }: ItemCardProps) {
  return (
    <Link
      href={`/items/${item.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-shadow hover:shadow-md focus-visible:outline-2 focus-visible:outline-teal-700"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
        <img
          src={item.photos[0] || "/items/buku-hci.svg"}
          alt={item.title}
          className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
        />
        {!item.isAvailable && (
          <span className="absolute left-2 top-2 rounded-full bg-slate-900/80 px-2 py-0.5 text-[11px] font-semibold text-white">
            Sedang Dipinjam
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between gap-2 p-3">
        <h3 className="line-clamp-2 text-sm font-semibold leading-snug text-slate-900">
          {item.title}
        </h3>

        <div className="flex items-center justify-between gap-2 text-xs text-slate-600">
          <span className="inline-flex items-center gap-1 truncate">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-teal-700" aria-hidden="true" />
            <span>{formatDistance(item.distanceMeters)}</span>
          </span>
          <span className="inline-flex shrink-0 items-center gap-0.5 font-semibold text-slate-800">
            <Star
              className="h-3.5 w-3.5 fill-amber-400 text-amber-500"
              aria-hidden="true"
            />
            <span>{owner ? owner.ratingAvg.toFixed(1) : "5.0"}</span>
          </span>
        </div>
      </div>
    </Link>
  );
}
