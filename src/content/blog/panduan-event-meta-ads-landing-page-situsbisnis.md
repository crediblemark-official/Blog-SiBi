---
title: "Panduan Lengkap Event Meta Ads di Landing Page Builder SitusBisnis"
date: 2026-12-07
updatedDate: 2026-12-07
lang: "id"
categories: ["Tutorial", "Funnel Penjualan"]
tags: ["meta-ads", "meta-pixel", "conversions-api", "landing-page", "tracking", "tutorial"]
description: "Referensi dua arah untuk mengetahui event Meta Ads (Pixel & CAPI) yang ditembak oleh setiap blok Landing Page SitusBisnis, beserta daftar blok pemicu untuk masing-masing event."
image: "/images/posts/strategic-guide-cover.svg"
author: "Zain Afton Jalaluddin"
keyTakeaway: "Landing Page Builder SitusBisnis menembakkan 7 event standar Meta Ads secara otomatis ke Meta Pixel dan Conversions API (CAPI) dengan deduplikasi eventID: PageView dan ViewContent saat halaman dibuka, InitiateCheckout saat tombol CTA produk diklik, Contact saat tombol CTA mengarah ke WhatsApp tanpa produk tertaut, Lead saat formulir Lead Magnet dikirim atau checkout via WhatsApp dipilih, AddPaymentInfo saat formulir checkout pembayaran dikirim, serta Purchase saat pesanan berstatus lunas (PAID atau DP_PAID). Dengan memahami pemetaan dua arah antara blok Landing Page dan nama event Meta Ads, Anda dapat memilih objective kampanye iklan serta mengonfigurasi Custom Conversion atau optimasi event di Meta Ads Manager secara presisi."
faqs:
  - question: "Event Meta Ads apa yang dikirim saat pengunjung mengisi Blok Formulir Pengumpul Kontak (Lead Magnet)?"
    answer: "Blok Formulir Pengumpul Kontak (Lead Capture / Lead Magnet) menembakkan event standar Lead ke Meta Pixel dan Conversions API lengkap dengan parameter hashed user data seperti email, nomor WhatsApp, dan nama."
  - question: "Mengapa blok produk seperti Produk Digital, Event, atau Checkout CTA menembakkan InitiateCheckout, bukan Purchase?"
    answer: "Saat pengunjung mengklik tombol CTA pada blok produk, mereka baru membuka modal atau memulai proses checkout sehingga event yang tercatat adalah InitiateCheckout. Event Purchase baru ditembakkan setelah pembayaran benar-benar berhasil (PAID atau DP_PAID) pada halaman struk pesanan."
  - question: "Kapan event Contact ditembakkan pada Landing Page?"
    answer: "Event Contact ditembakkan ketika pengunjung mengklik tombol CTA pada Landing Page yang tidak tertaut ke produk tertentu dan langsung mengarahkan pengunjung ke nomor WhatsApp penjual."
  - question: "Apakah event Meta Pixel dan Conversions API (CAPI) di SitusBisnis aman dari duplikasi?"
    answer: "Ya. SitusBisnis menyertakan eventID yang sinkron antara Meta Pixel di browser (trackSingle) dan Conversions API di server sehingga Meta otomatis melakukan deduplikasi."
---

Saat menjalankan iklan Meta Ads (Facebook & Instagram Ads) ke Landing Page buatan **SitusBisnis**, Anda tidak perlu memasang kode pixel secara manual di setiap tombol. Sistem pelacakan SitusBisnis sudah menembakkan **7 event standar Meta Ads** secara otomatis ke **Meta Pixel (`fbq`)** sekaligus **Conversions API (CAPI)** dengan deduplikasi `eventID`.

Ketujuh event otomatis tersebut adalah:

`PageView` · `ViewContent` · `InitiateCheckout` · `Contact` · `Lead` · `AddPaymentInfo` · `Purchase`

Agar Anda tidak salah memilih event optimasi di Meta Ads Manager—misalnya saat memakai **Blok Lead Magnet** atau **Blok Produk**—panduan ini menyajikan pemetaan lengkap dari dua arah: **berdasarkan nama event** dan **berdasarkan blok Landing Page**.

---

## 1. Alur Event Funnel di Landing Page

```mermaid
graph TD
  A["Pengunjung Membuka Landing Page"] --> B["PageView (Selalu Aktif)"]
  A --> C["ViewContent (Jika LP Tertaut Produk)"]
  C --> D["Klik CTA Produk / Iklan Sponsor"] --> E["InitiateCheckout"]
  A --> F["Isi Form Lead Magnet"] --> G["Lead"]
  A --> H["Klik CTA ke WhatsApp (Tanpa Produk)"] --> I["Contact"]
  E --> J["Submit Form Checkout (Gateway/Gratis)"] --> K["AddPaymentInfo"]
  E --> L["Pilih Checkout via WhatsApp"] --> G
  K --> M["Pembayaran Lunas (PAID / DP_PAID)"] --> N["Purchase"]
```

