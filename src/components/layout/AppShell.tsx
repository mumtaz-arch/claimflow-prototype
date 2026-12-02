"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FolderKanban,
  FileSpreadsheet,
  FolderOpen,
  Wallet,
  ShieldCheck,
  BarChart3,
  Settings,
  RotateCcw,
  Menu,
  X,
  Building2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useClaimFlow } from "@/hooks/useClaimFlowStore";
import { Button, ConfirmDialog, ToastViewport } from "@/components/ui/primitives";
import { ClaimFlowSymbol } from "@/components/shared/ClaimFlowLogo";

const MAIN_NAV = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/projects", label: "Projects", icon: FolderKanban },
  { href: "/claims", label: "Progress Claims", icon: FileSpreadsheet },
  { href: "/documents", label: "Documents", icon: FolderOpen },
  { href: "/payments", label: "Payments", icon: Wallet },
  { href: "/retention", label: "Retention", icon: ShieldCheck },
  { href: "/reports", label: "Reports", icon: BarChart3 },
];

const WORKSPACE_NAV = [
  { href: "/settings", label: "Company Settings", icon: Settings },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { state, toasts, dismissToast, resetDemoData } = useClaimFlow();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [resetOpen, setResetOpen] = useState(false);

  const isActive = (href: string) =>
    pathname === href || (href !== "/dashboard" && pathname.startsWith(`${href}/`));

  const renderNavLink = (item: (typeof MAIN_NAV)[number]) => {
    const Icon = item.icon;
    const active = isActive(item.href);
    return (
      <Link
        key={item.href}
        href={item.href}
        onClick={() => setMobileOpen(false)}
        className={cn(
          "group relative flex items-center gap-2.5 rounded-md px-3 py-2 text-sm font-medium transition-colors",
          active
            ? "bg-white/12 text-white"
            : "text-slate-300 hover:bg-white/6 hover:text-white"
        )}
      >
        {active && (
          <span className="absolute left-0 top-1.5 bottom-1.5 w-0.5 rounded-r bg-[#18A999]" />
        )}
        <Icon className={cn("h-4 w-4 shrink-0", active ? "text-[#18A999]" : "text-slate-400 group-hover:text-slate-200")} />
        <span>{item.label}</span>
      </Link>
    );
  };

  return (
    <div className="flex min-h-screen bg-[#F6F7F9] text-slate-900">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-[236px] lg:shrink-0 lg:flex-col bg-[#172B3D] text-white border-r border-[#0F1E2B]">
        <div className="flex h-14 items-center gap-2.5 border-b border-white/10 px-4">
          <ClaimFlowSymbol variant="dark" size={30} className="shrink-0" />
          <div className="min-w-0">
            <p className="text-sm font-semibold tracking-tight text-white">
              Claim<span className="font-medium text-slate-300">Flow</span>
            </p>
            <p className="truncate text-[11px] text-slate-400">Progress Claim Admin</p>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-6" aria-label="Main navigation">
          <div>
            <p className="mb-2 px-3 text-[11px] font-medium text-slate-400">
              Main Navigation
            </p>
            <div className="space-y-0.5">{MAIN_NAV.map(renderNavLink)}</div>
          </div>

          <div>
            <p className="mb-2 px-3 text-[11px] font-medium text-slate-400">
              Workspace
            </p>
            <div className="space-y-0.5">{WORKSPACE_NAV.map(renderNavLink)}</div>
          </div>
        </nav>

        <div className="border-t border-white/10 p-3">
          <div className="rounded-md bg-white/5 px-3 py-2.5 text-[11px] text-slate-300 leading-relaxed">
            <p className="font-medium text-slate-100">Mode Prototype Lokal</p>
            <p className="mt-0.5 text-slate-400">
              Data tersimpan di browser Anda untuk simulasi & validasi workflow.
            </p>
          </div>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/50"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-10 flex w-64 flex-col bg-[#13263E] text-white">
            <div className="flex h-14 items-center justify-between border-b border-white/10 px-4">
              <span className="text-sm font-semibold">ClaimFlow</span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="rounded p-1 text-slate-300 hover:bg-white/10"
                aria-label="Tutup menu"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <nav className="flex-1 px-3 py-4 space-y-6">
              <div className="space-y-0.5">{MAIN_NAV.map(renderNavLink)}</div>
              <div className="space-y-0.5">{WORKSPACE_NAV.map(renderNavLink)}</div>
            </nav>
          </aside>
        </div>
      )}

      {/* Main Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center justify-between border-b border-[#E2E7EE] bg-white px-4 lg:px-6">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="rounded-md p-1.5 text-slate-600 hover:bg-slate-100 lg:hidden"
              aria-label="Buka navigasi"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-2 min-w-0">
              <Building2 className="h-4 w-4 shrink-0 text-[#1E4E79]" />
              <span className="truncate text-sm font-semibold text-slate-900">
                {state.companySettings.companyName}
              </span>
              <span className="hidden sm:inline-block rounded bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                {state.companySettings.businessType}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setResetOpen(true)}
              title="Kembalikan data demo ke kondisi awal"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Reset Demo Data</span>
            </Button>
            <div className="h-5 w-px bg-[#E2E7EE]" />
            <div className="flex items-center gap-2.5">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#13263E] text-xs font-semibold text-white">
                {state.companySettings.adminName
                  .split(" ")
                  .map((n) => n[0])
                  .slice(0, 2)
                  .join("")}
              </div>
              <div className="hidden md:block text-left leading-tight">
                <p className="text-xs font-semibold text-slate-800">
                  {state.companySettings.adminName}
                </p>
                <p className="text-[11px] text-slate-500">
                  {state.companySettings.adminRole}
                </p>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 lg:p-6">
          <div className="mx-auto max-w-[1360px]">{children}</div>
        </main>
      </div>

      <ConfirmDialog
        open={resetOpen}
        onClose={() => setResetOpen(false)}
        onConfirm={resetDemoData}
        title="Reset Data Demo?"
        description="Seluruh perubahan proyek, progress claim, dokumen, pembayaran, retensi, dan pengaturan yang Anda buat akan dikembalikan ke data awal PT Maju Teknik Persada."
        confirmLabel="Reset Data"
        variant="danger"
      />

      <ToastViewport toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
