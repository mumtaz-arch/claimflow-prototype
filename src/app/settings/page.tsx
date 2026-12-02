"use client";

import React, { useEffect, useState } from "react";
import { RotateCcw } from "lucide-react";
import { useClaimFlow } from "@/hooks/useClaimFlowStore";
import {
  Button,
  ConfirmDialog,
  FieldLabel,
  Input,
  Textarea,
} from "@/components/ui/primitives";
import type { CompanySettings } from "@/types";

export default function SettingsPage() {
  const { state, updateCompanySettings, resetDemoData } = useClaimFlow();
  const [form, setForm] = useState<CompanySettings>(state.companySettings);
  const [resetOpen, setResetOpen] = useState(false);

  useEffect(() => {
    setForm(state.companySettings);
  }, [state.companySettings]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.companyName.trim()) return;
    updateCompanySettings(form);
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-xl font-semibold tracking-tight text-slate-900">
          Company Settings
        </h1>
        <p className="mt-0.5 text-sm text-slate-500">
          Identitas workspace perusahaan dan profil administrator. Perubahan tersimpan lokal di browser.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-lg border border-[#E2E7EE] bg-white p-5 space-y-5"
      >
        <div className="space-y-4">
          <h2 className="text-sm font-semibold text-slate-900">
            Informasi Perusahaan
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <FieldLabel htmlFor="set-company" required>
                Nama Perusahaan
              </FieldLabel>
              <Input
                id="set-company"
                value={form.companyName}
                onChange={(e) =>
                  setForm({ ...form, companyName: e.target.value })
                }
              />
            </div>

            <div>
              <FieldLabel htmlFor="set-btype">Bidang Usaha</FieldLabel>
              <Input
                id="set-btype"
                value={form.businessType}
                onChange={(e) =>
                  setForm({ ...form, businessType: e.target.value })
                }
              />
            </div>

            <div>
              <FieldLabel htmlFor="set-currency">Mata Uang Default</FieldLabel>
              <Input id="set-currency" value={form.defaultCurrency} disabled />
            </div>

            <div>
              <FieldLabel htmlFor="set-email">Email Kontak</FieldLabel>
              <Input
                id="set-email"
                type="email"
                value={form.contactEmail}
                onChange={(e) =>
                  setForm({ ...form, contactEmail: e.target.value })
                }
              />
            </div>

            <div>
              <FieldLabel htmlFor="set-phone">Nomor Telepon</FieldLabel>
              <Input
                id="set-phone"
                value={form.phoneNumber}
                onChange={(e) =>
                  setForm({ ...form, phoneNumber: e.target.value })
                }
              />
            </div>

            <div className="sm:col-span-2">
              <FieldLabel htmlFor="set-addr">Alamat Perusahaan</FieldLabel>
              <Textarea
                id="set-addr"
                rows={2}
                value={form.companyAddress}
                onChange={(e) =>
                  setForm({ ...form, companyAddress: e.target.value })
                }
              />
            </div>
          </div>
        </div>

        <div className="border-t border-[#E2E7EE] pt-5 space-y-4">
          <h2 className="text-sm font-semibold text-slate-900">
            Profil Pengguna Workspace
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <FieldLabel htmlFor="set-admin">Nama Pengguna</FieldLabel>
              <Input
                id="set-admin"
                value={form.adminName}
                onChange={(e) =>
                  setForm({ ...form, adminName: e.target.value })
                }
              />
            </div>
            <div>
              <FieldLabel htmlFor="set-role">Peran</FieldLabel>
              <Input
                id="set-role"
                value={form.adminRole}
                onChange={(e) =>
                  setForm({ ...form, adminRole: e.target.value })
                }
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end border-t border-[#E2E7EE] pt-4">
          <Button type="submit">Simpan Pengaturan</Button>
        </div>
      </form>

      {/* Reset Demo Data */}
      <section className="rounded-lg border border-red-200 bg-white p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-sm font-semibold text-slate-900">
            Reset Data Prototype
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Kembalikan seluruh proyek, klaim, dokumen, pembayaran, dan retensi ke data demo awal.
          </p>
        </div>
        <Button
          variant="danger"
          size="sm"
          onClick={() => setResetOpen(true)}
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset Demo Data
        </Button>
      </section>

      <ConfirmDialog
        open={resetOpen}
        onClose={() => setResetOpen(false)}
        onConfirm={resetDemoData}
        title="Reset Data Demo?"
        description="Seluruh perubahan yang Anda simpan di browser akan dihapus dan dikembalikan ke seed awal PT Maju Teknik Persada."
        confirmLabel="Reset Sekarang"
        variant="danger"
      />
    </div>
  );
}
