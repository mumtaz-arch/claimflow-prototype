"use client";

import React, { useCallback, useMemo, useState } from "react";
import { Download } from "lucide-react";
import { useClaimFlow } from "@/hooks/useClaimFlowStore";
import {
  getPaymentRemaining,
  getPaymentStatus,
  getProjectFinancials,
} from "@/lib/calculations";
import {
  buildCSV,
  formatDateID,
  formatIDR,
  formatPercent,
} from "@/lib/formatters";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Button, Input, Select } from "@/components/ui/primitives";
import { cn } from "@/lib/utils";

type ReportTab = "projects" | "claims" | "outstanding" | "retention";

export default function ReportsPage() {
  const { state, pushToast } = useClaimFlow();
  const [tab, setTab] = useState<ReportTab>("projects");
  const [projectFilter, setProjectFilter] = useState("ALL");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");

  const projectMap = useMemo(
    () => new Map(state.projects.map((p) => [p.id, p])),
    [state.projects]
  );
  const claimMap = useMemo(
    () => new Map(state.claims.map((c) => [c.id, c])),
    [state.claims]
  );

  const inDateRange = useCallback(
    (isoDate?: string) => {
      if (!isoDate) return !dateFrom && !dateTo;
      if (dateFrom && isoDate < dateFrom) return false;
      if (dateTo && isoDate > dateTo) return false;
      return true;
    },
    [dateFrom, dateTo]
  );

  const projectRows = useMemo(() => {
    return state.projects
      .filter((p) => {
        if (projectFilter !== "ALL" && p.id !== projectFilter) return false;
        if (statusFilter !== "ALL" && p.status !== statusFilter) return false;
        return inDateRange(p.startDate);
      })
      .map((p) => ({ project: p, fin: getProjectFinancials(p, state) }));
  }, [state, projectFilter, statusFilter, inDateRange]);

  const claimRows = useMemo(() => {
    return state.claims.filter((c) => {
      if (projectFilter !== "ALL" && c.projectId !== projectFilter) return false;
      if (statusFilter !== "ALL" && c.status !== statusFilter) return false;
      return inDateRange(c.submissionDate || c.dueDate);
    });
  }, [state.claims, projectFilter, statusFilter, inDateRange]);

  const outstandingRows = useMemo(() => {
    return state.payments
      .map((p) => ({
        payment: p,
        status: getPaymentStatus(p),
        remaining: getPaymentRemaining(p),
      }))
      .filter((r) => {
        if (r.remaining <= 0) return false;
        if (projectFilter !== "ALL" && r.payment.projectId !== projectFilter)
          return false;
        if (statusFilter !== "ALL" && r.status !== statusFilter) return false;
        return inDateRange(r.payment.dueDate);
      });
  }, [state.payments, projectFilter, statusFilter, inDateRange]);

  const retentionRows = useMemo(() => {
    return state.retentions.filter((r) => {
      if (projectFilter !== "ALL" && r.projectId !== projectFilter) return false;
      if (statusFilter !== "ALL" && r.status !== statusFilter) return false;
      return inDateRange(r.expectedReleaseDate);
    });
  }, [state.retentions, projectFilter, statusFilter, inDateRange]);

  const handleExportCSV = () => {
    let csv = "";
    const filename = `claimflow-${tab}-report.csv`;

    if (tab === "projects") {
      csv = buildCSV(
        [
          "Project Code",
          "Project Name",
          "Client",
          "Contract Value (IDR)",
          "Progress (%)",
          "Total Claimed (IDR)",
          "Total Paid (IDR)",
          "Outstanding (IDR)",
          "Status",
        ],
        projectRows.map(({ project, fin }) => [
          project.code,
          project.name,
          project.client,
          project.contractValue,
          fin.progress,
          fin.totalClaimed,
          fin.totalPaid,
          fin.outstandingAmount,
          project.status,
        ])
      );
    } else if (tab === "claims") {
      csv = buildCSV(
        [
          "Claim Number",
          "Project",
          "Period",
          "Type",
          "Current Progress (%)",
          "Total Progress (%)",
          "Claim Amount (IDR)",
          "Submission Date",
          "Due Date",
          "Status",
        ],
        claimRows.map((c) => [
          c.claimNumber,
          projectMap.get(c.projectId)?.name ?? c.projectId,
          c.claimPeriod,
          c.claimType,
          c.currentProgress,
          c.totalProgress,
          c.currentClaimAmount,
          c.submissionDate,
          c.dueDate,
          c.status,
        ])
      );
    } else if (tab === "outstanding") {
      csv = buildCSV(
        [
          "Payment Reference",
          "Invoice Number",
          "Project",
          "Claim Number",
          "Invoice Amount (IDR)",
          "Paid Amount (IDR)",
          "Remaining (IDR)",
          "Due Date",
          "Status",
        ],
        outstandingRows.map(({ payment, status, remaining }) => [
          payment.paymentReference,
          payment.invoiceNumber,
          projectMap.get(payment.projectId)?.name ?? payment.projectId,
          claimMap.get(payment.claimId)?.claimNumber ?? payment.claimId,
          payment.invoiceAmount,
          payment.paidAmount,
          remaining,
          payment.dueDate,
          status,
        ])
      );
    } else {
      csv = buildCSV(
        [
          "Project",
          "Contract Value (IDR)",
          "Retention Rate (%)",
          "Retention Amount (IDR)",
          "Release Condition",
          "Expected Release Date",
          "Status",
        ],
        retentionRows.map((r) => [
          projectMap.get(r.projectId)?.name ?? r.projectId,
          projectMap.get(r.projectId)?.contractValue ?? 0,
          r.retentionRate,
          r.retentionAmount,
          r.releaseCondition,
          r.expectedReleaseDate,
          r.status,
        ])
      );
    }

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
    pushToast("Laporan CSV berhasil diekspor", "success", filename);
  };

  const statusOptions: Record<ReportTab, string[]> = {
    projects: ["Active", "On Hold", "Completed"],
    claims: [
      "Draft",
      "Submitted",
      "Under Review",
      "Revision Required",
      "Approved",
      "Rejected",
      "Paid",
    ],
    outstanding: ["Unpaid", "Partially Paid", "Overdue"],
    retention: ["Held", "Approaching Release", "Eligible for Release", "Released"],
  };

  const tabs: { id: ReportTab; label: string }[] = [
    { id: "projects", label: "Project Summary" },
    { id: "claims", label: "Claim Summary" },
    { id: "outstanding", label: "Outstanding Payments" },
    { id: "retention", label: "Retention Summary" },
  ];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-slate-900">
            Reports
          </h1>
          <p className="mt-0.5 text-sm text-slate-500">
            Ringkasan administrasi proyek, klaim, tagihan tertunda, dan retensi dengan ekspor CSV.
          </p>
        </div>
        <Button size="sm" onClick={handleExportCSV}>
          <Download className="h-3.5 w-3.5" />
          Export CSV
        </Button>
      </div>

      {/* Tabs */}
      <div className="border-b border-[#E2E7EE]">
        <div className="flex flex-wrap items-center gap-6" role="tablist">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => {
                setTab(t.id);
                setStatusFilter("ALL");
              }}
              className={cn(
                "pb-2.5 text-sm font-medium border-b-2 transition-colors cursor-pointer",
                tab === t.id
                  ? "border-[#13263E] text-[#13263E]"
                  : "border-transparent text-slate-500 hover:text-slate-800"
              )}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-end gap-3 rounded-lg border border-[#E2E7EE] bg-white p-3.5">
        <div className="w-56">
          <label className="mb-1 block text-[11px] font-medium text-slate-500">
            Proyek
          </label>
          <Select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
          >
            <option value="ALL">Semua Proyek</option>
            {state.projects.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </Select>
        </div>
        <div className="w-44">
          <label className="mb-1 block text-[11px] font-medium text-slate-500">
            Status
          </label>
          <Select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="ALL">Semua Status</option>
            {statusOptions[tab].map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </Select>
        </div>
        <div className="w-40">
          <label className="mb-1 block text-[11px] font-medium text-slate-500">
            Dari Tanggal
          </label>
          <Input
            type="date"
            value={dateFrom}
            onChange={(e) => setDateFrom(e.target.value)}
          />
        </div>
        <div className="w-40">
          <label className="mb-1 block text-[11px] font-medium text-slate-500">
            Sampai Tanggal
          </label>
          <Input
            type="date"
            value={dateTo}
            onChange={(e) => setDateTo(e.target.value)}
          />
        </div>
        {(projectFilter !== "ALL" || statusFilter !== "ALL" || dateFrom || dateTo) && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setProjectFilter("ALL");
              setStatusFilter("ALL");
              setDateFrom("");
              setDateTo("");
            }}
          >
            Reset Filter
          </Button>
        )}
      </div>

      {/* Report Tables */}
      <div className="rounded-lg border border-[#E2E7EE] bg-white overflow-hidden">
        <div className="overflow-x-auto">
          {tab === "projects" && (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E2E7EE] bg-slate-50/70 text-xs font-medium text-slate-500">
                  <th className="px-4 py-2.5">Kode</th>
                  <th className="px-4 py-2.5">Proyek</th>
                  <th className="px-4 py-2.5 text-right">Nilai Kontrak</th>
                  <th className="px-4 py-2.5 text-right">Progres</th>
                  <th className="px-4 py-2.5 text-right">Total Klaim</th>
                  <th className="px-4 py-2.5 text-right">Total Dibayar</th>
                  <th className="px-4 py-2.5 text-right">Outstanding</th>
                  <th className="px-4 py-2.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E7EE] text-sm">
                {projectRows.map(({ project, fin }) => (
                  <tr key={project.id}>
                    <td className="px-4 py-3 text-xs text-slate-500 tabular-nums">
                      {project.code}
                    </td>
                    <td className="px-4 py-3 font-medium text-slate-900">
                      {project.name}
                    </td>
                    <td className="px-4 py-3 text-right tabular-nums">
                      {formatIDR(project.contractValue)}
                    </td>
                    <td className="px-4 py-3 text-right tabular-nums">
                      {formatPercent(fin.progress)}
                    </td>
                    <td className="px-4 py-3 text-right tabular-nums">
                      {formatIDR(fin.totalClaimed)}
                    </td>
                    <td className="px-4 py-3 text-right tabular-nums text-emerald-700">
                      {formatIDR(fin.totalPaid)}
                    </td>
                    <td className="px-4 py-3 text-right tabular-nums text-amber-800 font-medium">
                      {formatIDR(fin.outstandingAmount)}
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={project.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {tab === "claims" && (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E2E7EE] bg-slate-50/70 text-xs font-medium text-slate-500">
                  <th className="px-4 py-2.5">No. Klaim</th>
                  <th className="px-4 py-2.5">Proyek</th>
                  <th className="px-4 py-2.5">Periode</th>
                  <th className="px-4 py-2.5 text-right">Progres</th>
                  <th className="px-4 py-2.5 text-right">Nilai Klaim</th>
                  <th className="px-4 py-2.5">Jatuh Tempo</th>
                  <th className="px-4 py-2.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E7EE] text-sm">
                {claimRows.map((c) => (
                  <tr key={c.id}>
                    <td className="px-4 py-3 font-medium tabular-nums text-slate-900">
                      {c.claimNumber}
                    </td>
                    <td className="px-4 py-3 text-slate-800">
                      {projectMap.get(c.projectId)?.name ?? c.projectId}
                    </td>
                    <td className="px-4 py-3 text-slate-600">{c.claimPeriod}</td>
                    <td className="px-4 py-3 text-right tabular-nums">
                      {formatPercent(c.totalProgress)}
                    </td>
                    <td className="px-4 py-3 text-right font-medium tabular-nums">
                      {formatIDR(c.currentClaimAmount)}
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-600 tabular-nums">
                      {formatDateID(c.dueDate)}
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={c.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {tab === "outstanding" && (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E2E7EE] bg-slate-50/70 text-xs font-medium text-slate-500">
                  <th className="px-4 py-2.5">Invoice</th>
                  <th className="px-4 py-2.5">Proyek</th>
                  <th className="px-4 py-2.5 text-right">Nilai Invoice</th>
                  <th className="px-4 py-2.5 text-right">Sudah Dibayar</th>
                  <th className="px-4 py-2.5 text-right">Sisa Outstanding</th>
                  <th className="px-4 py-2.5">Jatuh Tempo</th>
                  <th className="px-4 py-2.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E7EE] text-sm">
                {outstandingRows.map(({ payment, status, remaining }) => (
                  <tr key={payment.id}>
                    <td className="px-4 py-3 font-medium tabular-nums text-slate-900">
                      {payment.invoiceNumber}
                    </td>
                    <td className="px-4 py-3 text-slate-800">
                      {projectMap.get(payment.projectId)?.name ?? payment.projectId}
                    </td>
                    <td className="px-4 py-3 text-right tabular-nums">
                      {formatIDR(payment.invoiceAmount)}
                    </td>
                    <td className="px-4 py-3 text-right tabular-nums text-emerald-700">
                      {formatIDR(payment.paidAmount)}
                    </td>
                    <td className="px-4 py-3 text-right tabular-nums font-semibold text-amber-800">
                      {formatIDR(remaining)}
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-600 tabular-nums">
                      {formatDateID(payment.dueDate)}
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {tab === "retention" && (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E2E7EE] bg-slate-50/70 text-xs font-medium text-slate-500">
                  <th className="px-4 py-2.5">Proyek</th>
                  <th className="px-4 py-2.5 text-right">Rate</th>
                  <th className="px-4 py-2.5 text-right">Nilai Retensi</th>
                  <th className="px-4 py-2.5">Syarat Pelepasan</th>
                  <th className="px-4 py-2.5">Estimasi Rilis</th>
                  <th className="px-4 py-2.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E7EE] text-sm">
                {retentionRows.map((r) => (
                  <tr key={r.id}>
                    <td className="px-4 py-3 font-medium text-slate-900">
                      {projectMap.get(r.projectId)?.name ?? r.projectId}
                    </td>
                    <td className="px-4 py-3 text-right tabular-nums">
                      {formatPercent(r.retentionRate)}
                    </td>
                    <td className="px-4 py-3 text-right font-semibold tabular-nums">
                      {formatIDR(r.retentionAmount)}
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-600">
                      {r.releaseCondition}
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-600 tabular-nums">
                      {formatDateID(r.expectedReleaseDate)}
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={r.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
