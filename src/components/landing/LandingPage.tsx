"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { track } from "@vercel/analytics";
import { ChevronDown, Menu, X } from "lucide-react";
import { ClaimFlowSymbol } from "@/components/shared/ClaimFlowLogo";

const FAQ_ITEMS = [
  {
    q: "Bedanya apa dengan mencatat termin di Excel dan WhatsApp?",
    a: "Di Excel dan WhatsApp, jadwal termin, kelengkapan dokumen, status revisi, pembayaran parsial, dan retensi biasanya terpisah di banyak file dan grup chat. ClaimFlow menyatukan semuanya per proyek sehingga pemilik usaha, PM, dan admin melihat status terbaru di satu tempat tanpa menyalin ulang data.",
  },
  {
    q: "Kontrak kami memakai termin milestone tetap, bukan persentase progres. Apakah tetap cocok?",
    a: "Cocok. Pada prototype ini kami menampilkan metode progress-based claim sebagai contoh, namun tipe klaim juga menyediakan opsi Milestone Termin dan Final Account. Struktur termin, dokumen, dan retensi dirancang fleksibel mengikuti ketentuan kontrak masing-masing proyek.",
  },
  {
    q: "Apakah data yang saya masukkan di demo disimpan ke server?",
    a: "Tidak. Versi ini adalah prototype interaktif tanpa backend. Seluruh perubahan proyek, klaim, pembayaran, atau pengaturan hanya tersimpan lokal di browser Anda sendiri, dan dapat dikembalikan ke data simulasi awal kapan saja lewat tombol Reset Demo Data.",
  },
  {
    q: "Bagaimana cara ikut diskusi riset 15 menit atau program pilot awal?",
    a: "Anda cukup mengisi form singkat di bagian bawah halaman ini (nama, bidang/perusahaan, dan peran Anda), lalu klik kirim untuk langsung terhubung ke WhatsApp tim ClaimFlow. Diskusi berlangsung santai selama 15 menit untuk memetakan alur termin di perusahaan Anda.",
  },
];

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
  const [activeStepIdx, setActiveStepIdx] = useState<number>(0);
  const [activePillarId, setActivePillarId] = useState<string>("claims");
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [leadName, setLeadName] = useState("");
  const [leadCompany, setLeadCompany] = useState("");
  const [leadRole, setLeadRole] = useState("Owner Subkontraktor");
  const [leadError, setLeadError] = useState<string | null>(null);

  const activePillar =
    PILLARS.find((item) => item.id === activePillarId) ?? PILLARS[0];

  const handlePilotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!leadName.trim() || !leadCompany.trim()) {
      setLeadError("Isi nama dan nama perusahaan atau bidang usaha Anda terlebih dahulu.");
      return;
    }
    setLeadError(null);
    track("pilot_form_submit", { role: leadRole });
    const message = [
      "Halo, saya ingin ikut diskusi riset / program pilot ClaimFlow.",
      `Nama: ${leadName.trim()}`,
      `Perusahaan / Bidang: ${leadCompany.trim()}`,
      `Peran: ${leadRole}`,
    ].join("\n");
    window.open(
      `https://wa.me/6285119527587?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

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
            <a
              href="#faq"
              className="py-2 hover:text-[#172B3D] transition-colors"
            >
              FAQ
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/dashboard"
              onClick={() => track("coba_demo_click", { location: "navbar" })}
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
              <a
                href="#faq"
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-11 items-center rounded px-3 hover:bg-[#F5F7FA] hover:text-[#172B3D]"
              >
                FAQ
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
                    onClick={() => track("coba_demo_click", { location: "hero" })}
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

        {/* 4. Alur Kerja ClaimFlow (Interactive Connected Stepper + Live Claim Flow) */}
        <section id="alur-kerja" className="bg-[#172B3D] text-white">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl space-y-3">
                <p className="text-xs font-semibold text-[#18A999]">
                  Alur Kerja ClaimFlow
                </p>
                <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                  Dari pengajuan termin sampai pembayaran dan retensi, semua tersambung
                </h2>
                <p className="text-sm leading-relaxed text-slate-300">
                  Klik tiap tahap di bawah untuk melihat bagaimana satu pengajuan klaim
                  mengalir dari progres lapangan hingga pembayaran parsial dan retensi.
                </p>
              </div>
              <p className="text-xs text-slate-400 tabular-nums">
                Simulasi interaktif: CLM-2026-013 (Tahap {activeStepIdx + 1} dari 4)
              </p>
            </div>

            {/* Connected Progress Stepper */}
            <div className="relative mt-10">
              {/* Desktop horizontal connector track */}
              <div
                className="pointer-events-none hidden lg:block absolute left-[12.5%] right-[12.5%] top-5 h-0.5 bg-white/15"
                aria-hidden="true"
              >
                <div
                  className="h-full bg-[#18A999] transition-all duration-300 motion-reduce:transition-none"
                  style={{ width: `${(activeStepIdx / (WORKFLOW_STEPS.length - 1)) * 100}%` }}
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {WORKFLOW_STEPS.map((item, idx) => {
                  const isActive = idx === activeStepIdx;
                  const isPassed = idx < activeStepIdx;
                  return (
                    <button
                      key={item.step}
                      type="button"
                      onClick={() => setActiveStepIdx(idx)}
                      aria-current={isActive ? "step" : undefined}
                      className={`group relative flex flex-col items-start rounded-lg border p-4 text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#18A999] ${
                        isActive
                          ? "border-[#18A999] bg-white/10"
                          : "border-white/12 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.06]"
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`inline-flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold tabular-nums transition-colors ${
                            isActive
                              ? "bg-[#18A999] text-[#0A221F]"
                              : isPassed
                                ? "bg-[#18A999]/25 text-[#5CE1D2] border border-[#18A999]/50"
                                : "bg-white/10 text-slate-300"
                          }`}
                        >
                          {item.step}
                        </span>
                        <span className="text-xs font-medium text-slate-300">
                          Tahap {item.step}
                        </span>
                      </div>
                      <h3 className="mt-3 text-sm font-semibold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-300">
                        {item.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Live Claim Visualization Panel */}
            <div className="mt-6 overflow-hidden rounded-lg border border-white/15 bg-white text-[#172B3D]">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E7EE] bg-[#F5F7FA] px-5 py-3">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-semibold text-[#172B3D] tabular-nums">
                    CLM-2026-013
                  </span>
                  <span className="text-slate-400">/</span>
                  <span className="text-[#34495E]">
                    Instalasi Electrical Gedung Perkantoran (Kontrak Rp850.000.000)
                  </span>
                </div>
                <span className="rounded bg-[#172B3D]/8 px-2.5 py-0.5 text-[11px] font-semibold text-[#172B3D]">
                  Tahap {WORKFLOW_STEPS[activeStepIdx].step}: {WORKFLOW_STEPS[activeStepIdx].title}
                </span>
              </div>

              <div className="p-5 sm:p-6">
                {activeStepIdx === 0 && (
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center">
                    <div className="md:col-span-7 space-y-3">
                      <p className="text-xs font-medium text-[#526071]">
                        Progres Pekerjaan Kumulatif (Periode Desember 2026)
                      </p>
                      <div className="flex items-baseline justify-between">
                        <span className="text-2xl font-semibold tabular-nums text-[#172B3D]">
                          80%
                        </span>
                        <span className="text-xs font-medium text-[#0F6E63] tabular-nums">
                          Sebelumnya 65% + Periode ini 15%
                        </span>
                      </div>
                      <div className="h-3 w-full overflow-hidden rounded-full bg-[#E2E7EE] flex">
                        <div className="h-full bg-[#34495E]" style={{ width: "65%" }} />
                        <div className="h-full bg-[#18A999]" style={{ width: "15%" }} />
                      </div>
                      <div className="flex flex-wrap gap-4 text-[11px] text-[#526071]">
                        <span className="inline-flex items-center gap-1.5">
                          <span className="h-2.5 w-2.5 rounded-sm bg-[#34495E]" />
                          Progres sebelumnya (65%)
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <span className="h-2.5 w-2.5 rounded-sm bg-[#18A999]" />
                          Klaim periode ini (+15%)
                        </span>
                      </div>
                    </div>

                    <div className="md:col-span-5 rounded-md border border-[#E2E7EE] bg-[#F5F7FA] p-4 space-y-2">
                      <p className="text-xs text-[#526071]">Nilai Klaim Periode Ini</p>
                      <p className="text-xl font-semibold tabular-nums text-[#172B3D]">
                        Rp127.500.000
                      </p>
                      <p className="text-xs text-[#34495E]">
                        Status awal: <strong>Draft</strong> (siap dilampiri berkas pendukung)
                      </p>
                    </div>
                  </div>
                )}

                {activeStepIdx === 1 && (
                  <div className="space-y-3">
                    <p className="text-xs font-medium text-[#526071]">
                      Dokumen Pendukung Tertaut ke CLM-2026-013 (Contoh Checklist Kontrak)
                    </p>
                    <div className="divide-y divide-[#E2E7EE] rounded-md border border-[#E2E7EE]">
                      {[
                        {
                          name: "BA_Opname_Termin3_Electrical.pdf",
                          type: "Berita Acara",
                          status: "Verified",
                          tone: "teal" as const,
                        },
                        {
                          name: "Progress_Report_80pct_Des2026.pdf",
                          type: "Progress Report",
                          status: "Verified",
                          tone: "teal" as const,
                        },
                        {
                          name: "INV-MTP-2026-013_Waskita.pdf",
                          type: "Invoice",
                          status: "Pending Review",
                          tone: "navy" as const,
                        },
                      ].map((doc) => (
                        <div
                          key={doc.name}
                          className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-sm"
                        >
                          <div>
                            <p className="font-medium text-[#172B3D]">{doc.name}</p>
                            <p className="text-xs text-[#526071]">{doc.type}</p>
                          </div>
                          <span
                            className={`rounded border px-2.5 py-0.5 text-xs font-medium ${BADGE_TONES[doc.tone]}`}
                          >
                            {doc.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeStepIdx === 2 && (
                  <div className="space-y-4">
                    <p className="text-xs font-medium text-[#526071]">
                      Riwayat Perpindahan Status Approval (Validasi Workflow)
                    </p>
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                      {[
                        { label: "Draft", note: "Disusun admin", active: false, done: true },
                        { label: "Submitted", note: "Terkirim ke QS", active: false, done: true },
                        { label: "Under Review", note: "Verifikasi berkas", active: false, done: true },
                        { label: "Approved", note: "Invoice terbentuk", active: true, done: false },
                      ].map((st) => (
                        <div
                          key={st.label}
                          className={`rounded-md border p-3.5 ${
                            st.active
                              ? "border-[#18A999] bg-[#18A999]/10"
                              : "border-[#E2E7EE] bg-[#F5F7FA]"
                          }`}
                        >
                          <p
                            className={`text-xs font-semibold ${
                              st.active ? "text-[#0F6E63]" : "text-[#172B3D]"
                            }`}
                          >
                            {st.label}
                          </p>
                          <p className="mt-1 text-[11px] text-[#526071]">{st.note}</p>
                        </div>
                      ))}
                    </div>
                    <p className="text-xs text-[#34495E]">
                      Jika berkas kurang, status dapat dialihkan ke <strong>Revision Required</strong>{" "}
                      beserta catatan revisi yang tercatat di timeline.
                    </p>
                  </div>
                )}

                {activeStepIdx === 3 && (
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
                    <div className="md:col-span-7 rounded-md border border-[#E2E7EE] bg-[#F5F7FA] p-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <p className="text-xs font-semibold text-[#172B3D]">
                          Pencatatan Pembayaran Parsial (INV-MTP-2026-013)
                        </p>
                        <span
                          className={`rounded border px-2 py-0.5 text-[11px] font-medium ${BADGE_TONES.amber}`}
                        >
                          Partially Paid
                        </span>
                      </div>
                      <div className="grid grid-cols-3 gap-2 text-xs">
                        <div>
                          <p className="text-[#526071]">Nilai Invoice</p>
                          <p className="mt-0.5 font-semibold tabular-nums text-[#172B3D]">
                            Rp127.500.000
                          </p>
                        </div>
                        <div>
                          <p className="text-[#526071]">Diterima</p>
                          <p className="mt-0.5 font-semibold tabular-nums text-[#0F6E63]">
                            Rp50.000.000
                          </p>
                        </div>
                        <div>
                          <p className="text-[#526071]">Sisa Tagihan</p>
                          <p className="mt-0.5 font-semibold tabular-nums text-amber-800">
                            Rp77.500.000
                          </p>
                        </div>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-[#DCE3EC]">
                        <div className="h-full bg-[#18A999]" style={{ width: "39%" }} />
                      </div>
                    </div>

                    <div className="md:col-span-5 rounded-md border border-[#E2E7EE] bg-[#F5F7FA] p-4 space-y-2">
                      <div className="flex items-center justify-between">
                        <p className="text-xs font-semibold text-[#172B3D]">
                          Retensi Proyek (5%)
                        </p>
                        <span
                          className={`rounded border px-2 py-0.5 text-[11px] font-medium ${BADGE_TONES.slate}`}
                        >
                          Held
                        </span>
                      </div>
                      <p className="text-lg font-semibold tabular-nums text-[#172B3D]">
                        Rp42.500.000
                      </p>
                      <p className="text-xs text-[#526071]">
                        Syarat rilis: 180 hari setelah FHO (tercatat per kontrak proyek).
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Visualizer Controls */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E7EE] bg-[#F5F7FA] px-5 py-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={activeStepIdx === 0}
                    onClick={() => setActiveStepIdx((i) => Math.max(0, i - 1))}
                    className="inline-flex min-h-9 items-center rounded border border-[#CBD5E1] bg-white px-3 text-xs font-medium text-[#172B3D] hover:bg-slate-50 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                  >
                    Tahap Sebelumnya
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveStepIdx((i) => (i + 1) % WORKFLOW_STEPS.length)
                    }
                    className="inline-flex min-h-9 items-center rounded bg-[#172B3D] px-3 text-xs font-medium text-white hover:bg-[#1F3950] cursor-pointer"
                  >
                    {activeStepIdx === WORKFLOW_STEPS.length - 1
                      ? "Ulangi dari Tahap 01"
                      : "Tahap Berikutnya"}
                  </button>
                </div>

                <Link
                  href="/claims/new?projectId=proj-1"
                  onClick={() =>
                    track("coba_demo_click", { location: "workflow_visualizer" })
                  }
                  className="text-xs font-semibold text-[#172B3D] underline underline-offset-4 hover:text-[#18A999]"
                >
                  Coba langsung alur ini di Demo
                </Link>
              </div>
            </div>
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

        {/* 6. FAQ Spesifik Subkontraktor */}
        <section id="faq" className="border-b border-[#E2E7EE] bg-white">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4 space-y-2">
                <p className="text-xs font-semibold text-[#18A999]">
                  Pertanyaan Umum
                </p>
                <h2 className="text-2xl font-semibold tracking-tight text-[#172B3D]">
                  Hal yang sering ditanyakan tim subkontraktor
                </h2>
                <p className="text-sm leading-relaxed text-[#34495E]">
                  Jawaban singkat mengenai kecocokan alur kerja, status prototype, dan cara
                  mengikuti riset awal.
                </p>
              </div>

              <div className="lg:col-span-8 divide-y divide-[#E2E7EE] border-t border-b border-[#E2E7EE]">
                {FAQ_ITEMS.map((item, idx) => {
                  const isOpen = openFaqIdx === idx;
                  return (
                    <div key={item.q}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                        className="flex min-h-14 w-full items-center justify-between gap-4 py-4 text-left text-sm font-semibold text-[#172B3D] hover:text-[#18A999] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#172B3D]"
                      >
                        <span>{item.q}</span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-[#34495E] transition-transform ${
                            isOpen ? "rotate-180" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      {isOpen && (
                        <p className="pb-4 pr-6 text-sm leading-relaxed text-[#34495E]">
                          {item.a}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 7. Ajakan Ikut Riset / Daftar Pilot & Coba Demo */}
        <section id="daftar-pilot" className="bg-white">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
            <div className="grid grid-cols-1 gap-8 rounded-lg border border-[#172B3D] bg-[#172B3D] p-6 text-white sm:p-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6 space-y-4">
                <p className="text-xs font-semibold text-[#18A999]">
                  Program Validasi & Pilot Awal
                </p>
                <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                  Ikut diskusi 15 menit atau coba langsung prototype ClaimFlow
                </h2>
                <p className="text-sm leading-relaxed text-slate-300">
                  Kami sedang mewawancarai pemilik subkontraktor, project manager, dan admin
                  proyek untuk memastikan alur ClaimFlow benar-benar sesuai kebutuhan lapangan.
                </p>
                <div className="pt-1">
                  <Link
                    href="/dashboard"
                    onClick={() => track("coba_demo_click", { location: "bottom_cta" })}
                    className="inline-flex min-h-12 items-center justify-center rounded-md border border-white/25 bg-white/10 px-6 text-sm font-semibold text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    Coba Demo Interaktif
                  </Link>
                </div>
              </div>

              <form
                onSubmit={handlePilotSubmit}
                className="lg:col-span-6 rounded-md bg-white p-5 text-[#172B3D] space-y-3.5"
              >
                <div>
                  <h3 className="text-sm font-semibold text-[#172B3D]">
                    Daftar Diskusi Riset / Pilot Awal
                  </h3>
                  <p className="mt-0.5 text-xs text-[#526071]">
                    Isi singkat di bawah ini untuk lanjut otomatis ke WhatsApp tim ClaimFlow.
                  </p>
                </div>

                {leadError && (
                  <p className="rounded border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                    {leadError}
                  </p>
                )}

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="pilot-name"
                      className="mb-1 block text-xs font-medium text-[#34495E]"
                    >
                      Nama Anda
                    </label>
                    <input
                      id="pilot-name"
                      type="text"
                      value={leadName}
                      onChange={(e) => setLeadName(e.target.value)}
                      placeholder="Contoh: Budi Santoso"
                      className="h-10 w-full rounded-md border border-[#CBD5E1] px-3 text-sm text-[#172B3D] placeholder:text-slate-400 focus:border-[#172B3D] focus:outline-none focus:ring-2 focus:ring-[#172B3D]/15"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="pilot-company"
                      className="mb-1 block text-xs font-medium text-[#34495E]"
                    >
                      Perusahaan / Bidang
                    </label>
                    <input
                      id="pilot-company"
                      type="text"
                      value={leadCompany}
                      onChange={(e) => setLeadCompany(e.target.value)}
                      placeholder="Contoh: Subkon MEP / PT ..."
                      className="h-10 w-full rounded-md border border-[#CBD5E1] px-3 text-sm text-[#172B3D] placeholder:text-slate-400 focus:border-[#172B3D] focus:outline-none focus:ring-2 focus:ring-[#172B3D]/15"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="pilot-role"
                    className="mb-1 block text-xs font-medium text-[#34495E]"
                  >
                    Peran Utama
                  </label>
                  <select
                    id="pilot-role"
                    value={leadRole}
                    onChange={(e) => setLeadRole(e.target.value)}
                    className="h-10 w-full rounded-md border border-[#CBD5E1] bg-white px-3 text-sm text-[#172B3D] focus:border-[#172B3D] focus:outline-none focus:ring-2 focus:ring-[#172B3D]/15"
                  >
                    <option value="Owner Subkontraktor">Owner / Direktur Subkontraktor</option>
                    <option value="Project Manager">Project Manager / Site Manager</option>
                    <option value="Admin Proyek / Finance">Admin Proyek / Finance</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="inline-flex min-h-11 w-full items-center justify-center rounded-md bg-[#18A999] px-5 text-sm font-semibold text-[#0A221F] transition-colors hover:bg-[#1EC1AF] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#172B3D]"
                >
                  Kirim & Lanjut ke WhatsApp
                </button>
              </form>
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
