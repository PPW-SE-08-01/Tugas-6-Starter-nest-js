# Laporan Praktikum Modul 9 — NestJS Dasar + Struktur MVC

**Nama:** Aradea Satria Permana | **NIM:** 103122400014 | **Kelas:** SE 08-01  
**Proyek:** `perancangan-pemrograman-be`

---

## 9.2 Setup Proyek NestJS

Inisialisasi proyek backend menggunakan NestJS CLI dan menjalankan server mode pengembangan (*watch mode*):

```bash
npm install -g @nestjs/cli
nest new perancangan-pemrograman-be
cd perancangan-pemrograman-be
npm run start:dev
```

- **`main.ts`**: titik masuk aplikasi (`NestFactory.create(AppModule)` lalu `listen`). Konfigurasi global `app.enableCors()`, `ValidationPipe`, dan `HttpExceptionFilter` juga didaftarkan di sini.
- **`app.module.ts`**: *root module* (module akar), tempat module fitur seperti `TasksModule` didaftarkan melalui properti `imports`.

Secara default server mode watch berjalan di `http://localhost:3000` (menampilkan `Hello World!`). Port kemudian diubah ke `3001` agar tidak bentrok dan sesuai dengan kebutuhan frontend:

```ts
await app.listen(3001);
```

---

## 9.3 Module, Controller, dan Service

Resource fitur `tasks` dibuat mengikuti pola modular NestJS:

```bash
nest g resource tasks
```

- **Module (`src/tasks/tasks.module.ts`)**: mendaftarkan `controllers: [TasksController]` dan `providers: [TasksService]`, lalu diimpor oleh `AppModule`.
- **Entity (`src/tasks/entities/task.entity.ts`)**: mendefinisikan struktur data `Task` dengan properti `id`, `title`, `description`, `dueDate`, `priority` (`'low' | 'medium' | 'high'`), `done`, `createdAt`, dan `updatedAt`.
- **DTO & Validasi (`src/tasks/dto/create-task.dto.ts`, `update-task.dto.ts`)**: memvalidasi body request menggunakan decorator `class-validator` bersama `ValidationPipe` global (`whitelist: true`, `forbidNonWhitelisted: true`, `transform: true`).
- **Controller (`src/tasks/tasks.controller.ts`)**: menangani routing HTTP REST API untuk endpoint `/tasks` (`POST`, `GET`, `GET :id`, `PATCH :id`, `DELETE :id`) dengan `ParseIntPipe` pada parameter `id`.
- **Service (`src/tasks/tasks.service.ts`)**: mengelola logika bisnis CRUD dengan penyimpanan data sementara di array memori. Method yang diimplementasikan meliputi `findAll`, `findOne` (melempar `NotFoundException` jika ID tidak ditemukan), `create`, `update`, dan `remove`.
- **Dependency Injection (DI)**: decorator `@Injectable()` menandai `TasksService` sebagai provider. NestJS membuat satu instance `TasksService` dan menyuntikkannya ke `TasksController` melalui `constructor`, sehingga controller tidak perlu membuat objek dependensinya sendiri.
- **Exception Filter (`src/common/filters/http-exception.filter.ts`)**: menangkap `HttpException` secara global agar respons error (seperti `400 Bad Request` dan `404 Not Found`) selalu konsisten memuat `statusCode`, `message`, `timestamp`, dan `path`.

### 📸 Screenshot: Struktur Folder

![Struktur Folder perancangan-pemrograman-be](./screenshots/struktur-folder.png)

### 📸 Screenshot: Outputs

![Outputs Server dan Pengujian Endpoint Tasks](./screenshots/outputs.png)

---

## Kesimpulan

NestJS memisahkan tanggung jawab secara terstruktur melalui Module, Controller, Service, Entity, dan DTO. Mekanisme Dependency Injection mempermudah penyambungan antarkomponen tanpa ketergantungan erat (*tight coupling*), `ValidationPipe` dan `Exception Filter` menjaga validitas input serta format respons error tetap konsisten, dan konfigurasi CORS memungkinkan frontend mengakses API secara langsung di port `3001`. Karena penyimpanan data masih berada di array memori, seluruh data akan hilang saat server di-restart.
