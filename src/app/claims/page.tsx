"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { FilePlus2, Search, ArrowUpDown } from "lucide-react";
import { useClaimFlow } from "@/hooks/useClaimFlowStore";
import { formatDateID, formatIDR, formatPercent } from "@/lib/formatters";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Button, EmptyState, Input, Select } from "@/components/ui/primitives";
import type { ClaimStatus } from "@/types";

const CLAIM_STATUSES: ClaimStatus[] = [
  "Draft",
  "Submitted",
  "Under Review",
  "Revision Required",
  "Approved",
  "Rejected",
  "Paid",
];

type SortKey = "claimNumber" | "currentClaimAmount" | "dueDate";

export default function ClaimsPage() {
  const { state } = useClaimFlow();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<ClaimStatus | "ALL">("ALL");
  const [projectFilter, setProjectFilter] = useState<string>("ALL");
  const [sortBy, setSortBy] = useState<SortKey>("claimNumber");
  const [sortAsc, setSortAsc] = useState(false);

  const projectMap = useMemo(
    () => new Map(state.projects.map((p) => [p.id, p])),
    [state.projects]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return state.claims
      .filter((claim) => {
        if (statusFilter !== "ALL" && claim.status !== statusFilter) return false;
        if (projectFilter !== "ALL" && claim.projectId !== projectFilter) return false;
        if (!q) return true;
        const proj = projectMap.get(claim.projectId);
        return (
          claim.claimNumber.toLowerCase().includes(q) ||
          claim.claimPeriod.toLowerCase().includes(q) ||
          (proj?.name.toLowerCase().includes(q) ?? false)
        );
      })
      .sort((a, b) => {
        let cmp = 0;
        if (sortBy === "currentClaimAmount") {
          cmp = a.currentClaimAmount - b.currentClaimAmount;
        } else if (sortBy === "dueDate") {
          cmp = a.dueDate.localeCompare(b.dueDate);
        } else {
          cmp = a.claimNumber.localeCompare(b.claimNumber);
        }
        return sortAsc ? cmp : -cmp;
      });
  }, [state.claims, search, statusFilter, projectFilter, sortBy, sortAsc, projectMap]);

  const toggleSort = (key: SortKey) => {
    if (sortBy === key) setSortAsc(!sortAsc);
    else {
      setSortBy(key);
      setSortAsc(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-slate-900">
            Progress Claims
          </h1>
          <p className="mt-0.5 text-sm text-slate-500">
            Pantau pengajuan termin, revisi dokumen, dan status persetujuan dari kontraktor utama.
          </p>
        </div>
        <Link href="/claims/new">
          <Button size="sm">
            <FilePlus2 className="h-3.5 w-3.5" />
            Buat Progress Claim
          </Button>
        </Link>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3 rounded-lg border border-[#E2E7EE] bg-white p-3.5">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari nomor klaim, periode, atau nama proyek..."
            className="pl-9"
          />
        </div>
        <div className="w-52">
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
        <div className="w-44">
          <Select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as ClaimStatus | "ALL")}
            aria-label="Filter status klaim"
          >
            <option value="ALL">Semua Status</option>
            {CLAIM_STATUSES.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </Select>
        </div>
      </div>

      {/* Claims Table */}
      {filtered.length === 0 ? (
        <EmptyState
          title="Tidak ada progress claim"
          description="Belum ada klaim yang cocok dengan filter saat ini."
          action={
            <Link href="/claims/new">
              <Button size="sm">Buat Progress Claim</Button>
            </Link>
          }
        />
      ) : (
        <div className="rounded-lg border border-[#E2E7EE] bg-white overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E2E7EE] bg-slate-50/70 text-xs font-medium text-slate-500">
                  <th className="px-4 py-2.5">
                    <button
                      type="button"
                      onClick={() => toggleSort("claimNumber")}
                      className="inline-flex items-center gap-1 hover:text-slate-900 cursor-pointer"
                    >
                      Claim Number
                      <ArrowUpDown className="h-3 w-3" />
                    </button>
                  </th>
                  <th className="px-4 py-2.5">Proyek</th>
                  <th className="px-4 py-2.5">Periode</th>
                  <th className="px-4 py-2.5">Tipe</th>
                  <th className="px-4 py-2.5 text-right">Progres</th>
                  <th className="px-4 py-2.5 text-right">
                    <button
                      type="button"
                      onClick={() => toggleSort("currentClaimAmount")}
                      className="inline-flex items-center gap-1 hover:text-slate-900 cursor-pointer"
                    >
                      Nilai Klaim
                      <ArrowUpDown className="h-3 w-3" />
                    </button>
                  </th>
                  <th className="px-4 py-2.5">Tgl Pengajuan</th>
                  <th className="px-4 py-2.5">
                    <button
                      type="button"
                      onClick={() => toggleSort("dueDate")}
                      className="inline-flex items-center gap-1 hover:text-slate-900 cursor-pointer"
                    >
                      Jatuh Tempo
                      <ArrowUpDown className="h-3 w-3" />
                    </button>
                  </th>
                  <th className="px-4 py-2.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E7EE] text-sm">
                {filtered.map((claim) => {
                  const proj = projectMap.get(claim.projectId);
                  return (
                    <tr key={claim.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="px-4 py-3 font-medium whitespace-nowrap">
                        <Link
                          href={`/claims/${claim.id}`}
                          className="text-[#1E4E79] hover:underline tabular-nums"
                        >
                          {claim.claimNumber}
                        </Link>
                      </td>
                      <td className="px-4 py-3 text-slate-800 max-w-[230px] truncate">
                        <Link
                          href={`/projects/${claim.projectId}`}
                          className="hover:underline"
                        >
                          {proj?.name ?? claim.projectId}
                        </Link>
                      </td>
                      <td className="px-4 py-3 text-slate-600 whitespace-nowrap">
                        {claim.claimPeriod}
                      </td>
                      <td className="px-4 py-3 text-xs text-slate-600 whitespace-nowrap">
                        {claim.claimType}
                      </td>
                      <td className="px-4 py-3 text-right text-xs tabular-nums text-slate-700 whitespace-nowrap">
                        +{formatPercent(claim.currentProgress)} ({formatPercent(claim.totalProgress)})
                      </td>
                      <td className="px-4 py-3 text-right font-medium tabular-nums text-slate-900 whitespace-nowrap">
                        {formatIDR(claim.currentClaimAmount)}
                      </td>
                      <td className="px-4 py-3 text-xs text-slate-500 tabular-nums whitespace-nowrap">
                        {claim.submissionDate
                          ? formatDateID(claim.submissionDate)
                          : "Belum diajukan"}
                      </td>
                      <td className="px-4 py-3 text-xs text-slate-600 tabular-nums whitespace-nowrap">
                        {formatDateID(claim.dueDate)}
                      </td>
                      <td className="px-4 py-3">
                        <StatusBadge status={claim.status} />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