---

## 2. Daftar Event Meta Ads & Blok/Aksi Pemicunya

Gunakan tabel ini jika Anda sedang melihat daftar event di dashboard **Pengaturan Tracking / Pixel** dan ingin tahu **blok atau aksi apa saja yang memicu event tersebut**.

| Nama Event Meta Ads | Kapan Event Ditembakkan? | Blok / Fitur Pemicu di SitusBisnis | Data Utama yang Dikirim |
| :--- | :--- | :--- | :--- |
| **`PageView`** | Otomatis setiap kali halaman Landing Page selesai dimuat. | Seluruh halaman Landing Page (termasuk halaman Storefront & halaman produk). | `lp_id` (ID Landing Page). |
| **`ViewContent`** | Otomatis saat halaman Landing Page dimuat **dan** halaman tersebut tertaut ke sebuah produk. | Landing Page yang dihubungkan ke produk (Digital, Kelas Video, Event, Appointment, Bundle, Fisik, Simple Page). | `lp_id`, `value` (harga produk), `currency: IDR`, `content_name`, `content_ids`. |
| **`InitiateCheckout`** | Saat pengunjung mengklik tombol CTA yang membuka modal checkout produk, atau mengklik produk iklan sponsor di sidebar LP. | Blok **Hero** (jika ada produk tertaut), **Produk Digital**, **Kelas Video**, **Tiket Event**, **Appointment**, **Support & Tip Jar**, **Paket Bundle**, **Produk Fisik**, **Simple Product**, **Checkout CTA**, serta **Custom HTML** (`sibi-open-checkout`). | `lp_id`, `value`, `currency: IDR`, `content_name`, `content_ids`, `contents`. |
| **`Contact`** | Saat pengunjung mengklik tombol CTA pada Landing Page yang **tidak tertaut produk** dan nomor WhatsApp penjual aktif (langsung membuka `wa.me`). | Blok dengan tombol CTA (mis. **Hero**, **Checkout CTA**, **Custom HTML**) pada LP tanpa produk tertaut yang diarahkan ke WhatsApp penjual. | `lp_id`, `content_name` (`WhatsApp: Judul LP`), `content_type: contact`. |
| **`Lead`** | Saat pengunjung mengirim formulir pengumpul kontak **atau** memilih metode checkout via WhatsApp. | 1. **Blok Formulir Pengumpul Kontak (Lead Magnet / `lead_capture`)**<br>2. Opsi **Checkout via WhatsApp** di Modal Checkout / **Blok Checkout Langsung (`inline_checkout`)**. | `value` (`0` untuk Lead Magnet, nominal order untuk WhatsApp Checkout), `currency: IDR`, `content_name`, plus hashed `email`, `phone`, `first_name`, `last_name`, `country: id`. |
| **`AddPaymentInfo`** | Saat pengunjung menekan tombol lanjut bayar / buat pesanan pada formulir checkout (sebelum halaman pembayaran selesai). | **Blok Checkout Langsung (`inline_checkout`)** dan **Modal Checkout** saat submit pesanan ke Payment Gateway atau klaim produk gratis. | `lp_id`, `value` (total bayar), `currency: IDR`, `content_ids`, `payment_type`, plus hashed data pembeli & alamat pengiriman (jika produk fisik). |
| **`Purchase`** | Saat transaksi benar-benar selesai dan berstatus **`PAID`** atau **`DP_PAID`** di halaman struk pesanan. | Halaman **Order Receipt / Struk Pesanan** setelah pembayaran sukses (dilindungi anti-double-track per `order.id` dan disinkronkan dengan CAPI server memakai `event_id: capi_<order_id>`). | `lp_id`, `event_id`, `value` (`total_amount`), `currency: IDR`, `order_id`, `payment_type`, `content_ids`, serta hashed data pembeli. |

---

## 3. Daftar Blok Landing Page & Event yang Digunakan

Gunakan tabel ini jika Anda sedang menyusun blok di **Landing Page Builder** dan ingin tahu **event Meta Ads apa yang dipakai oleh blok tersebut**.

### A. Blok Formulir & Transaksi Langsung

| Blok di Builder | Fungsi Utama | Event Meta Ads yang Dipakai |
| :--- | :--- | :--- |
| **[26/30] Formulir Pengumpul Kontak (Lead Magnet)** | Mengumpulkan nama, email, dan nomor WhatsApp untuk membagikan file/link gratis. | **`Lead`** (ditembakkan saat formulir disubmit). |
| **[28/30] Blok Checkout Langsung (`inline_checkout`)** | Menampilkan formulir pemesanan langsung di dalam halaman tanpa modal pop-up. | **`AddPaymentInfo`** (saat submit pembayaran gateway/gratis) atau **`Lead`** (saat pilih Checkout via WhatsApp), lalu **`Purchase`** saat lunas. |
| **[29/30] Blok Checkout CTA (`checkout_cta`)** | Kotak penutup berisi ringkasan harga dan tombol aksi akhir. | **`InitiateCheckout`** (jika LP tertaut produk) atau **`Contact`** (jika tanpa produk & mengarah ke WhatsApp). |

