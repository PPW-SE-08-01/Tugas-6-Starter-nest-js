# Modul-9-NestJS-Dasar-dan-Struktur-MVC

# Tugas Praktikum Pemrograman Web

## NestJS Dasar & Struktur MVC (REST API Task Manager)

Aplikasi backend REST API sederhana berbasis NestJS dengan arsitektur modular dan pola Model-View-Controller (MVC) untuk mengelola daftar tugas (*Task Manager*). Data disimpan sementara di dalam memori menggunakan *array* pada `TasksService`, dilengkapi dengan validasi masukan menggunakan DTO (`class-validator` dan `class-transformer`), penanganan kesalahan terpusat menggunakan `HttpExceptionFilter`, serta konfigurasi CORS agar dapat terhubung dengan aplikasi frontend React (`http://localhost:5173`).

### Identitas Mahasiswa

- **Nama:** Geusan Edurais Aria Daffa
- **NIM:** 103122400026
- **Kelas:** SE-08-01

---

### Screenshot Output

#### 1. Setup Proyek NestJS dan Menjalankan Server Development
Inisialisasi proyek NestJS menggunakan Nest CLI (`nest new perancangan-pemrograman-be`) serta menjalankan server development pada port `3001`.
![Setup NestJS](assets/setup_nestjs.png)

#### 2. Struktur Resource Tasks (Module, Controller, Service, Entity, DTO)
Pembuatan resource `tasks` yang terdiri dari `TasksModule`, `TasksController`, `TasksService`, `Task` entity, serta `CreateTaskDto` dan `UpdateTaskDto`.
![Struktur Resource Tasks](assets/struktur_tasks.png)

#### 3. Pengujian Endpoint CRUD (`GET`, `POST`, `PATCH`, `DELETE /tasks`)
Pengujian endpoint REST API `/tasks` menggunakan REST Client / Postman / PowerShell untuk membuat, membaca, memperbarui status selesai (`done`), dan menghapus task.
![Pengujian CRUD Tasks](assets/crud_tasks.png)

#### 4. Validasi Masukan dengan DTO (`400 Bad Request`)
Pengujian validasi input menggunakan `ValidationPipe` global ketika mengirimkan payload yang tidak valid (misalnya `title` kosong atau properti asing).
![Validasi DTO](assets/validasi_dto.png)

#### 5. Penanganan Kesalahan dengan Exception Filter (`404 Not Found`)
Pengujian `HttpExceptionFilter` global ketika mengakses `GET /tasks/:id` dengan ID yang tidak ditemukan.
![Exception Filter](assets/exception_filter.png)

---

### Struktur File

```
perancangan-pemrograman-be/
├── README.md
├── assets/
│   ├── crud_tasks.png
│   ├── exception_filter.png
│   ├── setup_nestjs.png
│   ├── struktur_tasks.png
│   └── validasi_dto.png
├── src/
│   ├── common/
│   │   └── filters/
│   │       └── http-exception.filter.ts
│   ├── tasks/
│   │   ├── dto/
│   │   │   ├── create-task.dto.ts
│   │   │   └── update-task.dto.ts
│   │   ├── entities/
│   │   │   └── task.entity.ts
│   │   ├── tasks.controller.ts
│   │   ├── tasks.module.ts
│   │   └── tasks.service.ts
│   ├── app.controller.ts
│   ├── app.module.ts
│   ├── app.service.ts
│   └── main.ts
├── test/
│   └── app.e2e-spec.ts
├── nest-cli.json
├── package.json
├── package-lock.json
├── tsconfig.build.json
└── tsconfig.json
```

---

### Cara Menjalankan Proyek

1. Instal semua dependensi:
   ```bash
   npm install
   ```
2. Jalankan server development:
   ```bash
   npm run start:dev
   ```
3. Server akan berjalan pada `http://localhost:3001` dengan endpoint utama `/tasks` (`GET`, `POST`, `PATCH`, `DELETE`).
