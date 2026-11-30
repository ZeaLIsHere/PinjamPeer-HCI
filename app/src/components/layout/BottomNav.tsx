"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ClipboardList,
  Home,
  MessageCircle,
  Package,
  User,
} from "lucide-react";
import { useAppState } from "@/context/AppStateContext";

export function BottomNav() {
  const pathname = usePathname();
  const { urgentReturnCount, incomingRequestCount } = useAppState();

  const navItems = [
    {
      href: "/",
      label: "Beranda",
      icon: Home,
      isActive: pathname === "/" || pathname.startsWith("/search"),
      badgeCount: 0,
    },
    {
      href: "/loans",
      label: "Pinjaman",
      icon: ClipboardList,
      isActive: pathname.startsWith("/loans"),
      badgeCount: urgentReturnCount,
    },
    {
      href: "/my-items",
      label: "Barangku",
      icon: Package,
      isActive: pathname.startsWith("/my-items"),
      badgeCount: incomingRequestCount,
    },
    {
      href: "/chat",
      label: "Chat",
      icon: MessageCircle,
      isActive: pathname.startsWith("/chat"),
      badgeCount: 0,
    },
    {
      href: "/profile",
      label: "Profil",
      icon: User,
      isActive: pathname.startsWith("/profile"),
      badgeCount: 0,
    },
  ];

  return (
    <nav
      aria-label="Navigasi utama"
      className="sticky bottom-0 z-30 mt-auto border-t border-slate-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/90"
    >
      <ul className="grid grid-cols-5">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={item.isActive ? "page" : undefined}
                className={`relative flex min-h-[56px] flex-col items-center justify-center gap-0.5 px-1 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-teal-700 ${
                  item.isActive
                    ? "text-teal-700"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <span className="relative inline-flex">
                  <Icon
                    className="h-5 w-5"
                    strokeWidth={item.isActive ? 2.4 : 1.8}
                    aria-hidden="true"
                  />
                  {item.badgeCount > 0 && (
                    <span
                      aria-label={`${item.badgeCount} perlu perhatian`}
                      className="absolute -right-2 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-rose-600 px-1 text-[10px] font-bold leading-none text-white"
                    >
                      {item.badgeCount}
                    </span>
                  )}
                </span>
                <span className="truncate">{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
