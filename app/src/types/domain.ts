export type ItemCategory =
  | "buku"
  | "alat-lab"
  | "elektronik"
  | "perlengkapan"
  | "lainnya";

export type ItemCondition = "Sangat Baik" | "Baik" | "Cukup Baik";

export type DistancePreset = "all" | "500" | "1000" | "3000";

export type LoanStatus =
  | "pending"
  | "approved"
  | "active"
  | "return_pending"
  | "completed"
  | "rejected"
  | "cancelled";

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  verifiedCampus: boolean;
  faculty: string;
  major: string;
  cohortYear: string;
  avatarColor: string;
  avatarInitials: string;
  ratingAvg: number;
  reviewCount: number;
  completedLoansCount: number;
  badges: string[];
}

export interface ItemListing {
  id: string;
  ownerId: string;
  title: string;
  category: ItemCategory;
  condition: ItemCondition;
  description: string;
  photos: string[];
  maxDurationDays: number;
  campusArea: string;
  faculty: string;
  distanceMeters: number;
  isAvailable: boolean;
  createdAt: string;
}

export type IssueCategory =
  | "Barang Rusak"
  | "Terlambat / Belum Kembali"
  | "Kendala Lainnya";

export interface IssueReportDetail {
  category: IssueCategory;
  description: string;
  reportedAt: string;
}

export interface BorrowLoan {
  id: string;
  itemId: string;
  borrowerId: string;
  ownerId: string;
  startDate: string; // YYYY-MM-DD
  durationDays: number;
  dueDate: string; // YYYY-MM-DD
  note?: string;
  meetupPoint?: string;
  issueReport?: IssueReportDetail | string;
  status: LoanStatus;
  borrowerReviewed: boolean;
  ownerReviewed: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ChatMessage {
  id: string;
  threadId: string;
  senderId: string;
  text: string;
  createdAt: string;
}

export interface ChatThread {
  id: string;
  itemId: string;
  loanId?: string;
  participantIds: [string, string];
  lastMessageAt: string;
  messages: ChatMessage[];
}

export interface PeerReview {
  id: string;
  loanId: string;
  reviewerId: string;
  targetUserId: string;
  overallRating: number;
  conditionOrPunctualityRating: number;
  communicationRating: number;
  comment: string;
  createdAt: string;
}

export interface ItemFilter {
  query?: string;
  category?: ItemCategory | "all";
  maxDistanceMeters?: number;
  faculty?: string;
  onlyAvailable?: boolean;
}

export interface CreateItemInput {
  title: string;
  category: ItemCategory;
  condition: ItemCondition;
  description: string;
  photos: string[];
  maxDurationDays: number;
  campusArea: string;
  faculty: string;
}

export type UpdateItemInput = Partial<CreateItemInput> & {
  isAvailable?: boolean;
};

export interface CreateLoanRequestInput {
  itemId: string;
  startDate: string;
  durationDays: number;
  note?: string;
}

export interface SubmitReviewInput {
  loanId: string;
  targetUserId: string;
  overallRating: number;
  conditionOrPunctualityRating: number;
  communicationRating: number;
  comment: string;
}

export interface AppDataSnapshot {
  users: UserProfile[];
  currentUserId: string | null;
  hasOnboarded: boolean;
  items: ItemListing[];
  loans: BorrowLoan[];
  threads: ChatThread[];
  reviews: PeerReview[];
}
