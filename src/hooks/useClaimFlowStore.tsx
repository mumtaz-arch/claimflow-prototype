"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { DEMO_REFERENCE_DATE, initialSeedState } from "@/data/seed";
import {
  generateNextClaimNumber,
  generateNextPaymentReference,
  getPaymentRemaining,
} from "@/lib/calculations";
import {
  loadPersistedState,
  resetPersistedState,
  savePersistedState,
} from "@/lib/storage";
import {
  canTransitionClaim,
  validateClaimInput,
  validatePaymentInput,
  validateProjectInput,
} from "@/lib/validators";
import type {
  ClaimDocument,
  ClaimFlowState,
  ClaimStatus,
  ClaimType,
  CompanySettings,
  DocumentType,
  DocumentVerificationStatus,
  ProgressClaim,
  Project,
  RetentionStatus,
} from "@/types";

export interface ToastItem {
  id: string;
  title: string;
  description?: string;
  variant: "success" | "error" | "info";
}

interface ActionResult {
  ok: boolean;
  error?: string;
  id?: string;
}

interface CreateProjectPayload {
  name: string;
  code: string;
  client: string;
  type: string;
  location: string;
  contractValue: number;
  startDate: string;
  endDate: string;
  description: string;
  contractNumber?: string;
  retentionRate?: number;
  releaseCondition?: string;
}

interface CreateClaimPayload {
  projectId: string;
  claimPeriod: string;
  claimType: ClaimType;
  previousProgress: number;
  currentProgress: number;
  previousClaimedAmount: number;
  currentClaimAmount: number;
  dueDate: string;
  description: string;
  initialStatus?: "Draft" | "Submitted";
  attachments?: { name: string; type: DocumentType; fileSize: string }[];
}

interface UpdateDraftClaimPayload {
  claimId: string;
  claimPeriod: string;
  claimType: ClaimType;
  currentProgress: number;
  currentClaimAmount: number;
  dueDate: string;
  description: string;
}

interface RecordPaymentPayload {
  claimId: string;
  amount: number;
  paymentDate: string;
  reference: string;
  notes?: string;
}

interface ClaimFlowContextValue {
  state: ClaimFlowState;
  hydrated: boolean;
  toasts: ToastItem[];
  dismissToast: (id: string) => void;
  pushToast: (title: string, variant?: ToastItem["variant"], description?: string) => void;
  createProject: (payload: CreateProjectPayload) => ActionResult;
  createClaim: (payload: CreateClaimPayload) => ActionResult;
  updateDraftClaim: (payload: UpdateDraftClaimPayload) => ActionResult;
  transitionClaimStatus: (
    claimId: string,
    nextStatus: ClaimStatus,
    note?: string
  ) => ActionResult;
  uploadDocument: (payload: {
    name: string;
    projectId: string;
    claimId?: string;
    type: DocumentType;
    fileSize: string;
    notes?: string;
  }) => ActionResult;
  updateDocumentStatus: (
    docId: string,
    status: DocumentVerificationStatus
  ) => void;
  recordPayment: (payload: RecordPaymentPayload) => ActionResult;
  updateRetentionStatus: (
    retentionId: string,
    status: RetentionStatus,
    notes?: string
  ) => void;
  updateCompanySettings: (settings: CompanySettings) => void;
  resetDemoData: () => void;
}

const ClaimFlowContext = createContext<ClaimFlowContextValue | null>(null);

function nowTimestamp(): string {
  const d = new Date();
  const hh = String(d.getHours()).padStart(2, "0");
  const mm = String(d.getMinutes()).padStart(2, "0");
  return `${DEMO_REFERENCE_DATE} ${hh}:${mm}`;
}

function uid(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
}

