# Laporan Praktikum Minggu 9 — NestJS Dasar + Struktur MVC

* **Nama:** Davis Arvaputra Dwiansyah
* **NIM:** 103122400034
* **Kelas:** SE-08-01
* **Mata Kuliah:** Perancangan dan Pemrograman Web

---

## 9.1 Framework Backend dan Pola MVC

### 9.1.1 Dari Node.js Murni ke Framework

Node.js adalah *runtime* JavaScript di sisi server dengan model *event-driven* dan *non-blocking I/O*. Penggunaan framework backend seperti NestJS mempercepat pengembangan karena routing, validasi, penanganan error, dan struktur proyek sudah terstandarisasi.

### 9.1.2 Model-View-Controller (MVC)

Pola MVC memisahkan aplikasi menjadi tiga komponen:
* **Model:** merepresentasikan dan memanipulasi data.
* **View:** menyajikan data ke pengguna (pada REST API berupa respons JSON).
* **Controller:** menerima *request*, memanggil logika yang sesuai, dan mengembalikan respons.

### 9.1.3 Pengenalan NestJS

NestJS adalah framework backend Node.js berbasis TypeScript yang berjalan di atas Express dengan arsitektur modular dan *Dependency Injection*.

| Istilah | Peran | Padanan MVC |
| :--- | :--- | :--- |
| `Module` | Pengelompokan satu fitur (`controller` + `provider` terkait) | - |
| `Controller` | Menangani request HTTP dan menentukan rute | Controller |
| `Service / Provider` | Berisi logika bisnis, dapat di-*inject* ke kelas lain | Model (bagian logika) |
| `DTO` | Mendefinisikan bentuk data yang masuk/keluar | - |
| `Entity` | Merepresentasikan struktur satu jenis data | Model (bagian data) |
| `Pipe` | Transformasi & validasi data sebelum masuk handler | - |
| `Exception Filter` | Menangkap error dan membentuk respons error | - |

---

## 9.2 Setup Proyek NestJS

### 9.2.1 Instalasi Nest CLI

Memasang Nest CLI secara global dan mengecek versinya:

```bash
npm install -g @nestjs/cli
nest --version
```

### 9.2.2 Membuat Proyek Baru

Membuat proyek NestJS baru bernama `perancangan-pemrograman-be`:

```bash
nest new perancangan-pemrograman-be
```

* Konfigurasi dependensi & script proyek: [`perancangan-pemrograman-be/package.json`](perancangan-pemrograman-be/package.json)

![Inisialisasi Proyek Baru](./docs/inisialisasi-awal.png)

### 9.2.3 Struktur Folder Awal

Mengenal dua file inti pada struktur awal proyek:
* [`perancangan-pemrograman-be/src/main.ts`](perancangan-pemrograman-be/src/main.ts): membuat instance aplikasi dengan `NestFactory.create()` dan menjalankannya pada port tertentu.
* [`perancangan-pemrograman-be/src/app.module.ts`](perancangan-pemrograman-be/src/app.module.ts): module akar tempat seluruh module fitur didaftarkan melalui `imports`.

![Struktur Folder Awal](./docs/struktur-folder-awal.png)

### 9.2.4 Menjalankan Server Development

Menjalankan server dalam mode *watch* (otomatis memuat ulang saat kode berubah):

```bash
cd perancangan-pemrograman-be
npm run start:dev
```

*(atau `pnpm start:dev` jika menggunakan `pnpm`)*. Buka `http://localhost:3000` di browser atau jalankan perintah berikut untuk menampilkan teks **Hello World!** dari [`app.controller.ts`](perancangan-pemrograman-be/src/app.controller.ts) dan [`app.service.ts`](perancangan-pemrograman-be/src/app.service.ts):

```bash
curl -i http://localhost:3000/
```

![Mode Watch & Hello World](./docs/hello-world.png)

### 9.2.5 Menyesuaikan Port

