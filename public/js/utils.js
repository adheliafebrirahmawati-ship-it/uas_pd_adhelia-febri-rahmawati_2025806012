function simpanAktivitas(aksi) {
  const log = JSON.parse(localStorage.getItem("aktivitas")) || [];
  log.push({ aksi, waktu: new Date().toLocaleString() });
  localStorage.setItem("aktivitas", JSON.stringify(log));
}

function toggleDarkMode() {
  document.body.classList.toggle("dark");
  localStorage.setItem("darkMode", document.body.classList.contains("dark"));
}

document.addEventListener("DOMContentLoaded", () => {
  if (localStorage.getItem("darkMode") === "true") {
    document.body.classList.add("dark");
  }
});
