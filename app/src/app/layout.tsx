import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { AppStateProvider } from "@/context/AppStateContext";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "PinjamPeer — Peminjaman Barang Kampus",
  description:
    "Platform peminjaman barang peer-to-peer berbasis kampus untuk mahasiswa: cepat, dekat, dan terverifikasi.",
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0F766E",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${jakarta.variable} h-full antialiased`}>
      <body className="min-h-full bg-slate-100 text-slate-900">
        <AppStateProvider>
          <div className="mx-auto flex min-h-dvh w-full max-w-[430px] flex-col bg-white shadow-sm sm:border-x sm:border-slate-200">
            {children}
          </div>
        </AppStateProvider>
      </body>
    </html>
  );
}
