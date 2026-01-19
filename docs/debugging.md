# Debugging Report

## Bug 1 — Data Detail Tidak Muncul
**Masalah:**
Halaman detail berita tidak menampilkan judul dan isi (kosong).

**Penyebab:**
API detail_berita belum mengembalikan data yang sesuai sehingga JavaScript menerima nilai undefined.

**Solusi:**
Menambahkan endpoint detail_berita di api.php dan memastikan query menggunakan prepared statement dengan parameter yang benar.

**Bukti:**
- Screenshot error di browser
- Screenshot Network tab (response API)

---

## Bug 2 — Form Edit Menampilkan "undefined"
**Masalah:**
Saat membuka form edit, field judul dan isi berisi teks "undefined".

**Penyebab:**
Data dari API detail tidak diterima oleh JavaScript.

**Solusi:**
Memperbaiki API detail_berita dan memastikan fetch API berhasil sebelum mengisi form.

**Bukti:**
- Screenshot sebelum perbaikan
- Screenshot sesudah perbaikan

---

## Bug 3 — Dropdown Kategori Kosong
**Masalah:**
Dropdown kategori tidak menampilkan data.

**Penyebab:**
Form JavaScript belum melakukan fetch ke API kategori.

**Solusi:**
Menambahkan fetch API kategori pada form.js dan mengisi option secara dinamis.

**Bukti:**
- Screenshot form sebelum
- Screenshot form sesudah
