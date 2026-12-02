import type {
  ClaimFlowState,
  PaymentRecord,
  PaymentStatus,
  ProgressClaim,
  Project,
} from "../../types/index.ts";

export const DEFAULT_REFERENCE_DATE = "2026-12-02";

export function getDaysDifference(fromIso: string, toIso: string): number {
  const from = new Date(`${fromIso}T00:00:00Z`).getTime();
  const to = new Date(`${toIso}T00:00:00Z`).getTime();
  return Math.round((to - from) / (1000 * 60 * 60 * 24));
}

export function getPaymentRemaining(payment: PaymentRecord): number {
  return Math.max(0, payment.invoiceAmount - payment.paidAmount);
}

export function getPaymentStatus(
  payment: PaymentRecord,
  referenceDate: string = DEFAULT_REFERENCE_DATE
): PaymentStatus {
  const remaining = getPaymentRemaining(payment);
  if (remaining === 0 && payment.invoiceAmount > 0) return "Paid";
  if (payment.dueDate && payment.dueDate < referenceDate && remaining > 0) {
    return "Overdue";
  }
  if (payment.paidAmount > 0 && remaining > 0) return "Partially Paid";
  return "Unpaid";
}

export function getProjectProgress(
  projectId: string,
  claims: ProgressClaim[]
): number {
  const validClaims = claims.filter(
    (c) => c.projectId === projectId && c.status !== "Rejected"
  );
  if (validClaims.length === 0) return 0;
  return Math.min(
    100,
    Math.max(...validClaims.map((c) => c.totalProgress))
  );
}

export function getProjectApprovedOrSubmittedProgress(
  projectId: string,
  claims: ProgressClaim[]
): { previousProgress: number; previousClaimedAmount: number } {
  const activeClaims = claims.filter(
    (c) => c.projectId === projectId && c.status !== "Rejected"
  );
  if (activeClaims.length === 0) {
    return { previousProgress: 0, previousClaimedAmount: 0 };
  }
  const previousProgress = Math.min(
    100,
    Math.max(...activeClaims.map((c) => c.totalProgress))
  );
  const previousClaimedAmount = activeClaims.reduce(
    (sum, c) => sum + c.currentClaimAmount,
    0
  );
  return { previousProgress, previousClaimedAmount };
}

export function getProjectFinancials(project: Project, state: ClaimFlowState) {
  const projectClaims = state.claims.filter(
    (c) => c.projectId === project.id && c.status !== "Rejected"
  );
  const projectPayments = state.payments.filter((p) => p.projectId === project.id);
  const totalClaimed = projectClaims.reduce(
    (sum, c) => sum + c.currentClaimAmount,
    0
  );
  const totalApproved = projectClaims
    .filter((c) => c.status === "Approved" || c.status === "Paid")
    .reduce((sum, c) => sum + c.currentClaimAmount, 0);
  const totalPaid = projectPayments.reduce((sum, p) => sum + p.paidAmount, 0);
  const outstandingAmount = Math.max(0, totalClaimed - totalPaid);
  const progress = getProjectProgress(project.id, state.claims);

  return {
    progress,
    totalClaimed,
    totalApproved,
    totalPaid,
    outstandingAmount,
    claimCount: projectClaims.length,
  };
}

export function getDashboardMetrics(
  state: ClaimFlowState,
  referenceDate: string = DEFAULT_REFERENCE_DATE
) {
  const activeProjects = state.projects.filter((p) => p.status === "Active");
  const totalContractValue = state.projects.reduce(
    (sum, p) => sum + p.contractValue,
    0
  );

  const nonRejectedClaims = state.claims.filter((c) => c.status !== "Rejected");
  const totalSubmittedAmount = nonRejectedClaims
    .filter((c) => c.status !== "Draft")
    .reduce((sum, c) => sum + c.currentClaimAmount, 0);

  const totalApprovedAmount = nonRejectedClaims
    .filter((c) => c.status === "Approved" || c.status === "Paid")
    .reduce((sum, c) => sum + c.currentClaimAmount, 0);

  const totalPaidAmount = state.payments.reduce((sum, p) => sum + p.paidAmount, 0);

  const pendingApprovalClaims = nonRejectedClaims.filter(
    (c) =>
      c.status === "Submitted" ||
      c.status === "Under Review" ||
      c.status === "Revision Required"
  );
  const pendingApprovalAmount = pendingApprovalClaims.reduce(
    (sum, c) => sum + c.currentClaimAmount,
    0
  );

  // Outstanding claims = submitted/approved claim value not yet received as cash
  const outstandingClaimsAmount = Math.max(
    0,
    totalSubmittedAmount - totalPaidAmount
  );

  const overduePayments = state.payments.filter(
    (p) => getPaymentStatus(p, referenceDate) === "Overdue"
  );
  const overdueAmount = overduePayments.reduce(
    (sum, p) => sum + getPaymentRemaining(p),
    0
  );

  const heldRetentions = state.retentions.filter((r) => r.status !== "Released");
  const totalRetentionHeld = heldRetentions.reduce(
    (sum, r) => sum + r.retentionAmount,
    0
  );

  const paymentAlerts = state.payments
    .map((payment) => {
      const status = getPaymentStatus(payment, referenceDate);
      const remaining = getPaymentRemaining(payment);
      const daysUntilDue = getDaysDifference(referenceDate, payment.dueDate);
      const isApproaching = remaining > 0 && daysUntilDue >= 0 && daysUntilDue <= 10;
      const isOverdue = status === "Overdue";
      const isUnconfirmed = remaining > 0 && !payment.paymentDate;
      return {
        payment,
        status,
        remaining,
        daysUntilDue,
        isApproaching,
        isOverdue,
        isUnconfirmed,
      };
    })
    .filter((item) => item.isOverdue || item.isApproaching || item.isUnconfirmed)
    .sort((a, b) => a.daysUntilDue - b.daysUntilDue);

  return {
    activeProjectCount: activeProjects.length,
    totalProjectCount: state.projects.length,
    totalContractValue,
    totalSubmittedAmount,
    totalApprovedAmount,
    totalPaidAmount,
    outstandingClaimsAmount,
    pendingApprovalCount: pendingApprovalClaims.length,
    pendingApprovalAmount,
    overdueCount: overduePayments.length,
    overdueAmount,
    totalRetentionHeld,
    paymentAlerts,
  };
}

export function generateNextClaimNumber(claims: ProgressClaim[]): string {
  const nums = claims
    .map((c) => {
      const match = c.claimNumber.match(/(\d+)$/);
      return match ? Number(match[1]) : 0;
    })
    .filter((n) => Number.isFinite(n));
  const next = (nums.length > 0 ? Math.max(...nums) : 0) + 1;
  return `CLM-2026-${String(next).padStart(3, "0")}`;
}

export function generateNextPaymentReference(payments: PaymentRecord[]): string {
  const nums = payments
    .map((p) => {
      const match = p.paymentReference.match(/(\d+)$/);
      return match ? Number(match[1]) : 0;
    })
    .filter((n) => Number.isFinite(n));
  const next = (nums.length > 0 ? Math.max(...nums) : 0) + 1;
  return `PAY-2026-${String(next).padStart(3, "0")}`;
}
