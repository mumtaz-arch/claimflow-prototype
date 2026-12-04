import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "ClaimFlow — Construction Progress Claim & Payment Tracking",
    short_name: "ClaimFlow",
    description:
      "Administrasi progress claim, dokumen pendukung, pembayaran proyek, dan retensi untuk subkontraktor konstruksi.",
    start_url: "/dashboard",
    display: "standalone",
    background_color: "#F5F7FA",
    theme_color: "#172B3D",
    icons: [
      {
        src: "/brand/app-icon.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/brand/favicon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
