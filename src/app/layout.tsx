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
  title: "ClaimFlow — Construction Progress Claim & Payment Tracking",
  description:
    "Prototype administrasi progress claim, dokumen pendukung, pembayaran proyek, dan retensi untuk subkontraktor konstruksi.",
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