Aplikasi *frontend* memanggil API pada `http://localhost:3001`, sehingga port pada [`perancangan-pemrograman-be/src/main.ts`](perancangan-pemrograman-be/src/main.ts) diubah menjadi:

```ts
await app.listen(3001);
```

Pastikan server memuat ulang dan berjalan di `http://localhost:3001`:

```bash
curl -i http://localhost:3001/
```


---

## 9.3 Module, Controller, dan Service

### 9.3.1 Membuat Resource dengan CLI

Men-generate satu set file lengkap untuk resource `tasks` menggunakan CLI (pilih **REST API** dan **Yes** untuk CRUD entry points). CLI otomatis mendaftarkan `TasksModule` ke `app.module.ts`.

```bash
nest g resource tasks
```

![Struktur Berkas Modul Tasks](./docs/struktur-folder-new.png)

### 9.3.2 Anatomi Module

`TasksModule` mendaftarkan `TasksController` pada `controllers` dan `TasksService` pada `providers`.

* File kode: [`perancangan-pemrograman-be/src/tasks/tasks.module.ts`](perancangan-pemrograman-be/src/tasks/tasks.module.ts)

### 9.3.3 Entity

Mendefinisikan tipe `Priority` (`'low' | 'medium' | 'high'`) dan class `Task` (`id`, `title`, `description`, `dueDate`, `priority`, `done`, `createdAt`, `updatedAt`) sesuai kontrak data frontend.

* File kode: [`perancangan-pemrograman-be/src/tasks/entities/task.entity.ts`](perancangan-pemrograman-be/src/tasks/entities/task.entity.ts)

### 9.3.4 Service dan Dependency Injection

`TasksService` ditandai dengan `@Injectable()` agar dapat di-*inject* ke controller. Penyimpanan data menggunakan array in-memory `tasks: Task[]` dengan method `findAll()`, `findOne(id)`, `create(dto)`, `update(id, dto)`, dan `remove(id)`.

* File kode: [`perancangan-pemrograman-be/src/tasks/tasks.service.ts`](perancangan-pemrograman-be/src/tasks/tasks.service.ts)

---

## 9.4 Routing REST

### 9.4.1 Controller dan HTTP Method

`TasksController` menetapkan prefix rute `/tasks` dengan dekorator `@Get()`, `@Get(':id')`, `@Post()`, `@Patch(':id')`, dan `@Delete(':id')` (mengembalikan `204 No Content` via `@HttpCode(HttpStatus.NO_CONTENT)`).

* File kode: [`perancangan-pemrograman-be/src/tasks/tasks.controller.ts`](perancangan-pemrograman-be/src/tasks/tasks.controller.ts)

### 9.4.2 Pemetaan Endpoint ke Fitur Frontend

| Method | Rute | Handler | Digunakan oleh Frontend |
| :--- | :--- | :--- | :--- |
| `GET` | `/tasks` | `findAll` | Memuat daftar task saat halaman dibuka |
| `GET` | `/tasks/:id` | `findOne` | Mengambil detail 1 task berdasarkan ID |
| `POST` | `/tasks` | `create` | Tombol "Tambah Task" |
| `PATCH` | `/tasks/:id` | `update` | Menandai task selesai / belum |
| `DELETE` | `/tasks/:id` | `remove` | Tombol hapus task |

### 9.4.3 Pengujian dengan REST Client / `curl`

Pengujian seluruh endpoint CRUD pada `http://localhost:3001/tasks`:

```bash
# Ambil semua task (GET /tasks)
curl -i http://localhost:3001/tasks

# Tambah task baru (POST /tasks)
curl -i -X POST http://localhost:3001/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Belajar NestJS","priority":"high"}'

# Tandai selesai — ganti <id> dengan id hasil POST (PATCH /tasks/:id)
curl -i -X PATCH http://localhost:3001/tasks/<id> \
  -H "Content-Type: application/json" \
  -d '{"done":true}'

# Hapus task (DELETE /tasks/:id)
curl -i -X DELETE http://localhost:3001/tasks/<id>
```

