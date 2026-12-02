# PROJECT OVERVIEW — ClaimFlow

## Ringkasan Produk
**ClaimFlow** adalah prototype interaktif high-fidelity untuk SaaS B2B administrasi pembayaran proyek konstruksi yang ditujukan bagi subkontraktor kecil hingga menengah (MEP, listrik, plumbing, HVAC, interior, dan spesialis lainnya).

Fokus alur kerja utama:
`Progress Claim -> Document Readiness -> Claim Status -> Payment Tracking -> Retention Monitoring`

## Acuan Konsep & Status Validasi
Prototype ini dibangun berdasarkan `claimflow_dokumen_konsep_validasi.md`. Seluruh masalah, alur kerja, struktur dokumen, dan skema retensi yang ditampilkan merupakan **hipotesis produk** yang dirancang untuk diuji melalui *customer discovery interview* dan *usability testing* (bukan fakta yang sudah tervalidasi).

## Persona Utama (Prototype Single-Workspace)
- **Owner / Director:** Memantau total nilai kontrak, outstanding claims, overdue payments, dan dana retensi lintas proyek.
- **Project Manager:** Memantau progres fisik pekerjaan, pengajuan progress claim, dan kelengkapan dokumen lapangan.
- **Admin Project / Finance:** Membuat pengajuan termin, mengelola dokumen pendukung, memperbarui status approval, mencatat pembayaran (termasuk parsial), dan mengekspor laporan.

## Perusahaan Demo
- **Nama:** PT Maju Teknik Persada
- **Bidang:** Electrical & Mechanical Subcontractor
- **Proyek Demo Utama:** Instalasi Electrical Gedung Perkantoran (Nilai Kontrak: Rp850.000.000)

## Struktur Halaman
| Route | Modul | Fungsi Utama |
| :--- | :--- | :--- |
| `/dashboard` | Overview | Ringkasan metrik, grafik finansial, klaim terbaru, peringatan pembayaran, ringkasan proyek |
| `/projects` | Projects | Daftar proyek, search/filter/sort, buat proyek baru |
| `/projects/[id]` | Project Detail | Tab Overview, Claims, Documents, Payments, timeline aktivitas |
| `/claims` | Progress Claims | Daftar klaim, filter status/proyek, navigasi detail & buat klaim |
| `/claims/new` | Create Claim | Form pengajuan progress claim dengan kalkulasi & validasi otomatis |
| `/claims/[id]` | Claim Detail | Detail klaim, dokumen, workflow transisi status tervalidasi, catatan revisi, catat pembayaran |
| `/documents` | Documents | Daftar dokumen pendukung, simulasi upload & download, status verifikasi, catatan checklist fleksibel |
| `/payments` | Payments | Monitoring pembayaran (Unpaid, Partially Paid, Paid, Overdue) & catat pembayaran parsial/penuh |
| `/retention` | Retention | Monitoring retensi per proyek (rate & syarat pelepasan spesifik kontrak) dan update status |
| `/reports` | Reports | Ringkasan proyek, klaim, outstanding, retensi dengan filter & export CSV nyata |
| `/settings` | Company Settings | Pengaturan profil perusahaan & tombol Reset Demo Data |
