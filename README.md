Portal Berita – UAS Pemrograman Dasar

Deskripsi Aplikasi

Portal Berita adalah aplikasi web sederhana berbasis **PHP, MySQL, HTML, CSS, dan JavaScript** yang digunakan untuk mengelola data berita. Aplikasi ini dibuat sebagai **tugas UAS Pemrograman Dasar**.

Aplikasi mendukung proses **CRUD (Create, Read, Update, Delete)** berita, dilengkapi dengan sistem login sederhana dan dashboard admin.

---

 Fitur Utama

 1. Login Admin

* Username: `admin`
* Password: `admin`
* Autentikasi menggunakan `localStorage`

 2. Dashboard

* Menampilkan:

  * Total berita
  * Jumlah berita **Publish**
  * Jumlah berita **Draft**
* Menampilkan daftar **Berita Terbaru**

 3. Manajemen Berita (CRUD)

* **Tambah Berita**
* **Edit Berita**
* **Hapus Berita**
* **Lihat Detail Berita**

Semua aksi langsung terhubung ke database dan diperbarui secara realtime di halaman.

---

Struktur Folder

```
uas_pd_adheliafebrirahmawati_2025806012/
├── backend/
│   └── php/
│       ├── api.php
│       ├── config.php
│       └── functions.php
├── database/
│   └── schema.sql
├── public/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   ├── auth.js
│   │   ├── dashboard.js
│   │   ├── form.js
│   │   ├── list.js
│   │   └── detail.js
│   ├── index.html
│   ├── login.html
│   ├── list.html
│   ├── form.html
│   └── detail.html
├── README.md
```

---

Teknologi yang Digunakan

* **Frontend**: HTML, CSS, JavaScript
* **Backend**: PHP (Native)
* **Database**: MySQL (phpMyAdmin)
* **Server Lokal**: XAMPP

---

 Konfigurasi Database

 1. Buat Database

Buat database dengan nama:

```
uas_pengumuman
```

 2. Import Database

Import file berikut ke phpMyAdmin:

```
database/schema.sql
```
 3. Konfigurasi Koneksi

File: `backend/php/config.php`

```php
$conn = mysqli_connect("localhost", "root", "", "uas_pengumuman");
```

---

 Cara Menjalankan Aplikasi

1. Jalankan **Apache** dan **MySQL** di XAMPP
2. Letakkan folder project di:

   ```
   C:/xampp/htdocs/
   ```
3. Akses aplikasi melalui browser:

   ```
   http://localhost/uas_pd_adheliafebrirahmawati_2025806012/public/login.html
   ```
4. Login menggunakan akun admin

---

 Catatan Penting

* Semua data berita disimpan di database MySQL
* Aksi tambah, edit, dan hapus berita **langsung terupdate** tanpa refresh halaman
* Aplikasi dibuat menggunakan **JavaScript Fetch API** untuk komunikasi frontend dan backend

---

 Identitas

Nama: **Adhelia Febri Rahmawati**
NIM: **2025806012**
Mata Kuliah: **Pemrograman Dasar**

---

 Penutup

Aplikasi ini dibuat untuk memenuhi tugas UAS dan diharapkan dapat membantu dalam memahami konsep dasar pemrograman web, khususnya integrasi frontend dan backend menggunakan PHP dan MySQL.
