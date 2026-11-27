
const registerForm = document.getElementById("registerForm");

registerForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const fullname = document.getElementById("fullname").value.trim();
    const email = document.getElementById("regEmail").value.trim();
    const password = document.getElementById("regPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const message = document.getElementById("registerMessage");

    // Validasi nama
    if (fullname === "") {
        message.textContent = "Nama lengkap wajib diisi!";
        message.className = "message-error";
        return;
    }

    // Validasi panjang password
    if (password.length < 6) {
        message.textContent = "Password minimal harus 6 karakter!";
        message.className = "message-error";
        return;
    }

    // Validasi konfirmasi password
    if (password !== confirmPassword) {
        message.textContent = "Konfirmasi password tidak cocok!";
        message.className = "message-error";
        return;
    }

    // Menyimpan akun ke localStorage
    const user = {
        fullname: fullname,
        email: email,
        password: password
    };

    localStorage.setItem("munchiesUser", JSON.stringify(user));

    message.textContent = "Registrasi berhasil! Silakan login.";
    message.className = "message-success";

    // Mengarahkan pengguna ke halaman login
    setTimeout(function() {
        window.location.href = "login.html";
    }, 1500);
});
