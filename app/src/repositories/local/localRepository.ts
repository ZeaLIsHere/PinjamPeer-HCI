import { createSeedSnapshot } from "@/data/seed";
import { CAMPUS_MEETUP_POINTS } from "@/lib/constants";
import {
  addDaysIsoDate,
  filterItems,
  formatShortIndoDate,
  getTodayIsoDate,
  isValidCampusEmail,
  validateBorrowDates,
} from "@/lib/validation";
import { PinjamPeerRepository } from "@/repositories/interfaces";
import {
  AppDataSnapshot,
  BorrowLoan,
  ChatMessage,
  ChatThread,
  CreateItemInput,
  CreateLoanRequestInput,
  IssueReportDetail,
  ItemFilter,
  ItemListing,
  LoanStatus,
  PeerReview,
  SubmitReviewInput,
  UpdateItemInput,
  UserProfile,
} from "@/types/domain";

const STORAGE_KEY = "pinjampeer_state_v1";

function cloneSnapshot(data: AppDataSnapshot): AppDataSnapshot {
  return JSON.parse(JSON.stringify(data)) as AppDataSnapshot;
}

function makeId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "MH";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

export class LocalStorageRepository implements PinjamPeerRepository {
  private memoryFallback: AppDataSnapshot | null = null;

  private read(): AppDataSnapshot {
    if (typeof window === "undefined") {
      if (!this.memoryFallback) {
        this.memoryFallback = createSeedSnapshot();
      }
      return cloneSnapshot(this.memoryFallback);
    }
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const seed = createSeedSnapshot();
        this.write(seed);
        return seed;
      }
      return JSON.parse(raw) as AppDataSnapshot;
    } catch {
      if (!this.memoryFallback) {
        this.memoryFallback = createSeedSnapshot();
      }
      return cloneSnapshot(this.memoryFallback);
    }
  }

  private write(snapshot: AppDataSnapshot): void {
    this.memoryFallback = cloneSnapshot(snapshot);
    if (typeof window !== "undefined") {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
      } catch {
        // Ignore storage quota errors in restricted private browsing modes
      }
    }
  }

  getSnapshot(): AppDataSnapshot {
    return this.read();
  }

  resetLocalState(): AppDataSnapshot {
    const fresh = createSeedSnapshot();
    fresh.hasOnboarded = true;
    this.write(fresh);
    return fresh;
  }

  completeOnboarding(): AppDataSnapshot {
    const state = this.read();
    state.hasOnboarded = true;
    this.write(state);
    return state;
  }

  loginWithCampusEmail(email: string): UserProfile {
    const normalized = email.trim().toLowerCase();
    if (!isValidCampusEmail(normalized)) {
      throw new Error("Gunakan email kampus resmi berakhiran .ac.id");
    }
    const state = this.read();
    const existing = state.users.find(
      (u) => u.email.toLowerCase() === normalized,
    );
    if (existing) {
      state.currentUserId = existing.id;
      state.hasOnboarded = true;
      this.write(state);
      return existing;
    }

    const nameFromEmail = normalized
      .split("@")[0]
      .replace(/[._-]+/g, " ")
      .replace(/\b\w/g, (ch) => ch.toUpperCase());

    const created: UserProfile = {
      id: makeId("user"),
      name: nameFromEmail || "Mahasiswa Kampus",
      email: normalized,
      verifiedCampus: true,
      faculty: "Fakultas Teknik",
      major: "Teknik Informatika",
      cohortYear: "2023",
      avatarColor: "#0F766E",
      avatarInitials: getInitials(nameFromEmail),
      ratingAvg: 5.0,
      reviewCount: 0,
      completedLoansCount: 0,
      badges: [],
    };

    state.users.push(created);
    state.currentUserId = created.id;
    state.hasOnboarded = true;
    this.write(state);
    return created;
  }

  registerWithCampusEmail(input: {
    name: string;
    email: string;
    faculty: string;
    major: string;
    cohortYear: string;
  }): UserProfile {
    const normalized = input.email.trim().toLowerCase();
    if (!input.name.trim()) {
      throw new Error("Nama lengkap wajib diisi.");
    }
    if (!isValidCampusEmail(normalized)) {
      throw new Error("Email kampus wajib berakhiran .ac.id.");
    }
    const state = this.read();
    const existing = state.users.find(
      (u) => u.email.toLowerCase() === normalized,
    );
    if (existing) {
      existing.name = input.name.trim();
      existing.faculty = input.faculty;
      existing.major = input.major;
      existing.cohortYear = input.cohortYear;
      existing.avatarInitials = getInitials(input.name);
      state.currentUserId = existing.id;
      state.hasOnboarded = true;
      this.write(state);
      return existing;
    }

    const created: UserProfile = {
      id: makeId("user"),
      name: input.name.trim(),
      email: normalized,
      verifiedCampus: true,
      faculty: input.faculty,
      major: input.major,
      cohortYear: input.cohortYear,
      avatarColor: "#0F766E",
      avatarInitials: getInitials(input.name),
      ratingAvg: 5.0,
      reviewCount: 0,
      completedLoansCount: 0,
      badges: [],
    };

    state.users.push(created);
    state.currentUserId = created.id;
    state.hasOnboarded = true;
    this.write(state);
    return created;
  }

  switchAccount(userId: string): UserProfile {
    const state = this.read();
    const user = state.users.find((u) => u.id === userId);
    if (!user) {
      throw new Error("Akun mahasiswa tidak ditemukan.");
    }
    state.currentUserId = user.id;
    state.hasOnboarded = true;
    this.write(state);
    return user;
  }

  logout(): void {
    const state = this.read();
    state.currentUserId = null;
    this.write(state);
  }

  getUserById(userId: string): UserProfile | undefined {
    return this.read().users.find((u) => u.id === userId);
  }

  listItems(filter?: ItemFilter): ItemListing[] {
    return filterItems(this.read().items, filter);
  }

  getItemById(itemId: string): ItemListing | undefined {
    return this.read().items.find((i) => i.id === itemId);
  }

  createItem(input: CreateItemInput): ItemListing {
    const state = this.read();
    if (!state.currentUserId) {
      throw new Error("Silakan masuk terlebih dahulu.");
    }
    if (!input.title.trim()) {
      throw new Error("Nama barang wajib diisi.");
    }

    const created: ItemListing = {
      id: makeId("item"),
      ownerId: state.currentUserId,
      title: input.title.trim(),
      category: input.category,
      condition: input.condition,
      description: input.description.trim() || "Tersedia untuk dipinjam di area kampus.",
      photos:
        input.photos.length > 0 ? input.photos : ["/items/buku-hci.jpg"],
      maxDurationDays: Math.max(1, Math.min(14, input.maxDurationDays)),
      campusArea: input.campusArea.trim() || "Area Kampus",
      faculty: input.faculty,
      distanceMeters: 120,
      isAvailable: true,
      createdAt: new Date().toISOString(),
    };

    state.items.unshift(created);
    this.write(state);
    return created;
  }

  toggleItemAvailability(itemId: string): ItemListing {
    const state = this.read();
    const item = state.items.find((i) => i.id === itemId);
    if (!item) {
      throw new Error("Barang tidak ditemukan.");
    }
    item.isAvailable = !item.isAvailable;
    this.write(state);
    return item;
  }

  updateItem(itemId: string, input: UpdateItemInput): ItemListing {
    const state = this.read();
    const item = state.items.find((i) => i.id === itemId);
    if (!item) {
      throw new Error("Barang tidak ditemukan.");
    }
    if (input.title !== undefined) {
      if (!input.title.trim()) {
        throw new Error("Nama barang wajib diisi.");
      }
      item.title = input.title.trim();
    }
    if (input.category !== undefined) item.category = input.category;
    if (input.condition !== undefined) item.condition = input.condition;
    if (input.description !== undefined) {
      item.description =
        input.description.trim() || "Tersedia untuk dipinjam di area kampus.";
    }
    if (input.photos !== undefined && input.photos.length > 0) {
      item.photos = input.photos;
    }
    if (input.maxDurationDays !== undefined) {
      item.maxDurationDays = Math.max(1, Math.min(14, input.maxDurationDays));
    }
    if (input.campusArea !== undefined) {
      item.campusArea = input.campusArea.trim() || "Area Kampus";
    }
    if (input.faculty !== undefined) item.faculty = input.faculty;
    if (input.isAvailable !== undefined) item.isAvailable = input.isAvailable;

    this.write(state);
    return item;
  }

  deleteItem(itemId: string): void {
    const state = this.read();
    const hasOngoingLoan = state.loans.some(
      (loan) =>
        loan.itemId === itemId &&
        (loan.status === "approved" ||
          loan.status === "active" ||
          loan.status === "return_pending"),
    );
    if (hasOngoingLoan) {
      throw new Error(
        "Barang tidak dapat dihapus karena sedang dalam proses peminjaman aktif.",
      );
    }
    state.items = state.items.filter((i) => i.id !== itemId);
    this.write(state);
  }

  listLoansForBorrower(borrowerId: string): BorrowLoan[] {
    return this.read()
      .loans.filter((l) => l.borrowerId === borrowerId)
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  }

  listIncomingRequestsForOwner(ownerId: string): BorrowLoan[] {
    return this.read()
      .loans.filter((l) => l.ownerId === ownerId)
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  }

  getLoanById(loanId: string): BorrowLoan | undefined {
    return this.read().loans.find((l) => l.id === loanId);
  }

  createBorrowRequest(input: CreateLoanRequestInput): BorrowLoan {
    const state = this.read();
    if (!state.currentUserId) {
      throw new Error("Silakan login menggunakan email kampus terlebih dahulu.");
    }
    const item = state.items.find((i) => i.id === input.itemId);
    if (!item) {
      throw new Error("Barang tidak ditemukan.");
    }
    if (!item.isAvailable) {
      throw new Error("Barang sedang dipinjam orang lain.");
    }
    if (item.ownerId === state.currentUserId) {
      throw new Error("Kamu tidak dapat meminjam barang milik sendiri.");
    }

    const dateError = validateBorrowDates(
      input.startDate,
      input.durationDays,
      item.maxDurationDays,
      getTodayIsoDate(),
    );
    if (dateError) {
      throw new Error(dateError);
    }

    const now = new Date().toISOString();
    const loan: BorrowLoan = {
      id: makeId("loan"),
      itemId: item.id,
      borrowerId: state.currentUserId,
      ownerId: item.ownerId,
      startDate: input.startDate,
      durationDays: input.durationDays,
      dueDate: addDaysIsoDate(input.startDate, input.durationDays),
      note: input.note?.trim() || undefined,
      status: "pending",
      borrowerReviewed: false,
      ownerReviewed: false,
      createdAt: now,
      updatedAt: now,
    };

    state.loans.unshift(loan);

    // Automatically open/update a chat thread with a contextual request template + owner prompt
    const owner = state.users.find((u) => u.id === item.ownerId);
    const ownerFirstName = owner ? owner.name.split(" ")[0] : "Kak";
    const dateRangeText = `${formatShortIndoDate(loan.startDate)} – ${formatShortIndoDate(loan.dueDate)}`;
    const noteSuffix = loan.note ? ` Catatan: "${loan.note}".` : "";

    let thread = state.threads.find(
      (t) =>
        t.itemId === item.id &&
        t.participantIds.includes(state.currentUserId!) &&
        t.participantIds.includes(item.ownerId),
    );
    if (!thread) {
      thread = {
        id: makeId("thread"),
        itemId: item.id,
        loanId: loan.id,
        participantIds: [state.currentUserId, item.ownerId],
        lastMessageAt: now,
        messages: [],
      };
      state.threads.unshift(thread);
    } else {
      thread.loanId = loan.id;
      thread.lastMessageAt = now;
    }

    const replyTimestamp = new Date(Date.now() + 1000).toISOString();
    thread.messages.push(
      {
        id: makeId("msg"),
        threadId: thread.id,
        senderId: state.currentUserId,
        text: `Halo Kak ${ownerFirstName}, saya mengajukan pinjam ${item.title} untuk tanggal ${dateRangeText} (${loan.durationDays} hari).${noteSuffix} Kira-kira bisa ketemuan di mana dan jam berapa ya?`,
        createdAt: now,
      },
      {
        id: makeId("msg"),
        threadId: thread.id,
        senderId: item.ownerId,
        text: `Halo! Permintaan pinjam ${item.title} sudah saya terima. Pilih titik temu kampus & jam pertemuan di bawah ini ya agar langsung saya setujui.`,
        createdAt: replyTimestamp,
      },
    );
    thread.lastMessageAt = replyTimestamp;

    this.write(state);
    return loan;
  }

  updateLoanStatus(
    loanId: string,
    status: LoanStatus,
    extra?: { meetupPoint?: string; issueReport?: IssueReportDetail | string },
  ): BorrowLoan {
    const state = this.read();
    const loan = state.loans.find((l) => l.id === loanId);
    if (!loan) {
      throw new Error("Data peminjaman tidak ditemukan.");
    }

    loan.status = status;
    loan.updatedAt = new Date().toISOString();
    if (extra?.meetupPoint) {
      loan.meetupPoint = extra.meetupPoint;
    }
    if (extra?.issueReport) {
      loan.issueReport = extra.issueReport;
    }

    const item = state.items.find((i) => i.id === loan.itemId);
    if (item) {
      if (status === "approved" || status === "active" || status === "return_pending") {
        item.isAvailable = false;
      } else if (
        status === "completed" ||
        status === "rejected" ||
        status === "cancelled"
      ) {
        item.isAvailable = true;
      }
    }

    if (status === "completed") {
      const borrower = state.users.find((u) => u.id === loan.borrowerId);
      const owner = state.users.find((u) => u.id === loan.ownerId);
      if (borrower) borrower.completedLoansCount += 1;
      if (owner) owner.completedLoansCount += 1;
    }

    this.write(state);
    return loan;
  }

  listThreadsForUser(userId: string): ChatThread[] {
    return this.read()
      .threads.filter((t) => t.participantIds.includes(userId))
      .sort((a, b) => b.lastMessageAt.localeCompare(a.lastMessageAt));
  }

  getOrCreateThread(
    itemId: string,
    peerUserId: string,
    loanId?: string,
  ): ChatThread {
    const state = this.read();
    if (!state.currentUserId) {
      throw new Error("Silakan login terlebih dahulu.");
    }
    const me = state.currentUserId;
    const existing = state.threads.find(
      (t) =>
        t.itemId === itemId &&
        t.participantIds.includes(me) &&
        t.participantIds.includes(peerUserId),
    );
    if (existing) {
      if (loanId && !existing.loanId) {
        existing.loanId = loanId;
        this.write(state);
      }
      return existing;
    }

    const now = new Date().toISOString();
    const created: ChatThread = {
      id: makeId("thread"),
      itemId,
      loanId,
      participantIds: [me, peerUserId],
      lastMessageAt: now,
      messages: [],
    };
    state.threads.unshift(created);
    this.write(state);
    return created;
  }

  getThreadById(threadId: string): ChatThread | undefined {
    return this.read().threads.find((t) => t.id === threadId);
  }

  sendMessage(threadId: string, text: string): ChatMessage {
    const trimmed = text.trim();
    if (!trimmed) {
      throw new Error("Pesan tidak boleh kosong.");
    }
    const state = this.read();
    if (!state.currentUserId) {
      throw new Error("Silakan login terlebih dahulu.");
    }
    const thread = state.threads.find((t) => t.id === threadId);
    if (!thread) {
      throw new Error("Percakapan tidak ditemukan.");
    }

    const now = new Date().toISOString();
    const msg: ChatMessage = {
      id: makeId("msg"),
      threadId,
      senderId: state.currentUserId,
      text: trimmed,
      createdAt: now,
    };

    thread.messages.push(msg);
    thread.lastMessageAt = now;
    this.write(state);
    return msg;
  }

  agreeMeetupInChat(
    threadId: string,
    meetupPoint: string,
    timeLabel: string,
  ): BorrowLoan | null {
    const state = this.read();
    if (!state.currentUserId) return null;
    const thread = state.threads.find((t) => t.id === threadId);
    if (!thread) return null;

    const combinedMeetup = `${meetupPoint} • ${timeLabel}`;
    const now = new Date().toISOString();
    thread.messages.push({
      id: makeId("msg"),
      threadId,
      senderId: state.currentUserId,
      text: `Saya pilih ketemuan di ${meetupPoint} jam ${timeLabel} ya!`,
      createdAt: now,
    });
    thread.lastMessageAt = now;

    const loan = thread.loanId
      ? state.loans.find((l) => l.id === thread.loanId)
      : undefined;
    if (loan) {
      loan.meetupPoint = combinedMeetup;
      loan.updatedAt = now;
    }

    this.write(state);
    return loan ?? null;
  }

  simulatePeerReply(threadId: string, lastUserText: string): ChatMessage | null {
    const state = this.read();
    if (!state.currentUserId) return null;
    const thread = state.threads.find((t) => t.id === threadId);
    if (!thread) return null;
    const peerId = thread.participantIds.find(
      (id) => id !== state.currentUserId,
    );
    if (!peerId) return null;

    const now = new Date().toISOString();
    const lower = lastUserText.toLowerCase();
    const linkedLoan = thread.loanId
      ? state.loans.find((l) => l.id === thread.loanId)
      : undefined;
    const item = state.items.find((i) => i.id === thread.itemId);

    const matchedCampusPoint = CAMPUS_MEETUP_POINTS.find(
      (pt) =>
        lower.includes(pt.id) || lower.includes(pt.label.toLowerCase()),
    );

    if (
      linkedLoan &&
      linkedLoan.status === "pending" &&
      linkedLoan.borrowerId === state.currentUserId &&
      (linkedLoan.meetupPoint || matchedCampusPoint)
    ) {
      const resolvedMeetup =
        linkedLoan.meetupPoint ||
        `${matchedCampusPoint!.label} • 13.00 WIB`;
      linkedLoan.status = "approved";
      linkedLoan.meetupPoint = resolvedMeetup;
      linkedLoan.updatedAt = now;
      if (item) {
        item.isAvailable = false;
      }

      const approvalReply: ChatMessage = {
        id: makeId("msg"),
        threadId,
        senderId: peerId,
        text: `Oke deal! Peminjaman ${item?.title ?? "barang"} sudah saya setujui. Sampai ketemu di ${resolvedMeetup} ya.`,
        createdAt: now,
      };
      thread.messages.push(approvalReply);
      thread.lastMessageAt = now;
      this.write(state);
      return approvalReply;
    }

    let replyText =
      "Siap, pesan sudah masuk! Kabari saja jam berapa kita bisa ketemuan di kampus ya.";
    if (lower.includes("perpustakaan") || lower.includes("kantin")) {
      replyText =
        "Boleh banget, titik temu di situ aman dan ramai. Saya bisa sekitar jam 10.00 atau setelah kelas.";
    } else if (lower.includes("tersedia") || lower.includes("masih ada")) {
      replyText =
        "Masih tersedia kok! Silakan langsung ajukan request pinjam dari halaman detail barang ya.";
    }

    const reply: ChatMessage = {
      id: makeId("msg"),
      threadId,
      senderId: peerId,
      text: replyText,
      createdAt: now,
    };
    thread.messages.push(reply);
    thread.lastMessageAt = now;
    this.write(state);
    return reply;
  }

  listReviewsForUser(targetUserId: string): PeerReview[] {
    return this.read()
      .reviews.filter((r) => r.targetUserId === targetUserId)
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  submitReview(input: SubmitReviewInput): PeerReview {
    const state = this.read();
    if (!state.currentUserId) {
      throw new Error("Silakan login terlebih dahulu.");
    }
    const loan = state.loans.find((l) => l.id === input.loanId);
    if (!loan) {
      throw new Error("Data peminjaman tidak ditemukan.");
    }

    const review: PeerReview = {
      id: makeId("rev"),
      loanId: input.loanId,
      reviewerId: state.currentUserId,
      targetUserId: input.targetUserId,
      overallRating: input.overallRating,
      conditionOrPunctualityRating: input.conditionOrPunctualityRating,
      communicationRating: input.communicationRating,
      comment: input.comment.trim(),
      createdAt: new Date().toISOString(),
    };

    state.reviews.unshift(review);
    if (state.currentUserId === loan.borrowerId) {
      loan.borrowerReviewed = true;
    } else if (state.currentUserId === loan.ownerId) {
      loan.ownerReviewed = true;
    }

    const targetUser = state.users.find((u) => u.id === input.targetUserId);
    if (targetUser) {
      const targetReviews = state.reviews.filter(
        (r) => r.targetUserId === targetUser.id,
      );
      const total = targetReviews.reduce((acc, r) => acc + r.overallRating, 0);
      targetUser.reviewCount = targetReviews.length;
      targetUser.ratingAvg = Number((total / targetReviews.length).toFixed(1));
    }

    this.write(state);
    return review;
  }
}
