
# Project 2 - Munchies! CRUD API

## Deskripsi
Project ini merupakan REST API sederhana untuk mengelola data menu makanan Munchies! menggunakan Node.js dan Express.

## Teknologi
- Node.js
- Express.js
- CORS
- Postman
- JSON

## Cara Menjalankan
1. Buka folder Project2 di terminal.
2. Jalankan npm install.
3. Jalankan node server.js.
4. Buka http://localhost:3000

## Endpoint API

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | /api/menu | Menampilkan semua menu |
| GET | /api/menu/:id | Menampilkan menu berdasarkan ID |
| POST | /api/menu | Menambahkan menu |
| PUT | /api/menu/:id | Mengubah menu |
| DELETE | /api/menu/:id | Menghapus menu |

## Penyimpanan Data
Data menu disimpan dalam file data/menu.json.

## Pengujian
Pengujian API dilakukan menggunakan Postman dan seluruh fitur CRUD berhasil dijalankan.
