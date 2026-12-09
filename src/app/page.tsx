import type { Metadata } from "next";
import { LandingPage } from "@/components/landing/LandingPage";

export const metadata: Metadata = {
  title:
    "ClaimFlow — Aplikasi Termin, Progress Claim & Retensi Proyek Konstruksi",
  description:
    "Kelola progress claim subkontraktor konstruksi, kelengkapan dokumen klaim proyek, pelacakan status approval termin, pembayaran parsial dan tagihan overdue, serta pemantauan retensi dalam satu alur.",
  keywords: [
    "aplikasi termin proyek konstruksi",
    "manajemen progress claim subkontraktor",
    "pencatatan termin dan retensi proyek",
    "pengelolaan dokumen klaim proyek",
    "pelacakan status approval termin",
    "monitoring pembayaran parsial konstruksi",
    "pemantauan retensi konstruksi",
  ],
  alternates: {
    canonical: "https://claimflow-prototype.vercel.app/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title:
      "ClaimFlow — Aplikasi Termin, Progress Claim & Retensi Proyek Konstruksi",
    description:
      "Platform untuk subkontraktor konstruksi kecil dan menengah dalam memantau progress claim, dokumen pendukung, status approval, pembayaran parsial atau overdue, dan retensi proyek.",
    url: "https://claimflow-prototype.vercel.app/",
    siteName: "ClaimFlow",
    locale: "id_ID",
    type: "website",
    images: [
      {
        url: "/brand/og-banner.png",
        width: 1920,
        height: 1080,
        alt: "ClaimFlow — Aplikasi termin, progress claim, dokumen pendukung, dan retensi proyek konstruksi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "ClaimFlow — Aplikasi Termin, Progress Claim & Retensi Proyek Konstruksi",
    description:
      "Pantau progress claim, kelengkapan dokumen pendukung, status approval termin, pembayaran parsial atau overdue, dan retensi proyek konstruksi.",
    images: ["/brand/og-banner.png"],
  },
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://claimflow-prototype.vercel.app/#organization",
      name: "ClaimFlow",
      url: "https://claimflow-prototype.vercel.app/",
      logo: {
        "@type": "ImageObject",
        url: "https://claimflow-prototype.vercel.app/brand/app-icon.png",
        width: 512,
        height: 512,
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://claimflow-prototype.vercel.app/#website",
      url: "https://claimflow-prototype.vercel.app/",
      name: "ClaimFlow",
      inLanguage: "id-ID",
      publisher: {
        "@id": "https://claimflow-prototype.vercel.app/#organization",
      },
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://claimflow-prototype.vercel.app/#software",
      name: "ClaimFlow",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      inLanguage: "id-ID",
      url: "https://claimflow-prototype.vercel.app/",
      description:
        "Aplikasi berbasis web untuk subkontraktor konstruksi kecil dan menengah dalam mengelola pengajuan progress claim atau termin, kelengkapan dokumen pendukung, pelacakan status approval, pemantauan pembayaran parsial dan tagihan overdue, serta retensi proyek.",
      featureList: [
        "Pengajuan dan pemantauan progress claim / termin proyek konstruksi",
        "Pengelolaan kelengkapan dokumen pendukung klaim",
        "Pelacakan status approval termin dari Draft hingga Paid",
        "Monitoring pembayaran parsial dan tagihan jatuh tempo (overdue)",
        "Pemantauan retensi dan syarat pelepasan per kontrak proyek",
      ],
      publisher: {
        "@id": "https://claimflow-prototype.vercel.app/#organization",
      },
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />
      <LandingPage />
    </>
  );
}
