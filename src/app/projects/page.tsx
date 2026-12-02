"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Plus, Search, ArrowUpDown } from "lucide-react";
import { useClaimFlow } from "@/hooks/useClaimFlowStore";
import { getProjectFinancials } from "@/lib/calculations";
import { formatDateID, formatIDR, formatPercent } from "@/lib/formatters";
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
import type { ProjectStatus } from "@/types";

type SortKey = "startDate" | "contractValue" | "name" | "progress";

export default function ProjectsPage() {
  const { state, createProject } = useClaimFlow();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<ProjectStatus | "ALL">("ALL");
  const [yearFilter, setYearFilter] = useState<string>("ALL");
  const [sortBy, setSortBy] = useState<SortKey>("startDate");
  const [sortAsc, setSortAsc] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);

  // Create form state
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [client, setClient] = useState("");
  const [type, setType] = useState("Electrical Installation");
  const [location, setLocation] = useState("");
  const [contractValue, setContractValue] = useState("");
  const [startDate, setStartDate] = useState("2026-12-01");
  const [endDate, setEndDate] = useState("2027-06-30");
  const [retentionRate, setRetentionRate] = useState("5");
  const [description, setDescription] = useState("");
  const [formError, setFormError] = useState<string | null>(null);

  const years = useMemo(() => {
    const set = new Set(state.projects.map((p) => p.startDate.slice(0, 4)));
    return Array.from(set).sort().reverse();
  }, [state.projects]);

  const rows = useMemo(() => {
    const q = search.trim().toLowerCase();
    const enriched = state.projects.map((project) => ({
      project,
      fin: getProjectFinancials(project, state),
    }));

    return enriched
      .filter(({ project }) => {
        if (statusFilter !== "ALL" && project.status !== statusFilter) return false;
        if (yearFilter !== "ALL" && !project.startDate.startsWith(yearFilter))
          return false;
        if (!q) return true;
        return (
          project.name.toLowerCase().includes(q) ||
          project.code.toLowerCase().includes(q) ||
          project.client.toLowerCase().includes(q) ||
          project.location.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => {
        let cmp = 0;
        if (sortBy === "contractValue") {
          cmp = a.project.contractValue - b.project.contractValue;
        } else if (sortBy === "progress") {
          cmp = a.fin.progress - b.fin.progress;
        } else if (sortBy === "name") {
          cmp = a.project.name.localeCompare(b.project.name);
        } else {
          cmp = a.project.startDate.localeCompare(b.project.startDate);
        }
        return sortAsc ? cmp : -cmp;
      });
  }, [state, search, statusFilter, yearFilter, sortBy, sortAsc]);

  const toggleSort = (key: SortKey) => {
    if (sortBy === key) {
      setSortAsc(!sortAsc);
    } else {
      setSortBy(key);
      setSortAsc(false);
    }
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    const res = createProject({
      name,
      code,
      client,
      type,
      location,
      contractValue: Number(contractValue),
      startDate,
      endDate,
      retentionRate: Number(retentionRate) || 5,
      description,
    });
    if (!res.ok) {
      setFormError(res.error ?? "Gagal membuat proyek.");
      return;
    }
    setCreateOpen(false);
    setName("");
    setCode("");
    setClient("");
    setLocation("");
    setContractValue("");
    setDescription("");
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-slate-900">
            Projects
          </h1>
          <p className="mt-0.5 text-sm text-slate-500">
            Daftar proyek konstruksi, nilai kontrak, progres kumulatif, dan status pekerjaan.
          </p>
        </div>
        <Button size="sm" onClick={() => setCreateOpen(true)}>
          <Plus className="h-3.5 w-3.5" />
          Buat Proyek Baru
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3 rounded-lg border border-[#E2E7EE] bg-white p-3.5">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari kode, nama proyek, klien, atau lokasi..."
            className="pl-9"
          />
        </div>
        <div className="w-40">
          <Select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as ProjectStatus | "ALL")}
            aria-label="Filter status proyek"
          >
            <option value="ALL">Semua Status</option>
            <option value="Active">Active</option>
            <option value="On Hold">On Hold</option>
            <option value="Completed">Completed</option>
          </Select>
        </div>
        <div className="w-36">
          <Select
            value={yearFilter}
            onChange={(e) => setYearFilter(e.target.value)}
            aria-label="Filter periode proyek"
          >
            <option value="ALL">Semua Periode</option>
            {years.map((y) => (
              <option key={y} value={y}>
                Tahun {y}
              </option>
            ))}
          </Select>
        </div>
      </div>

      {/* Project Table */}
      {rows.length === 0 ? (
        <EmptyState
          title="Tidak ada proyek ditemukan"
          description="Ubah kata kunci pencarian atau filter status, atau buat proyek baru untuk mulai mencatat progress claim."
          action={
            <Button size="sm" onClick={() => setCreateOpen(true)}>
              <Plus className="h-3.5 w-3.5" />
              Buat Proyek Baru
            </Button>
          }
        />
      ) : (
        <div className="rounded-lg border border-[#E2E7EE] bg-white overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E2E7EE] bg-slate-50/70 text-xs font-medium text-slate-500">
                  <th className="px-4 py-2.5">Kode</th>
                  <th className="px-4 py-2.5">
                    <button
                      type="button"
                      onClick={() => toggleSort("name")}
                      className="inline-flex items-center gap-1 hover:text-slate-900 cursor-pointer"
                    >
                      Nama Proyek
                      <ArrowUpDown className="h-3 w-3" />
                    </button>
                  </th>
                  <th className="px-4 py-2.5">Client / Main Contractor</th>
                  <th className="px-4 py-2.5">Lokasi</th>
                  <th className="px-4 py-2.5 text-right">
                    <button
                      type="button"
                      onClick={() => toggleSort("contractValue")}
                      className="inline-flex items-center gap-1 hover:text-slate-900 cursor-pointer"
                    >
                      Nilai Kontrak
                      <ArrowUpDown className="h-3 w-3" />
                    </button>
                  </th>
                  <th className="px-4 py-2.5">
                    <button
                      type="button"
                      onClick={() => toggleSort("startDate")}
                      className="inline-flex items-center gap-1 hover:text-slate-900 cursor-pointer"
                    >
                      Periode Kontrak
                      <ArrowUpDown className="h-3 w-3" />
                    </button>
                  </th>
                  <th className="px-4 py-2.5">
                    <button
                      type="button"
                      onClick={() => toggleSort("progress")}
                      className="inline-flex items-center gap-1 hover:text-slate-900 cursor-pointer"
                    >
                      Progres
                      <ArrowUpDown className="h-3 w-3" />
                    </button>
                  </th>
                  <th className="px-4 py-2.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E7EE] text-sm">
                {rows.map(({ project, fin }) => (
                  <tr key={project.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="px-4 py-3 text-xs font-medium text-slate-500 tabular-nums whitespace-nowrap">
                      {project.code}
                    </td>
                    <td className="px-4 py-3">
                      <Link
                        href={`/projects/${project.id}`}
                        className="font-medium text-[#1E4E79] hover:underline"
                      >
                        {project.name}
                      </Link>
                      <p className="text-xs text-slate-500">{project.type}</p>
                    </td>
                    <td className="px-4 py-3 text-slate-700">{project.client}</td>
                    <td className="px-4 py-3 text-xs text-slate-600 whitespace-nowrap">
                      {project.location}
                    </td>
                    <td className="px-4 py-3 text-right font-medium tabular-nums text-slate-900 whitespace-nowrap">
                      {formatIDR(project.contractValue)}
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-600 tabular-nums whitespace-nowrap">
                      {formatDateID(project.startDate)} – {formatDateID(project.endDate)}
                    </td>
                    <td className="px-4 py-3 w-36">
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
                    <td className="px-4 py-3">
                      <StatusBadge status={project.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Create Project Dialog */}
      <Dialog
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        title="Buat Proyek Baru"
        description="Tambahkan kontrak proyek baru untuk mulai mencatat progress claim dan retensi."
        maxWidth="max-w-xl"
      >
        <form onSubmit={handleCreate} className="space-y-4">
          {formError && (
            <div className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
              {formError}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="sm:col-span-2">
              <FieldLabel htmlFor="proj-name" required>
                Nama Proyek
              </FieldLabel>
              <Input
                id="proj-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Contoh: Instalasi Panel Listrik Pabrik Cikupa"
              />
            </div>

            <div>
              <FieldLabel htmlFor="proj-code" required>
                Kode Proyek
              </FieldLabel>
              <Input
                id="proj-code"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="PRJ-2026-006"
              />
            </div>

            <div>
              <FieldLabel htmlFor="proj-type">Tipe Pekerjaan</FieldLabel>
              <Select
                id="proj-type"
                value={type}
                onChange={(e) => setType(e.target.value)}
              >
                <option value="Electrical Installation">Electrical Installation</option>
                <option value="HVAC & Mechanical">HVAC & Mechanical</option>
                <option value="Plumbing & Sanitary">Plumbing & Sanitary</option>
                <option value="Interior & Finishing">Interior & Finishing</option>
                <option value="Fire Protection & Sprinkler">Fire Protection & Sprinkler</option>
                <option value="Specialist Subcontractor">Specialist Subcontractor</option>
              </Select>
            </div>

            <div>
              <FieldLabel htmlFor="proj-client" required>
                Client / Main Contractor
              </FieldLabel>
              <Input
                id="proj-client"
                value={client}
                onChange={(e) => setClient(e.target.value)}
                placeholder="PT Nindya Karya (Persero)"
              />
            </div>

            <div>
              <FieldLabel htmlFor="proj-location" required>
                Lokasi Proyek
              </FieldLabel>
              <Input
                id="proj-location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Tangerang, Banten"
              />
            </div>

            <div>
              <FieldLabel htmlFor="proj-value" required>
                Nilai Kontrak (IDR)
              </FieldLabel>
              <Input
                id="proj-value"
                type="number"
                min={1}
                step={1000000}
                value={contractValue}
                onChange={(e) => setContractValue(e.target.value)}
                placeholder="450000000"
              />
            </div>

            <div>
              <FieldLabel htmlFor="proj-retention">
                Retensi Kontrak (%)
              </FieldLabel>
              <Input
                id="proj-retention"
                type="number"
                min={0}
                max={20}
                step={0.5}
                value={retentionRate}
                onChange={(e) => setRetentionRate(e.target.value)}
              />
            </div>

            <div>
              <FieldLabel htmlFor="proj-start" required>
                Tanggal Mulai
              </FieldLabel>
              <Input
                id="proj-start"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
              />
            </div>

            <div>
              <FieldLabel htmlFor="proj-end" required>
                Estimasi Selesai
              </FieldLabel>
              <Input
                id="proj-end"
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
              />
            </div>

            <div className="sm:col-span-2">
              <FieldLabel htmlFor="proj-desc">Deskripsi Singkat</FieldLabel>
              <Textarea
                id="proj-desc"
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Lingkup pekerjaan sesuai SPK/kontrak..."
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#E2E7EE]">
            <Button variant="outline" onClick={() => setCreateOpen(false)}>
              Batal
            </Button>
            <Button type="submit">Simpan Proyek</Button>
          </div>
        </form>
      </Dialog>
    </div>
  );
}
