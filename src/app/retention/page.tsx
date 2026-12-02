"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Info } from "lucide-react";
import { useClaimFlow } from "@/hooks/useClaimFlowStore";
import { formatDateID, formatIDR, formatPercent } from "@/lib/formatters";
import { StatusBadge } from "@/components/shared/StatusBadge";
import {
  Button,
  Dialog,
  FieldLabel,
  Select,
  Textarea,
} from "@/components/ui/primitives";
import type { RetentionRecord, RetentionStatus } from "@/types";

const RETENTION_STATUSES: RetentionStatus[] = [
  "Held",
  "Approaching Release",
  "Eligible for Release",
  "Released",
];

export default function RetentionPage() {
  const { state, updateRetentionStatus } = useClaimFlow();
  const [statusFilter, setStatusFilter] = useState<RetentionStatus | "ALL">("ALL");
  const [editing, setEditing] = useState<RetentionRecord | null>(null);
  const [nextStatus, setNextStatus] = useState<RetentionStatus>("Held");
  const [notes, setNotes] = useState("");

  const projectMap = useMemo(
    () => new Map(state.projects.map((p) => [p.id, p])),
    [state.projects]
  );

  const filtered = useMemo(() => {
    return state.retentions.filter((r) =>
      statusFilter === "ALL" ? true : r.status === statusFilter
    );
  }, [state.retentions, statusFilter]);

  const totalHeld = state.retentions
    .filter((r) => r.status !== "Released")
    .reduce((s, r) => s + r.retentionAmount, 0);
  const totalEligible = state.retentions
    .filter((r) => r.status === "Eligible for Release")
    .reduce((s, r) => s + r.retentionAmount, 0);
  const totalReleased = state.retentions
    .filter((r) => r.status === "Released")
    .reduce((s, r) => s + r.retentionAmount, 0);

  const openEdit = (rec: RetentionRecord) => {
    setEditing(rec);
    setNextStatus(rec.status);
    setNotes(rec.notes ?? "");
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    updateRetentionStatus(editing.id, nextStatus, notes);
    setEditing(null);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-slate-900">
            Retention Tracking
          </h1>
          <p className="mt-0.5 text-sm text-slate-500">
            Pantau dana retensi yang ditahan, ketentuan pelepasan, dan jadwal jatuh tempo per proyek.
          </p>
        </div>
        <div className="w-48">
          <Select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as RetentionStatus | "ALL")}
            aria-label="Filter status retensi"
          >
            <option value="ALL">Semua Status</option>
            {RETENTION_STATUSES.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </Select>
        </div>
      </div>

      {/* Summary Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#E2E7EE] rounded-lg border border-[#E2E7EE] bg-white">
        <div className="p-4">
          <p className="text-xs text-slate-500">Total Retensi Masih Ditahan</p>
          <p className="mt-1 text-lg font-semibold tabular-nums text-slate-900">
            {formatIDR(totalHeld)}
          </p>
        </div>
        <div className="p-4">
          <p className="text-xs text-slate-500">Siap Diajukan Pelepasan (Eligible)</p>
          <p className="mt-1 text-lg font-semibold tabular-nums text-blue-800">
            {formatIDR(totalEligible)}
          </p>
        </div>
        <div className="p-4">
          <p className="text-xs text-slate-500">Sudah Dilepas (Released)</p>
          <p className="mt-1 text-lg font-semibold tabular-nums text-emerald-700">
            {formatIDR(totalReleased)}
          </p>
        </div>
      </div>

      <div className="flex items-start gap-2.5 rounded-lg border border-blue-200 bg-blue-50/70 px-4 py-3 text-xs text-blue-900">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" />
        <p>
          <strong>Ketentuan Per Proyek:</strong> Persentase retensi dan syarat pelepasan
          (masa pemeliharaan, BAST-1/2, FHO, atau uji fungsi) dicatat per proyek karena
          ketentuan kontrak berbeda di setiap pekerjaan.
        </p>
      </div>

      <div className="rounded-lg border border-[#E2E7EE] bg-white overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E2E7EE] bg-slate-50/70 text-xs font-medium text-slate-500">
                <th className="px-4 py-2.5">Proyek</th>
                <th className="px-4 py-2.5 text-right">Nilai Kontrak</th>
                <th className="px-4 py-2.5 text-right">Rate</th>
                <th className="px-4 py-2.5 text-right">Nilai Retensi</th>
                <th className="px-4 py-2.5">Syarat Pelepasan</th>
                <th className="px-4 py-2.5">Estimasi Rilis</th>
                <th className="px-4 py-2.5">Status</th>
                <th className="px-4 py-2.5 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E7EE] text-sm">
              {filtered.map((ret) => {
                const proj = projectMap.get(ret.projectId);
                return (
                  <tr key={ret.id} className="hover:bg-slate-50/80">
                    <td className="px-4 py-3">
                      <Link
                        href={`/projects/${ret.projectId}`}
                        className="font-medium text-[#1E4E79] hover:underline"
                      >
                        {proj?.name ?? ret.projectId}
                      </Link>
                      <p className="text-xs text-slate-500">{proj?.client}</p>
                    </td>
                    <td className="px-4 py-3 text-right tabular-nums text-slate-700 whitespace-nowrap">
                      {proj ? formatIDR(proj.contractValue) : "-"}
                    </td>
                    <td className="px-4 py-3 text-right tabular-nums text-slate-700 whitespace-nowrap">
                      {formatPercent(ret.retentionRate)}
                    </td>
                    <td className="px-4 py-3 text-right font-semibold tabular-nums text-slate-900 whitespace-nowrap">
                      {formatIDR(ret.retentionAmount)}
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-600 max-w-[240px]">
                      {ret.releaseCondition}
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-600 tabular-nums whitespace-nowrap">
                      {formatDateID(ret.expectedReleaseDate)}
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={ret.status} />
                    </td>
                    <td className="px-4 py-3 text-right whitespace-nowrap">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => openEdit(ret)}
                      >
                        Update Status
                      </Button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Update Retention Dialog */}
      <Dialog
        open={editing !== null}
        onClose={() => setEditing(null)}
        title="Perbarui Status Retensi"
        description={
          editing ? projectMap.get(editing.projectId)?.name : undefined
        }
      >
        <form onSubmit={handleSave} className="space-y-3.5">
          <div>
            <FieldLabel required>Status Retensi</FieldLabel>
            <Select
              value={nextStatus}
              onChange={(e) => setNextStatus(e.target.value as RetentionStatus)}
            >
              {RETENTION_STATUSES.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </Select>
          </div>
          <div>
            <FieldLabel>Catatan Tindak Lanjut</FieldLabel>
            <Textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Contoh: Surat permohonan pelepasan retensi telah dikirim ke kontraktor utama."
            />
          </div>
          <div className="flex justify-end gap-2 pt-2 border-t border-[#E2E7EE]">
            <Button variant="outline" onClick={() => setEditing(null)}>
              Batal
            </Button>
            <Button type="submit">Simpan Status</Button>
          </div>
        </form>
      </Dialog>
    </div>
  );
}
