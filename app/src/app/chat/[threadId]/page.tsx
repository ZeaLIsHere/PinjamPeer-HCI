"use client";

import { FormEvent, Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { CalendarClock, CheckCircle2, MapPin, Send } from "lucide-react";
import { StatusBadge } from "@/components/common/StatusBadge";
import { MobileHeader } from "@/components/layout/MobileHeader";
import { useAppState } from "@/context/AppStateContext";
import { CAMPUS_MEETUP_POINTS, CAMPUS_MEETUP_TIMES } from "@/lib/constants";

const QUICK_REPLIES = [
  "Ketemuan di Lobi Perpustakaan Pusat?",
  "Ketemuan di Kantin Pusat?",
  "Apakah masih tersedia hari ini?",
];

function ChatDetailInner() {
  const params = useParams<{ threadId: string }>();
  const {
    getThreadById,
    getItemById,
    getUserById,
    getLoanById,
    currentUser,
    sendMessage,
    agreeMeetupInChat,
    simulatePeerReply,
    updateLoanStatus,
    isHydrated,
  } = useAppState();

  const [draft, setDraft] = useState("");
  const [selectedPoint, setSelectedPoint] = useState(
    CAMPUS_MEETUP_POINTS[0].label,
  );
  const [selectedTime, setSelectedTime] = useState<string>(
    CAMPUS_MEETUP_TIMES[1],
  );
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
  const linkedLoan = thread?.loanId ? getLoanById(thread.loanId) : undefined;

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

  const schedulePeerReply = (messageText: string) => {
    if (replyTimerRef.current) clearTimeout(replyTimerRef.current);
    replyTimerRef.current = setTimeout(() => {
      simulatePeerReply(thread.id, messageText);
    }, 600);
  };

  const handleSend = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    sendMessage(thread.id, trimmed);
    setDraft("");
    schedulePeerReply(trimmed);
  };

  const handleAgreeMeetup = () => {
    agreeMeetupInChat(thread.id, selectedPoint, selectedTime);
    schedulePeerReply(`Saya pilih ketemuan di ${selectedPoint} jam ${selectedTime}`);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    handleSend(draft);
  };

  const isBorrowerPendingDeal =
    linkedLoan &&
    linkedLoan.borrowerId === currentUser.id &&
    linkedLoan.status === "pending";

  const isBorrowerApproved =
    linkedLoan &&
    linkedLoan.borrowerId === currentUser.id &&
    linkedLoan.status === "approved";

  return (
    <div className="flex flex-1 flex-col bg-slate-50">
      <MobileHeader
        title={peer?.name ?? "Chat Mahasiswa"}
        backHref="/chat"
        rightSlot={
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-800">
            <span
              className="h-2 w-2 rounded-full bg-emerald-500"
              aria-hidden="true"
            />
            Aktif
          </span>
        }
      />

      {item && (
        <Link
          href={`/items/${item.id}`}
          className="flex items-center gap-3 border-b border-slate-200 bg-white px-4 py-2.5 hover:bg-slate-50"
        >
          <img
            src={item.photos[0] || "/items/buku-hci.jpg"}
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
          {linkedLoan ? (
            <StatusBadge status={linkedLoan.status} />
          ) : (
            <span className="text-xs font-semibold text-teal-700">Detail</span>
          )}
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

        {isBorrowerApproved && (
          <section className="rounded-2xl border border-sky-200 bg-sky-50 p-3.5">
            <div className="flex items-start gap-2.5">
              <CheckCircle2
                className="mt-0.5 h-5 w-5 shrink-0 text-sky-700"
                aria-hidden="true"
              />
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold text-sky-950">
                  Peminjaman Disetujui • Siap Diambil
                </p>
                {linkedLoan.meetupPoint && (
                  <p className="mt-0.5 text-xs text-sky-900">
                    Titik temu: <strong>{linkedLoan.meetupPoint}</strong>
                  </p>
                )}
              </div>
            </div>
            <div className="mt-3 flex gap-2">
              <button
                type="button"
                onClick={() => updateLoanStatus(linkedLoan.id, "active")}
                className="min-h-[42px] flex-1 rounded-xl bg-sky-700 px-3 text-xs font-bold text-white hover:bg-sky-800"
              >
                Barang Sudah Saya Terima
              </button>
              <Link
                href="/loans"
                className="inline-flex min-h-[42px] items-center justify-center rounded-xl border border-sky-300 bg-white px-3 text-xs font-semibold text-sky-900 hover:bg-sky-100/50"
              >
                Pinjaman
              </Link>
            </div>
          </section>
        )}
      </main>

      <div className="sticky bottom-0 border-t border-slate-200 bg-white px-3 pb-3 pt-2.5">
        {isBorrowerPendingDeal && (
          <section className="mb-3 space-y-2.5 rounded-2xl border border-teal-200 bg-teal-50/60 p-3">
            <p className="text-xs font-bold text-teal-950">
              Sepakati Lokasi & Jam Pertemuan untuk Konfirmasi
            </p>

            <div>
              <p className="mb-1 flex items-center gap-1 text-[11px] font-semibold text-slate-700">
                <MapPin className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" />
                <span>Lokasi Kampus</span>
              </p>
              <div className="no-scrollbar flex gap-1.5 overflow-x-auto">
                {CAMPUS_MEETUP_POINTS.map((pt) => (
                  <button
                    key={pt.id}
                    type="button"
                    onClick={() => setSelectedPoint(pt.label)}
                    className={`min-h-[36px] shrink-0 rounded-full px-3 text-xs font-semibold ${
                      selectedPoint === pt.label
                        ? "bg-teal-700 text-white"
                        : "border border-slate-200 bg-white text-slate-700"
                    }`}
                  >
                    {pt.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-1 flex items-center gap-1 text-[11px] font-semibold text-slate-700">
                <CalendarClock
                  className="h-3.5 w-3.5 text-teal-700"
                  aria-hidden="true"
                />
                <span>Jam Serah Terima</span>
              </p>
              <div className="no-scrollbar flex gap-1.5 overflow-x-auto">
                {CAMPUS_MEETUP_TIMES.map((time) => (
                  <button
                    key={time}
                    type="button"
                    onClick={() => setSelectedTime(time)}
                    className={`min-h-[36px] shrink-0 rounded-full px-3 text-xs font-semibold ${
                      selectedTime === time
                        ? "bg-slate-900 text-white"
                        : "border border-slate-200 bg-white text-slate-700"
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={handleAgreeMeetup}
              className="min-h-[44px] w-full rounded-xl bg-teal-700 px-3 text-xs font-bold text-white hover:bg-teal-800"
            >
              Sepakati Pertemuan & Minta Persetujuan
            </button>
          </section>
        )}

        {!isBorrowerPendingDeal && (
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
        )}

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
    <Suspense
      fallback={
        <div className="p-4 text-sm text-slate-600">Memuat chat...</div>
      }
    >
      <ChatDetailInner />
    </Suspense>
  );
}
