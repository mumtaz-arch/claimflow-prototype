"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { ClaimFlowSymbol } from "@/components/shared/ClaimFlowLogo";

const HERO_ROLES = [
  {
    role: "Owner Subkontraktor",
    summary:
      "Memantau status tagihan termin, pembayaran parsial atau overdue, dan posisi retensi.",
    image: "/images/hero/owner-subkontraktor.png",
    alt: "Owner subkontraktor konstruksi memantau status tagihan termin dan retensi proyek melalui tablet",
    offsetClass: "lg:mt-0",
  },
  {
    role: "Project Manager",
    summary:
      "Mengawal progres pekerjaan dan kelengkapan dokumen pendukung klaim.",
    image: "/images/hero/project-manager.png",
    alt: "Project Manager konstruksi membawa helm proyek dan gambar kerja untuk verifikasi progres klaim termin",
    offsetClass: "lg:mt-8",
  },
  {
    role: "Admin Proyek / Finance",
    summary:
      "Menata berkas termin, melacak status approval, dan mencatat pembayaran.",
    image: "/images/hero/admin-proyek-finance.png",
    alt: "Admin proyek dan finance konstruksi mengelola berkas dokumen klaim dan pencatatan pembayaran termin",
    offsetClass: "lg:mt-3",
  },
];

const FIELD_PROBLEMS = [
  {
    num: "01",
    title: "Catatan termin tersebar di banyak tempat",
    detail:
      "Informasi progres, nominal klaim, dan tanggal pengajuan sering tercecer di spreadsheet, chat WhatsApp, email, dan folder terpisah.",
  },
  {
    num: "02",
    title: "Pengajuan tertahan karena dokumen belum lengkap",
    detail:
      "Berita acara, foto progres, atau invoice baru diketahui kurang saat berkas sudah dikirim, sehingga verifikasi kembali mundur.",
  },
  {
    num: "03",
    title: "Status approval sulit dipantau lintas proyek",
    detail:
      "Pemilik usaha dan tim lapangan harus menanyakan ulang satu per satu apakah klaim masih draft, sedang direview, butuh revisi, atau sudah disetujui.",
  },
  {
    num: "04",
    title: "Pembayaran parsial, overdue, dan retensi terlewat",
    detail:
      "Tagihan yang baru dibayar sebagian, melewati jatuh tempo, serta jadwal pelepasan retensi per kontrak rentan luput tanpa pencatatan terpusat.",
  },
];

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Pengajuan Termin",
    description:
      "Catat progres pekerjaan periode berjalan dan hitung nilai progress claim per proyek secara terstruktur.",
  },
  {
    step: "02",
    title: "Kelengkapan Dokumen",
    description:
      "Kaitkan berita acara, invoice, progress report, dan bukti penyelesaian langsung ke nomor klaim terkait.",
  },
  {
    step: "03",
    title: "Pelacakan Approval",
    description:
      "Pantau perpindahan status mulai dari Draft, Submitted, Under Review, Revision Required, hingga Approved.",
  },
  {
    step: "04",
    title: "Pembayaran & Retensi",
    description:
      "Catat pembayaran penuh maupun parsial, pantau tagihan overdue, dan awasi jadwal pelepasan retensi kontrak.",
  },
];

interface PillarItem {
  id: string;
  label: string;
  heading: string;
  description: string;
  bullets: string[];
  demoHref: string;
  demoLabel: string;
  previewTitle: string;
  previewRows: { col1: string; col2: string; col3: string; tone?: "teal" | "amber" | "slate" | "navy" }[];
}

