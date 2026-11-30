"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { ItemForm } from "@/components/items/ItemForm";
import { MobileHeader } from "@/components/layout/MobileHeader";
import { useAppState } from "@/context/AppStateContext";
import { CAMPUS_FACULTIES } from "@/lib/constants";

function EditItemInner() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { getItemById, updateItem, currentUser, isHydrated } = useAppState();
  const [step, setStep] = useState<1 | 2>(1);

  const item = getItemById(params.id);

  if (!isHydrated) {
    return (
      <div className="flex flex-1 flex-col bg-slate-50">
        <MobileHeader title="Edit Barang" backHref="/my-items" />
        <div className="p-4 text-sm text-slate-600">Memuat data barang...</div>
      </div>
    );
  }

  if (!item || item.ownerId !== currentUser?.id) {
    return (
      <div className="flex flex-1 flex-col bg-slate-50">
        <MobileHeader title="Edit Barang" backHref="/my-items" />
        <div className="p-6 text-center">
          <p className="text-sm font-semibold text-slate-800">
            Barang tidak ditemukan atau bukan milik akun ini.
          </p>
          <Link
            href="/my-items"
            className="mt-4 inline-flex min-h-[44px] items-center rounded-xl bg-teal-700 px-4 text-xs font-semibold text-white"
          >
            Kembali ke Barang Saya
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-1 flex-col bg-slate-50">
      <MobileHeader title={`Edit Barang (${step}/2)`} backHref="/my-items" />

      <main className="flex-1 p-4">
        <ItemForm
          initialItem={item}
          defaultFaculty={currentUser?.faculty ?? CAMPUS_FACULTIES[0]}
          submitLabel="Simpan Perubahan"
          onStepChange={setStep}
          onSubmit={(input) => {
            updateItem(item.id, input);
            router.push("/my-items?saved=updated");
          }}
        />
      </main>
    </div>
  );
}

export default function EditItemPage() {
  return (
    <Suspense
      fallback={
        <div className="p-4 text-sm text-slate-600">Memuat form edit...</div>
      }
    >
      <EditItemInner />
    </Suspense>
  );
}
