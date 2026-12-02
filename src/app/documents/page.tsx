"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Upload, Search, Download, Eye, Info } from "lucide-react";
import { useClaimFlow } from "@/hooks/useClaimFlowStore";
import { formatDateID } from "@/lib/formatters";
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
import type {
  ClaimDocument,
  DocumentType,
  DocumentVerificationStatus,
} from "@/types";

const DOC_TYPES: DocumentType[] = [
  "Invoice",
  "Berita Acara",
  "Progress Report",
  "Work Completion Evidence",
  "Purchase Order",
  "Delivery Note",
  "Other Supporting Documents",
];

export default function DocumentsPage() {
  const { state, uploadDocument, updateDocumentStatus, pushToast } = useClaimFlow();
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState<DocumentType | "ALL">("ALL");
  const [statusFilter, setStatusFilter] = useState<
    DocumentVerificationStatus | "ALL"
  >("ALL");
  const [projectFilter, setProjectFilter] = useState<string>("ALL");

  const [uploadOpen, setUploadOpen] = useState(false);
  const [previewDoc, setPreviewDoc] = useState<ClaimDocument | null>(null);

  // Upload form
  const [fileName, setFileName] = useState("");
  const [fileSize, setFileSize] = useState("1.2 MB");
  const [projectId, setProjectId] = useState(state.projects[0]?.id ?? "");
  const [claimId, setClaimId] = useState("");
  const [docType, setDocType] = useState<DocumentType>("Berita Acara");
  const [notes, setNotes] = useState("");
  const [formError, setFormError] = useState<string | null>(null);

  const projectMap = useMemo(
    () => new Map(state.projects.map((p) => [p.id, p])),
    [state.projects]
  );
  const claimMap = useMemo(
    () => new Map(state.claims.map((c) => [c.id, c])),
    [state.claims]
  );

  const projectClaims = useMemo(
    () => state.claims.filter((c) => c.projectId === projectId),
    [state.claims, projectId]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return state.documents.filter((doc) => {
      if (typeFilter !== "ALL" && doc.type !== typeFilter) return false;
      if (statusFilter !== "ALL" && doc.verificationStatus !== statusFilter)
        return false;
      if (projectFilter !== "ALL" && doc.projectId !== projectFilter)
        return false;
      if (!q) return true;
      const proj = projectMap.get(doc.projectId);
      const claim = doc.claimId ? claimMap.get(doc.claimId) : undefined;
      return (
        doc.name.toLowerCase().includes(q) ||
        doc.type.toLowerCase().includes(q) ||
        (proj?.name.toLowerCase().includes(q) ?? false) ||
        (claim?.claimNumber.toLowerCase().includes(q) ?? false)
      );
    });
  }, [
    state.documents,
    search,
    typeFilter,
    statusFilter,
    projectFilter,
    projectMap,
    claimMap,
  ]);

  const verifiedCount = state.documents.filter(
    (d) => d.verificationStatus === "Verified"
  ).length;
  const pendingCount = state.documents.filter(
    (d) => d.verificationStatus === "Pending Review"
  ).length;
  const revisionCount = state.documents.filter(
    (d) => d.verificationStatus === "Needs Revision"
  ).length;

  const handleUpload = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    const res = uploadDocument({
      name: fileName,
      projectId,
      claimId: claimId || undefined,
      type: docType,
      fileSize,
      notes,
    });
    if (!res.ok) {
      setFormError(res.error ?? "Gagal mengunggah dokumen.");
      return;
    }
    setUploadOpen(false);
    setFileName("");
    setNotes("");
    setClaimId("");
  };

  const handleDownloadSimulation = (doc: ClaimDocument) => {
    const proj = projectMap.get(doc.projectId);
    const claim = doc.claimId ? claimMap.get(doc.claimId) : undefined;
    const content = [
      "CLAIMFLOW — DOKUMEN DUMMY PROTOTYPE",
      `Nama File: ${doc.name}`,
      `Jenis Dokumen: ${doc.type}`,
      `Proyek: ${proj?.name ?? doc.projectId}`,
      `Klaim Terkait: ${claim?.claimNumber ?? "-"}`,
      `Tanggal Unggah: ${doc.uploadDate}`,
      `Status Verifikasi: ${doc.verificationStatus}`,
      `Catatan: ${doc.notes ?? "-"}`,
    ].join("\n");
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${doc.name.replace(/\.[^.]+$/, "")}_summary.txt`;
    a.click();
    URL.revokeObjectURL(url);
    pushToast("Simulasi unduhan dimulai", "info", doc.name);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-slate-900">
            Documents
          </h1>
          <p className="mt-0.5 text-sm text-slate-500">
            Pusat dokumen pendukung pengajuan termin, status kelengkapan, dan verifikasi.
          </p>
        </div>
        <Button size="sm" onClick={() => setUploadOpen(true)}>
          <Upload className="h-3.5 w-3.5" />
          Unggah Dokumen
        </Button>
      </div>

      {/* Readiness strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#E2E7EE] rounded-lg border border-[#E2E7EE] bg-white">
        <div className="p-4">
          <p className="text-xs text-slate-500">Dokumen Terverifikasi</p>
          <p className="mt-1 text-lg font-semibold tabular-nums text-emerald-700">
            {verifiedCount}{" "}
            <span className="text-xs font-normal text-slate-400">
              / {state.documents.length} total
            </span>
          </p>
        </div>
        <div className="p-4">
          <p className="text-xs text-slate-500">Menunggu Verifikasi</p>
          <p className="mt-1 text-lg font-semibold tabular-nums text-blue-800">
            {pendingCount} dokumen
          </p>
        </div>
        <div className="p-4">
          <p className="text-xs text-slate-500">Perlu Revisi</p>
          <p className="mt-1 text-lg font-semibold tabular-nums text-amber-800">
            {revisionCount} dokumen
          </p>
        </div>
      </div>

      <div className="flex items-start gap-2.5 rounded-lg border border-blue-200 bg-blue-50/70 px-4 py-3 text-xs text-blue-900">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" />
        <p>
          <strong>Checklist Fleksibel:</strong> Jenis dokumen (Invoice, Berita Acara,
          Progress Report, Bukti Penyelesaian, PO, Delivery Note) merupakan contoh yang dapat
          disesuaikan menurut persyaratan masing-masing kontrak atau kontraktor utama.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3 rounded-lg border border-[#E2E7EE] bg-white p-3.5">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari nama file, proyek, atau nomor klaim..."
            className="pl-9"
          />
        </div>
        <div className="w-44">
          <Select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value as DocumentType | "ALL")}
            aria-label="Filter tipe dokumen"
          >
            <option value="ALL">Semua Tipe</option>
            {DOC_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </Select>
        </div>
        <div className="w-44">
          <Select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            aria-label="Filter proyek"
          >
            <option value="ALL">Semua Proyek</option>
            {state.projects.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </Select>
        </div>
        <div className="w-40">
          <Select
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(e.target.value as DocumentVerificationStatus | "ALL")
            }
            aria-label="Filter verifikasi"
          >
            <option value="ALL">Semua Status</option>
            <option value="Verified">Verified</option>
            <option value="Pending Review">Pending Review</option>
            <option value="Needs Revision">Needs Revision</option>
          </Select>
        </div>
      </div>

      {/* Table */}
      {filtered.length === 0 ? (
        <EmptyState
          title="Tidak ada dokumen ditemukan"
          description="Sesuaikan filter pencarian atau unggah dokumen pendukung baru."
          action={
            <Button size="sm" onClick={() => setUploadOpen(true)}>
              Unggah Dokumen
            </Button>
          }
        />
      ) : (
        <div className="rounded-lg border border-[#E2E7EE] bg-white overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E2E7EE] bg-slate-50/70 text-xs font-medium text-slate-500">
                  <th className="px-4 py-2.5">Nama Dokumen</th>
                  <th className="px-4 py-2.5">Proyek Terkait</th>
                  <th className="px-4 py-2.5">Klaim Terkait</th>
                  <th className="px-4 py-2.5">Tipe</th>
                  <th className="px-4 py-2.5">Tgl Unggah</th>
                  <th className="px-4 py-2.5">Verifikasi</th>
                  <th className="px-4 py-2.5 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E7EE] text-sm">
                {filtered.map((doc) => {
                  const proj = projectMap.get(doc.projectId);
                  const claim = doc.claimId ? claimMap.get(doc.claimId) : undefined;
                  return (
                    <tr key={doc.id} className="hover:bg-slate-50/80">
                      <td className="px-4 py-3">
                        <p className="font-medium text-slate-900">{doc.name}</p>
                        <p className="text-[11px] text-slate-400">{doc.fileSize}</p>
                      </td>
                      <td className="px-4 py-3 text-slate-700 max-w-[200px] truncate">
                        {proj?.name ?? doc.projectId}
                      </td>
                      <td className="px-4 py-3 text-xs">
                        {claim ? (
                          <Link
                            href={`/claims/${claim.id}`}
                            className="text-[#1E4E79] hover:underline tabular-nums"
                          >
                            {claim.claimNumber}
                          </Link>
                        ) : (
                          <span className="text-slate-400">Umum proyek</span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-xs text-slate-600 whitespace-nowrap">
                        {doc.type}
                      </td>
                      <td className="px-4 py-3 text-xs text-slate-500 tabular-nums whitespace-nowrap">
                        {formatDateID(doc.uploadDate)}
                      </td>
                      <td className="px-4 py-3">
                        <Select
                          value={doc.verificationStatus}
                          onChange={(e) =>
                            updateDocumentStatus(
                              doc.id,
                              e.target.value as DocumentVerificationStatus
                            )
                          }
                          aria-label={`Ubah status verifikasi ${doc.name}`}
                          className="h-7 w-36 text-xs"
                        >
                          <option value="Verified">Verified</option>
                          <option value="Pending Review">Pending Review</option>
                          <option value="Needs Revision">Needs Revision</option>
                        </Select>
                      </td>
                      <td className="px-4 py-3 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setPreviewDoc(doc)}
                            title="Lihat metadata"
                          >
                            <Eye className="h-3.5 w-3.5" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDownloadSimulation(doc)}
                            title="Unduh ringkasan dokumen dummy"
                          >
                            <Download className="h-3.5 w-3.5" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Upload Simulation Modal */}
      <Dialog
        open={uploadOpen}
        onClose={() => setUploadOpen(false)}
        title="Unggah Dokumen Pendukung (Simulasi)"
        description="Pilih file lokal atau isi nama dokumen untuk mensimulasikan pencatatan dokumen."
      >
        <form onSubmit={handleUpload} className="space-y-3.5">
          {formError && (
            <div className="rounded border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
              {formError}
            </div>
          )}
          <div>
            <FieldLabel>Pilih File Lokal (Opsional)</FieldLabel>
            <Input
              type="file"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) {
                  setFileName(f.name);
                  setFileSize(`${Math.max(0.1, f.size / (1024 * 1024)).toFixed(1)} MB`);
                }
              }}
              className="pt-1.5 text-xs"
            />
          </div>
          <div>
            <FieldLabel required>Nama Dokumen</FieldLabel>
            <Input
              value={fileName}
              onChange={(e) => setFileName(e.target.value)}
              placeholder="Contoh: BA_Uji_Tekan_Pipa_Lantai8_12.pdf"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <FieldLabel required>Proyek</FieldLabel>
              <Select
                value={projectId}
                onChange={(e) => {
                  setProjectId(e.target.value);
                  setClaimId("");
                }}
              >
                {state.projects.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </Select>
            </div>
            <div>
              <FieldLabel>Klaim Terkait (Opsional)</FieldLabel>
              <Select
                value={claimId}
                onChange={(e) => setClaimId(e.target.value)}
              >
                <option value="">Umum proyek</option>
                {projectClaims.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.claimNumber} ({c.claimPeriod})
                  </option>
                ))}
              </Select>
            </div>
          </div>
          <div>
            <FieldLabel>Tipe Dokumen</FieldLabel>
            <Select
              value={docType}
              onChange={(e) => setDocType(e.target.value as DocumentType)}
            >
              {DOC_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </Select>
          </div>
          <div>
            <FieldLabel>Catatan</FieldLabel>
            <Textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Catatan kelengkapan dokumen..."
            />
          </div>
          <div className="flex justify-end gap-2 pt-2 border-t border-[#E2E7EE]">
            <Button variant="outline" onClick={() => setUploadOpen(false)}>
              Batal
            </Button>
            <Button type="submit">Simpan Dokumen</Button>
          </div>
        </form>
      </Dialog>

      {/* Preview Metadata Modal */}
      <Dialog
        open={previewDoc !== null}
        onClose={() => setPreviewDoc(null)}
        title="Metadata Dokumen"
      >
        {previewDoc && (
          <div className="space-y-4 text-sm">
            <dl className="grid grid-cols-2 gap-3 text-xs">
              <div className="col-span-2">
                <dt className="text-slate-500">Nama File</dt>
                <dd className="mt-0.5 font-semibold text-slate-900">
                  {previewDoc.name}
                </dd>
              </div>
              <div>
                <dt className="text-slate-500">Tipe</dt>
                <dd className="mt-0.5 font-medium text-slate-800">
                  {previewDoc.type}
                </dd>
              </div>
              <div>
                <dt className="text-slate-500">Ukuran</dt>
                <dd className="mt-0.5 font-medium text-slate-800">
                  {previewDoc.fileSize}
                </dd>
              </div>
              <div>
                <dt className="text-slate-500">Tanggal Unggah</dt>
                <dd className="mt-0.5 font-medium text-slate-800">
                  {formatDateID(previewDoc.uploadDate)}
                </dd>
              </div>
              <div>
                <dt className="text-slate-500">Status Verifikasi</dt>
                <dd className="mt-0.5">
                  <StatusBadge status={previewDoc.verificationStatus} />
                </dd>
              </div>
              <div className="col-span-2">
                <dt className="text-slate-500">Catatan</dt>
                <dd className="mt-0.5 text-slate-700">
                  {previewDoc.notes || "Tidak ada catatan."}
                </dd>
              </div>
            </dl>
            <div className="flex justify-end gap-2 pt-2 border-t border-[#E2E7EE]">
              <Button
                variant="outline"
                onClick={() => handleDownloadSimulation(previewDoc)}
              >
                <Download className="h-3.5 w-3.5" />
                Unduh Ringkasan
              </Button>
              <Button onClick={() => setPreviewDoc(null)}>Tutup</Button>
            </div>
          </div>
        )}
      </Dialog>
    </div>
  );
}
