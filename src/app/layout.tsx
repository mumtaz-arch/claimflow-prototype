import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { ClaimFlowProvider } from "@/hooks/useClaimFlowStore";
import { AppShell } from "@/components/layout/AppShell";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://claimflow-prototype.vercel.app"),
  title: {
    default: "ClaimFlow — Aplikasi Termin & Progress Claim Proyek Konstruksi",
    template: "%s | ClaimFlow",
  },
  description:
    "Prototype aplikasi manajemen progress claim, kelengkapan dokumen klaim, status approval termin, pembayaran parsial dan overdue, serta pemantauan retensi untuk subkontraktor konstruksi.",
  // Default noindex for internal interactive demo routes; overridden to index on public landing page
  robots: {
    index: false,
    follow: true,
  },
  icons: {
    icon: [
      { url: "/brand/favicon.svg", type: "image/svg+xml" },
      { url: "/brand/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/brand/app-icon.png", sizes: "512x512", type: "image/png" }],
  },
  openGraph: {
    title: "ClaimFlow — Aplikasi Termin & Progress Claim Proyek Konstruksi",
    description:
      "Kelola progress claim, dokumen pendukung, status approval termin, pembayaran parsial atau overdue, dan retensi proyek konstruksi dalam satu alur.",
    url: "https://claimflow-prototype.vercel.app/",
    siteName: "ClaimFlow",
    images: [
      {
        url: "/brand/og-banner.png",
        width: 1920,
        height: 1080,
        alt: "ClaimFlow — Aplikasi manajemen progress claim, dokumen, pembayaran, dan retensi proyek konstruksi",
      },
    ],
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ClaimFlow — Aplikasi Termin & Progress Claim Proyek Konstruksi",
    description:
      "Pantau progress claim, dokumen pendukung, status approval, pembayaran parsial atau overdue, dan retensi proyek konstruksi.",
    images: ["/brand/og-banner.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={inter.variable}>
      <body className="font-sans antialiased">
        <ClaimFlowProvider>
          <AppShell>{children}</AppShell>
        </ClaimFlowProvider>
        <Analytics />
      </body>
    </html>
  );
}
