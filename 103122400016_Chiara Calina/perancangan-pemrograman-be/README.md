# MODUL 9 - NestJS Dasar + Struktur MVC

## Identitas Praktikan

| Keterangan | Isi |
|---|---|
| Nama | Chiara Calina Devi |
| NIM | 103122400016 |
| Kelas | SE08-01 |
| Mata Kuliah | Pemrograman Web |
| Modul | MODUL 9. NestJS Dasar + Struktur MVC |

---

## 1. Pendahuluan

Laporan ini berisi hasil praktikum MODUL 9 mengenai dasar pengembangan backend menggunakan **NestJS**. Praktikum menerapkan pola **MVC**, **Dependency Injection**, **REST API**, **DTO**, **validation pipe**, **exception handling**, dan **CORS**.

Backend pada praktikum ini menyediakan API untuk mengelola data task. Data disimpan sementara di dalam array pada memori sehingga tidak memerlukan database. Server dijalankan pada `http://localhost:3001`.

## 2. Tujuan Praktikum

Setelah menyelesaikan praktikum ini, pemahaman yang diharapkan adalah:

1. Membuat aplikasi dan module menggunakan NestJS.
2. Memahami struktur `Module`, `Controller`, dan `Service`.
3. Membuat REST endpoint untuk operasi CRUD.
4. Menggunakan Dependency Injection.
5. Melakukan validasi request dengan DTO dan `class-validator`.
6. Menangani error secara global.
7. Mengaktifkan CORS untuk frontend.
8. Menguji aplikasi menggunakan unit test dan e2e test.

## 3. Teknologi dan Library

- Node.js
- TypeScript
- NestJS
- Express
- `class-validator`
- `class-transformer`
- `@nestjs/mapped-types`
- Vitest
- Supertest

## 4. Persiapan dan Instalasi

Masuk ke folder proyek:

```bash
cd "103122400016_Chiara Calina/perancangan-pemrograman-be"
```

Install dependency:

```bash
npm install
```

Install library validasi:

```bash
npm install class-validator class-transformer @nestjs/mapped-types
```

## 5. Struktur Folder

```text
src/
├── common/
│   └── filters/
│       └── http-exception.filter.ts
├── tasks/
│   ├── dto/
│   │   ├── create-task.dto.ts
│   │   └── update-task.dto.ts
│   ├── entities/
│   │   └── task.entity.ts
│   ├── tasks.controller.ts
│   ├── tasks.module.ts
│   └── tasks.service.ts
├── app.controller.ts
├── app.module.ts
├── app.service.ts
└── main.ts
```

## 6. Pembentukan Module Tasks

Resource Tasks dibuat melalui `TasksModule`, `TasksController`, dan `TasksService`.

```typescript
@Module({
  controllers: [TasksController],
  providers: [TasksService],
})
export class TasksModule {}
```

`TasksModule` kemudian didaftarkan pada `AppModule`:

```typescript
@Module({
  imports: [TasksModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
```

## 7. Entity Task

Entity mendefinisikan bentuk data Task:

```typescript
export type Priority = 'low' | 'medium' | 'high';

export class Task {
  id: string;
  title: string;
  description: string | null;
  dueDate: string | null;
  priority: Priority;
  done: boolean;
  createdAt: string;
  updatedAt: string;
}
```

## 8. Service dan Penyimpanan Data

`TasksService` menyimpan task dalam array di memori:

```typescript
private tasks: Task[] = [];
```

Service bertanggung jawab atas:

- Mengambil seluruh task.
- Mengambil satu task berdasarkan ID.
- Membuat task baru.
- Mengubah task.
- Menghapus task.
- Menghasilkan error `404` jika task tidak ditemukan.

Setiap task baru mempunyai ID unik menggunakan `randomUUID()`. Nilai default untuk `priority` adalah `medium`, sedangkan `done` bernilai `false`.

## 9. Controller dan REST Routing

Controller menggunakan prefix `tasks`, sehingga seluruh endpoint diawali `/tasks`.

| Method | Endpoint | Fungsi |
|---|---|---|
| `GET` | `/tasks` | Mengambil seluruh task |
| `GET` | `/tasks/:id` | Mengambil satu task |
| `POST` | `/tasks` | Menambah task |
| `PATCH` | `/tasks/:id` | Mengubah sebagian atau seluruh task |
| `DELETE` | `/tasks/:id` | Menghapus task |

Contoh Dependency Injection:

```typescript
constructor(private readonly tasksService: TasksService) {}
```

NestJS secara otomatis membuat instance `TasksService` dan menyuntikkannya ke `TasksController`.

## 10. Data Transfer Object dan Validasi

`CreateTaskDto` membatasi properti yang boleh dikirim pada request `POST`:

```typescript
export class CreateTaskDto {
  @IsString()
  @MinLength(1)
  @MaxLength(200)
  title: string;

  @IsOptional()
  @IsString()
  @MaxLength(2000)
  description?: string;

  @IsOptional()
  @IsDateString()
  dueDate?: string;

  @IsOptional()
  @IsIn(['low', 'medium', 'high'])
  priority?: Priority;
}
```

