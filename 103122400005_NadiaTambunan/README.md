# Tugas 6 — Laporan Praktikum Modul 9: NestJS Dasar & Arsitektur MVC

| Atribut | Keterangan |
| :--- | :--- |
| **Nama** | Nadia Tambunan |
| **NIM** | `103122400005` |
| **Mata Kuliah** | Perancangan dan Pemrograman Web (PPW) |
| **Proyek Backend** | [`perancangan-pemrograman-be`](./perancangan-pemrograman-be) |
| **Base URL** | `http://localhost:3001` |

---

## 1. Ringkasan Arsitektur & Konsep MVC di NestJS

Aplikasi backend ini dibangun menggunakan **NestJS** (TypeScript + Express) untuk menyediakan REST API manajemen tugas (*Task Management API*). Pemisahan tanggung jawab mengikuti pola **MVC** yang dimodularisasi:

```mermaid
flowchart LR
  Client["Frontend (localhost:5173) / REST Client"] --> CORS["CORS Middleware"]
  CORS --> Pipe["Global ValidationPipe"]
  Pipe --> Controller["TasksController (/tasks)"]
  Controller --> Service["TasksService (In-Memory Map)"]
  Service --> Entity["Task Entity"]
  Pipe -. Error 400 .-> Filter["HttpExceptionFilter"]
  Service -. Error 404 .-> Filter
  Filter --> Client
```

| Komponen NestJS | File di Proyek | Tanggung Jawab |
| :--- | :--- | :--- |
| **Bootstrap** | [`src/main.ts`](./perancangan-pemrograman-be/src/main.ts) | Mengaktifkan CORS, `ValidationPipe` global, `HttpExceptionFilter` global, serta menjalankan server di port `3001`. |
| **Root Module** | [`src/app.module.ts`](./perancangan-pemrograman-be/src/app.module.ts) | Mendaftarkan `TasksModule`, `AppController`, dan `AppService`. |
| **Feature Module** | [`src/tasks/tasks.module.ts`](./perancangan-pemrograman-be/src/tasks/tasks.module.ts) | Mengelompokkan `TasksController` dan `TasksService` dalam satu modul fitur. |
| **Entity** | [`src/tasks/entities/task.entity.ts`](./perancangan-pemrograman-be/src/tasks/entities/task.entity.ts) | Mendefinisikan struktur data `Task` dan tipe `TaskPriority` (`low`, `medium`, `high`). |
| **DTO** | [`src/tasks/dto/`](./perancangan-pemrograman-be/src/tasks/dto) | Mendefinisikan kontrak validasi payload (`CreateTaskDto`, `UpdateTaskDto`) dan parameter query (`ListTasksQueryDto`). |
| **Controller** | [`src/tasks/tasks.controller.ts`](./perancangan-pemrograman-be/src/tasks/tasks.controller.ts) | Menangani rute HTTP `/tasks` dan meneruskan proses bisnis ke `TasksService` melalui *Dependency Injection*. |
| **Service** | [`src/tasks/tasks.service.ts`](./perancangan-pemrograman-be/src/tasks/tasks.service.ts) | Mengelola penyimpanan in-memory berbasis `Map<string, Task>` (pencarian *O(1)* berdasarkan ID), filter query, pengurutan terbaru, serta pelemparan `NotFoundException`. |
| **Exception Filter** | [`src/common/filters/http-exception.filter.ts`](./perancangan-pemrograman-be/src/common/filters/http-exception.filter.ts) | Menangkap seluruh error secara global, mencatat log dengan `Logger`, dan menyeragamkan format JSON error. |

---

## 2. Setup & Menjalankan Proyek

Masuk ke folder proyek backend, pasang dependensi, lalu jalankan server:

```bash
cd perancangan-pemrograman-be
npm install
npm run start:dev
```

Server berjalan pada `http://localhost:3001` (dapat diubah melalui environment variable `PORT`).
Endpoint awal `GET /` mengembalikan `Hello World!`, dan `GET /health` mengembalikan status kesehatan layanan dalam format JSON.

---

## 3. Struktur Entity & Validasi DTO

### 3.1 Entity `Task`
Setiap objek `Task` mengikuti kontrak data untuk frontend:
- `id`: `string` (UUID v4 yang dibuat otomatis dengan `node:crypto`)
- `title`: `string`
- `description`: `string | null`
- `dueDate`: `string | null` (ISO 8601)
- `priority`: `'low' | 'medium' | 'high'` (default `'medium'`)
- `done`: `boolean` (default `false`)
- `createdAt`: `string` (ISO timestamp)
- `updatedAt`: `string` (ISO timestamp)

### 3.2 Aturan Validasi DTO & `ValidationPipe`
`ValidationPipe` global diaktifkan dengan konfigurasi:
- `whitelist: true` — membuang properti yang tidak terdaftar di DTO.
- `forbidNonWhitelisted: true` — langsung menolak request dengan status `400 Bad Request` apabila terdapat properti asing.
- `transform: true` — mengubah payload dan query string ke tipe DTO secara otomatis (termasuk `trim()` pada `title` dan `description`).

