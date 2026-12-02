"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ChevronRight, Info, Paperclip, Trash2, Upload } from "lucide-react";
import { useClaimFlow } from "@/hooks/useClaimFlowStore";
import {
  generateNextClaimNumber,
  getProjectApprovedOrSubmittedProgress,
} from "@/lib/calculations";
import { formatIDR, formatPercent } from "@/lib/formatters";
import {
  Button,
  FieldLabel,
  Input,
  Select,
  Textarea,
} from "@/components/ui/primitives";
import type { ClaimType, DocumentType } from "@/types";

const DOC_TYPES: DocumentType[] = [
  "Invoice",
  "Berita Acara",
  "Progress Report",
  "Work Completion Evidence",
  "Purchase Order",
  "Delivery Note",
  "Other Supporting Documents",
];

function NewClaimForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { state, createClaim } = useClaimFlow();

  const initialProjectId =
    searchParams.get("projectId") || state.projects[0]?.id || "";

  const [projectId, setProjectId] = useState(initialProjectId);
  const [claimPeriod, setClaimPeriod] = useState("Desember 2026");
  const [claimType, setClaimType] = useState<ClaimType>("Progress Claim");
  const [currentProgress, setCurrentProgress] = useState("15");
  const [currentClaimAmount, setCurrentClaimAmount] = useState("");
  const [dueDate, setDueDate] = useState("2027-01-05");
  const [description, setDescription] = useState("");
  const [error, setError] = useState<string | null>(null);

  // Supporting documents staged in form
  const [attachments, setAttachments] = useState<
    { name: string; type: DocumentType; fileSize: string }[]
  >([]);
  const [attName, setAttName] = useState("");
  const [attType, setAttType] = useState<DocumentType>("Progress Report");

  const selectedProject = useMemo(
    () => state.projects.find((p) => p.id === projectId),
    [state.projects, projectId]
  );

  const prevStats = useMemo(
    () => getProjectApprovedOrSubmittedProgress(projectId, state.claims),
    [projectId, state.claims]
  );

  const nextClaimNumber = useMemo(
    () => generateNextClaimNumber(state.claims),
    [state.claims]
  );

  const currentProgressNum = Number(currentProgress) || 0;
  const totalProgress = Number(
    (prevStats.previousProgress + currentProgressNum).toFixed(1)
  );
  const exceedsMax = totalProgress > 100;

  // Auto-suggest claim amount when project or currentProgress changes
  useEffect(() => {
    if (!selectedProject) return;
    const suggested = Math.round(
      (selectedProject.contractValue * currentProgressNum) / 100
    );
    setCurrentClaimAmount(suggested > 0 ? String(suggested) : "");
  }, [selectedProject, currentProgressNum]);

  const handleAddAttachment = () => {
    const cleanName =
      attName.trim() ||
      `${attType.replace(/\s+/g, "_")}_${nextClaimNumber}.pdf`;
    setAttachments((prev) => [
      ...prev,
      { name: cleanName, type: attType, fileSize: "1.3 MB" },
    ]);
    setAttName("");
  };

  const handleSubmit = (initialStatus: "Draft" | "Submitted") => {
    setError(null);
    const res = createClaim({
      projectId,
      claimPeriod,
      claimType,
      previousProgress: prevStats.previousProgress,
      currentProgress: currentProgressNum,
      previousClaimedAmount: prevStats.previousClaimedAmount,
      currentClaimAmount: Number(currentClaimAmount),
      dueDate,
      description,
      initialStatus,
      attachments,
    });
    if (!res.ok) {
      setError(res.error ?? "Gagal membuat progress claim.");
      return;
    }
    router.push(`/claims/${res.id}`);
  };

  return (
    <div className="space-y-5 max-w-4xl">
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-500">
        <Link href="/claims" className="hover:text-slate-900">
          Progress Claims
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="font-medium text-slate-800">Buat Klaim Baru</span>
      </nav>

      <div>
        <h1 className="text-xl font-semibold tracking-tight text-slate-900">
          Buat Progress Claim Baru
        </h1>
        <p className="mt-0.5 text-sm text-slate-500">
          Susun pengajuan termin berdasarkan progres pekerjaan lapangan dan lampirkan dokumen pendukung.
        </p>
      </div>

      {/* Contract variation note */}
      <div className="flex items-start gap-2.5 rounded-lg border border-blue-200 bg-blue-50/70 px-4 py-3 text-xs text-blue-900">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" />
        <p>
          <strong>Catatan Kontrak:</strong> Form ini menggunakan contoh metode{" "}
          <em>progress-based claim</em> (persentase progres kumulatif). Struktur termin,
          potongan uang muka, atau pajak dapat berbeda sesuai ketentuan kontrak masing-masing proyek.
        </p>
      </div>

      {error && (
        <div className="rounded-md border border-red-200 bg-red-50 px-4 py-2.5 text-xs text-red-700">
          {error}
        </div>
      )}

      <div className="rounded-lg border border-[#E2E7EE] bg-white p-5 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <FieldLabel htmlFor="claim-project" required>
              Pilih Proyek
            </FieldLabel>
            <Select
              id="claim-project"
              value={projectId}
              onChange={(e) => setProjectId(e.target.value)}
            >
              {state.projects.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.code} — {p.name} ({formatIDR(p.contractValue)})
                </option>
              ))}
            </Select>
          </div>

          <div>
            <FieldLabel htmlFor="claim-number">Claim Number (Otomatis)</FieldLabel>
            <Input id="claim-number" value={nextClaimNumber} disabled className="tabular-nums" />
          </div>

          <div>
            <FieldLabel htmlFor="claim-type">Tipe Klaim</FieldLabel>
            <Select
              id="claim-type"
              value={claimType}
              onChange={(e) => setClaimType(e.target.value as ClaimType)}
            >
              <option value="Progress Claim">Progress Claim</option>
              <option value="Milestone Termin">Milestone Termin</option>
              <option value="Final Account">Final Account</option>
            </Select>
          </div>

          <div>
            <FieldLabel htmlFor="claim-period" required>
              Periode Klaim
            </FieldLabel>
            <Input
              id="claim-period"
              value={claimPeriod}
              onChange={(e) => setClaimPeriod(e.target.value)}
              placeholder="Contoh: Desember 2026"
            />
          </div>

          <div>
            <FieldLabel htmlFor="claim-due" required>
              Target Jatuh Tempo Pembayaran
            </FieldLabel>
            <Input
              id="claim-due"
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
            />
          </div>
        </div>

        {/* Progress & Amount Calculation Box */}
        <div className="rounded-md border border-[#E2E7EE] bg-[#F6F7F9] p-4 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <FieldLabel htmlFor="prev-prog">Previous Progress (%)</FieldLabel>
              <Input
                id="prev-prog"
                value={prevStats.previousProgress}
                disabled
                className="tabular-nums"
              />
            </div>
            <div>
              <FieldLabel htmlFor="curr-prog" required>
                Current Progress (%)
              </FieldLabel>
              <Input
                id="curr-prog"
                type="number"
                min={0.5}
                max={100 - prevStats.previousProgress}
                step={0.5}
                value={currentProgress}
                onChange={(e) => setCurrentProgress(e.target.value)}
                className="tabular-nums"
              />
            </div>
            <div>
              <FieldLabel htmlFor="total-prog">Total Progress (%)</FieldLabel>
              <Input
                id="total-prog"
                value={formatPercent(totalProgress)}
                disabled
                className={
                  exceedsMax
                    ? "border-red-400 bg-red-50 text-red-700 font-semibold tabular-nums"
                    : "font-semibold text-slate-900 tabular-nums"
                }
              />
              {exceedsMax && (
                <p className="mt-1 text-[11px] text-red-600">
                  Melebihi batas 100% (sisa tersedia {100 - prevStats.previousProgress}%).
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <FieldLabel htmlFor="prev-amount">Previous Claimed Amount</FieldLabel>
              <Input
                id="prev-amount"
                value={formatIDR(prevStats.previousClaimedAmount)}
                disabled
                className="tabular-nums"
              />
            </div>
            <div>
              <FieldLabel htmlFor="curr-amount" required>
                Current Claim Amount (IDR)
              </FieldLabel>
              <Input
                id="curr-amount"
                type="number"
                min={1}
                step={100000}
                value={currentClaimAmount}
                onChange={(e) => setCurrentClaimAmount(e.target.value)}
                className="tabular-nums"
              />
              <p className="mt-1 text-[11px] text-slate-500 tabular-nums">
                Terbaca: {formatIDR(Number(currentClaimAmount) || 0)}
              </p>
            </div>
          </div>
        </div>

        <div>
          <FieldLabel htmlFor="claim-desc">Uraian Pekerjaan / Catatan Termin</FieldLabel>
          <Textarea
            id="claim-desc"
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Contoh: Termin 3 — Instalasi penerangan, stop kontak, dan pengujian megger lantai 10–12."
          />
        </div>

        {/* Supporting Documents */}
        <div className="border-t border-[#E2E7EE] pt-4 space-y-3">
          <div>
            <h2 className="text-sm font-semibold text-slate-900">
              Dokumen Pendukung (Simulasi Upload)
            </h2>
            <p className="text-xs text-slate-500">
              Tambahkan contoh dokumen pendukung yang menyertai pengajuan termin ini.
            </p>
          </div>

          <div className="flex flex-wrap items-end gap-2.5">
            <div className="flex-1 min-w-[200px]">
              <FieldLabel htmlFor="att-name">Nama File Dokumen</FieldLabel>
              <Input
                id="att-name"
                value={attName}
                onChange={(e) => setAttName(e.target.value)}
                placeholder="Contoh: BA_Opname_Termin3_Electrical.pdf"
              />
            </div>
            <div className="w-52">
              <FieldLabel htmlFor="att-type">Jenis Dokumen</FieldLabel>
              <Select
                id="att-type"
                value={attType}
                onChange={(e) => setAttType(e.target.value as DocumentType)}
              >
                {DOC_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </Select>
            </div>
            <Button variant="outline" onClick={handleAddAttachment}>
              <Upload className="h-3.5 w-3.5" />
              Tambah Lampiran
            </Button>
          </div>

          {attachments.length > 0 && (
            <ul className="divide-y divide-[#E2E7EE] rounded-md border border-[#E2E7EE]">
              {attachments.map((att, idx) => (
                <li
                  key={`${att.name}-${idx}`}
                  className="flex items-center justify-between px-3.5 py-2 text-xs"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <Paperclip className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                    <span className="truncate font-medium text-slate-800">
                      {att.name}
                    </span>
                    <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[11px] text-slate-600">
                      {att.type}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setAttachments((prev) => prev.filter((_, i) => i !== idx))
                    }
                    className="text-slate-400 hover:text-red-600 cursor-pointer"
                    aria-label="Hapus lampiran"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E7EE] pt-4">
          <Link href="/claims">
            <Button variant="ghost">Batal</Button>
          </Link>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              onClick={() => handleSubmit("Draft")}
              disabled={exceedsMax}
            >
              Simpan sebagai Draft
            </Button>
            <Button
              onClick={() => handleSubmit("Submitted")}
              disabled={exceedsMax}
            >
              Submit Claim Sekarang
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function NewClaimPage() {
  return (
    <Suspense
      fallback={
        <div className="text-sm text-slate-500 py-8">Memuat formulir klaim...</div>
      }
    >
      <NewClaimForm />
    </Suspense>
  );
}