`UpdateTaskDto` menggunakan `PartialType` sehingga semua properti pada `CreateTaskDto` menjadi opsional. Properti `done` ditambahkan sebagai boolean.

Validasi diaktifkan secara global pada `main.ts`:

```typescript
app.useGlobalPipes(
  new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }),
);
```

Ketentuan pipe:

- `whitelist`: membuang properti yang tidak ada dalam DTO.
- `forbidNonWhitelisted`: menolak request yang memiliki properti asing.
- `transform`: mengubah payload JSON menjadi instance DTO.

## 11. Penanganan Error

`TasksService.findOne()` menggunakan `NotFoundException` untuk task yang tidak ditemukan:

```typescript
throw new NotFoundException(`Task dengan id ${id} tidak ditemukan`);
```

Respons error ditangkap secara global oleh `HttpExceptionFilter` agar respons memiliki format konsisten:

```json
{
  "statusCode": 404,
  "path": "/tasks/tidak-ada",
  "timestamp": "2026-12-04T03:42:00.000Z",
  "message": "Task dengan id tidak-ada tidak ditemukan"
}
```

Status DELETE yang berhasil dikembalikan sebagai `204 No Content` dengan `@HttpCode(HttpStatus.NO_CONTENT)`.

## 12. CORS

CORS diaktifkan agar frontend pada `http://localhost:5173` dapat mengakses backend:

```typescript
app.enableCors({
  origin: 'http://localhost:5173',
});
```

## 13. Konfigurasi `main.ts`

Backend dikonfigurasi untuk berjalan pada port `3001`:

```typescript
const app = await NestFactory.create(AppModule);

app.enableCors({ origin: 'http://localhost:5173' });

app.useGlobalPipes(
  new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }),
);

app.useGlobalFilters(new HttpExceptionFilter());

await app.listen(process.env.PORT ?? 3001);
```

## 14. Menjalankan Aplikasi

Mode pengembangan:

```bash
npm run start:dev
```

Mode normal:

```bash
npm run start
```

Backend dapat diakses pada:

```text
http://localhost:3001
```

## 15. Pengujian Endpoint REST

### 15.1 Mengambil Semua Task

```http
GET http://localhost:3001/tasks
```

Contoh hasil:

```json
[
  {
    "id": "65c8b1d1-fdd0-4722-af9f-45a44b2752c3",
    "title": "Belajar NestJS",
    "description": null,
    "dueDate": null,
    "priority": "high",
    "done": false,
    "createdAt": "2026-12-04T03:42:07.184Z",
    "updatedAt": "2026-12-04T03:42:07.184Z"
  }
]
```

### 15.2 Menambah Task

```http
POST http://localhost:3001/tasks
Content-Type: application/json

{
  "title": "Belajar NestJS",
  "priority": "high"
}
```

### 15.3 Mengubah Task

```http
PATCH http://localhost:3001/tasks/<id>
Content-Type: application/json

{
  "done": true
}
```

### 15.4 Menghapus Task

```http
DELETE http://localhost:3001/tasks/<id>
```

Respons berhasil berupa `204 No Content`.

### 15.5 Menguji Validasi

```http
POST http://localhost:3001/tasks
Content-Type: application/json

{
  "title": ""
}
```

Response yang dihasilkan berstatus `400 Bad Request`.

### 15.6 Menguji Task Tidak Ditemukan

```http
GET http://localhost:3001/tasks/tidak-ada
```

Response yang dihasilkan berstatus `404 Not Found`.

## 16. Bukti Hasil Implementasi

### Aplikasi Hello World

![Hello World](docs/images/helloworld.png)

### Endpoint GET `/tasks`

Endpoint `GET /tasks` mengembalikan array JSON. Saat pengujian, task yang berhasil ditambahkan memiliki data sebagai berikut:

![Hasil GET Tasks](docs/images/get-tasks.png)

## 17. Pengujian Otomatis

Menjalankan unit test:

```bash
npm test
```

Menjalankan E2E test:

```bash
npm run test:e2e
```

Menjalankan build:

```bash
npm run build
```

Hasil pengujian yang diperoleh:

- Build berhasil.
- Unit test: 1 test file dan 1 test lulus.
- E2E test: 1 test file dan 1 test lulus.
- Endpoint `GET /tasks` berhasil mengembalikan data JSON.
- Endpoint `POST /tasks` berhasil menambahkan task.

## 18. Kesimpulan

Praktikum MODUL 9 telah berhasil mengimplementasikan backend NestJS dengan struktur MVC. `TasksModule` menghubungkan controller, service, DTO, dan entity sebagai satu unit fitur.

Dengan konfigurasi `ValidationPipe`, `HttpExceptionFilter`, dan CORS, aplikasi siap menerima data dari frontend, menolak request yang tidak valid, dan memberikan respons error yang konsisten.
