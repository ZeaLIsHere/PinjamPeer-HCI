import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "PinjamPeer — Peminjaman Barang Kampus",
    short_name: "PinjamPeer",
    description:
      "Platform peminjaman barang peer-to-peer berbasis kampus yang mudah, dekat, dan terpercaya untuk mahasiswa.",
    start_url: "/",
    display: "standalone",
    background_color: "#F8FAFC",
    theme_color: "#0F766E",
    lang: "id",
    icons: [
      {
        src: "/icons/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
  };
}
