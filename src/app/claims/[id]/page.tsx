"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ChevronRight,
  AlertTriangle,
  Pencil,
  Send,
  SearchCheck,
  RotateCcw,
  CheckCircle2,
  XCircle,
  Wallet,
  Upload,
  Info,
} from "lucide-react";
import { useClaimFlow } from "@/hooks/useClaimFlowStore";
import { getPaymentRemaining, getPaymentStatus } from "@/lib/calculations";
import { formatDateID, formatIDR, formatPercent } from "@/lib/formatters";
import { canTransitionClaim } from "@/lib/validators";
import { StatusBadge } from "@/components/shared/StatusBadge";
import {
  Button,
  Dialog,
  EmptyState,
  FieldLabel,
  Input,
  Select,
  Textarea,
} from "@/components/ui/primitives";
import { DEMO_REFERENCE_DATE } from "@/data/seed";
import type { ClaimStatus, ClaimType, DocumentType } from "@/types";

export default function ClaimDetailPage() {
  const params = useParams<{ id: string }>();
  const {
    state,
    updateDraftClaim,
    transitionClaimStatus,
    recordPayment,
    uploadDocument,
  } = useClaimFlow();

  const claim = state.claims.find((c) => c.id === params.id);
  const project = claim
    ? state.projects.find((p) => p.id === claim.projectId)
    : undefined;
  const docs = claim ? state.documents.filter((d) => d.claimId === claim.id) : [];
  const payment = claim
    ? state.payments.find((p) => p.claimId === claim.id)
    : undefined;
  const activities = claim
    ? state.activities.filter((a) => a.claimId === claim.id)
    : [];

  // Modals state
  const [editOpen, setEditOpen] = useState(false);
  const [editPeriod, setEditPeriod] = useState(claim?.claimPeriod ?? "");
  const [editType, setEditType] = useState<ClaimType>(
    claim?.claimType ?? "Progress Claim"
  );
  const [editProgress, setEditProgress] = useState(
    String(claim?.currentProgress ?? 0)
  );
  const [editAmount, setEditAmount] = useState(
    String(claim?.currentClaimAmount ?? 0)
  );
  const [editDueDate, setEditDueDate] = useState(claim?.dueDate ?? "");
  const [editDesc, setEditDesc] = useState(claim?.description ?? "");
  const [editError, setEditError] = useState<string | null>(null);

  const [reasonModal, setReasonModal] = useState<ClaimStatus | null>(null);
  const [reasonText, setReasonText] = useState("");
  const [reasonError, setReasonError] = useState<string | null>(null);

  const [payOpen, setPayOpen] = useState(false);
  const [payAmount, setPayAmount] = useState("");
  const [payDate, setPayDate] = useState(DEMO_REFERENCE_DATE);
  const [payRef, setPayRef] = useState("");
  const [payNotes, setPayNotes] = useState("");
  const [payError, setPayError] = useState<string | null>(null);

  const [docOpen, setDocOpen] = useState(false);
  const [docName, setDocName] = useState("");
  const [docType, setDocType] = useState<DocumentType>("Berita Acara");

  if (!claim || !project) {
    return (
      <EmptyState
        title="Progress claim tidak ditemukan"
        description="Data klaim yang Anda buka tidak tersedia."
        action={
          <Link href="/claims">
            <Button size="sm">Kembali ke Progress Claims</Button>
          </Link>
        }
      />
    );
  }

  const remaining = payment
    ? getPaymentRemaining(payment)
    : claim.currentClaimAmount;
  const paymentStatus = payment ? getPaymentStatus(payment) : null;

  const openEditModal = () => {
    setEditPeriod(claim.claimPeriod);
    setEditType(claim.claimType);
    setEditProgress(String(claim.currentProgress));
    setEditAmount(String(claim.currentClaimAmount));
    setEditDueDate(claim.dueDate);
    setEditDesc(claim.description);
    setEditError(null);
    setEditOpen(true);
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    setEditError(null);
    const res = updateDraftClaim({
      claimId: claim.id,
      claimPeriod: editPeriod,
      claimType: editType,
      currentProgress: Number(editProgress),
      currentClaimAmount: Number(editAmount),
      dueDate: editDueDate,
      description: editDesc,
    });
    if (!res.ok) {
      setEditError(res.error ?? "Gagal memperbarui draft.");
      return;
    }
    setEditOpen(false);
  };

  const handleReasonConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reasonModal) return;
    setReasonError(null);
    const res = transitionClaimStatus(claim.id, reasonModal, reasonText);
    if (!res.ok) {
      setReasonError(res.error ?? "Gagal mengubah status.");
      return;
    }
    setReasonModal(null);
    setReasonText("");
  };

  const openPaymentModal = () => {
    setPayAmount(String(Math.round(remaining / 2)));
    setPayDate(DEMO_REFERENCE_DATE);
    setPayRef(`TRF-${claim.claimNumber.replace("CLM-", "")}`);
    setPayNotes("");
    setPayError(null);
    setPayOpen(true);
  };

  const handleRecordPayment = (e: React.FormEvent) => {
    e.preventDefault();
    setPayError(null);
    const res = recordPayment({
      claimId: claim.id,
      amount: Number(payAmount),
      paymentDate: payDate,
      reference: payRef,
      notes: payNotes,
    });
    if (!res.ok) {
      setPayError(res.error ?? "Gagal mencatat pembayaran.");
      return;
    }
    setPayOpen(false);
  };

  const handleUploadDoc = (e: React.FormEvent) => {
    e.preventDefault();
    const res = uploadDocument({
      name: docName.trim() || `${docType.replace(/\s+/g, "_")}_${claim.claimNumber}.pdf`,
      projectId: project.id,
      claimId: claim.id,
      type: docType,
      fileSize: "1.5 MB",
    });
    if (res.ok) {
      setDocOpen(false);
      setDocName("");
    }
  };

  return (
    <div className="space-y-5">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-500">
        <Link href="/claims" className="hover:text-slate-900">
          Progress Claims
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="font-medium text-slate-800 tabular-nums">
          {claim.claimNumber}
        </span>
      </nav>

      {/* Header + Workflow Actions */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-xl font-semibold tracking-tight text-slate-900 tabular-nums">
              {claim.claimNumber}
            </h1>
            <StatusBadge status={claim.status} />
            <span className="rounded bg-slate-100 px-2 py-0.5 text-xs text-slate-600">
              {claim.claimType}
            </span>
          </div>
          <p className="mt-1 text-sm text-slate-600">
            <Link
              href={`/projects/${project.id}`}
              className="font-medium text-[#1E4E79] hover:underline"
            >
              {project.name}
            </Link>{" "}
            · Periode {claim.claimPeriod}
          </p>
        </div>

        {/* Context-aware workflow buttons */}
        <div className="flex flex-wrap items-center gap-2">
          {(claim.status === "Draft" || claim.status === "Revision Required") && (
            <Button variant="outline" size="sm" onClick={openEditModal}>
              <Pencil className="h-3.5 w-3.5" />
              Edit Draft
            </Button>
          )}
          {canTransitionClaim(claim.status, "Submitted") && (
            <Button
              size="sm"
              onClick={() => transitionClaimStatus(claim.id, "Submitted")}
            >
              <Send className="h-3.5 w-3.5" />
              Submit Claim
            </Button>
          )}
          {canTransitionClaim(claim.status, "Under Review") && (
            <Button
              size="sm"
              onClick={() => transitionClaimStatus(claim.id, "Under Review")}
            >
              <SearchCheck className="h-3.5 w-3.5" />
              Mark as Under Review
            </Button>
          )}
          {canTransitionClaim(claim.status, "Revision Required") && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setReasonModal("Revision Required");
                setReasonText("");
                setReasonError(null);
              }}
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Request Revision
            </Button>
          )}
          {canTransitionClaim(claim.status, "Approved") && (
            <Button
              size="sm"
              onClick={() => transitionClaimStatus(claim.id, "Approved")}
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              Approve Claim
            </Button>
          )}
          {canTransitionClaim(claim.status, "Rejected") && (
            <Button
              variant="danger"
              size="sm"
              onClick={() => {
                setReasonModal("Rejected");
                setReasonText("");
                setReasonError(null);
              }}
            >
              <XCircle className="h-3.5 w-3.5" />
              Reject Claim
            </Button>
          )}
          {claim.status === "Approved" && remaining > 0 && (
            <Button size="sm" onClick={openPaymentModal}>
              <Wallet className="h-3.5 w-3.5" />
              Record Payment
            </Button>
          )}
        </div>
      </div>

      {/* Simulation notice */}
      <div className="flex items-start gap-2 rounded-md border border-[#E2E7EE] bg-white px-3.5 py-2.5 text-xs text-slate-600">
        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1E4E79]" />
        <p>
          Tombol transisi status di atas mensimulasikan alur persetujuan dan pencatatan internal
          pada prototype ini—tidak mengirimkan dokumen sungguhan ke kontraktor utama.
        </p>
      </div>

      {/* Revision Note Callout */}
      {claim.revisionNote && (
        <div className="flex items-start gap-2.5 rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-950">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
          <div>
            <p className="font-semibold text-xs">Catatan Revisi / Penolakan</p>
            <p className="mt-0.5 text-xs leading-relaxed">{claim.revisionNote}</p>
          </div>
        </div>
      )}

      {/* Key Numbers Strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-[#E2E7EE] rounded-lg border border-[#E2E7EE] bg-white">
        <div className="p-4">
          <p className="text-xs text-slate-500">Nilai Klaim Periode Ini</p>
          <p className="mt-1 text-lg font-semibold tabular-nums text-slate-900">
            {formatIDR(claim.currentClaimAmount)}
          </p>
        </div>
        <div className="p-4">
          <p className="text-xs text-slate-500">Progres Pekerjaan</p>
          <p className="mt-1 text-lg font-semibold tabular-nums text-slate-900">
            {formatPercent(claim.totalProgress)}
          </p>
          <p className="text-[11px] text-slate-500 tabular-nums">
            Sebelumnya {formatPercent(claim.previousProgress)} + Periode ini{" "}
            {formatPercent(claim.currentProgress)}
          </p>
        </div>
        <div className="p-4">
          <p className="text-xs text-slate-500">Tanggal Pengajuan</p>
          <p className="mt-1 text-base font-semibold tabular-nums text-slate-900">
            {claim.submissionDate ? formatDateID(claim.submissionDate) : "Belum diajukan"}
          </p>
        </div>
        <div className="p-4">
          <p className="text-xs text-slate-500">Target Jatuh Tempo</p>
          <p className="mt-1 text-base font-semibold tabular-nums text-slate-900">
            {formatDateID(claim.dueDate)}
          </p>
        </div>
      </div>

      {/* Main 2-column detail */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 space-y-5">
          {/* Claim & Project details */}
          <section className="rounded-lg border border-[#E2E7EE] bg-white p-5 space-y-3">
            <h2 className="text-sm font-semibold text-slate-900">
              Rincian Pengajuan & Proyek
            </h2>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-sm">
              <div>
                <dt className="text-xs text-slate-500">Main Contractor</dt>
                <dd className="mt-0.5 font-medium text-slate-900">{project.client}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Nilai Kontrak Proyek</dt>
                <dd className="mt-0.5 font-medium tabular-nums text-slate-900">
                  {formatIDR(project.contractValue)}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Akumulasi Klaim Sebelumnya</dt>
                <dd className="mt-0.5 font-medium tabular-nums text-slate-900">
                  {formatIDR(claim.previousClaimedAmount)}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">No. Kontrak / SPK</dt>
                <dd className="mt-0.5 font-medium text-slate-900">
                  {project.contractNumber}
                </dd>
              </div>
            </dl>
            <div className="border-t border-[#E2E7EE] pt-3">
              <p className="text-xs text-slate-500">Uraian Pekerjaan</p>
              <p className="mt-1 text-sm text-slate-700 leading-relaxed">
                {claim.description || "Tidak ada uraian tambahan."}
              </p>
            </div>
          </section>

          {/* Supporting Documents */}
          <section className="rounded-lg border border-[#E2E7EE] bg-white overflow-hidden">
            <div className="flex items-center justify-between border-b border-[#E2E7EE] px-5 py-3.5">
              <div>
                <h2 className="text-sm font-semibold text-slate-900">
                  Dokumen Pendukung ({docs.length})
                </h2>
                <p className="text-xs text-slate-500">
                  Kelengkapan dokumen dapat berbeda sesuai syarat kontrak.
                </p>
              </div>
              <Button variant="outline" size="sm" onClick={() => setDocOpen(true)}>
                <Upload className="h-3.5 w-3.5" />
                Unggah Dokumen
              </Button>
            </div>
            {docs.length === 0 ? (
              <div className="p-5 text-xs text-slate-500">
                Belum ada dokumen yang dilampirkan pada klaim ini.
              </div>
            ) : (
              <ul className="divide-y divide-[#E2E7EE]">
                {docs.map((doc) => (
                  <li
                    key={doc.id}
                    className="flex items-center justify-between gap-3 px-5 py-3 text-sm"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-medium text-slate-900">{doc.name}</p>
                      <p className="text-xs text-slate-500">
                        {doc.type} · {doc.fileSize} · Diunggah {formatDateID(doc.uploadDate)}
                      </p>
                    </div>
                    <StatusBadge status={doc.verificationStatus} />
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>

        {/* Right column: Payment + Timeline */}
        <div className="lg:col-span-5 space-y-5">
          <section className="rounded-lg border border-[#E2E7EE] bg-white p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-slate-900">
                Informasi Pembayaran
              </h2>
              {paymentStatus && <StatusBadge status={paymentStatus} />}
            </div>

            {!payment ? (
              <p className="text-xs text-slate-500 leading-relaxed">
                Catatan pembayaran akan dibuat otomatis setelah klaim berstatus{" "}
                <strong>Approved</strong>.
              </p>
            ) : (
              <div className="space-y-3">
                <dl className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <dt className="text-slate-500">No. Invoice</dt>
                    <dd className="mt-0.5 font-semibold text-slate-900 tabular-nums">
                      {payment.invoiceNumber}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">Nilai Tagihan</dt>
                    <dd className="mt-0.5 font-semibold text-slate-900 tabular-nums">
                      {formatIDR(payment.invoiceAmount)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">Sudah Diterima</dt>
                    <dd className="mt-0.5 font-semibold text-emerald-700 tabular-nums">
                      {formatIDR(payment.paidAmount)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">Sisa Outstanding</dt>
                    <dd className="mt-0.5 font-semibold text-amber-800 tabular-nums">
                      {formatIDR(remaining)}
                    </dd>
                  </div>
                </dl>

                {payment.installments.length > 0 && (
                  <div className="border-t border-[#E2E7EE] pt-3">
                    <p className="text-xs font-medium text-slate-700 mb-2">
                      Riwayat Pembayaran Diterima
                    </p>
                    <ul className="space-y-2">
                      {payment.installments.map((inst) => (
                        <li
                          key={inst.id}
                          className="flex items-center justify-between rounded bg-[#F6F7F9] px-3 py-2 text-xs"
                        >
                          <div>
                            <p className="font-medium text-slate-800 tabular-nums">
                              {inst.reference}
                            </p>
                            <p className="text-[11px] text-slate-500">
                              {formatDateID(inst.paymentDate)}
                            </p>
                          </div>
                          <span className="font-semibold tabular-nums text-emerald-700">
                            {formatIDR(inst.amount)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </section>

          <section className="rounded-lg border border-[#E2E7EE] bg-white p-5">
            <h2 className="text-sm font-semibold text-slate-900 mb-3">
              Timeline Aktivitas Klaim
            </h2>
            {activities.length === 0 ? (
              <p className="text-xs text-slate-500">Belum ada catatan aktivitas.</p>
            ) : (
              <ol className="space-y-3 border-l border-[#E2E7EE] pl-4">
                {activities.map((act) => (
                  <li key={act.id} className="relative">
                    <span className="absolute -left-[21px] top-1.5 h-2 w-2 rounded-full bg-[#13263E]" />
                    <p className="text-xs font-semibold text-slate-900">
                      {act.action}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-600">{act.detail}</p>
                    <p className="mt-0.5 text-[11px] text-slate-400 tabular-nums">
                      {act.timestamp} · {act.actor}
                    </p>
                  </li>
                ))}
              </ol>
            )}
          </section>
        </div>
      </div>

      {/* Edit Draft Modal */}
      <Dialog
        open={editOpen}
        onClose={() => setEditOpen(false)}
        title={`Edit ${claim.claimNumber}`}
        description="Perbarui periode, progres, atau nominal sebelum klaim diajukan."
      >
        <form onSubmit={handleSaveEdit} className="space-y-3.5">
          {editError && (
            <div className="rounded border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
              {editError}
            </div>
          )}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <FieldLabel required>Periode Klaim</FieldLabel>
              <Input
                value={editPeriod}
                onChange={(e) => setEditPeriod(e.target.value)}
              />
            </div>
            <div>
              <FieldLabel>Tipe Klaim</FieldLabel>
              <Select
                value={editType}
                onChange={(e) => setEditType(e.target.value as ClaimType)}
              >
                <option value="Progress Claim">Progress Claim</option>
                <option value="Milestone Termin">Milestone Termin</option>
                <option value="Final Account">Final Account</option>
              </Select>
            </div>
            <div>
              <FieldLabel required>Current Progress (%)</FieldLabel>
              <Input
                type="number"
                step={0.5}
                value={editProgress}
                onChange={(e) => setEditProgress(e.target.value)}
              />
            </div>
            <div>
              <FieldLabel required>Jatuh Tempo</FieldLabel>
              <Input
                type="date"
                value={editDueDate}
                onChange={(e) => setEditDueDate(e.target.value)}
              />
            </div>
            <div className="col-span-2">
              <FieldLabel required>Nilai Klaim (IDR)</FieldLabel>
              <Input
                type="number"
                value={editAmount}
                onChange={(e) => setEditAmount(e.target.value)}
              />
            </div>
            <div className="col-span-2">
              <FieldLabel>Uraian Pekerjaan</FieldLabel>
              <Textarea
                rows={3}
                value={editDesc}
                onChange={(e) => setEditDesc(e.target.value)}
              />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2 border-t border-[#E2E7EE]">
            <Button variant="outline" onClick={() => setEditOpen(false)}>
              Batal
            </Button>
            <Button type="submit">Simpan Perubahan</Button>
          </div>
        </form>
      </Dialog>

      {/* Reason Modal (Revision / Reject) */}
      <Dialog
        open={reasonModal !== null}
        onClose={() => setReasonModal(null)}
        title={
          reasonModal === "Revision Required"
            ? "Minta Revisi Klaim"
            : "Tolak Progress Claim"
        }
        description="Masukkan catatan jelas agar tim administrasi mengetahui tindak lanjut yang diperlukan."
      >
        <form onSubmit={handleReasonConfirm} className="space-y-3.5">
          {reasonError && (
            <div className="rounded border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
              {reasonError}
            </div>
          )}
          <div>
            <FieldLabel required>Catatan Alasan</FieldLabel>
            <Textarea
              rows={3}
              value={reasonText}
              onChange={(e) => setReasonText(e.target.value)}
              placeholder="Contoh: Lampirkan foto progres dan tanda tangan pengawas lapangan..."
            />
          </div>
          <div className="flex justify-end gap-2 pt-2 border-t border-[#E2E7EE]">
            <Button variant="outline" onClick={() => setReasonModal(null)}>
              Batal
            </Button>
            <Button
              type="submit"
              variant={reasonModal === "Rejected" ? "danger" : "primary"}
            >
              Konfirmasi Status
            </Button>
          </div>
        </form>
      </Dialog>

      {/* Record Payment Modal */}
      <Dialog
        open={payOpen}
        onClose={() => setPayOpen(false)}
        title="Catat Pembayaran Diterima"
        description={`Sisa tagihan ${claim.claimNumber}: ${formatIDR(remaining)}. Mendukung pembayaran sebagian atau penuh.`}
      >
        <form onSubmit={handleRecordPayment} className="space-y-3.5">
          {payError && (
            <div className="rounded border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
              {payError}
            </div>
          )}
          <div>
            <FieldLabel required>Nominal Pembayaran Diterima (IDR)</FieldLabel>
            <Input
              type="number"
              min={1}
              max={remaining}
              value={payAmount}
              onChange={(e) => setPayAmount(e.target.value)}
              className="tabular-nums"
            />
            <div className="mt-1 flex items-center justify-between text-[11px] text-slate-500">
              <span>Sisa setelah bayar: {formatIDR(Math.max(0, remaining - (Number(payAmount) || 0)))}</span>
              <button
                type="button"
                onClick={() => setPayAmount(String(remaining))}
                className="text-[#1E4E79] hover:underline cursor-pointer"
              >
                Isi lunas ({formatIDR(remaining)})
              </button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <FieldLabel required>Tanggal Bayar</FieldLabel>
              <Input
                type="date"
                value={payDate}
                onChange={(e) => setPayDate(e.target.value)}
              />
            </div>
            <div>
              <FieldLabel required>Referensi Transfer / Bukti</FieldLabel>
              <Input
                value={payRef}
                onChange={(e) => setPayRef(e.target.value)}
                placeholder="TRF-MDR-20261202"
              />
            </div>
          </div>
          <div>
            <FieldLabel>Catatan Pembayaran</FieldLabel>
            <Textarea
              rows={2}
              value={payNotes}
              onChange={(e) => setPayNotes(e.target.value)}
              placeholder="Contoh: Pembayaran tahap 1 via transfer Mandiri"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2 border-t border-[#E2E7EE]">
            <Button variant="outline" onClick={() => setPayOpen(false)}>
              Batal
            </Button>
            <Button type="submit">Simpan Pembayaran</Button>
          </div>
        </form>
      </Dialog>

      {/* Upload Supporting Document Modal */}
      <Dialog
        open={docOpen}
        onClose={() => setDocOpen(false)}
        title="Unggah Dokumen Pendukung (Simulasi)"
      >
        <form onSubmit={handleUploadDoc} className="space-y-3.5">
          <div>
            <FieldLabel required>Nama File</FieldLabel>
            <Input
              value={docName}
              onChange={(e) => setDocName(e.target.value)}
              placeholder={`Berita_Acara_${claim.claimNumber}.pdf`}
            />
          </div>
          <div>
            <FieldLabel>Jenis Dokumen</FieldLabel>
            <Select
              value={docType}
              onChange={(e) => setDocType(e.target.value as DocumentType)}
            >
              <option value="Invoice">Invoice</option>
              <option value="Berita Acara">Berita Acara</option>
              <option value="Progress Report">Progress Report</option>
              <option value="Work Completion Evidence">Work Completion Evidence</option>
              <option value="Purchase Order">Purchase Order</option>
              <option value="Delivery Note">Delivery Note</option>
              <option value="Other Supporting Documents">Other Supporting Documents</option>
            </Select>
          </div>
          <div className="flex justify-end gap-2 pt-2 border-t border-[#E2E7EE]">
            <Button variant="outline" onClick={() => setDocOpen(false)}>
              Batal
            </Button>
            <Button type="submit">Simulasikan Upload</Button>
          </div>
        </form>
      </Dialog>
    </div>
  );
}
