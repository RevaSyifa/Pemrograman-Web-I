
const express = require("express");
const fs = require("fs");
const path = require("path");

const router = express.Router();

const dataPath = path.join(__dirname, "../data/menu.json");

// Membaca data menu
function readMenu() {
    const data = fs.readFileSync(dataPath, "utf8");
    return JSON.parse(data);
}

// Menyimpan data menu
function saveMenu(data) {
    fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
}

// READ: Menampilkan semua menu
router.get("/", (req, res) => {
    const menu = readMenu();
    res.json(menu);
});

// READ: Menampilkan menu berdasarkan ID
router.get("/:id", (req, res) => {
    const menu = readMenu();
    const item = menu.find(m => m.id === Number(req.params.id));

    if (!item) {
        return res.status(404).json({ message: "Menu tidak ditemukan" });
    }

    res.json(item);
});

// CREATE: Menambahkan menu baru
router.post("/", (req, res) => {
    const menu = readMenu();
    const { nama, kategori, harga } = req.body;

    if (!nama || !kategori || harga === undefined || !Number.isFinite(Number(harga)) || Number(harga) <= 0) {
        return res.status(400).json({ message: "Data menu tidak valid" });
    }

    const newItem = {
        id: menu.length ? Math.max(...menu.map(m => m.id)) + 1 : 1,
        nama,
        kategori,
        harga: Number(harga)
    };

    menu.push(newItem);
    saveMenu(menu);

    res.status(201).json({
        message: "Menu berhasil ditambahkan",
        data: newItem
    });
});

// UPDATE: Mengubah menu
router.put("/:id", (req, res) => {
    const menu = readMenu();
    const index = menu.findIndex(m => m.id === Number(req.params.id));

    if (index === -1) {
        return res.status(404).json({ message: "Menu tidak ditemukan" });
    }

    const { nama, kategori, harga } = req.body;

    if (!nama || !kategori || harga === undefined || !Number.isFinite(Number(harga)) || Number(harga) <= 0) {
        return res.status(400).json({ message: "Data menu tidak valid" });
    }

    menu[index] = {
        id: Number(req.params.id),
        nama,
        kategori,
        harga: Number(harga)
    };

    saveMenu(menu);

    res.json({
        message: "Menu berhasil diperbarui",
        data: menu[index]
    });
});

// DELETE: Menghapus menu
router.delete("/:id", (req, res) => {
    const menu = readMenu();
    const filteredMenu = menu.filter(m => m.id !== Number(req.params.id));

    if (filteredMenu.length === menu.length) {
        return res.status(404).json({ message: "Menu tidak ditemukan" });
    }

    saveMenu(filteredMenu);

    res.json({ message: "Menu berhasil dihapus" });
});

module.exports = router;