![Pengujian Endpoint GET & POST Tasks](./docs/test-get-post.png)

![Pengujian Endpoint PATCH & DELETE Tasks](./docs/test-patch-and-delete.png)

---

## 9.5 Validasi Masukan dengan DTO

### 9.5.1 Konsep DTO

*Data Transfer Object* (DTO) mendefinisikan struktur dan aturan validasi data yang boleh masuk ke endpoint sebelum kode handler dijalankan.

### 9.5.2 Instalasi Library Validasi

Memasang `class-validator`, `class-transformer`, dan `@nestjs/mapped-types`:

```bash
npm install class-validator class-transformer @nestjs/mapped-types
```

### 9.5.3 Menulis DTO

* [`perancangan-pemrograman-be/src/tasks/dto/create-task.dto.ts`](perancangan-pemrograman-be/src/tasks/dto/create-task.dto.ts): validasi `title` (string, 1–200 karakter), `description` (opsional, maks 2000 karakter), `dueDate` (opsional, ISO date string), dan `priority` (opsional: `'low' | 'medium' | 'high'`).
* [`perancangan-pemrograman-be/src/tasks/dto/update-task.dto.ts`](perancangan-pemrograman-be/src/tasks/dto/update-task.dto.ts): mewarisi properti opsional dari `CreateTaskDto` via `PartialType` dan menambahkan `done?: boolean`.

### 9.5.4 Mengaktifkan ValidationPipe

Mendaftarkan `ValidationPipe` secara global pada [`perancangan-pemrograman-be/src/main.ts`](perancangan-pemrograman-be/src/main.ts) dengan opsi `whitelist: true`, `forbidNonWhitelisted: true`, dan `transform: true`.

### 9.5.5 Menguji Validasi

Mengirim request yang melanggar aturan validasi (`title` kosong) untuk memastikan server mengembalikan status `400 Bad Request`:

```bash
curl -i -X POST http://localhost:3001/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":""}'
```

![Pengujian Validasi 400 Bad Request](./docs/test-400.png)

---

## 9.6 Penanganan Kesalahan (Exception Handling)

### 9.6.1 Exception Bawaan

`TasksService.findOne()` melempar `NotFoundException` jika ID tidak ditemukan. Pengujian untuk memastikan respons `404 Not Found`:

```bash
curl -i http://localhost:3001/tasks/tidak-ada
```

![Pengujian Error 404 Not Found](./docs/404-not-found.png)

### 9.6.2 Exception Filter Global

Membuat `HttpExceptionFilter` untuk menangkap semua error, mencatat log melalui `Logger`, dan menyeragamkan format respons JSON (`statusCode`, `path`, `timestamp`, `message`), lalu mendaftarkannya secara global di `src/main.ts` dengan `app.useGlobalFilters(new HttpExceptionFilter())`.

* File kode: [`perancangan-pemrograman-be/src/common/filters/http-exception.filter.ts`](perancangan-pemrograman-be/src/common/filters/http-exception.filter.ts)

---

## 9.7 Menghubungkan API ke Frontend (CORS)

### 9.7.1 Mengapa CORS Diperlukan

Browser menerapkan *Same-Origin Policy* sehingga halaman frontend (`http://localhost:5173`) tidak dapat memanggil backend (`http://localhost:3001`) tanpa izin header CORS dari backend.

### 9.7.2 Mengaktifkan CORS

Mengaktifkan CORS di `src/main.ts` untuk origin frontend:

```ts
app.enableCors({ origin: 'http://localhost:5173' });
```

### 9.7.3 File `main.ts` Lengkap

Seluruh konfigurasi bootstrap (`enableCors`, `useGlobalPipes`, `useGlobalFilters`, dan `listen(3001)`) digabungkan di [`perancangan-pemrograman-be/src/main.ts`](perancangan-pemrograman-be/src/main.ts).
