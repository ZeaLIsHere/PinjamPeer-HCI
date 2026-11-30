"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
} from "react";
import { createSeedSnapshot } from "@/data/seed";
import { filterItems, isDueTomorrowOrSoon } from "@/lib/validation";
import { getRepository } from "@/repositories";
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

interface AppStateContextValue {
  snapshot: AppDataSnapshot;
  isHydrated: boolean;
  currentUser: UserProfile | null;
  urgentReturnCount: number;
  incomingRequestCount: number;
  getUserById: (userId: string) => UserProfile | undefined;
  listItems: (filter?: ItemFilter) => ItemListing[];
  getItemById: (itemId: string) => ItemListing | undefined;
  listLoansForCurrentUser: () => BorrowLoan[];
  listIncomingForCurrentUser: () => BorrowLoan[];
  getLoanById: (loanId: string) => BorrowLoan | undefined;
  listThreadsForCurrentUser: () => ChatThread[];
  getThreadById: (threadId: string) => ChatThread | undefined;
  listReviewsForUser: (userId: string) => PeerReview[];
  completeOnboarding: () => void;
  loginWithCampusEmail: (email: string) => UserProfile;
  registerWithCampusEmail: (input: {
    name: string;
    email: string;
    faculty: string;
    major: string;
    cohortYear: string;
  }) => UserProfile;
  switchAccount: (userId: string) => UserProfile;
  logout: () => void;
  resetLocalState: () => void;
  createItem: (input: CreateItemInput) => ItemListing;
  updateItem: (itemId: string, input: UpdateItemInput) => ItemListing;
  deleteItem: (itemId: string) => void;
  toggleItemAvailability: (itemId: string) => ItemListing;
  createBorrowRequest: (input: CreateLoanRequestInput) => BorrowLoan;
  updateLoanStatus: (
    loanId: string,
    status: LoanStatus,
    extra?: { meetupPoint?: string; issueReport?: IssueReportDetail | string },
  ) => BorrowLoan;
  getOrCreateThread: (
    itemId: string,
    peerUserId: string,
    loanId?: string,
  ) => ChatThread;
  sendMessage: (threadId: string, text: string) => ChatMessage;
  agreeMeetupInChat: (
    threadId: string,
    meetupPoint: string,
    timeLabel: string,
  ) => BorrowLoan | null;
  simulatePeerReply: (threadId: string, lastUserText: string) => ChatMessage | null;
  submitReview: (input: SubmitReviewInput) => PeerReview;
}

const AppStateContext = createContext<AppStateContextValue | null>(null);

const SERVER_SNAPSHOT: AppDataSnapshot = createSeedSnapshot("2026-11-30");
let clientSnapshotCache: AppDataSnapshot | null = null;
const storeListeners = new Set<() => void>();

function subscribeStore(listener: () => void): () => void {
  storeListeners.add(listener);
  const onStorage = () => {
    clientSnapshotCache = getRepository().getSnapshot();
    storeListeners.forEach((fn) => fn());
  };
  if (typeof window !== "undefined") {
    window.addEventListener("storage", onStorage);
  }
  return () => {
    storeListeners.delete(listener);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", onStorage);
    }
  };
}

function getClientSnapshot(): AppDataSnapshot {
  if (!clientSnapshotCache) {
    clientSnapshotCache = getRepository().getSnapshot();
  }
  return clientSnapshotCache;
}

function getServerSnapshot(): AppDataSnapshot {
  return SERVER_SNAPSHOT;
}