export function ClaimFlowProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<ClaimFlowState>(initialSeedState);
  const [hydrated, setHydrated] = useState(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  useEffect(() => {
    setState(loadPersistedState());
    setHydrated(true);
  }, []);

  const commit = useCallback((updater: (prev: ClaimFlowState) => ClaimFlowState) => {
    setState((prev) => {
      const next = updater(prev);
      savePersistedState(next);
      return next;
    });
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback(
    (title: string, variant: ToastItem["variant"] = "success", description?: string) => {
      const id = uid("toast");
      setToasts((prev) => [...prev, { id, title, variant, description }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3600);
    },
    []
  );

  const createProject = useCallback(
    (payload: CreateProjectPayload): ActionResult => {
      const err = validateProjectInput(payload);
      if (err) return { ok: false, error: err };

      const id = uid("proj");
      const retentionRate = payload.retentionRate ?? 5;
      const newProject: Project = {
        id,
        code: payload.code.trim().toUpperCase(),
        name: payload.name.trim(),
        client: payload.client.trim(),
        type: payload.type.trim() || "Specialist Subcontractor",
        location: payload.location.trim(),
        contractValue: payload.contractValue,
        startDate: payload.startDate,
        endDate: payload.endDate,
        status: "Active",
        description: payload.description.trim(),
        contractNumber:
          payload.contractNumber?.trim() || `SPK/${payload.code.trim().toUpperCase()}`,
        retentionRate,
      };

      const retentionAmount = Math.round((payload.contractValue * retentionRate) / 100);

      commit((prev) => ({
        ...prev,
        projects: [newProject, ...prev.projects],
        retentions: [
          {
            id: uid("ret"),
            projectId: id,
            retentionRate,
            retentionAmount,
            releaseCondition:
              payload.releaseCondition?.trim() ||
              "90 hari setelah BAST-1 (dapat disesuaikan kontrak)",
            expectedReleaseDate: payload.endDate,
            status: "Held",
          },
          ...prev.retentions,
        ],
        activities: [
          {
            id: uid("act"),
            timestamp: nowTimestamp(),
            projectId: id,
            actor: prev.companySettings.adminName,
            action: "Project Created",
            detail: `Menambahkan proyek ${newProject.name} (${newProject.code}).`,
          },
          ...prev.activities,
        ],
      }));

      pushToast("Proyek berhasil dibuat", "success", newProject.name);
      return { ok: true, id };
    },
    [commit, pushToast]
  );

  const createClaim = useCallback(
    (payload: CreateClaimPayload): ActionResult => {
      const err = validateClaimInput(payload);
      if (err) return { ok: false, error: err };

      const id = uid("clm");
      const claimNumber = generateNextClaimNumber(state.claims);
      const status = payload.initialStatus ?? "Draft";
      const totalProgress = Number(
        (payload.previousProgress + payload.currentProgress).toFixed(1)
      );

      const newClaim: ProgressClaim = {
        id,
        claimNumber,
        projectId: payload.projectId,
        claimPeriod: payload.claimPeriod.trim(),
        claimType: payload.claimType,
        previousProgress: payload.previousProgress,
        currentProgress: payload.currentProgress,
        totalProgress,
        previousClaimedAmount: payload.previousClaimedAmount,
        currentClaimAmount: payload.currentClaimAmount,
        submissionDate: status === "Submitted" ? DEMO_REFERENCE_DATE : "",
        dueDate: payload.dueDate,
        status,
        description: payload.description.trim(),
      };

      const newDocs: ClaimDocument[] = (payload.attachments ?? []).map((att) => ({
        id: uid("doc"),
        name: att.name,
        projectId: payload.projectId,
        claimId: id,
        type: att.type,
        uploadDate: DEMO_REFERENCE_DATE,
        fileSize: att.fileSize,
        verificationStatus: "Pending Review",
      }));

      commit((prev) => ({
        ...prev,
        claims: [newClaim, ...prev.claims],
        documents: [...newDocs, ...prev.documents],
        activities: [
          {
            id: uid("act"),
            timestamp: nowTimestamp(),
            projectId: payload.projectId,
            claimId: id,
            actor: prev.companySettings.adminName,
            action: status === "Submitted" ? "Claim Submitted" : "Draft Claim Created",
            detail: `${claimNumber} (${payload.claimPeriod}) disimpan dengan status ${status}.`,
          },
          ...prev.activities,
        ],
      }));

      pushToast(
        status === "Submitted" ? "Progress claim diajukan" : "Draft claim tersimpan",
        "success",
        claimNumber
      );
      return { ok: true, id };
    },
    [commit, pushToast, state.claims]
  );

  const updateDraftClaim = useCallback(
    (payload: UpdateDraftClaimPayload): ActionResult => {
      const existing = state.claims.find((c) => c.id === payload.claimId);
      if (!existing) return { ok: false, error: "Klaim tidak ditemukan." };
      if (existing.status !== "Draft" && existing.status !== "Revision Required") {
        return {
          ok: false,
          error: "Hanya klaim berstatus Draft atau Revision Required yang dapat diubah.",
        };
      }

      const err = validateClaimInput({
        projectId: existing.projectId,
        claimPeriod: payload.claimPeriod,
        previousProgress: existing.previousProgress,
        currentProgress: payload.currentProgress,
        currentClaimAmount: payload.currentClaimAmount,
        dueDate: payload.dueDate,
      });
      if (err) return { ok: false, error: err };

      const totalProgress = Number(
        (existing.previousProgress + payload.currentProgress).toFixed(1)
      );

      commit((prev) => ({
        ...prev,
        claims: prev.claims.map((c) =>
          c.id === payload.claimId
            ? {
                ...c,
                claimPeriod: payload.claimPeriod.trim(),
                claimType: payload.claimType,
                currentProgress: payload.currentProgress,
                totalProgress,
                currentClaimAmount: payload.currentClaimAmount,
                dueDate: payload.dueDate,
                description: payload.description.trim(),
              }
            : c
        ),
        activities: [
          {
            id: uid("act"),
            timestamp: nowTimestamp(),
            projectId: existing.projectId,
            claimId: existing.id,
            actor: prev.companySettings.adminName,
            action: "Draft Updated",
            detail: `Memperbarui detail ${existing.claimNumber} (${payload.claimPeriod}).`,
          },
          ...prev.activities,
        ],
      }));

      pushToast("Draft klaim diperbarui", "success", existing.claimNumber);
      return { ok: true, id: existing.id };
    },
    [commit, pushToast, state.claims]
  );

  const transitionClaimStatus = useCallback(
    (claimId: string, nextStatus: ClaimStatus, note?: string): ActionResult => {
      const existing = state.claims.find((c) => c.id === claimId);
      if (!existing) return { ok: false, error: "Klaim tidak ditemukan." };
      if (!canTransitionClaim(existing.status, nextStatus)) {
        return {
          ok: false,
          error: `Transisi status dari ${existing.status} ke ${nextStatus} tidak diizinkan.`,
        };
      }
      if (
        (nextStatus === "Revision Required" || nextStatus === "Rejected") &&
        !note?.trim()
      ) {
        return {
          ok: false,
          error: "Catatan alasan wajib diisi untuk revisi atau penolakan.",
        };
      }

      commit((prev) => {
        const updatedClaims = prev.claims.map((c) => {
          if (c.id !== claimId) return c;
          return {
            ...c,
            status: nextStatus,
            submissionDate:
              nextStatus === "Submitted" && !c.submissionDate
                ? DEMO_REFERENCE_DATE
                : c.submissionDate,
            revisionNote:
              nextStatus === "Revision Required" || nextStatus === "Rejected"
                ? note?.trim()
                : nextStatus === "Approved"
                  ? undefined
                  : c.revisionNote,
          };
        });

        let updatedPayments = prev.payments;
        const alreadyHasPayment = prev.payments.some((p) => p.claimId === claimId);

        if (nextStatus === "Approved" && !alreadyHasPayment) {
          const ref = generateNextPaymentReference(prev.payments);
          const invNum = `INV-MTP-${existing.claimNumber.replace("CLM-", "")}`;
          updatedPayments = [
            {
              id: uid("pay"),
              paymentReference: ref,
              projectId: existing.projectId,
              claimId: existing.id,
              invoiceNumber: invNum,
              invoiceAmount: existing.currentClaimAmount,
              paidAmount: 0,
              dueDate: existing.dueDate,
              paymentDate: "",
              notes: "Tagihan otomatis terbentuk setelah klaim disetujui (simulasi).",
              installments: [],
            },
            ...prev.payments,
          ];
        }

        return {
          ...prev,
          claims: updatedClaims,
          payments: updatedPayments,
          activities: [
            {
              id: uid("act"),
              timestamp: nowTimestamp(),
              projectId: existing.projectId,
              claimId: existing.id,
              actor: prev.companySettings.adminName,
              action: `Status → ${nextStatus}`,
              detail: note?.trim()
                ? `${existing.claimNumber} diubah ke ${nextStatus}. Catatan: ${note.trim()}`
                : `${existing.claimNumber} berpindah status dari ${existing.status} ke ${nextStatus}.`,
            },
            ...prev.activities,
          ],
        };
      });

      pushToast(`Status diperbarui: ${nextStatus}`, "success", existing.claimNumber);
      return { ok: true, id: claimId };
    },
    [commit, pushToast, state.claims]
  );

  const uploadDocument = useCallback(
    (payload: {
      name: string;
      projectId: string;
      claimId?: string;
      type: DocumentType;
      fileSize: string;
      notes?: string;
    }): ActionResult => {
      if (!payload.name.trim()) return { ok: false, error: "Nama dokumen wajib diisi." };
      if (!payload.projectId) return { ok: false, error: "Proyek wajib dipilih." };

      const id = uid("doc");
      const doc: ClaimDocument = {
        id,
        name: payload.name.trim(),
        projectId: payload.projectId,
        claimId: payload.claimId || undefined,
        type: payload.type,
        uploadDate: DEMO_REFERENCE_DATE,
        fileSize: payload.fileSize || "1.2 MB",
        verificationStatus: "Pending Review",
        notes: payload.notes?.trim() || undefined,
      };

      commit((prev) => ({
        ...prev,
        documents: [doc, ...prev.documents],
        activities: [
          {
            id: uid("act"),
            timestamp: nowTimestamp(),
            projectId: payload.projectId,
            claimId: payload.claimId || undefined,
            actor: prev.companySettings.adminName,
            action: "Document Uploaded",
            detail: `Mengunggah ${doc.name} (${doc.type}).`,
          },
          ...prev.activities,
        ],
      }));

      pushToast("Dokumen berhasil diunggah", "success", doc.name);
      return { ok: true, id };
    },
    [commit, pushToast]
  );

  const updateDocumentStatus = useCallback(
    (docId: string, status: DocumentVerificationStatus) => {
      const target = state.documents.find((d) => d.id === docId);
      if (!target) return;
      commit((prev) => ({
        ...prev,
        documents: prev.documents.map((d) =>
          d.id === docId ? { ...d, verificationStatus: status } : d
        ),
        activities: [
          {
            id: uid("act"),
            timestamp: nowTimestamp(),
            projectId: target.projectId,
            claimId: target.claimId,
            actor: prev.companySettings.adminName,
            action: "Document Status Updated",
            detail: `${target.name} ditandai sebagai ${status}.`,
          },
          ...prev.activities,
        ],
      }));
      pushToast(`Status dokumen: ${status}`, "info", target.name);
    },
    [commit, pushToast, state.documents]
  );

  const recordPayment = useCallback(
    (payload: RecordPaymentPayload): ActionResult => {
      const claim = state.claims.find((c) => c.id === payload.claimId);
      if (!claim) return { ok: false, error: "Klaim terkait tidak ditemukan." };
      if (claim.status !== "Approved" && claim.status !== "Paid") {
        return {
          ok: false,
          error: "Pembayaran hanya dapat dicatat untuk klaim berstatus Approved.",
        };
      }

      const existingPayment = state.payments.find((p) => p.claimId === payload.claimId);
      const remaining = existingPayment
        ? getPaymentRemaining(existingPayment)
        : claim.currentClaimAmount;

      const err = validatePaymentInput({
        amount: payload.amount,
        remainingAmount: remaining,
        paymentDate: payload.paymentDate,
        reference: payload.reference,
      });
      if (err) return { ok: false, error: err };

      const newInstallment = {
        id: uid("inst"),
        amount: payload.amount,
        paymentDate: payload.paymentDate,
        reference: payload.reference.trim(),
        notes: payload.notes?.trim() || undefined,
      };

      const nextPaidTotal = (existingPayment?.paidAmount ?? 0) + payload.amount;
      const isFullyPaid = nextPaidTotal >= (existingPayment?.invoiceAmount ?? claim.currentClaimAmount);

      commit((prev) => {
        let updatedPayments;
        if (existingPayment) {
          updatedPayments = prev.payments.map((p) =>
            p.id === existingPayment.id
              ? {
                  ...p,
                  paidAmount: nextPaidTotal,
                  paymentDate: payload.paymentDate,
                  notes: payload.notes?.trim() || p.notes,
                  installments: [newInstallment, ...p.installments],
                }
              : p
          );
        } else {
          updatedPayments = [
            {
              id: uid("pay"),
              paymentReference: generateNextPaymentReference(prev.payments),
              projectId: claim.projectId,
              claimId: claim.id,
              invoiceNumber: `INV-MTP-${claim.claimNumber.replace("CLM-", "")}`,
              invoiceAmount: claim.currentClaimAmount,
              paidAmount: payload.amount,
              dueDate: claim.dueDate,
              paymentDate: payload.paymentDate,
              notes: payload.notes?.trim(),
              installments: [newInstallment],
            },
            ...prev.payments,
          ];
        }

        const updatedClaims = prev.claims.map((c) =>
          c.id === claim.id && isFullyPaid ? { ...c, status: "Paid" as const } : c
        );

        return {
          ...prev,
          payments: updatedPayments,
          claims: updatedClaims,
          activities: [
            {
              id: uid("act"),
              timestamp: nowTimestamp(),
              projectId: claim.projectId,
              claimId: claim.id,
              actor: prev.companySettings.adminName,
              action: isFullyPaid ? "Payment Completed" : "Partial Payment Recorded",
              detail: `Mencatat pembayaran sebesar Rp${payload.amount.toLocaleString("id-ID")} untuk ${claim.claimNumber} (${payload.reference.trim()}).`,
            },
            ...prev.activities,
          ],
        };
      });

      pushToast(
        isFullyPaid ? "Pembayaran lunas tercatat" : "Pembayaran sebagian tercatat",
        "success",
        claim.claimNumber
      );
      return { ok: true };
    },
    [commit, pushToast, state.claims, state.payments]
  );

  const updateRetentionStatus = useCallback(
    (retentionId: string, status: RetentionStatus, notes?: string) => {
      const target = state.retentions.find((r) => r.id === retentionId);
      if (!target) return;
      const proj = state.projects.find((p) => p.id === target.projectId);

      commit((prev) => ({
        ...prev,
        retentions: prev.retentions.map((r) =>
          r.id === retentionId
            ? {
                ...r,
                status,
                releasedDate: status === "Released" ? DEMO_REFERENCE_DATE : r.releasedDate,
                notes: notes?.trim() ? notes.trim() : r.notes,
              }
            : r
        ),
        activities: [
          {
            id: uid("act"),
            timestamp: nowTimestamp(),
            projectId: target.projectId,
            actor: prev.companySettings.adminName,
            action: `Retention → ${status}`,
            detail: `Status retensi ${proj?.name ?? target.projectId} diperbarui menjadi ${status}.`,
          },
          ...prev.activities,
        ],
      }));
      pushToast(`Status retensi: ${status}`, "success", proj?.name);
    },
    [commit, pushToast, state.projects, state.retentions]
  );

  const updateCompanySettings = useCallback(
    (settings: CompanySettings) => {
      commit((prev) => ({
        ...prev,
        companySettings: settings,
      }));
      pushToast("Pengaturan perusahaan disimpan", "success");
    },
    [commit, pushToast]
  );

  const resetDemoData = useCallback(() => {
    const fresh = resetPersistedState();
    setState(fresh);
    pushToast("Data demo dikembalikan ke kondisi awal", "info");
  }, [pushToast]);

  const value = useMemo<ClaimFlowContextValue>(
    () => ({
      state,
      hydrated,
      toasts,
      dismissToast,
      pushToast,
      createProject,
      createClaim,
      updateDraftClaim,
      transitionClaimStatus,
      uploadDocument,
      updateDocumentStatus,
      recordPayment,
      updateRetentionStatus,
      updateCompanySettings,
      resetDemoData,
    }),
    [
      state,
      hydrated,
      toasts,
      dismissToast,
      pushToast,
      createProject,
      createClaim,
      updateDraftClaim,
      transitionClaimStatus,
      uploadDocument,
      updateDocumentStatus,
      recordPayment,
      updateRetentionStatus,
      updateCompanySettings,
      resetDemoData,
    ]
  );

  return (
    <ClaimFlowContext.Provider value={value}>
      {children}
    </ClaimFlowContext.Provider>
  );
}

export function useClaimFlow() {
  const ctx = useContext(ClaimFlowContext);
  if (!ctx) {
    throw new Error("useClaimFlow must be used inside ClaimFlowProvider");
  }
  return ctx;
}
