"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ItemForm } from "@/components/items/ItemForm";
import { MobileHeader } from "@/components/layout/MobileHeader";
import { useAppState } from "@/context/AppStateContext";
import { CAMPUS_FACULTIES } from "@/lib/constants";

export default function AddItemPage() {
  const router = useRouter();
  const { createItem, currentUser } = useAppState();
  const [step, setStep] = useState<1 | 2>(1);

  return (
    <div className="flex flex-1 flex-col bg-slate-50">
      <MobileHeader title={`Tambah Barang (${step}/2)`} backHref="/my-items" />

      <main className="flex-1 p-4">
        <ItemForm
          defaultFaculty={currentUser?.faculty ?? CAMPUS_FACULTIES[0]}
          submitLabel="Publikasikan Barang"
          onStepChange={setStep}
          onSubmit={(input) => {
            if (!currentUser) {
              router.push("/auth");
              return;
            }
            createItem(input);
            router.push("/my-items?saved=created");
          }}
        />
      </main>
    </div>
  );
}
