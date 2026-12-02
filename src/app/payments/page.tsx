"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Plus, Search, ArrowUpDown, Eye } from "lucide-react";
import { DEMO_REFERENCE_DATE } from "@/data/seed";
import { useClaimFlow } from "@/hooks/useClaimFlowStore";
import { getPaymentRemaining, getPaymentStatus } from "@/lib/calculations";
import { formatDateID, formatIDR } from "@/lib/formatters";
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
import type { PaymentRecord, PaymentStatus } from "@/types";

type SortKey = "dueDate" | "invoiceAmount" | "remaining";

export default function PaymentsPage() {
  const { state, recordPayment } = useClaimFlow();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<PaymentStatus | "ALL">("ALL");
  const [sortBy, setSortBy] = useState<SortKey>("dueDate");
  const [sortAsc, setSortAsc] = useState(true);

  const [detailPayment, setDetailPayment] = useState<PaymentRecord | null>(null);
  const [recordOpen, setRecordOpen] = useState(false);

  // Record payment form
  const [selectedClaimId, setSelectedClaimId] = useState("");
  const [amount, setAmount] = useState("");
  const [paymentDate, setPaymentDate] = useState(DEMO_REFERENCE_DATE);
  const [reference, setReference] = useState("");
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

  const payableClaims = useMemo(() => {
    return state.claims
      .filter((c) => c.status === "Approved")
      .map((c) => {
        const pay = state.payments.find((p) => p.claimId === c.id);
        const remaining = pay ? getPaymentRemaining(pay) : c.currentClaimAmount;
        return { claim: c, remaining };
      })
      .filter((item) => item.remaining > 0);
  }, [state.claims, state.payments]);

  const rows = useMemo(() => {
    const q = search.trim().toLowerCase();
    return state.payments
      .map((payment) => ({
        payment,
        status: getPaymentStatus(payment),
        remaining: getPaymentRemaining(payment),
        project: projectMap.get(payment.projectId),
        claim: claimMap.get(payment.claimId),
      }))
      .filter((row) => {
        if (statusFilter !== "ALL" && row.status !== statusFilter) return false;
        if (!q) return true;
        return (
          row.payment.paymentReference.toLowerCase().includes(q) ||
          row.payment.invoiceNumber.toLowerCase().includes(q) ||
          (row.project?.name.toLowerCase().includes(q) ?? false) ||
          (row.claim?.claimNumber.toLowerCase().includes(q) ?? false)
        );
      })
      .sort((a, b) => {
        let cmp = 0;
        if (sortBy === "invoiceAmount") {
          cmp = a.payment.invoiceAmount - b.payment.invoiceAmount;
        } else if (sortBy === "remaining") {
          cmp = a.remaining - b.remaining;
        } else {
          cmp = a.payment.dueDate.localeCompare(b.payment.dueDate);
        }
        return sortAsc ? cmp : -cmp;
      });
  }, [state.payments, search, statusFilter, sortBy, sortAsc, projectMap, claimMap]);

  const summary = useMemo(() => {
    const totalInvoice = state.payments.reduce((s, p) => s + p.invoiceAmount, 0);
    const totalReceived = state.payments.reduce((s, p) => s + p.paidAmount, 0);
    const totalRemaining = Math.max(0, totalInvoice - totalReceived);
    const totalOverdue = state.payments
      .filter((p) => getPaymentStatus(p) === "Overdue")
      .reduce((s, p) => s + getPaymentRemaining(p), 0);
    return { totalInvoice, totalReceived, totalRemaining, totalOverdue };
  }, [state.payments]);

  const openRecordModal = (preselectClaimId?: string) => {
    const targetId = preselectClaimId || payableClaims[0]?.claim.id || "";
    setSelectedClaimId(targetId);
    const target = payableClaims.find((p) => p.claim.id === targetId);
    setAmount(target ? String(Math.round(target.remaining / 2)) : "");
    setPaymentDate(DEMO_REFERENCE_DATE);
    setReference(
      target ? `TRF-${target.claim.claimNumber.replace("CLM-", "")}` : ""
    );
    setNotes("");
    setFormError(null);
    setRecordOpen(true);
  };

  const selectedPayable = payableClaims.find((p) => p.claim.id === selectedClaimId);

  const handleRecord = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    const res = recordPayment({
      claimId: selectedClaimId,
      amount: Number(amount),
      paymentDate,
      reference,
      notes,
    });
    if (!res.ok) {
      setFormError(res.error ?? "Gagal mencatat pembayaran.");
      return;
    }
    setRecordOpen(false);
  };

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
            Payments
          </h1>
          <p className="mt-0.5 text-sm text-slate-500">
            Pantau nilai invoice, dana yang benar-benar diterima, pembayaran sebagian, dan tagihan lewat jatuh tempo.
          </p>
        </div>
        <Button
          size="sm"
          onClick={() => openRecordModal()}
          disabled={payableClaims.length === 0}
        >
          <Plus className="h-3.5 w-3.5" />
          Catat Pembayaran
        </Button>
      </div>

      {/* Summary Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#E2E7EE] rounded-lg border border-[#E2E7EE] bg-white">
        <div className="p-4">
          <p className="text-xs text-slate-500">Total Nilai Invoice</p>
          <p className="mt-1 text-lg font-semibold tabular-nums text-slate-900">
            {formatIDR(summary.totalInvoice)}
          </p>
        </div>
        <div className="p-4">
          <p className="text-xs text-slate-500">Uang Diterima (Aktual)</p>
          <p className="mt-1 text-lg font-semibold tabular-nums text-emerald-700">
            {formatIDR(summary.totalReceived)}
          </p>
        </div>
        <div className="p-4">
          <p className="text-xs text-slate-500">Sisa Belum Diterima</p>
          <p className="mt-1 text-lg font-semibold tabular-nums text-amber-800">
            {formatIDR(summary.totalRemaining)}
          </p>
        </div>
        <div className="p-4">
          <p className="text-xs text-slate-500">Overdue</p>
          <p className="mt-1 text-lg font-semibold tabular-nums text-red-700">
            {formatIDR(summary.totalOverdue)}
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3 rounded-lg border border-[#E2E7EE] bg-white p-3.5">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari referensi, invoice, proyek, atau klaim..."
            className="pl-9"
          />
        </div>
        <div className="w-44">
          <Select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as PaymentStatus | "ALL")}
            aria-label="Filter status pembayaran"
          >
            <option value="ALL">Semua Status</option>
            <option value="Unpaid">Unpaid</option>
            <option value="Partially Paid">Partially Paid</option>
            <option value="Paid">Paid</option>
            <option value="Overdue">Overdue</option>
          </Select>
        </div>
      </div>

      {/* Table */}
      {rows.length === 0 ? (
        <EmptyState
          title="Tidak ada catatan pembayaran"
          description="Tidak ada data pembayaran yang cocok dengan filter saat ini."
        />
      ) : (
        <div className="rounded-lg border border-[#E2E7EE] bg-white overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E2E7EE] bg-slate-50/70 text-xs font-medium text-slate-500">
                  <th className="px-4 py-2.5">Ref / Invoice</th>
                  <th className="px-4 py-2.5">Proyek & Klaim</th>
                  <th className="px-4 py-2.5 text-right">
                    <button
                      type="button"
                      onClick={() => toggleSort("invoiceAmount")}
                      className="inline-flex items-center gap-1 hover:text-slate-900 cursor-pointer"
                    >
                      Nilai Invoice
                      <ArrowUpDown className="h-3 w-3" />
                    </button>
                  </th>
                  <th className="px-4 py-2.5 text-right">Diterima</th>
                  <th className="px-4 py-2.5 text-right">
                    <button
                      type="button"
                      onClick={() => toggleSort("remaining")}
                      className="inline-flex items-center gap-1 hover:text-slate-900 cursor-pointer"
                    >
                      Sisa
                      <ArrowUpDown className="h-3 w-3" />
                    </button>
                  </th>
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
                  <th className="px-4 py-2.5">Tgl Bayar</th>
                  <th className="px-4 py-2.5">Status</th>
                  <th className="px-4 py-2.5 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E7EE] text-sm">
                {rows.map(({ payment, status, remaining, project, claim }) => (
                  <tr key={payment.id} className="hover:bg-slate-50/80">
                    <td className="px-4 py-3 whitespace-nowrap">
                      <p className="font-medium tabular-nums text-slate-900">
                        {payment.paymentReference}
                      </p>
                      <p className="text-xs text-slate-500 tabular-nums">
                        {payment.invoiceNumber}
                      </p>
                    </td>
                    <td className="px-4 py-3 max-w-[240px]">
                      <p className="truncate font-medium text-slate-800">
                        {project?.name ?? payment.projectId}
                      </p>
                      {claim && (
                        <Link
                          href={`/claims/${claim.id}`}
                          className="text-xs text-[#1E4E79] hover:underline tabular-nums"
                        >
                          {claim.claimNumber}
                        </Link>
                      )}
                    </td>
                    <td className="px-4 py-3 text-right tabular-nums text-slate-900 whitespace-nowrap">
                      {formatIDR(payment.invoiceAmount)}
                    </td>
                    <td className="px-4 py-3 text-right tabular-nums text-emerald-700 font-medium whitespace-nowrap">
                      {formatIDR(payment.paidAmount)}
                    </td>
                    <td className="px-4 py-3 text-right tabular-nums text-amber-800 font-medium whitespace-nowrap">
                      {formatIDR(remaining)}
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-600 tabular-nums whitespace-nowrap">
                      {formatDateID(payment.dueDate)}
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-500 tabular-nums whitespace-nowrap">
                      {payment.paymentDate
                        ? formatDateID(payment.paymentDate)
                        : "Belum ada"}
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={status} />
                    </td>
                    <td className="px-4 py-3 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setDetailPayment(payment)}
                          title="Detail pembayaran"
                        >
                          <Eye className="h-3.5 w-3.5" />
                        </Button>
                        {remaining > 0 && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => openRecordModal(payment.claimId)}
                          >
                            Catat Bayar
                          </Button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Payment Detail Modal */}
      <Dialog
        open={detailPayment !== null}
        onClose={() => setDetailPayment(null)}
        title={`Detail Pembayaran — ${detailPayment?.paymentReference ?? ""}`}
      >
        {detailPayment && (
          <div className="space-y-4">
            <dl className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <dt className="text-slate-500">Nomor Invoice</dt>
                <dd className="mt-0.5 font-semibold text-slate-900 tabular-nums">
                  {detailPayment.invoiceNumber}
                </dd>
              </div>
              <div>
                <dt className="text-slate-500">Status</dt>
                <dd className="mt-0.5">
                  <StatusBadge status={getPaymentStatus(detailPayment)} />
                </dd>
              </div>
              <div>
                <dt className="text-slate-500">Nilai Invoice</dt>
                <dd className="mt-0.5 font-semibold text-slate-900 tabular-nums">
                  {formatIDR(detailPayment.invoiceAmount)}
                </dd>
              </div>
              <div>
                <dt className="text-slate-500">Sisa Tagihan</dt>
                <dd className="mt-0.5 font-semibold text-amber-800 tabular-nums">
                  {formatIDR(getPaymentRemaining(detailPayment))}
                </dd>
              </div>
            </dl>

            <div>
              <p className="text-xs font-semibold text-slate-700 mb-2">
                Riwayat Penerimaan Dana ({detailPayment.installments.length})
              </p>
              {detailPayment.installments.length === 0 ? (
                <p className="text-xs text-slate-500">Belum ada dana diterima.</p>
              ) : (
                <ul className="space-y-2">
                  {detailPayment.installments.map((inst) => (
                    <li
                      key={inst.id}
                      className="flex items-center justify-between rounded border border-[#E2E7EE] bg-[#F6F7F9] px-3 py-2 text-xs"
                    >
                      <div>
                        <p className="font-medium text-slate-800 tabular-nums">
                          {inst.reference}
                        </p>
                        <p className="text-[11px] text-slate-500">
                          {formatDateID(inst.paymentDate)}
                          {inst.notes ? ` · ${inst.notes}` : ""}
                        </p>
                      </div>
                      <span className="font-semibold text-emerald-700 tabular-nums">
                        {formatIDR(inst.amount)}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {detailPayment.notes && (
              <div className="border-t border-[#E2E7EE] pt-3">
                <p className="text-xs text-slate-500">Catatan</p>
                <p className="mt-0.5 text-xs text-slate-700">{detailPayment.notes}</p>
              </div>
            )}
          </div>
        )}
      </Dialog>

      {/* Record Payment Modal */}
      <Dialog
        open={recordOpen}
        onClose={() => setRecordOpen(false)}
        title="Catat Pembayaran Diterima"
        description="Mendukung pembayaran sebagian maupun pelunasan penuh. Sisa tagihan dihitung otomatis."
      >
        <form onSubmit={handleRecord} className="space-y-3.5">
          {formError && (
            <div className="rounded border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
              {formError}
            </div>
          )}
          <div>
            <FieldLabel required>Klaim Terkait (Approved)</FieldLabel>
            <Select
              value={selectedClaimId}
              onChange={(e) => {
                setSelectedClaimId(e.target.value);
                const found = payableClaims.find(
                  (p) => p.claim.id === e.target.value
                );
                if (found) {
                  setAmount(String(Math.round(found.remaining / 2)));
                  setReference(
                    `TRF-${found.claim.claimNumber.replace("CLM-", "")}`
                  );
                }
              }}
            >
              {payableClaims.map(({ claim, remaining }) => (
                <option key={claim.id} value={claim.id}>
                  {claim.claimNumber} — {projectMap.get(claim.projectId)?.name} (Sisa{" "}
                  {formatIDR(remaining)})
                </option>
              ))}
            </Select>
          </div>
          {selectedPayable && (
            <div>
              <FieldLabel required>Nominal Pembayaran Diterima (IDR)</FieldLabel>
              <Input
                type="number"
                min={1}
                max={selectedPayable.remaining}
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="tabular-nums"
              />
              <div className="mt-1 flex items-center justify-between text-[11px] text-slate-500">
                <span>
                  Sisa setelah bayar:{" "}
                  {formatIDR(
                    Math.max(0, selectedPayable.remaining - (Number(amount) || 0))
                  )}
                </span>
                <button
                  type="button"
                  onClick={() => setAmount(String(selectedPayable.remaining))}
                  className="text-[#1E4E79] hover:underline cursor-pointer"
                >
                  Isi lunas ({formatIDR(selectedPayable.remaining)})
                </button>
              </div>
            </div>
          )}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <FieldLabel required>Tanggal Pembayaran</FieldLabel>
              <Input
                type="date"
                value={paymentDate}
                onChange={(e) => setPaymentDate(e.target.value)}
              />
            </div>
            <div>
              <FieldLabel required>Referensi Transfer</FieldLabel>
              <Input
                value={reference}
                onChange={(e) => setReference(e.target.value)}
                placeholder="TRF-MDR-20261202"
              />
            </div>
          </div>
          <div>
            <FieldLabel>Catatan</FieldLabel>
            <Textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Contoh: Pembayaran tahap 1 diterima via Bank Mandiri"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2 border-t border-[#E2E7EE]">
            <Button variant="outline" onClick={() => setRecordOpen(false)}>
              Batal
            </Button>
            <Button type="submit">Simpan Pembayaran</Button>
          </div>
        </form>
      </Dialog>
    </div>
  );
}