### B. Blok Penawaran Produk (Pemicu CTA Checkout)

Blok-blok di bawah ini menampilkan detail penawaran dan tombol CTA. Saat LP tertaut ke produk, klik tombol CTA pada blok ini memicu **`InitiateCheckout`**:

| Blok di Builder | Event Saat Halaman Dibuka | Event Saat Tombol CTA Diklik |
| :--- | :--- | :--- |
| **[17/30] Produk Digital (Download Instan)** | `PageView` + `ViewContent` | **`InitiateCheckout`** |
| **[18/30] Kelas Online & Video Tutorial** | `PageView` + `ViewContent` | **`InitiateCheckout`** |
| **[19/30] Tiket Event & Webinar Online** | `PageView` + `ViewContent` | **`InitiateCheckout`** |
| **[20/30] Appointment / Konsultasi 1-on-1** | `PageView` + `ViewContent` | **`InitiateCheckout`** (membawa jadwal/slot terpilih) |
| **[21/30] Support & Tip Jar (Traktir Kopi)** | `PageView` + `ViewContent` | **`InitiateCheckout`** (membawa nominal pilihan) |
| **[22/30] Paket Penawaran Bundle** | `PageView` + `ViewContent` | **`InitiateCheckout`** |
| **[23/30] Produk Fisik & Paket Kirim** | `PageView` + `ViewContent` | **`InitiateCheckout`** |
| **[27/30] Produk Gaya Simple Page** | `PageView` + `ViewContent` | **`InitiateCheckout`** |
| **[1/30] Hero Section** | `PageView` (+ `ViewContent` jika ada produk) | **`InitiateCheckout`** (jika ada produk) atau **`Contact`** (jika tanpa produk & ada WhatsApp) |
| **[16/30] Custom HTML / Script** | `PageView` (+ `ViewContent` jika ada produk) | **`InitiateCheckout`** / **`Contact`** (jika memicu event `sibi-open-checkout`) |

> **Catatan:** Jika Anda menggunakan tombol CTA dengan URL eksternal langsung (misalnya **Blok Tombol Tautan Mandiri `[13/30]`** atau **Blok Produk Rekomendasi Affiliate `[24/30]`** yang mengarah ke URL luar), pengunjung langsung diarahkan ke tautan tujuan tersebut tanpa membuka modal checkout internal.

### C. Blok Konten, Edukasi & Bukti Sosial

Blok berikut bertugas membangun minat dan kepercayaan sebelum pengunjung mengklik CTA atau mengisi form:

- **[2/30] Teks / Paragraf**, **[3/30] Gambar**, **[4/30] Galeri Slider**, **[5/30] Fitur & Keunggulan**, **[6/30] Cerita (Story)**, **[7/30] Checklist Deliverables**, **[8/30] Countdown Timer**, **[9/30] Video Embed**, **[10/30] Testimoni (Social Proof)**, **[11/30] FAQ**, **[12/30] Read More**, **[14/30] Social Connect**, **[15/30] Embed Eksternal**, dan **[30/30] Garis Pemisah (Divider)**.

Blok-blok ini tidak menembakkan event klik tersendiri; kehadirannya dihitung dalam event **`PageView`** dan **`ViewContent`** ketika halaman Landing Page dimuat.

---

## 4. Tips Praktis Memilih Event di Meta Ads Manager

1. **Kampanye Lead Magnet / Bangun Database:**
   Gunakan **Blok Formulir Pengumpul Kontak (`[26/30]`)** lalu pilih event konversi **`Lead`** di Ad Set Meta Ads Anda.
2. **Kampanye Penjualan Langsung (Direct Sales):**
   Pilih event konversi **`Purchase`** agar algoritma Meta mencari audiens yang benar-benar menyelesaikan pembayaran hingga status lunas. Jika data `Purchase` harian masih sedikit (di bawah 50 konversi/minggu saat fase awal), Anda bisa menguji optimasi **`InitiateCheckout`** atau **`AddPaymentInfo`** terlebih dahulu.
3. **Kampanye Konsultasi / Closing WhatsApp:**
   Jika Anda mengarahkan CTA LP non-produk ke WhatsApp, optimalkan iklan untuk **`Contact`**. Jika Anda memakai alur checkout produk dengan opsi *Checkout via WhatsApp*, event yang tercatat adalah **`Lead`**.
4. **Gunakan Pixel Override Per Landing Page Jika Diperlukan:**
   Di pengaturan masing-masing Landing Page, Anda dapat memakai Pixel Global toko atau mengisi **Pixel ID khusus per Landing Page** agar data antar kampanye tetap terpisah rapi.
