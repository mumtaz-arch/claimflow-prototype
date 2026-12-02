import assert from "node:assert/strict";
import { DEMO_REFERENCE_DATE, initialSeedState } from "../../data/seed/index.ts";
import {
  generateNextClaimNumber,
  getDashboardMetrics,
  getPaymentRemaining,
  getPaymentStatus,
  getProjectFinancials,
} from "./index.ts";
import {
  canTransitionClaim,
  validateClaimInput,
  validatePaymentInput,
  validateProjectInput,
} from "../validators/index.ts";

// 1. Seed data relational integrity
const projectIds = new Set(initialSeedState.projects.map((p) => p.id));
const claimIds = new Set(initialSeedState.claims.map((c) => c.id));

assert.equal(initialSeedState.projects.length, 5, "Expected 5 seed projects");
assert.equal(initialSeedState.claims.length, 12, "Expected 12 seed claims");
assert.ok(initialSeedState.documents.length >= 10, "Expected >= 10 seed docs");
assert.equal(initialSeedState.payments.length, 8, "Expected 8 seed payments");
assert.equal(initialSeedState.retentions.length, 5, "Expected 5 seed retentions");

for (const claim of initialSeedState.claims) {
  assert.ok(projectIds.has(claim.projectId), `Claim ${claim.id} missing project`);
  assert.equal(
    claim.previousProgress + claim.currentProgress,
    claim.totalProgress,
    `Claim ${claim.id} progress sum mismatch`
  );
  assert.ok(claim.totalProgress <= 100, `Claim ${claim.id} exceeds 100%`);
}

for (const payment of initialSeedState.payments) {
  assert.ok(projectIds.has(payment.projectId), `Payment ${payment.id} missing project`);
  assert.ok(claimIds.has(payment.claimId), `Payment ${payment.id} missing claim`);
  assert.ok(payment.paidAmount <= payment.invoiceAmount, `Payment ${payment.id} overpaid`);
}

// 2. Dashboard calculation consistency
const metrics = getDashboardMetrics(initialSeedState, DEMO_REFERENCE_DATE);
assert.equal(metrics.activeProjectCount, 4);
assert.equal(metrics.totalContractValue, 3_690_000_000);
assert.equal(metrics.overdueCount, 2); // pay-4 (300M) + pay-7 (90M remaining)
assert.equal(metrics.overdueAmount, 390_000_000);
assert.equal(metrics.totalRetentionHeld, 197_500_000);
assert.equal(
  metrics.outstandingClaimsAmount,
  metrics.totalSubmittedAmount - metrics.totalPaidAmount
);

// 3. Demo scenario project check
const demoProj = initialSeedState.projects.find((p) => p.id === "proj-1")!;
const demoFin = getProjectFinancials(demoProj, initialSeedState);
assert.equal(demoProj.contractValue, 850_000_000);
assert.equal(demoFin.progress, 65);
assert.equal(demoFin.totalPaid, 435_000_000);
assert.equal(demoFin.outstandingAmount, 117_500_000);

// 4. Payment status & validators
const pay4 = initialSeedState.payments.find((p) => p.id === "pay-4")!;
assert.equal(getPaymentStatus(pay4, DEMO_REFERENCE_DATE), "Overdue");
assert.equal(getPaymentRemaining(pay4), 300_000_000);

assert.equal(generateNextClaimNumber(initialSeedState.claims), "CLM-2026-013");
assert.equal(canTransitionClaim("Draft", "Submitted"), true);
assert.equal(canTransitionClaim("Draft", "Paid"), false);
assert.notEqual(
  validateClaimInput({
    projectId: "proj-1",
    claimPeriod: "Desember 2026",
    previousProgress: 65,
    currentProgress: 40,
    currentClaimAmount: 100_000_000,
    dueDate: "2027-01-10",
  }),
  null
);
assert.notEqual(
  validatePaymentInput({
    amount: 200_000_000,
    remainingAmount: 100_000_000,
    paymentDate: "2026-12-02",
    reference: "TRF-01",
  }),
  null
);
assert.notEqual(
  validateProjectInput({
    name: "Test",
    code: "P-1",
    client: "Client",
    location: "Jakarta",
    contractValue: 100,
    startDate: "2026-12-10",
    endDate: "2026-12-01",
  }),
  null
);

console.log("ClaimFlow calculation & validator self-check passed.");
