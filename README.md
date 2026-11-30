# BukuKu

Aplikasi katalog buku berbasis React + Vite yang mengambil data dari Open Library API. Pengguna dapat mencari buku, memfilter kategori, mengurutkan hasil, melihat detail buku, menyimpan buku favorit, dan menulis ulasan.

Dibuat untuk Tugas 8 mata kuliah Pengembangan Aplikasi Web.

## Fitur

- Pencarian buku berdasarkan judul atau penulis
- Filter berdasarkan kategori (subject)
- Pengurutan hasil (relevan, judul, rating, terbit terbaru, terbit terlama)
- Pagination
- Halaman detail buku berdasarkan ID di URL
- Daftar favorit yang tersimpan di browser
- Form ulasan dengan validasi
- Tampilan loading, error, dan hasil kosong
- Tampilan responsif

## Teknologi

- React 19 dan Vite
- React Router
- Context API
- Open Library API (tanpa API key)

## Sumber Data

Data buku dan cover berasal dari [Open Library](https://openlibrary.org). Endpoint yang dipakai:

| Endpoint | Fungsi |
|---|---|
| `/search.json` | Pencarian, filter kategori, pengurutan, dan pagination |
| `/works/{id}.json` | Detail buku |
| `/authors/{id}.json` | Nama penulis di halaman detail |
| `covers.openlibrary.org` | Gambar cover buku |

## Konsep yang Digunakan

- **Routing:** nested route (`Layout` + `Outlet`), dynamic route `/books/:id`, dan `NavLink`
- **State management:** local state (`useState`), global state (Context API), server state (`useFetch`), URL state (`useSearchParams`), dan form state (controlled components)
- **Custom hooks:** `useFetch` dan `useLocalStorage`

## Struktur Folder

```
src/
├── components/   komponen UI yang dapat digunakan kembali
├── context/      global state dengan Context API (LibraryContext)
├── hooks/        custom hooks (useFetch, useLocalStorage)
├── pages/        halaman-halaman aplikasi
├── services/     fungsi untuk mengakses API (bookService)
├── App.jsx       konfigurasi routing
├── index.css     gaya tampilan global
└── main.jsx      titik masuk aplikasi
```

## Menjalankan di Lokal

Pastikan Node.js sudah terpasang.

```bash
git clone https://github.com/USERNAME/tugas8-bukuku.git
cd tugas8-bukuku
npm install
npm run dev
```

Aplikasi berjalan di `http://localhost:5173`. Tidak perlu membuat file `.env` karena Open Library API tidak memerlukan API key.

## Build untuk Produksi

```bash
npm run build
```

Hasil build ada di folder `dist/`. Upload isi folder tersebut ke hosting. File `public/.htaccess` ikut tersalin ke `dist/` dan dibutuhkan agar halaman seperti `/books/OL123W` tidak menampilkan 404 saat di-refresh.

## Pembuat

Raihan Dwiyuga Fadilah, NIM 1247050075