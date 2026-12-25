<!-- Watermark: NIM: 103122400018 | Nama: Muhammad Rasyid Ridho -->

# Laporan Praktikum Modul 9 — NestJS Dasar + Struktur MVC

- **Nama:** Muhammad Rasyid Ridho
- **NIM:** 103122400018
- **Kelas:** SE-08-01
- **Proyek:** `perancangan-pemrograman-be`

## Deskripsi Singkat

REST API manajemen tugas (**Task Management API**) berbasis **NestJS** dengan arsitektur modular (MVC), validasi DTO (`ValidationPipe`), penanganan error global (`HttpExceptionFilter`), dan konfigurasi **CORS** untuk terhubung ke frontend (`http://localhost:5173`). Penyimpanan data menggunakan array *in-memory*.

## Daftar Endpoint

Base URL: `http://localhost:3001`

| Method | Endpoint | Keterangan | Status |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | Cek status server (`Hello World!`) | `200 OK` |
| `GET` | `/tasks` | Mengambil semua daftar task | `200 OK` |
| `GET` | `/tasks/:id` | Mengambil detail 1 task berdasarkan ID | `200 OK` / `404 Not Found` |
| `POST` | `/tasks` | Menambahkan task baru | `201 Created` / `400 Bad Request` |
| `PATCH` | `/tasks/:id` | Memperbarui data task | `200 OK` / `404 Not Found` |
| `DELETE` | `/tasks/:id` | Menghapus task | `204 No Content` / `404 Not Found` |

## Struktur Folder

```text
103122400018_MuhammadRasyidRidho/
├── api-test.http
├── nest-cli.json
├── package.json
├── README.md
├── tsconfig.build.json
├── tsconfig.json
└── src/
    ├── main.ts
    ├── app.module.ts
    ├── app.controller.ts
    ├── app.service.ts
    ├── common/
    │   └── filters/
    │       └── http-exception.filter.ts
    └── tasks/
        ├── tasks.module.ts
        ├── tasks.controller.ts
        ├── tasks.service.ts
        ├── entities/
        │   └── task.entity.ts
        └── dto/
            ├── create-task.dto.ts
            └── update-task.dto.ts
```

## Cara Menjalankan

```bash
cd Tugas-6-Starter-nest-js/103122400018_MuhammadRasyidRidho
npm install
npm run start:dev
```

Server berjalan di `http://localhost:3001`.

## Pengujian API

Seluruh skenario CRUD, validasi `400 Bad Request`, dan `404 Not Found` sudah tersedia di file `api-test.http` (bisa langsung dijalankan dengan ekstensi **REST Client** di VS Code) atau menggunakan `curl`.
