"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  Clock,
  Plus,
  ChevronRight,
  FilePlus2,
  X,
} from "lucide-react";
import { useClaimFlow } from "@/hooks/useClaimFlowStore";
import {
  getDashboardMetrics,
  getProjectFinancials,
} from "@/lib/calculations";
import {
  formatDateID,
  formatIDR,
  formatIDRCompact,
  formatPercent,
} from "@/lib/formatters";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Button } from "@/components/ui/primitives";
import { FinancialChart } from "@/components/dashboard/FinancialChart";

const GUIDE_STORAGE_KEY = "claimflow_demo_guide_dismissed_v1";

export default function DashboardPage() {
  const { state } = useClaimFlow();
  const [showGuide, setShowGuide] = useState(true);

  useEffect(() => {
    try {
      if (window.localStorage.getItem(GUIDE_STORAGE_KEY) === "1") {
        setShowGuide(false);
      }
    } catch {
      // ignore storage access errors
    }
  }, []);

  const dismissGuide = () => {
    setShowGuide(false);
    try {
      window.localStorage.setItem(GUIDE_STORAGE_KEY, "1");
    } catch {
      // ignore storage access errors
    }
  };

  const metrics = getDashboardMetrics(state);

  const projectMap = new Map(state.projects.map((p) => [p.id, p]));
  const claimMap = new Map(state.claims.map((c) => [c.id, c]));

  const recentClaims = [...state.claims].slice(0, 6);
  const activeProjects = state.projects.filter((p) => p.status === "Active");

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-slate-900">
            Overview Administrasi Proyek
          </h1>
          <p className="mt-0.5 text-sm text-slate-500">
            Ringkasan kontrak, pengajuan progress claim, pembayaran tertunda, dan retensi aktif.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link href="/projects">
            <Button variant="outline" size="sm">
              <Plus className="h-3.5 w-3.5" />
              Kelola Proyek
            </Button>
          </Link>
          <Link href="/claims/new">
            <Button size="sm">
              <FilePlus2 className="h-3.5 w-3.5" />
              Buat Progress Claim
            </Button>
          </Link>
        </div>
      </div>

      {/* Dismissible 3-Step Demo Guide Strip */}
      {showGuide && (
        <section
          aria-label="Panduan cepat mencoba demo"
          className="rounded-lg border border-[#18A999]/35 bg-white px-4 py-3.5"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-2 flex-1">
              <p className="text-xs font-semibold text-[#172B3D]">
                Panduan Cepat Demo (3 Langkah)
              </p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 text-xs">
                <Link
                  href="/projects/proj-1"
                  className="flex items-center justify-between rounded border border-[#E2E7EE] bg-[#F5F7FA] px-3 py-2 text-[#172B3D] hover:border-[#18A999] transition-colors"
                >
                  <span>
                    <strong className="text-[#18A999] mr-1">1.</strong>
                    Lihat detail proyek & progres
                  </span>
                  <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                </Link>
                <Link
                  href="/claims/new?projectId=proj-1"
                  className="flex items-center justify-between rounded border border-[#E2E7EE] bg-[#F5F7FA] px-3 py-2 text-[#172B3D] hover:border-[#18A999] transition-colors"
                >
                  <span>
                    <strong className="text-[#18A999] mr-1">2.</strong>
                    Buat Progress Claim baru
                  </span>
                  <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                </Link>
                <Link
                  href="/payments"
                  className="flex items-center justify-between rounded border border-[#E2E7EE] bg-[#F5F7FA] px-3 py-2 text-[#172B3D] hover:border-[#18A999] transition-colors"
                >
                  <span>
                    <strong className="text-[#18A999] mr-1">3.</strong>
                    Catat pembayaran parsial
                  </span>
                  <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                </Link>
              </div>
            </div>
            <button
              type="button"
              onClick={dismissGuide}
              aria-label="Tutup panduan demo"
              className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </section>
      )}

      {/* 6-Column Financial Ledger Strip */}
      <section
        aria-label="Ringkasan metrik utama"
        className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 divide-y md:divide-y-0 md:divide-x divide-[#E2E7EE] rounded-lg border border-[#E2E7EE] bg-white"
      >
        <div className="p-4">
          <p className="text-xs font-medium text-slate-500">Proyek Aktif</p>
          <p className="mt-1.5 text-xl font-semibold tabular-nums text-slate-900">
            {metrics.activeProjectCount}
            <span className="ml-1 text-xs font-normal text-slate-400">
              / {metrics.totalProjectCount} total
            </span>
          </p>
        </div>

        <div className="p-4">
          <p className="text-xs font-medium text-slate-500">Total Nilai Kontrak</p>
          <p
            className="mt-1.5 text-xl font-semibold tabular-nums text-slate-900"
            title={formatIDR(metrics.totalContractValue)}
          >
            {formatIDRCompact(metrics.totalContractValue)}
          </p>
          <p className="mt-0.5 text-[11px] tabular-nums text-slate-400">
            {formatIDR(metrics.totalContractValue)}
          </p>
        </div>

        <div className="p-4">
          <p className="text-xs font-medium text-slate-500">Outstanding Claims</p>
          <p
            className="mt-1.5 text-xl font-semibold tabular-nums text-amber-800"
            title={formatIDR(metrics.outstandingClaimsAmount)}
          >
            {formatIDRCompact(metrics.outstandingClaimsAmount)}
          </p>
          <p className="mt-0.5 text-[11px] text-slate-400">
            Diajukan, belum diterima
          </p>
        </div>

        <div className="p-4">
          <p className="text-xs font-medium text-slate-500">Pending Approval</p>
          <p className="mt-1.5 text-xl font-semibold tabular-nums text-blue-800">
            {metrics.pendingApprovalCount} klaim
          </p>
          <p className="mt-0.5 text-[11px] tabular-nums text-slate-400">
            {formatIDRCompact(metrics.pendingApprovalAmount)}
          </p>
        </div>

        <div className="p-4">
          <p className="text-xs font-medium text-slate-500">Overdue Payments</p>
          <p className="mt-1.5 text-xl font-semibold tabular-nums text-red-700">
            {formatIDRCompact(metrics.overdueAmount)}
          </p>
          <p className="mt-0.5 text-[11px] text-red-600/80">
            {metrics.overdueCount} tagihan lewat tempo
          </p>
        </div>

        <div className="p-4">
          <p className="text-xs font-medium text-slate-500">Total Retensi Ditahan</p>
          <p className="mt-1.5 text-xl font-semibold tabular-nums text-slate-900">
            {formatIDRCompact(metrics.totalRetentionHeld)}
          </p>
          <p className="mt-0.5 text-[11px] text-slate-400">
            Sesuai ketentuan kontrak
          </p>
        </div>
      </section>

      {/* Financial Overview + Payment Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <section className="lg:col-span-7 rounded-lg border border-[#E2E7EE] bg-white p-5">
          <div className="flex items-start justify-between gap-2 mb-4">
            <div>
              <h2 className="text-sm font-semibold text-slate-900">
                Ringkasan Nilai Klaim & Pembayaran
              </h2>
              <p className="text-xs text-slate-500">
                Perbandingan total klaim diajukan, disetujui, dibayar, dan sisa belum dibayar.
              </p>
            </div>
            <Link
              href="/reports"
              className="text-xs font-medium text-[#1E4E79] hover:underline"
            >
              Lihat laporan
            </Link>
          </div>
          <FinancialChart
            submitted={metrics.totalSubmittedAmount}
            approved={metrics.totalApprovedAmount}
            paid={metrics.totalPaidAmount}
            unpaid={metrics.outstandingClaimsAmount}
          />
        </section>

        <section className="lg:col-span-5 rounded-lg border border-[#E2E7EE] bg-white flex flex-col">
          <div className="flex items-center justify-between border-b border-[#E2E7EE] px-5 py-3.5">
            <div>
              <h2 className="text-sm font-semibold text-slate-900">
                Payment Alerts
              </h2>
              <p className="text-xs text-slate-500">
                Jatuh tempo terlewat, mendekati tempo, atau belum terkonfirmasi.
              </p>
            </div>
            <Link
              href="/payments"
              className="text-xs font-medium text-[#1E4E79] hover:underline"
            >
              Semua
            </Link>
          </div>

          <div className="divide-y divide-[#E2E7EE] flex-1">
            {metrics.paymentAlerts.length === 0 ? (
              <div className="p-6 text-center text-xs text-slate-500">
                Tidak ada peringatan pembayaran saat ini.
              </div>
            ) : (
              metrics.paymentAlerts.slice(0, 5).map((alert) => {
                const proj = projectMap.get(alert.payment.projectId);
                const claim = claimMap.get(alert.payment.claimId);
                return (
                  <Link
                    key={alert.payment.id}
                    href={`/claims/${alert.payment.claimId}`}
                    className="flex items-start justify-between gap-3 px-5 py-3 hover:bg-slate-50 transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        {alert.isOverdue ? (
                          <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-red-600" />
                        ) : (
                          <Clock className="h-3.5 w-3.5 shrink-0 text-amber-600" />
                        )}
                        <p className="truncate text-xs font-semibold text-slate-900">
                          {proj?.name ?? alert.payment.projectId}
                        </p>
                      </div>
                      <p className="mt-0.5 text-[11px] text-slate-500">
                        {claim?.claimNumber} · Tempo {formatDateID(alert.payment.dueDate)}
                        {alert.isUnconfirmed ? " · Tanggal bayar belum terkonfirmasi" : ""}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-xs font-semibold tabular-nums text-slate-900">
                        {formatIDR(alert.remaining)}
                      </p>
                      <StatusBadge status={alert.status} className="mt-1" />
                    </div>
                  </Link>
                );
              })
            )}
          </div>
        </section>
      </div>

      {/* Recent Claims Table */}
      <section className="rounded-lg border border-[#E2E7EE] bg-white overflow-hidden">
        <div className="flex items-center justify-between border-b border-[#E2E7EE] px-5 py-3.5">
          <div>
            <h2 className="text-sm font-semibold text-slate-900">
              Progress Claims Terbaru
            </h2>
            <p className="text-xs text-slate-500">
              Daftar pengajuan termin terbaru lintas proyek aktif.
            </p>
          </div>
          <Link
            href="/claims"
            className="inline-flex items-center gap-1 text-xs font-medium text-[#1E4E79] hover:underline"
          >
            Lihat semua klaim
            <ChevronRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E2E7EE] bg-slate-50/70 text-xs font-medium text-slate-500">
                <th className="px-5 py-2.5">No. Klaim</th>
                <th className="px-4 py-2.5">Proyek</th>
                <th className="px-4 py-2.5">Periode</th>
                <th className="px-4 py-2.5 text-right">Nilai Klaim</th>
                <th className="px-4 py-2.5">Tgl Pengajuan</th>
                <th className="px-5 py-2.5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E7EE] text-sm">
              {recentClaims.map((claim) => {
                const proj = projectMap.get(claim.projectId);
                return (
                  <tr key={claim.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="px-5 py-3 font-medium">
                      <Link
                        href={`/claims/${claim.id}`}
                        className="text-[#1E4E79] hover:underline tabular-nums"
                      >
                        {claim.claimNumber}
                      </Link>
                    </td>
                    <td className="px-4 py-3 text-slate-800 max-w-[260px] truncate">
                      {proj?.name ?? claim.projectId}
                    </td>
                    <td className="px-4 py-3 text-slate-600">{claim.claimPeriod}</td>
                    <td className="px-4 py-3 text-right font-medium tabular-nums text-slate-900">
                      {formatIDR(claim.currentClaimAmount)}
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-500 tabular-nums">
                      {claim.submissionDate
                        ? formatDateID(claim.submissionDate)
                        : "Belum diajukan"}
                    </td>
                    <td className="px-5 py-3">
                      <StatusBadge status={claim.status} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Active Projects Summary */}
      <section className="rounded-lg border border-[#E2E7EE] bg-white overflow-hidden">
        <div className="flex items-center justify-between border-b border-[#E2E7EE] px-5 py-3.5">
          <div>
            <h2 className="text-sm font-semibold text-slate-900">
              Ringkasan Proyek Aktif
            </h2>
            <p className="text-xs text-slate-500">
              Progres pekerjaan, nilai kontrak, dan posisi pembayaran per proyek.
            </p>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-1 text-xs font-medium text-[#1E4E79] hover:underline"
          >
            Semua proyek
            <ChevronRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E2E7EE] bg-slate-50/70 text-xs font-medium text-slate-500">
                <th className="px-5 py-2.5">Proyek</th>
                <th className="px-4 py-2.5">Main Contractor</th>
                <th className="px-4 py-2.5 text-right">Nilai Kontrak</th>
                <th className="px-4 py-2.5">Progres</th>
                <th className="px-4 py-2.5 text-right">Outstanding</th>
                <th className="px-5 py-2.5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E7EE] text-sm">
              {activeProjects.map((proj) => {
                const fin = getProjectFinancials(proj, state);
                return (
                  <tr key={proj.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="px-5 py-3">
                      <Link
                        href={`/projects/${proj.id}`}
                        className="font-medium text-[#1E4E79] hover:underline"
                      >
                        {proj.name}
                      </Link>
                      <p className="text-xs text-slate-500">{proj.code}</p>
                    </td>
                    <td className="px-4 py-3 text-slate-600">{proj.client}</td>
                    <td className="px-4 py-3 text-right font-medium tabular-nums text-slate-900">
                      {formatIDR(proj.contractValue)}
                    </td>
                    <td className="px-4 py-3 w-44">
                      <div className="flex items-center gap-2">
                        <div className="h-1.5 flex-1 rounded-full bg-slate-200 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-[#13263E]"
                            style={{ width: `${fin.progress}%` }}
                          />
                        </div>
                        <span className="text-xs font-medium tabular-nums text-slate-700 w-9 text-right">
                          {formatPercent(fin.progress)}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-right tabular-nums text-slate-800">
                      {formatIDR(fin.outstandingAmount)}
                    </td>
                    <td className="px-5 py-3">
                      <StatusBadge status={proj.status} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
