"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

interface MobileHeaderProps {
  title: string;
  backHref?: string;
  onBack?: () => void;
  rightSlot?: React.ReactNode;
}

export function MobileHeader({
  title,
  backHref,
  onBack,
  rightSlot,
}: MobileHeaderProps) {
  const router = useRouter();

  const handleBack = () => {
    if (onBack) {
      onBack();
      return;
    }
    if (backHref) {
      router.push(backHref);
      return;
    }
    router.back();
  };

  return (
    <header className="sticky top-0 z-20 flex min-h-[56px] items-center justify-between gap-2 border-b border-slate-200 bg-white px-3 py-2">
      <div className="flex min-w-0 items-center gap-1">
        {(backHref || onBack) && (
          <button
            type="button"
            onClick={handleBack}
            aria-label="Kembali"
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-slate-700 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-teal-700"
          >
            <ArrowLeft className="h-5 w-5" aria-hidden="true" />
          </button>
        )}
        <h1 className="truncate text-base font-bold text-slate-900">{title}</h1>
      </div>
      {rightSlot && <div className="shrink-0">{rightSlot}</div>}
    </header>
  );
}
