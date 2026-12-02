# TESTING CHECKLIST — ClaimFlow Prototype

## Automated Checks
- [x] `npm run typecheck` (TypeScript strict, 0 errors)
- [x] `npm run test:calc` (Assertion check kalkulasi finansial & integritas seed data lulus)
- [x] `npm run lint` (ESLint, 0 errors, 0 warnings)
- [x] `npm run build` (Next.js production build sukses untuk 13 route)

## Functional & Navigation Checks
- [x] Sidebar navigasi membuka semua 8 halaman utama (`/dashboard`, `/projects`, `/claims`, `/documents`, `/payments`, `/retention`, `/reports`, `/settings`)
- [x] Dashboard menampilkan KPI konsisten yang dihitung dari data mock (bukan angka hardcoded)
- [x] Create Project validasi field wajib, nilai kontrak positif, End Date >= Start Date
- [x] Project Detail menampilkan 4 tab (Overview, Claims, Documents, Payments) dengan data proyek terkait
- [x] Create Progress Claim menghitung Total Progress, menolak >100% dan nilai negatif
- [x] Edit Draft Claim tersimpan dan memperbarui nominal/periode
- [x] Transisi status Claim mematuhi aturan workflow + menampilkan catatan revisi & timeline
- [x] Simulasi Upload & Download dokumen berjalan + status verifikasi bisa diperbarui
- [x] Record Payment mendukung pembayaran parsial, menolak overpayment, memperbarui status & outstanding
- [x] Update Retention Status per proyek berjalan dan tercatat di aktivitas
- [x] Export CSV pada halaman Reports menghasilkan file `.csv` valid dari data terfilter
- [x] Company Settings menyimpan perubahan ke `localStorage` dan bertahan setelah refresh
- [x] Tombol Reset Demo Data mengembalikan seluruh state ke seed awal

## End-to-End Demo Scenario (15 Langkah — Diverifikasi via Browser)
1. [x] Buka Dashboard (`/dashboard`) — HTTP 200, 0 console error
2. [x] Lihat proyek aktif termasuk *Instalasi Electrical Gedung Perkantoran* (Rp850.000.000)
3. [x] Masuk ke Project Detail proyek tersebut (`/projects/proj-1`)
4. [x] Lihat progres pekerjaan (65%) & tab Claims, Documents, Payments
5. [x] Buka Progress Claims (`/claims`)
6. [x] Buat klaim baru (`/claims/new`) untuk proyek tersebut (`CLM-2026-013`)
7. [x] Isi periode ("Desember 2026"), progres (+15% -> 80%), dan nilai klaim (Rp127.500.000)
8. [x] Tambahkan dokumen pendukung (`BA_Opname_Termin3.pdf`) pada form
9. [x] Simpan sebagai Draft
10. [x] Submit Claim dari halaman detail klaim
11. [x] Lihat perubahan status di badge & timeline
12. [x] Simulasikan Under Review -> Approve Claim (otomatis membentuk invoice `INV-MTP-2026-013`)
13. [x] Catat pembayaran sebagian (Rp50.000.000)
14. [x] Lihat sisa outstanding payment terhitung otomatis (Rp77.500.000, status Partially Paid)
15. [x] Buka halaman Retention (`/retention`) & Reset Demo Data -> refresh berhasil mengembalikan kondisi awal
