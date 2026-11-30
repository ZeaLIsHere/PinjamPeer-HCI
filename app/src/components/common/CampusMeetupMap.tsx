import { MapPin } from "lucide-react";
import { CAMPUS_MEETUP_POINTS } from "@/lib/constants";

interface CampusMeetupMapProps {
  selectedLabel: string;
  compact?: boolean;
}

export function CampusMeetupMap({
  selectedLabel,
  compact = false,
}: CampusMeetupMapProps) {
  const matched =
    CAMPUS_MEETUP_POINTS.find((pt) =>
      selectedLabel.toLowerCase().includes(pt.id) ||
      pt.label.toLowerCase() === selectedLabel.toLowerCase(),
    ) ?? CAMPUS_MEETUP_POINTS[0];

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
      <svg
        viewBox="0 0 320 180"
        role="img"
        aria-label={`Peta titik temu kampus di ${selectedLabel}`}
        className={compact ? "h-32 w-full" : "h-44 w-full"}
      >
        <rect width="320" height="180" fill="#ECFDF5" />
        {/* Campus roads */}
        <path
          d="M0 95 H320 M160 0 V180 M68 40 L256 140"
          stroke="#CBD5E1"
          strokeWidth="10"
          strokeLinecap="round"
        />
        <path
          d="M0 95 H320 M160 0 V180"
          stroke="#FFFFFF"
          strokeWidth="4"
          strokeDasharray="6 6"
        />
        {/* Campus blocks */}
        <rect x="44" y="42" width="48" height="36" rx="6" fill="#CCFBF1" stroke="#5EEAD4" />
        <rect x="132" y="66" width="56" height="42" rx="6" fill="#E0F2FE" stroke="#7DD3FC" />
        <rect x="206" y="96" width="52" height="34" rx="6" fill="#FEF3C7" stroke="#FCD34D" />
        <rect x="86" y="108" width="44" height="30" rx="6" fill="#F1F5F9" stroke="#CBD5E1" />

        {CAMPUS_MEETUP_POINTS.map((pt) => {
          const active = pt.id === matched.id;
          return (
            <g key={pt.id}>
              {active && (
                <circle cx={pt.x} cy={pt.y} r="18" fill="#0F766E" opacity="0.2" />
              )}
              <circle
                cx={pt.x}
                cy={pt.y}
                r={active ? 7 : 4}
                fill={active ? "#0F766E" : "#64748B"}
                stroke="#FFFFFF"
                strokeWidth="2"
              />
            </g>
          );
        })}
      </svg>

      <div className="flex items-start gap-2 border-t border-slate-200 bg-white px-3 py-2.5">
        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" aria-hidden="true" />
        <div className="min-w-0">
          <p className="truncate text-xs font-bold text-slate-900">
            {selectedLabel}
          </p>
          <p className="text-[11px] text-slate-600">{matched.areaHint}</p>
        </div>
      </div>
    </div>
  );
}
