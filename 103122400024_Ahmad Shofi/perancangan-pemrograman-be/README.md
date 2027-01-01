# Laporan Praktikum Modul 9 — NestJS Dasar + Struktur MVC

**Nama:** Kevin Ferdinand Nugroho | **NIM:** 103122400003 | **Kelas:** SE 08-01
**Proyek:** `perancangan-pemrograman-be`

## 9.2 Setup Proyek NestJS

```bash
npm install -g @nestjs/cli
nest new perancangan-pemrograman-be
cd perancangan-pemrograman-be
npm run start:dev
```

- `main.ts`: titik masuk aplikasi (`NestFactory.create()` lalu `listen`).
- `app.module.ts`: module akar, tempat module fitur didaftarkan lewat `imports`.
- Server mode watch berjalan di `http://localhost:3000` (tampil `Hello World!`). Port diubah ke 3001 agar sesuai frontend:

```ts
await app.listen(3001);
```

## 9.3 Module, Controller, dan Service

```bash
nest g resource tasks
```

- **Module** (`tasks.module.ts`): mendaftarkan `controllers: [TasksController]` dan `providers: [TasksService]`.
- **Entity** (`task.entity.ts`): `id, title, description, dueDate, priority ('low'|'medium'|'high'), done, createdAt, updatedAt`.
- **Service** (`tasks.service.ts`): logika bisnis dengan data di array memori. Method: `findAll`, `findOne` (lempar `NotFoundException`), `create`, `update`, `remove`.
- **Dependency Injection**: `@Injectable()` menandai provider. NestJS membuat satu instance `TasksService` dan menyuntikkannya ke controller lewat constructor, sehingga kelas tidak membuat objek dependensinya sendiri.

> 📸 Screenshot: Struktur folder ![Screenshots](screenshots/image-copy.png)


> 📸 Screenshot: Outputs ![Screenshots](screenshots/image.png)

## Kesimpulan

NestJS memisahkan tanggung jawab lewat Module, Controller, Service, Entity, dan DTO. DI mempermudah penyambungan antarkomponen, ValidationPipe dan Exception Filter menjaga input dan respons error tetap konsisten, dan CORS membuat frontend bisa mengakses API. Data masih di memori, jadi hilang saat server restart.