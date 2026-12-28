<div align="center">

# LAPORAN PRAKTIKUM PEMROGRAMAN WEB
## TUGAS 6: NESTJS DASAR DAN STRUKTUR MVC (MODUL 9)
### Implementasi REST API Task Manager Menggunakan Module, Controller, Service, DTO, Exception Filter, dan CORS

<br>

<img src="logo.png" width="140" alt="Logo Telkom University Purwokerto">

<br>
<br>

**Disusun Oleh :**

**Muhammad Restu Aditya / 103122400022**  
**SE-08-01**

<br>

**Asisten Praktikum :**  
Abu Abdirrahman Humaid Al-Atsary  
Hamka Zainul Ardhi

<br>

**Dosen Pengampu :**  
Arif Amrulloh, S.Kom., M.Kom.

<br>
<br>

### PROGRAM STUDI S1 SOFTWARE ENGINEERING
### FAKULTAS INFORMATIKA
### TELKOM UNIVERSITY PURWOKERTO
### 2026

</div>

---

## 1. Setup Proyek NestJS dan Struktur Folder

![Struktur Folder Proyek NestJS](screenshot/struktur-folder.png)

Pada tahap awal praktikum ini, saya menyiapkan proyek backend NestJS di dalam folder `source_code` menggunakan Nest CLI dengan package manager npm. Struktur folder yang dihasilkan sudah memisahkan konfigurasi proyek, folder pengujian `test`, serta kode sumber utama di dalam folder `src`. Berkas `main.ts` menjadi pintu masuk aplikasi yang membangun instance NestJS melalui `NestFactory.create()`, sedangkan `app.module.ts` bertindak sebagai module akar tempat seluruh module fitur didaftarkan melalui properti `imports`. Di dalam `src`, saya menambahkan folder `tasks` untuk mengelompokkan seluruh kebutuhan fitur pengelolaan tugas beserta subfoldernya, yaitu `dto` untuk validasi data masukan dan `entities` untuk mendefinisikan bentuk data `Task`.

---

## 2. Server Development dan Konfigurasi Port

![Server NestJS Berjalan di Port 3001](screenshot/server-running.png)

Setelah proyek selesai diinisialisasi, server pengembangan dijalankan dalam mode watch agar setiap perubahan pada kode langsung dimuat ulang secara otomatis tanpa perlu menyalakan ulang server secara manual. Secara bawaan, NestJS berjalan pada port `3000`, namun pada berkas `src/main.ts` nilai port tersebut diubah menjadi `3001` agar selaras dengan alamat API yang dipanggil oleh aplikasi frontend Task Manager. Saat endpoint root `GET /` diakses, aplikasi melalui `AppService` juga mengembalikan pesan sambutan yang disertai identitas saya sebagai penanda bahwa server backend sudah aktif dan berjalan pada port yang sesuai.

---

## 3. Arsitektur MVC, Dependency Injection, serta Endpoint POST dan GET

![Pengujian POST dan GET Tasks](screenshot/crud-post-get.png)

Penerapan pola Model-View-Controller pada NestJS diwujudkan melalui pemisahan peran antara `task.entity.ts` sebagai struktur data model, `tasks.service.ts` sebagai pengelola logika bisnis, serta `tasks.controller.ts` yang menangani permintaan HTTP dan mengembalikan respons JSON sebagai pengganti view. Ketiga komponen tersebut disatukan di dalam `tasks.module.ts` dengan mendaftarkan `TasksController` pada bagian `controllers` dan `TasksService` pada bagian `providers`. Dekorator `@Injectable()` pada `TasksService` memungkinkan mekanisme Dependency Injection bekerja sehingga `TasksController` cukup menerima instance service lewat constructor tanpa harus membuatnya sendiri. Data task untuk sementara disimpan dalam array di memori menggunakan `randomUUID()` sebagai pengenal unik, kemudian diuji melalui endpoint `POST /tasks` untuk membuat data baru dan `GET /tasks` untuk mengambil seluruh daftar task dalam bentuk array JSON yang diurutkan dari waktu pembuatan terbaru.

---

## 4. Pembaruan dan Penghapusan Data (PATCH dan DELETE)

![Pengujian PATCH dan DELETE Tasks](screenshot/crud-patch-delete.png)

Selain menambah dan membaca data, `TasksController` juga menyediakan endpoint `PATCH /tasks/:id` untuk memperbarui sebagian atribut task serta `DELETE /tasks/:id` untuk menghapus task berdasarkan parameter ID dari URL. Pada metode `update`, pembaruan memanfaatkan `UpdateTaskDto` yang merupakan turunan `PartialType(CreateTaskDto)` ditambah properti opsional `done`, sehingga klien cukup mengirimkan field yang ingin diubah seperti menandai status selesai saja dan nilai `updatedAt` akan ikut diperbarui secara otomatis. Pada metode `remove`, dekorator `@HttpCode(HttpStatus.NO_CONTENT)` dipasang agar penghapusan yang berhasil mengembalikan status HTTP `204` tanpa isi respons sesuai kontrak yang diharapkan oleh frontend. Kedua operasi tersebut memanggil `findOne(id)` terlebih dahulu supaya permintaan terhadap ID yang tidak tersedia langsung ditolak dengan `NotFoundException`.

---

## 5. Validasi DTO, Exception Filter Global, dan Konfigurasi CORS

![Pengujian Validasi dan Exception Filter](screenshot/validasi-exception.png)

Untuk menjaga agar setiap data yang masuk sesuai aturan, saya mendefinisikan dekorator validasi pada `CreateTaskDto` dan `UpdateTaskDto` menggunakan `class-validator` serta mengaktifkan `ValidationPipe` secara global pada `src/main.ts` dengan opsi `whitelist`, `forbidNonWhitelisted`, dan `transform`. Dengan konfigurasi tersebut, pengiriman judul kosong maupun properti asing yang tidak terdaftar di DTO akan langsung ditolak dengan status `400 Bad Request`. Seluruh kesalahan baik validasi maupun error seperti `404 Not Found` ketika mengakses `GET /tasks/tidak-ada` ditangkap oleh `HttpExceptionFilter` global sehingga format JSON error yang diterima klien selalu seragam dengan field `statusCode`, `path`, `timestamp`, dan `message`, sekaligus tercatat di log server. Di sisi keamanan peramban, CORS turut diaktifkan melalui `app.enableCors({ origin: 'http://localhost:5173' })` agar aplikasi frontend yang berjalan di port `5173` diizinkan mengakses endpoint API pada port `3001`.
