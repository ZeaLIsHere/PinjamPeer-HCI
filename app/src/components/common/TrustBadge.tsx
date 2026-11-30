import { ShieldCheck } from "lucide-react";

interface TrustBadgeProps {
  verified: boolean;
  label?: string;
}

export function TrustBadge({
  verified,
  label = "Terverifikasi .ac.id",
}: TrustBadgeProps) {
  if (!verified) return null;

  return (
    <span className="inline-flex items-center gap-1 text-xs font-medium text-teal-800">
      <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-teal-700" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}
