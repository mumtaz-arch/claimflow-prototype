import type { Metadata } from "next";
import { Inter } from "next/font/google";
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
  title: "ClaimFlow — Construction Progress Claim & Payment Tracking",
  description:
    "Platform administrasi progress claim, dokumen pendukung, pembayaran proyek, dan retensi untuk subkontraktor konstruksi.",
  icons: {
    icon: [
      { url: "/brand/favicon.svg", type: "image/svg+xml" },
      { url: "/brand/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/brand/app-icon.png", sizes: "512x512", type: "image/png" }],
  },
  openGraph: {
    title: "ClaimFlow — Project Claims, Under Control.",
    description:
      "Pantau progress claim, dokumen pendukung, status approval, pembayaran, dan retensi proyek konstruksi dalam satu platform.",
    url: "https://claimflow-prototype.vercel.app",
    siteName: "ClaimFlow",
    images: [
      {
        url: "/brand/og-banner.png",
        width: 1920,
        height: 1080,
        alt: "ClaimFlow — Project Claims, Under Control.",
      },
    ],
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ClaimFlow — Project Claims, Under Control.",
    description:
      "Pantau progress claim, dokumen pendukung, pembayaran, dan retensi proyek konstruksi.",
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
      </body>
    </html>
  );
}
