import type { ClaimStatus } from "@/types";

export const ALLOWED_CLAIM_TRANSITIONS: Record<ClaimStatus, ClaimStatus[]> = {
  Draft: ["Submitted"],
  Submitted: ["Under Review", "Revision Required", "Rejected"],
  "Under Review": ["Approved", "Revision Required", "Rejected"],
  "Revision Required": ["Submitted", "Draft"],
  Approved: ["Paid"],
  Rejected: ["Draft"],
  Paid: [],
};

export function canTransitionClaim(from: ClaimStatus, to: ClaimStatus): boolean {
  return ALLOWED_CLAIM_TRANSITIONS[from].includes(to);
}

export function validateProjectInput(input: {
  name: string;
  code: string;
  client: string;
  location: string;
  contractValue: number;
  startDate: string;
  endDate: string;
}): string | null {
  if (!input.name.trim()) return "Nama proyek wajib diisi.";
  if (!input.code.trim()) return "Kode proyek wajib diisi.";
  if (!input.client.trim()) return "Klien / Main Contractor wajib diisi.";
  if (!input.location.trim()) return "Lokasi proyek wajib diisi.";
  if (!Number.isFinite(input.contractValue) || input.contractValue <= 0) {
    return "Nilai kontrak harus berupa angka positif.";
  }
  if (!input.startDate || !input.endDate) {
    return "Tanggal mulai dan estimasi selesai wajib diisi.";
  }
  if (input.endDate < input.startDate) {
    return "Tanggal selesai tidak boleh lebih awal daripada tanggal mulai.";
  }
  return null;
}

export function validateClaimInput(input: {
  projectId: string;
  claimPeriod: string;
  previousProgress: number;
  currentProgress: number;
  currentClaimAmount: number;
  dueDate: string;
}): string | null {
  if (!input.projectId) return "Proyek wajib dipilih.";
  if (!input.claimPeriod.trim()) return "Periode klaim wajib diisi.";
  if (!Number.isFinite(input.currentProgress) || input.currentProgress <= 0) {
    return "Progres periode ini harus lebih dari 0%.";
  }
  if (input.previousProgress + input.currentProgress > 100) {
    return "Total progres kumulatif tidak boleh melebihi 100%.";
  }
  if (!Number.isFinite(input.currentClaimAmount) || input.currentClaimAmount <= 0) {
    return "Nilai klaim harus lebih besar dari Rp0.";
  }
  if (!input.dueDate) return "Tanggal jatuh tempo wajib diisi.";
  return null;
}

export function validatePaymentInput(input: {
  amount: number;
  remainingAmount: number;
  paymentDate: string;
  reference: string;
}): string | null {
  if (!Number.isFinite(input.amount) || input.amount <= 0) {
    return "Nominal pembayaran harus lebih dari Rp0.";
  }
  if (input.amount > input.remainingAmount) {
    return "Nominal pembayaran tidak boleh melebihi sisa tagihan.";
  }
  if (!input.paymentDate) return "Tanggal pembayaran wajib diisi.";
  if (!input.reference.trim()) return "Referensi pembayaran wajib diisi.";
  return null;
}
