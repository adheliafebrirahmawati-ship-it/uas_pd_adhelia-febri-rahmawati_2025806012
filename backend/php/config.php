<?php
$conn = mysqli_connect("localhost", "root", "", "uas_pengumuman");

if (!$conn) {
  die(json_encode(["error" => "Koneksi database gagal"]));
}
