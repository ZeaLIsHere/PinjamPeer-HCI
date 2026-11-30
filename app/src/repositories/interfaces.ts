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

export interface PinjamPeerRepository {
  getSnapshot(): AppDataSnapshot;
  resetLocalState(): AppDataSnapshot;
  completeOnboarding(): AppDataSnapshot;

  // Auth & Users
  loginWithCampusEmail(email: string): UserProfile;
  registerWithCampusEmail(input: {
    name: string;
    email: string;
    faculty: string;
    major: string;
    cohortYear: string;
  }): UserProfile;
  switchAccount(userId: string): UserProfile;
  logout(): void;
  getUserById(userId: string): UserProfile | undefined;

  // Items
  listItems(filter?: ItemFilter): ItemListing[];
  getItemById(itemId: string): ItemListing | undefined;
  createItem(input: CreateItemInput): ItemListing;
  updateItem(itemId: string, input: UpdateItemInput): ItemListing;
  deleteItem(itemId: string): void;
  toggleItemAvailability(itemId: string): ItemListing;

  // Loans
  listLoansForBorrower(borrowerId: string): BorrowLoan[];
  listIncomingRequestsForOwner(ownerId: string): BorrowLoan[];
  getLoanById(loanId: string): BorrowLoan | undefined;
  createBorrowRequest(input: CreateLoanRequestInput): BorrowLoan;
  updateLoanStatus(
    loanId: string,
    status: LoanStatus,
    extra?: { meetupPoint?: string; issueReport?: IssueReportDetail | string },
  ): BorrowLoan;

  // Chat
  listThreadsForUser(userId: string): ChatThread[];
  getOrCreateThread(itemId: string, peerUserId: string, loanId?: string): ChatThread;
  getThreadById(threadId: string): ChatThread | undefined;
  sendMessage(threadId: string, text: string): ChatMessage;
  agreeMeetupInChat(
    threadId: string,
    meetupPoint: string,
    timeLabel: string,
  ): BorrowLoan | null;
  simulatePeerReply(threadId: string, lastUserText: string): ChatMessage | null;

  // Reviews
  listReviewsForUser(targetUserId: string): PeerReview[];
  submitReview(input: SubmitReviewInput): PeerReview;
}