const emptySubscribe = () => () => {};

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const repo = useMemo(() => getRepository(), []);
  const snapshot = useSyncExternalStore(
    subscribeStore,
    getClientSnapshot,
    getServerSnapshot,
  );
  const isHydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  const sync = useCallback(() => {
    clientSnapshotCache = repo.getSnapshot();
    storeListeners.forEach((fn) => fn());
  }, [repo]);

  const currentUser = useMemo(() => {
    if (!snapshot.currentUserId) return null;
    return (
      snapshot.users.find((u) => u.id === snapshot.currentUserId) ?? null
    );
  }, [snapshot]);

  const urgentReturnCount = useMemo(() => {
    if (!isHydrated || !currentUser) return 0;
    return snapshot.loans.filter(
      (loan) =>
        loan.borrowerId === currentUser.id &&
        loan.status === "active" &&
        isDueTomorrowOrSoon(loan.dueDate),
    ).length;
  }, [isHydrated, snapshot.loans, currentUser]);

  const incomingRequestCount = useMemo(() => {
    if (!currentUser) return 0;
    return snapshot.loans.filter(
      (loan) =>
        loan.ownerId === currentUser.id &&
        (loan.status === "pending" || loan.status === "return_pending"),
    ).length;
  }, [snapshot.loans, currentUser]);

  const value: AppStateContextValue = useMemo(
    () => ({
      snapshot,
      isHydrated,
      currentUser,
      urgentReturnCount,
      incomingRequestCount,
      getUserById: (id) => snapshot.users.find((u) => u.id === id),
      listItems: (filter) => filterItems(snapshot.items, filter),
      getItemById: (id) => snapshot.items.find((i) => i.id === id),
      listLoansForCurrentUser: () =>
        currentUser
          ? snapshot.loans
              .filter((l) => l.borrowerId === currentUser.id)
              .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
          : [],
      listIncomingForCurrentUser: () =>
        currentUser
          ? snapshot.loans
              .filter((l) => l.ownerId === currentUser.id)
              .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
          : [],
      getLoanById: (id) => snapshot.loans.find((l) => l.id === id),
      listThreadsForCurrentUser: () =>
        currentUser
          ? snapshot.threads
              .filter((t) => t.participantIds.includes(currentUser.id))
              .sort((a, b) => b.lastMessageAt.localeCompare(a.lastMessageAt))
          : [],
      getThreadById: (id) => snapshot.threads.find((t) => t.id === id),
      listReviewsForUser: (userId) =>
        snapshot.reviews
          .filter((r) => r.targetUserId === userId)
          .sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
      completeOnboarding: () => {
        repo.completeOnboarding();
        sync();
      },
      loginWithCampusEmail: (email) => {
        const user = repo.loginWithCampusEmail(email);
        sync();
        return user;
      },
      registerWithCampusEmail: (input) => {
        const user = repo.registerWithCampusEmail(input);
        sync();
        return user;
      },
      switchAccount: (userId) => {
        const user = repo.switchAccount(userId);
        sync();
        return user;
      },
      logout: () => {
        repo.logout();
        sync();
      },
      resetLocalState: () => {
        repo.resetLocalState();
        sync();
      },
      createItem: (input) => {
        const created = repo.createItem(input);
        sync();
        return created;
      },
      updateItem: (itemId, input) => {
        const updated = repo.updateItem(itemId, input);
        sync();
        return updated;
      },
      deleteItem: (itemId) => {
        repo.deleteItem(itemId);
        sync();
      },
      toggleItemAvailability: (itemId) => {
        const updated = repo.toggleItemAvailability(itemId);
        sync();
        return updated;
      },
      createBorrowRequest: (input) => {
        const loan = repo.createBorrowRequest(input);
        sync();
        return loan;
      },
      updateLoanStatus: (loanId, status, extra) => {
        const updated = repo.updateLoanStatus(loanId, status, extra);
        sync();
        return updated;
      },
      getOrCreateThread: (itemId, peerUserId, loanId) => {
        const thread = repo.getOrCreateThread(itemId, peerUserId, loanId);
        sync();
        return thread;
      },
      sendMessage: (threadId, text) => {
        const msg = repo.sendMessage(threadId, text);
        sync();
        return msg;
      },
      agreeMeetupInChat: (threadId, meetupPoint, timeLabel) => {
        const loan = repo.agreeMeetupInChat(threadId, meetupPoint, timeLabel);
        sync();
        return loan;
      },
      simulatePeerReply: (threadId, lastUserText) => {
        const reply = repo.simulatePeerReply(threadId, lastUserText);
        sync();
        return reply;
      },
      submitReview: (input) => {
        const rev = repo.submitReview(input);
        sync();
        return rev;
      },
    }),
    [
      snapshot,
      isHydrated,
      currentUser,
      urgentReturnCount,
      incomingRequestCount,
      repo,
      sync,
    ],
  );

  return (
    <AppStateContext.Provider value={value}>
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppState(): AppStateContextValue {
  const ctx = useContext(AppStateContext);
  if (!ctx) {
    throw new Error("useAppState must be used inside AppStateProvider");
  }
  return ctx;
}
