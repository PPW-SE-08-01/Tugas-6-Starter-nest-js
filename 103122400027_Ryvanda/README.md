# Laporan Tugas 6 — NestJS Dasar + Struktur MVC (Modul 9)

## Identitas Mahasiswa

- **Nama:** Ryvanda
- **NIM:** 103122400027
- **Kelas:** SE 08-01

---

## Deskripsi Proyek

Backend REST API **Task Manager** berbasis **NestJS 12** (ESM / `"type": "module"`) dengan arsitektur MVC modular. Aplikasi memisahkan tanggung jawab ke dalam `Module`, `Controller`, `Service`, `Entity`, `DTO`, serta dilengkapi `ValidationPipe` global, `HttpExceptionFilter` global, dan konfigurasi **CORS** agar dapat diakses oleh frontend (`http://localhost:5173`).

Pada Tugas 6 (Modul 9), data masih disimpan sementara di memori (*in-memory array*) dan akan dimigrasikan ke PostgreSQL dengan Prisma ORM pada Tugas 7 (Modul 10).

---

## Struktur Folder

```text
103122400027_Ryvanda/
├── assets/
│   ├── build-lint-test.png
│   ├── crud-api-nestjs.png
│   ├── struktur-folder-mvc.png
│   └── validasi-error-handling.png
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
│   │   ├── tasks.controller.spec.ts
│   │   ├── tasks.controller.ts
│   │   ├── tasks.module.ts
│   │   ├── tasks.service.spec.ts
│   │   └── tasks.service.ts
│   ├── app.controller.spec.ts
│   ├── app.controller.ts
│   ├── app.module.ts
│   ├── app.service.ts
│   └── main.ts
├── test/
│   └── app.e2e-spec.ts
├── .gitignore
├── .oxlintrc.json
├── .prettierrc
├── nest-cli.json
├── package.json
├── package-lock.json
├── requests.http
├── tsconfig.build.json
├── tsconfig.json
├── vitest.config.e2e.ts
└── vitest.config.ts
```

---

## Pembahasan Implementasi (Modul 9)

### 1. Setup Proyek & Konfigurasi Global (`src/main.ts`, `src/app.module.ts`)
![Struktur Folder Proyek NestJS & Arsitektur MVC](./assets/struktur-folder-mvc.png)

- Aplikasi dibuat menggunakan `NestFactory.create(AppModule)` dan dijalankan di port `3001` (`process.env.PORT ?? 3001`).
- **CORS** diaktifkan untuk origin `http://localhost:5173`.
- **`ValidationPipe` global** diaktifkan dengan opsi:
  - `whitelist: true` — membuang properti yang tidak didefinisikan pada DTO.
  - `forbidNonWhitelisted: true` — menolak request dengan `400 Bad Request` apabila terdapat properti asing.
  - `transform: true` — mengubah payload menjadi instance kelas DTO secara otomatis.
- **`HttpExceptionFilter` global** menangkap seluruh exception dan mengembalikan format JSON yang konsisten.

### 2. Module, Controller, Service & Dependency Injection
- `TasksModule` mendaftarkan `TasksController` dan `TasksService`, lalu diimpor oleh `AppModule`.
- `TasksService` ditandai `@Injectable()` sehingga NestJS melakukan *Dependency Injection* otomatis ke constructor `TasksController`.
- Seluruh logika CRUD (`findAll`, `findOne`, `create`, `update`, `remove`) berada di `TasksService` menggunakan `randomUUID()` dari `node:crypto`.

### 3. Entity & DTO (`class-validator`)
- `Task` memiliki field: `id`, `title`, `description`, `dueDate`, `priority` (`'low' | 'medium' | 'high'`), `done`, `createdAt`, `updatedAt`.
- `CreateTaskDto` memvalidasi `title` wajib (1–200 karakter), serta field opsional `description`, `dueDate` (ISO date string), dan `priority`.
- `UpdateTaskDto` memperluas `PartialType(CreateTaskDto)` dan menambahkan field opsional `done` (`boolean`).

### 4. Global Exception Filter (`src/common/filters/http-exception.filter.ts`)
Format respons error terstandar:

```json
{
  "statusCode": 404,
  "path": "/tasks/tidak-ada",
  "timestamp": "2026-12-29T03:01:24.831Z",
  "message": {
    "message": "Task dengan id tidak-ada tidak ditemukan",
    "error": "Not Found",
    "statusCode": 404
  }
}
```

