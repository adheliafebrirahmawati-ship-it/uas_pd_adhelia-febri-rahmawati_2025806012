const API = "../backend/php/api.php";
const params = new URLSearchParams(window.location.search);
const editId = params.get("id");

document.addEventListener("DOMContentLoaded", () => {
  loadKategori();
  if (editId) loadDetail(editId);

  document
    .getElementById("btnSimpan")
    .addEventListener("click", submitForm);
});

/* =====================
   LOAD KATEGORI
===================== */
function loadKategori() {
  fetch(`${API}?action=kategori`)
    .then(res => res.json())
    .then(data => {
      const select = document.getElementById("kategori");
      select.innerHTML = "";
      data.forEach(k => {
        select.innerHTML += `<option value="${k.id}">${k.nama}</option>`;
      });
    });
}

/* =====================
   LOAD DETAIL (EDIT)
===================== */
function loadDetail(id) {
  fetch(`${API}?action=detail_berita&id=${id}`)
    .then(res => res.json())
    .then(b => {
      document.getElementById("judul").value = b.judul;
      document.getElementById("isi").value = b.isi;
      document.getElementById("kategori").value = b.kategori_id;
      document.getElementById("status").value = b.status;
    });
}

/* =====================
   SIMPAN (TAMBAH / EDIT)
===================== */
function submitForm() {
  const form = document.getElementById("formBerita");
  const fd = new FormData(form);

  if (editId) fd.append("id", editId);

  const action = editId ? "update_berita" : "tambah_berita";

  fetch(`${API}?action=${action}`, {
    method: "POST",
    body: fd
  })
    .then(res => res.json())
    .then(res => {
      if (!res.success) {
        alert("Gagal menyimpan berita");
        return;
      }

      alert(editId
        ? "Berita berhasil diperbarui"
        : "Berita berhasil ditambahkan"
      );

      // 🔥 LANGSUNG BALIK KE LIST
      window.location.replace("list.html");
    })
    .catch(() => {
      alert("Terjadi kesalahan server");
    });
}

