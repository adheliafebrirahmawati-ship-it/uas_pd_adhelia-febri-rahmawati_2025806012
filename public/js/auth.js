function login() {
  const u = document.getElementById("username").value;
  const p = document.getElementById("password").value;

  if (u === "admin" && p === "admin") {
    localStorage.setItem("login", "true");
    window.location.href = "index.html";
  } else {
    alert("Username atau password salah");
  }
}

function cekLogin() {
  if (localStorage.getItem("login") !== "true") {
    window.location.href = "login.html";
  }
}

function logout() {
  localStorage.removeItem("login");
  window.location.href = "login.html";
}
