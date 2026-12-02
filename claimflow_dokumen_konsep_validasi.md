# CLAIMFLOW

**Sistem administrasi proyek untuk membantu kontraktor dan subkontraktor memantau termin, pengajuan klaim pekerjaan, dokumen, pembayaran, dan retensi.**

* **Jenis Dokumen:** Dokumen konsep produk & rencana validasi pasar
* **Versi:** Versi kerja 1.0
* **Tanggal:** 2 Desember 2026
* **Disiapkan untuk:** Proses Customer Discovery

> **Status dokumen: HIPOTESIS PRODUK - BELUM TERVALIDASI**
>
> ClaimFlow masih berupa konsep yang perlu diuji melalui wawancara calon pelanggan, observasi workflow, dan eksperimen *willingness to pay*. Dokumen ini bukan bukti bahwa pasar sudah membutuhkan atau bersedia membayar produk.

### Tujuan Dokumen
Menjadi acuan bersama sebelum pengembangan: menjelaskan masalah yang ingin diselesaikan, siapa calon penggunanya, bagaimana solusi dirancang, bagaimana bisnis menghasilkan pendapatan, serta bukti apa yang harus dikumpulkan sebelum keputusan **GO/NO-GO**.

---

## Ringkasan Eksekutif

ClaimFlow adalah konsep Micro-SaaS B2B untuk membantu usaha jasa konstruksi mengelola administrasi pembayaran proyek. Fokus awalnya bukan menggantikan software akuntansi, ERP, atau sistem manajemen proyek penuh, melainkan merapikan satu workflow yang spesifik: jadwal termin, pengajuan klaim/*progress billing*, dokumen pendukung, status pembayaran, follow-up, dan retensi.

**Keputusan saat ini:** Lanjutkan validasi masalah, jangan langsung membangun aplikasi. Target awal adalah 20 wawancara dengan pemilik kontraktor, subkontraktor, admin proyek, dan staf keuangan. Validasi harus menguji kejadian nyata, frekuensi, dampak, solusi saat ini, proses pembelian, dan kesediaan membayar.

| Elemen | Definisi Kerja |
| :--- | :--- |
| **Nama kerja** | ClaimFlow (nama sementara; cek merek dan domain sebelum peluncuran). |
| **Kategori** | Vertical B2B SaaS / administrasi proyek konstruksi. |
| **Pengguna** | Admin proyek, staf keuangan, project manager, pemilik kontraktor/subkontraktor. |
| **Pembeli** | Pemilik usaha, direktur, kepala keuangan/operasional, sesuai struktur perusahaan. |
| **Masalah hipotesis** | Informasi termin, dokumen klaim, tagihan, pembayaran, dan retensi tersebar di spreadsheet, chat, email, atau folder. |
| **Model awal** | Subscription per perusahaan dengan batas proyek/pengguna; harga diuji, bukan dianggap final. |
| **Status** | Belum ada bukti wawancara atau transaksi yang membuktikan *product-market fit*. |

---

## Daftar Isi

1. [Definisi produk dan batas ruang lingkup](#1-definisi-produk-dan-batas-ruang-lingkup)
2. [Masalah yang ingin diuji](#2-masalah-yang-ingin-diuji)
3. [Target pelanggan dan persona](#3-target-pelanggan-dan-persona)
4. [Jobs-to-be-done dan alur kerja](#4-jobs-to-be-done-dan-alur-kerja)
5. [Solusi dan value proposition](#5-solusi-dan-value-proposition)
6. [Rancangan fitur MVP](#6-rancangan-fitur-mvp)
7. [User journey](#7-user-journey)
8. [Model bisnis dan pricing hypothesis](#8-model-bisnis-dan-pricing-hypothesis)
9. [Kompetitor dan alternatif](#9-kompetitor-dan-alternatif)
10. [Arsitektur teknis](#10-arsitektur-teknis)
11. [Strategi distribusi dan pemasaran](#11-strategi-distribusi-dan-pemasaran)
12. [Rencana validasi 20 responden](#12-rencana-validasi-20-responden)
13. [Metrik dan kriteria GO/NO-GO](#13-metrik-dan-kriteria-gono-go)
14. [Risiko dan mitigasi](#14-risiko-dan-mitigasi)
15. [Roadmap 6 minggu setelah validasi](#15-roadmap-6-minggu-setelah-validasi)
16. [Asumsi, batasan, dan referensi kerja](#16-asumsi-batasan-dan-referensi-kerja)

---

## 1. Definisi Produk dan Batas Ruang Lingkup

* **One-line pitch:** ClaimFlow membantu kontraktor dan subkontraktor memantau administrasi pembayaran proyek—mulai dari termin dan dokumen pengajuan sampai status pembayaran serta retensi dalam satu tempat.
* **Apa yang ClaimFlow bukan:** Bukan software akuntansi penuh, bukan ERP konstruksi, bukan aplikasi untuk menentukan hak hukum atas pembayaran, bukan platform tender, dan bukan pengganti kontrak atau persetujuan resmi.
* **Ruang lingkup awal:** Satu perusahaan mengelola beberapa proyek. Setiap proyek memiliki data kontrak, jadwal termin, item pengajuan/tagihan, dokumen pendukung, status pembayaran, catatan follow-up, dan informasi retensi bila relevan.
* **Prinsip produk:** Sederhana untuk usaha kecil/menengah; fokus pada visibilitas administrasi; minim input berulang; status dan tanggal mudah dipahami; ekspor data tersedia; aman untuk data antarperusahaan.

---

## 2. Masalah yang Ingin Diuji

* **Problem hypothesis:** Dalam sebagian usaha konstruksi, pencatatan termin, *progress billing*, dokumen klaim, bukti pembayaran, dan retensi mungkin tersebar di Excel, WhatsApp, email, dan folder. Kondisi ini berpotensi menyulitkan pelacakan status, penyiapan dokumen, dan koordinasi follow-up.
* **Penting: jangan menganggap semua kontraktor mengalami masalah ini.** Sebagian perusahaan mungkin sudah memiliki ERP, software akuntansi, staf administrasi yang mapan, atau proses manual yang dianggap cukup. Riset harus menemukan segmen yang benar-benar merasakan masalah dan memiliki alasan ekonomi untuk berubah.
* **Contoh situasi yang perlu diverifikasi:** Admin kesulitan mengetahui termin mana yang sudah diajukan; dokumen pendukung harus dicari ulang; status pembayaran tidak terlihat oleh pemilik; follow-up terlambat; nilai retensi atau tanggal pelepasannya tidak terpantau; rekap proyek memerlukan waktu lama.
* **Dampak yang perlu diukur:** Waktu kerja untuk membuat rekap; jumlah revisi dokumen; frekuensi status tidak diketahui; nilai tagihan yang terlambat ditindaklanjuti; keterlambatan cashflow; biaya software atau tenaga administrasi; risiko salah input.

---

## 3. Target Pelanggan dan Persona

* **Segmen awal yang disarankan:** Kontraktor kecil/menengah dan subkontraktor yang mengelola beberapa proyek, menggunakan pembayaran bertahap, dan belum memiliki workflow administrasi klaim/pembayaran yang terintegrasi.

### Persona
* **Persona A — Pemilik kontraktor:** Pemilik/direktur usaha. Peduli arus kas, status tagihan, profitabilitas proyek, dan kontrol lintas proyek. Biasanya menjadi pembeli atau pemberi persetujuan.
* **Persona B — Admin proyek/keuangan:** Mengumpulkan dokumen, memperbarui spreadsheet, menyiapkan tagihan, menghubungi pihak terkait, dan membuat laporan. Merasakan beban operasional sehari-hari.
* **Persona C — Project manager/site manager:** Memberikan informasi progres, memastikan dokumen lapangan tersedia, dan berkoordinasi dengan admin. Dapat menjadi pengguna data, belum tentu pembeli.

### Kriteria Calon Pelanggan Ideal
Pernah menangani proyek dalam 12 bulan terakhir; terlibat langsung dalam proses termin/tagihan; ada proses pembayaran bertahap atau retensi; dapat menceritakan contoh kejadian; memiliki kewenangan atau akses ke pembeli.

---

## 4. Jobs-to-be-Done dan Alur Kerja

* **Job utama:** Saat perusahaan memiliki beberapa proyek aktif, pemilik dan admin ingin mengetahui apa yang sudah diajukan, apa yang belum lengkap, apa yang sudah dibayar, apa yang terlambat, dan apa yang perlu ditindaklanjuti tanpa menelusuri banyak file dan percakapan.
* **Alur yang perlu dipetakan:**
  `Kontrak/PO disepakati` → `pekerjaan/progres dicapai` → `pengajuan/claim dibuat` → `dokumen pendukung dikumpulkan` → `pengajuan dikirim` → `revisi/approval` → `invoice/tagihan` → `pembayaran diterima` → `bukti pembayaran dicatat` → `retensi dipantau/dilepas`.
* **Variasi proses:** Proses sangat bergantung pada jenis kontrak, pemilik proyek, metode pengadaan, termin, retensi, dan kebijakan perusahaan. Jangan memaksakan satu alur generik pada semua responden.
* **Pertanyaan kunci:** Siapa melakukan setiap langkah? Dokumen apa dibutuhkan? Sistem apa digunakan? Kapan status berubah? Di mana bottleneck? Bagaimana pengecualian ditangani?

---

## 5. Solusi dan Value Proposition

* **Solusi yang dihipotesiskan:** Dashboard administrasi proyek yang merangkum proyek aktif, jadwal termin, pengajuan, kelengkapan dokumen, tagihan belum dibayar, pembayaran parsial, follow-up, dan retensi.
* **Value proposition:** Membantu tim mengetahui status administrasi pembayaran proyek dengan lebih cepat dan mengurangi ketergantungan pada pencarian manual lintas spreadsheet, chat, dan folder.
* **USP yang masih harus dibuktikan:** Fokus pada workflow termin-pengajuan-dokumen-pembayaran-retensi untuk kontraktor kecil/subkontraktor; lebih ringan daripada ERP; onboarding sederhana; dapat digunakan tanpa AI berbayar.
* **Bukti keberhasilan yang dicari:** Pengguna membuka produk secara berulang; waktu rekap berkurang; status tagihan lebih mudah ditemukan; dokumen lebih mudah dilacak; pemilik bersedia membayar dan memperpanjang.

---

## 6. Rancangan Fitur MVP

* **P0 — Wajib untuk pilot:** Autentikasi; organisasi/perusahaan; anggota dan role dasar; CRUD proyek; data kontrak; jadwal termin; catatan pengajuan; status (`draft`, `diajukan`, `revisi`, `disetujui`, `ditagihkan`, `dibayar sebagian`, `lunas`, `tertunda`); upload dokumen; catatan follow-up; dashboard ringkas; ekspor CSV/PDF sederhana.
* **P1 — Jika terbukti dibutuhkan:** Retensi dan tanggal pelepasan; pengingat email; laporan per proyek/periode; import CSV/Excel; audit log perubahan; template checklist dokumen per tipe proyek.
* **P2 — Jangan dibangun sebelum ada bukti:** Integrasi akuntansi, OCR, tanda tangan elektronik, aplikasi mobile native, AI document extraction, integrasi bank, multi-level approval kompleks, forecasting cashflow.
* **Aturan kalkulasi:** Formula termin, pembayaran parsial, pajak, retensi, denda, dan potongan harus dapat dikonfigurasi atau dinyatakan di luar MVP. Jangan hard-code formula yang belum diverifikasi dengan pengguna dan profesional terkait.
* **Non-goals MVP:** Tidak memproses dana pembayaran; tidak menjamin invoice dibayar; tidak memberikan nasihat hukum/pajak; tidak mengirim penagihan otomatis tanpa kontrol pengguna.

---

## 7. User Journey

1. **Registrasi:** Pemilik membuat akun dan workspace perusahaan; mengundang admin.
2. **Setup proyek:** Admin memasukkan nama proyek, klien/pemberi kerja, tanggal, nilai kontrak, dan referensi kontrak.
3. **Setup termin:** Admin memasukkan milestone/termin, persentase atau nominal sesuai kontrak, tanggal target, dan persyaratan dokumen.
4. **Catat pengajuan:** Admin membuat record pengajuan, memasukkan nilai, tanggal, status, dan mengunggah dokumen pendukung.
5. **Pantau status:** Dashboard memperlihatkan item yang perlu ditindaklanjuti, sedang diproses, dibayar sebagian, atau lunas.
6. **Catat pembayaran:** Admin mencatat tanggal, nominal, metode/referensi, dan bukti pembayaran. Sistem menghitung sisa berdasarkan data yang dimasukkan.
7. **Follow-up dan laporan:** Pengguna menambahkan catatan follow-up, mengatur pengingat, dan mengekspor ringkasan.

---

## 8. Model Bisnis dan Pricing Hypothesis

* **Model utama:** Subscription per perusahaan per bulan/tahun. Produk digunakan sepanjang proyek berjalan dan data administrasi perlu dipantau; subscription harus diuji terhadap pola penggunaan dan durasi proyek.
* **Hipotesis paket:**
  * *Starter:* Satu workspace, batas proyek aktif dan pengguna.
  * *Growth:* Lebih banyak proyek/pengguna, laporan dan reminder.
  * *Business:* Kontrol akses dan audit lebih lengkap.
  * *(Batas dan harga final ditentukan setelah interview).*
* **Harga untuk diuji, bukan harga final:** Eksperimen dapat menguji kisaran **Rp49.000**, **Rp99.000**, dan **Rp199.000** per bulan untuk paket yang berbeda. Jangan menawarkan angka tanpa menjelaskan batas fitur, jumlah pengguna, dan dukungan.
* **Tahunan:** Tawarkan diskon tahunan hanya setelah ada bukti retensi dan kepercayaan. Hindari *lifetime plan* karena biaya support, storage, dan maintenance berlangsung terus.
* **Pay-per-use/kredit:** Kurang cocok sebagai model utama jika nilai produk adalah pemantauan berkelanjutan. Bisa dipertimbangkan hanya untuk layanan tambahan yang benar-benar berbasis volume.
* **Payment gateway:** DOKU dapat dipertimbangkan untuk pembayaran berulang/checkout sesuai metode dan fitur merchant yang tersedia. Verifikasi dukungan recurring, biaya, settlement, refund, webhook, dan persyaratan onboarding langsung ke DOKU sebelum implementasi.

---

## 9. Kompetitor dan Alternatif

* **Alternatif utama yang harus dipetakan:** Excel/Google Sheets; WhatsApp dan email; software akuntansi/invoicing; ERP; project management tools; aplikasi konstruksi lokal; jasa admin/akuntan eksternal.
* **Kompetitor bukan hanya SaaS serupa:** Jika pengguna menyelesaikan pekerjaan dengan spreadsheet gratis dan prosesnya cukup baik, itulah kompetitor nyata. Ukur biaya pindah, kebiasaan, integrasi, dan risiko migrasi.
* **Cara melakukan competitor research:** Catat segmen, fitur relevan, harga publik dan tanggal akses, onboarding, integrasi, batas paket, review negatif, dukungan, dan alasan pengguna memilih/meninggalkan produk. Pisahkan fakta publik dari interpretasi.
* **Diferensiasi yang mungkin:** Workflow lebih sempit, istilah yang dipahami kontraktor, setup lebih ringan, tampilan status yang jelas, import spreadsheet, dan fokus pada admin pembayaran proyek. Semua masih hipotesis.

---

## 10. Arsitektur Teknis

* **Frontend:** Next.js/React di Vercel untuk dashboard web responsif. Gunakan server-side rendering seperlunya; jangan menaruh secret key di client.
* **Database & Auth:** Supabase Postgres dan Supabase Auth. Rancang tabel `organizations`, `memberships`, `projects`, `contracts`, `milestones`, `claims`, `claim_documents`, `payment_records`, `follow_up_logs`, `subscriptions`, dan `audit_events`.
* **File storage:** Supabase Storage untuk dokumen, dengan bucket private, signed URL berumur pendek, batas ukuran/jenis file, dan kebijakan retensi.
* **Security:** Row Level Security (RLS) untuk semua tabel tenant; setiap query sensitif dibatasi `organization_id`; role-based access; validasi server-side; audit log; backup dan uji restore. RLS bukan pengganti pengujian authorization.
* **Scheduler/notifikasi:** Mulai dengan cron/scheduler yang sederhana untuk reminder. Email lebih dulu; WhatsApp Business API hanya jika biaya, template, opt-in, dan kebutuhan sudah terbukti.
* **Payment:** DOKU checkout/invoice sesuai produk merchant yang tersedia; verifikasi signature webhook, idempotency, status pembayaran, retry, dan rekonsiliasi. Jangan percaya status pembayaran dari redirect browser saja.
* **Keterbatasan Vercel:** Perhatikan batas durasi function, biaya bandwidth/build, dan pekerjaan background. Pekerjaan terjadwal/berdurasi panjang mungkin memerlukan worker terpisah.
* **Keterbatasan Supabase:** Perhatikan kuota database, egress, storage, backup, region, dan biaya saat skala naik. Tentukan strategi export dan backup independen.
* **Custom domain:** Gunakan domain produk; konfigurasi DNS, HTTPS, email domain, SPF/DKIM/DMARC untuk deliverability.

---

## 11. Strategi Distribusi dan Pemasaran

* **Tahap awal:** Founder-led sales: direktori asosiasi, Google Maps, LinkedIn, Instagram bisnis, komunitas kontraktor, supplier, konsultan, dan referral dari responden.
* **Konten organik:** Video singkat yang mendemonstrasikan masalah administrasi: spreadsheet tersebar, status tagihan tidak jelas, dokumen belum lengkap, dan rekap lintas proyek. Jangan klaim menghemat uang/waktu sebelum diukur.
* **Format konten:** `Hook 2-3 detik` → `situasi nyata/ilustrasi` → `demo alur sederhana` → `pelajaran praktis` → `ajakan ikut riset/demo`.
* **KPI yang penting:** Prospek yang memenuhi kriteria; respons outreach; interview selesai; pilot aktif; konversi berbayar; aktivasi; penggunaan mingguan; renewal/churn. Views dan likes hanya metrik pendukung.

---

## 12. Rencana Validasi 20 Responden

* **Komposisi awal:** 8 pemilik/representatif kontraktor; 5 subkontraktor; 4 admin/keuangan proyek; 3 pemilik usaha jasa konstruksi. Komposisi dapat berubah jika segmen terbaik mulai terlihat.
* **Sumber prospek:** Direktori SIJKT/LPJK/asosiasi; Google Maps; LinkedIn; Instagram bisnis; komunitas; referral responden. Verifikasi perusahaan dan peran sebelum wawancara.
* **Outreach:** Jelaskan riset secara jujur; minta diarahkan ke orang yang menangani administrasi/keuangan proyek; durasi 15-20 menit; tidak menjual produk pada kontak pertama.
* **Metode interview:** Tanya kejadian terakhir, proses sekarang, frekuensi, dampak, workaround, biaya, keputusan pembelian. Jangan memimpin jawaban atau mempresentasikan solusi terlalu awal.
* **Bukti yang dikumpulkan:** Contoh workflow, spreadsheet/form yang disamarkan, daftar dokumen, waktu proses, contoh keterlambatan/revisi, software berbayar yang dipakai, dan komitmen pilot.
* **Target awal:** 20 interview selesai; minimal 12 mengalami problem relevan; 5 bersedia mencoba workflow/pilot; 3 menunjukkan komitmen membayar. Ini ambang eksperimen internal, bukan standar industri.

---

## 13. Metrik dan Kriteria GO/NO-GO

### Metrik Evaluasi
* **Problem frequency:** Berapa kali per bulan proses dilakukan? Berapa proyek aktif? Kapan terakhir terjadi masalah?
* **Severity:** Jam kerja terbuang, revisi dokumen, pembayaran tertunda, biaya tenaga kerja, atau dampak cashflow yang dapat dijelaskan.
* **Current workaround:** Apa alat yang digunakan? Siapa pemilik proses? Mengapa belum diganti? Apa biaya pindah?
* **Willingness to pay:** Apakah pernah membayar solusi sejenis? Siapa menyetujui? Anggaran dari pos mana? Apakah mau membayar pilot dengan scope jelas?

### Kriteria Keputusan
* **GO:** Masalah berulang dan berdampak; workflow serupa ditemukan pada beberapa perusahaan; ada akses ke pembeli; pengguna bersedia mencoba dengan data nyata; ada komitmen pembayaran/pilot.
* **ITERATE:** Masalah nyata tetapi segmen, workflow, atau fitur yang dibutuhkan berbeda dari hipotesis.
* **NO-GO:** Masalah jarang/tidak penting; solusi sekarang memadai; pengguna tidak mau mengubah workflow; tidak ada pembeli yang bersedia membayar setelah pengujian yang wajar.

---

## 14. Risiko dan Mitigasi

* **Adopsi rendah:** Mulai dari satu workflow; onboarding dibantu; import spreadsheet; ukur aktivasi dan penggunaan mingguan.
* **Data sensitif bocor:** RLS, private storage, signed URL, least privilege, audit log, enkripsi transit, backup, incident response.
* **Kesalahan perhitungan:** Jangan mengasumsikan formula; validasi dengan kontrak nyata yang disamarkan; test cases; audit trail; tampilkan sumber angka.
* **Produk terlalu luas:** Batasi MVP; tidak membangun akuntansi penuh, ERP, mobile native, AI, atau integrasi kompleks tanpa bukti.
* **Ketergantungan vendor:** Backup database/file, export data, dokumentasi schema, dan rencana migrasi.
* **Hukum dan privasi:** Siapkan privacy notice, terms, dasar pemrosesan, kontrol akses, prosedur permintaan subjek data, penghapusan, dan evaluasi kewajiban UU PDP serta PSE yang relevan. Konsultasikan aspek hukum/pajak kepada profesional.

---

## 15. Roadmap 6 Minggu Setelah Validasi

* **Pra-pembangunan (14 hari):** Wawancara, mapping workflow, prototype low-fidelity, landing page, uji harga/pilot. Tidak perlu coding produk.
* **Minggu 1:** Schema, auth, tenant isolation, RLS, project setup.
* **Minggu 2:** Kontrak, termin, milestone, CRUD proyek.
* **Minggu 3:** Pengajuan/claim, dokumen, status dan catatan.
* **Minggu 4:** Pembayaran parsial/lunas, dashboard, follow-up, laporan.
* **Minggu 5:** Reminder, billing, webhook pembayaran, subscription gating.
* **Minggu 6:** Security testing, backup/restore, UAT, perbaikan, pilot launch.
* **Syarat rilis:** Tidak ada akses lintas tenant; backup diuji; perhitungan diuji; webhook aman; dokumen privat; pengguna pilot berhasil menyelesaikan workflow inti.

---

## 16. Asumsi, Batasan, dan Referensi Kerja

* **Asumsi:** Segmen awal adalah kontraktor/subkontraktor kecil-menengah; workflow termin dan dokumen cukup sering; spreadsheet/manual belum cukup; perusahaan bersedia membayar software khusus.
* **Belum diketahui:** Jumlah perusahaan yang benar-benar cocok; frekuensi masalah; WTP; harga yang diterima; tingkat kompetisi lokal; biaya akuisisi; churn; dukungan recurring DOKU; biaya infrastruktur aktual.
* **Catatan riset:** Jangan mengutip angka pasar, harga kompetitor, atau review tanpa menyimpan sumber, URL, tanggal akses, dan konteks. Dokumen ini sengaja tidak menyajikan statistik pasar yang belum diverifikasi.
* **Sumber awal untuk verifikasi:**
  * BPS: [https://www.bps.go.id/](https://www.bps.go.id/)
  * SIJKT Kementerian PU: [https://sijkt.pu.go.id/portaldata](https://sijkt.pu.go.id/portaldata)
  * LPJK: [https://lpjk.pu.go.id/](https://lpjk.pu.go.id/)
  * DOKU: [https://www.doku.com/](https://www.doku.com/)
  * Supabase Pricing & Docs: [https://supabase.com/pricing](https://supabase.com/pricing) | [https://supabase.com/docs](https://supabase.com/docs)
  * Vercel Pricing & Docs: [https://vercel.com/pricing](https://vercel.com/pricing) | [https://vercel.com/docs](https://vercel.com/docs)
  * UU PDP: [https://peraturan.bpk.go.id/](https://peraturan.bpk.go.id/)

### Kesimpulan
ClaimFlow layak diuji sebagai hipotesis vertical SaaS, tetapi belum layak dianggap sebagai bisnis tervalidasi. Keputusan coding harus mengikuti bukti dari 20 wawancara dan pilot berbayar.