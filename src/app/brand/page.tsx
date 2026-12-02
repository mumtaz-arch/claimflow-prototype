/* eslint-disable @next/next/no-img-element */
"use client";

import React from "react";
import { Download } from "lucide-react";

const COLORS = [
  {
    name: "Deep Navy",
    hex: "#172B3D",
    role: "Primary brand anchor, navigation rail, headings, primary buttons.",
    ratio: "55%",
    textClass: "text-white",
  },
  {
    name: "Slate Blue",
    hex: "#34495E",
    role: "Secondary structural tone, wordmark flow weight, data labels.",
    ratio: "20%",
    textClass: "text-white",
  },
  {
    name: "Teal",
    hex: "#18A999",
    role: "Restrained accent for active indicators, progress mark, and key highlights.",
    ratio: "5%",
    textClass: "text-white",
  },
  {
    name: "Light Background",
    hex: "#F5F7FA",
    role: "Application canvas, secondary panels, ledger surfaces.",
    ratio: "15%",
    textClass: "text-[#172B3D]",
    bordered: true,
  },
  {
    name: "White",
    hex: "#FFFFFF",
    role: "Primary data tables, cards, modals, and clean editorial whitespace.",
    ratio: "5%",
    textClass: "text-[#172B3D]",
    bordered: true,
  },
];

const LOGO_EXPORTS = [
  {
    code: "A",
    title: "Primary Horizontal Logo",
    subtitle: "Symbol left, wordmark right · Transparent background",
    file: "/brand/logo-primary-horizontal.svg",
    canvas: "bg-white",
    imgClass: "h-12 w-auto",
  },
  {
    code: "B",
    title: "Secondary Stacked Logo",
    subtitle: "Symbol above wordmark · Transparent background",
    file: "/brand/logo-secondary-stacked.svg",
    canvas: "bg-white",
    imgClass: "h-24 w-auto",
  },
  {
    code: "C",
    title: "Symbol-Only Logo",
    subtitle: "Isolated C/F progress monogram · Transparent background",
    file: "/brand/logo-symbol.svg",
    canvas: "bg-white",
    imgClass: "h-14 w-14",
  },
  {
    code: "D",
    title: "Dark-Background Logo",
    subtitle: "Optimized for Deep Navy (#172B3D) surfaces",
    file: "/brand/logo-dark-bg.svg",
    canvas: "bg-[#172B3D]",
    imgClass: "h-12 w-auto",
  },
  {
    code: "E1",
    title: "Monochrome — Solid Black",
    subtitle: "Single-color print, stamps, legal & contract documents",
    file: "/brand/logo-mono-black.svg",
    canvas: "bg-white",
    imgClass: "h-12 w-auto",
  },
  {
    code: "E2",
    title: "Monochrome — Solid White",
    subtitle: "Single-color dark overlays and photography",
    file: "/brand/logo-mono-white.svg",
    canvas: "bg-[#0F172A]",
    imgClass: "h-12 w-auto",
  },
  {
    code: "F",
    title: "Light-Background Logo",
    subtitle: "Optimized for white and #F5F7FA surfaces",
    file: "/brand/logo-light-bg.svg",
    canvas: "bg-[#F5F7FA]",
    imgClass: "h-12 w-auto",
  },
];

