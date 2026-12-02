"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ChevronRight, FilePlus2, MapPin, Building2, Calendar } from "lucide-react";
import { useClaimFlow } from "@/hooks/useClaimFlowStore";
import {
  getPaymentRemaining,
  getPaymentStatus,
  getProjectFinancials,
} from "@/lib/calculations";
import { formatDateID, formatIDR, formatPercent } from "@/lib/formatters";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Button, EmptyState } from "@/components/ui/primitives";
import { cn } from "@/lib/utils";

type TabId = "overview" | "claims" | "documents" | "payments";

export default function ProjectDetailPage() {
  const params = useParams<{ id: string }>();
  const { state } = useClaimFlow();
  const [activeTab, setActiveTab] = useState<TabId>("overview");

  const project = state.projects.find((p) => p.id === params.id);

  if (!project) {
    return (
      <EmptyState
        title="Proyek tidak ditemukan"
        description="Data proyek yang Anda cari tidak tersedia atau telah dihapus."
        action={
          <Link href="/projects">
            <Button size="sm">Kembali ke Daftar Proyek</Button>
          </Link>
        }
      />
    );
  }

  const fin = getProjectFinancials(project, state);
  const projectClaims = state.claims.filter((c) => c.projectId === project.id);
  const projectDocs = state.documents.filter((d) => d.projectId === project.id);
  const projectPayments = state.payments.filter((p) => p.projectId === project.id);
  const projectRetention = state.retentions.find((r) => r.projectId === project.id);
  const projectActivities = state.activities.filter(
    (a) => a.projectId === project.id
  );
  const claimMap = new Map(projectClaims.map((c) => [c.id, c]));

  const tabs: { id: TabId; label: string; count?: number }[] = [
    { id: "overview", label: "Overview" },
    { id: "claims", label: "Claims", count: projectClaims.length },
    { id: "documents", label: "Documents", count: projectDocs.length },
    { id: "payments", label: "Payments", count: projectPayments.length },
  ];

  return (
    <div className="space-y-5">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-500">
        <Link href="/projects" className="hover:text-slate-900">
          Projects
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="font-medium text-slate-800">{project.code}</span>
      </nav>

      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-xl font-semibold tracking-tight text-slate-900">
              {project.name}
            </h1>
            <StatusBadge status={project.status} />
          </div>
          <div className="mt-1.5 flex flex-wrap items-center gap-4 text-xs text-slate-500">
            <span className="inline-flex items-center gap-1">
              <Building2 className="h-3.5 w-3.5" />
              {project.client}
            </span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5" />
              {project.location}
            </span>
            <span className="inline-flex items-center gap-1 tabular-nums">
              <Calendar className="h-3.5 w-3.5" />
              {formatDateID(project.startDate)} – {formatDateID(project.endDate)}
            </span>
          </div>
        </div>
        <Link href={`/claims/new?projectId=${project.id}`}>
          <Button size="sm">
            <FilePlus2 className="h-3.5 w-3.5" />
            Buat Progress Claim
          </Button>
        </Link>
      </div>

      {/* Financial Strip */}
      <div className="grid grid-cols-2 md:grid-cols-5 divide-y md:divide-y-0 md:divide-x divide-[#E2E7EE] rounded-lg border border-[#E2E7EE] bg-white">
        <div className="p-4">
          <p className="text-xs text-slate-500">Nilai Kontrak</p>
          <p className="mt-1 text-base font-semibold tabular-nums text-slate-900">
            {formatIDR(project.contractValue)}
          </p>
        </div>
        <div className="p-4">
          <p className="text-xs text-slate-500">Progres Kumulatif</p>
          <p className="mt-1 text-base font-semibold tabular-nums text-slate-900">
            {formatPercent(fin.progress)}
          </p>
          <div className="mt-1.5 h-1.5 w-full rounded-full bg-slate-200 overflow-hidden">
            <div
              className="h-full rounded-full bg-[#13263E]"
              style={{ width: `${fin.progress}%` }}
            />
          </div>
        </div>
        <div className="p-4">
          <p className="text-xs text-slate-500">Total Klaim</p>
          <p className="mt-1 text-base font-semibold tabular-nums text-slate-900">
            {formatIDR(fin.totalClaimed)}
          </p>
        </div>
        <div className="p-4">
          <p className="text-xs text-slate-500">Total Pembayaran Diterima</p>
          <p className="mt-1 text-base font-semibold tabular-nums text-emerald-700">
            {formatIDR(fin.totalPaid)}
          </p>
        </div>
        <div className="p-4">
          <p className="text-xs text-slate-500">Outstanding Amount</p>
          <p className="mt-1 text-base font-semibold tabular-nums text-amber-800">
            {formatIDR(fin.outstandingAmount)}
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-[#E2E7EE]">
        <div className="flex items-center gap-6" role="tablist">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "pb-2.5 text-sm font-medium border-b-2 transition-colors cursor-pointer",
                activeTab === tab.id
                  ? "border-[#13263E] text-[#13263E]"
                  : "border-transparent text-slate-500 hover:text-slate-800"
              )}
            >
              {tab.label}
              {tab.count !== undefined && (
                <span className="ml-1.5 rounded-full bg-slate-100 px-1.5 py-0.5 text-[11px] text-slate-600 tabular-nums">
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === "overview" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <section className="lg:col-span-7 rounded-lg border border-[#E2E7EE] bg-white p-5 space-y-4">
            <h2 className="text-sm font-semibold text-slate-900">
              Informasi Kontrak & Lingkup Pekerjaan
            </h2>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <dt className="text-xs text-slate-500">Nomor SPK / Kontrak</dt>
                <dd className="mt-0.5 font-medium text-slate-900">
                  {project.contractNumber}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Tipe Pekerjaan</dt>
                <dd className="mt-0.5 font-medium text-slate-900">{project.type}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Ketentuan Retensi</dt>
                <dd className="mt-0.5 font-medium text-slate-900">
                  {project.retentionRate}% (
                  {projectRetention
                    ? formatIDR(projectRetention.retentionAmount)
                    : formatIDR((project.contractValue * project.retentionRate) / 100)}
                  )
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Status Retensi</dt>
                <dd className="mt-0.5">
                  {projectRetention ? (
                    <StatusBadge status={projectRetention.status} />
                  ) : (
                    <span className="text-xs text-slate-500">-</span>
                  )}
                </dd>
              </div>
            </dl>
            <div className="border-t border-[#E2E7EE] pt-4">
              <p className="text-xs text-slate-500">Deskripsi Lingkup</p>
              <p className="mt-1 text-sm text-slate-700 leading-relaxed">
                {project.description || "Tidak ada catatan lingkup pekerjaan."}
              </p>
            </div>
          </section>

          <section className="lg:col-span-5 rounded-lg border border-[#E2E7EE] bg-white p-5">
            <h2 className="text-sm font-semibold text-slate-900 mb-3">
              Timeline Aktivitas Proyek
            </h2>
            {projectActivities.length === 0 ? (
              <p className="text-xs text-slate-500">Belum ada aktivitas tercatat.</p>
            ) : (
              <ol className="space-y-3 border-l border-[#E2E7EE] pl-4">
                {projectActivities.map((act) => (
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
      )}

      {activeTab === "claims" && (
        <div className="rounded-lg border border-[#E2E7EE] bg-white overflow-hidden">
          {projectClaims.length === 0 ? (
            <div className="p-6">
              <EmptyState
                title="Belum ada progress claim"
                description="Buat pengajuan progress claim pertama untuk proyek ini."
                action={
                  <Link href={`/claims/new?projectId=${project.id}`}>
                    <Button size="sm">Buat Progress Claim</Button>
                  </Link>
                }
              />
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#E2E7EE] bg-slate-50/70 text-xs font-medium text-slate-500">
                    <th className="px-4 py-2.5">No. Klaim</th>
                    <th className="px-4 py-2.5">Periode</th>
                    <th className="px-4 py-2.5 text-right">Progres</th>
                    <th className="px-4 py-2.5 text-right">Nilai Klaim</th>
                    <th className="px-4 py-2.5">Jatuh Tempo</th>
                    <th className="px-4 py-2.5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E7EE] text-sm">
                  {projectClaims.map((claim) => (
                    <tr key={claim.id} className="hover:bg-slate-50/80">
                      <td className="px-4 py-3 font-medium">
                        <Link
                          href={`/claims/${claim.id}`}
                          className="text-[#1E4E79] hover:underline tabular-nums"
                        >
                          {claim.claimNumber}
                        </Link>
                      </td>
                      <td className="px-4 py-3 text-slate-700">{claim.claimPeriod}</td>
                      <td className="px-4 py-3 text-right tabular-nums text-slate-700">
                        +{formatPercent(claim.currentProgress)} ({formatPercent(claim.totalProgress)})
                      </td>
                      <td className="px-4 py-3 text-right font-medium tabular-nums text-slate-900">
                        {formatIDR(claim.currentClaimAmount)}
                      </td>
                      <td className="px-4 py-3 text-xs text-slate-600 tabular-nums">
                        {formatDateID(claim.dueDate)}
                      </td>
                      <td className="px-4 py-3">
                        <StatusBadge status={claim.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {activeTab === "documents" && (
        <div className="rounded-lg border border-[#E2E7EE] bg-white overflow-hidden">
          {projectDocs.length === 0 ? (
            <div className="p-6">
              <EmptyState
                title="Belum ada dokumen pendukung"
                description="Unggah dokumen pendukung di menu Documents atau saat mengajukan progress claim."
                action={
                  <Link href="/documents">
                    <Button size="sm">Buka Documents</Button>
                  </Link>
                }
              />
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#E2E7EE] bg-slate-50/70 text-xs font-medium text-slate-500">
                    <th className="px-4 py-2.5">Nama Dokumen</th>
                    <th className="px-4 py-2.5">Tipe</th>
                    <th className="px-4 py-2.5">Terkait Klaim</th>
                    <th className="px-4 py-2.5">Tgl Unggah</th>
                    <th className="px-4 py-2.5">Verifikasi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E7EE] text-sm">
                  {projectDocs.map((doc) => (
                    <tr key={doc.id} className="hover:bg-slate-50/80">
                      <td className="px-4 py-3 font-medium text-slate-900">
                        {doc.name}
                        <span className="ml-2 text-xs font-normal text-slate-400">
                          {doc.fileSize}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-slate-600">{doc.type}</td>
                      <td className="px-4 py-3 text-xs">
                        {doc.claimId ? (
                          <Link
                            href={`/claims/${doc.claimId}`}
                            className="text-[#1E4E79] hover:underline tabular-nums"
                          >
                            {claimMap.get(doc.claimId)?.claimNumber ?? doc.claimId}
                          </Link>
                        ) : (
                          <span className="text-slate-400">Umum proyek</span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-xs text-slate-500 tabular-nums">
                        {formatDateID(doc.uploadDate)}
                      </td>
                      <td className="px-4 py-3">
                        <StatusBadge status={doc.verificationStatus} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {activeTab === "payments" && (
        <div className="rounded-lg border border-[#E2E7EE] bg-white overflow-hidden">
          {projectPayments.length === 0 ? (
            <div className="p-6">
              <EmptyState
                title="Belum ada catatan pembayaran"
                description="Tagihan pembayaran akan muncul setelah progress claim disetujui."
              />
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#E2E7EE] bg-slate-50/70 text-xs font-medium text-slate-500">
                    <th className="px-4 py-2.5">Referensi</th>
                    <th className="px-4 py-2.5">No. Invoice</th>
                    <th className="px-4 py-2.5 text-right">Nilai Invoice</th>
                    <th className="px-4 py-2.5 text-right">Sudah Dibayar</th>
                    <th className="px-4 py-2.5 text-right">Sisa</th>
                    <th className="px-4 py-2.5">Jatuh Tempo</th>
                    <th className="px-4 py-2.5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E7EE] text-sm">
                  {projectPayments.map((pay) => {
                    const status = getPaymentStatus(pay);
                    const remaining = getPaymentRemaining(pay);
                    return (
                      <tr key={pay.id} className="hover:bg-slate-50/80">
                        <td className="px-4 py-3 font-medium tabular-nums text-slate-900">
                          {pay.paymentReference}
                        </td>
                        <td className="px-4 py-3 text-slate-700 tabular-nums">
                          {pay.invoiceNumber}
                        </td>
                        <td className="px-4 py-3 text-right tabular-nums text-slate-900">
                          {formatIDR(pay.invoiceAmount)}
                        </td>
                        <td className="px-4 py-3 text-right tabular-nums text-emerald-700 font-medium">
                          {formatIDR(pay.paidAmount)}
                        </td>
                        <td className="px-4 py-3 text-right tabular-nums text-amber-800 font-medium">
                          {formatIDR(remaining)}
                        </td>
                        <td className="px-4 py-3 text-xs text-slate-600 tabular-nums">
                          {formatDateID(pay.dueDate)}
                        </td>
                        <td className="px-4 py-3">
                          <StatusBadge status={status} />
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
