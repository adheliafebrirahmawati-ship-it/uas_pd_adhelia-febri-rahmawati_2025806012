const API = "../backend/php/api.php";
const id = new URLSearchParams(window.location.search).get("id");

fetch(`${API}?action=detail_berita&id=${id}`)
  .then(res => res.json())
  .then(b => {
    document.getElementById("judul").textContent = b.judul;
    document.getElementById("isi").textContent = b.isi;
    document.getElementById("status").textContent = b.status;
    simpanAktivitas("Lihat Detail Berita");
  });
