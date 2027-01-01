# Tugas 6 Praktikum Perancangan dan Pemrograman Backend - REST API dengan NestJS

- Nama: Najwa Areefa G
- NIM: 103122400028

## Deskripsi Tugas

Di tugas praktikum kali ini, aku mengembangkan REST API sederhana untuk mengelola daftar tugas (*tasks*) menggunakan NestJS dan TypeScript.

API ini bisa digunakan untuk menambahkan tugas, melihat daftar atau detail tugas, memperbarui data, dan menghapus tugas. Setiap tugas punya judul, deskripsi, tanggal tenggat, prioritas, status selesai, serta waktu dibuat dan diperbarui.

Data tugas saat ini disimpan sementara di memori aplikasi, jadi data akan hilang kalau server dimulai ulang.

## Fitur & Implementasi HTTP Method

Di project ini, aku mengimplementasikan empat operasi CRUD:

### GET: Mengambil Data

1. `GET /tasks` mengambil semua tugas dan mengurutkannya dari yang terbaru.
2. `GET /tasks/:id` mengambil detail tugas berdasarkan ID.

### POST: Menambahkan Data

1. `POST /tasks` membuat tugas baru dari data JSON yang dikirim.
2. ID unik, status awal `false`, dan waktu pembuatan dibuat oleh server.
3. Prioritas akan diisi `medium` kalau tidak ditentukan.

### PATCH: Memperbarui Data

1. `PATCH /tasks/:id` memperbarui sebagian data tugas berdasarkan ID.
2. Status tugas bisa diubah melalui properti `done`.
3. Waktu `updatedAt` diperbarui setiap kali tugas diubah.

### DELETE: Menghapus Data

1. `DELETE /tasks/:id` menghapus tugas berdasarkan ID.
2. Jika berhasil, API mengirim respons `204 No Content`.

##  Validasi & Penanganan Error

- Judul wajib diisi dan panjangnya 1–200 karakter.
- Deskripsi bersifat opsional dan maksimal 2.000 karakter.
- Tanggal tenggat harus berupa format tanggal yang valid.
- Prioritas hanya menerima `low`, `medium`, atau `high`.
- Properti yang tidak dikenal akan ditolak.
- Kalau ID tugas tidak ditemukan, API mengirim status `404`.

Validasi dijalankan menggunakan DTO dan `class-validator`. Error HTTP ditangani oleh filter khusus dengan respons yang memuat status, path, waktu, dan pesan error.

## Struktur Project

```text
perancangan-pemrograman-be/
├── src/
│   ├── common/
│   │   └── filters/
│   │       └── http-exception.filter.ts  # Format respons error
│   ├── tasks/
│   │   ├── dto/                          # Validasi data masuk
│   │   ├── entities/
│   │   │   └── task.entity.ts            # Bentuk data tugas
│   │   ├── tasks.controller.ts           # Endpoint HTTP
│   │   ├── tasks.service.ts              # Logika CRUD dan data tugas
│   │   └── tasks.module.ts               # Modul fitur tugas
│   ├── app.module.ts                     # Modul utama aplikasi
│   └── main.ts                           # Konfigurasi dan server
├── test/                                 # Pengujian end-to-end
└── package.json                          # Script dan dependency
```

## Cara Menjalankan Project

1. Pastikan Node.js dan npm sudah terpasang.
2. Buka terminal di folder `perancangan-pemrograman-be`.
3. Install dependency:

   ```bash
   npm install
   ```

4. Jalankan server dalam mode development:

   ```bash
   npm run start:dev
   ```

5. Server berjalan di `http://localhost:3000`. Endpoint bisa dicoba menggunakan Postman, Insomnia, atau `curl`.

## Menjalankan Pengujian

```bash
npm test            # Pengujian unit
npm run test:e2e    # Pengujian end-to-end
```

## Contoh Request

Membuat tugas:

```http
POST http://localhost:3000/tasks
Content-Type: application/json

{
  "title": "Belajar NestJS",
  "description": "Mencoba membuat REST API",
  "priority": "medium"
}
```

Memperbarui status tugas:

```http
PATCH http://localhost:3000/tasks/ID_TUGAS
Content-Type: application/json

{
  "done": true
}
```
