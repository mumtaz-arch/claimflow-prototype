"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { track } from "@vercel/analytics";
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
  Home,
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

  const isPublicLanding = pathname === "/";
  const isActive = (href: string) =>
    pathname === href || (href !== "/dashboard" && pathname.startsWith(`${href}/`));

  const floatingWhatsApp = (
    <a
      href={`https://wa.me/6285119527587?text=${encodeURIComponent(
        "Halo, saya ingin bertanya terkait ClaimFlow."
      )}`}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track("whatsapp_click", { path: pathname })}
      aria-label="Hubungi kami via WhatsApp"
      title="Tanya tentang ClaimFlow via WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-md transition-colors hover:bg-[#1EBE5D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#172B3D]"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 32 32"
        className="h-6 w-6 fill-current"
        aria-hidden="true"
      >
        <path d="M16.004 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.256.59 4.458 1.71 6.396L3.1 28.8l6.588-1.728A12.74 12.74 0 0 0 16.004 28.8c7.06 0 12.8-5.74 12.8-12.8s-5.74-12.8-12.8-12.8zm0 23.436a10.6 10.6 0 0 1-5.408-1.482l-.388-.23-3.91 1.026 1.044-3.812-.252-.402a10.58 10.58 0 0 1-1.622-5.736c0-5.862 4.772-10.634 10.636-10.634 2.842 0 5.512 1.108 7.52 3.118a10.565 10.565 0 0 1 3.114 7.516c0 5.864-4.772 10.636-10.634 10.636zm5.834-7.968c-.32-.16-1.894-.934-2.188-1.042-.294-.106-.508-.16-.722.16-.214.32-.828 1.042-1.014 1.256-.186.214-.374.24-.694.08-.32-.16-1.352-.498-2.576-1.59-.952-.85-1.596-1.9-1.782-2.22-.186-.32-.02-.494.14-.654.144-.144.32-.374.48-.56.16-.188.214-.32.32-.534.106-.214.054-.4-.026-.56-.08-.16-.722-1.74-.99-2.382-.26-.624-.524-.54-.722-.55h-.614c-.214 0-.56.08-.854.4-.294.32-1.122 1.096-1.122 2.674s1.148 3.102 1.308 3.316c.16.214 2.26 3.45 5.476 4.838.764.33 1.362.528 1.828.676.768.244 1.468.21 2.02.128.616-.092 1.894-.774 2.16-1.522.268-.748.268-1.388.188-1.522-.08-.134-.294-.214-.614-.374z" />
      </svg>
    </a>
  );

  if (isPublicLanding) {
    return (
      <>
        {children}
        <ToastViewport toasts={toasts} onDismiss={dismissToast} />
        {floatingWhatsApp}
      </>
    );
  }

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
      <aside className="hidden lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-[236px] lg:shrink-0 lg:flex-col bg-[#172B3D] text-white border-r border-[#0F1E2B]">
        <Link
          href="/"
          title="Kembali ke Landing Page"
          className="flex h-14 items-center gap-2.5 border-b border-white/10 px-4 transition-colors hover:bg-white/5"
        >
          <ClaimFlowSymbol variant="dark" size={30} className="shrink-0" />
          <div className="min-w-0">
            <p className="text-sm font-semibold tracking-tight text-white">
              Claim<span className="font-medium text-slate-300">Flow</span>
            </p>
            <p className="truncate text-[11px] text-slate-400">Progress Claim Admin</p>
          </div>
        </Link>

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
          <aside className="relative z-10 flex w-64 flex-col bg-[#172B3D] text-white">
            <div className="flex h-14 items-center justify-between border-b border-white/10 px-4">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2"
              >
                <ClaimFlowSymbol variant="dark" size={26} />
                <span className="text-sm font-semibold">
                  Claim<span className="font-medium text-slate-300">Flow</span>
                </span>
              </Link>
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

          <div className="flex items-center gap-2.5">
            <Link
              href="/"
              title="Kembali ke Landing Page"
              className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[#D4DCE6] bg-white px-3 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#172B3D]"
            >
              <Home className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Beranda</span>
            </Link>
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
      {floatingWhatsApp}
    </div>
  );
}
