# PROTOTYPE SCOPE & ASSUMPTIONS — ClaimFlow

## Dalam Ruang Lingkup (In-Scope)
- Aplikasi web desktop-first (target `1440×900`, usable pada `1280×720`) berbasis Next.js App Router, React, TypeScript, Tailwind CSS, Lucide Icons, dan Recharts.
- Persistensi lokal menggunakan `localStorage` dengan seed data realistis dan fitur **Reset Demo Data**.
- Seluruh alur interaktif inti: CRUD proyek, buat & edit draft klaim, transisi status klaim dengan validasi, simulasi upload/verifikasi/download dokumen, pencatatan pembayaran parsial/penuh, update status retensi, ekspor CSV laporan, dan pengaturan perusahaan.

## Di Luar Ruang Lingkup (Out-of-Scope)
- Backend, database produksi (Supabase/Postgres), cloud file storage.
- Autentikasi pengguna, RBAC/multi-tenant permission kompleks.
- Payment gateway (DOKU), pengiriman email/WhatsApp API, integrasi kontraktor eksternal, atau AI API.
- Modul ERP konstruksi: Payroll, HR, Inventory, Procurement, Accounting penuh, CRM, Attendance, General Contractor Management.

## Asumsi Produk (Belum Tervalidasi)
> Semua poin di bawah adalah **asumsi kerja** yang perlu diuji saat *customer discovery interview*:
1. **Metode Klaim:** Prototype menggunakan metode *progress-based claim* (persentase progres kumulatif). Pada praktik nyata, struktur termin dapat berupa milestone tetap, unit price/opname, atau kombinasi sesuai kontrak.
2. **Checklist Dokumen:** Jenis dokumen (Invoice, Berita Acara, Progress Report, Work Completion Evidence, PO, Delivery Note) adalah contoh fleksibel yang dapat berbeda antar kontraktor utama/kontrak.
3. **Aturan Retensi:** Persentase retensi (mis. 5%) dan syarat pelepasannya (masa pemeliharaan 90–180 hari / FHO) disimpan per proyek karena tidak seragam untuk semua kontrak.
4. **Kalkulasi Pajak & Potongan:** PPN, PPh, uang muka (DP), dan potongan denda tidak di-hardcode pada prototype agar tidak menyesatkan sebelum divalidasi dengan kontrak nyata.
5. **Simulasi Workflow:** Transisi status klaim (`Draft -> Submitted -> Under Review -> Revision Required / Approved / Rejected -> Paid`) hanya simulasi internal dan tidak mengirim dokumen sungguhan ke kontraktor utama.
