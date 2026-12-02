export type ProjectStatus = "Active" | "On Hold" | "Completed";

export type ClaimStatus =
  | "Draft"
  | "Submitted"
  | "Under Review"
  | "Revision Required"
  | "Approved"
  | "Rejected"
  | "Paid";

export type ClaimType = "Progress Claim" | "Milestone Termin" | "Final Account";

export type DocumentType =
  | "Invoice"
  | "Berita Acara"
  | "Progress Report"
  | "Work Completion Evidence"
  | "Purchase Order"
  | "Delivery Note"
  | "Other Supporting Documents";

export type DocumentVerificationStatus =
  | "Verified"
  | "Pending Review"
  | "Needs Revision";

export type PaymentStatus = "Unpaid" | "Partially Paid" | "Paid" | "Overdue";

export type RetentionStatus =
  | "Held"
  | "Approaching Release"
  | "Eligible for Release"
  | "Released";

export interface Project {
  id: string;
  code: string;
  name: string;
  client: string;
  type: string;
  location: string;
  contractValue: number;
  startDate: string; // YYYY-MM-DD
  endDate: string; // YYYY-MM-DD
  status: ProjectStatus;
  description: string;
  contractNumber: string;
  retentionRate: number; // percentage, e.g. 5 or 7.5
}

export interface ProgressClaim {
  id: string;
  claimNumber: string;
  projectId: string;
  claimPeriod: string;
  claimType: ClaimType;
  previousProgress: number; // %
  currentProgress: number; // %
  totalProgress: number; // %
  previousClaimedAmount: number;
  currentClaimAmount: number;
  submissionDate: string; // YYYY-MM-DD or ""
  dueDate: string; // YYYY-MM-DD
  status: ClaimStatus;
  description: string;
  revisionNote?: string;
  followUpNote?: string;
}

export interface ClaimDocument {
  id: string;
  name: string;
  projectId: string;
  claimId?: string;
  type: DocumentType;
  uploadDate: string; // YYYY-MM-DD
  fileSize: string;
  verificationStatus: DocumentVerificationStatus;
  notes?: string;
}

export interface PaymentInstallment {
  id: string;
  amount: number;
  paymentDate: string; // YYYY-MM-DD
  reference: string;
  notes?: string;
}

export interface PaymentRecord {
  id: string;
  paymentReference: string;
  projectId: string;
  claimId: string;
  invoiceNumber: string;
  invoiceAmount: number;
  paidAmount: number;
  dueDate: string; // YYYY-MM-DD
  paymentDate: string; // latest YYYY-MM-DD or ""
  notes?: string;
  installments: PaymentInstallment[];
}

export interface RetentionRecord {
  id: string;
  projectId: string;
  retentionRate: number;
  retentionAmount: number;
  releaseCondition: string;
  expectedReleaseDate: string; // YYYY-MM-DD
  releasedDate?: string;
  status: RetentionStatus;
  notes?: string;
}

export interface ActivityLog {
  id: string;
  timestamp: string; // ISO string or YYYY-MM-DD HH:mm
  projectId?: string;
  claimId?: string;
  actor: string;
  action: string;
  detail: string;
}

export interface CompanySettings {
  companyName: string;
  companyAddress: string;
  businessType: string;
  contactEmail: string;
  phoneNumber: string;
  defaultCurrency: "IDR";
  adminName: string;
  adminRole: string;
}

export interface ClaimFlowState {
  version: number;
  projects: Project[];
  claims: ProgressClaim[];
  documents: ClaimDocument[];
  payments: PaymentRecord[];
  retentions: RetentionRecord[];
  activities: ActivityLog[];
  companySettings: CompanySettings;
}
