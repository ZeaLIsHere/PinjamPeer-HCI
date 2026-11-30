"use client";

import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { BottomNav } from "@/components/layout/BottomNav";
import { MobileHeader } from "@/components/layout/MobileHeader";
import { useAppState } from "@/context/AppStateContext";

export default function ChatListPage() {
  const {
    currentUser,
    listThreadsForCurrentUser,
    getItemById,
    getUserById,
    isHydrated,
  } = useAppState();

  const threads = listThreadsForCurrentUser();

  return (
    <div className="flex flex-1 flex-col bg-slate-50">
      <MobileHeader title="Chat" />

      <main className="flex-1 p-4">
        {!isHydrated ? (
          <p className="text-sm text-slate-600">Memuat percakapan...</p>
        ) : !currentUser ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center">
            <p className="text-sm font-semibold text-slate-800">
              Masuk dengan email .ac.id untuk mulai chat
            </p>
            <Link
              href="/auth"
              className="mt-4 inline-flex min-h-[44px] items-center rounded-xl bg-teal-700 px-4 text-sm font-semibold text-white"
            >
              Masuk Sekarang
            </Link>
          </div>
        ) : threads.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-center">
            <MessageCircle
              className="mx-auto h-10 w-10 text-slate-400"
              aria-hidden="true"
            />
            <p className="mt-3 text-sm font-bold text-slate-800">
              Belum ada percakapan
            </p>
            <p className="mt-1 text-xs text-slate-600">
              Buka detail barang dan tekan &ldquo;Chat Pemilik&rdquo; untuk janjian serah terima.
            </p>
            <Link
              href="/"
              className="mt-4 inline-flex min-h-[44px] items-center rounded-xl bg-teal-700 px-4 text-xs font-semibold text-white"
            >
              Jelajahi Barang
            </Link>
          </div>
        ) : (
          <ul className="space-y-2.5">
            {threads.map((thread) => {
              const peerId = thread.participantIds.find(
                (id) => id !== currentUser.id,
              );
              const peer = peerId ? getUserById(peerId) : undefined;
              const item = getItemById(thread.itemId);
              const lastMsg = thread.messages[thread.messages.length - 1];

              return (
                <li key={thread.id}>
                  <Link
                    href={`/chat/${thread.id}`}
                    className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3.5 transition-colors hover:bg-slate-50"
                  >
                    <div
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white"
                      style={{ backgroundColor: peer?.avatarColor ?? "#0F766E" }}
                    >
                      {peer?.avatarInitials ?? "MH"}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="truncate text-sm font-bold text-slate-900">
                          {peer?.name ?? "Mahasiswa"}
                        </p>
                        <span className="shrink-0 text-[11px] font-medium text-teal-700">
                          {item ? "Buka" : ""}
                        </span>
                      </div>
                      {item && (
                        <p className="truncate text-xs font-semibold text-teal-800">
                          {item.title}
                        </p>
                      )}
                      <p className="mt-0.5 truncate text-xs text-slate-600">
                        {lastMsg
                          ? lastMsg.text
                          : "Belum ada pesan — ketuk untuk mulai koordinasi."}
                      </p>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </main>

      <BottomNav />
    </div>
  );
}
