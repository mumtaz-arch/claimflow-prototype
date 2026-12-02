# TESTING CHECKLIST — ClaimFlow Prototype

## Automated Checks
- [ ] `npm run typecheck` (TypeScript strict, 0 errors)
- [ ] `npm run test:calc` (Unit/assertion check kalkulasi finansial & konsistensi seed data)
- [ ] `npm run lint` (ESLint, 0 errors)
- [ ] `npm run build` (Next.js production build sukses)

## Functional & Navigation Checks
- [ ] Sidebar navigasi membuka semua 8 halaman utama (`/dashboard`, `/projects`, `/claims`, `/documents`, `/payments`, `/retention`, `/reports`, `/settings`)
- [ ] Dashboard menampilkan KPI konsisten yang dihitung dari data mock (bukan angka hardcoded)
- [ ] Create Project validasi field wajib, nilai kontrak positif, End Date >= Start Date
- [ ] Project Detail menampilkan 4 tab (Overview, Claims, Documents, Payments) dengan data proyek terkait
- [ ] Create Progress Claim menghitung Total Progress, menolak >100% dan nilai negatif
- [ ] Edit Draft Claim tersimpan dan memperbarui nominal/periode
- [ ] Transisi status Claim mematuhi aturan workflow + menampilkan catatan revisi & timeline
- [ ] Simulasi Upload & Download dokumen berjalan + status verifikasi bisa diperbarui
- [ ] Record Payment mendukung pembayaran parsial, menolak overpayment, memperbarui status & outstanding
- [ ] Update Retention Status per proyek berjalan dan tercatat di aktivitas
- [ ] Export CSV pada halaman Reports menghasilkan file `.csv` valid dari data terfilter
- [ ] Company Settings menyimpan perubahan ke `localStorage` dan bertahan setelah refresh
- [ ] Tombol Reset Demo Data mengembalikan seluruh state ke seed awal

## End-to-End Demo Scenario (15 Langkah)
1. [ ] Buka Dashboard (`/dashboard`)
2. [ ] Lihat proyek aktif termasuk *Instalasi Electrical Gedung Perkantoran* (Rp850.000.000)
3. [ ] Masuk ke Project Detail proyek tersebut
4. [ ] Lihat progres pekerjaan & klaim yang sudah ada
5. [ ] Buka Progress Claims (`/claims`)
6. [ ] Buat klaim baru (`/claims/new`) untuk proyek tersebut
7. [ ] Isi periode, progres, dan nilai klaim
8. [ ] Tambahkan dokumen pendukung pada form
9. [ ] Simpan sebagai Draft
10. [ ] Submit Claim dari halaman detail klaim
11. [ ] Lihat perubahan status di badge & timeline
12. [ ] Simulasikan Under Review -> Approve Claim
13. [ ] Catat pembayaran sebagian (partial payment)
14. [ ] Lihat sisa outstanding payment terhitung otomatis di detail & halaman Payments/Dashboard
15. [ ] Buka halaman Retention (`/retention`) untuk memantau dana yang ditahan
