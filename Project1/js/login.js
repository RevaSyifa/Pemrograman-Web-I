
const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const message = document.getElementById("loginMessage");

    // Mengambil akun yang sudah didaftarkan
    const savedUser = JSON.parse(
        localStorage.getItem("munchiesUser")
    );

    // Validasi input
    if (email === "" || password === "") {
        message.textContent = "Email dan password wajib diisi!";
        message.className = "message-error";
        return;
    }

    // Memeriksa akun
    if (
        savedUser &&
        email === savedUser.email &&
        password === savedUser.password
    ) {
        message.textContent = "Login berhasil! Mengalihkan halaman...";
        message.className = "message-success";

        localStorage.setItem("isLoggedIn", "true");

        setTimeout(function() {
            window.location.href = "menu.html";
        }, 1000);

    } else {
        message.textContent = "Email atau password salah. Silakan coba lagi!";
        message.className = "message-error";
    }
});