const PILLARS: PillarItem[] = [
  {
    id: "claims",
    label: "Progress Claim / Termin",
    heading: "Catat progres kumulatif dan nilai klaim tiap periode",
    description:
      "Setiap pengajuan termin terhubung langsung ke kontrak proyek sehingga progres sebelumnya, progres berjalan, dan total klaim tetap konsisten.",
    bullets: [
      "Validasi otomatis agar total progres tidak melebihi batas kontrak.",
      "Nomor klaim dan riwayat perubahan tercatat rapi per proyek.",
      "Struktur termin dapat menyesuaikan ketentuan masing-masing kontrak.",
    ],
    demoHref: "/claims",
    demoLabel: "Buka Progress Claims di Demo",
    previewTitle: "Contoh daftar Progress Claims (data simulasi)",
    previewRows: [
      { col1: "CLM-2026-004", col2: "Instalasi Electrical (65%)", col3: "Approved", tone: "teal" },
      { col1: "CLM-2026-009", col2: "Pekerjaan HVAC (75%)", col3: "Under Review", tone: "navy" },
      { col1: "CLM-2026-008", col2: "Plumbing Apartemen (55%)", col3: "Revision Required", tone: "amber" },
    ],
  },
  {
    id: "documents",
    label: "Dokumen & Approval",
    heading: "Pastikan berkas pendukung siap sebelum klaim diajukan",
    description:
      "Simpan daftar dokumen pendukung per proyek dan per klaim beserta status verifikasinya agar revisi administrasi mudah dilacak.",
    bullets: [
      "Kelompokkan Invoice, Berita Acara, Progress Report, PO, dan bukti kerja.",
      "Catatan revisi tampil jelas di halaman detail klaim.",
      "Checklist dokumen fleksibel mengikuti syarat tiap kontraktor utama.",
    ],
    demoHref: "/documents",
    demoLabel: "Buka Documents di Demo",
    previewTitle: "Contoh kelengkapan dokumen klaim (data simulasi)",
    previewRows: [
      { col1: "BA_Opname_Progress_65pct.pdf", col2: "Berita Acara", col3: "Verified", tone: "teal" },
      { col1: "Progress_Report_HVAC.pdf", col2: "Progress Report", col3: "Pending Review", tone: "navy" },
      { col1: "Foto_Uji_Tekan_Lantai8.pdf", col2: "Bukti Pekerjaan", col3: "Needs Revision", tone: "amber" },
    ],
  },
  {
    id: "payments",
    label: "Pembayaran Parsial & Overdue",
    heading: "Pisahkan nilai invoice, uang diterima, dan sisa tagihan",
    description:
      "Saat pembayaran diterima bertahap, sisa outstanding terhitung otomatis dan tagihan yang melewati jatuh tempo langsung terlihat.",
    bullets: [
      "Mendukung pencatatan pembayaran sebagian dengan riwayat referensi transfer.",
      "Mencegah pencatatan pembayaran melebihi nilai sisa tagihan.",
      "Peringatan tagihan mendekati atau melewati jatuh tempo di dashboard.",
    ],
    demoHref: "/payments",
    demoLabel: "Buka Payments di Demo",
    previewTitle: "Contoh pemantauan pembayaran (data simulasi)",
    previewRows: [
      { col1: "INV-MTP-2026-004", col2: "Sisa Rp117.500.000", col3: "Partially Paid", tone: "amber" },
      { col1: "INV-MTP-2026-005", col2: "Sisa Rp300.000.000", col3: "Overdue", tone: "amber" },
      { col1: "INV-MTP-2026-001", col2: "Lunas Rp255.000.000", col3: "Paid", tone: "teal" },
    ],
  },
  {
    id: "retention",
    label: "Pemantauan Retensi",
    heading: "Pantau dana retensi dan syarat pelepasannya per proyek",
    description:
      "Persentase retensi dan ketentuan masa pemeliharaan berbeda di setiap kontrak. ClaimFlow mencatatnya terpisah per proyek agar tidak terlewat.",
    bullets: [
      "Catat persentase retensi khusus per kontrak (misalnya 5% atau 7,5%).",
      "Simpan syarat pelepasan seperti masa pemeliharaan, BAST, atau FHO.",
      "Perbarui status dari Held, Approaching Release, Eligible, hingga Released.",
    ],
    demoHref: "/retention",
    demoLabel: "Buka Retention di Demo",
    previewTitle: "Contoh jadwal retensi per proyek (data simulasi)",
    previewRows: [
      { col1: "Interior Office Renovation", col2: "5% (Rp24.000.000)", col3: "Eligible for Release", tone: "teal" },
      { col1: "Fire Protection Installation", col2: "7,5% (Rp39.000.000)", col3: "Approaching Release", tone: "amber" },
      { col1: "Instalasi Electrical Gedung", col2: "5% (Rp42.500.000)", col3: "Held", tone: "slate" },
    ],
  },
];