---

## Daftar Endpoint REST API

| Method | Endpoint | Deskripsi | Status Sukses |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | Cek status server (`Hello World!`) | `200 OK` |
| `GET` | `/tasks` | Mengambil seluruh task (urut `createdAt` desc) | `200 OK` |
| `GET` | `/tasks/:id` | Mengambil satu task berdasarkan ID | `200 OK` / `404` |
| `POST` | `/tasks` | Menambahkan task baru | `201 Created` / `400` |
| `PATCH` | `/tasks/:id` | Memperbarui sebagian data task | `200 OK` / `400` / `404` |
| `DELETE` | `/tasks/:id` | Menghapus task berdasarkan ID | `204 No Content` / `404` |

---

## Hasil Verifikasi & Pengujian

### 1. Build, Lint, Unit Test, dan E2E Test
![Hasil Build, Lint, Unit Test, dan E2E Test Tugas 6](./assets/build-lint-test.png)

- `npm run build` — lulus tanpa error.
- `npm run lint` (`oxlint --type-aware src/ test/`) — `Found 0 warnings and 0 errors.`
- `npm test` (`vitest run`) — **3 test files passed, 9/9 tests passed**.
- `npm run test:e2e` — **1 test file passed, 4/4 tests passed** (full CRUD, validasi 400 judul kosong & field asing, 404 format terstandar).

### 2. Pengujian Live HTTP (`curl`)

![Pengujian CRUD REST API Tugas 6](./assets/crud-api-nestjs.png)

![Pengujian Validasi Input dan HttpExceptionFilter Tugas 6](./assets/validasi-error-handling.png)

```text
GET / -> HTTP/1.1 200 OK
Hello World!

POST /tasks -> 201 Created
{"id":"0a726c93-8dbe-4547-a27b-65344434cc60","title":"Belajar NestJS Dasar","description":"Implementasi Modul 9 MVC","dueDate":null,"priority":"high","done":false,"createdAt":"2026-12-29T03:01:24.671Z","updatedAt":"2026-12-29T03:01:24.671Z"}

PATCH /tasks/0a726c93-8dbe-4547-a27b-65344434cc60 -> 200 OK
{"id":"0a726c93-8dbe-4547-a27b-65344434cc60","title":"Belajar NestJS Dasar","description":"Implementasi Modul 9 MVC","dueDate":null,"priority":"high","done":true,"createdAt":"2026-12-29T03:01:24.671Z","updatedAt":"2026-12-29T03:01:24.793Z"}

POST /tasks ({"title":""}) -> HTTP 400
{"statusCode":400,"path":"/tasks","timestamp":"2026-12-29T03:01:24.816Z","message":{"message":["title must be longer than or equal to 1 characters"],"error":"Bad Request","statusCode":400}}

GET /tasks/tidak-ada -> HTTP 404
{"statusCode":404,"path":"/tasks/tidak-ada","timestamp":"2026-12-29T03:01:24.831Z","message":{"message":"Task dengan id tidak-ada tidak ditemukan","error":"Not Found","statusCode":404}}

DELETE /tasks/0a726c93-8dbe-4547-a27b-65344434cc60 -> HTTP 204
GET /tasks -> []
```

---

## Cara Menjalankan

```bash
cd 103122400027_Ryvanda
npm install
npm run start:dev
```

Server berjalan di `http://localhost:3001`. Daftar request pengujian tersedia pada file [requests.http](./requests.http).

Perintah tambahan:
```bash
npm run build      # Kompilasi TypeScript ke dist/
npm run lint       # Analisis statis dengan oxlint
npm test           # Menjalankan unit test (Vitest)
npm run test:e2e   # Menjalankan e2e test (Supertest + Vitest)
```

---

## Kesimpulan

NestJS membantu menyusun backend REST API yang terstruktur dan mudah dirawat melalui pemisahan `Module`, `Controller`, `Service`, `Entity`, dan `DTO`. Mekanisme *Dependency Injection*, `ValidationPipe`, `HttpExceptionFilter`, dan CORS memastikan validasi input serta format respons error konsisten. Karena penyimpanan masih berbasis memori, seluruh data akan hilang saat server dimulai ulang — hal ini akan diselesaikan pada Tugas 7 melalui integrasi PostgreSQL dan Prisma ORM.
