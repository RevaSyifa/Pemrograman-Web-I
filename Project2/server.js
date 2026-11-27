
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Halaman utama API
app.get("/", (req, res) => {
    res.json({
        message: "Selamat datang di Munchies! API",
        status: "Server berjalan"
    });
});

// Menghubungkan route menu
const menuRoutes = require("./routes/menu");
app.use("/api/menu", menuRoutes);

// Menjalankan server
app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});
