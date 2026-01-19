const API = "../backend/php/api.php";
let semuaBerita = [];

document.addEventListener("DOMContentLoaded", () => {
  loadBerita();

  const search = document.getElementById("search");
  const filterStatus = document.getElementById("filterStatus");

  if (search) search.addEventListener("input", filterData);
  if (filterStatus) filterStatus.addEventListener("change", filterData);
});

function loadBerita() {
  fetch(`${API}?action=list_berita`)
    .then(res => res.json())
    .then(data => {
      semuaBerita = data;
      renderTable(data);
    })
    .catch(err => console.error(err));
}

function filterData() {
  const keyword = document.getElementById("search").value.toLowerCase();
  const status = document.getElementById("filterStatus").value;

  let filtered = semuaBerita.filter(b =>
    b.judul.toLowerCase().includes(keyword)
  );

  if (status !== "") {
    filtered = filtered.filter(b => b.status === status);
  }

  renderTable(filtered);
}

function renderTable(data) {
  const tbody = document.getElementById("tbodyBerita");
  tbody.innerHTML = "";

  if (data.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6">Data kosong</td></tr>`;
    return;
  }

  data.forEach((b, i) => {
    tbody.innerHTML += `
      <tr id="row-${b.id}">
        <td>${i + 1}</td>
        <td>${b.judul}</td>
        <td>${b.kategori}</td>
        <td>${b.status}</td>
        <td>${b.created_at}</td>
        <td>
          <a href="detail.html?id=${b.id}">Detail</a> |
          <a href="form.html?id=${b.id}">Edit</a> |
          <button onclick="hapusBerita(${b.id})">Hapus</button>
        </td>
      </tr>
    `;
  });
}

function hapusBerita(id) {
  if (!confirm("Hapus berita ini?")) return;

  const fd = new FormData();
  fd.append("id", id);

  fetch(`${API}?action=delete_berita`, {
    method: "POST",
    body: fd
  })
    .then(res => res.json())
    .then(res => {
      if (res.success) {
        // 🔥 HILANG LANGSUNG TANPA REFRESH
        const row = document.getElementById("row-" + id);
        if (row) row.remove();
      } else {
        alert("Gagal menghapus berita");
      }
    })
    .catch(err => {
      console.error(err);
      alert("Terjadi error");
    });
}
