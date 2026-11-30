"use client";

import { FormEvent, Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { MapPin, Send } from "lucide-react";
import { MobileHeader } from "@/components/layout/MobileHeader";
import { useAppState } from "@/context/AppStateContext";

const QUICK_REPLIES = [
  "Ketemuan di Lobi Perpustakaan?",
  "Ketemuan di Kantin Pusat?",
  "Apakah masih tersedia hari ini?",
];

function ChatDetailInner() {
  const params = useParams<{ threadId: string }>();
  const {
    getThreadById,
    getItemById,
    getUserById,
    currentUser,
    sendMessage,
    simulatePeerReply,
    isHydrated,
  } = useAppState();

  const [draft, setDraft] = useState("");
  const [autoReply, setAutoReply] = useState(true);
  const replyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (replyTimerRef.current) {
        clearTimeout(replyTimerRef.current);
      }
    };
  }, []);
  const thread = getThreadById(params.threadId);
  const item = thread ? getItemById(thread.itemId) : undefined;
  const peerId = thread?.participantIds.find((id) => id !== currentUser?.id);
  const peer = peerId ? getUserById(peerId) : undefined;

  if (!isHydrated) {
    return (
      <div className="flex flex-1 flex-col bg-white">
        <MobileHeader title="Percakapan" backHref="/chat" />
        <div className="p-4 text-sm text-slate-600">Memuat chat...</div>
      </div>
    );
  }

  if (!thread || !currentUser) {
    return (
      <div className="flex flex-1 flex-col bg-white">
        <MobileHeader title="Percakapan" backHref="/chat" />
        <div className="p-6 text-center text-sm text-slate-600">
          Percakapan tidak ditemukan.
        </div>
      </div>
    );
  }

  const handleSend = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    sendMessage(thread.id, trimmed);
    setDraft("");

    if (autoReply) {
      if (replyTimerRef.current) clearTimeout(replyTimerRef.current);
      replyTimerRef.current = setTimeout(() => {
        simulatePeerReply(thread.id, trimmed);
      }, 550);
    }
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    handleSend(draft);
  };

  return (
    <div className="flex flex-1 flex-col bg-slate-50">
      <MobileHeader
        title={peer?.name ?? "Chat Mahasiswa"}
        backHref="/chat"
        rightSlot={
          <label className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg bg-slate-100 px-2.5 text-xs font-semibold text-slate-700">
            <input
              type="checkbox"
              checked={autoReply}
              onChange={(e) => setAutoReply(e.target.checked)}
              className="h-4 w-4 accent-teal-700"
            />
            <span>Simulasi Balas</span>
          </label>
        }
      />

      {item && (
        <Link
          href={`/items/${item.id}`}
          className="flex items-center gap-3 border-b border-slate-200 bg-white px-4 py-2.5 hover:bg-slate-50"
        >
          <img
            src={item.photos[0] || "/items/buku-hci.svg"}
            alt={item.title}
            className="h-10 w-10 shrink-0 rounded-lg bg-slate-100 object-cover"
          />
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-bold text-slate-900">
              {item.title}
            </p>
            <p className="inline-flex items-center gap-1 text-[11px] text-slate-600">
              <MapPin className="h-3 w-3 text-teal-700" aria-hidden="true" />
              <span>{item.campusArea}</span>
            </p>
          </div>
          <span className="text-xs font-semibold text-teal-700">Detail</span>
        </Link>
      )}

      <main className="flex-1 space-y-2.5 overflow-y-auto p-4">
        {thread.messages.length === 0 ? (
          <div className="rounded-2xl bg-white p-4 text-center text-xs text-slate-600 ring-1 ring-slate-200">
            Mulai percakapan untuk menentukan waktu dan titik temu serah terima di kampus.
          </div>
        ) : (
          thread.messages.map((msg) => {
            const isMine = msg.senderId === currentUser.id;
            return (
              <div
                key={msg.id}
                className={`flex ${isMine ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                    isMine
                      ? "rounded-br-sm bg-teal-700 text-white"
                      : "rounded-bl-sm bg-white text-slate-900 ring-1 ring-slate-200"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            );
          })
        )}
      </main>

      <div className="sticky bottom-0 border-t border-slate-200 bg-white px-3 pb-3 pt-2">
        <div className="no-scrollbar mb-2 flex gap-1.5 overflow-x-auto">
          {QUICK_REPLIES.map((qr) => (
            <button
              key={qr}
              type="button"
              onClick={() => handleSend(qr)}
              className="min-h-[40px] shrink-0 rounded-full border border-teal-200 bg-teal-50 px-3.5 text-xs font-medium text-teal-900 hover:bg-teal-100"
            >
              {qr}
            </button>
          ))}
        </div>

        <form onSubmit={onSubmit} className="flex items-center gap-2">
          <label htmlFor="chat-input" className="sr-only">
            Tulis pesan
          </label>
          <input
            id="chat-input"
            name="message"
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Tulis pesan untuk janjian..."
            className="min-h-[44px] flex-1 rounded-xl border border-slate-300 bg-slate-50 px-3.5 text-sm text-slate-900 focus:border-teal-700 focus:bg-white focus:outline-none"
          />
          <button
            type="submit"
            aria-label="Kirim pesan"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-700 text-white hover:bg-teal-800"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
          </button>
        </form>
      </div>
    </div>
  );
}

export default function ChatDetailPage() {
  return (
    <Suspense fallback={<div className="p-4 text-sm text-slate-600">Memuat chat...</div>}>
      <ChatDetailInner />
    </Suspense>
  );
}
