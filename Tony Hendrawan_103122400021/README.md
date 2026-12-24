# Modul 9 - NestJS Dasar + Struktur MVC

Nama: Tony Hendrawan  
NIM: 103122400021  

---

## 1. Deskripsi Singkat

Proyek ini adalah REST API manajemen tugas (Task Management API) menggunakan NestJS yang berjalan pada http://localhost:3001 dengan fitur CRUD (GET, POST, PATCH, DELETE), validasi DTO (ValidationPipe), serta penanganan error global (HttpExceptionFilter).

## 2. Daftar Endpoint

Base URL: http://localhost:3001

- GET / : Cek status server (200 OK)
- GET /tasks : Mengambil semua data task (200 OK)
- GET /tasks/:id : Mengambil detail task berdasarkan id (200 OK)
- POST /tasks : Membuat task baru (201 Created)
- PATCH /tasks/:id : Memperbarui data task berdasarkan id (200 OK)
- DELETE /tasks/:id : Menghapus task berdasarkan id (204 No Content)

## 3. Hasil Pengujian dan Screenshot

1. Menjalankan Server / Root Check
Server NestJS berhasil dijalankan pada port 3001 dan merespons request awal.

![Output Server](docs/output.png)

2. Create Task (POST /tasks)
Mengirim data task baru dalam format JSON dan menerima response 201 Created beserta id (UUID) yang dibuat otomatis.

![Output POST](docs/output%20post.png)

3. Read Task (GET /tasks)
Mengambil daftar task yang tersimpan di memori dan menerima response 200 OK.

![Output GET](docs/output%20get.png)

4. Update Task (PATCH /tasks/:id)
Memperbarui data task berdasarkan id (misalnya judul atau status done) dan menerima response 200 OK.

![Output Update](docs/output%20update.png)

5. Delete Task (DELETE /tasks/:id)
Menghapus task berdasarkan id dan menerima response 204 No Content.

![Output Delete](docs/output%20delete.png)

## 4. Kesimpulan

REST API berbasis NestJS berhasil dibuat dan diuji untuk seluruh operasi CRUD menggunakan REST Client. Validasi input berjalan sesuai DTO dan data tersimpan sementara di memori aplikasi (in-memory array).
