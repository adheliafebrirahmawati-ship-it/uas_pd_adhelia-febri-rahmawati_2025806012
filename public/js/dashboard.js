const API = "../backend/php/api.php";

document.addEventListener("DOMContentLoaded", () => {
  loadDashboard();
  loadBeritaTerbaru();
});

function loadDashboard() {
  fetch(`${API}?action=dashboard`)
    .then(res => res.json())
    .then(data => {
      document.getElementById("totalBerita").innerText = data.total;
      document.getElementById("publishBerita").innerText = data.publish;
      document.getElementById("draftBerita").innerText = data.draft;

      // Grafik
      const max = Math.max(data.publish, data.draft, 1);

      const publishBar = document.querySelector(".bar.publish");
      const draftBar = document.querySelector(".bar.draft");

      publishBar.style.height = (data.publish / max * 100) + "%";
      draftBar.style.height = (data.draft / max * 100) + "%";

      document.getElementById("chartPublish").innerText = data.publish;
      document.getElementById("chartDraft").innerText = data.draft;
    });
}

function loadBeritaTerbaru() {
  fetch(`${API}?action=list_berita`)
    .then(res => res.json())
    .then(data => {
      const tbody = document.getElementById("tbodyDashboard");
      tbody.innerHTML = "";

      data.slice(0, 5).forEach(b => {
        tbody.innerHTML += `
          <tr>
            <td>${b.judul}</td>
            <td>${b.created_at}</td>
            <td>${b.status}</td>
          </tr>
        `;
      });
    });
}
