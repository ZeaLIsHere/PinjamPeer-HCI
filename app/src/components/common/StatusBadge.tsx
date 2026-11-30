import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Handshake,
  Hourglass,
  XCircle,
} from "lucide-react";
import { LoanStatus } from "@/types/domain";

interface StatusBadgeProps {
  status: LoanStatus;
  dueSoon?: boolean;
}

const STATUS_CONFIG: Record<
  LoanStatus,
  {
    label: string;
    className: string;
    icon: React.ComponentType<{ className?: string }>;
  }
> = {
  pending: {
    label: "Menunggu Konfirmasi",
    className: "bg-amber-50 text-amber-800 ring-amber-200",
    icon: Clock,
  },
  approved: {
    label: "Disetujui • Siap Ambil",
    className: "bg-sky-50 text-sky-800 ring-sky-200",
    icon: Handshake,
  },
  active: {
    label: "Sedang Dipinjam",
    className: "bg-teal-50 text-teal-800 ring-teal-200",
    icon: Hourglass,
  },
  return_pending: {
    label: "Menunggu Konfirmasi Pemilik",
    className: "bg-indigo-50 text-indigo-800 ring-indigo-200",
    icon: Clock,
  },
  completed: {
    label: "Selesai",
    className: "bg-emerald-50 text-emerald-800 ring-emerald-200",
    icon: CheckCircle2,
  },
  rejected: {
    label: "Ditolak",
    className: "bg-rose-50 text-rose-800 ring-rose-200",
    icon: XCircle,
  },
  cancelled: {
    label: "Dibatalkan",
    className: "bg-slate-100 text-slate-700 ring-slate-200",
    icon: XCircle,
  },
};

export function StatusBadge({ status, dueSoon }: StatusBadgeProps) {
  if (status === "active" && dueSoon) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 px-2.5 py-1 text-xs font-bold text-rose-800 ring-1 ring-rose-300">
        <AlertTriangle className="h-3.5 w-3.5 text-rose-600" aria-hidden="true" />
        <span>Kembalikan besok!</span>
      </span>
    );
  }

  const cfg = STATUS_CONFIG[status];
  const Icon = cfg.icon;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${cfg.className}`}
    >
      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
      <span>{cfg.label}</span>
    </span>
  );
}
