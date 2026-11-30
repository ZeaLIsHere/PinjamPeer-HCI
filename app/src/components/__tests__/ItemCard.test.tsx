import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ItemCard } from "@/components/items/ItemCard";
import { ItemListing, UserProfile } from "@/types/domain";

const MOCK_ITEM: ItemListing = {
  id: "item-test-1",
  ownerId: "user-siti",
  title: "Jas Laboratorium Putih (Ukuran M)",
  category: "alat-lab",
  condition: "Baik",
  description: "Bersih dan siap pakai.",
  photos: ["/items/jas-lab.svg"],
  maxDurationDays: 3,
  campusArea: "Asrama Mahasiswa",
  faculty: "Fakultas Ilmu Budaya",
  distanceMeters: 500,
  isAvailable: true,
  createdAt: "2026-11-30T00:00:00.000Z",
};

const MOCK_OWNER: UserProfile = {
  id: "user-siti",
  name: "Siti Nurhaliza",
  email: "siti@usu.ac.id",
  verifiedCampus: true,
  faculty: "Fakultas Ilmu Budaya",
  major: "Sastra Inggris",
  cohortYear: "2021",
  avatarColor: "#0369A1",
  avatarInitials: "SN",
  ratingAvg: 4.8,
  reviewCount: 23,
  completedLoansCount: 26,
  badges: ["Super Lender"],
};

describe("ItemCard", () => {
  it("renders title, distance, and owner rating concisely", () => {
    render(<ItemCard item={MOCK_ITEM} owner={MOCK_OWNER} />);
    expect(
      screen.getByText("Jas Laboratorium Putih (Ukuran M)"),
    ).toBeInTheDocument();
    expect(screen.getByText("500m")).toBeInTheDocument();
    expect(screen.getByText("4.8")).toBeInTheDocument();
  });

  it("shows unavailable badge when item is currently borrowed", () => {
    render(
      <ItemCard item={{ ...MOCK_ITEM, isAvailable: false }} owner={MOCK_OWNER} />,
    );
    expect(screen.getByText("Sedang Dipinjam")).toBeInTheDocument();
  });
});