const BADGE_TONES = {
  teal: "bg-[#18A999]/12 text-[#0F6E63] border-[#18A999]/30",
  amber: "bg-amber-50 text-amber-900 border-amber-200",
  navy: "bg-[#172B3D]/8 text-[#172B3D] border-[#172B3D]/20",
  slate: "bg-slate-100 text-slate-700 border-slate-200",
};

export function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activePillarId, setActivePillarId] = useState<string>("claims");

  const activePillar =
    PILLARS.find((item) => item.id === activePillarId) ?? PILLARS[0];

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#172B3D]">
      {/* 1. Navbar Ringkas */}
      <header className="sticky top-0 z-30 border-b border-[#E2E7EE] bg-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#172B3D]"
          >
            <ClaimFlowSymbol variant="light" size={32} />
            <span className="text-lg font-semibold tracking-tight text-[#172B3D]">
              Claim<span className="font-medium text-[#34495E]">Flow</span>
            </span>
          </Link>

          <nav
            aria-label="Navigasi utama"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#34495E]"
          >
            <a
              href="#masalah"
              className="py-2 hover:text-[#172B3D] transition-colors"
            >
              Masalah Lapangan
            </a>
            <a
              href="#alur-kerja"
              className="py-2 hover:text-[#172B3D] transition-colors"
            >
              Alur Kerja
            </a>
            <a
              href="#fokus-pemantauan"
              className="py-2 hover:text-[#172B3D] transition-colors"
            >
              Fokus Pemantauan
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/dashboard"
              className="inline-flex min-h-11 items-center justify-center rounded-md bg-[#172B3D] px-4 text-sm font-medium text-white transition-colors hover:bg-[#1F3950] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#172B3D]"
            >
              Coba Demo
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
              aria-expanded={mobileMenuOpen}
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#E2E7EE] text-[#172B3D] md:hidden cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Nav Menu */}
        {mobileMenuOpen && (
          <nav
            aria-label="Navigasi mobile"
            className="border-t border-[#E2E7EE] bg-white px-4 py-3 md:hidden"
          >
            <div className="flex flex-col gap-1 text-sm font-medium text-[#34495E]">
              <a
                href="#masalah"
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-11 items-center rounded px-3 hover:bg-[#F5F7FA] hover:text-[#172B3D]"
              >
                Masalah Lapangan
              </a>
              <a
                href="#alur-kerja"
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-11 items-center rounded px-3 hover:bg-[#F5F7FA] hover:text-[#172B3D]"
              >
                Alur Kerja
              </a>
              <a
                href="#fokus-pemantauan"
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-11 items-center rounded px-3 hover:bg-[#F5F7FA] hover:text-[#172B3D]"
              >
                Fokus Pemantauan
              </a>
            </div>
          </nav>
        )}
      </header>

      <main>
        {/* 2. Hero Section: 2 Kolom (Kiri: Copy & CTA, Kanan: 3 Kartu Peran Terpisah) */}
        <section className="border-b border-[#E2E7EE] bg-[#F5F7FA]">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
              {/* Left Column */}
              <div className="lg:col-span-5 space-y-6">
                <div className="h-1 w-12 rounded-full bg-[#18A999]" aria-hidden="true" />
                <h1 className="text-3xl font-semibold tracking-tight text-[#172B3D] sm:text-4xl lg:text-[42px] lg:leading-[1.16]">
                  Pantau Termin, Dokumen Klaim, dan Retensi Proyek dalam Satu Alur
                </h1>
                <p className="text-base leading-relaxed text-[#34495E]">
                  Dirancang untuk subkontraktor konstruksi kecil dan menengah agar pengajuan
                  progress claim, kelengkapan dokumen pendukung, status approval, pembayaran
                  parsial atau overdue, hingga retensi tetap rapi dan mudah dipantau.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    href="/dashboard"
                    className="inline-flex min-h-12 items-center justify-center rounded-md bg-[#172B3D] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#1F3950] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#172B3D]"
                  >
                    Coba Demo
                  </Link>
                  <a
                    href="#alur-kerja"
                    className="inline-flex min-h-12 items-center justify-center rounded-md border border-[#CBD5E1] bg-white px-5 text-sm font-medium text-[#172B3D] transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#172B3D]"
                  >
                    Lihat Alur Kerja
                  </a>
                </div>

                <p className="text-xs leading-relaxed text-[#526071]">
                  Prototype interaktif langsung terbuka di browser tanpa login, lengkap dengan
                  data simulasi subkontraktor untuk menguji alur kerja nyata.
                </p>
              </div>

              {/* Right Column: 3 Separate Role Cards */}
              <div className="lg:col-span-7">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:items-start">
                  {HERO_ROLES.map((item) => (
                    <article
                      key={item.role}
                      className={`overflow-hidden rounded-lg border border-[#DCE3EC] bg-white ${item.offsetClass}`}
                    >
                      <div className="aspect-[3/4] w-full overflow-hidden bg-[#E9EEF4]">
                        <Image
                          src={item.image}
                          alt={item.alt}
                          width={864}
                          height={1152}
                          priority
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 240px"
                          className="h-full w-full object-cover object-top"
                        />
                      </div>
                      <div className="border-t border-[#E2E7EE] p-3.5">
                        <h2 className="text-sm font-semibold text-[#172B3D]">
                          {item.role}
                        </h2>
                        <p className="mt-1 text-xs leading-relaxed text-[#34495E]">
                          {item.summary}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Masalah Umum di Lapangan (Asymmetric Editorial Ruled List) */}
        <section id="masalah" className="border-b border-[#E2E7EE] bg-white">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4 space-y-3">
                <p className="text-xs font-semibold text-[#18A999]">
                  Konteks Lapangan
                </p>
                <h2 className="text-2xl font-semibold tracking-tight text-[#172B3D] sm:text-3xl">
                  Kenapa administrasi termin sering tersendat saat proyek berjalan bersamaan
                </h2>
                <p className="text-sm leading-relaxed text-[#34495E]">
                  Saat beberapa proyek aktif berjalan paralel, masalah utamanya jarang pada
                  pekerjaan fisik, melainkan pada jejak dokumen dan status penagihan yang
                  terpisah-pisah.
                </p>
              </div>

              <div className="lg:col-span-8 divide-y divide-[#E2E7EE] border-t border-b border-[#E2E7EE]">
                {FIELD_PROBLEMS.map((problem) => (
                  <div
                    key={problem.num}
                    className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-4"
                  >
                    <span className="text-xs font-semibold tabular-nums text-[#18A999] sm:col-span-1 sm:pt-1">
                      {problem.num}
                    </span>
                    <div className="sm:col-span-11">
                      <h3 className="text-base font-semibold text-[#172B3D]">
                        {problem.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#34495E]">
                        {problem.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 4. Alur Kerja ClaimFlow (Deep Navy Band) */}
        <section id="alur-kerja" className="bg-[#172B3D] text-white">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold text-[#18A999]">
                Alur Kerja ClaimFlow
              </p>
              <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                Dari pengajuan termin sampai pembayaran dan retensi, semua tersambung
              </h2>
              <p className="text-sm leading-relaxed text-slate-300">
                Setiap tahapan saling terhubung ke data proyek yang sama, sehingga tim tidak
                perlu menyalin ulang angka di banyak file.
              </p>
            </div>

            <ol className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {WORKFLOW_STEPS.map((item) => (
                <li
                  key={item.step}
                  className="flex flex-col justify-between border-t-2 border-[#18A999] bg-white/5 p-5"
                >
                  <div>
                    <span className="text-xs font-semibold tabular-nums text-[#18A999]">
                      Tahap {item.step}
                    </span>
                    <h3 className="mt-2 text-base font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 5. Fokus Pemantauan Utama (Interactive 4-Pillar Workspace Explorer) */}
        <section id="fokus-pemantauan" className="border-b border-[#E2E7EE] bg-[#F5F7FA]">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-semibold text-[#18A999]">
                Fokus Pemantauan Utama
              </p>
              <h2 className="text-2xl font-semibold tracking-tight text-[#172B3D] sm:text-3xl">
                Empat area inti yang dipantau dalam satu workspace
              </h2>
            </div>

            {/* Interactive Tab Selector */}
            <div
              role="tablist"
              aria-label="Fokus pemantauan ClaimFlow"
              className="mt-8 flex flex-wrap gap-2 border-b border-[#DCE3EC] pb-3"
            >
              {PILLARS.map((pillar) => {
                const isSelected = pillar.id === activePillar.id;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActivePillarId(pillar.id)}
                    className={`min-h-11 rounded-md px-4 text-sm font-medium transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#172B3D] ${
                      isSelected
                        ? "bg-[#172B3D] text-white"
                        : "bg-white text-[#34495E] border border-[#DCE3EC] hover:text-[#172B3D]"
                    }`}
                  >
                    {pillar.label}
                  </button>
                );
              })}
            </div>

            {/* Active Pillar Panel */}
            <div
              role="tabpanel"
              className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-12"
            >
              <div className="lg:col-span-5 space-y-4">
                <h3 className="text-xl font-semibold text-[#172B3D]">
                  {activePillar.heading}
                </h3>
                <p className="text-sm leading-relaxed text-[#34495E]">
                  {activePillar.description}
                </p>
                <ul className="space-y-2.5 text-sm text-[#34495E]">
                  {activePillar.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#18A999]"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-2">
                  <Link
                    href={activePillar.demoHref}
                    className="inline-flex min-h-11 items-center rounded-md border border-[#172B3D] bg-white px-4 text-sm font-medium text-[#172B3D] transition-colors hover:bg-[#172B3D] hover:text-white"
                  >
                    {activePillar.demoLabel}
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-7 rounded-lg border border-[#DCE3EC] bg-white overflow-hidden">
                <div className="flex items-center justify-between border-b border-[#E2E7EE] bg-[#F5F7FA] px-5 py-3">
                  <span className="text-xs font-semibold text-[#172B3D]">
                    {activePillar.previewTitle}
                  </span>
                  <span className="text-[11px] text-[#526071]">
                    PT Maju Teknik Persada
                  </span>
                </div>
                <div className="divide-y divide-[#E2E7EE]">
                  {activePillar.previewRows.map((row) => (
                    <div
                      key={row.col1}
                      className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 text-sm"
                    >
                      <div className="min-w-0">
                        <p className="font-semibold text-[#172B3D] tabular-nums">
                          {row.col1}
                        </p>
                        <p className="text-xs text-[#34495E]">{row.col2}</p>
                      </div>
                      <span
                        className={`inline-flex items-center rounded border px-2.5 py-0.5 text-xs font-medium ${
                          BADGE_TONES[row.tone ?? "slate"]
                        }`}
                      >
                        {row.col3}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Ajakan Coba Demo */}
        <section className="bg-white">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
            <div className="flex flex-col items-start justify-between gap-6 rounded-lg border border-[#172B3D] bg-[#172B3D] px-6 py-10 text-white sm:px-10 md:flex-row md:items-center">
              <div className="max-w-xl space-y-2">
                <h2 className="text-2xl font-semibold tracking-tight text-white">
                  Lihat langsung cara ClaimFlow merapikan pengajuan termin Anda
                </h2>
                <p className="text-sm leading-relaxed text-slate-300">
                  Coba buat progress claim baru, ubah status approval, catat pembayaran
                  parsial, dan pantau retensi langsung di prototype interaktif.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Link
                  href="/dashboard"
                  className="inline-flex min-h-12 items-center justify-center rounded-md bg-[#18A999] px-6 text-sm font-semibold text-[#0A221F] transition-colors hover:bg-[#1EC1AF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Coba Demo
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Clean Minimal Editorial Footer */}
      <footer className="border-t border-[#E2E7EE] bg-[#F5F7FA]">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-4 py-10 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2">
              <ClaimFlowSymbol variant="light" size={24} />
              <span className="text-sm font-semibold text-[#172B3D]">
                Claim<span className="font-medium text-[#34495E]">Flow</span>
              </span>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-[#526071]">
              Prototype SaaS administrasi progress claim, dokumen pendukung, pembayaran
              proyek, dan retensi untuk subkontraktor konstruksi.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-[#34495E]">
            <Link href="/dashboard" className="hover:text-[#172B3D]">
              Coba Demo
            </Link>
            <Link href="/brand" className="hover:text-[#172B3D]">
              Brand Guidelines
            </Link>
            <a
              href={`https://wa.me/6285119527587?text=${encodeURIComponent(
                "Halo, saya ingin bertanya terkait ClaimFlow."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#172B3D]"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