| DTO | Field & Aturan |
| :--- | :--- |
| `CreateTaskDto` | `title` (wajib, string non-kosong setelah trim, 1–200 karakter), `description` (opsional, maks 2000 karakter), `dueDate` (opsional, ISO 8601), `priority` (opsional, salah satu dari `low \| medium \| high`). |
| `UpdateTaskDto` | Mewarisi seluruh field `CreateTaskDto` secara opsional lewat `PartialType`, ditambah `done?: boolean`. |
| `ListTasksQueryDto` | Opsional query filter pada `GET /tasks`: `priority`, `done` (`true`/`false`), dan `search` (maks 100 karakter). |

---

## 4. Daftar Endpoint REST API

| Method | Endpoint | Status Sukses | Deskripsi |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | `200 OK` | Pengecekan root server (`Hello World!`) |
| `GET` | `/health` | `200 OK` | Status layanan dan timestamp server |
| `GET` | `/tasks` | `200 OK` | Mengambil seluruh daftar task (terbaru di atas). Mendukung query opsional `?priority=...&done=...&search=...` |
| `GET` | `/tasks/:id` | `200 OK` | Mengambil detail satu task berdasarkan ID (`404` jika tidak ada) |
| `POST` | `/tasks` | `201 Created` | Membuat task baru dengan validasi DTO (`400` jika tidak valid) |
| `PATCH` | `/tasks/:id` | `200 OK` | Memperbarui sebagian field task, termasuk toggle `done` (`404` jika tidak ada) |
| `DELETE` | `/tasks/:id` | `204 No Content` | Menghapus task berdasarkan ID (`404` jika tidak ada) |

---

## 5. Penanganan Error Global & Konfigurasi CORS

### 5.1 Format Error `HttpExceptionFilter`
Seluruh exception (baik validasi `400`, data tidak ditemukan `404`, maupun error tak terduga `500`) diformat seragam oleh `HttpExceptionFilter`:

```json
{
  "statusCode": 404,
  "error": "Not Found",
  "message": "Task dengan ID \"tidak-ada\" tidak ditemukan",
  "method": "GET",
  "path": "/tasks/tidak-ada",
  "timestamp": "2026-12-11T08:06:11.405Z"
}
```

### 5.2 CORS
CORS diaktifkan di `src/main.ts` agar frontend di `http://localhost:5173` (atau origin yang ditentukan di `CORS_ORIGIN`) diizinkan mengakses endpoint `GET`, `POST`, `PATCH`, `DELETE`, dan `OPTIONS`.

---

## 6. Hasil Pengujian

Proyek ini menyediakan pengujian otomatis (unit test & E2E test menggunakan Vitest + Supertest) serta koleksi request manual di [`perancangan-pemrograman-be/tasks-api.http`](./perancangan-pemrograman-be/tasks-api.http).

### 6.1 Build, Lint, Unit Test, dan E2E Test

```bash
npm run build      # Kompilasi TypeScript NestJS berhasil tanpa error
npm run lint       # oxlint --type-aware: 0 warnings, 0 errors
npm test           # 4 test files passed, 10 tests passed
npm run test:e2e   # 1 test file passed, 3 e2e tests passed (CRUD, 400, 404, CORS)
```

### 6.2 Contoh Verifikasi Endpoint Live (`http://localhost:3001`)

```bash
# 1. Buat task baru (201 Created)
curl -i -X POST http://localhost:3001/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Praktikum NestJS Modul 9","description":"Uji live server port 3001","priority":"high"}'

# 2. Ambil daftar task (200 OK)
curl -i http://localhost:3001/tasks

# 3. Tandai task selesai (200 OK)
curl -i -X PATCH http://localhost:3001/tasks/<id> \
  -H "Content-Type: application/json" \
  -d '{"done":true}'

# 4. Uji validasi title kosong (400 Bad Request)
curl -i -X POST http://localhost:3001/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":""}'
# Response:
# {"statusCode":400,"error":"Bad Request","message":["Judul task wajib diisi dan tidak boleh kosong"],"method":"POST","path":"/tasks","timestamp":"..."}

# 5. Uji ID tidak ditemukan (404 Not Found)
curl -i http://localhost:3001/tasks/tidak-ada
# Response:
# {"statusCode":404,"error":"Not Found","message":"Task dengan ID \"tidak-ada\" tidak ditemukan","method":"GET","path":"/tasks/tidak-ada","timestamp":"..."}

# 6. Hapus task (204 No Content)
curl -i -X DELETE http://localhost:3001/tasks/<id>
```

---

## 7. Kesimpulan

Implementasi backend NestJS untuk Modul 9 berhasil memenuhi seluruh prinsip arsitektur modular MVC: pemisahan `Module`, `Controller`, `Service`, `Entity`, dan `DTO` membuat alur data lebih terstruktur dan mudah diuji. Penerapan *Dependency Injection*, `ValidationPipe` global, `HttpExceptionFilter` global, serta konfigurasi CORS menjamin integrasi yang aman dan konsisten dengan aplikasi frontend. Penyimpanan data saat ini masih bersifat *in-memory* menggunakan `Map`, sehingga data akan direset saat server dimulai ulang dan siap diganti dengan database pada modul selanjutnya.
