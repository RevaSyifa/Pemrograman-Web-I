
// Memeriksa status login
if (localStorage.getItem("isLoggedIn") !== "true") {
    window.location.href = "login.html";
}

// Mengambil data pengguna
const savedUser = JSON.parse(
    localStorage.getItem("munchiesUser")
);

// Menampilkan nama pengguna
if (savedUser) {
    document.getElementById("userName").textContent =
        savedUser.fullname;
}

// Fungsi Logout
document.getElementById("logoutBtn").addEventListener("click", function() {
    localStorage.removeItem("isLoggedIn");
    window.location.href = "login.html";
});
