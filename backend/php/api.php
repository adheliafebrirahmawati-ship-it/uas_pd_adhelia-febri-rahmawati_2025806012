<?php
header("Content-Type: application/json");
require "config.php";

$action = $_GET['action'] ?? '';

/* ===============================
   GET KATEGORI
================================ */
if ($action === 'kategori') {
  $res = mysqli_query($conn, "SELECT id, nama FROM kategori ORDER BY nama");
  $data = [];
  while ($row = mysqli_fetch_assoc($res)) {
    $data[] = $row;
  }
  echo json_encode($data);
  exit;
}

/* ===============================
   DASHBOARD
================================ */
if ($action === 'dashboard') {
  $total   = mysqli_fetch_assoc(mysqli_query($conn, "SELECT COUNT(*) total FROM berita"))['total'];
  $publish = mysqli_fetch_assoc(mysqli_query($conn, "SELECT COUNT(*) total FROM berita WHERE status='publish'"))['total'];
  $draft   = mysqli_fetch_assoc(mysqli_query($conn, "SELECT COUNT(*) total FROM berita WHERE status='draft'"))['total'];

  echo json_encode([
    "total" => $total,
    "publish" => $publish,
    "draft" => $draft
  ]);
  exit;
}

/* ===============================
   LIST BERITA
================================ */
if ($action === 'list_berita') {
  $sql = "
    SELECT b.id, b.judul, b.status, b.created_at, k.nama AS kategori
    FROM berita b
    JOIN kategori k ON b.kategori_id = k.id
    ORDER BY b.created_at DESC
  ";
  $res = mysqli_query($conn, $sql);
  $data = [];
  while ($row = mysqli_fetch_assoc($res)) {
    $data[] = $row;
  }
  echo json_encode($data);
  exit;
}

/* ===============================
   DETAIL BERITA (INI YANG KRUSIAL)
================================ */
if ($action === 'detail_berita') {
  $id = $_GET['id'] ?? '';

  if ($id === '') {
    echo json_encode(["success" => false, "message" => "ID kosong"]);
    exit;
  }

  $stmt = mysqli_prepare(
    $conn,
    "SELECT id, judul, isi, kategori_id, status FROM berita WHERE id = ? LIMIT 1"
  );
  mysqli_stmt_bind_param($stmt, "s", $id);
  mysqli_stmt_execute($stmt);

  $res = mysqli_stmt_get_result($stmt);
  $data = mysqli_fetch_assoc($res);

  if (!$data) {
    echo json_encode(["success" => false, "message" => "Data tidak ditemukan"]);
    exit;
  }

  echo json_encode($data);
  exit;
}

/* ===============================
   TAMBAH BERITA
================================ */
if ($action === 'tambah_berita') {
  $judul = $_POST['judul'] ?? '';
  $isi = $_POST['isi'] ?? '';
  $kategori_id = $_POST['kategori_id'] ?? '';
  $status = $_POST['status'] ?? '';

  if ($judul === '' || $isi === '' || $kategori_id === '' || $status === '') {
    echo json_encode(["success" => false, "message" => "Data tidak lengkap"]);
    exit;
  }

  $stmt = mysqli_prepare(
    $conn,
    "INSERT INTO berita (judul, isi, kategori_id, status) VALUES (?, ?, ?, ?)"
  );
  mysqli_stmt_bind_param($stmt, "ssis", $judul, $isi, $kategori_id, $status);
  $ok = mysqli_stmt_execute($stmt);

  echo json_encode(["success" => $ok]);
  exit;
}

/* ===============================
   UPDATE BERITA
================================ */
if ($action === 'update_berita') {
  $id = $_POST['id'] ?? '';
  $judul = $_POST['judul'] ?? '';
  $isi = $_POST['isi'] ?? '';
  $kategori_id = $_POST['kategori_id'] ?? '';
  $status = $_POST['status'] ?? '';

  $stmt = mysqli_prepare(
    $conn,
    "UPDATE berita SET judul=?, isi=?, kategori_id=?, status=? WHERE id=?"
  );
  mysqli_stmt_bind_param($stmt, "ssiss", $judul, $isi, $kategori_id, $status, $id);
  $ok = mysqli_stmt_execute($stmt);

  echo json_encode(["success" => $ok]);
  exit;
}

/* ===============================
   DELETE BERITA
================================ */
if ($action === 'delete_berita') {
  $id = $_POST['id'] ?? '';

  $stmt = mysqli_prepare($conn, "DELETE FROM berita WHERE id=?");
  mysqli_stmt_bind_param($stmt, "s", $id);
  $ok = mysqli_stmt_execute($stmt);

  echo json_encode(["success" => $ok]);
  exit;
}

/* ===============================
   DEFAULT
================================ */
http_response_code(400);
echo json_encode(["success" => false, "message" => "Action tidak valid"]);

