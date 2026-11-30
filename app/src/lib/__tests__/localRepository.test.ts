import { beforeEach, describe, expect, it } from "vitest";
import {
  getTodayIsoDate,
  isValidCampusEmail,
  validateBorrowDates,
} from "@/lib/validation";
import { LocalStorageRepository } from "@/repositories/local/localRepository";

describe("Campus validation helpers", () => {
  it("accepts .ac.id campus emails and rejects commercial emails", () => {
    expect(isValidCampusEmail("andi.pratama@usu.ac.id")).toBe(true);
    expect(isValidCampusEmail("budi@students.itb.ac.id")).toBe(true);
    expect(isValidCampusEmail("andi@gmail.com")).toBe(false);
    expect(isValidCampusEmail("not-an-email")).toBe(false);
  });

  it("prevents past dates and durations exceeding owner limit", () => {
    expect(validateBorrowDates("2026-11-29", 1, 3, "2026-11-30")).toContain(
      "masa lampau",
    );
    expect(validateBorrowDates("2026-11-30", 5, 3, "2026-11-30")).toContain(
      "batas maksimal",
    );
    expect(validateBorrowDates("2026-11-30", 2, 3, "2026-11-30")).toBeNull();
  });
});

describe("LocalStorageRepository full lending lifecycle", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("filters items by proximity preset and search query", () => {
    const repo = new LocalStorageRepository();
    const nearby = repo.listItems({ maxDistanceMeters: 500 });
    expect(nearby.every((item) => item.distanceMeters <= 500)).toBe(true);

    const labCoat = repo.listItems({ query: "jas lab" });
    expect(labCoat.length).toBeGreaterThanOrEqual(1);
    expect(labCoat[0].id).toBe("item-jas-lab");
  });

  it("completes request -> approve -> handover -> two-party return -> review", () => {
    const repo = new LocalStorageRepository();
    const today = getTodayIsoDate();

    const loan = repo.createBorrowRequest({
      itemId: "item-buku-hci",
      startDate: today,
      durationDays: 2,
      note: "Untuk tugas HCI",
    });
    expect(loan.status).toBe("pending");

    const approved = repo.updateLoanStatus(loan.id, "approved", {
      meetupPoint: "Lobi Fasilkom-TI",
    });
    expect(approved.status).toBe("approved");
    expect(repo.getItemById("item-buku-hci")?.isAvailable).toBe(false);

    const active = repo.updateLoanStatus(loan.id, "active");
    expect(active.status).toBe("active");

    const returnPending = repo.updateLoanStatus(loan.id, "return_pending");
    expect(returnPending.status).toBe("return_pending");

    const completed = repo.updateLoanStatus(loan.id, "completed");
    expect(completed.status).toBe("completed");
    expect(repo.getItemById("item-buku-hci")?.isAvailable).toBe(true);

    const review = repo.submitReview({
      loanId: loan.id,
      targetUserId: "user-budi",
      overallRating: 5,
      conditionOrPunctualityRating: 5,
      communicationRating: 5,
      comment: "Buku sangat terawat dan cepat direspon.",
    });
    expect(review.overallRating).toBe(5);
    expect(repo.getLoanById(loan.id)?.borrowerReviewed).toBe(true);
  });

  it("supports updateItem, prevents deleting an active loaned item, records issueReport, and simulates peer reply", () => {
    const repo = new LocalStorageRepository();

    const updated = repo.updateItem("item-jas-lab-andi", {
      title: "Kacamata Safety Lab Anti-Embun",
      maxDurationDays: 5,
    });
    expect(updated.title).toBe("Kacamata Safety Lab Anti-Embun");
    expect(updated.maxDurationDays).toBe(5);

    // Loan active-1 is currently active on item-jas-lab -> deleteItem must reject
    expect(() => repo.deleteItem("item-jas-lab")).toThrow(/peminjaman aktif/i);

    // Deleting an item without active loans succeeds
    repo.deleteItem("item-jas-lab-andi");
    expect(repo.getItemById("item-jas-lab-andi")).toBeUndefined();

    // Recording structured issue report
    const reported = repo.updateLoanStatus("loan-active-1", "active", {
      issueReport: {
        category: "Kendala Lainnya",
        description: "Perlu perpanjangan waktu serah terima.",
        reportedAt: "2026-11-30T10:00:00.000Z",
      },
    });
    expect(reported.issueReport).toMatchObject({
      category: "Kendala Lainnya",
    });

    // Simulating peer reply in chat thread
    const reply = repo.simulatePeerReply(
      "thread-andi-siti",
      "Ketemuan di Lobi Perpustakaan?",
    );
    expect(reply?.senderId).toBe("user-siti");
    expect(reply?.text).toContain("titik temu");
  });

  it("auto-creates chat template on borrow request and auto-approves after meetup deal in chat", () => {
    const repo = new LocalStorageRepository();
    const today = getTodayIsoDate();

    const loan = repo.createBorrowRequest({
      itemId: "item-kalkulator",
      startDate: today,
      durationDays: 2,
      note: "Untuk ujian besok",
    });
    expect(loan.status).toBe("pending");

    const threads = repo.listThreadsForUser("user-andi");
    const linkedThread = threads.find((t) => t.loanId === loan.id);
    expect(linkedThread).toBeDefined();
    expect(linkedThread!.messages.length).toBeGreaterThanOrEqual(2);
    expect(linkedThread!.messages[0].text).toContain(
      "Kalkulator Scientific Casio fx-991EX",
    );

    repo.agreeMeetupInChat(
      linkedThread!.id,
      "Lobi Perpustakaan Pusat",
      "13.00 WIB",
    );
    const approvalMsg = repo.simulatePeerReply(
      linkedThread!.id,
      "Saya pilih ketemuan di Lobi Perpustakaan Pusat jam 13.00 WIB ya!",
    );

    expect(approvalMsg?.text).toContain("sudah saya setujui");
    const approvedLoan = repo.getLoanById(loan.id);
    expect(approvedLoan?.status).toBe("approved");
    expect(approvedLoan?.meetupPoint).toBe(
      "Lobi Perpustakaan Pusat • 13.00 WIB",
    );
  });
});