export default function BrandGuidelinesPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-12 py-4">
      {/* Editorial Header */}
      <header className="border-b border-[#E2E7EE] pb-8">
        <p className="text-xs font-medium text-[#18A999]">
          Brand Identity Kit & Guidelines · Version 1.0
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-[#172B3D]">
          ClaimFlow Visual Identity
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#34495E]">
          Sistem identitas visual untuk ClaimFlow — platform B2B SaaS pengelolaan progress
          claim, dokumen pendukung, pembayaran proyek, dan retensi bagi subkontraktor
          konstruksi. Dirancang dengan proporsi geometris presisi, hirarki tenang, dan
          skalabilitas tinggi dari favicon 16px hingga dokumen korporat.
        </p>
      </header>

      {/* 1. Core Mark Concept */}
      <section className="space-y-6">
        <div>
          <h2 className="text-lg font-semibold text-[#172B3D]">
            1. Logo System & Symbol Architecture
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-[#34495E]">
            Simbol menggabungkan monogram <strong>C</strong> (bingkai struktural terbuka) dan{" "}
            <strong>F</strong> (dua garis progres bertingkat di dalam) untuk merepresentasikan
            dokumen klaim yang terstruktur, pelacakan progres, serta alur persetujuan dan
            pembayaran yang terukur—tanpa klise visual konstruksi.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          <div className="md:col-span-7 flex flex-col justify-between rounded-lg border border-[#E2E7EE] bg-white p-8">
            <div className="flex flex-1 items-center justify-center py-8">
              <img
                src="/brand/logo-primary-horizontal.svg"
                alt="ClaimFlow Primary Horizontal Logo"
                className="h-14 w-auto"
              />
            </div>
            <div className="flex items-center justify-between border-t border-[#E2E7EE] pt-4 text-xs text-slate-500">
              <span>Primary Horizontal Lockup</span>
              <a
                href="/brand/logo-primary-horizontal.svg"
                download
                className="inline-flex items-center gap-1 font-medium text-[#172B3D] hover:text-[#18A999]"
              >
                <Download className="h-3.5 w-3.5" />
                SVG
              </a>
            </div>
          </div>

          <div className="md:col-span-5 grid grid-rows-2 gap-5">
            <div className="flex flex-col justify-between rounded-lg border border-[#E2E7EE] bg-white p-6">
              <div className="flex flex-1 items-center justify-center py-2">
                <img
                  src="/brand/logo-secondary-stacked.svg"
                  alt="ClaimFlow Secondary Stacked Logo"
                  className="h-24 w-auto"
                />
              </div>
              <div className="flex items-center justify-between border-t border-[#E2E7EE] pt-3 text-xs text-slate-500">
                <span>Secondary Stacked</span>
                <a
                  href="/brand/logo-secondary-stacked.svg"
                  download
                  className="inline-flex items-center gap-1 font-medium text-[#172B3D] hover:text-[#18A999]"
                >
                  <Download className="h-3.5 w-3.5" />
                  SVG
                </a>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-lg border border-[#E2E7EE] bg-white p-6">
              <div className="flex flex-1 items-center justify-center py-2">
                <img
                  src="/brand/logo-symbol.svg"
                  alt="ClaimFlow Symbol Only"
                  className="h-14 w-14"
                />
              </div>
              <div className="flex items-center justify-between border-t border-[#E2E7EE] pt-3 text-xs text-slate-500">
                <span>Symbol Only (C/F Monogram)</span>
                <a
                  href="/brand/logo-symbol.svg"
                  download
                  className="inline-flex items-center gap-1 font-medium text-[#172B3D] hover:text-[#18A999]"
                >
                  <Download className="h-3.5 w-3.5" />
                  SVG
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Isolated Logo Variations */}
      <section className="space-y-5">
        <div>
          <h2 className="text-lg font-semibold text-[#172B3D]">
            2. Individual Logo Variations
          </h2>
          <p className="mt-1 text-sm text-[#34495E]">
            Setiap variasi tersedia sebagai file vektor SVG terpisah yang siap pakai di produk
            digital, presentasi, dan dokumen bisnis.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {LOGO_EXPORTS.map((item) => (
            <div
              key={item.code}
              className="overflow-hidden rounded-lg border border-[#E2E7EE] bg-white"
            >
              <div
                className={`flex h-36 items-center justify-center px-6 ${item.canvas}`}
              >
                <img
                  src={item.file}
                  alt={item.title}
                  className={item.imgClass}
                />
              </div>
              <div className="flex items-center justify-between border-t border-[#E2E7EE] px-4 py-3">
                <div>
                  <p className="text-xs font-semibold text-[#172B3D]">
                    {item.code}. {item.title}
                  </p>
                  <p className="text-[11px] text-slate-500">{item.subtitle}</p>
                </div>
                <a
                  href={item.file}
                  download
                  className="inline-flex items-center gap-1 rounded border border-[#E2E7EE] px-2.5 py-1 text-xs font-medium text-[#172B3D] hover:bg-[#F5F7FA]"
                >
                  <Download className="h-3 w-3" />
                  SVG
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Color Palette */}
      <section className="space-y-5">
        <div>
          <h2 className="text-lg font-semibold text-[#172B3D]">
            3. Color Palette
          </h2>
          <p className="mt-1 text-sm text-[#34495E]">
            Deep Navy dan Slate Blue menjadi fondasi otoritatif; Teal (#18A999) digunakan
            secara hemat sebagai aksen progres dan fokus interaktif.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-5 gap-4">
          {COLORS.map((c) => (
            <div
              key={c.hex}
              className="overflow-hidden rounded-lg border border-[#E2E7EE] bg-white flex flex-col"
            >
              <div
                className={`h-24 p-3 flex flex-col justify-between ${c.textClass} ${
                  c.bordered ? "border-b border-[#E2E7EE]" : ""
                }`}
                style={{ backgroundColor: c.hex }}
              >
                <span className="text-[11px] font-medium opacity-80">
                  {c.ratio}
                </span>
                <span className="text-xs font-semibold tabular-nums">
                  {c.hex}
                </span>
              </div>
              <div className="p-3 flex-1">
                <p className="text-xs font-semibold text-[#172B3D]">{c.name}</p>
                <p className="mt-1 text-[11px] leading-relaxed text-slate-500">
                  {c.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Typography */}
      <section className="space-y-5">
        <div>
          <h2 className="text-lg font-semibold text-[#172B3D]">
            4. Typography System
          </h2>
          <p className="mt-1 text-sm text-[#34495E]">
            Menggunakan <strong>Inter</strong> (clean geometric sans-serif) dengan fitur{" "}
            <code>tabular-nums</code> wajib untuk seluruh nominal Rupiah, persentase progres,
            dan tanggal agar tabel keuangan terbaca sejajar.
          </p>
        </div>

        <div className="rounded-lg border border-[#E2E7EE] bg-white divide-y divide-[#E2E7EE]">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 p-5 items-baseline">
            <span className="sm:col-span-3 text-xs text-slate-500">
              Wordmark Spec
            </span>
            <div className="sm:col-span-9">
              <p className="text-2xl font-semibold tracking-tight text-[#172B3D]">
                Claim<span className="font-medium text-[#34495E]">Flow</span>
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Ejaan wajib: <code>ClaimFlow</code> (CamelCase). SemiBold (600) pada “Claim”
                + Medium (500) pada “Flow”, tracking -0.02em.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 p-5 items-baseline">
            <span className="sm:col-span-3 text-xs text-slate-500">
              Page Heading
            </span>
            <p className="sm:col-span-9 text-xl font-semibold tracking-tight text-[#172B3D]">
              Overview Administrasi Proyek — Inter SemiBold 20px / -0.02em
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 p-5 items-baseline">
            <span className="sm:col-span-3 text-xs text-slate-500">
              Financial Figures
            </span>
            <p className="sm:col-span-9 text-lg font-semibold tabular-nums text-[#172B3D]">
              Rp850.000.000 · 65,0% · CLM-2026-013 (tabular-nums)
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 p-5 items-baseline">
            <span className="sm:col-span-3 text-xs text-slate-500">
              Body & Table
            </span>
            <p className="sm:col-span-9 text-sm text-[#34495E] leading-relaxed">
              Pantau pengajuan termin, kelengkapan berita acara, status persetujuan, dan dana
              retensi proyek dalam satu workspace terpusat — Inter Regular 14px / 1.5.
            </p>
          </div>
        </div>
      </section>

      {/* 5. Digital Brand Assets */}
      <section className="space-y-5">
        <div>
          <h2 className="text-lg font-semibold text-[#172B3D]">
            5. Digital Brand Assets
          </h2>
          <p className="mt-1 text-sm text-[#34495E]">
            Favicon, browser tab preview, web app icon, social avatar, minimal pattern, dan
            elemen geometris.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Favicon + Browser Tab */}
          <div className="rounded-lg border border-[#E2E7EE] bg-white p-5 flex flex-col justify-between gap-4">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <img
                  src="/brand/favicon.svg"
                  alt="Favicon 32px"
                  className="h-8 w-8 rounded"
                />
                <img
                  src="/brand/favicon.svg"
                  alt="Favicon 16px"
                  className="h-4 w-4 rounded-sm"
                />
              </div>
              {/* Simulated browser tab */}
              <div className="rounded-t-md border border-[#E2E7EE] bg-[#F5F7FA] px-3 py-2 flex items-center gap-2">
                <img
                  src="/brand/favicon.svg"
                  alt="Browser Tab Icon"
                  className="h-4 w-4"
                />
                <span className="truncate text-xs font-medium text-[#172B3D]">
                  ClaimFlow — Progress Claim
                </span>
              </div>
            </div>
            <div className="flex items-center justify-between border-t border-[#E2E7EE] pt-3 text-xs text-slate-500">
              <span>Website Favicon & Tab Icon</span>
              <a
                href="/brand/favicon.svg"
                download
                className="inline-flex items-center gap-1 font-medium text-[#172B3D] hover:text-[#18A999]"
              >
                <Download className="h-3 w-3" />
                SVG
              </a>
            </div>
          </div>

          {/* Web App Icon */}
          <div className="rounded-lg border border-[#E2E7EE] bg-white p-5 flex flex-col justify-between gap-4">
            <div className="flex items-center justify-center py-3">
              <img
                src="/brand/app-icon.svg"
                alt="Web Application Icon"
                className="h-20 w-20"
              />
            </div>
            <div className="flex items-center justify-between border-t border-[#E2E7EE] pt-3 text-xs text-slate-500">
              <span>Web App Icon (512×512)</span>
              <a
                href="/brand/app-icon.svg"
                download
                className="inline-flex items-center gap-1 font-medium text-[#172B3D] hover:text-[#18A999]"
              >
                <Download className="h-3 w-3" />
                SVG
              </a>
            </div>
          </div>

          {/* Social Avatar */}
          <div className="rounded-lg border border-[#E2E7EE] bg-white p-5 flex flex-col justify-between gap-4">
            <div className="flex items-center justify-center gap-4 py-3">
              <img
                src="/brand/social-avatar.svg"
                alt="Social Media Avatar Square"
                className="h-16 w-16 rounded-md"
              />
              <img
                src="/brand/social-avatar.svg"
                alt="Social Media Avatar Circle"
                className="h-16 w-16 rounded-full"
              />
            </div>
            <div className="flex items-center justify-between border-t border-[#E2E7EE] pt-3 text-xs text-slate-500">
              <span>Social Media Avatar</span>
              <a
                href="/brand/social-avatar.svg"
                download
                className="inline-flex items-center gap-1 font-medium text-[#172B3D] hover:text-[#18A999]"
              >
                <Download className="h-3 w-3" />
                SVG
              </a>
            </div>
          </div>
        </div>

        {/* Pattern & Geometric Elements */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="overflow-hidden rounded-lg border border-[#E2E7EE] bg-white">
            <div
              className="h-32 w-full"
              style={{
                backgroundImage: "url('/brand/brand-pattern.svg')",
                backgroundRepeat: "repeat",
              }}
            />
            <div className="flex items-center justify-between border-t border-[#E2E7EE] px-4 py-3 text-xs text-slate-500">
              <span>Minimal Ledger Brand Pattern (Seamless Tile)</span>
              <a
                href="/brand/brand-pattern.svg"
                download
                className="inline-flex items-center gap-1 font-medium text-[#172B3D] hover:text-[#18A999]"
              >
                <Download className="h-3 w-3" />
                SVG
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-lg border border-[#E2E7EE] bg-white flex flex-col justify-between">
            <div className="flex h-32 items-center justify-center px-4">
              <img
                src="/brand/geometric-elements.svg"
                alt="Subtle Geometric Brand Elements"
                className="max-h-24 w-auto"
              />
            </div>
            <div className="flex items-center justify-between border-t border-[#E2E7EE] px-4 py-3 text-xs text-slate-500">
              <span>Subtle Geometric Dividers & Flow Accents</span>
              <a
                href="/brand/geometric-elements.svg"
                download
                className="inline-flex items-center gap-1 font-medium text-[#172B3D] hover:text-[#18A999]"
              >
                <Download className="h-3 w-3" />
                SVG
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
